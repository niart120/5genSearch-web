import { readFile } from 'node:fs/promises';
import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from '@modelcontextprotocol/ext-apps/server';
import { createMcpExpressApp } from '@modelcontextprotocol/express';
import { NodeStreamableHTTPServerTransport } from '@modelcontextprotocol/node';
import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

const html = await readFile(new URL('work/panel.html', import.meta.url), 'utf8');
const uri = 'ui://gen5/gpu-probe.html';
const app = createMcpExpressApp({ host: '127.0.0.1' });
app.get('/', (_req, res) => res.type('html').send(html));
app.use('/mcp', (req, res, next) => {
  const origin = req.headers.origin;
  if (origin && origin !== 'http://localhost:8080') return res.sendStatus(403);
  res.set({
    'Access-Control-Allow-Origin': 'http://localhost:8080',
    'Access-Control-Allow-Headers':
      'Content-Type, MCP-Protocol-Version, MCP-Session-Id, Last-Event-ID, Accept',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  });
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.all('/mcp', async (req, res) => {
  const server = new McpServer({ name: 'gen5-gpu-poc', version: '1.0.0' });
  registerAppTool(
    server,
    'open_gpu_probe',
    {
      description: '合成データでGPU探索パネルを開く。',
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true },
      _meta: { ui: { resourceUri: uri } },
    },
    async () => ({ content: [{ type: 'text', text: '探索パネルを開きました。' }] })
  );
  registerAppResource(server, 'GPU probe', uri, { mimeType: RESOURCE_MIME_TYPE }, async () => ({
    contents: [{ uri, mimeType: RESOURCE_MIME_TYPE, text: html }],
  }));
  const transport = new NodeStreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => {
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});
app.listen(3001, '127.0.0.1', () => console.log('GPU PoC http://127.0.0.1:3001/mcp'));
