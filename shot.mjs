// usage: node shot.mjs web/page.html out.png W H
import { chromium } from 'playwright'; import { serve } from './serve.mjs';
const [,, page, out, W='3000', H='2000'] = process.argv;
const srv = await serve(8766);
const exe = (await import('path')).join(process.env.LOCALAPPDATA, 'ms-playwright','chromium-1243','chrome-win64','chrome.exe');
const b = await chromium.launch({ executablePath: exe, args:['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu'] });
const p = await b.newPage({ viewport:{width:+W,height:+H} });
p.on('console', m=>console.log('[page]', m.text())); p.on('pageerror', e=>console.log('[err]', e.message));
await p.goto('http://localhost:8766/'+page); await p.waitForFunction('window.done===true',null,{timeout:60000});
await p.screenshot({ path: out }); await b.close(); srv.close();
