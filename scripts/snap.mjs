// node snap.mjs out.png "js to run before snapshot"
import { chromium } from 'playwright'; import { serve } from './serve.mjs'; import path from 'path';
const [,, out, js = ''] = process.argv; const srv = await serve(8791);
const exe = path.join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1243', 'chrome-win64', 'chrome.exe');
const b = await chromium.launch({ executablePath: exe, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8791/web/explore.html'); await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
if (js) await p.evaluate(js); await p.waitForTimeout(600); await p.screenshot({ path: out }); console.log(errs.length ? 'ERRORS: ' + errs.join(' | ') : 'no errors'); await b.close(); srv.close();
