// 公式ホストの待受だけをループバックに限定する。
import { readFile, writeFile } from 'node:fs/promises';
const original = new URL('work/basic-host/serve.ts', import.meta.url);
const code = await readFile(original, 'utf8');
for (const port of ['HOST_PORT', 'SANDBOX_PORT']) {
  if (!code.includes('listen(' + port + ', (err)')) throw Error('Unknown reference host version');
}
await writeFile(
  new URL('serve-local.ts', original),
  code
    .replace('listen(HOST_PORT, (err)', 'listen(HOST_PORT, "127.0.0.1", (err)')
    .replace('listen(SANDBOX_PORT, (err)', 'listen(SANDBOX_PORT, "127.0.0.1", (err)')
);
