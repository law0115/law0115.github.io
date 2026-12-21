// Local preview that behaves like GitHub Pages: gzip, directory indexes, real 404s.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const docs = join(dirname(fileURLToPath(import.meta.url)), 'docs');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };

createServer((req, res) => {
  let status = 200, body, path;
  try {
    path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = resolve(docs, '.' + path);
    // Only serve known file types from inside docs/. Bad addresses get a 404 instead of a crash.
    if (!file.startsWith(docs + sep) || !types[extname(file)]) throw new Error('not served');
    body = readFileSync(file);
  } catch { status = 404; path = '/404.html'; body = readFileSync(join(docs, path)); }
  const headers = { 'content-type': types[extname(path)] || 'application/octet-stream', 'cache-control': 'max-age=600' };
  if (/text|xml/.test(headers['content-type'])) { body = gzipSync(body); headers['content-encoding'] = 'gzip'; }
  res.writeHead(status, headers).end(body);
}).listen(8099, '127.0.0.1', () => console.log('http://127.0.0.1:8099'));
