// Flat bean-head cartoon cast, drawn on a 600x1000 design canvas (soles at y=975).
// Card is 2.25 m tall -> 1 design unit = 0.00225 m.
export const UNIT = 0.00225;
export const SOLE = 975;
const INK = '#4b2346';
const LW = 7;

export const OUTFITS = {
  dimas: { skin: '#f0bf96', skinSh: '#d99b74', hair: '#2b1d2a', shirt: '#f4b942', shirtSh: '#d9962a', pants: '#3d4f7c', pantsSh: '#2e3c60', shoe: '#3aa0d8', socks: '#f6f4ee', hairStyle: 'spiky' },
  dimasMandi: { skin: '#f0bf96', skinSh: '#d99b74', hair: '#2b1d2a', shirt: '#f2f2ee', shirtSh: '#d6d6cf', pants: '#3aa0d8', pantsSh: '#2c86bd', shoe: null, hairStyle: 'messy', tank: true, towel: true },
  bayu: { skin: '#cf9367', skinSh: '#b07550', hair: '#21181f', shirt: '#4fb39a', shirtSh: '#3a917a', pants: '#c9a66b', pantsSh: '#a9874f', shoe: null, sandal: '#e2413a', hairStyle: 'short', cap: '#d8453a', logo: 'bolt', cargo: true },
  ibukos: { skin: '#d9a27a', skinSh: '#bd845c', hair: '#2a1f22', shirt: '#c0567a', shirtSh: '#9e3f60', pants: '#c0567a', pantsSh: '#9e3f60', shoe: null, sandal: '#7a5a3a', hairStyle: 'bun', rollers: '#ff9ec4', daster: '#f7d3df' },
  satpam: { skin: '#c98a5a', skinSh: '#a96e42', hair: '#1e1619', shirt: '#2f4a7a', shirtSh: '#243a62', pants: '#1f2a44', pantsSh: '#161e33', shoe: '#1a1418', hairStyle: 'short', peakCap: '#1f2a44', epaulet: '#f2c14e', badge: '#f2c14e', mustache: true, collar: '#2f4a7a' },
  dosen: { skin: '#e0ab80', skinSh: '#c48d63', hair: '#9b9aa3', shirt: '#8a5a2b', shirtSh: '#6e4520', pants: '#2c2a33', pantsSh: '#1f1d25', shoe: '#2c2a33', hairStyle: 'bald', glasses: true, batik: true, mustache: true },
  petani: { skin: '#c08052', skinSh: '#a1653c', hair: '#2a1f22', shirt: '#6f9ccf', shirtSh: '#5482b5', pants: '#5b4a3a', pantsSh: '#46382b', shoe: null, hairStyle: 'short', caping: true, towel: true },
  tetua: { skin: '#b9794c', skinSh: '#9a5f37', hair: '#ece8e0', shirt: '#f3efe4', shirtSh: '#d8d1bf', pants: '#c0392b', pantsSh: '#9a2b20', shoe: null, hairStyle: 'short', beard: '#ece8e0', sarong: '#c0392b', sarongB: '#f2c14e' },
  pemuda: { skin: '#a86b42', skinSh: '#8a5330', hair: '#1e1619', shirt: '#2f9e94', shirtSh: '#237c74', pants: '#f4a259', pantsSh: '#d9843c', shoe: null, hairStyle: 'short', sarong: '#f4a259', sarongB: '#fff3d6' },
  ibu: { skin: '#b8784a', skinSh: '#9a5e36', hair: '#1e1619', shirt: '#f6d55c', shirtSh: '#ddb83c', pants: '#3d8f5a', pantsSh: '#2f7047', shoe: null, hairStyle: 'long', flower: '#ff6f91', sarong: '#3d8f5a', sarongB: '#bfe6a8' },
  anak: { skin: '#c98a5a', skinSh: '#a96e42', hair: '#1e1619', shirt: '#fbfbf7', shirtSh: '#dcdcd4', pants: '#c0392b', pantsSh: '#9a2b20', shoe: '#22202a', socks: '#ffffff', hairStyle: 'short', collar: '#ffffff', badge: '#e2413a' },
  nelayan: { skin: '#9c6038', skinSh: '#7e4a28', hair: '#1e1619', shirt: '#3b4a6b', shirtSh: '#2c3852', pants: '#e9c46a', pantsSh: '#cfa84c', shoe: null, hairStyle: 'short', headband: '#d8453a', tank: true, sarong: '#e9c46a', sarongB: '#7a5230' },
  rina: { skin: '#e8b48d', skinSh: '#cf9670', hair: '#000', shirt: '#f6d55c', shirtSh: '#ddb83c', pants: '#3d4f7c', pantsSh: '#2e3c60', shoe: '#e07a5f', hairStyle: 'hijab', hijab: '#9b6bd1', hijabSh: '#7a4fb0', sarong: '#3d4f7c', sarongB: '#a9bde8' },
  joko: { skin: '#d9a07a', skinSh: '#bd8460', hair: '#2a1f22', shirt: '#e07a5f', shirtSh: '#c25e44', pants: '#2c2a33', pantsSh: '#1f1d25', shoe: '#f4f1de', hairStyle: 'short', glasses: true },
  apoteker: { skin: '#f0c4a0', skinSh: '#d6a27c', hair: '#e4e0d8', shirt: '#6b4a3a', shirtSh: '#55382b', pants: '#3a3340', pantsSh: '#2a2430', shoe: '#2a2228', hairStyle: 'bald', glasses: true, mustache: true, mustacheBig: '#efebe4', coat: true, inner: '#f4f1e8', apron: '#f7f5ee', bowtie: '#2a2430' },
  sultan: { skin: '#f2c6a2', skinSh: '#d8a47e', hair: '#3a2a20', shirt: '#2a2d3c', shirtSh: '#1d1f2b', pants: '#2a2d3c', pantsSh: '#1d1f2b', shoe: '#1a1418', hairStyle: 'short', mustache: true, coat: true, inner: '#ffffff', bowtie: '#d8453a', watch: true },
  rentenir: { skin: '#e0ab80', skinSh: '#c48d63', hair: '#14101a', shirt: '#2a2d3c', shirtSh: '#1d1f2b', pants: '#2a2d3c', pantsSh: '#1d1f2b', shoe: '#f4f1de', hairStyle: 'short', mustache: true, coat: true, inner: '#d8453a', watch: true },
  darto: { skin: '#a86b42', skinSh: '#8a5330', hair: '#1e1619', shirt: '#f3efe4', shirtSh: '#d8d1bf', pants: '#3b5f7a', pantsSh: '#2c4a61', shoe: null, sandal: '#2f4fa8', hairStyle: 'short', tank: true, towel: true, mustache: true },
  jm_tetua: { skin: '#b9794c', skinSh: '#9a5f37', hair: '#ece8e0', shirt: '#fbfaf3', shirtSh: '#dcd8ca', pants: '#2f6f57', pantsSh: '#245744', shoe: null, sandal: '#5a4a3a', hairStyle: 'short', beard: '#ece8e0', collar: '#fbfaf3', sarong: '#2f6f57', sarongB: '#c9e3d4', peci: '#1e1a26' },
  jm_pak: { skin: '#c08052', skinSh: '#a1653c', hair: '#2a1f22', shirt: '#f1e6cc', shirtSh: '#d8cbaa', pants: '#7a2e3a', pantsSh: '#5e222c', shoe: null, sandal: '#d8453a', hairStyle: 'short', mustache: true, collar: '#f1e6cc', sarong: '#7a2e3a', sarongB: '#e8b4bc', peci: '#1e1a26' },
  jm_pemuda: { skin: '#a86b42', skinSh: '#8a5330', hair: '#1e1619', shirt: '#cfe6f5', shirtSh: '#a9cbe2', pants: '#2c3e66', pantsSh: '#202e4e', shoe: null, sandal: '#5fa84a', hairStyle: 'short', collar: '#cfe6f5', sarong: '#2c3e66', sarongB: '#a9bde8', peci: '#1e1a26' },
  jm_bapak: { skin: '#9c6038', skinSh: '#7e4a28', hair: '#1e1619', shirt: '#d9ecd2', shirtSh: '#b8d4ad', pants: '#5b4a3a', pantsSh: '#46382b', shoe: null, sandal: '#3a3346', hairStyle: 'short', collar: '#d9ecd2', sarong: '#5b4a3a', sarongB: '#e0cba8', peci: '#1e1a26' },
  jm_guru: { skin: '#d9a07a', skinSh: '#bd8460', hair: '#2a1f22', shirt: '#ffffff', shirtSh: '#e0e0da', pants: '#3b2f5a', pantsSh: '#2c2345', shoe: null, sandal: '#8c8a96', hairStyle: 'short', glasses: true, collar: '#ffffff', sarong: '#3b2f5a', sarongB: '#c8bde6', peci: '#1e1a26' },
  jm_anak: { skin: '#c98a5a', skinSh: '#a96e42', hair: '#1e1619', shirt: '#fbfbf7', shirtSh: '#dcdcd4', pants: '#c0392b', pantsSh: '#9a2b20', shoe: null, sandal: '#ff6f91', hairStyle: 'short', collar: '#fbfbf7', sarong: '#c0392b', sarongB: '#f4c2bc', peci: '#1e1a26' },
  lurah: { skin: '#d9a07a', skinSh: '#bd8460', hair: '#2a1f22', shirt: '#8a5a2b', shirtSh: '#6e4520', pants: '#2c2a33', pantsSh: '#1f1d25', shoe: '#1a1418', hairStyle: 'short', batik: true, mustache: true, peci: '#1e1a26' },
  raka: { skin: '#d9a07a', skinSh: '#bd8460', hair: '#1e1619', shirt: '#3d6fb0', shirtSh: '#2f5690', pants: '#c9a66b', pantsSh: '#a9874f', shoe: '#2a2228', socks: '#f6f4ee', hairStyle: 'spiky', collar: '#f3efe4' },
  nisa: { skin: '#e8b48d', skinSh: '#cf9670', hair: '#000', shirt: '#fbf3e6', shirtSh: '#e0d4c0', pants: '#3d8f5a', pantsSh: '#2f7047', shoe: '#c0567a', hairStyle: 'hijab', hijab: '#f4a6c0', hijabSh: '#d9839f', apron: '#ffd6e5', sarong: '#3d8f5a', sarongB: '#bfe6a8' },
  parkir: { skin: '#a86b42', skinSh: '#8a5330', hair: '#1e1619', shirt: '#ff8a00', shirtSh: '#d97200', pants: '#3a3346', pantsSh: '#2a2430', shoe: null, sandal: '#3a3346', hairStyle: 'short', cap: '#2f4fa8', mustache: true },
  dokter: { skin: '#e0ab80', skinSh: '#c48d63', hair: '#1e1619', shirt: '#fbfbf7', shirtSh: '#dcdcd4', pants: '#3b5f7a', pantsSh: '#2c4a61', shoe: '#2a2228', socks: '#f6f4ee', hairStyle: 'short', coat: true, inner: '#bfe6f5', steto: true },
  pendatang: { skin: '#d9a07a', skinSh: '#bd845c', hair: '#2a1f22', shirt: '#6b4a3a', shirtSh: '#55382b', pants: '#3a3340', pantsSh: '#2a2430', shoe: '#2a2228', hairStyle: 'short', caping: true, mustache: true, coat: true, inner: '#d8453a' },
  ilmuwan: { skin: '#e8b48d', skinSh: '#cf9670', hair: '#000', shirt: '#fbfbf7', shirtSh: '#dcdcd4', pants: '#3b5f7a', pantsSh: '#2c4a61', shoe: '#5a4a5c', hairStyle: 'hijab', hijab: '#2f9e94', hijabSh: '#237c74', glasses: true, coat: true },
};

// ---------- helpers ----------
function strokeFill(ctx, fill) { ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
function ell(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, .1), Math.max(ry, .1), rot, 0, Math.PI * 2); }
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
// Simpler robust crescent with Path2D
function cres(ctx, path, color, dx, dy) {
  ctx.save(); ctx.clip(path);
  const m = new Path2D(); m.rect(-3000, -3000, 6000, 6000);
  const sh = new Path2D(); sh.addPath(path, new DOMMatrix().translate(dx, dy));
  m.addPath(sh); ctx.fillStyle = color; ctx.fill(m, 'evenodd'); ctx.restore();
}
function pathEll(x, y, rx, ry, rot = 0) { const p = new Path2D(); p.ellipse(x, y, Math.max(rx, .1), Math.max(ry, .1), rot, 0, Math.PI * 2); return p; }
function drawPath(ctx, path, fill, shadeCol, dx = -14, dy = 0) {
  ctx.fillStyle = fill; ctx.fill(path);
  if (shadeCol) cres(ctx, path, shadeCol, dx, dy);
  ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(path);
}
const rad = d => d * Math.PI / 180;

// ---------- arm ----------
// side: -1 = screen-left arm, +1 = screen-right. angles in degrees from straight down, positive = outward.
function armPts(sx, sy, side, a1, a2, l1 = 112, l2 = 104) {
  const ex = sx + side * Math.sin(rad(a1)) * l1, ey = sy + Math.cos(rad(a1)) * l1;
  const hx = ex + side * Math.sin(rad(a2)) * l2, hy = ey + Math.cos(rad(a2)) * l2;
  return { ex, ey, hx, hy };
}
function drawArm(ctx, o, sx, sy, side, a1, a2, sleeve, opts = {}) {
  const { ex, ey, hx, hy } = armPts(sx, sy, side, a1, a2);
  const poly = (pts, w, col, cap = 'round') => {
    ctx.lineCap = cap; ctx.lineJoin = 'round';
    const go = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); };
    ctx.strokeStyle = INK; ctx.lineWidth = w + LW * 2; go();
    ctx.strokeStyle = col; ctx.lineWidth = w; go();
  };
  poly([[sx, sy], [ex, ey], [hx, hy]], 38, o.skin);
  if (sleeve && o.coat && o.inner) { // long sleeve down to the wrist + shirt cuff
    const k = 0.78, wx = ex + (hx - ex) * k, wy = ey + (hy - ey) * k;
    poly([[sx, sy], [ex, ey], [wx, wy]], 50, sleeve);
    const cx2 = ex + (hx - ex) * 0.86, cy2 = ey + (hy - ey) * 0.86; poly([[wx, wy], [cx2, cy2]], 40, o.inner, 'butt');
    sleeve = null;
  }
  if (sleeve) { // shaped short sleeve: flared tube from the shoulder to mid upper-arm, clean hem + seam
    const ux = ex - sx, uy = ey - sy, ul = Math.hypot(ux, uy) || 1, dx = ux / ul, dy = uy / ul, nx = -dy, ny = dx;
    const b0x = sx - dx * 14, b0y = sy - dy * 14, e0x = sx + dx * ul * 0.5, e0y = sy + dy * ul * 0.5;
    const w0 = 30, w1 = 34;
    const sl = new Path2D();
    sl.moveTo(b0x + nx * w0, b0y + ny * w0);
    sl.lineTo(e0x + nx * w1, e0y + ny * w1);
    sl.quadraticCurveTo(e0x + dx * 6, e0y + dy * 6, e0x - nx * w1, e0y - ny * w1);
    sl.lineTo(b0x - nx * w0, b0y - ny * w0);
    sl.quadraticCurveTo(b0x - dx * 22, b0y - dy * 22, b0x + nx * w0, b0y + ny * w0);
    sl.closePath();
    ctx.fillStyle = sleeve; ctx.fill(sl);
    ctx.save(); ctx.clip(sl); ctx.fillStyle = o.shirtSh || 'rgba(0,0,0,.12)'; ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.moveTo(b0x - nx * w0, b0y - ny * w0); ctx.lineTo(e0x - nx * w1, e0y - ny * w1); ctx.lineTo(e0x - nx * w1 * 0.35, e0y - ny * w1 * 0.35); ctx.lineTo(b0x - nx * w0 * 0.35, b0y - ny * w0 * 0.35); ctx.fill(); ctx.restore();
    ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(sl);
    const hx2 = e0x - dx * 10, hy2 = e0y - dy * 10;
    ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(75,35,70,.45)'; ctx.lineWidth = 3; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(hx2 + nx * (w1 - 6), hy2 + ny * (w1 - 6)); ctx.lineTo(hx2 - nx * (w1 - 6), hy2 - ny * (w1 - 6)); ctx.stroke(); ctx.restore();
  }
  // elbow crease
  { const ux = hx - ex, uy = hy - ey, ul = Math.hypot(ux, uy) || 1; ctx.strokeStyle = o.skinSh || INK; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ex - uy / ul * 8, ey + ux / ul * 8); ctx.lineTo(ex + uy / ul * 6, ey - ux / ul * 6); ctx.stroke(); }
  // hand: palm oriented along the forearm + thumb + finger creases
  { const an = Math.atan2(hy - ey, hx - ex);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(an);
    drawPath(ctx, pathEll(-side * 0 + 4, side * -16, 11, 9, 0.5 * side), o.skin, null); // thumb
    drawPath(ctx, pathEll(4, 0, 27, 23), o.skin, null);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    for (const k of [-8, 2, 12]) { ctx.beginPath(); ctx.moveTo(20, k * 0.9); ctx.lineTo(30, k); ctx.stroke(); }
    ctx.strokeStyle = o.skinSh || INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-2, 0, 10, -0.9, 0.9); ctx.stroke();
    ctx.restore(); }
  return { hx, hy, ex, ey };
}

// ---------- face ----------
function drawEye(ctx, x, y, type, look, s = 1, side = 1) {
  const [lx, ly] = look;
  ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (type === 'closed' || type === 'happy') {
    ctx.beginPath();
    if (type === 'closed') ctx.arc(x, y - 4, 20 * s, rad(20), rad(160));
    else ctx.arc(x, y + 10, 20 * s, rad(200), rad(340));
    ctx.stroke(); return;
  }
  if (type === 'squint') {
    ctx.beginPath(); ctx.moveTo(x - 18 * side, y - 12); ctx.lineTo(x + 14 * side, y); ctx.lineTo(x - 18 * side, y + 12); ctx.stroke(); return;
  }
  // LONG-FORM expressive eyes
  if (type === 'dot') { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + lx * 4, y + ly * 4, 8 * s, 0, 7); ctx.fill(); return; }
  if (type === 'star') { const p = new Path2D(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 12 : 30) * s, an = -Math.PI / 2 + i * Math.PI / 5; p.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } p.closePath(); ctx.fillStyle = '#ffd23f'; ctx.fill(p); ctx.stroke(p); return; }
  if (type === 'heart') { const p = heartPath(x, y - 2, 0.55 * s); ctx.fillStyle = '#ff5a7a'; ctx.fill(p); ctx.stroke(p); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(x - 9 * s, y - 10 * s, 5 * s, 0, 7); ctx.fill(); return; }
  if (type === 'cry') { ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 2); ctx.quadraticCurveTo(x, y - 14, x + 20 * s, y - 2); ctx.stroke(); ctx.fillStyle = 'rgba(140,210,255,.9)'; ctx.fillRect(x - 9 * s, y + 2, 18 * s, 70 * s); return; }
  const big = type === 'wide' || type === 'shock' || type === 'sparkle';
  const rx = (big ? 27 : 22) * s, ry = (big ? 33 : 28) * s;
  const p = pathEll(x, y, rx, ry);
  ctx.fillStyle = '#fff'; ctx.fill(p); ctx.stroke(p);
  if (type === 'spiral') {
    ctx.save(); ctx.clip(p); ctx.lineWidth = 4.5; ctx.beginPath();
    for (let t = 0; t < 14; t += 0.2) { const r = 1.6 * t; ctx.lineTo(x + Math.cos(t + look[0]) * r, y + Math.sin(t + look[0]) * r * 1.1); }
    ctx.stroke(); ctx.restore(); return;
  }
  const pr = type === 'shock' ? 5 : type === 'sparkle' ? 16 : type === 'wide' ? 9 : 12;
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + lx * 7, y + ly * 8 + 3, pr * s, 0, Math.PI * 2); ctx.fill();
  if (type !== 'shock') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + lx * 7 - 4, y + ly * 8 - 2, (type === 'sparkle' ? 6 : 3.5) * s, 0, Math.PI * 2); ctx.fill(); }
  if (type === 'sparkle') { ctx.beginPath(); ctx.arc(x + lx * 7 + 6, y + ly * 8 + 10, 3 * s, 0, 7); ctx.fill(); }
  if (type === 'angry' || type === 'sad' || type === 'smug' || type === 'suspicious') { // slanted lid, skin coloured
    ctx.save(); ctx.clip(p); ctx.fillStyle = '#e9a982'; const inX = x - side * rx * 1.1, outX = x + side * rx * 1.1;
    const inY = type === 'angry' ? y - ry * 0.05 : type === 'suspicious' ? y - ry * 0.08 : type === 'smug' ? y - ry * 0.1 : y - ry * 0.65;
    const outY = type === 'angry' ? y - ry * 0.7 : type === 'suspicious' ? y - ry * 0.25 : type === 'smug' ? y - ry * 0.1 : y - ry * 0.05;
    const lid = new Path2D(); lid.moveTo(inX, inY); lid.lineTo(outX, outY); lid.lineTo(outX, y - ry * 1.2); lid.lineTo(inX, y - ry * 1.2); lid.closePath(); ctx.fill(lid); ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - side * rx, inY + (outY - inY) * 0.05); ctx.lineTo(x + side * rx, outY - (outY - inY) * 0.05); ctx.stroke();
    if (type === 'suspicious') {
      ctx.save(); ctx.clip(p); ctx.fillStyle = '#e9a982';
      ctx.fillRect(x - rx - 2, y + ry * 0.42, rx * 2 + 4, ry * 0.7);
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(x - rx, y + ry * 0.42); ctx.lineTo(x + rx, y + ry * 0.42); ctx.stroke();
    }
  }
  if (type === 'disgust') { // asymmetric disgusted squint (one eye squeezed narrow, one squinted!)
    ctx.save(); ctx.clip(p); ctx.fillStyle = '#e9a982';
    const topK = side < 0 ? 0.12 : -0.18;
    const botK = side < 0 ? 0.35 : 0.45;
    ctx.fillRect(x - rx - 2, y - ry - 2, rx * 2 + 4, ry * (1 + topK) + 2);
    ctx.fillRect(x - rx - 2, y + ry * botK, rx * 2 + 4, ry);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x - rx, y + ry * topK); ctx.lineTo(x + rx, y + ry * topK);
    ctx.moveTo(x - rx, y + ry * botK); ctx.lineTo(x + rx, y + ry * botK);
    ctx.stroke();
  }
  if (type === 'half' || type === 'tired') { // heavy lid
    ctx.save(); ctx.clip(p); ctx.fillStyle = '#e9a982';
    const lid = type === 'tired' ? 0.24 : 0.06;
    ctx.fillRect(x - rx - 2, y - ry - 2, rx * 2 + 4, ry * (1 + lid) + 2);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - rx, y + ry * lid); ctx.lineTo(x + rx, y + ry * lid); ctx.stroke();
  }
  if (type === 'teary') {
    ctx.fillStyle = 'rgba(140,210,255,.85)'; ctx.beginPath(); ctx.ellipse(x, y + ry - 4, rx * 0.9, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 8, y - 8, 6, 0, 7); ctx.fill();
  }
}
function drawMouth(ctx, x, y, type, open = 0) {
  ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const fillM = (p) => { ctx.fillStyle = '#7a2b3c'; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#e8707d'; ctx.beginPath(); ctx.ellipse(x, y + 22, 22, 12, 0, 0, 7); ctx.fill(); ctx.restore(); ctx.stroke(p); };
  if (type === 'smile') { ctx.beginPath(); ctx.arc(x, y - 14, 26, rad(30), rad(150)); ctx.stroke(); }
  else if (type === 'flat') { ctx.beginPath(); ctx.moveTo(x - 18, y); ctx.lineTo(x + 18, y); ctx.stroke(); }
  else if (type === 'frown') { ctx.beginPath(); ctx.arc(x, y + 20, 22, rad(215), rad(325)); ctx.stroke(); }
  else if (type === 'wavy') { ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(x - 24 + i * 6, y + (i % 2 ? 5 : -3)); ctx.stroke(); }
  else if (type === 'smirk') { ctx.beginPath(); ctx.moveTo(x - 18, y + 2); ctx.quadraticCurveTo(x + 6, y + 10, x + 24, y - 10); ctx.stroke(); }
  else if (type === 'o') { const p = pathEll(x, y + 4, 11 + open * 6, 14 + open * 10); fillM(p); }
  else if (type === 'grin') { const p = new Path2D(); p.moveTo(x - 34, y - 6); p.quadraticCurveTo(x, y - 2, x + 34, y - 6); p.quadraticCurveTo(x + 30, y + 34 + open * 8, x, y + 38 + open * 8); p.quadraticCurveTo(x - 30, y + 34 + open * 8, x - 34, y - 6); fillM(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#fff'; ctx.fillRect(x - 36, y - 10, 72, 13); ctx.restore(); ctx.stroke(p); }
  else if (type === 'yawn') { const p = pathEll(x, y + 14, 20, 26 + open * 6); fillM(p); }
  else if (type === 'talk') { const p = pathEll(x, y + 4, 18, 6 + open * 12); fillM(p); }
  else if (type === 'sad') { ctx.beginPath(); ctx.moveTo(x - 22, y + 10); ctx.quadraticCurveTo(x, y - 6, x + 22, y + 10); ctx.stroke(); }
  // LONG-FORM expressive mouths
  else if (type === 'scream') { const p = pathEll(x, y + 20, 30 + open * 6, 40 + open * 12); ctx.fillStyle = '#7a2b3c'; ctx.fill(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#e8707d'; ctx.beginPath(); ctx.ellipse(x, y + 58 + open * 10, 24, 14, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 40, y - 26, 80, 18); ctx.restore(); ctx.stroke(p); }
  else if (type === 'laugh') { const p = new Path2D(); p.moveTo(x - 38, y - 8); p.lineTo(x + 38, y - 8); p.quadraticCurveTo(x + 34, y + 44 + open * 10, x, y + 46 + open * 10); p.quadraticCurveTo(x - 34, y + 44 + open * 10, x - 38, y - 8); fillM(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#fff'; ctx.fillRect(x - 40, y - 12, 80, 14); ctx.restore(); ctx.stroke(p); }
  else if (type === 'teeth') { const p = new Path2D(); p.roundRect(x - 32, y - 14, 64, 28, 10); ctx.fillStyle = '#fff'; ctx.fill(p); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); for (let i = -2; i <= 2; i++) { ctx.moveTo(x + i * 12, y - 13); ctx.lineTo(x + i * 12, y + 13); } ctx.stroke(); ctx.lineWidth = LW; ctx.stroke(p); }
  else if (type === 'tongue') { ctx.beginPath(); ctx.arc(x, y - 14, 26, rad(30), rad(150)); ctx.stroke(); const t = pathEll(x + 8, y + 16, 12, 15); ctx.fillStyle = '#ff7f8f'; ctx.fill(t); ctx.stroke(t); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 8, y + 8); ctx.lineTo(x + 8, y + 22); ctx.stroke(); }
  else if (type === 'pout') { const p = pathEll(x + 4, y + 2, 10, 8); ctx.fillStyle = '#d9667a'; ctx.fill(p); ctx.stroke(p); }
  else if (type === 'kiss') { const p = new Path2D(); p.moveTo(x - 10, y - 4); p.quadraticCurveTo(x, y - 12, x + 10, y - 4); p.quadraticCurveTo(x + 14, y + 2, x + 8, y + 8); p.quadraticCurveTo(x, y + 14, x - 8, y + 8); p.quadraticCurveTo(x - 14, y + 2, x - 10, y - 4); ctx.fillStyle = '#e26a7e'; ctx.fill(p); ctx.stroke(p); }
  else if (type === 'puff') { ctx.beginPath(); ctx.moveTo(x - 12, y + 2); ctx.quadraticCurveTo(x, y - 2, x + 12, y + 2); ctx.stroke(); }
  else if (type === 'disgust') { const p = new Path2D(); p.moveTo(x - 26, y + 10); p.quadraticCurveTo(x - 8, y - 12, x + 12, y - 6); p.quadraticCurveTo(x + 24, y, x + 26, y + 12); p.quadraticCurveTo(x + 4, y + 2, x - 26, y + 10); ctx.fillStyle = '#fff'; ctx.fill(p); ctx.stroke(p); }
  else if (type === 'fear') { const p = new Path2D(); p.moveTo(x - 28, y + 18); p.quadraticCurveTo(x - 24, y - 16, x, y - 16); p.quadraticCurveTo(x + 24, y - 16, x + 28, y + 18); p.quadraticCurveTo(x, y + 26, x - 28, y + 18); fillM(p); ctx.save(); ctx.clip(p); ctx.fillStyle = '#fff'; ctx.fillRect(x - 30, y - 18, 60, 11); ctx.fillRect(x - 24, y + 12, 48, 10); ctx.restore(); ctx.stroke(p); }
  else if (type === 'shocked') { const p = new Path2D(); p.moveTo(x - 28, y + 4); p.quadraticCurveTo(x - 8, y - 8, x + 28, y - 10); p.quadraticCurveTo(x + 30, y + 10, x + 12, y + 14); p.quadraticCurveTo(x - 16, y + 18, x - 28, y + 4); ctx.fillStyle = '#fff'; ctx.fill(p); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 24, y + 4); ctx.lineTo(x + 26, y + 1); for (let i = -2; i <= 2; i++) { ctx.moveTo(x + i * 10, y - 7); ctx.lineTo(x + i * 10, y + 13); } ctx.stroke(); ctx.lineWidth = LW; ctx.stroke(p); }
  else if (type === 'smile2') { const p = new Path2D(); p.moveTo(x - 34, y - 6); p.quadraticCurveTo(x, y - 2, x + 34, y - 6); p.quadraticCurveTo(x + 32, y + 22, x, y + 24); p.quadraticCurveTo(x - 32, y + 22, x - 34, y - 6); ctx.fillStyle = '#fff'; ctx.fill(p); ctx.lineWidth = 3; ctx.beginPath(); for (let i = -2; i <= 2; i++) { ctx.moveTo(x + i * 11, y - 4); ctx.lineTo(x + i * 11, y + 21); } ctx.stroke(); ctx.lineWidth = LW; ctx.stroke(p); }
  else if (type === 'surprisedSmall') { const p = pathEll(x, y + 4, 8, 11); fillM(p); }
  else if (type === 'cat') { ctx.beginPath(); ctx.arc(x - 11, y - 2, 11, rad(10), rad(170)); ctx.moveTo(x + 22, y - 2); ctx.arc(x + 11, y - 2, 11, rad(10), rad(170)); ctx.stroke(); }
}
function drawBrows(ctx, hx, hy, type) {
  ctx.lineWidth = LW + 1; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  const b = (x, y, a, side) => { ctx.beginPath(); ctx.moveTo(x - 16, y - side * a); ctx.lineTo(x + 16, y + side * a); ctx.stroke(); };
  const y = hy - 62;
  const off = { neutral: [0, 0], raised: [0, -14], angry: [10, 5], worried: [-10, -4], skeptic: [0, 0], sad: [-14, -6], furious: [16, 9], shock: [0, -24], disgust: [0, 0] }[type] || [0, 0];
  if (type === 'skeptic') { b(hx - 44, y + 6, 4, 1); b(hx + 44, y - 16, -6, 1); return; }
  if (type === 'disgust') { b(hx - 44, y + 10, 10, 1); b(hx + 44, y - 10, -4, 1); return; }
  b(hx - 44, y + off[1], off[0], 1); b(hx + 44, y + off[1], off[0], -1);
}

// Ready-to-use expressive pose presets matching all reference expressions!
export const EXPRESSIONS = {
  idle:       { eyes: 'open',       brows: 'neutral', mouth: 'smile',          armL: [10, 4],    armR: [10, 4] },
  smile:      { eyes: 'open',       brows: 'neutral', mouth: 'smile',          armL: [12, 6],    armR: [145, 165] },
  smile2:     { eyes: 'open',       brows: 'raised',  mouth: 'smile2',         armL: [24, 12],   armR: [148, 168] },
  happy:      { eyes: 'happy',      brows: 'raised',  mouth: 'laugh',          armL: [140, 160], armR: [140, 160], mouthOpen: 0.7 },
  happy2:     { eyes: 'open',       brows: 'raised',  mouth: 'grin',           armL: [24, 10],   armR: [150, 170], mouthOpen: 0.35 },
  kiss:       { eyes: 'half',       brows: 'neutral', mouth: 'kiss',           armL: [18, 10],   armR: [120, 140], blushBig: true },
  puff:       { eyes: 'angry',      brows: 'angry',   mouth: 'puff',           armL: [35, -35],  armR: [35, -35],  puff: true },
  sad:        { eyes: 'sad',        brows: 'sad',     mouth: 'sad',            armL: [4, 2],     armR: [4, 2],     gloom: true, lean: -3 },
  angry:      { eyes: 'angry',      brows: 'angry',   mouth: 'frown',          armL: [42, -45],  armR: [42, -45],  lean: 4 },
  angry2:     { eyes: 'angry',      brows: 'furious', mouth: 'teeth',          armL: [50, -55],  armR: [130, 150], vein: true, lean: 6 },
  disgust:    { eyes: 'disgust',    brows: 'disgust', mouth: 'disgust',        armL: [22, 10],   armR: [85, 105],  lean: -6 },
  fear:       { eyes: 'wide',       brows: 'worried', mouth: 'fear',           armL: [115, 145], armR: [115, 145], sweat: true, lean: -5 },
  fear2:      { eyes: 'wide',       brows: 'shock',   mouth: 'scream',         armL: [145, 165], armR: [145, 165], sweat: true, lean: -7 },
  shocked:    { eyes: 'shock',      brows: 'shock',   mouth: 'shocked',        armL: [95, 120],  armR: [95, 120],  sweat: true },
  surprised:  { eyes: 'wide',       brows: 'raised',  mouth: 'surprisedSmall', armL: [24, 16],   armR: [24, 16] },
  surprised2: { eyes: 'wide',       brows: 'shock',   mouth: 'o',              armL: [110, 130], armR: [110, 130], mouthOpen: 0.8 },
  suspicious: { eyes: 'suspicious', brows: 'skeptic', mouth: 'smirk',          armL: [35, -35],  armR: [16, 6],    look: [0.8, 0] },
  tired:      { eyes: 'tired',      brows: 'sad',     mouth: 'frown',          armL: [4, 2],     armR: [4, 2],     lean: -2 },
};

// ---------- body ----------
export function drawChar(ctx, who, st = {}) {
  if (who === 'flamingo') return drawFlamingo(ctx, st);
  if (who === 'ayam') return drawAyam(ctx, st);
  if (who === 'hyena') return drawHyena(ctx, st);
  if (who === 'gurita') return drawGurita(ctx, st);
  if (who === 'kaiju') return drawKaiju(ctx, st);
  if (who === 'ptero') return drawPtero(ctx, st);
  if (who === 'alien') return drawAlien(ctx, st);
  if (who === 'cacing') return drawWorm(ctx, st);
  if (who === 'konsol') return drawKonsol(ctx, st);
  if (who === 'hantu') return drawHantu(ctx, st);
  if (who === 'otak') return drawOtak(ctx, st);
  if (who === 'nenek') return drawNenek(ctx, st);
  if (who === 'kupu') return drawKupu(ctx, st);
  if (who === 'lalat') return drawLalat(ctx, st);
  if (who === 'baterai') return drawBaterai(ctx, st);
  if (who === 'kucing') return drawKucing(ctx, st);
  if (who === 'sandal') return drawSandal(ctx, st);
  if (who === 'kambing') return drawKambing(ctx, st);
  const o = OUTFITS[who];
  const sit = !!st.sit;
  const dy = sit ? 70 : 0;
  const squash = st.squash || 0; // vertical squash for bounces
  const lean = st.lean || 0; // degrees
  const headTilt = st.headTilt || 0;
  ctx.save();
  // squash about the soles
  ctx.translate(300, SOLE); ctx.scale(1 + squash * 0.5, 1 - squash); ctx.rotate(rad(lean)); ctx.translate(-300, -SOLE);

  // legs
  const hipY = 700 + dy;
  if (!sit) {
    for (const s of [-1, 1]) {
      const p = new Path2D(); p.roundRect(300 + s * 42 - 30, hipY - 10, 60, SOLE - 30 - hipY + 10, 22);
      drawPath(ctx, p, o.skin, o.skinSh, s * 10, 0);
      ctx.strokeStyle = o.skinSh || INK; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(300 + s * 42, hipY + 175, 12, 0.3, Math.PI - 0.3); ctx.stroke(); // knee
      if (o.socks) { const sk = new Path2D(); sk.roundRect(300 + s * 42 - 30, SOLE - 74, 60, 50, 10); drawPath(ctx, sk, o.socks, null); ctx.strokeStyle = 'rgba(75,35,70,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(300 + s * 42 - 26, SOLE - 62); ctx.lineTo(300 + s * 42 + 26, SOLE - 62); ctx.stroke(); }
      if (o.shoe && !(st.sandalL || st.sandalR)) {
        const sx = 300 + s * 46, sy = SOLE - 16;
        drawPath(ctx, pathEll(sx, sy, 46, 20), o.shoe, null);
        ctx.fillStyle = '#f3f1ea'; ctx.beginPath(); ctx.ellipse(sx, sy + 12, 44, 7, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 44, sy + 10); ctx.lineTo(sx + 44, sy + 10); ctx.stroke();
        ctx.strokeStyle = '#f3f1ea'; ctx.lineWidth = 3.5; for (const k of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(sx + k - 6, sy - 12); ctx.lineTo(sx + k + 6, sy - 6); ctx.stroke(); }
      } else {
        const fx = 300 + s * 46, fy = SOLE - 16;
        const sc = (s < 0 ? st.sandalL : st.sandalR) || (o.sandal ? (st.sandalOdd && s > 0 ? '#3aa0d8' : o.sandal) : null);
        if (sc) { drawPath(ctx, pathEll(fx + s * 4, fy + 8, 50, 14), sc, null); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(fx - 40, fy + 10, 80, 4); }
        drawPath(ctx, pathEll(fx, fy, 40, 18), o.skin, o.skinSh);
        if (sc) { ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(fx - 30, fy + 4); ctx.lineTo(fx + s * 12, fy - 10); ctx.lineTo(fx + 30, fy + 4); ctx.stroke(); ctx.strokeStyle = sc; ctx.lineWidth = 5; ctx.stroke(); }
        ctx.strokeStyle = INK; ctx.lineWidth = 3; for (const k of [-1, 0, 1, 2]) { const tx = fx + s * (14 + k * 7); ctx.beginPath(); ctx.moveTo(tx, fy - 6); ctx.lineTo(tx, fy + 4); ctx.stroke(); }
      }
    }
    if (o.daster) {
      const p = new Path2D(); p.moveTo(214, hipY - 40); p.lineTo(386, hipY - 40); p.quadraticCurveTo(410, hipY + 120, 420, SOLE - 70); p.quadraticCurveTo(300, SOLE - 50, 180, SOLE - 70); p.quadraticCurveTo(190, hipY + 120, 214, hipY - 40); p.closePath();
      drawPath(ctx, p, o.shirt, o.shirtSh, -16, 0);
      ctx.save(); ctx.clip(p); for (let y = hipY; y < SOLE; y += 56) for (let x = 190; x < 420; x += 56) { const ox = ((y - hipY) / 56) % 2 ? 28 : 0; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; ctx.fillStyle = o.daster; ctx.beginPath(); ctx.arc(x + ox + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 0, 7); ctx.fill(); } ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x + ox, y, 4, 0, 7); ctx.fill(); }
      ctx.strokeStyle = 'rgba(75,35,70,.35)'; ctx.lineWidth = 4; for (const x of [250, 300, 350]) { ctx.beginPath(); ctx.moveTo(x, hipY + 60); ctx.quadraticCurveTo(x + 8, hipY + 160, x - 4, SOLE - 80); ctx.stroke(); }
      ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(p);
    } else if (o.sarong) {
      const p = new Path2D(); p.moveTo(218, hipY - 30); p.lineTo(382, hipY - 30); p.lineTo(404, SOLE - 78); p.quadraticCurveTo(300, SOLE - 62, 196, SOLE - 78); p.closePath();
      drawPath(ctx, p, o.sarong, o.pantsSh, -16, 0);
      ctx.save(); ctx.clip(p); ctx.fillStyle = o.sarongB; for (const y of [hipY + 40, hipY + 110, hipY + 180]) ctx.fillRect(180, y, 240, 14);
      ctx.fillStyle = o.pantsSh; for (let x = 200; x < 400; x += 46) { ctx.beginPath(); ctx.moveTo(x, hipY + 64); ctx.lineTo(x + 16, hipY + 80); ctx.lineTo(x, hipY + 96); ctx.lineTo(x - 16, hipY + 80); ctx.fill(); }
      ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(p);
      ctx.beginPath(); ctx.moveTo(300, hipY - 26); ctx.lineTo(314, SOLE - 70); ctx.lineWidth = 4; ctx.stroke(); ctx.lineWidth = LW;
    } else {
    // shorts / trousers
    const longPants = who === 'dosen' || who === 'petani' || who === 'ilmuwan' || who === 'apoteker' || who === 'sultan' || who === 'satpam' || who === 'pendatang';
    const ph = longPants ? (who === 'petani' ? 200 : 245) : 120;
    const p = new Path2D(); p.moveTo(222, hipY - 30); p.lineTo(378, hipY - 30); p.lineTo(388, hipY + ph); p.lineTo(306, hipY + ph); p.lineTo(300, hipY + 40); p.lineTo(294, hipY + ph); p.lineTo(212, hipY + ph); p.closePath();
    drawPath(ctx, p, o.pants, o.pantsSh, -16, 0);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(224, hipY - 12); ctx.lineTo(376, hipY - 12); ctx.stroke(); // waistband
    ctx.beginPath(); ctx.moveTo(300, hipY - 12); ctx.quadraticCurveTo(304, hipY + 14, 300, hipY + 32); ctx.stroke(); // fly
    for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(300 + s2 * 58, hipY - 10); ctx.quadraticCurveTo(300 + s2 * 66, hipY + 16, 300 + s2 * 76, hipY + 30); ctx.stroke(); } // pockets
    if (o.cargo) for (const s2 of [-1, 1]) { const cp = new Path2D(); cp.roundRect(300 + s2 * 62 - 24, hipY + 46, 48, 50, 6); drawPath(ctx, cp, o.pantsSh, null); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(300 + s2 * 62 - 24, hipY + 60); ctx.lineTo(300 + s2 * 62 + 24, hipY + 60); ctx.stroke(); }
    ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(30,20,40,.4)'; ctx.lineWidth = 3;
    for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(300 + s2 * 12, hipY + ph - 12); ctx.lineTo(300 + s2 * 84, hipY + ph - 12); ctx.stroke(); } ctx.restore();
    }
  } else {
    // sitting front view: thighs foreshortened, shins down to floor
    for (const s of [-1, 1]) {
      const sh = new Path2D(); sh.roundRect(300 + s * 52 - 29, hipY + 30, 58, SOLE - 30 - hipY - 30, 22);
      drawPath(ctx, sh, o.skin, o.skinSh, s * 10, 0);
      if (o.shoe) drawPath(ctx, pathEll(300 + s * 56, SOLE - 16, 46, 20), o.shoe, null);
      const th = pathEll(300 + s * 52, hipY + 22, 56, 40);
      drawPath(ctx, th, o.pants, o.pantsSh, -12, 0);
    }
  }

  // torso
  ctx.save();
  ctx.translate(300, hipY); ctx.rotate(rad(st.torsoLean || 0)); ctx.translate(-300, -hipY);
  const top = 455 + dy;
  const torso = new Path2D();
  if (o.coat) { torso.moveTo(215, top + 20); torso.quadraticCurveTo(300, top - 14, 385, top + 20); torso.lineTo(400, hipY + 60); torso.lineTo(200, hipY + 60); torso.closePath(); }
  else { torso.moveTo(212, top + 22); torso.quadraticCurveTo(300, top - 12, 388, top + 22); torso.lineTo(396, hipY - 6); torso.quadraticCurveTo(300, hipY + 10, 204, hipY - 6); torso.closePath(); }
  drawPath(ctx, torso, o.shirt, o.shirtSh, -18, 0);
  if (!o.coat) {
    ctx.save(); ctx.clip(torso);
    ctx.strokeStyle = 'rgba(75,35,70,.38)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(236, hipY - 40); ctx.quadraticCurveTo(258, hipY - 30, 272, hipY - 48); ctx.stroke(); // folds
    ctx.beginPath(); ctx.moveTo(340, hipY - 30); ctx.quadraticCurveTo(356, hipY - 22, 368, hipY - 40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(232, top + 70); ctx.quadraticCurveTo(244, top + 90, 240, top + 112); ctx.stroke(); // armpit fold
    ctx.beginPath(); ctx.moveTo(368, top + 70); ctx.quadraticCurveTo(356, top + 90, 360, top + 112); ctx.stroke();
    ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(75,35,70,.4)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(206, hipY - 18); ctx.quadraticCurveTo(300, hipY - 2, 394, hipY - 18); ctx.stroke(); // hem stitch
    ctx.restore();
    if (o.collar) { for (const s2 of [-1, 1]) { const c = new Path2D(); c.moveTo(300, top + 28); c.lineTo(300 + s2 * 42, top - 2); c.lineTo(300 + s2 * 52, top + 34); c.closePath(); drawPath(ctx, c, o.collar, '#dcdcd4', 0, 0); } }
    if (o.badge) { drawPath(ctx, pathEll(250, top + 92, 15, 18), o.badge, null); }
    // round collar band
    if (!o.collar) { ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(268, top + 2); ctx.quadraticCurveTo(300, top + 34, 332, top + 2); ctx.stroke(); }
    if (!o.collar) { ctx.strokeStyle = o.shirtSh; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(272, top + 8); ctx.quadraticCurveTo(300, top + 36, 328, top + 8); ctx.stroke(); }
  }
  if (o.daster) { ctx.save(); ctx.clip(torso); for (let y = top + 30; y < hipY + 20; y += 56) for (let x = 210; x < 400; x += 56) { const ox = ((y - top) / 56 | 0) % 2 ? 28 : 0; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; ctx.fillStyle = o.daster; ctx.beginPath(); ctx.arc(x + ox + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 0, 7); ctx.fill(); } ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x + ox, y, 4, 0, 7); ctx.fill(); } ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(torso); }
  if (o.logo === 'bolt') { const b = new Path2D(); b.moveTo(312, top + 70); b.lineTo(276, top + 136); b.lineTo(300, top + 136); b.lineTo(286, top + 190); b.lineTo(330, top + 118); b.lineTo(304, top + 118); b.closePath(); drawPath(ctx, b, '#fbf8ef', null); }
  if (o.epaulet) { for (const s2 of [-1, 1]) { const e = new Path2D(); e.roundRect(300 + s2 * 70 - 26, top + 2, 52, 18, 6); drawPath(ctx, e, o.epaulet, null); } ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(300, top + 30); ctx.lineTo(300, hipY - 8); ctx.stroke(); for (let i = 0; i < 4; i++) drawPath(ctx, pathEll(310, top + 70 + i * 44, 5, 5), '#e8e4d8', null); rrect(ctx, 326, top + 64, 48, 40, 6); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); }
  if (o.batik) { // simple batik kawung dots
    ctx.save(); ctx.clip(torso); ctx.strokeStyle = '#e8c07a'; ctx.lineWidth = 4;
    for (let y = top; y < hipY + 40; y += 44) for (let x = 200; x < 410; x += 44) { const ox = ((y - top) / 44) % 2 ? 22 : 0; ctx.beginPath(); ctx.ellipse(x + ox, y, 12, 7, 0.8, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x + ox, y, 12, 7, -0.8, 0, 7); ctx.stroke(); }
    ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(torso);
  }
  if (o.coat) { // lapels + inner shirt
    ctx.fillStyle = o.inner || '#9fc3d8'; ctx.beginPath(); ctx.moveTo(270, top + 2); ctx.lineTo(300, top + 70); ctx.lineTo(330, top + 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(268, top + 4); ctx.lineTo(300, top + 90); ctx.lineTo(332, top + 4); ctx.moveTo(300, top + 90); ctx.lineTo(300, hipY + 55); ctx.stroke();
    if (!o.bowtie) { ctx.fillStyle = '#5aa0c8'; ctx.fillRect(342, top + 70, 26, 7); } // pen
    if (o.apron) { const ap = new Path2D(); ap.moveTo(244, top + 96); ap.lineTo(356, top + 96); ap.lineTo(372, hipY + 150); ap.quadraticCurveTo(300, hipY + 162, 228, hipY + 150); ap.closePath(); drawPath(ctx, ap, o.apron, '#dcd8cc', -10, 0); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(244, top + 96); ctx.lineTo(270, top + 6); ctx.moveTo(356, top + 96); ctx.lineTo(330, top + 6); ctx.stroke(); rrect(ctx, 270, hipY + 40, 60, 46, 6); ctx.fillStyle = '#ebe7dc'; ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); }
    if (o.bowtie) { const b = new Path2D(); b.moveTo(300, top + 22); b.lineTo(272, top + 8); b.lineTo(272, top + 38); b.closePath(); b.moveTo(300, top + 22); b.lineTo(328, top + 8); b.lineTo(328, top + 38); b.closePath(); drawPath(ctx, b, o.bowtie, null); drawPath(ctx, pathEll(300, top + 22, 8, 8), o.bowtie, null); }
    if (o.steto) { ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(262, top + 8); ctx.quadraticCurveTo(250, top + 120, 300, top + 150); ctx.quadraticCurveTo(350, top + 120, 338, top + 8); ctx.stroke(); ctx.strokeStyle = '#5b5f6b'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(300, top + 150); ctx.lineTo(300, top + 200); ctx.stroke(); drawPath(ctx, pathEll(300, top + 214, 18, 18), '#c0c4cc', null); }
    if (o.watch) { ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(306, top + 150); ctx.quadraticCurveTo(334, top + 176, 360, top + 150); ctx.stroke(); drawPath(ctx, pathEll(362, top + 152, 9, 9), '#f2c14e', null); for (let i = 0; i < 3; i++) drawPath(ctx, pathEll(300, top + 110 + i * 46, 6, 6), '#f2c14e', null); }
  }
  if (o.tank) { // tank-top straps: show skin shoulders
    ctx.fillStyle = o.skin; ctx.beginPath(); ctx.moveTo(214, top + 22); ctx.quadraticCurveTo(240, top - 4, 262, top + 4); ctx.lineTo(258, top + 46); ctx.quadraticCurveTo(232, top + 40, 214, top + 22); ctx.fill();
    ctx.beginPath(); ctx.moveTo(386, top + 22); ctx.quadraticCurveTo(360, top - 4, 338, top + 4); ctx.lineTo(342, top + 46); ctx.quadraticCurveTo(368, top + 40, 386, top + 22); ctx.fill();
  }
  if (who === 'dimas') { // pocket + small stain
    rrect(ctx, 318, top + 60, 44, 40, 6); ctx.fillStyle = o.shirtSh; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  }
  if (o.towel) { // towel over shoulder
    const t = new Path2D(); t.moveTo(230, top + 6); t.quadraticCurveTo(300, top + 40, 372, top + 6); t.lineTo(380, top + 30); t.lineTo(360, top + 150); t.lineTo(334, top + 150); t.lineTo(344, top + 44); t.quadraticCurveTo(300, top + 64, 240, top + 34); t.closePath();
    drawPath(ctx, t, '#f6f0e2', '#dcd2bd', -8, 0);
  }

  if (st.garland) { // flower lei
    for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.05 + i / 12 * 0.9); const x = 300 - Math.cos(a) * 92, y = top + 6 + Math.sin(a) * 88; drawPath(ctx, pathEll(x, y, 17, 17), ['#ff6f91', '#ffd23f', '#ff9f43'][i % 3], null); ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); }
  }
  // arms
  const shY = top + 30;
  const [a1L, a2L] = st.armL || [10, 6];
  const [a1R, a2R] = st.armR || [10, 6];
  const sleeve = o.tank ? null : (o.coat ? o.shirt : o.shirt);
  const L = drawArm(ctx, o, 222, shY, -1, a1L, a2L, sleeve);
  const R = drawArm(ctx, o, 378, shY, 1, a1R, a2R, sleeve);

  // neck + head
  const hx = 300 + (st.headX || 0), hy = 320 + dy + (st.headY || 0);
  ctx.save(); ctx.translate(hx, hy + 120); ctx.rotate(rad(headTilt)); ctx.translate(-hx, -(hy + 120));
  drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(272, hy + 100, 56, 50, 12); return p; })(), o.skin, o.skinSh, -8, 0);
  ctx.fillStyle = 'rgba(120,60,50,.28)'; ctx.beginPath(); ctx.ellipse(300, hy + 112, 30, 10, 0, 0, Math.PI); ctx.fill();
  drawHead(ctx, o, who, hx, hy, st);
  ctx.restore();

  // held props (drawn after head so hands stay on top where needed)
  if (st.prop) drawProp(ctx, st.prop, st.propHand === 'L' ? L : R, st, o);
  ctx.restore(); // torso
  ctx.restore();
  return { L, R };
}

function drawHead(ctx, o, who, hx, hy, st) {
  const W = 128, H = 140;
  // back hair / hijab
  if (o.hairStyle === 'hijab') {
    const hj = new Path2D(); hj.ellipse(hx, hy + 6, W + 22, H + 16, 0, 0, Math.PI * 2);
    hj.moveTo(hx - W - 10, hy + 60); hj.quadraticCurveTo(hx, hy + 250, hx + W + 10, hy + 60);
    drawPath(ctx, hj, o.hijab, o.hijabSh, -16, 0);
  }
  if (o.hairStyle === 'long') {
    const lh = new Path2D(); lh.moveTo(hx - W * 1.1, hy - 40); lh.bezierCurveTo(hx - W * 1.25, hy - H * 1.35, hx + W * 1.25, hy - H * 1.35, hx + W * 1.1, hy - 40);
    lh.quadraticCurveTo(hx + W * 1.3, hy + 120, hx + W * 1.05, hy + 200); lh.lineTo(hx - W * 1.05, hy + 200); lh.quadraticCurveTo(hx - W * 1.3, hy + 120, hx - W * 1.1, hy - 40);
    drawPath(ctx, lh, o.hair, '#3a2a34', 12, 0);
  }
  const head = new Path2D();
  // bean: slightly wider at the cheeks
  head.moveTo(hx, hy - H);
  head.bezierCurveTo(hx + W * 0.95, hy - H, hx + W * 1.08, hy - 10, hx + W * 0.98, hy + 50);
  head.bezierCurveTo(hx + W * 0.85, hy + H * 1.02, hx - W * 0.85, hy + H * 1.02, hx - W * 0.98, hy + 50);
  head.bezierCurveTo(hx - W * 1.08, hy - 10, hx - W * 0.95, hy - H, hx, hy - H);
  if (o.hairStyle === 'hijab') {
    // face opening only
    const face = pathEll(hx, hy + 22, W * 0.8, H * 0.86);
    drawPath(ctx, face, o.skin, o.skinSh, -12, 0);
  } else {
    // ears
    for (const s of [-1, 1]) { drawPath(ctx, pathEll(hx + s * (W + 4), hy + 22, 22, 30), o.skin, o.skinSh, -6, 0); ctx.strokeStyle = o.skinSh || INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hx + s * (W + 6), hy + 22, 11, s > 0 ? -1.2 : Math.PI - 1.9, s > 0 ? 1.9 : Math.PI + 1.2); ctx.stroke(); }
    drawPath(ctx, head, o.skin, o.skinSh, -16, 0);
  }
  // hair
  ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  if (o.hairStyle === 'spiky') {
    const h = new Path2D(); h.moveTo(hx - W * 1.02, hy - 4);
    const tips = [[-1.0, -96], [-0.72, -160], [-0.36, -184], [0.02, -192], [0.4, -182], [0.74, -156], [1.0, -94]];
    h.quadraticCurveTo(hx - W * 1.12, hy - 60, hx + tips[0][0] * W, hy + tips[0][1]);
    for (let i = 1; i < tips.length; i++) { const [ax, ay] = tips[i - 1], [bx, by] = tips[i]; const mx = (ax + bx) / 2, my = (ay + by) / 2 + 30; h.quadraticCurveTo(hx + mx * W, hy + my, hx + bx * W, hy + by); }
    h.quadraticCurveTo(hx + W * 1.12, hy - 60, hx + W * 1.02, hy - 4);
    h.quadraticCurveTo(hx + W * 0.92, hy - 70, hx + W * 0.55, hy - 92); h.quadraticCurveTo(hx + W * 0.1, hy - 78, hx - W * 0.25, hy - 96); h.quadraticCurveTo(hx - W * 0.75, hy - 88, hx - W * 1.02, hy - 4);
    h.closePath(); drawPath(ctx, h, o.hair, '#46304a', 10, 8);
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(hx - W * 0.2, hy - 60, W * 0.75, -2.35, -1.75); ctx.stroke(); ctx.lineWidth = LW; ctx.strokeStyle = INK;
  } else if (o.hairStyle === 'messy') {
    const h = new Path2D();
    h.moveTo(hx - W * 1.0, hy - 6);
    const spikes = [[-1.05, -60], [-1.0, -112], [-0.78, -150], [-0.55, -132], [-0.36, -178], [-0.1, -146], [0.12, -186], [0.34, -148], [0.58, -170], [0.78, -128], [1.02, -122], [1.05, -40]];
    for (let i = 0; i < spikes.length; i++) { const [sx, sy] = spikes[i]; h.lineTo(hx + sx * W, hy + sy); if (i < spikes.length - 1) { const [nx, ny] = spikes[i + 1]; h.lineTo(hx + (sx + nx) / 2 * W, hy + (sy + ny) / 2 + 26); } }
    h.quadraticCurveTo(hx + W * 0.6, hy - 92, hx + W * 0.1, hy - 86);
    h.quadraticCurveTo(hx - W * 0.5, hy - 96, hx - W * 1.0, hy - 6);
    drawPath(ctx, h, o.hair, '#46304a', 10, 10);
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const [x1, y1, x2, y2] of [[-0.5, -120, -0.3, -132], [-0.15, -128, 0.05, -136], [0.25, -126, 0.42, -132]]) { ctx.beginPath(); ctx.moveTo(hx + x1 * W, hy + y1); ctx.lineTo(hx + x2 * W, hy + y2); ctx.stroke(); }
    // stray strand (bed hair)
    ctx.beginPath(); ctx.moveTo(hx + 20, hy - 180); ctx.quadraticCurveTo(hx + 60, hy - 230, hx + 30, hy - 240); ctx.lineWidth = 9; ctx.stroke(); ctx.strokeStyle = o.hair; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = LW; ctx.strokeStyle = INK;
  } else if (o.hairStyle === 'short') {
    const h = new Path2D(); h.moveTo(hx - W, hy - 10); h.bezierCurveTo(hx - W * 1.05, hy - H * 1.2, hx + W * 1.05, hy - H * 1.2, hx + W, hy - 10);
    h.quadraticCurveTo(hx + W * 0.7, hy - 84, hx, hy - 90); h.quadraticCurveTo(hx - W * 0.7, hy - 84, hx - W, hy - 10);
    drawPath(ctx, h, o.hair, null);
  } else if (o.hairStyle === 'long') {
    const h = new Path2D(); h.moveTo(hx - W, hy - 10); h.bezierCurveTo(hx - W * 1.05, hy - H * 1.22, hx + W * 1.05, hy - H * 1.22, hx + W, hy - 10);
    h.quadraticCurveTo(hx + W * 0.5, hy - 100, hx - W * 0.2, hy - 80); h.quadraticCurveTo(hx - W * 0.7, hy - 74, hx - W, hy - 10);
    drawPath(ctx, h, o.hair, null);
  } else if (o.hairStyle === 'bun') {
    const h = new Path2D(); h.moveTo(hx - W, hy - 10); h.bezierCurveTo(hx - W * 1.05, hy - H * 1.2, hx + W * 1.05, hy - H * 1.2, hx + W, hy - 10);
    h.quadraticCurveTo(hx + W * 0.75, hy - 96, hx, hy - 104); h.quadraticCurveTo(hx - W * 0.75, hy - 96, hx - W, hy - 10);
    drawPath(ctx, h, o.hair, null);
    if (o.rollers) for (const [dx, dy, r] of [[-70, -128, 0.5], [0, -150, 0], [70, -128, -0.5]]) { ctx.save(); ctx.translate(hx + dx, hy + dy); ctx.rotate(r); const rl = new Path2D(); rl.roundRect(-34, -20, 68, 40, 18); drawPath(ctx, rl, o.rollers, '#e57fa8', 0, 0); ctx.strokeStyle = 'rgba(75,35,70,.5)'; ctx.lineWidth = 3; for (const k of [-14, 0, 14]) { ctx.beginPath(); ctx.moveTo(k, -18); ctx.lineTo(k, 18); ctx.stroke(); } ctx.restore(); }
  } else if (o.hairStyle === 'bald') {
    for (const s of [-1, 1]) { const h = new Path2D(); h.moveTo(hx + s * W * 0.98, hy + 30); h.quadraticCurveTo(hx + s * W * 1.12, hy - 50, hx + s * W * 0.72, hy - 96); h.quadraticCurveTo(hx + s * W * 0.82, hy - 30, hx + s * W * 0.98, hy + 30); drawPath(ctx, h, o.hair, null); }
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(hx - 40, hy - 108, 26, 10, -0.3, 0, 7); ctx.fill();
  }
  if (o.cap) { // backwards cap
    const c = new Path2D(); c.moveTo(hx - W * 1.04, hy - 66); c.bezierCurveTo(hx - W, hy - H * 1.4, hx + W, hy - H * 1.4, hx + W * 1.04, hy - 66); c.quadraticCurveTo(hx, hy - 84, hx - W * 1.04, hy - 66); c.closePath();
    drawPath(ctx, c, o.cap, '#a8332b', 12, 8);
    drawPath(ctx, pathEll(hx + W * 0.2, hy - 160, 20, 10), '#f3f1ea', null); ctx.strokeStyle = 'rgba(75,35,70,.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx - W * 0.5, hy - 150); ctx.quadraticCurveTo(hx, hy - 186, hx + W * 0.5, hy - 150); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = LW;
  }
  if (o.peakCap) { const c = new Path2D(); c.moveTo(hx - W * 1.0, hy - 70); c.bezierCurveTo(hx - W * 1.1, hy - H * 1.55, hx + W * 1.1, hy - H * 1.55, hx + W * 1.0, hy - 70); c.closePath(); drawPath(ctx, c, o.peakCap, '#141b2e', 12, 6);
    const v = new Path2D(); v.moveTo(hx - W * 1.05, hy - 70); v.quadraticCurveTo(hx, hy - 30, hx + W * 1.05, hy - 70); v.quadraticCurveTo(hx, hy - 52, hx - W * 1.05, hy - 70); drawPath(ctx, v, '#11141f', null);
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(hx - W * 0.9, hy - 92, W * 1.8, 10); const bd = new Path2D(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 12 : 26; bd.lineTo(hx + Math.cos(a) * r, hy - 140 + Math.sin(a) * r); } bd.closePath(); drawPath(ctx, bd, '#f2c14e', null); }
  if (o.headband) { const b = new Path2D(); b.moveTo(hx - W * 1.02, hy - 62); b.quadraticCurveTo(hx, hy - 112, hx + W * 1.02, hy - 62); b.lineTo(hx + W * 1.0, hy - 34); b.quadraticCurveTo(hx, hy - 82, hx - W * 1.0, hy - 34); b.closePath(); drawPath(ctx, b, o.headband, null); drawPath(ctx, pathEll(hx + W * 1.08, hy - 40, 16, 26, 0.5), o.headband, null); }
  if (o.flower) { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; drawPath(ctx, pathEll(hx + W * 0.92 + Math.cos(a) * 20, hy - 70 + Math.sin(a) * 20, 15, 15), o.flower, null); } drawPath(ctx, pathEll(hx + W * 0.92, hy - 70, 10, 10), '#ffd23f', null); }
  if (o.peci) { const pc = new Path2D(); pc.moveTo(hx - W * 0.86, hy - 70); pc.lineTo(hx - W * 0.8, hy - 168); pc.quadraticCurveTo(hx, hy - 182, hx + W * 0.8, hy - 168); pc.lineTo(hx + W * 0.86, hy - 70); pc.quadraticCurveTo(hx, hy - 92, hx - W * 0.86, hy - 70); pc.closePath(); drawPath(ctx, pc, o.peci, '#0e0b14', 10, 0); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(hx - W * 0.78, hy - 150); ctx.quadraticCurveTo(hx, hy - 164, hx + W * 0.78, hy - 150); ctx.stroke(); }
  if (o.caping) { // conical farmer hat
    const c = new Path2D(); c.moveTo(hx - W * 1.9, hy - 70); c.lineTo(hx, hy - 250); c.lineTo(hx + W * 1.9, hy - 70); c.quadraticCurveTo(hx, hy - 40, hx - W * 1.9, hy - 70);
    drawPath(ctx, c, '#e6c47a', '#c9a35a', 16, 0);
    ctx.save(); ctx.clip(c); ctx.strokeStyle = 'rgba(120,85,40,.6)'; ctx.lineWidth = 3;
    for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(hx, hy - 250); ctx.lineTo(hx + i * 42, hy - 40); ctx.stroke(); }
    ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(c);
  }

  // face
  const look = st.look || [0, 0];
  const eyes = st.blink ? 'closed' : (st.eyes || 'open');
  const ey = hy + 6;
  if (o.bags && eyes !== 'closed' && eyes !== 'happy') { ctx.strokeStyle = 'rgba(120,70,110,.55)'; ctx.lineWidth = 4; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(hx + s * 46, ey + 22, 18, rad(30), rad(150)); ctx.stroke(); } }
  drawEye(ctx, hx - 46, ey, eyes, look, 1, -1);
  drawEye(ctx, hx + 46, ey, eyes, look, 1, 1);
  drawBrows(ctx, hx, ey, st.brows || 'neutral');
  if (o.glasses) { ctx.strokeStyle = INK; ctx.lineWidth = 6; for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(hx + s * 46 - 34, ey - 28, 68, 56, 14); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(hx - 12, ey - 6); ctx.lineTo(hx + 12, ey - 6); ctx.stroke(); }
  if (st.shades) { ctx.fillStyle = '#1e1a26'; ctx.beginPath(); ctx.roundRect(hx - 92, ey - 30, 86, 56, 16); ctx.roundRect(hx + 6, ey - 30, 86, 56, 16); ctx.fill(); ctx.fillRect(hx - 10, ey - 18, 20, 10); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx - 92, ey - 14); ctx.lineTo(hx - W, ey - 20); ctx.moveTo(hx + 92, ey - 14); ctx.lineTo(hx + W, ey - 20); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(hx - 76, ey - 20, 26, 8); ctx.fillRect(hx + 22, ey - 20, 26, 8); }
  // nose
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(hx + 4, ey + 46, 10, rad(-60), rad(120)); ctx.stroke();
  if (st.noseGlow) { const g = st.noseGlow, nx = hx + 4, ny = ey + 46; ctx.save(); const r = 50 + 130 * g; const gr = ctx.createRadialGradient(nx, ny, 4, nx, ny, r); gr.addColorStop(0, 'rgba(255,252,215,.95)'); gr.addColorStop(0.2, 'rgba(255,230,110,.65)'); gr.addColorStop(0.55, 'rgba(255,205,70,.2)'); gr.addColorStop(1, 'rgba(255,190,50,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(nx, ny, r, 0, 7); ctx.fill(); ctx.restore();
    drawPath(ctx, pathEll(nx, ny, 20 + 12 * g, 18 + 10 * g), '#fff6b0', null); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(nx - 5, ny - 6, 6, 4, 0, 0, 7); ctx.fill(); }
  if (o.mustacheBig) { const mc = o.mustacheBig; for (const s2 of [-1, 1]) { const m = new Path2D(); m.moveTo(hx, ey + 60); m.quadraticCurveTo(hx + s2 * 30, ey + 50, hx + s2 * 62, ey + 66); m.quadraticCurveTo(hx + s2 * 74, ey + 54, hx + s2 * 70, ey + 76); m.quadraticCurveTo(hx + s2 * 36, ey + 84, hx, ey + 72); m.closePath(); drawPath(ctx, m, mc, '#cfc9be', 0, 0); } }
  else if (o.mustache) { ctx.fillStyle = who === 'sultan' ? '#3a2a20' : '#6b6870'; ctx.beginPath(); ctx.ellipse(hx - 18, ey + 66, 22, 9, 0.2, 0, 7); ctx.ellipse(hx + 18, ey + 66, 22, 9, -0.2, 0, 7); ctx.fill(); }
  // blush (or puffed-out inflated cheeks for Puff.pose!)
  if (st.puff) {
    for (const s2 of [-1, 1]) {
      drawPath(ctx, pathEll(hx + s2 * 76, ey + 72, 34, 26), o.skin, o.skinSh, -6, 0);
      ctx.fillStyle = 'rgba(240,105,118,.48)'; ctx.beginPath(); ctx.ellipse(hx + s2 * 76, ey + 68, 22, 14, 0, 0, 7); ctx.fill();
    }
  } else {
    ctx.fillStyle = 'rgba(240,110,120,.35)'; ctx.beginPath(); ctx.ellipse(hx - 78, ey + 46, 20, 11, 0, 0, 7); ctx.ellipse(hx + 78, ey + 46, 20, 11, 0, 0, 7); ctx.fill();
  }
  if (o.beard) { const b = new Path2D(); b.moveTo(hx - 70, ey + 60); b.quadraticCurveTo(hx - 60, ey + 170, hx, ey + 175); b.quadraticCurveTo(hx + 60, ey + 170, hx + 70, ey + 60); b.quadraticCurveTo(hx, ey + 110, hx - 70, ey + 60); drawPath(ctx, b, o.beard, '#cfc9be', 8, 0); ctx.fillStyle = o.beard; ctx.beginPath(); ctx.ellipse(hx - 20, ey + 66, 26, 10, 0.2, 0, 7); ctx.ellipse(hx + 20, ey + 66, 26, 10, -0.2, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); }
  drawMouth(ctx, hx, ey + 82, st.mouth || 'flat', st.mouthOpen || 0);
  // LONG-FORM extras: blushBig (malu), vein (kesal), gloom (lesu)
  if (st.blushBig) { ctx.fillStyle = 'rgba(240,80,100,.55)'; ctx.beginPath(); ctx.ellipse(hx - 76, ey + 44, 30, 16, 0, 0, 7); ctx.ellipse(hx + 76, ey + 44, 30, 16, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(200,50,80,.8)'; ctx.lineWidth = 4; for (const s2 of [-1, 1]) for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(hx + s2 * 76 + i * 14 - 5, ey + 52); ctx.lineTo(hx + s2 * 76 + i * 14 + 5, ey + 36); ctx.stroke(); } }
  if (st.vein) { ctx.strokeStyle = '#e8344a'; ctx.lineWidth = 9; const vx = hx + W * 0.55, vy = hy - H * 0.62; for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.moveTo(vx + dx * 6, vy + dy * 6); ctx.quadraticCurveTo(vx + dx * 10, vy + dy * 22, vx + dx * 24, vy + dy * 10); ctx.stroke(); } }
  if (st.gloom) { ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#5b4a8a'; ctx.beginPath(); ctx.ellipse(hx, hy - 70, W * 0.8, 60, 0, Math.PI, 0); ctx.fill(); ctx.restore(); ctx.strokeStyle = '#5b4a8a'; ctx.lineWidth = 5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(hx + i * 22, hy - 120); ctx.lineTo(hx + i * 22, hy - 60); ctx.stroke(); } ctx.strokeStyle = INK; }
  if (st.sweat) { const p = new Path2D(); p.moveTo(hx + W * 0.95, hy - 60); p.quadraticCurveTo(hx + W * 0.95 + 22, hy - 20, hx + W * 0.95, hy - 14); p.quadraticCurveTo(hx + W * 0.95 - 22, hy - 20, hx + W * 0.95, hy - 60); drawPath(ctx, p, '#9fd8ff', null); }
  if (st.fade) { // Troxler fading: eyes, brows, nose and mouth melt into the skin
    ctx.save(); ctx.globalAlpha = Math.min(1, st.fade); ctx.fillStyle = o.skin;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * 46, ey - 8, 42, 46, 0, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(hx, ey + 66, 52, 34, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if (st.monster) { // original monster face: dark skin, burning eyes, snarl, cracks
    const m = Math.min(1, st.monster);
    ctx.save(); ctx.clip(head); ctx.globalAlpha = 0.88 * m; ctx.fillStyle = '#1d1026'; ctx.fillRect(hx - 300, hy - 300, 600, 600); ctx.restore();
    ctx.save(); ctx.globalAlpha = m;
    ctx.strokeStyle = '#7a2a6a'; ctx.lineWidth = 4; for (const [a, b, c, d] of [[-70, -100, -40, -60], [-40, -60, -52, -30], [60, -110, 35, -70], [35, -70, 50, -40]]) { ctx.beginPath(); ctx.moveTo(hx + a, hy + b); ctx.lineTo(hx + c, hy + d); ctx.stroke(); }
    for (const s of [-1, 1]) { const ex = hx + s * 46; const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 46); g.addColorStop(0, 'rgba(255,230,120,1)'); g.addColorStop(0.4, 'rgba(255,60,30,.85)'); g.addColorStop(1, 'rgba(255,20,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, 46, 0, 7); ctx.fill();
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(s * 0.3); ctx.fillStyle = '#ff2a12'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(0, -18, 26, 0); ctx.quadraticCurveTo(0, 13, -26, 0); ctx.fill(); ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = '#ff5a2a'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + s * 14, ey - 30); ctx.lineTo(hx + s * 76, ey - 50); ctx.stroke(); }
    const MW = 64, my = ey + 74; const mo = new Path2D(); mo.moveTo(hx - MW, my + 16); mo.bezierCurveTo(hx - MW * 0.75, my - 24, hx + MW * 0.75, my - 24, hx + MW, my + 16); mo.bezierCurveTo(hx + MW * 0.55, my + 44, hx - MW * 0.55, my + 44, hx - MW, my + 16); mo.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill(mo); ctx.save(); ctx.clip(mo); ctx.strokeStyle = '#120a18'; ctx.lineWidth = 4; ctx.lineJoin = 'miter'; ctx.beginPath();
    for (let i = 0; i <= 12; i++) { const tx = hx - MW + (2 * MW) * i / 12; const ty = my + 10 + (i % 2 ? 10 : -8); i ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty); } ctx.stroke(); ctx.restore();
    ctx.lineWidth = 6; ctx.strokeStyle = '#120a18'; ctx.stroke(mo); ctx.restore(); }
  if (st.tears) { for (const s of [-1, 1]) { const p = new Path2D(); const x = hx + s * 52, y = ey + 34 + st.tears * 30; p.moveTo(x, y - 18); p.quadraticCurveTo(x + 14, y + 6, x, y + 12); p.quadraticCurveTo(x - 14, y + 6, x, y - 18); drawPath(ctx, p, '#9fd8ff', null); } }
}

// ---------- props held in hand ----------
function drawProp(ctx, prop, hand, st, o) {
  const { hx, hy } = hand;
  ctx.save(); ctx.translate(hx, hy);
  if (prop === 'wallet' || prop === 'walletOpen') {
    const open = prop === 'walletOpen';
    if (open) {
      drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-70, -60, 70, 90, 8); return p; })(), '#8a5232', '#6d3e24', 6, 0);
      drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(0, -60, 70, 90, 8); return p; })(), '#9b5f3a', '#7a4628', -6, 0);
      ctx.fillStyle = '#4a2a1a'; ctx.fillRect(-60, -48, 50, 10); ctx.fillRect(10, -48, 50, 10);
    } else drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-45, -60, 90, 70, 10); return p; })(), '#8a5232', '#6d3e24', -6, 0);
  } else if (prop === 'sapu') {
    ctx.rotate(0.25); drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-8, -260, 16, 300, 6); return p; })(), '#b07445', null);
    const b = new Path2D(); b.moveTo(-14, 30); b.lineTo(14, 30); b.lineTo(50, 160); b.lineTo(-50, 160); b.closePath(); drawPath(ctx, b, '#e6c47a', '#c9a35a', 6, 0);
    ctx.strokeStyle = 'rgba(120,85,40,.6)'; ctx.lineWidth = 3; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 3, 40); ctx.lineTo(i * 11, 156); ctx.stroke(); }
  } else if (prop === 'foil') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-90, -50, 180, 56, 26); return p; })(), '#dfe5ee', '#b9c2cf', -8, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-70, -36); ctx.lineTo(60, -36); ctx.stroke(); drawPath(ctx, pathEll(90, -22, 12, 26), '#c9a35a', null);
  } else if (prop === 'cermin') { // hand mirror: oval glass on a handle, held up in front of the face
    ctx.save(); ctx.translate(0, -120);
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-12, 40, 24, 110, 10); return p; })(), '#b07445', null);
    drawPath(ctx, pathEll(0, 0, 66, 80), '#d8a85a', null); const gl = pathEll(0, 0, 54, 68); drawPath(ctx, gl, '#9fc3dd', null);
    ctx.save(); ctx.clip(gl); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-40, -20); ctx.lineTo(-5, -60); ctx.stroke(); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-30, 10); ctx.lineTo(10, -40); ctx.stroke(); ctx.restore();
    ctx.restore();
  } else if (prop === 'buku') {
    ctx.translate(0, 145); // hand grips the top edge, title stays readable
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-78, -150, 156, 190, 8); return p; })(), '#f4a259', '#d9843c', -8, 0);
    ctx.fillStyle = '#fbf8ef'; ctx.fillRect(70, -142, 8, 176); ctx.fillStyle = '#4b2346'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const [t, y, m] of [['BUKU', -110, 30], ['TEORI', -72, 34], ['BAYU', -32, 40]]) { let z = m; ctx.font = `bold ${z}px sans-serif`; while (ctx.measureText(t).width > 128 && z > 12) { z -= 2; ctx.font = `bold ${z}px sans-serif`; } ctx.fillText(t, 0, y); }
    ctx.strokeStyle = '#4b2346'; ctx.lineWidth = 3; ctx.strokeRect(-58, 2, 116, 22); ctx.font = 'bold 15px sans-serif'; ctx.fillText('ILMIAH!', 0, 14);
  } else if (prop === 'kopi') {
    const g = new Path2D(); g.moveTo(-44, -110); g.lineTo(44, -110); g.lineTo(36, 10); g.quadraticCurveTo(0, 20, -36, 10); g.closePath(); drawPath(ctx, g, 'rgba(230,244,255,.9)', null);
    ctx.save(); ctx.clip(g); ctx.fillStyle = '#6b3f22'; ctx.fillRect(-50, -80, 100, 100); ctx.fillStyle = '#c99a6b'; ctx.fillRect(-50, -82, 100, 10); ctx.restore(); ctx.strokeStyle = '#4b2346'; ctx.lineWidth = 5; ctx.stroke(g);
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 5; for (const k of [-16, 10]) { ctx.beginPath(); ctx.moveTo(k, -122); ctx.quadraticCurveTo(k + 14, -146, k, -170); ctx.stroke(); }
  } else if (prop === 'sikat') {
    ctx.rotate(-0.4); drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-10, -140, 20, 160, 8); return p; })(), '#3aa0d8', null); ctx.fillStyle = '#fff'; ctx.fillRect(-14, -150, 28, 30); ctx.fillStyle = '#bfe9ff'; ctx.beginPath(); ctx.ellipse(0, -156, 14, 8, 0, 0, 7); ctx.fill();
  } else if (prop === 'sachet') {
    drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(-40, -110); p.lineTo(40, -110); p.lineTo(40, 10); p.lineTo(-40, 10); p.closePath(); return p; })(), '#7a3b1f', '#5c2a14', -6, 0);
    ctx.fillStyle = '#f2c14e'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KOPI', 0, -60); ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(-40, -96); ctx.lineTo(40, -96); ctx.stroke(); ctx.setLineDash([]);
  } else if (prop === 'phone') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-26, -78, 52, 96, 10); return p; })(), '#2d2a3a', null);
    ctx.fillStyle = st.phoneGlow ? '#bfe9ff' : '#3f6d8f'; ctx.fillRect(-20, -70, 40, 78);
  } else if (prop === 'gayung') {
    drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(-70, -60); p.lineTo(70, -60); p.lineTo(55, 20); p.quadraticCurveTo(0, 40, -55, 20); p.closePath(); return p; })(), '#3aa0d8', '#2c86bd', -8, 0);
    ctx.fillStyle = '#7fd0ff'; ctx.beginPath(); ctx.ellipse(0, -58, 66, 12, 0, 0, 7); ctx.fill();
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(60, -56, 90, 22, 10); return p; })(), '#3aa0d8', null);
  } else if (prop === 'puzzle') {
    drawPath(ctx, (() => { const p = new Path2D(); p.rect(-70, -150, 140, 160); return p; })(), '#fbfaf3', '#e5e1d0', -6, 0);
    ctx.strokeStyle = '#4b2346'; ctx.lineWidth = 3; for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(-56 + i * 28, -136); ctx.lineTo(-56 + i * 28, -24); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-56, -136 + i * 28); ctx.lineTo(56, -136 + i * 28); ctx.stroke(); }
    ctx.fillStyle = '#4b2346'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; [[0, 0, '3'], [2, 1, '7'], [1, 3, '1'], [3, 2, '9']].forEach(([a, b, t]) => ctx.fillText(t, -42 + a * 28, -115 + b * 28));
  } else if (prop === 'stik') {
    drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(-80, -40); p.quadraticCurveTo(0, -62, 80, -40); p.quadraticCurveTo(112, 10, 96, 44); p.quadraticCurveTo(70, 60, 40, 20); p.lineTo(-40, 20); p.quadraticCurveTo(-70, 60, -96, 44); p.quadraticCurveTo(-112, 10, -80, -40); p.closePath(); return p; })(), '#3a3a44', '#2a2a32', -8, 0);
    ctx.fillStyle = '#9aa'; ctx.fillRect(-58, -26, 10, 30); ctx.fillRect(-68, -16, 30, 10);
    for (const [bx, by, col] of [[52, -30, '#ffd23f'], [66, -14, '#e2413a'], [38, -14, '#3aa0d8'], [52, 0, '#5fbf4a']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bx, by, 8, 0, 7); ctx.fill(); }
  } else if (prop === 'konsolBox') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-120, -110, 240, 120, 16); return p; })(), '#3b3d45', '#2a2b31', -10, 0);
    ctx.fillStyle = '#5fbf4a'; ctx.beginPath(); ctx.arc(-80, -50, 10, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(220,210,180,.85)'; ctx.save(); ctx.rotate(0.5); ctx.fillRect(-30, -130, 26, 150); ctx.restore(); ctx.save(); ctx.rotate(-0.5); ctx.fillRect(-10, -100, 26, 150); ctx.restore();
    ctx.fillStyle = 'rgba(200,190,170,.35)'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(-100 + (i * 47) % 200, -100 + (i * 23) % 100, 4 + i % 4, 0, 7); ctx.fill(); }
  } else if (prop === 'paper') {
    drawPath(ctx, (() => { const p = new Path2D(); p.rect(-50, -120, 100, 130); return p; })(), '#fbfaf3', '#e5e1d0', -6, 0);
    ctx.strokeStyle = '#9aa'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-38, -96 + i * 18); ctx.lineTo(38, -96 + i * 18); ctx.stroke(); }
  } else if (prop === 'clipboard') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-58, -130, 116, 150, 8); return p; })(), '#b07a45', null);
    drawPath(ctx, (() => { const p = new Path2D(); p.rect(-46, -112, 92, 120); return p; })(), '#fbfaf3', null);
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-22, -140, 44, 22, 5); return p; })(), '#b8b8c0', null);
  } else if (prop === 'basket') {
    for (const [fx, fy, c] of [[-30, -70, '#7cc4e8'], [18, -78, '#a7d7f0'], [-4, -92, '#5fb0d8']]) { drawPath(ctx, pathEll(fx, fy, 34, 14, -0.3), c, null); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fx - 20, fy - 2, 3.5, 0, 7); ctx.fill(); }
    const b = new Path2D(); b.moveTo(-70, -66); b.lineTo(70, -66); b.lineTo(54, 10); b.quadraticCurveTo(0, 22, -54, 10); b.closePath(); drawPath(ctx, b, '#d9a85a', '#b88a42', -8, 0);
    ctx.save(); ctx.clip(b); ctx.strokeStyle = 'rgba(110,70,30,.55)'; ctx.lineWidth = 4; for (let y = -56; y < 14; y += 16) { ctx.beginPath(); ctx.moveTo(-72, y); ctx.lineTo(72, y); ctx.stroke(); } for (let x = -60; x < 70; x += 20) { ctx.beginPath(); ctx.moveTo(x, -66); ctx.lineTo(x * 0.8, 14); ctx.stroke(); } ctx.restore();
  } else if (prop === 'coconut') {
    drawPath(ctx, pathEll(0, -30, 44, 40), '#7a4b2a', '#5a361e', -8, 0);
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(10, -66); ctx.lineTo(34, -118); ctx.stroke(); ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = 3; ctx.stroke();
    drawPath(ctx, pathEll(-12, -60, 10, 6), '#f3e9d2', null);
  } else if (prop === 'paddle') {
    ctx.strokeStyle = INK; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(0, -260); ctx.lineTo(0, 150); ctx.stroke(); ctx.strokeStyle = '#b07445'; ctx.lineWidth = 8; ctx.stroke();
    drawPath(ctx, pathEll(0, 200, 30, 70), '#b07445', '#8a5530', -6, 0);
  } else if (prop === 'gamebox') {
    const b = new Path2D(); b.roundRect(-75, -150, 150, 190, 10); drawPath(ctx, b, '#2f4fa8', '#22397a', -10, 0);
    ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('GAME', 0, -88); ctx.font = 'bold 70px sans-serif'; ctx.fillText('6', 0, -22);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-38, 0, 76, 26, 12); ctx.fill(); ctx.fillStyle = '#2f4fa8'; ctx.fillRect(-26, 10, 14, 5); ctx.fillRect(-21, 5, 5, 14); ctx.beginPath(); ctx.arc(20, 9, 4, 0, 7); ctx.arc(28, 17, 4, 0, 7); ctx.fill();
  } else if (prop === 'kapak') {
    ctx.strokeStyle = INK; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -130); ctx.stroke(); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 8; ctx.stroke();
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-10, -170, 80, 56, 8); return p; })(), '#8d8a86', '#6d6a66', -6, 0);
  } else if (prop === 'perunggu') {
    ctx.strokeStyle = INK; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -130); ctx.stroke(); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 8; ctx.stroke();
    const p = new Path2D(); p.moveTo(-8, -170); p.quadraticCurveTo(70, -190, 86, -140); p.quadraticCurveTo(70, -100, -8, -110); p.closePath(); drawPath(ctx, p, '#d0913a', '#a86d24', -6, 0);
  } else if (prop === 'tombak') {
    ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(0, -300); ctx.stroke(); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 7; ctx.stroke();
    const p = new Path2D(); p.moveTo(0, -370); p.lineTo(22, -300); p.lineTo(-22, -300); p.closePath(); drawPath(ctx, p, '#8d8a86', null);
  } else if (prop === 'gerabah') {
    const p = new Path2D(); p.moveTo(-40, -110); p.quadraticCurveTo(-70, -40, -45, 10); p.lineTo(45, 10); p.quadraticCurveTo(70, -40, 40, -110); p.closePath(); drawPath(ctx, p, '#b8643a', '#94502e', -8, 0);
  } else if (prop === 'bottle') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-24, -120, 48, 130, 14); return p; })(), '#7cc4e8', null); drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-14, -146, 28, 30, 6); return p; })(), '#3d8fd1', null);
  } else if (prop === 'gorengan') {
    const g = new Path2D(); g.moveTo(-62, -20); g.bezierCurveTo(-70, -60, 40, -70, 66, -30); g.bezierCurveTo(80, 0, 40, 36, -10, 30); g.bezierCurveTo(-50, 26, -58, 6, -62, -20); g.closePath();
    drawPath(ctx, g, '#d9963a', '#b8722a', 0, 8);
    ctx.fillStyle = 'rgba(255,230,150,.8)'; for (const [x, y] of [[-30, -20], [10, -30], [30, -6], [-12, 6], [44, -24]]) { ctx.beginPath(); ctx.ellipse(x, y, 9, 5, 0.4, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#5fa84a'; ctx.beginPath(); ctx.ellipse(-20, -6, 10, 4, -0.5, 0, 7); ctx.ellipse(22, 8, 9, 4, 0.6, 0, 7); ctx.fill();
  } else if (prop === 'banana') {
    const b = new Path2D(); b.moveTo(-60, -40); b.quadraticCurveTo(-10, 40, 70, -20); b.quadraticCurveTo(76, -34, 64, -36); b.quadraticCurveTo(0, 6, -48, -52); b.closePath();
    drawPath(ctx, b, st.glow ? '#c8ff6a' : '#ffd84a', '#e8b830', 0, 8);
    ctx.fillStyle = '#5a3e2a'; ctx.beginPath(); ctx.arc(-56, -48, 7, 0, 7); ctx.arc(68, -30, 6, 0, 7); ctx.fill();
  } else if (prop === 'uang') { // banknote(s); st.uangText on the note, st.uangFan = fan of 3
    const note = (r, t) => { ctx.save(); ctx.rotate(r); const p = new Path2D(); p.roundRect(-20, -150, 150, 76, 8); drawPath(ctx, p, '#7fc8a9', '#5fa98a', -6, 0); ctx.strokeStyle = '#2f6f57'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(20, -112, 20, 0, 7); ctx.stroke(); ctx.fillStyle = '#2f6f57'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let z = 34; ctx.font = `bold ${z}px sans-serif`; while (ctx.measureText(t).width > 84 && z > 14) { z -= 2; ctx.font = `bold ${z}px sans-serif`; } ctx.save(); ctx.translate(82, -110); if (st.mirror) ctx.scale(-1, 1); ctx.fillText(t, 0, 0); ctx.restore(); ctx.restore(); };
    const t = st.uangText || 'Rp'; if (st.uangFan) { note(-0.35, t); note(-0.1, t); note(0.15, t); } else note(0, t);
  } else if (prop === 'amplop') {
    const p = new Path2D(); p.roundRect(-70, -120, 150, 96, 6); drawPath(ctx, p, '#fbfaf3', '#e5e1d0', -6, 0);
    ctx.strokeStyle = '#c9c3ae'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-70, -120); ctx.lineTo(5, -70); ctx.lineTo(80, -120); ctx.stroke();
    ctx.save(); ctx.translate(30, -48); ctx.rotate(-0.15); if (st.mirror) ctx.scale(-1, 1); ctx.strokeStyle = '#d8453a'; ctx.lineWidth = 4; ctx.strokeRect(-40, -14, 80, 28); ctx.fillStyle = '#d8453a'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LUNAS', 0, 1); ctx.restore();
  } else if (prop === 'koper') {
    ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-30, 10); ctx.lineTo(-30, -10); ctx.lineTo(30, -10); ctx.lineTo(30, 10); ctx.stroke();
    const p = new Path2D(); p.roundRect(-110, 10, 220, 150, 16); drawPath(ctx, p, '#8a5232', '#6d3e24', -10, 0);
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(-96, 70, 18, 26); ctx.fillRect(78, 70, 18, 26);
    for (const [nx, r] of [[-60, -0.4], [40, 0.3]]) { ctx.save(); ctx.translate(nx, 18); ctx.rotate(r); const n = new Path2D(); n.roundRect(-30, -24, 60, 30, 4); drawPath(ctx, n, '#7fc8a9', null); ctx.restore(); }
  } else if (prop === 'obor') {
    ctx.rotate(0.15); ctx.strokeStyle = INK; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(0, -190); ctx.stroke(); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 8; ctx.stroke();
    const fl = 1 + 0.12 * Math.sin((st.t || 0) * 17); const p = new Path2D(); p.moveTo(0, -190); p.quadraticCurveTo(-44, -230, -6, -300 * fl + 30); p.quadraticCurveTo(10, -250, 24, -270 * fl + 20); p.quadraticCurveTo(46, -220, 0, -190); drawPath(ctx, p, '#ff9f43', null);
    const q = new Path2D(); q.moveTo(0, -196); q.quadraticCurveTo(-20, -225, 0, -250 * fl + 10); q.quadraticCurveTo(20, -225, 0, -196); drawPath(ctx, q, '#ffe066', null);
  } else if (prop === 'botol' || prop === 'krat') { // glowing dream bottle; st.isi = terbang | raja | mantan | (stars)
    const one = (bx, by, sc, isi) => { ctx.save(); ctx.translate(bx, by); ctx.scale(sc, sc);
      const col = { terbang: '#7de3ff', raja: '#ffe066', mantan: '#9a9aa8' }[isi] || '#ff8ad8';
      if (isi !== 'mantan') { const gr = ctx.createRadialGradient(0, -90, 10, 0, -90, 130); gr.addColorStop(0, col + 'aa'); gr.addColorStop(1, col + '00'); ctx.fillStyle = gr; ctx.fillRect(-140, -230, 280, 280); }
      const b = new Path2D(); b.roundRect(-46, -150, 92, 160, 26); drawPath(ctx, b, col, null); const nk = new Path2D(); nk.roundRect(-20, -190, 40, 46, 8); drawPath(ctx, nk, '#e6f6ff', null); const ck = new Path2D(); ck.roundRect(-16, -214, 32, 28, 6); drawPath(ctx, ck, '#c99a6b', null);
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-32, -136, 12, 110);
      if (isi === 'terbang') { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, -70); ctx.quadraticCurveTo(-26, -100, -38, -84); ctx.quadraticCurveTo(-20, -74, 0, -62); ctx.quadraticCurveTo(20, -74, 38, -84); ctx.quadraticCurveTo(26, -100, 0, -70); ctx.fill(); }
      else if (isi === 'raja') { ctx.fillStyle = '#f2a900'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, -50); ctx.lineTo(-32, -96); ctx.lineTo(-14, -76); ctx.lineTo(0, -104); ctx.lineTo(14, -76); ctx.lineTo(32, -96); ctx.lineTo(30, -50); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else if (isi === 'mantan') { ctx.fillStyle = '#5a5a6a'; for (const [cx, cy, r] of [[-14, -90, 20], [10, -96, 24], [24, -84, 16], [-24, -80, 14]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); } ctx.fillStyle = '#ff6f91'; ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(-30, -50, -24, -70, -4, -60); ctx.lineTo(4, -46); ctx.lineTo(-2, -38); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, -30); ctx.bezierCurveTo(36, -50, 30, -70, 10, -60); ctx.lineTo(14, -48); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = '#ffffff'; for (const [cx, cy] of [[-14, -100], [16, -76], [-6, -54], [18, -118]]) { ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = k % 2 ? 4 : 11; ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.fill(); } }
      ctx.restore(); };
    if (prop === 'krat') { const c = new Path2D(); c.roundRect(-130, -70, 260, 110, 10); for (let k = 0; k < 5; k++) one(-96 + k * 48, -40, 0.42, ['', 'terbang', 'raja', '', 'terbang'][k]); drawPath(ctx, c, '#b07445', '#8a5530', -8, 0); ctx.strokeStyle = 'rgba(80,50,20,.6)'; ctx.lineWidth = 5; for (const yy of [-30, 0]) { ctx.beginPath(); ctx.moveTo(-126, yy); ctx.lineTo(126, yy); ctx.stroke(); } }
    else { ctx.translate(0, 70); one(0, 0, 0.72, st.isi); }
  } else if (prop === 'toples') { // glass word jar; st.fill 0..1 = how many saved words
    ctx.translate(0, 120); ctx.scale(0.8, 0.8); const fill = st.fill ?? 0.3; const b = new Path2D(); b.roundRect(-80, -190, 160, 200, 26);
    ctx.save(); ctx.clip(b); ctx.fillStyle = 'rgba(220,240,255,.55)'; ctx.fillRect(-90, -200, 180, 220);
    const top = 10 - 190 * fill; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const L = 'ABCDEFGHIJKLMNOPRSTUWY'; const cols = ['#d8453a', '#2f4fa8', '#2f8f5b', '#c0567a', '#e09a2a'];
    for (let i = 0; i < 60; i++) { const x = -64 + (i * 37) % 130, y = 2 - Math.floor(i / 5) * 18 - ((i * 13) % 7); if (y < top) continue; ctx.fillStyle = cols[i % 5]; ctx.fillText(L[(i * 7) % L.length], x, y); }
    ctx.restore(); drawPath(ctx, b, 'rgba(0,0,0,0)', null); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-58, -160); ctx.lineTo(-58, -30); ctx.stroke();
    const lid = new Path2D(); lid.roundRect(-70, -216, 140, 32, 10); drawPath(ctx, lid, '#e2413a', null);
    ctx.fillStyle = '#fff'; ctx.fillRect(-46, -110, 92, 34); ctx.fillStyle = '#4b2346'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('KATA', 0, -92);
  } else if (prop === 'bubur') { // bowl of porridge with a spoon, steam
    const b = new Path2D(); b.moveTo(-80, -60); b.lineTo(80, -60); b.quadraticCurveTo(70, 10, 0, 14); b.quadraticCurveTo(-70, 10, -80, -60); b.closePath(); drawPath(ctx, b, '#ffffff', '#dcdcd4', -8, 0);
    ctx.fillStyle = '#2f8f5b'; ctx.fillRect(-80, -52, 160, 6); drawPath(ctx, pathEll(0, -60, 80, 18), '#f6ecd2', null); ctx.fillStyle = '#e8b04a'; for (const [x, y] of [[-30, -62], [20, -58], [5, -66]]) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5; for (const k of [-24, 14]) { ctx.beginPath(); ctx.moveTo(k, -80); ctx.quadraticCurveTo(k + 14, -104, k, -128); ctx.stroke(); }
  } else if (prop === 'jamu') { // jamu gendong bottle, yellow kunyit
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-30, -150, 60, 160, 16); return p; })(), '#f2b632', '#d99a1e', -6, 0); drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-14, -186, 28, 40, 6); return p; })(), '#f2b632', null);
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-18, -200, 36, 18, 6); return p; })(), '#8a5a3a', null); ctx.fillStyle = '#fff'; ctx.fillRect(-24, -100, 48, 30); ctx.fillStyle = '#2f8f5b'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.save(); ctx.translate(0, -79); if (st.mirror) ctx.scale(-1, 1); ctx.fillText('JAMU', 0, 0); ctx.restore();
  } else if (prop === 'koin') { // a huge kerokan coin
    drawPath(ctx, pathEll(0, -70, 70, 70), '#d9b04a', '#b88a2a', -8, 0); drawPath(ctx, pathEll(0, -70, 50, 50), '#e8c45a', null); ctx.fillStyle = '#8a6a1a'; ctx.font = 'bold 44px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.save(); ctx.translate(0, -68); if (st.mirror) ctx.scale(-1, 1); ctx.fillText('500', 0, 0); ctx.restore();
  } else if (prop === 'esteh') { // plastic cup of iced tea with ice and straw
    const g = new Path2D(); g.moveTo(-44, -120); g.lineTo(44, -120); g.lineTo(34, 10); g.lineTo(-34, 10); g.closePath(); drawPath(ctx, g, 'rgba(230,244,255,.9)', null);
    ctx.save(); ctx.clip(g); ctx.fillStyle = '#b8642a'; ctx.fillRect(-50, -95, 100, 110); ctx.fillStyle = 'rgba(255,255,255,.75)'; for (const [x, y] of [[-18, -80], [12, -70], [-4, -52]]) ctx.fillRect(x, y, 18, 16); ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(g);
    ctx.strokeStyle = '#e2413a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(10, -110); ctx.lineTo(26, -170); ctx.stroke();
  } else if (prop === 'testpaper') {
    drawPath(ctx, (() => { const p = new Path2D(); p.rect(-50, -110, 100, 120); return p; })(), '#fbfaf3', '#e5e1d0', -6, 0);
    ctx.fillStyle = '#c33'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('?', 0, -40);
  }
  ctx.restore();
  // redraw the hand over the prop
  drawPath(ctx, pathEll(hx, hy, 25, 25), o.skin, null);
}

// ---------- pose library (arm angle pairs) ----------
export const POSE = {
  hang: { armL: [10, 4], armR: [10, 4] },
  hold: { armL: [10, 4], armR: [20, -70] }, // right hand in front of chest
  holdBoth: { armL: [18, -72], armR: [18, -72] },
  wave: (t) => ({ armL: [10, 4], armR: [150, 165 + Math.sin(t) * 22] }),
  point: { armL: [10, 4], armR: [95, 92] },
  pointIn: { armL: [95, 92], armR: [10, 4] },
  scratch: { armL: [10, 4], armR: [150, -150] },
  up: { armL: [160, 170], armR: [160, 170] },
  stretch: { armL: [168, 175], armR: [168, 175] },
  shrug: { armL: [35, 120], armR: [35, 120] },
  reach: { armL: [10, 4], armR: [70, 75] },
  hip: { armL: [30, -40], armR: [30, -40] },
  cheer: { armL: [140, 150], armR: [140, 150] },
  push: { armL: [30, -60], armR: [82, 84] },
  palm: { armL: [48, -150], armR: [20, -70] },
  clap: (t) => ({ armL: [22, -78 - Math.max(0, Math.sin(t)) * 14], armR: [22, -78 - Math.max(0, Math.sin(t)) * 14] }),
};

// Gentle idle life applied to every card
export function idle(f, seed = 0) {
  const t = f / 30;
  return {
    bob: Math.sin(t * 2.1 + seed) * 0.006,
    sway: Math.sin(t * 1.3 + seed * 1.7) * 1.2,
    squash: Math.sin(t * 4.2 + seed) * 0.006,
  };
}
export function blinkAt(f, seed = 0) {
  const period = 78 + (seed * 13) % 37;
  const k = (f + seed * 31) % period;
  return k < 3;
}

// ---------- animal cast (same 600x1000 design canvas, soles at y=975) ----------
function animalWrap(ctx, st, fn) {
  ctx.save();
  const squash = st.squash || 0, lean = st.lean || 0;
  ctx.translate(300, SOLE); ctx.scale(1 + squash * 0.5, 1 - squash); ctx.rotate(rad(lean)); ctx.translate(-300, -SOLE);
  fn(); ctx.restore();
}
function drawFlamingo(ctx, st) {
  animalWrap(ctx, st, () => {
    const PINK = '#ff8fb1', PINK2 = '#f2689a', LEG = '#f07aa0';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const leg = (pts) => { ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.strokeStyle = LEG; ctx.lineWidth = 10; ctx.stroke(); };
    leg([[290, 640], [292, 800], [290, 962]]);
    if (st.twoLegs) leg([[330, 640], [336, 800], [334, 962]]); else leg([[330, 640], [380, 760], [310, 790]]);
    drawPath(ctx, pathEll(272, 966, 44, 13), LEG, null);
    if (st.twoLegs) drawPath(ctx, pathEll(345, 966, 44, 13), LEG, null);
    const tail = new Path2D(); tail.moveTo(170, 560); tail.lineTo(118, 600); tail.lineTo(160, 618); tail.lineTo(128, 650); tail.lineTo(200, 630); tail.closePath(); drawPath(ctx, tail, PINK2, null);
    drawPath(ctx, pathEll(280, 575, 135, 92, -0.12), PINK, '#f3a0bd', -16, 0);
    const wing = st.wing || 'fold';
    if (wing === 'fold') { const w = new Path2D(); w.moveTo(190, 560); w.quadraticCurveTo(260, 500, 350, 540); w.quadraticCurveTo(320, 640, 190, 600); w.closePath(); drawPath(ctx, w, PINK2, null); ctx.fillStyle = INK; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(205 + i * 14, 594 - i * 4, 12, 6, -0.3, 0, 7); ctx.fill(); } }
    else {
      const up = wing === 'up', ang = up ? -1.9 : (wing === 'point' ? -0.25 : -1.0);
      ctx.save(); ctx.translate(330, 540); ctx.rotate(ang);
      const w = new Path2D(); w.moveTo(0, -20); w.quadraticCurveTo(110, -60, 220, -10); w.lineTo(240, 10); w.lineTo(205, 18); w.lineTo(222, 36); w.lineTo(180, 34); w.quadraticCurveTo(80, 50, 0, 30); w.closePath();
      drawPath(ctx, w, PINK2, null); ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(205, 18); ctx.lineTo(240, 10); ctx.lineTo(222, 36); ctx.fill();
      if (st.prop === 'phone') { ctx.translate(200, 10); ctx.rotate(-ang); drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-26, -60, 52, 96, 10); return p; })(), '#2d2a3a', null); ctx.fillStyle = '#bfe9ff'; ctx.fillRect(-20, -52, 40, 78); }
      ctx.restore();
    }
    const hx = 340 + (st.headX || 0), hy = 215 + (st.headY || 0);
    const neck = (w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(355, 520); ctx.bezierCurveTo(440, 430, 250, 360, hx - 10, hy + 40); ctx.stroke(); };
    neck(48, INK); neck(34, PINK);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(rad(st.headTilt || 0)); ctx.translate(-hx, -hy);
    drawPath(ctx, pathEll(hx, hy, 70, 62), PINK, '#f3a0bd', -10, 0);
    const bk = new Path2D(); bk.moveTo(hx + 50, hy - 20); bk.quadraticCurveTo(hx + 140, hy - 10, hx + 150, hy + 40); bk.quadraticCurveTo(hx + 130, hy + 70, hx + 112, hy + 80); bk.quadraticCurveTo(hx + 110, hy + 30, hx + 52, hy + 26); bk.closePath();
    drawPath(ctx, bk, '#f8f1e4', null);
    ctx.save(); ctx.clip(bk); ctx.fillStyle = '#2b2230'; ctx.beginPath(); ctx.moveTo(hx + 118, hy - 30); ctx.lineTo(hx + 170, hy - 30); ctx.lineTo(hx + 170, hy + 100); ctx.lineTo(hx + 100, hy + 100); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(bk);
    const eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, hx - 4, hy - 10, eyes, st.look || [0, 0], 1.05, 1);
    if (st.brows) { ctx.lineWidth = LW + 1; ctx.strokeStyle = INK; const o = { neutral: 0, raised: -12, angry: 6, worried: -4, skeptic: 0 }[st.brows] || 0; ctx.beginPath(); if (st.brows === 'skeptic') { ctx.moveTo(hx - 30, hy - 62); ctx.lineTo(hx + 22, hy - 76); } else { ctx.moveTo(hx - 28, hy - 60 + o); ctx.lineTo(hx + 22, hy - 60 + (st.brows === 'angry' ? 10 : o)); } ctx.stroke(); }
    ctx.fillStyle = 'rgba(240,80,120,.35)'; ctx.beginPath(); ctx.ellipse(hx + 10, hy + 26, 18, 10, 0, 0, 7); ctx.fill();
    if (st.talk) { ctx.fillStyle = '#7a2b3c'; ctx.beginPath(); ctx.ellipse(hx + 80, hy + 34, 16, 4 + st.talk * 10, 0.4, 0, 7); ctx.fill(); }
    if (st.shades) { ctx.fillStyle = '#1e1a26'; ctx.beginPath(); ctx.roundRect(hx - 44, hy - 32, 80, 38, 12); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(hx - 30, hy - 24, 18, 6); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx - 44, hy - 18); ctx.lineTo(hx - 66, hy - 26); ctx.stroke(); }
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(hx - 60, hy - 60); p.quadraticCurveTo(hx - 40, hy - 20, hx - 60, hy - 14); p.quadraticCurveTo(hx - 80, hy - 20, hx - 60, hy - 60); return p; })(), '#9fd8ff', null);
    ctx.restore();
  });
}
function drawAyam(ctx, st) {
  animalWrap(ctx, st, () => {
    const paint = st.paint || 0;
    ctx.lineCap = 'round';
    for (const x of [270, 330]) { ctx.strokeStyle = INK; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, 955); ctx.stroke(); ctx.strokeStyle = '#f2a33a'; ctx.lineWidth = 9; ctx.stroke(); drawPath(ctx, pathEll(x + 14, 962, 38, 12), '#f2a33a', null); }
    const tail = new Path2D(); tail.moveTo(170, 640); tail.quadraticCurveTo(100, 520, 160, 470); tail.quadraticCurveTo(190, 560, 220, 600); tail.closePath(); drawPath(ctx, tail, '#3d7a5a', null);
    const body = pathEll(300, 680, 150, 110); drawPath(ctx, body, '#f7f1e3', '#ddd2bb', -16, 0);
    if (paint > 0) { ctx.save(); ctx.clip(body); ctx.fillStyle = '#ff8fb1'; ctx.fillRect(140, 560, 320 * paint, 240); ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(body); ctx.fillStyle = '#ff8fb1'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(160 + paint * 300, 790 + i * 30, 8, 14, 0, 0, 7); ctx.fill(); } }
    drawPath(ctx, pathEll(345, 560, 62, 80, 0.3), paint > 0.6 ? '#ff8fb1' : '#f7f1e3', null);
    const head = pathEll(360, 470, 78, 82); drawPath(ctx, head, paint > 0.6 ? '#ff8fb1' : '#f7f1e3', null);
    for (let i = 0; i < 3; i++) drawPath(ctx, pathEll(330 + i * 30, 392 - (i % 2) * 10, 22, 30), '#e2413a', null);
    const bk = new Path2D(); bk.moveTo(430, 455); bk.lineTo(490, 478); bk.lineTo(430, 500); bk.closePath(); drawPath(ctx, bk, '#f2b33a', null);
    drawPath(ctx, pathEll(428, 530, 16, 26), '#e2413a', null);
    drawEye(ctx, 385, 455, st.blink ? 'closed' : (st.eyes || 'open'), st.look || [0, 0], 0.95, 1);
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(300, 400); p.quadraticCurveTo(322, 440, 300, 446); p.quadraticCurveTo(278, 440, 300, 400); return p; })(), '#9fd8ff', null);
    ctx.save(); ctx.translate(210, 650); ctx.rotate(-0.7);
    ctx.strokeStyle = INK; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke(); ctx.strokeStyle = '#b07445'; ctx.lineWidth = 8; ctx.stroke();
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-20, -220, 40, 72, 8); return p; })(), '#ff8fb1', null); ctx.restore();
    const w = new Path2D(); w.moveTo(200, 640); w.quadraticCurveTo(260, 600, 330, 650); w.quadraticCurveTo(270, 720, 200, 680); w.closePath(); drawPath(ctx, w, paint > 0.3 ? '#f2689a' : '#e8dfcb', null);
  });
}
function drawHyena(ctx, st) {
  animalWrap(ctx, st, () => {
    ctx.translate(300, SOLE); ctx.scale(0.85, 0.85); ctx.translate(-340, -SOLE);
    const C = '#c9a56b', C2 = '#a88650', SP = '#6b4a2e';
    const lift = st.hop || 0;
    ctx.lineCap = 'round';
    const leg = (x, y0, dx) => { const p = new Path2D(); p.roundRect(x - 18 + dx, y0, 36, 960 - y0 - lift * (dx ? 40 : 0), 14); drawPath(ctx, p, C2, null); drawPath(ctx, pathEll(x + dx + 6, 958 - lift * (dx ? 40 : 0), 26, 12), '#3a2a24', null); };
    leg(150, 720, 0); leg(200, 730, 6); leg(380, 690, 0); leg(430, 700, 6);
    const body = new Path2D(); body.moveTo(110, 720); body.quadraticCurveTo(120, 620, 260, 600); body.quadraticCurveTo(420, 560, 470, 640); body.quadraticCurveTo(480, 760, 300, 770); body.quadraticCurveTo(130, 780, 110, 720); body.closePath();
    drawPath(ctx, body, C, C2, 0, 14);
    ctx.save(); ctx.clip(body); ctx.fillStyle = SP; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(150 + (i * 47) % 300, 640 + (i * 31) % 110, 12, 0, 7); ctx.fill(); } ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(body);
    const mane = new Path2D(); mane.moveTo(300, 600); for (let i = 0; i < 7; i++) mane.lineTo(320 + i * 24, 570 - (i % 2) * 22); mane.lineTo(470, 620); mane.closePath(); drawPath(ctx, mane, '#5a3e2a', null);
    const tail = new Path2D(); tail.moveTo(115, 690); tail.quadraticCurveTo(60, 700, 50, 760); tail.quadraticCurveTo(80, 740, 118, 720); drawPath(ctx, tail, '#5a3e2a', null);
    const hx = 505, hy = 560;
    for (const dx of [-30, 20]) drawPath(ctx, pathEll(hx + dx, hy - 78, 24, 36, dx * 0.01), C2, null);
    drawPath(ctx, pathEll(hx, hy, 82, 70), C, C2, -10, 0);
    drawPath(ctx, pathEll(hx + 70, hy + 22, 54, 34), '#b8915a', null);
    drawPath(ctx, pathEll(hx + 116, hy + 8, 14, 11), '#2a1e22', null);
    if (st.mouth === 'o') drawPath(ctx, pathEll(hx + 86, hy + 48, 16, 12), '#7a2b3c', null);
    else { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(hx + 50, hy + 44); ctx.quadraticCurveTo(hx + 80, hy + 54, hx + 112, hy + 38); ctx.stroke(); }
    drawEye(ctx, hx + 8, hy - 16, st.blink ? 'closed' : (st.eyes || 'open'), st.look || [0, 0], 0.9, 1);
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(hx - 50, hy - 70); p.quadraticCurveTo(hx - 30, hy - 30, hx - 50, hy - 24); p.quadraticCurveTo(hx - 70, hy - 30, hx - 50, hy - 70); return p; })(), '#9fd8ff', null);
  });
}

// ---------- octopus host ----------
function heartPath(cx, cy, s) { const p = new Path2D(); p.moveTo(cx, cy + 38 * s); p.bezierCurveTo(cx - 70 * s, cy - 6 * s, cx - 40 * s, cy - 62 * s, cx, cy - 26 * s); p.bezierCurveTo(cx + 40 * s, cy - 62 * s, cx + 70 * s, cy - 6 * s, cx, cy + 38 * s); return p; }
function drawGurita(ctx, st) {
  animalWrap(ctx, st, () => {
    const C = st.color || '#e0607e', C2 = '#c24766', SUCK = '#ffd0da';
    const ph = st.t || 0, mode = st.mode || 'stand';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const tent = (i, front) => {
      const bx = 175 + i * 36, pts = [];
      for (let k = 0; k <= 10; k++) {
        const kk = k / 10; let x, y;
        if (mode === 'swim') { x = 300 + (bx - 300) * (1 - 0.65 * kk) + Math.sin(ph * 1.5 + i + kk * 3) * 18 * kk; y = 600 + kk * 380; }
        else if (mode === 'crawl') { const side = bx < 300 ? -1 : 1; x = bx + side * kk * kk * (120 + (i % 4) * 30) + Math.sin(ph + i * 0.9) * 22 * kk; y = 600 + Math.min(1, kk * 1.6) * 360 - Math.max(0, Math.sin(ph + i * 0.9)) * 30 * kk; }
        else { const side = bx < 300 ? -1 : 1; x = bx + side * kk * 70 + Math.sin(ph + i * 0.8 + kk * 4) * 26 * kk; y = 600 + kk * 365; }
        if (front && st.armUp && i === 7) { x = 420 + Math.sin(kk * 2.2) * 120 + kk * 60 + Math.sin(ph * 2) * 10 * kk; y = 600 - kk * 240 + (st.armUp === 'wave' ? Math.sin(ph * 3) * 20 * kk : 0); }
        pts.push([x, y]);
      }
      for (let k = 0; k < 10; k++) { const w = 54 * (1 - k / 11) + 8; ctx.strokeStyle = INK; ctx.lineWidth = w + LW * 2; ctx.beginPath(); ctx.moveTo(...pts[k]); ctx.lineTo(...pts[k + 1]); ctx.stroke(); }
      for (let k = 0; k < 10; k++) { const w = 54 * (1 - k / 11) + 8; ctx.strokeStyle = front ? C : C2; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...pts[k]); ctx.lineTo(...pts[k + 1]); ctx.stroke(); }
      if (front) { ctx.fillStyle = SUCK; for (let k = 2; k < 10; k += 2) { const [x, y] = pts[k]; ctx.beginPath(); ctx.arc(x + 6, y, 7 * (1 - k / 12) + 3, 0, 7); ctx.fill(); } }
    };
    for (const i of [1, 3, 4, 6]) tent(i, false);
    // mantle
    const m = new Path2D(); m.moveTo(300, 170); m.bezierCurveTo(500, 175, 520, 520, 430, 610); m.quadraticCurveTo(300, 660, 170, 610); m.bezierCurveTo(80, 520, 100, 175, 300, 170); m.closePath();
    drawPath(ctx, m, C, C2, -20, 0);
    ctx.save(); ctx.clip(m); ctx.fillStyle = C2; for (const [x, y, r] of [[230, 260, 16], [360, 240, 22], [400, 330, 12], [200, 370, 14], [320, 300, 10], [270, 210, 9]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    if (st.xray) {
      ctx.globalAlpha = 0.85 * st.xray; ctx.fillStyle = '#3a1f4a'; ctx.beginPath(); ctx.ellipse(300, 300, 140, 120, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      const beat = 1 + 0.1 * (st.beat || 0), blood = st.blue ? '#3d8fd1' : '#e2413a';
      if (st.blue) { ctx.strokeStyle = '#6fc3ff'; ctx.lineWidth = 6; for (const [a, b, c, d] of [[300, 280, 180, 220], [300, 280, 420, 210], [215, 360, 140, 600], [385, 360, 460, 600], [300, 280, 300, 190]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + 20, (b + d) / 2, c, d); ctx.stroke(); } }
      drawPath(ctx, heartPath(300, 270, 1.05 * (st.stop ? 1 : beat)), st.stop ? '#8a8a96' : blood, null);
      drawPath(ctx, heartPath(215, 355, 0.6 * beat), blood, null);
      drawPath(ctx, heartPath(385, 355, 0.6 * beat), blood, null);
      if (st.stop) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(258, 266); ctx.lineTo(342, 266); ctx.stroke(); }
    }
    ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(m);
    for (const i of [0, 2, 5, 7]) tent(i, true);
    // face
    const eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, 238, 462, eyes, st.look || [0, 0], 1.35, -1); drawEye(ctx, 362, 462, eyes, st.look || [0, 0], 1.35, 1);
    if (st.brows) { ctx.lineWidth = LW + 1; ctx.strokeStyle = INK; const b = (x, y, a) => { ctx.beginPath(); ctx.moveTo(x - 22, y - a); ctx.lineTo(x + 22, y + a); ctx.stroke(); }; const o = { neutral: [0, 0], raised: [0, -14], angry: [10, 6], worried: [-10, -4] }[st.brows] || [0, 0]; if (st.brows === 'skeptic') { b(238, 404, 0); b(362, 388, -6); } else { b(238, 408 + o[1], o[0]); b(362, 408 + o[1], -o[0]); } }
    ctx.fillStyle = 'rgba(255,120,150,.45)'; ctx.beginPath(); ctx.ellipse(186, 515, 24, 13, 0, 0, 7); ctx.ellipse(414, 515, 24, 13, 0, 0, 7); ctx.fill();
    if (st.talk) drawMouth(ctx, 300, 530, 'talk', st.talk); else drawMouth(ctx, 300, 530, st.mouth || 'smile', st.mouthOpen || 0);
    if (st.shades) { ctx.fillStyle = '#1e1a26'; ctx.beginPath(); ctx.roundRect(186, 434, 104, 52, 16); ctx.roundRect(310, 434, 104, 52, 16); ctx.fill(); ctx.fillRect(280, 448, 40, 10); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(204, 444, 24, 8); ctx.fillRect(328, 444, 24, 8); }
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(460, 300); p.quadraticCurveTo(482, 340, 460, 346); p.quadraticCurveTo(438, 340, 460, 300); return p; })(), '#9fd8ff', null);
    if (st.tears) for (const s of [-1, 1]) drawPath(ctx, (() => { const p = new Path2D(); const x = 300 + s * 62, y = 512 + st.tears * 30; p.moveTo(x, y - 18); p.quadraticCurveTo(x + 14, y + 6, x, y + 12); p.quadraticCurveTo(x - 14, y + 6, x, y - 18); return p; })(), '#9fd8ff', null);
  });
}

// ---------- Dimas in an original green dino-monster costume ----------
function drawKaiju(ctx, st) {
  animalWrap(ctx, st, () => {
    const G = '#5fbf4a', G2 = '#3f9a36', B = '#cdeaa0', SP = '#f1f7d8';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // tail
    const tail = new Path2D(); tail.moveTo(200, 760); tail.quadraticCurveTo(60, 820, 40, 960); tail.quadraticCurveTo(120, 900, 230, 860); tail.closePath(); drawPath(ctx, tail, G, G2, 0, 10);
    // back spikes (behind body)
    for (const [x, y, s] of [[175, 400, 1], [150, 500, 1.1], [150, 610, 1.0], [170, 710, 0.8]]) { const p = new Path2D(); p.moveTo(x + 30, y - 30); p.lineTo(x - 50 * s, y + 5); p.lineTo(x + 30, y + 45); p.closePath(); drawPath(ctx, p, SP, null); }
    // legs
    for (const x of [235, 365]) { drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(x - 48, 800, 96, 160, 40); return p; })(), G, G2, -10, 0); for (let k = -1; k <= 1; k++) drawPath(ctx, pathEll(x + k * 30, 962, 14, 10), SP, null); }
    // body
    const body = new Path2D(); body.moveTo(300, 330); body.bezierCurveTo(470, 330, 480, 840, 300, 860); body.bezierCurveTo(120, 840, 130, 330, 300, 330); body.closePath(); drawPath(ctx, body, G, G2, -22, 0);
    const belly = pathEll(300, 650, 110, 170); ctx.save(); ctx.clip(body); drawPath(ctx, belly, B, null); ctx.strokeStyle = 'rgba(80,120,50,.4)'; ctx.lineWidth = 5; for (let y = 520; y < 820; y += 40) { ctx.beginPath(); ctx.moveTo(210, y); ctx.lineTo(390, y); ctx.stroke(); } ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(body);
    // tiny arms with claws (roar pose)
    for (const s of [-1, 1]) { const x0 = 300 + s * 120, y0 = 520; ctx.strokeStyle = INK; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + s * 70, y0 - 50); ctx.stroke(); ctx.strokeStyle = G; ctx.lineWidth = 36; ctx.stroke(); for (let k = 0; k < 3; k++) { const p = new Path2D(); const cx = x0 + s * (78 + k * 6), cy = y0 - 70 + k * 14; p.moveTo(cx, cy); p.lineTo(cx + s * 26, cy - 10); p.lineTo(cx + s * 6, cy + 10); p.closePath(); drawPath(ctx, p, SP, null); } }
    // hood head with open jaw
    const hx = 300, hy = 250;
    const head = new Path2D(); head.moveTo(hx - 150, hy + 40); head.bezierCurveTo(hx - 160, hy - 140, hx + 160, hy - 140, hx + 150, hy + 40); head.quadraticCurveTo(hx + 130, hy + 120, hx, hy + 130); head.quadraticCurveTo(hx - 130, hy + 120, hx - 150, hy + 40); head.closePath();
    drawPath(ctx, head, G, G2, -14, 0);
    for (const [x, y] of [[hx - 90, hy - 95], [hx - 30, hy - 120], [hx + 35, hy - 118], [hx + 95, hy - 92]]) { const p = new Path2D(); p.moveTo(x - 22, y + 10); p.lineTo(x, y - 40); p.lineTo(x + 22, y + 10); p.closePath(); drawPath(ctx, p, SP, null); }
    for (const s of [-1, 1]) { drawPath(ctx, pathEll(hx + s * 62, hy - 58, 26, 22), '#fff', null); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(hx + s * 62 + 4, hy - 56, 9, 0, 7); ctx.fill(); }
    // jaw opening shows Dimas's face inside the costume
    const jaw = pathEll(hx, hy + 45, 92, 70); drawPath(ctx, jaw, '#7a2b3c', null);
    ctx.save(); ctx.clip(jaw); drawPath(ctx, pathEll(hx, hy + 52, 80, 66), '#f0bf96', null);
    drawEye(ctx, hx - 30, hy + 38, st.eyes || 'squint', [0, 0], 0.55, -1); drawEye(ctx, hx + 30, hy + 38, st.eyes || 'squint', [0, 0], 0.55, 1);
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); if (st.roar) { ctx.ellipse(hx, hy + 82, 16, 12 + st.roar * 6, 0, 0, 7); ctx.fillStyle = '#7a2b3c'; ctx.fill(); } else { ctx.moveTo(hx - 16, hy + 82); ctx.lineTo(hx + 16, hy + 82); } ctx.stroke(); ctx.restore();
    for (let k = 0; k < 6; k++) { const x = hx - 75 + k * 30; const p = new Path2D(); p.moveTo(x - 10, hy - 18); p.lineTo(x + 10, hy - 18); p.lineTo(x, hy + 4); p.closePath(); drawPath(ctx, p, '#fffdf2', null); }
  });
}

// ---------- original cartoon pterosaur ----------
function drawPtero(ctx, st) {
  animalWrap(ctx, st, () => {
    const B = '#c96a3a', B2 = '#a85428', MEM = '#f0a86a', MEM2 = '#d98a4e';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const flap = st.flap ?? 0; // -1 down .. 1 up
    // wings
    for (const s of [-1, 1]) {
      const sx = 300 + s * 40, sy = 520, tipx = 300 + s * 290, tipy = 430 - flap * 170, elx = 300 + s * 150, ely = 470 - flap * 90;
      const w = new Path2D(); w.moveTo(sx, sy - 20); w.lineTo(elx, ely - 25); w.lineTo(tipx, tipy); w.quadraticCurveTo(300 + s * 210, 600 - flap * 60, 300 + s * 120, 640); w.quadraticCurveTo(300 + s * 70, 660, sx, 620); w.closePath();
      drawPath(ctx, w, MEM, MEM2, s * 12, 10);
      ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(sx, sy - 20); ctx.lineTo(elx, ely - 25); ctx.lineTo(tipx, tipy); ctx.stroke(); ctx.strokeStyle = B; ctx.lineWidth = 8; ctx.stroke();
      for (let k = 0; k < 3; k++) drawPath(ctx, pathEll(elx + s * (8 + k * 9), ely - 34 - k * 6, 6, 10, s * 0.6), '#fff6e0', null);
    }
    // legs
    for (const x of [278, 322]) { ctx.strokeStyle = INK; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(x, 640); ctx.lineTo(x + (x - 300) * 0.4, 820); ctx.lineTo(x, 960); ctx.stroke(); ctx.strokeStyle = B2; ctx.lineWidth = 8; ctx.stroke(); drawPath(ctx, pathEll(x + 6, 966, 30, 10), B2, null); }
    // body + neck
    drawPath(ctx, pathEll(300, 570, 72, 96), B, B2, -12, 0);
    drawPath(ctx, pathEll(300, 600, 40, 60), '#f2c79a', null);
    ctx.strokeStyle = INK; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(305, 500); ctx.quadraticCurveTo(320, 420, 330, 350); ctx.stroke(); ctx.strokeStyle = B; ctx.lineWidth = 36; ctx.stroke();
    // head with crest and long beak
    const hx = 335 + (st.headX || 0), hy = 318;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate((st.headTilt || 0) * Math.PI / 180); ctx.translate(-hx, -hy);
    const crest = new Path2D(); crest.moveTo(hx - 30, hy - 40); crest.quadraticCurveTo(hx - 150, hy - 120, hx - 190, hy - 90); crest.quadraticCurveTo(hx - 110, hy - 40, hx - 40, hy - 10); crest.closePath(); drawPath(ctx, crest, '#e2413a', '#b83226', 0, 8);
    const open = st.talk ? st.talk * 22 : 0;
    const lower = new Path2D(); lower.moveTo(hx + 20, hy + 18); lower.lineTo(hx + 205, hy + 26 + open * 0.6); lower.lineTo(hx + 30, hy + 40 + open); lower.closePath(); drawPath(ctx, lower, '#e9c46a', null);
    drawPath(ctx, pathEll(hx, hy, 62, 46), B, B2, -8, 0);
    const upper = new Path2D(); upper.moveTo(hx + 30, hy - 22); upper.quadraticCurveTo(hx + 160, hy - 8, hx + 220, hy + 24); upper.quadraticCurveTo(hx + 140, hy + 26, hx + 30, hy + 20); upper.closePath(); drawPath(ctx, upper, '#f2d27a', null);
    drawEye(ctx, hx + 6, hy - 10, st.blink ? 'closed' : (st.eyes || 'open'), st.look || [0, 0], 0.8, 1);
    if (st.brows) { ctx.lineWidth = LW + 1; ctx.strokeStyle = INK; ctx.beginPath(); if (st.brows === 'angry') { ctx.moveTo(hx - 18, hy - 46); ctx.lineTo(hx + 28, hy - 34); } else if (st.brows === 'skeptic') { ctx.moveTo(hx - 18, hy - 44); ctx.lineTo(hx + 28, hy - 54); } else { ctx.moveTo(hx - 18, hy - 50); ctx.lineTo(hx + 28, hy - 50); } ctx.stroke(); }
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(hx - 50, hy - 50); p.quadraticCurveTo(hx - 30, hy - 10, hx - 50, hy - 4); p.quadraticCurveTo(hx - 70, hy - 10, hx - 50, hy - 50); return p; })(), '#9fd8ff', null);
    ctx.restore();
  });
}

// ---------- original cute alien ----------
function drawAlien(ctx, st) {
  animalWrap(ctx, st, () => {
    const G = '#7ee08a', G2 = '#4fb85e';
    ctx.lineCap = 'round';
    for (const x of [270, 330]) { ctx.strokeStyle = INK; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(x, 780); ctx.lineTo(x, 950); ctx.stroke(); ctx.strokeStyle = G2; ctx.lineWidth = 26; ctx.stroke(); drawPath(ctx, pathEll(x, 960, 34, 14), G2, null); }
    drawPath(ctx, pathEll(300, 700, 95, 120), '#b9c3d6', '#97a2b8', -12, 0);
    for (const s of [-1, 1]) { const a = st.wave && s > 0 ? -2.2 + Math.sin(st.t || 0) * 0.3 : (st.shrug ? -0.9 : 0.4); ctx.save(); ctx.translate(300 + s * 85, 640); ctx.rotate(s * a); ctx.strokeStyle = INK; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 150); ctx.stroke(); ctx.strokeStyle = G; ctx.lineWidth = 22; ctx.stroke(); drawPath(ctx, pathEll(0, 160, 22, 22), G, null); ctx.restore(); }
    const hx = 300, hy = 380;
    ctx.strokeStyle = INK; ctx.lineWidth = 10; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + s * 60, hy - 170); ctx.quadraticCurveTo(hx + s * 90, hy - 260, hx + s * 120, hy - 280); ctx.stroke(); drawPath(ctx, pathEll(hx + s * 124, hy - 286, 20, 20), '#ffd23f', null); }
    drawPath(ctx, pathEll(hx, hy, 190, 200), G, G2, -18, 0);
    const eyes = st.blink ? 'closed' : (st.eyes || 'open');
    for (const s of [-1, 1]) {
      if (eyes === 'closed' || eyes === 'happy') { ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(hx + s * 80, hy + 10, 40, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
      drawPath(ctx, pathEll(hx + s * 80, hy + 10, 58, 70, s * 0.35), '#1a1424', null);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + s * 80 - 14, hy - 14, 14, 0, 7); ctx.fill();
    }
    if (st.talk) { ctx.fillStyle = '#7a2b3c'; ctx.beginPath(); ctx.ellipse(hx, hy + 120, 22, 6 + st.talk * 14, 0, 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); if (st.mouth === 'flat') { ctx.moveTo(hx - 24, hy + 122); ctx.lineTo(hx + 24, hy + 122); } else ctx.arc(hx, hy + 104, 30, 0.3, Math.PI - 0.3); ctx.stroke(); }
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(hx + 150, hy - 90); p.quadraticCurveTo(hx + 172, hy - 50, hx + 150, hy - 44); p.quadraticCurveTo(hx + 128, hy - 50, hx + 150, hy - 90); return p; })(), '#9fd8ff', null);
    if (st.prop === 'phone') { ctx.save(); ctx.translate(380, 760); drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-30, -70, 60, 110, 12); return p; })(), '#2d2a3a', null); ctx.fillStyle = '#9fffa8'; ctx.fillRect(-22, -60, 44, 86); ctx.restore(); }
  });
}

function drawWorm(ctx, st) {
  animalWrap(ctx, st, () => {
    const t = st.t || 0, P = '#ff9ab8', P2 = '#e56f95';
    const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push([300 + Math.sin(u * 5 + t) * 60 * (1 - u * 0.5), 960 - u * 520]); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const stroke = (w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
    stroke(150, INK); stroke(126, P);
    ctx.strokeStyle = P2; ctx.lineWidth = 8; for (let i = 2; i < 13; i += 2) { const [x, y] = pts[i]; ctx.beginPath(); ctx.arc(x, y, 50, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); }
    const hx = pts[14][0], hy = pts[14][1] - 60;
    drawPath(ctx, pathEll(hx, hy, 130, 120), P, P2, -14, 0);
    const eyes = st.blink ? 'closed' : (st.eyes || 'open');
    for (const s of [-1, 1]) {
      const ex = hx + s * 50, ey = hy - 10;
      if (st.dizzy) { ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); for (let a = 0; a < 12; a += 0.3) { const r = a * 3; ctx.lineTo(ex + Math.cos(a + t * 3) * r, ey + Math.sin(a + t * 3) * r); } ctx.stroke(); continue; }
      if (eyes === 'closed' || eyes === 'happy') { ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(ex, ey + 8, 26, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
      drawPath(ctx, pathEll(ex, ey, 34, 40), '#ffffff', null); ctx.fillStyle = '#1a1424'; ctx.beginPath(); ctx.arc(ex + (st.look ? st.look[0] * 8 : 0), ey + 6, 17, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - 6, ey, 6, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#ff6f91'; ctx.globalAlpha = 0.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * 82, hy + 30, 20, 12, 0, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    if (st.mouthOpen) { ctx.fillStyle = '#7a2b3c'; ctx.beginPath(); ctx.ellipse(hx, hy + 52, 26, 8 + st.mouthOpen * 22, 0, 0, 7); ctx.fill(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(hx, hy + 34, 28, 0.25, Math.PI - 0.25); ctx.stroke(); }
    if (st.dj !== false) {
      drawPath(ctx, (() => { const p = new Path2D(); p.arc(hx, hy - 50, 112, Math.PI * 1.08, Math.PI * 1.92); p.closePath(); return p; })(), '#2d2a3a', '#1f1c29', -6, 0);
      drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(hx + 60, hy - 92, 110, 26, 12); return p; })(), '#2d2a3a', null);
      ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(hx, hy - 10, 138, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 12; ctx.stroke();
      for (const s of [-1, 1]) drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(hx + s * 136 - 26, hy - 40, 52, 84, 20); return p; })(), '#ffd23f', '#e0b52a', -6, 0);
    }
    if (st.sweat) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(hx + 120, hy - 70); p.quadraticCurveTo(hx + 140, hy - 30, hx + 120, hy - 24); p.quadraticCurveTo(hx + 100, hy - 30, hx + 120, hy - 70); return p; })(), '#9fd8ff', null);
  });
}

function drawKonsol(ctx, st) {
  animalWrap(ctx, st, () => {
    const t = st.t || 0, B = '#3b3d45', B2 = '#2a2b31';
    // legs + cane
    ctx.lineCap = 'round';
    for (const lx of [235, 365]) { ctx.strokeStyle = INK; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(lx, 760); ctx.lineTo(lx + (st.wobble ? Math.sin(t * 6) * 8 : 0), 950); ctx.stroke(); ctx.strokeStyle = '#6b6d78'; ctx.lineWidth = 20; ctx.stroke(); drawPath(ctx, pathEll(lx, 958, 36, 16), '#6b6d78', null); }
    if (st.cane !== false) { ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(470, 960); ctx.lineTo(470, 640); ctx.arc(440, 640, 30, 0, Math.PI, true); ctx.stroke(); ctx.strokeStyle = '#9b6a3a'; ctx.lineWidth = 12; ctx.stroke(); }
    // body: chunky console box standing up
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(140, 380, 320, 400, 30); return p; })(), B, B2, -16, 0);
    ctx.fillStyle = '#2f3038'; for (let i = 0; i < 6; i++) ctx.fillRect(170, 640 + i * 18, 120, 6);
    ctx.fillStyle = st.dead ? '#555' : '#5fbf4a'; ctx.beginPath(); ctx.arc(410, 720, 16, 0, 7); ctx.fill();
    // duct tape + cracks + dust
    ctx.save(); ctx.translate(300, 600); ctx.rotate(0.5); ctx.fillStyle = 'rgba(214,204,176,.95)'; ctx.fillRect(-170, -20, 340, 40); ctx.restore();
    ctx.save(); ctx.translate(300, 600); ctx.rotate(-0.5); ctx.fillStyle = 'rgba(214,204,176,.95)'; ctx.fillRect(-170, -20, 340, 40); ctx.restore();
    ctx.strokeStyle = '#1a1420'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(440, 400); ctx.lineTo(410, 450); ctx.lineTo(430, 480); ctx.lineTo(400, 530); ctx.stroke();
    ctx.fillStyle = 'rgba(210,200,175,.45)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(160 + (i * 61) % 280, 390 + (i * 37) % 380, 4 + i % 5, 0, 7); ctx.fill(); }
    // face on the upper half
    const hx = 300, hy = 480;
    const eyes = st.blink ? 'closed' : (st.eyes || 'tired');
    for (const s of [-1, 1]) {
      const ex = hx + s * 62, ey = hy;
      if (eyes === 'closed' || eyes === 'happy') { ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(ex, ey + 8, 22, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
      if (st.dizzy) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); for (let a = 0; a < 12; a += 0.3) { const r = a * 2.6; ctx.lineTo(ex + Math.cos(a + t * 3) * r, ey + Math.sin(a + t * 3) * r); } ctx.stroke(); continue; }
      drawPath(ctx, pathEll(ex, ey, 30, eyes === 'wide' ? 34 : 26), '#fff', null);
      ctx.fillStyle = '#1a1424'; ctx.beginPath(); ctx.arc(ex, ey + 6, 13, 0, 7); ctx.fill();
      if (eyes === 'tired') { ctx.fillStyle = B; ctx.fillRect(ex - 34, ey - 30, 68, 26); ctx.strokeStyle = '#1a1420'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 32, ey - 4); ctx.lineTo(ex + 32, ey - 4); ctx.stroke(); }
      ctx.strokeStyle = '#d9d9e0'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(ex - 30, ey - 46 - (st.brows === 'worried' ? s * 8 : 0)); ctx.lineTo(ex + 30, ey - 46 + (st.brows === 'worried' ? s * 8 : 0)); ctx.stroke();
    }
    // white mustache
    ctx.fillStyle = '#f2f2f2'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * 34, hy + 62, 40, 18, s * 0.25, 0, 7); ctx.fill(); ctx.stroke(); }
    if (st.mouthOpen) { ctx.fillStyle = '#7a2b3c'; ctx.beginPath(); ctx.ellipse(hx, hy + 96, 22, 6 + st.mouthOpen * 18, 0, 0, 7); ctx.fill(); }
    if (st.sweat) for (const [sx, sy] of [[450, 420], [150, 450]]) drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(sx, sy); p.quadraticCurveTo(sx + 18, sy + 36, sx, sy + 42); p.quadraticCurveTo(sx - 18, sy + 36, sx, sy); return p; })(), '#9fd8ff', null);
  });
}


// ---------- cute sheet ghost / dark "sosok" ----------
function drawHantu(ctx, st) {
  animalWrap(ctx, st, () => {
    const t = st.t || 0, dark = !!st.dark;
    const B = dark ? '#251c36' : '#f3eeff', B2 = dark ? '#171024' : '#cfc4ef';
    if (dark) { const g = ctx.createRadialGradient(300, 600, 40, 300, 600, 330); g.addColorStop(0, 'rgba(120,70,200,.35)'); g.addColorStop(1, 'rgba(120,70,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 200, 600, 800); }
    // little arms
    const up = st.armsUp ? 1 : 0;
    for (const s of [-1, 1]) drawPath(ctx, pathEll(300 + s * 185, 600 - up * 110, 42, 70, s * (0.6 + up * 0.9)), B, B2, -6, 0);
    const p = new Path2D(); p.moveTo(125, 905); p.lineTo(125, 430); p.arc(300, 430, 175, Math.PI, 0); p.lineTo(475, 905);
    for (let i = 0; i < 5; i++) { const x0 = 475 - i * 70, x1 = x0 - 70; p.quadraticCurveTo((x0 + x1) / 2, 975 + Math.sin(t * 4 + i * 1.7) * 18 * (i % 2 ? -1 : 1), x1, 905); }
    p.closePath(); drawPath(ctx, p, B, B2, -18, 0);
    const hx = 300, hy = 440, eyes = st.blink ? 'closed' : (st.eyes || 'open');
    for (const s of [-1, 1]) {
      const ex = hx + s * 66, ey = hy;
      if (dark) { const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 70); g.addColorStop(0, 'rgba(255,230,90,.9)'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.fillRect(ex - 70, ey - 70, 140, 140);
        ctx.fillStyle = '#fff36b'; ctx.beginPath(); ctx.ellipse(ex, ey, 30, 22, s * -0.35, 0, 7); ctx.fill(); continue; }
      if (eyes === 'closed' || eyes === 'happy') { ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(ex, ey + 8, 28, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
      drawPath(ctx, pathEll(ex, ey, 30, 42), '#1a1424', null);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - 9, ey - 14, 10, 0, 7); ctx.fill();
    }
    if (!dark) { ctx.fillStyle = 'rgba(255,111,145,.45)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * 110, hy + 50, 26, 14, 0, 0, 7); ctx.fill(); } }
    const m = st.mouth || 'smile';
    if (dark) { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0d0815'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx - 70, hy + 70); for (let i = 0; i <= 8; i++) ctx.lineTo(hx - 70 + i * 17.5, hy + 70 + (i % 2 ? 26 : 0)); ctx.lineTo(hx + 70, hy + 70); ctx.quadraticCurveTo(hx, hy + 120, hx - 70, hy + 70); ctx.fill(); ctx.stroke(); }
    else if (m === 'o') drawPath(ctx, pathEll(hx, hy + 84, 22, 28 + (st.mouthOpen || 0) * 16), '#7a2b3c', null);
    else if (m === 'flat') { ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hx - 26, hy + 84); ctx.lineTo(hx + 26, hy + 84); ctx.stroke(); }
    else { ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(hx, hy + 62, 30, 0.3, Math.PI - 0.3); ctx.stroke(); }
    if (st.sweat) drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(hx + 150, hy - 110); q.quadraticCurveTo(hx + 172, hy - 70, hx + 150, hy - 64); q.quadraticCurveTo(hx + 128, hy - 70, hx + 150, hy - 110); return q; })(), '#9fd8ff', null);
  });
}

// ---------- the brain, working night shift as a security guard ----------
function drawOtak(ctx, st) {
  animalWrap(ctx, st, () => {
    const P = '#ffb3c7', P2 = '#f08aa6', t = st.t || 0;
    ctx.lineCap = 'round';
    for (const lx of [250, 350]) { const k = st.run ? Math.sin(t * 8 + (lx > 300 ? 3.1 : 0)) * 26 : 0; ctx.strokeStyle = INK; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(lx, 780); ctx.lineTo(lx + k, 945); ctx.stroke(); ctx.strokeStyle = P; ctx.lineWidth = 20; ctx.stroke(); drawPath(ctx, pathEll(lx + k + (lx < 300 ? -10 : 10), 955, 40, 18), '#2d3a5a', null); }
    // arms
    const arm = (side, a) => { ctx.save(); ctx.translate(300 + side * 200, 650); ctx.rotate(side * a); ctx.strokeStyle = INK; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 150); ctx.stroke(); ctx.strokeStyle = P; ctx.lineWidth = 17; ctx.stroke(); drawPath(ctx, pathEll(0, 160, 24, 24), P, null); ctx.restore(); };
    const aL = st.arms === 'up' ? -2.4 : st.arms === 'pat' ? 0.15 + Math.sin(t * 9) * 0.25 : st.arms === 'shrug' ? -1.2 : 0.45;
    const aR = st.arms === 'up' ? -2.4 : st.arms === 'pat' ? 0.15 + Math.cos(t * 9) * 0.25 : st.arms === 'shrug' ? -1.2 : (st.key ? -1.9 : 0.45);
    arm(-1, aL); arm(1, aR);
    if (st.key) { ctx.save(); ctx.translate(300 + 200 + Math.sin(1.9) * 160, 650 - Math.cos(1.9) * 160 * -1 - 0); ctx.restore();
      const kx = 300 + 200 + 150 * Math.sin(1.9), ky = 650 + 150 * Math.cos(1.9) - 10;
      ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(kx, ky - 40, 26, 0, 7); ctx.stroke(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 9; ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(kx, ky - 14); ctx.lineTo(kx, ky + 60); ctx.moveTo(kx, ky + 40); ctx.lineTo(kx + 22, ky + 40); ctx.moveTo(kx, ky + 58); ctx.lineTo(kx + 18, ky + 58); ctx.stroke();
      ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 8; ctx.stroke(); }
    // brain body
    drawPath(ctx, pathEll(300, 610, 230, 185), P, P2, -18, 0);
    ctx.strokeStyle = '#d9627f'; ctx.lineWidth = 8;
    for (const [a, b, cc, d] of [[110, 560, 170, 520], [120, 680, 190, 700], [420, 520, 490, 570], [430, 700, 480, 650], [200, 760, 260, 780], [340, 780, 400, 760], [150, 620, 120, 600], [470, 620, 500, 630]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + cc) / 2 + 16, (b + d) / 2 - 18, cc, d); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(300, 440); ctx.quadraticCurveTo(286, 470, 300, 500); ctx.stroke();
    // face
    const hx = 300, hy = 610, eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, hx - 62, hy - 10, eyes, st.look || [0, 0], 1.25, -1); drawEye(ctx, hx + 62, hy - 10, eyes, st.look || [0, 0], 1.25, 1);
    if (st.brows) { ctx.strokeStyle = INK; ctx.lineWidth = 10; const o = { raised: -14, worried: 0, angry: 8, skeptic: 0 }[st.brows] || 0; for (const s of [-1, 1]) { ctx.beginPath(); const w = st.brows === 'worried' ? -s * 10 : st.brows === 'angry' ? s * 10 : 0; ctx.moveTo(hx + s * 62 - 30, hy - 70 + o - w); ctx.lineTo(hx + s * 62 + 30, hy - 70 + o + w); ctx.stroke(); } }
    drawMouth(ctx, hx, hy + 78, st.mouth || 'smile', st.mouthOpen || 0);
    ctx.fillStyle = 'rgba(255,90,130,.35)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * 120, hy + 50, 26, 14, 0, 0, 7); ctx.fill(); }
    // security cap
    if (st.cap !== false) {
      drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(195, 470); q.quadraticCurveTo(190, 375, 300, 368); q.quadraticCurveTo(410, 375, 405, 470); q.closePath(); return q; })(), '#2d3a5a', '#1f2a44', -10, 0);
      drawPath(ctx, pathEll(300, 472, 135, 24), '#1f2a44', null);
      drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(300, 392); q.lineTo(322, 412); q.lineTo(314, 444); q.lineTo(286, 444); q.lineTo(278, 412); q.closePath(); return q; })(), '#ffd23f', null);
    }
    if (st.sweat) for (const [sx, sy] of [[520, 480], [90, 520]]) drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(sx, sy); q.quadraticCurveTo(sx + 18, sy + 36, sx, sy + 42); q.quadraticCurveTo(sx - 18, sy + 36, sx, sy); return q; })(), '#9fd8ff', null);
  });
}

// ---------- original folklore granny (long nails, shawl, sneaky grin) ----------
function drawNenek(ctx, st) {
  animalWrap(ctx, st, () => {
    const S = '#c98f68', S2 = '#a8714e', t = st.t || 0;
    // feet
    const lift = st.stomp ? Math.max(0, Math.sin(t * 6)) * 70 : 0;
    drawPath(ctx, pathEll(245, 958, 42, 16), S, null); drawPath(ctx, pathEll(365, 958 - lift, 42, 16), S, null);
    // long dress (trapezoid)
    drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(205, 560); q.lineTo(400, 560); q.lineTo(455, 935); q.quadraticCurveTo(300, 955, 150, 935); q.closePath(); return q; })(), '#5b3f7a', '#45305f', -16, 0);
    ctx.fillStyle = '#8a6ab0'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(190 + (i * 53) % 240, 640 + (i * 71) % 270, 9, 0, 7); ctx.fill(); }
    // arms with long nails (raised like claws when st.claws)
    const claw = st.claws ? 1 : 0;
    for (const s of [-1, 1]) {
      const sx = 300 + s * 110, sy = 560, ex = 300 + s * (190 + claw * 20), ey = claw ? 380 + Math.sin(t * 5 + s) * 12 : 760;
      ctx.strokeStyle = INK; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = '#8a2f3a'; ctx.lineWidth = 22; ctx.stroke();
      drawPath(ctx, pathEll(ex, ey, 26, 26), S, null);
      for (let k = -1; k <= 1; k++) { const a = (claw ? -Math.PI / 2 : Math.PI / 2) + k * 0.35 + s * 0.15; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 20, ey + Math.sin(a) * 20); ctx.lineTo(ex + Math.cos(a) * 78, ey + Math.sin(a) * 78); ctx.stroke(); ctx.strokeStyle = '#efe6c8'; ctx.lineWidth = 6; ctx.stroke(); }
    }
    // shawl
    drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(170, 600); q.quadraticCurveTo(300, 470, 430, 600); q.lineTo(400, 680); q.quadraticCurveTo(300, 610, 200, 680); q.closePath(); return q; })(), '#8a2f3a', '#6e2430', -10, 0);
    // head (leaning forward)
    const hx = 310, hy = 400;
    drawPath(ctx, pathEll(hx, hy - 120, 62, 54), '#d9d9e2', '#b9b9c6', -8, 0); // bun
    drawPath(ctx, pathEll(hx, hy, 118, 128), S, S2, -14, 0);
    drawPath(ctx, (() => { const q = new Path2D(); q.moveTo(hx - 120, hy - 10); q.quadraticCurveTo(hx - 110, hy - 140, hx, hy - 132); q.quadraticCurveTo(hx + 110, hy - 140, hx + 120, hy - 10); q.quadraticCurveTo(hx + 60, hy - 90, hx, hy - 92); q.quadraticCurveTo(hx - 60, hy - 90, hx - 120, hy - 10); q.closePath(); return q; })(), '#d9d9e2', '#b9b9c6', -8, 0);
    const eyes = st.blink ? 'closed' : (st.eyes || 'squint');
    drawEye(ctx, hx - 44, hy - 4, eyes, st.look || [0, 0], 0.85, -1); drawEye(ctx, hx + 44, hy - 4, eyes, st.look || [0, 0], 0.85, 1);
    ctx.strokeStyle = INK; ctx.lineWidth = 8; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + s * 44 - 26, hy - 44 + (s > 0 ? -6 : 6)); ctx.lineTo(hx + s * 44 + 26, hy - 44 + (s > 0 ? 6 : -6)); ctx.stroke(); }
    drawPath(ctx, pathEll(hx + 6, hy + 38, 26, 30), S2, null); // big nose
    ctx.strokeStyle = INK; ctx.lineWidth = 5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(hx + s * 82, hy + 30, 16, 1.2, 2.4); ctx.stroke(); }
    if (st.mouth === 'o') drawPath(ctx, pathEll(hx, hy + 92, 18, 22), '#7a2b3c', null);
    else { const q = new Path2D(); q.moveTo(hx - 50, hy + 80); q.quadraticCurveTo(hx, hy + 128, hx + 50, hy + 80); q.quadraticCurveTo(hx, hy + 100, hx - 50, hy + 80); drawPath(ctx, q, '#7a2b3c', null); ctx.fillStyle = '#fff'; ctx.fillRect(hx + 6, hy + 88, 16, 14); }
  });
}

// ---------- insects: kupu-kupu + lalat ----------
function insectLegs(ctx, cx, y0, spread, tap, col) {
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const legs = [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2]];
  for (const [s, i] of legs) {
    const lift = (i === 0 && tap) ? Math.max(0, Math.sin(tap * 2 + (s > 0 ? Math.PI : 0))) * 60 : 0;
    const kx = cx + s * (60 + i * 30) * spread, ky = y0 + 60 + i * 20, fx = cx + s * (100 + i * 40) * spread, fy = SOLE - lift;
    ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(cx + s * 20, y0 + i * 30); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(cx + s * 20, y0 + i * 30); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke(); ctx.strokeStyle = INK;
    drawPath(ctx, pathEll(fx, fy - 4, 14, 10), col, null);
  }
}
// kupu: st.wing 0..1 open, st.prob 0..1 proboscis, st.tap leg drumming phase, st.mouth
function drawKupu(ctx, st) {
  animalWrap(ctx, st, () => {
    const w = 0.25 + 0.75 * (st.wing ?? 1), cx = 300;
    for (const s of [-1, 1]) {
      const up = new Path2D(); up.moveTo(cx, 560); up.bezierCurveTo(cx + s * 120 * w, 260, cx + s * 300 * w, 220, cx + s * 290 * w, 420); up.bezierCurveTo(cx + s * 280 * w, 560, cx + s * 120 * w, 620, cx, 620); up.closePath();
      drawPath(ctx, up, '#ff9f2e', '#e0741c', s * -10, 0);
      ctx.save(); ctx.clip(up); ctx.fillStyle = '#4b2346'; ctx.beginPath(); ctx.ellipse(cx + s * 250 * w, 330, 90 * w + 10, 70, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff6d8'; for (const [dx, dy] of [[215, 300], [255, 360], [190, 360]]) { ctx.beginPath(); ctx.arc(cx + s * dx * w, dy, 15, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(cx + s * 140 * w, 470, 60 * w + 6, 40, 0, 0, 7); ctx.fill(); ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(up);
      const lo = new Path2D(); lo.moveTo(cx, 620); lo.bezierCurveTo(cx + s * 200 * w, 600, cx + s * 230 * w, 760, cx + s * 120 * w, 800); lo.bezierCurveTo(cx + s * 60 * w, 820, cx + s * 20, 720, cx, 660); lo.closePath();
      drawPath(ctx, lo, '#ffb347', '#e0861c', s * -8, 0);
      ctx.save(); ctx.clip(lo); ctx.fillStyle = '#ff6f91'; ctx.beginPath(); ctx.arc(cx + s * 130 * w, 720, 28 * Math.max(w, 0.4), 0, 7); ctx.fill(); ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(lo);
    }
    insectLegs(ctx, cx, 700, 0.8, st.tap || 0, '#3a2a46');
    drawPath(ctx, pathEll(cx, 700, 46, 150), '#3a2a46', '#2a1c36', -8, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(cx - 38, 640 + i * 32); ctx.quadraticCurveTo(cx, 652 + i * 32, cx + 38, 640 + i * 32); ctx.stroke(); }
    const hx = cx, hy = 470, wob = Math.sin((st.t || 0) * 5);
    ctx.strokeStyle = INK; ctx.lineWidth = 9; for (const s of [-1, 1]) { const tx = hx + s * 120, ty = hy - 250 + wob * s * 8; ctx.beginPath(); ctx.moveTo(hx + s * 30, hy - 80); ctx.quadraticCurveTo(hx + s * 70, hy - 230, tx, ty); ctx.stroke(); drawPath(ctx, pathEll(tx, ty, 18, 18), '#3a2a46', null); }
    drawPath(ctx, pathEll(hx, hy, 105, 95), '#5a4470', '#46345a', -10, 0);
    const look = st.look || [0, 0], eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, hx - 40, hy - 10, eyes, look, 1.05, -1); drawEye(ctx, hx + 40, hy - 10, eyes, look, 1.05, 1);
    ctx.fillStyle = 'rgba(255,111,145,.5)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * 70, hy + 34, 18, 10, 0, 0, 7); ctx.fill(); }
    const pr = st.prob || 0; ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.beginPath();
    if (pr < 0.05) { for (let t = 0; t < 10; t += 0.2) { const r = 2 + t * 1.5; ctx.lineTo(hx + Math.cos(t) * r, hy + 112 + Math.sin(t) * r); } }
    else { ctx.moveTo(hx, hy + 60); ctx.quadraticCurveTo(hx + 40 * pr, hy + 60 + 150 * pr, hx + 20 * pr, hy + 60 + 300 * pr); }
    ctx.stroke(); ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 6; ctx.stroke();
    if (pr < 0.05 && st.mouth) drawMouth(ctx, hx, hy + 52, st.mouth, st.mouthOpen || 0);
    if (st.sweat) { const q = new Path2D(); q.moveTo(hx + 110, hy - 70); q.quadraticCurveTo(hx + 132, hy - 30, hx + 110, hy - 24); q.quadraticCurveTo(hx + 88, hy - 30, hx + 110, hy - 70); drawPath(ctx, q, '#9fd8ff', null); }
  });
}
// lalat: st.wing flap 0..1, st.prob straw length, st.drip 0..1, st.clip clipboard + st.stars, st.mouth, st.brows
function drawLalat(ctx, st) {
  animalWrap(ctx, st, () => {
    const cx = 300, flap = st.wing == null ? 1 : st.wing;
    for (const s of [-1, 1]) { const a = s * (0.5 + 0.35 * flap); const p = pathEll(cx + s * 150, 520, 150, 70, a); ctx.save(); ctx.globalAlpha = 0.75; drawPath(ctx, p, '#e6f4ff', '#c8e0f2', 0, 0); ctx.restore(); ctx.strokeStyle = 'rgba(75,35,70,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + s * 40, 540); ctx.lineTo(cx + s * 260, 470 + (1 - flap) * 40); ctx.moveTo(cx + s * 80, 560); ctx.lineTo(cx + s * 240, 540); ctx.stroke(); }
    insectLegs(ctx, cx, 700, 1.0, st.tap || 0, '#2a2a36');
    drawPath(ctx, pathEll(cx, 720, 150, 170), '#3c4256', '#2c3040', -14, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 8; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(cx - 130, 680 + i * 50); ctx.quadraticCurveTo(cx, 700 + i * 50, cx + 130, 680 + i * 50); ctx.stroke(); }
    ctx.fillStyle = '#2a2a36'; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ctx.fillRect(cx + Math.cos(a) * 150 - 3, 720 + Math.sin(a) * 170 - 10, 6, 20); }
    const hx = cx, hy = 480;
    drawPath(ctx, pathEll(hx, hy, 150, 120), '#3c4256', '#2c3040', -12, 0);
    const look = st.look || [0, 0], eyes = st.blink ? 'closed' : (st.eyes || 'open');
    for (const s of [-1, 1]) {
      const ex = hx + s * 85, ey = hy - 30;
      const p = pathEll(ex, ey, 78, 86); drawPath(ctx, p, '#e2404c', '#b8262f', s * 8, 0);
      ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(120,10,30,.35)'; ctx.lineWidth = 3; for (let y = ey - 90; y < ey + 90; y += 18) for (let x = ex - 80 + (Math.round(y / 18) % 2) * 9; x < ex + 80; x += 18) { ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.stroke(); } ctx.restore();
      if (eyes === 'closed' || eyes === 'happy' || eyes === 'squint') { ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); if (eyes === 'squint') { ctx.moveTo(ex - 34, ey - 10); ctx.lineTo(ex + 34, ey + 8); } else ctx.arc(ex, ey + 14, 32, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
      const pr2 = eyes === 'shock' ? 10 : eyes === 'sparkle' ? 26 : 20;
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex + look[0] * 18 - s * 6, ey + look[1] * 18 + 8, pr2, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - 22, ey - 32, 16, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(ex + 20, ey + 30, 7, 0, 7); ctx.fill();
    }
    if (st.brows) { ctx.strokeStyle = INK; ctx.lineWidth = 11; for (const s of [-1, 1]) { const o = { angry: 14, worried: -14, raised: -6, skeptic: s * 10 }[st.brows] || 0; ctx.beginPath(); ctx.moveTo(hx + s * 40, hy - 120 + o); ctx.lineTo(hx + s * 130, hy - 130 - o * 0.4); ctx.stroke(); } }
    const pr = st.prob ?? 0.3; ctx.strokeStyle = INK; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(hx, hy + 70); ctx.lineTo(hx + 10, hy + 90 + 170 * pr); ctx.stroke(); ctx.strokeStyle = '#555b70'; ctx.lineWidth = 14; ctx.stroke();
    drawPath(ctx, pathEll(hx + 10, hy + 100 + 170 * pr, 34, 18), '#6a7088', null);
    if (st.drip) { const y = hy + 130 + 170 * pr + st.drip * 40; const q = new Path2D(); q.moveTo(hx + 10, y - 30); q.quadraticCurveTo(hx + 34, y + 10, hx + 10, y + 16); q.quadraticCurveTo(hx - 14, y + 10, hx + 10, y - 30); drawPath(ctx, q, '#b7e27a', null); }
    if (st.mouth) drawMouth(ctx, hx - 60, hy + 72, st.mouth, st.mouthOpen || 0);
    if (st.clip) {
      ctx.save(); ctx.translate(cx + 190, 640); ctx.rotate(0.15); const b = new Path2D(); b.roundRect(-90, -120, 180, 240, 18); drawPath(ctx, b, '#c98a4a', null); const pa = new Path2D(); pa.roundRect(-74, -96, 148, 200, 8); drawPath(ctx, pa, '#fffaf0', null);
      const cl = new Path2D(); cl.roundRect(-34, -134, 68, 30, 8); drawPath(ctx, cl, '#9aa0b0', null);
      ctx.fillStyle = INK; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('REVIEW', 0, -56);
      const n = st.stars || 0; for (let i = 0; i < 5; i++) { const sx = -56 + i * 28; const q = new Path2D(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 6 : 14, an = -Math.PI / 2 + k * Math.PI / 5; q.lineTo(sx + Math.cos(an) * r, Math.sin(an) * r); } q.closePath(); ctx.fillStyle = i < n ? '#ffd23f' : '#ddd'; ctx.fill(q); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(q); }
      ctx.lineWidth = 4; ctx.strokeStyle = INK; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-56, 36 + i * 22); ctx.lineTo(50 - i * 14, 36 + i * 22); ctx.stroke(); } ctx.restore(); ctx.lineWidth = LW;
      // front leg holding it
      ctx.strokeStyle = INK; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(cx + 100, 650); ctx.lineTo(cx + 150, 680); ctx.stroke(); ctx.strokeStyle = '#2a2a36'; ctx.lineWidth = 10; ctx.stroke();
    }
    if (st.sweat) { const q = new Path2D(); q.moveTo(hx + 160, hy - 120); q.quadraticCurveTo(hx + 182, hy - 80, hx + 160, hy - 74); q.quadraticCurveTo(hx + 138, hy - 80, hx + 160, hy - 120); drawPath(ctx, q, '#9fd8ff', null); }
  });
}

// ---------- baterai (phone battery character) ----------
// st.level 0..1 fill, st.pct text, st.old 0..1 (eyebrows/beard/cane), st.hot 0..1 (red tint + sweat), st.shades, st.jadul (old rusty battery),
// st.armL/armR simple poses: 'hang' | 'up' | 'hip' | 'cane' | 'wave'
function drawBaterai(ctx, st) {
  animalWrap(ctx, st, () => {
    const cx = 300, top = 330, bot = 860, w = 250, old = st.old || 0, hot = st.hot || 0, jad = !!st.jadul;
    const shell = jad ? '#8a7a5a' : '#f4f6fb', shellSh = jad ? '#6e6046' : '#d6dbe8';
    // legs + shoes
    for (const s of [-1, 1]) {
      ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(cx + s * 60, bot - 10); ctx.lineTo(cx + s * 66, SOLE - 30); ctx.stroke();
      ctx.strokeStyle = '#3a3346'; ctx.lineWidth = 20; ctx.stroke();
      drawPath(ctx, pathEll(cx + s * 72, SOLE - 18, 44, 20), jad ? '#5a4a3a' : '#3aa0d8', null);
      ctx.fillStyle = '#f3f1ea'; ctx.beginPath(); ctx.ellipse(cx + s * 72, SOLE - 6, 42, 6, 0, 0, Math.PI); ctx.fill();
    }
    // arms
    const arm = (s, pose) => {
      const sx = cx + s * (w / 2 - 6), sy = top + 250;
      const P = { hang: [s * 40, 150], up: [s * 70, -170], hip: [s * 70, 60], wave: [s * 90, -120], cane: [s * 70, 170] }[pose || 'hang'];
      const hx = sx + P[0], hy = sy + P[1];
      ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + P[0] * 0.8, sy + P[1] * 0.3, hx, hy); ctx.stroke();
      ctx.strokeStyle = '#3a3346'; ctx.lineWidth = 16; ctx.stroke();
      drawPath(ctx, pathEll(hx, hy, 24, 22), '#ffffff', null);
      ctx.strokeStyle = INK; ctx.lineWidth = 3; for (const k of [-7, 3]) { ctx.beginPath(); ctx.moveTo(hx + k, hy - 14); ctx.lineTo(hx + k, hy - 4); ctx.stroke(); }
      return [hx, hy];
    };
    arm(-1, st.bL); const [chx, chy] = arm(1, st.bR);
    if (st.bR === 'cane') { ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(chx, chy - 30); ctx.quadraticCurveTo(chx + 34, chy - 70, chx + 10, chy - 60); ctx.moveTo(chx, chy - 20); ctx.lineTo(chx, SOLE - 6); ctx.stroke(); ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 12; ctx.stroke(); }
    // terminal nub
    const nub = new Path2D(); nub.roundRect(cx - 50, top - 46, 100, 56, 14); drawPath(ctx, nub, jad ? '#b8a27a' : '#c9cfdc', null);
    // body
    const body = new Path2D(); body.roundRect(cx - w / 2, top, w, bot - top, 46);
    drawPath(ctx, body, shell, shellSh, -16, 0);
    // fill level window
    const lv = Math.max(0, Math.min(1, st.level ?? 0.8));
    const win = new Path2D(); win.roundRect(cx - w / 2 + 26, top + 230, w - 52, bot - top - 256, 24);
    ctx.save(); ctx.clip(win); ctx.fillStyle = jad ? '#5a4a3a' : '#e4e8f2'; ctx.fillRect(0, 0, 600, 1000);
    const col = jad ? '#7a6a4a' : lv > 0.5 ? '#5fd38d' : lv > 0.2 ? '#ffb347' : '#ff4d5e';
    const fh = (bot - top - 256) * lv; ctx.fillStyle = col; ctx.fillRect(cx - w / 2, bot - 26 - fh, w, fh + 4);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(cx - w / 2 + 36, bot - 26 - fh, 18, fh);
    ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(win);
    if (st.pct != null) { ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 64px sans-serif'; const t = st.pct + '%'; let sz = 64; while (ctx.measureText(t).width > w - 80 && sz > 20) { sz -= 4; ctx.font = `bold ${sz}px sans-serif`; } ctx.fillText(t, cx, bot - 110); }
    if (st.bolt) { const b = new Path2D(); b.moveTo(cx + 10, top + 250); b.lineTo(cx - 34, top + 340); b.lineTo(cx - 2, top + 340); b.lineTo(cx - 18, top + 420); b.lineTo(cx + 34, top + 318); b.lineTo(cx + 2, top + 318); b.closePath(); drawPath(ctx, b, '#ffd23f', null); }
    // hot tint
    if (hot > 0) { ctx.save(); ctx.clip(body); ctx.fillStyle = `rgba(255,70,50,${0.35 * hot})`; ctx.fillRect(0, 0, 600, 1000); ctx.restore(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke(body); }
    // rust + dust for jadul
    if (jad) { ctx.fillStyle = 'rgba(120,70,30,.45)'; for (const [x, y, r] of [[200, 400, 22], [380, 520, 16], [230, 700, 18], [370, 380, 12]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
      ctx.strokeStyle = 'rgba(240,240,240,.7)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(cx + w / 2 - 6, top + 6); ctx.lineTo(cx + w / 2 - 6 - Math.cos(i * 0.35) * 90, top + 6 + Math.sin(i * 0.35) * 90); ctx.stroke(); } for (const r of [30, 55, 80]) { ctx.beginPath(); ctx.arc(cx + w / 2 - 6, top + 6, r, Math.PI / 2, Math.PI); ctx.stroke(); } }
    // face
    const fy = top + 120, look = st.look || [0, 0], eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, cx - 50, fy, eyes, look, 1.0, -1); drawEye(ctx, cx + 50, fy, eyes, look, 1.0, 1);
    if (st.shades) { ctx.fillStyle = '#1e1a26'; ctx.beginPath(); ctx.roundRect(cx - 100, fy - 30, 88, 54, 16); ctx.roundRect(cx + 12, fy - 30, 88, 54, 16); ctx.fill(); ctx.fillRect(cx - 14, fy - 18, 28, 10); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(cx - 84, fy - 20, 26, 8); ctx.fillRect(cx + 28, fy - 20, 26, 8); }
    if (old > 0) { // white bushy brows + beard + wrinkles
      ctx.fillStyle = '#f2f0ea'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
      for (const s of [-1, 1]) { const p = new Path2D(); p.ellipse(cx + s * 52, fy - 46, 34, 12 * old + 2, s * -0.2, 0, 7); ctx.fill(p); ctx.stroke(p); }
      const bd = new Path2D(); bd.moveTo(cx - 70, fy + 52); bd.quadraticCurveTo(cx - 64, fy + 52 + 130 * old, cx, fy + 60 + 150 * old); bd.quadraticCurveTo(cx + 64, fy + 52 + 130 * old, cx + 70, fy + 52); bd.quadraticCurveTo(cx, fy + 80, cx - 70, fy + 52); bd.closePath(); drawPath(ctx, bd, '#f2f0ea', '#d8d4ca', 6, 0);
      ctx.strokeStyle = 'rgba(75,35,70,.45)'; ctx.lineWidth = 4; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(cx + s * 96, fy + 10 + i * 14, 12, s > 0 ? 2.2 : -0.6, s > 0 ? 3.6 : 0.9); ctx.stroke(); }
    } else if (st.brows) drawBrows(ctx, cx, fy + 8, st.brows);
    if (!(old > 0.5)) drawMouth(ctx, cx, fy + 70, st.mouth || 'smile', st.mouthOpen || 0);
    ctx.fillStyle = 'rgba(255,111,145,.4)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + s * 88, fy + 40, 18, 10, 0, 0, 7); ctx.fill(); }
    if (st.sweat || hot > 0.3) { for (const [x, y] of [[cx + 120, fy - 70], [cx - 128, fy - 20]]) { const q = new Path2D(); q.moveTo(x, y); q.quadraticCurveTo(x + 18, y + 34, x, y + 40); q.quadraticCurveTo(x - 18, y + 34, x, y); drawPath(ctx, q, '#9fd8ff', null); } }
  });
}

// ---------- kucing kos (orange tabby) ----------
// st.pose: 'sit' | 'walk' | 'sleep' ; st.t time (tail swish) ; st.eyes / st.mouth / st.look ; st.blink

function drawSandal(ctx, st) {
  animalWrap(ctx, st, () => {
    const side = st.side || -1, col = st.col || '#3d8fd1', strap = st.strap || '#ffffff', cx = 300, cy = 600;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(side, 1); ctx.translate(-cx, -cy);
    // sole: foot-shaped (wider toe at top, heel at bottom), seen from above, standing upright like a card
    const s0 = new Path2D(); s0.moveTo(300, 210); s0.bezierCurveTo(430, 200, 470, 330, 440, 470); s0.bezierCurveTo(420, 600, 410, 760, 380, 880); s0.bezierCurveTo(350, 975, 230, 975, 205, 880); s0.bezierCurveTo(180, 760, 190, 600, 175, 470); s0.bezierCurveTo(150, 320, 190, 215, 300, 210); s0.closePath();
    drawPath(ctx, s0, '#f3efe4', '#d8d1bf', -10, 0); // white rim
    const s1 = new Path2D(); s1.moveTo(300, 238); s1.bezierCurveTo(410, 232, 440, 340, 414, 470); s1.bezierCurveTo(396, 600, 386, 760, 360, 870); s1.bezierCurveTo(336, 950, 246, 950, 226, 870); s1.bezierCurveTo(206, 760, 214, 600, 200, 470); s1.bezierCurveTo(178, 330, 210, 240, 300, 238); s1.closePath();
    drawPath(ctx, s1, col, null);
    if (st.bite) { ctx.fillStyle = '#f3efe4'; for (const [bx, by, r] of [[262, 952, 18], [298, 962, 16], [334, 950, 15]]) { ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill(); } }
    if (st.fake) { ctx.save(); ctx.translate(300, 820); ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px Arial'; ctx.textAlign = 'center'; ctx.fillText('SANDAAL', 0, 0); ctx.restore(); }
    // V strap: toe post near the top, arms to both sides
    ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(196, 560); ctx.quadraticCurveTo(250, 380, 286, 300); ctx.moveTo(404, 560); ctx.quadraticCurveTo(350, 380, 300, 300); ctx.stroke();
    ctx.strokeStyle = strap; ctx.lineWidth = 26; ctx.stroke();
    drawPath(ctx, pathEll(293, 300, 20, 20), strap, null);
    ctx.restore();
    // face on the sole (not mirrored)
    const hx = 300, ey = 690; const eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, hx - 46, ey, eyes, st.look || [0, 0], 0.9, -1); drawEye(ctx, hx + 46, ey, eyes, st.look || [0, 0], 0.9, 1);
    if (st.brows) drawBrows(ctx, hx, ey + 10, st.brows);
    drawMouth(ctx, hx, ey + 80, st.mouth || 'smile', st.mouthOpen || 0);
    if (st.blushBig || st.mouth === 'smile') { ctx.fillStyle = 'rgba(255,120,140,.45)'; ctx.beginPath(); ctx.ellipse(hx - 82, ey + 46, 22, 13, 0, 0, 7); ctx.ellipse(hx + 82, ey + 46, 22, 13, 0, 0, 7); ctx.fill(); }
    if (st.tears) for (const sx of [-1, 1]) { const p = new Path2D(); const x = hx + sx * 50, y = ey + 40 + st.tears * 26; p.moveTo(x, y - 16); p.quadraticCurveTo(x + 12, y + 6, x, y + 12); p.quadraticCurveTo(x - 12, y + 6, x, y - 16); drawPath(ctx, p, '#9fd8ff', null); }
    if (st.sweat) drawPath(ctx, pathEll(hx + 96, ey - 40, 12, 18), '#9fd8ff', null);
  });
}
function drawKucing(ctx, st) {
  animalWrap(ctx, st, () => {
    const OR = '#f2a65a', ORS = '#d8873d', STR = '#c9702c', WH = '#fbf3e6', t = st.t || 0, pose = st.pose || 'sit';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const stripes = (clip, xs, y0, y1) => { ctx.save(); ctx.clip(clip); ctx.strokeStyle = STR; ctx.lineWidth = 12; for (const x of xs) { ctx.beginPath(); ctx.moveTo(x - 10, y0); ctx.quadraticCurveTo(x + 8, (y0 + y1) / 2, x - 4, y1); ctx.stroke(); } ctx.restore(); };
    if (pose === 'sleep') { // curled loaf, tail wrapped, eyes closed, Zz handled by fx
      const b = new Path2D(); b.ellipse(300, SOLE - 120, 230, 120, 0, 0, 7); drawPath(ctx, b, OR, ORS, -14, 0); stripes(b, [190, 250, 310, 370], SOLE - 240, SOLE - 150);
      ctx.strokeStyle = INK; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(500, SOLE - 70); ctx.quadraticCurveTo(380, SOLE - 10, 200, SOLE - 40); ctx.stroke(); ctx.strokeStyle = OR; ctx.lineWidth = 32; ctx.stroke();
      const hx = 150, hy = SOLE - 150;
      for (const s of [-1, 1]) { const e = new Path2D(); e.moveTo(hx + s * 50, hy - 60); e.lineTo(hx + s * 80, hy - 140); e.lineTo(hx + s * 100, hy - 50); e.closePath(); drawPath(ctx, e, OR, null); }
      const h = pathEll(hx, hy, 110, 90); drawPath(ctx, h, OR, ORS, -10, 0); stripes(h, [130, 165], hy - 92, hy - 50);
      drawPath(ctx, pathEll(hx, hy + 36, 52, 34), WH, null);
      ctx.strokeStyle = INK; ctx.lineWidth = 6; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(hx + s * 40, hy - 4, 16, 0.3, Math.PI - 0.3); ctx.stroke(); }
      drawPath(ctx, pathEll(hx, hy + 22, 10, 7), '#ff8fa3', null);
      return;
    }
    // tail (behind body), swishing
    const sw = Math.sin(t * 3) * 40;
    ctx.strokeStyle = INK; ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(400, SOLE - 70); ctx.quadraticCurveTo(540 + sw * 0.3, SOLE - 160, 500 + sw, SOLE - 330); ctx.stroke(); ctx.strokeStyle = OR; ctx.lineWidth = 34; ctx.stroke();
    ctx.strokeStyle = STR; ctx.lineWidth = 34; ctx.setLineDash([16, 30]); ctx.stroke(); ctx.setLineDash([]);
    // back legs + body
    const walk = pose === 'walk' ? Math.sin(t * 8) * 22 : 0;
    const body = new Path2D(); body.moveTo(190, SOLE - 30); body.quadraticCurveTo(160, SOLE - 330, 300, SOLE - 380); body.quadraticCurveTo(440, SOLE - 330, 420, SOLE - 30); body.quadraticCurveTo(300, SOLE, 190, SOLE - 30); body.closePath();
    drawPath(ctx, body, OR, ORS, -16, 0); stripes(body, [220, 380], SOLE - 300, SOLE - 180);
    const chest = new Path2D(); chest.moveTo(250, SOLE - 330); chest.quadraticCurveTo(300, SOLE - 120, 350, SOLE - 330); chest.quadraticCurveTo(300, SOLE - 360, 250, SOLE - 330); drawPath(ctx, chest, WH, null);
    for (const [s, k] of [[-1, walk], [1, -walk]]) { const p = new Path2D(); p.roundRect(300 + s * 52 - 30 + k, SOLE - 170, 60, 160, 26); drawPath(ctx, p, OR, ORS, 6, 0); drawPath(ctx, pathEll(300 + s * 52 + k, SOLE - 16, 38, 20), WH, null); ctx.strokeStyle = INK; ctx.lineWidth = 3; for (const d of [-10, 10]) { ctx.beginPath(); ctx.moveTo(300 + s * 52 + k + d, SOLE - 30); ctx.lineTo(300 + s * 52 + k + d, SOLE - 14); ctx.stroke(); } }
    // head
    const hx = 300, hy = SOLE - 470;
    for (const s of [-1, 1]) { const e = new Path2D(); e.moveTo(hx + s * 70, hy - 70); e.quadraticCurveTo(hx + s * 112, hy - 190, hx + s * 140, hy - 200); e.quadraticCurveTo(hx + s * 150, hy - 120, hx + s * 140, hy - 50); e.closePath(); drawPath(ctx, e, OR, ORS, 0, 0); const ie = new Path2D(); ie.moveTo(hx + s * 92, hy - 80); ie.quadraticCurveTo(hx + s * 116, hy - 150, hx + s * 130, hy - 160); ie.quadraticCurveTo(hx + s * 134, hy - 110, hx + s * 126, hy - 70); ie.closePath(); ctx.fillStyle = '#ffb8c4'; ctx.fill(ie); }
    const head = new Path2D(); head.ellipse(hx, hy, 165, 135, 0, 0, 7); drawPath(ctx, head, OR, ORS, -12, 0);
    ctx.save(); ctx.clip(head); ctx.strokeStyle = STR; ctx.lineWidth = 12; for (const d of [-36, 0, 36]) { ctx.beginPath(); ctx.moveTo(hx + d, hy - 140); ctx.lineTo(hx + d * 0.8, hy - 88); ctx.stroke(); } for (const s of [-1, 1]) for (const k of [0, 26]) { ctx.beginPath(); ctx.moveTo(hx + s * 168, hy - 10 + k); ctx.lineTo(hx + s * 128, hy - 4 + k); ctx.stroke(); } ctx.restore();
    const muz = new Path2D(); muz.ellipse(hx - 34, hy + 52, 48, 38, 0, 0, 7); muz.ellipse(hx + 34, hy + 52, 48, 38, 0, 0, 7); ctx.fillStyle = WH; ctx.fill(muz);
    const eyes = st.blink ? 'closed' : (st.eyes || 'open');
    drawEye(ctx, hx - 62, hy - 10, eyes, st.look || [0, 0], 0.95, -1); drawEye(ctx, hx + 62, hy - 10, eyes, st.look || [0, 0], 0.95, 1);
    if (st.brows) drawBrows(ctx, hx, hy - 10, st.brows);
    const nz = new Path2D(); nz.moveTo(hx - 16, hy + 30); nz.lineTo(hx + 16, hy + 30); nz.lineTo(hx, hy + 46); nz.closePath(); drawPath(ctx, nz, '#ff8fa3', null);
    drawMouth(ctx, hx, hy + 70, st.mouth || 'cat', st.mouthOpen || 0);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; for (const s of [-1, 1]) for (const k of [-12, 6]) { ctx.beginPath(); ctx.moveTo(hx + s * 76, hy + 52 + k * 0.4); ctx.lineTo(hx + s * 190, hy + 40 + k * 1.6); ctx.stroke(); }
  });
}

// ---------- kambing (goat): st.t, st.eyes, st.mouth, st.chew ----------
function drawKambing(ctx, st) {
  animalWrap(ctx, st, () => {
    const Wc = '#f4efe4', Ws = '#d9d0bf', t = st.t || 0;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // legs
    for (const [lx, ph] of [[205, 0], [255, 1.5], [345, 3], [395, 4.5]]) { const k = st.walk ? Math.sin(t * 8 + ph) * 14 : 0; const p = new Path2D(); p.roundRect(lx - 16 + k, SOLE - 230, 32, 214, 14); drawPath(ctx, p, Wc, Ws, 4, 0); drawPath(ctx, pathEll(lx + k, SOLE - 12, 20, 13), '#6b5a4a', null); }
    // body + tail
    const b = new Path2D(); b.ellipse(300, SOLE - 300, 175, 120, 0, 0, 7); drawPath(ctx, b, Wc, Ws, -12, 0);
    ctx.save(); ctx.clip(b); ctx.strokeStyle = 'rgba(160,150,130,.45)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(170 + i * 32, SOLE - 330 + (i % 2) * 30, 18, 0.3, 2.6); ctx.stroke(); } ctx.restore();
    drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(470, SOLE - 360); p.quadraticCurveTo(510, SOLE - 420 + Math.sin(t * 6) * 10, 500, SOLE - 440); p.quadraticCurveTo(488, SOLE - 400, 462, SOLE - 340); p.closePath(); return p; })(), Wc, null);
    // neck + head
    const hx = 230, hy = SOLE - 520;
    drawPath(ctx, (() => { const p = new Path2D(); p.moveTo(180, SOLE - 360); p.quadraticCurveTo(200, hy + 40, hx - 40, hy + 30); p.lineTo(hx + 60, hy + 40); p.quadraticCurveTo(280, SOLE - 380, 300, SOLE - 330); p.closePath(); return p; })(), Wc, Ws, -6, 0);
    for (const s of [-1, 1]) { const h = new Path2D(); h.moveTo(hx + s * 30, hy - 70); h.quadraticCurveTo(hx + s * 90, hy - 170, hx + s * 40, hy - 190); h.quadraticCurveTo(hx + s * 60, hy - 140, hx + s * 12, hy - 72); h.closePath(); drawPath(ctx, h, '#b9a98a', '#8f7f62', 0, 0);
      const e = new Path2D(); e.ellipse(hx + s * 100, hy - 30, 48, 20, s * 0.4, 0, 7); drawPath(ctx, e, Wc, Ws, 0, 0); }
    const head = new Path2D(); head.ellipse(hx, hy, 82, 98, 0, 0, 7); drawPath(ctx, head, Wc, Ws, -8, 0);
    drawPath(ctx, pathEll(hx, hy + 62, 52, 40), '#efe5d8', null);
    const eyes = st.blink ? 'closed' : (st.eyes || 'open'); drawEye(ctx, hx - 36, hy - 14, eyes, st.look || [0, 0], 0.8, -1); drawEye(ctx, hx + 36, hy - 14, eyes, st.look || [0, 0], 0.8, 1);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(hx - 14, hy + 54, 6, 8, 0, 0, 7); ctx.ellipse(hx + 14, hy + 54, 6, 8, 0, 0, 7); ctx.fill();
    drawMouth(ctx, hx, hy + 82, st.mouth || 'smile', (st.mouthOpen || 0) + (st.chew ? 0.15 * Math.abs(Math.sin(t * 9)) : 0));
    const beard = new Path2D(); beard.moveTo(hx - 18, hy + 96); beard.quadraticCurveTo(hx, hy + 170, hx + 6, hy + 172); beard.quadraticCurveTo(hx + 14, hy + 130, hx + 18, hy + 96); beard.closePath(); drawPath(ctx, beard, '#e6dccb', null);
    drawPath(ctx, pathEll(hx + 60, hy + 150, 16, 18), '#d8b04a', null); // little bell on the collar
  });
}
