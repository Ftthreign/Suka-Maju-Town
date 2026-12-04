import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('.');
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
};
export function serve(port = 8765) {
  return new Promise(r => {
    const s = http.createServer((q, a) => {
      const urlPath = decodeURIComponent(q.url.split('?')[0]);
      if (urlPath === '/api/sfx-list') {
        const dir = path.join(root, 'web', 'assets', 'sfx');
        fs.readdir(dir, (e, files) => {
          const list = e ? [] : files.filter(f => /\.(mp3|wav|ogg)$/i.test(f));
          a.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
          a.end(JSON.stringify(list));
        });
        return;
      }
      const p = path.join(root, urlPath);
      fs.readFile(p, (e, d) => {
        if (e) { a.writeHead(404); a.end(); return; }
        a.writeHead(200, { 'Content-Type': types[path.extname(p).toLowerCase()] || 'application/octet-stream' });
        a.end(d);
      });
    });
    s.listen(port, () => r(s));
  });
}
