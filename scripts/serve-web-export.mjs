import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// `expo serve` answers deep links in a single-page export with 404, so end-to-end tests use this
// server, which returns index.html for application routes.
const root = fileURLToPath(new URL('../example/dist', import.meta.url));
const port = Number(process.env.E2E_PORT ?? 4317);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};

async function resolveFile(url) {
  const { pathname } = new URL(url, 'http://localhost');
  const file = normalize(join(root, decodeURIComponent(pathname)));
  if (file !== root && !file.startsWith(root + sep)) return undefined;
  const info = await stat(file).catch(() => undefined);
  if (info?.isFile()) return file;
  // A missing asset stays a 404 instead of returning HTML to a script or font request.
  return extname(pathname) ? undefined : join(root, 'index.html');
}

const index = await stat(join(root, 'index.html')).catch(() => undefined);
if (!index) {
  console.error(`No web export in ${root}. Run \`pnpm run e2e:build\` first.`);
  process.exit(1);
}

createServer(async (request, response) => {
  const file = await resolveFile(request.url ?? '/').catch(() => undefined);
  if (!file) {
    response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not Found');
    return;
  }
  response.writeHead(200, {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  createReadStream(file)
    .on('error', () => response.destroy())
    .pipe(response);
}).listen(port, 'localhost', () => {
  console.log(`Serving ${root} at http://localhost:${port}`);
});
