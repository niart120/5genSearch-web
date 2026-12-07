import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const browser = await chromium.launch({
  channel: 'chrome',
  headless: false,
  ignoreDefaultArgs: ['--enable-unsafe-swiftshader'],
});
try {
  const session = await browser.newBrowserCDPSession();
  const { gpu } = await session.send('SystemInfo.getInfo');
  const bytes = await (await fetch('http://127.0.0.1:3001')).arrayBuffer();
  const evidence = {
    measuredAt: new Date().toISOString(),
    chrome: browser.version(),
    gpu: gpu.devices.map(({ vendorString, deviceString }) => ({ vendorString, deviceString })),
    renderer: gpu.auxAttributes.glRenderer,
    webgpu: gpu.featureStatus.webgpu,
    panelSha256: createHash('sha256').update(new Uint8Array(bytes)).digest('hex'),
  };
  for (const host of ['tab', 'basic-host']) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message.slice(0, 500)));
    page.on('console', (msg) => {
      if (msg.type() === 'error')
        errors.push({ message: msg.text().slice(0, 500), url: msg.location().url.slice(0, 120) });
    });
    try {
      let panel = page;
      await page.goto(host === 'tab' ? 'http://127.0.0.1:3001' : 'http://localhost:8080');
      if (host === 'basic-host') {
        const tool = page
          .locator('select')
          .filter({ has: page.locator('option[value="open_gpu_probe"]') });
        await tool.selectOption('open_gpu_probe', { timeout: 15000 });
        await page.getByRole('button', { name: 'Call Tool' }).click();
        panel = page.frameLocator('iframe').frameLocator('iframe');
      }
      await panel.locator('#run').click({ timeout: 30000 });
      await panel
        .locator('#output')
        .filter({ hasText: /"outcome":/ })
        .waitFor({ timeout: 90000 });
      evidence[host] = JSON.parse(await panel.locator('#output').innerText());
      if (evidence[host].stages.context === 'acknowledged') {
        await page.getByText('Model Context', { exact: false }).first().click();
        const context = page.locator('pre').filter({ hasText: '"lcgSeed"' });
        evidence[host].hostContext = JSON.parse(await context.innerText());
        const rows = evidence[host].stages.batch.rows;
        assert.deepEqual(evidence[host].hostContext, {
          count: rows.length,
          rows: rows.map(({ lcgSeed, mtSeed }) => ({ lcgSeed, mtSeed })),
        });
      }
    } catch (error) {
      evidence[host] = {
        error: error.message.slice(0, 600),
        page: (await page.locator('body').innerText()).slice(0, 1000),
      };
    }
    evidence[host].errors = errors;
    await page.close();
  }
  if (evidence.tab.outcome === 'done' && evidence['basic-host'].outcome === 'done') {
    assert.deepEqual(evidence.tab.stages.batch.rows, evidence['basic-host'].stages.batch.rows);
    evidence.controlRowsMatch = true;
  }
  await writeFile(
    new URL('work/measurement.json', import.meta.url),
    JSON.stringify(evidence, null, 2) + '\n'
  );
  const passed =
    evidence.controlRowsMatch === true && evidence['basic-host'].stages?.context === 'acknowledged';
  console.log(
    `通常タブ・参照ホストの照合: ${passed ? '成功' : '失敗'}。詳細は work/measurement.json を参照。`
  );
  if (!passed) process.exitCode = 1;
} finally {
  await browser.close();
}
