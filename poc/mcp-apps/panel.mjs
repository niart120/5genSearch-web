import { App } from '@modelcontextprotocol/ext-apps';
import { context, row } from './fixture.mjs';

const expected = __EXPECTED__;
const workerSource = __WORKER_SOURCE__;
const output = document.querySelector('#output');
const run = document.querySelector('#run');
const app =
  window.parent === window ? undefined : new App({ name: 'gen5-gpu-probe', version: '1.0.0' });
const report = { host: 'tab', stages: {} };
function show() {
  output.textContent = JSON.stringify(report, null, 2);
}
function stage(name, value) {
  report.stages[name] = value;
  show();
}

async function probeKernel(adapter) {
  const device = await adapter.requestDevice();
  try {
    const storage = device.createBuffer({
      size: 4,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC,
    });
    const read = device.createBuffer({
      size: 4,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
    });
    const module = device.createShaderModule({
      code: '@group(0) @binding(0) var<storage,read_write> v: array<u32>; @compute @workgroup_size(1) fn main() {v[0]=6u*7u;}',
    });
    const pipeline = await device.createComputePipelineAsync({
      layout: 'auto',
      compute: { module, entryPoint: 'main' },
    });
    const encoder = device.createCommandEncoder();
    const pass = encoder.beginComputePass();
    pass.setPipeline(pipeline);
    pass.setBindGroup(
      0,
      device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: storage } }],
      })
    );
    pass.dispatchWorkgroups(1);
    pass.end();
    encoder.copyBufferToBuffer(storage, 0, read, 0, 4);
    device.queue.submit([encoder.finish()]);
    await read.mapAsync(GPUMapMode.READ);
    const value = new Uint32Array(read.getMappedRange())[0];
    read.unmap();
    if (value !== 42) throw Error('WGSL readback: ' + value);
    return value;
  } finally {
    device.destroy();
  }
}

async function search() {
  const start = performance.now();
  const url = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
  let worker;
  let timer;
  try {
    worker = new Worker(url, { type: 'module' });
    const results = [];
    let progress;
    let ready;
    await new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(Error('Worker timeout after 60s')), 60_000);
      worker.onerror = (event) => reject(Error(event.message || 'Worker load error'));
      worker.onmessage = ({ data }) => {
        switch (data.type) {
          case 'ready':
            ready = performance.now();
            stage('workerWasm', { health: 'ready', loadMs: ready - start });
            stage('batch', 'running');
            worker.postMessage({
              type: 'start',
              taskId: 'fixture',
              task: {
                kind: 'gpu-mtseed',
                context,
                targetSeeds: [parseInt(expected[0].mtSeed, 16)],
              },
            });
            break;
          case 'result':
            results.push(...data.results);
            break;
          case 'progress':
            progress = data.progress;
            break;
          case 'error':
            reject(Error(data.message));
            break;
          case 'done':
            resolve();
            break;
        }
      };
    });
    if (progress?.processed !== 4 || progress.total !== 4) throw Error('Incomplete batch');
    const rows = results.map(row);
    stage('batch', {
      processed: 4,
      total: 4,
      startToDoneMs: performance.now() - ready,
      loopMs: progress.elapsedMs,
      rows,
    });
    if (JSON.stringify(rows) !== JSON.stringify(expected)) throw Error('Rows differ from fixture');
    return rows;
  } finally {
    clearTimeout(timer);
    worker?.terminate();
    URL.revokeObjectURL(url);
  }
}

run.onclick = async () => {
  run.disabled = true;
  try {
    stage('adapter', 'requesting');
    const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter) throw Error('GPU adapter unavailable');
    const { vendor, architecture, description, isFallbackAdapter } = adapter.info;
    stage('adapter', { vendor, architecture, description, isFallbackAdapter });
    if (
      isFallbackAdapter !== false ||
      /swiftshader|llvmpipe|warp|software/i.test([vendor, architecture, description].join(' '))
    ) {
      throw Error('Hardware adapter not confirmed');
    }
    stage('wgsl', 'running');
    stage('wgsl', { readback: await probeKernel(adapter) });
    stage('workerWasm', 'loading');
    const rows = await search();
    stage('display', 'matched');
    if (app) {
      stage('context', 'requesting');
      const summary = {
        count: rows.length,
        rows: rows.slice(0, 3).map(({ lcgSeed, mtSeed }) => ({ lcgSeed, mtSeed })),
      };
      await app.updateModelContext({ content: [{ type: 'text', text: JSON.stringify(summary) }] });
      stage('context', 'acknowledged');
    }
    report.outcome = 'done';
  } catch (err) {
    report.outcome = 'failed';
    report.error = String(err);
  }
  show();
};

try {
  if (app) {
    report.host = 'connecting';
    await app.connect();
    report.host = app.getHostVersion();
  }
  run.disabled = false;
} catch (err) {
  report.error = String(err);
  report.outcome = 'failed';
}
show();
