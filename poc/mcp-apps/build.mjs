import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import wasm from 'vite-plugin-wasm';
import * as glue from './work/pkg/wasm_pkg_bg.js';
import { ds, ranges, datetime, row } from './fixture.mjs';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const bytes = await readFile(path('work/pkg/wasm_pkg_bg.wasm'));
const { instance } = await WebAssembly.instantiate(bytes, { './wasm_pkg_bg.js': glue });
glue.__wbg_set_wasm(instance.exports);
instance.exports.__wbindgen_start();
// CPU で探索対象の1秒から期待行を事前に導出する。結果の取得経路は GPU Worker に限定する。
const expected = glue
  .resolve_seeds({ type: 'Startup', ds, ranges, datetime, key_input: { buttons: [] } })
  .map(row);
if (expected.length !== 1) throw Error('Expected a unique CPU fixture');

async function bundle(entry, options = {}) {
  const built = await build({
    configFile: false,
    root: path('.'),
    plugins: [wasm()],
    build: { target: 'esnext', write: false, lib: { entry, formats: ['es'], fileName: 'bundle' } },
    ...options,
  });
  const outputs = [built].flat().flatMap((result) => result.output);
  if (outputs.length !== 1 || outputs[0].type !== 'chunk')
    throw Error('Expected self-contained module');
  return outputs[0].code;
}

const worker = await bundle(path('../../src/workers/gpu.worker.ts'), {
  resolve: { alias: { '../wasm/wasm_pkg.js': path('work/pkg/wasm_pkg.js') } },
});
const panel = await bundle(path('panel.mjs'), {
  define: {
    __WORKER_SOURCE__: JSON.stringify(worker),
    __EXPECTED__: JSON.stringify(expected),
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
});
const html = `<!doctype html><html lang="ja"><meta charset="utf-8">
<title>第5世代GPU探索の検証</title><button id="run" disabled>1バッチを実行</button>
<pre id="output" aria-live="polite" style="white-space:pre-wrap"></pre>
<script type="module">${panel.replace(/<\/script/gi, '<\\/script')}</script></html>`;
await writeFile(path('work/panel.html'), html);
console.log('CPU fixture:', JSON.stringify(expected));
