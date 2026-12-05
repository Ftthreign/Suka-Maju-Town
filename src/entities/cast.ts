import type {
  ArmPose,
  DrawCharState,
  ExpressionPreset,
  OutfitConfig,
  PoseConfig,
} from '@/types/character';

export const UNIT = 0.00225;
export const SOLE = 975;
const INK = '#4b2346';
const LW = 7;

export const OUTFITS: Record<string, OutfitConfig> = {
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

function rrect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function cres(ctx: CanvasRenderingContext2D, path: Path2D, color: string, dx: number, dy: number) {
  ctx.save();
  ctx.clip(path);
  const m = new Path2D();
  m.rect(-3000, -3000, 6000, 6000);
  const sh = new Path2D();
  sh.addPath(path, new DOMMatrix().translate(dx, dy));
  m.addPath(sh);
  ctx.fillStyle = color;
  ctx.fill(m, 'evenodd');
  ctx.restore();
}

function pathEll(x: number, y: number, rx: number, ry: number, rot = 0): Path2D {
  const p = new Path2D();
  p.ellipse(x, y, Math.max(rx, 0.1), Math.max(ry, 0.1), rot, 0, Math.PI * 2);
  return p;
}

function drawPath(
  ctx: CanvasRenderingContext2D,
  path: Path2D,
  fill: string,
  shadeCol: string | null | undefined,
  dx = -14,
  dy = 0
) {
  ctx.fillStyle = fill;
  ctx.fill(path);
  if (shadeCol) cres(ctx, path, shadeCol, dx, dy);
  ctx.lineWidth = LW;
  ctx.strokeStyle = INK;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke(path);
}

const rad = (d: number) => (d * Math.PI) / 180;

function armPts(sx: number, sy: number, side: number, a1: number, a2: number, l1 = 112, l2 = 104) {
  const ex = sx + side * Math.sin(rad(a1)) * l1;
  const ey = sy + Math.cos(rad(a1)) * l1;
  const hx = ex + side * Math.sin(rad(a2)) * l2;
  const hy = ey + Math.cos(rad(a2)) * l2;
  return { ex, ey, hx, hy };
}

function drawArm(
  ctx: CanvasRenderingContext2D,
  o: OutfitConfig,
  sx: number,
  sy: number,
  side: number,
  a1: number,
  a2: number,
  sleeve: string | null | undefined
) {
  const { ex, ey, hx, hy } = armPts(sx, sy, side, a1, a2);
  const poly = (pts: Array<[number, number]>, w: number, col: string, cap: CanvasLineCap = 'round') => {
    ctx.lineCap = cap;
    ctx.lineJoin = 'round';
    const go = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    };
    ctx.strokeStyle = INK;
    ctx.lineWidth = w + LW * 2;
    go();
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    go();
  };
  poly([[sx, sy], [ex, ey], [hx, hy]], 38, o.skin);
  if (sleeve && o.coat && o.inner) {
    const k = 0.78;
    const wx = ex + (hx - ex) * k;
    const wy = ey + (hy - ey) * k;
    poly([[sx, sy], [ex, ey], [wx, wy]], 50, sleeve);
    const cx2 = ex + (hx - ex) * 0.86;
    const cy2 = ey + (hy - ey) * 0.86;
    poly([[wx, wy], [cx2, cy2]], 40, o.inner, 'butt');
    sleeve = null;
  }
  if (sleeve) {
    const ux = ex - sx;
    const uy = ey - sy;
    const ul = Math.hypot(ux, uy) || 1;
    const dx = ux / ul;
    const dy = uy / ul;
    const nx = -dy;
    const ny = dx;
    const b0x = sx - dx * 14;
    const b0y = sy - dy * 14;
    const e0x = sx + dx * ul * 0.5;
    const e0y = sy + dy * ul * 0.5;
    const w0 = 30;
    const w1 = 34;
    const sl = new Path2D();
    sl.moveTo(b0x + nx * w0, b0y + ny * w0);
    sl.lineTo(e0x + nx * w1, e0y + ny * w1);
    sl.quadraticCurveTo(e0x + dx * 6, e0y + dy * 6, e0x - nx * w1, e0y - ny * w1);
    sl.lineTo(b0x - nx * w0, b0y - ny * w0);
    sl.quadraticCurveTo(b0x - dx * 22, b0y - dy * 22, b0x + nx * w0, b0y + ny * w0);
    sl.closePath();
    ctx.fillStyle = sleeve;
    ctx.fill(sl);
    ctx.save();
    ctx.clip(sl);
    ctx.fillStyle = o.shirtSh || 'rgba(0,0,0,.12)';
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(b0x - nx * w0, b0y - ny * w0);
    ctx.lineTo(e0x - nx * w1, e0y - ny * w1);
    ctx.lineTo(e0x - nx * w1 * 0.35, e0y - ny * w1 * 0.35);
    ctx.lineTo(b0x - nx * w0 * 0.35, b0y - ny * w0 * 0.35);
    ctx.fill();
    ctx.restore();
    ctx.lineWidth = LW;
    ctx.strokeStyle = INK;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(sl);
    const hx2 = e0x - dx * 10;
    const hy2 = e0y - dy * 10;
    ctx.save();
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = 'rgba(75,35,70,.45)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(hx2 + nx * (w1 - 6), hy2 + ny * (w1 - 6));
    ctx.lineTo(hx2 - nx * (w1 - 6), hy2 - ny * (w1 - 6));
    ctx.stroke();
    ctx.restore();
  }
  {
    const ux = hx - ex;
    const uy = hy - ey;
    const ul = Math.hypot(ux, uy) || 1;
    ctx.strokeStyle = o.skinSh || INK;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - (uy / ul) * 8, ey + (ux / ul) * 8);
    ctx.lineTo(ex + (uy / ul) * 6, ey - (ux / ul) * 6);
    ctx.stroke();
  }
  {
    const an = Math.atan2(hy - ey, hx - ex);
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(an);
    drawPath(ctx, pathEll(4, side * -16, 11, 9, 0.5 * side), o.skin, null);
    drawPath(ctx, pathEll(4, 0, 27, 23), o.skin, null);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const k of [-8, 2, 12]) {
      ctx.beginPath();
      ctx.moveTo(20, k * 0.9);
      ctx.lineTo(30, k);
      ctx.stroke();
    }
    ctx.strokeStyle = o.skinSh || INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-2, 0, 10, -0.9, 0.9);
    ctx.stroke();
    ctx.restore();
  }
  return { hx, hy, ex, ey };
}

function heartPath(cx: number, cy: number, s: number): Path2D {
  const p = new Path2D();
  p.moveTo(cx, cy + 38 * s);
  p.bezierCurveTo(cx - 70 * s, cy - 6 * s, cx - 40 * s, cy - 62 * s, cx, cy - 26 * s);
  p.bezierCurveTo(cx + 40 * s, cy - 62 * s, cx + 70 * s, cy - 6 * s, cx, cy + 38 * s);
  return p;
}

function drawEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  type: string,
  look: [number, number],
  s = 1,
  side = 1
) {
  const [lx, ly] = look;
  ctx.lineWidth = LW;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  if (type === 'closed' || type === 'happy') {
    ctx.beginPath();
    if (type === 'closed') ctx.arc(x, y - 4, 20 * s, rad(20), rad(160));
    else ctx.arc(x, y + 10, 20 * s, rad(200), rad(340));
    ctx.stroke();
    return;
  }
  if (type === 'squint') {
    ctx.beginPath();
    ctx.moveTo(x - 18 * side, y - 12);
    ctx.lineTo(x + 14 * side, y);
    ctx.lineTo(x - 18 * side, y + 12);
    ctx.stroke();
    return;
  }
  if (type === 'dot') {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x + lx * 4, y + ly * 4, 8 * s, 0, 7);
    ctx.fill();
    return;
  }
  if (type === 'star') {
    const p = new Path2D();
    for (let i = 0; i < 10; i++) {
      const r = (i % 2 ? 12 : 30) * s;
      const an = -Math.PI / 2 + (i * Math.PI) / 5;
      p.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r);
    }
    p.closePath();
    ctx.fillStyle = '#ffd23f';
    ctx.fill(p);
    ctx.stroke(p);
    return;
  }
  if (type === 'heart') {
    const p = heartPath(x, y - 2, 0.55 * s);
    ctx.fillStyle = '#ff5a7a';
    ctx.fill(p);
    ctx.stroke(p);
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.beginPath();
    ctx.arc(x - 9 * s, y - 10 * s, 5 * s, 0, 7);
    ctx.fill();
    return;
  }
  if (type === 'cry') {
    ctx.beginPath();
    ctx.moveTo(x - 20 * s, y - 2);
    ctx.quadraticCurveTo(x, y - 14, x + 20 * s, y - 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(140,210,255,.9)';
    ctx.fillRect(x - 9 * s, y + 2, 18 * s, 70 * s);
    return;
  }
  const big = type === 'wide' || type === 'shock' || type === 'sparkle';
  const rx = (big ? 27 : 22) * s;
  const ry = (big ? 33 : 28) * s;
  const p = pathEll(x, y, rx, ry);
  ctx.fillStyle = '#fff';
  ctx.fill(p);
  ctx.stroke(p);
  if (type === 'spiral') {
    ctx.save();
    ctx.clip(p);
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    for (let t = 0; t < 14; t += 0.2) {
      const r = 1.6 * t;
      ctx.lineTo(x + Math.cos(t + look[0]) * r, y + Math.sin(t + look[0]) * r * 1.1);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }
  const pr = type === 'shock' ? 5 : type === 'sparkle' ? 16 : type === 'wide' ? 9 : 12;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + lx * 7, y + ly * 8 + 3, pr * s, 0, Math.PI * 2);
  ctx.fill();
  if (type !== 'shock') {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x + lx * 7 - 4, y + ly * 8 - 2, (type === 'sparkle' ? 6 : 3.5) * s, 0, Math.PI * 2);
    ctx.fill();
  }
  if (type === 'sparkle') {
    ctx.beginPath();
    ctx.arc(x + lx * 7 + 6, y + ly * 8 + 10, 3 * s, 0, 7);
    ctx.fill();
  }
  if (type === 'angry' || type === 'sad' || type === 'smug' || type === 'suspicious') {
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#e9a982';
    const inX = x - side * rx * 1.1;
    const outX = x + side * rx * 1.1;
    const inY =
      type === 'angry'
        ? y - ry * 0.05
        : type === 'suspicious'
          ? y - ry * 0.08
          : type === 'smug'
            ? y - ry * 0.1
            : y - ry * 0.65;
    const outY =
      type === 'angry'
        ? y - ry * 0.7
        : type === 'suspicious'
          ? y - ry * 0.25
          : type === 'smug'
            ? y - ry * 0.1
            : y - ry * 0.05;
    const lid = new Path2D();
    lid.moveTo(inX, inY);
    lid.lineTo(outX, outY);
    lid.lineTo(outX, y - ry * 1.2);
    lid.lineTo(inX, y - ry * 1.2);
    lid.closePath();
    ctx.fill(lid);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x - side * rx, inY + (outY - inY) * 0.05);
    ctx.lineTo(x + side * rx, outY - (outY - inY) * 0.05);
    ctx.stroke();
    if (type === 'suspicious') {
      ctx.save();
      ctx.clip(p);
      ctx.fillStyle = '#e9a982';
      ctx.fillRect(x - rx - 2, y + ry * 0.42, rx * 2 + 4, ry * 0.7);
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(x - rx, y + ry * 0.42);
      ctx.lineTo(x + rx, y + ry * 0.42);
      ctx.stroke();
    }
  }
  if (type === 'disgust') {
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#e9a982';
    const topK = side < 0 ? 0.12 : -0.18;
    const botK = side < 0 ? 0.35 : 0.45;
    ctx.fillRect(x - rx - 2, y - ry - 2, rx * 2 + 4, ry * (1 + topK) + 2);
    ctx.fillRect(x - rx - 2, y + ry * botK, rx * 2 + 4, ry);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x - rx, y + ry * topK);
    ctx.lineTo(x + rx, y + ry * topK);
    ctx.moveTo(x - rx, y + ry * botK);
    ctx.lineTo(x + rx, y + ry * botK);
    ctx.stroke();
  }
  if (type === 'half' || type === 'tired') {
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#e9a982';
    const lid = type === 'tired' ? 0.24 : 0.06;
    ctx.fillRect(x - rx - 2, y - ry - 2, rx * 2 + 4, ry * (1 + lid) + 2);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x - rx, y + ry * lid);
    ctx.lineTo(x + rx, y + ry * lid);
    ctx.stroke();
  }
  if (type === 'teary') {
    ctx.fillStyle = 'rgba(140,210,255,.85)';
    ctx.beginPath();
    ctx.ellipse(x, y + ry - 4, rx * 0.9, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x + 8, y - 8, 6, 0, 7);
    ctx.fill();
  }
}

function drawMouth(ctx: CanvasRenderingContext2D, x: number, y: number, type: string, open = 0) {
  ctx.lineWidth = LW;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const fillM = (p: Path2D) => {
    ctx.fillStyle = '#7a2b3c';
    ctx.fill(p);
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#e8707d';
    ctx.beginPath();
    ctx.ellipse(x, y + 22, 22, 12, 0, 0, 7);
    ctx.fill();
    ctx.restore();
    ctx.stroke(p);
  };
  if (type === 'smile') {
    ctx.beginPath();
    ctx.arc(x, y - 14, 26, rad(30), rad(150));
    ctx.stroke();
  } else if (type === 'flat') {
    ctx.beginPath();
    ctx.moveTo(x - 18, y);
    ctx.lineTo(x + 18, y);
    ctx.stroke();
  } else if (type === 'frown') {
    ctx.beginPath();
    ctx.arc(x, y + 20, 22, rad(215), rad(325));
    ctx.stroke();
  } else if (type === 'wavy') {
    ctx.beginPath();
    for (let i = 0; i <= 8; i++) ctx.lineTo(x - 24 + i * 6, y + (i % 2 ? 5 : -3));
    ctx.stroke();
  } else if (type === 'smirk') {
    ctx.beginPath();
    ctx.moveTo(x - 18, y + 2);
    ctx.quadraticCurveTo(x + 6, y + 10, x + 24, y - 10);
    ctx.stroke();
  } else if (type === 'o') {
    fillM(pathEll(x, y + 4, 11 + open * 6, 14 + open * 10));
  } else if (type === 'grin') {
    const p = new Path2D();
    p.moveTo(x - 34, y - 6);
    p.quadraticCurveTo(x, y - 2, x + 34, y - 6);
    p.quadraticCurveTo(x + 30, y + 34 + open * 8, x, y + 38 + open * 8);
    p.quadraticCurveTo(x - 30, y + 34 + open * 8, x - 34, y - 6);
    fillM(p);
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 36, y - 10, 72, 13);
    ctx.restore();
    ctx.stroke(p);
  } else if (type === 'yawn') {
    fillM(pathEll(x, y + 14, 20, 26 + open * 6));
  } else if (type === 'talk') {
    fillM(pathEll(x, y + 4, 18, 6 + open * 12));
  } else if (type === 'sad') {
    ctx.beginPath();
    ctx.moveTo(x - 22, y + 10);
    ctx.quadraticCurveTo(x, y - 6, x + 22, y + 10);
    ctx.stroke();
  } else if (type === 'scream') {
    const p = pathEll(x, y + 20, 30 + open * 6, 40 + open * 12);
    ctx.fillStyle = '#7a2b3c';
    ctx.fill(p);
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#e8707d';
    ctx.beginPath();
    ctx.ellipse(x, y + 58 + open * 10, 24, 14, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 40, y - 26, 80, 18);
    ctx.restore();
    ctx.stroke(p);
  } else if (type === 'laugh') {
    const p = new Path2D();
    p.moveTo(x - 38, y - 8);
    p.lineTo(x + 38, y - 8);
    p.quadraticCurveTo(x + 34, y + 44 + open * 10, x, y + 46 + open * 10);
    p.quadraticCurveTo(x - 34, y + 44 + open * 10, x - 38, y - 8);
    fillM(p);
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 40, y - 12, 80, 14);
    ctx.restore();
    ctx.stroke(p);
  } else if (type === 'teeth') {
    const p = new Path2D();
    p.roundRect(x - 32, y - 14, 64, 28, 10);
    ctx.fillStyle = '#fff';
    ctx.fill(p);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 30, y);
    ctx.lineTo(x + 30, y);
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(x + i * 12, y - 13);
      ctx.lineTo(x + i * 12, y + 13);
    }
    ctx.stroke();
    ctx.lineWidth = LW;
    ctx.stroke(p);
  } else if (type === 'tongue') {
    ctx.beginPath();
    ctx.arc(x, y - 14, 26, rad(30), rad(150));
    ctx.stroke();
    const t = pathEll(x + 8, y + 16, 12, 15);
    ctx.fillStyle = '#ff7f8f';
    ctx.fill(t);
    ctx.stroke(t);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 8);
    ctx.lineTo(x + 8, y + 22);
    ctx.stroke();
  } else if (type === 'pout') {
    const p = pathEll(x + 4, y + 2, 10, 8);
    ctx.fillStyle = '#d9667a';
    ctx.fill(p);
    ctx.stroke(p);
  } else if (type === 'kiss') {
    const p = new Path2D();
    p.moveTo(x - 10, y - 4);
    p.quadraticCurveTo(x, y - 12, x + 10, y - 4);
    p.quadraticCurveTo(x + 14, y + 2, x + 8, y + 8);
    p.quadraticCurveTo(x, y + 14, x - 8, y + 8);
    p.quadraticCurveTo(x - 14, y + 2, x - 10, y - 4);
    ctx.fillStyle = '#e26a7e';
    ctx.fill(p);
    ctx.stroke(p);
  } else if (type === 'puff') {
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 2);
    ctx.quadraticCurveTo(x, y - 2, x + 12, y + 2);
    ctx.stroke();
  } else if (type === 'disgust') {
    const p = new Path2D();
    p.moveTo(x - 26, y + 10);
    p.quadraticCurveTo(x - 8, y - 12, x + 12, y - 6);
    p.quadraticCurveTo(x + 24, y, x + 26, y + 12);
    p.quadraticCurveTo(x + 4, y + 2, x - 26, y + 10);
    ctx.fillStyle = '#fff';
    ctx.fill(p);
    ctx.stroke(p);
  } else if (type === 'fear') {
    const p = new Path2D();
    p.moveTo(x - 28, y + 18);
    p.quadraticCurveTo(x - 24, y - 16, x, y - 16);
    p.quadraticCurveTo(x + 24, y - 16, x + 28, y + 18);
    p.quadraticCurveTo(x, y + 26, x - 28, y + 18);
    fillM(p);
    ctx.save();
    ctx.clip(p);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x - 30, y - 18, 60, 11);
    ctx.fillRect(x - 24, y + 12, 48, 10);
    ctx.restore();
    ctx.stroke(p);
  } else if (type === 'shocked') {
    const p = new Path2D();
    p.moveTo(x - 28, y + 4);
    p.quadraticCurveTo(x - 8, y - 8, x + 28, y - 10);
    p.quadraticCurveTo(x + 30, y + 10, x + 12, y + 14);
    p.quadraticCurveTo(x - 16, y + 18, x - 28, y + 4);
    ctx.fillStyle = '#fff';
    ctx.fill(p);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 24, y + 4);
    ctx.lineTo(x + 26, y + 1);
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(x + i * 10, y - 7);
      ctx.lineTo(x + i * 10, y + 13);
    }
    ctx.stroke();
    ctx.lineWidth = LW;
    ctx.stroke(p);
  } else if (type === 'smile2') {
    const p = new Path2D();
    p.moveTo(x - 34, y - 6);
    p.quadraticCurveTo(x, y - 2, x + 34, y - 6);
    p.quadraticCurveTo(x + 32, y + 22, x, y + 24);
    p.quadraticCurveTo(x - 32, y + 22, x - 34, y - 6);
    ctx.fillStyle = '#fff';
    ctx.fill(p);
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(x + i * 11, y - 4);
      ctx.lineTo(x + i * 11, y + 21);
    }
    ctx.stroke();
    ctx.lineWidth = LW;
    ctx.stroke(p);
  } else if (type === 'surprisedSmall') {
    fillM(pathEll(x, y + 4, 8, 11));
  } else if (type === 'cat') {
    ctx.beginPath();
    ctx.arc(x - 11, y - 2, 11, rad(10), rad(170));
    ctx.moveTo(x + 22, y - 2);
    ctx.arc(x + 11, y - 2, 11, rad(10), rad(170));
    ctx.stroke();
  }
}

function drawBrows(ctx: CanvasRenderingContext2D, hx: number, hy: number, type: string) {
  ctx.lineWidth = LW + 1;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  const b = (x: number, y: number, a: number, side: number) => {
    ctx.beginPath();
    ctx.moveTo(x - 16, y - side * a);
    ctx.lineTo(x + 16, y + side * a);
    ctx.stroke();
  };
  const y = hy - 62;
  const offMap: Record<string, [number, number]> = {
    neutral: [0, 0],
    raised: [0, -14],
    angry: [10, 5],
    worried: [-10, -4],
    skeptic: [0, 0],
    sad: [-14, -6],
    furious: [16, 9],
    shock: [0, -24],
    disgust: [0, 0],
  };
  const off = offMap[type] || [0, 0];
  if (type === 'skeptic') {
    b(hx - 44, y + 6, 4, 1);
    b(hx + 44, y - 16, -6, 1);
    return;
  }
  if (type === 'disgust') {
    b(hx - 44, y + 10, 10, 1);
    b(hx + 44, y - 10, -4, 1);
    return;
  }
  b(hx - 44, y + off[1], off[0], 1);
  b(hx + 44, y + off[1], off[0], -1);
}

export const EXPRESSIONS: Record<string, ExpressionPreset & Record<string, unknown>> = {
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

export function drawChar(
  ctx: CanvasRenderingContext2D,
  who: string,
  st: DrawCharState = {}
): { L: { hx: number; hy: number; ex: number; ey: number }; R: { hx: number; hy: number; ex: number; ey: number } } | void {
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
  const o = OUTFITS[who] || OUTFITS.dimas;
  const sit = !!st.sit;
  const dy = sit ? 70 : 0;
  const squash = Number(st.squash || 0);
  const lean = Number(st.lean || 0);
  const headTilt = Number(st.headTilt || 0);
  ctx.save();
  ctx.translate(300, SOLE);
  ctx.scale(1 + squash * 0.5, 1 - squash);
  ctx.rotate(rad(lean));
  ctx.translate(-300, -SOLE);

  const hipY = 700 + dy;
  if (!sit) {
    for (const s of [-1, 1]) {
      const p = new Path2D();
      p.roundRect(300 + s * 42 - 30, hipY - 10, 60, SOLE - 30 - hipY + 10, 22);
      drawPath(ctx, p, o.skin, o.skinSh, s * 10, 0);
      ctx.strokeStyle = o.skinSh || INK;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(300 + s * 42, hipY + 175, 12, 0.3, Math.PI - 0.3);
      ctx.stroke();
      if (o.socks) {
        const sk = new Path2D();
        sk.roundRect(300 + s * 42 - 30, SOLE - 74, 60, 50, 10);
        drawPath(ctx, sk, o.socks, null);
        ctx.strokeStyle = 'rgba(75,35,70,.35)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(300 + s * 42 - 26, SOLE - 62);
        ctx.lineTo(300 + s * 42 + 26, SOLE - 62);
        ctx.stroke();
      }
      if (o.shoe && !(st.sandalL || st.sandalR)) {
        const sx = 300 + s * 46;
        const sy = SOLE - 16;
        drawPath(ctx, pathEll(sx, sy, 46, 20), o.shoe, null);
        ctx.fillStyle = '#f3f1ea';
        ctx.beginPath();
        ctx.ellipse(sx, sy + 12, 44, 7, 0, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(sx - 44, sy + 10);
        ctx.lineTo(sx + 44, sy + 10);
        ctx.stroke();
        ctx.strokeStyle = '#f3f1ea';
        ctx.lineWidth = 3.5;
        for (const k of [-10, 0, 10]) {
          ctx.beginPath();
          ctx.moveTo(sx + k - 6, sy - 12);
          ctx.lineTo(sx + k + 6, sy - 6);
          ctx.stroke();
        }
      } else {
        const fx = 300 + s * 46;
        const fy = SOLE - 16;
        const sc =
          (s < 0 ? (st.sandalL as string | undefined) : (st.sandalR as string | undefined)) ||
          (o.sandal ? (st.sandalOdd && s > 0 ? '#3aa0d8' : o.sandal) : null);
        if (sc) {
          drawPath(ctx, pathEll(fx + s * 4, fy + 8, 50, 14), sc, null);
          ctx.fillStyle = 'rgba(255,255,255,.35)';
          ctx.fillRect(fx - 40, fy + 10, 80, 4);
        }
        drawPath(ctx, pathEll(fx, fy, 40, 18), o.skin, o.skinSh);
        if (sc) {
          ctx.strokeStyle = INK;
          ctx.lineWidth = 9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(fx - 30, fy + 4);
          ctx.lineTo(fx + s * 12, fy - 10);
          ctx.lineTo(fx + 30, fy + 4);
          ctx.stroke();
          ctx.strokeStyle = sc;
          ctx.lineWidth = 5;
          ctx.stroke();
        }
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        for (const k of [-1, 0, 1, 2]) {
          const tx = fx + s * (14 + k * 7);
          ctx.beginPath();
          ctx.moveTo(tx, fy - 6);
          ctx.lineTo(tx, fy + 4);
          ctx.stroke();
        }
      }
    }
    if (o.daster) {
      const p = new Path2D();
      p.moveTo(214, hipY - 40);
      p.lineTo(386, hipY - 40);
      p.quadraticCurveTo(410, hipY + 120, 420, SOLE - 70);
      p.quadraticCurveTo(300, SOLE - 50, 180, SOLE - 70);
      p.quadraticCurveTo(190, hipY + 120, 214, hipY - 40);
      p.closePath();
      drawPath(ctx, p, o.shirt, o.shirtSh, -16, 0);
      ctx.save();
      ctx.clip(p);
      for (let y = hipY; y < SOLE; y += 56) {
        for (let x = 190; x < 420; x += 56) {
          const ox = ((y - hipY) / 56) % 2 ? 28 : 0;
          for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.fillStyle = o.daster;
            ctx.beginPath();
            ctx.arc(x + ox + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 0, 7);
            ctx.fill();
          }
          ctx.fillStyle = '#ffd23f';
          ctx.beginPath();
          ctx.arc(x + ox, y, 4, 0, 7);
          ctx.fill();
        }
      }
      ctx.strokeStyle = 'rgba(75,35,70,.35)';
      ctx.lineWidth = 4;
      for (const x of [250, 300, 350]) {
        ctx.beginPath();
        ctx.moveTo(x, hipY + 60);
        ctx.quadraticCurveTo(x + 8, hipY + 160, x - 4, SOLE - 80);
        ctx.stroke();
      }
      ctx.restore();
      ctx.lineWidth = LW;
      ctx.strokeStyle = INK;
      ctx.stroke(p);
    } else if (o.sarong) {
      const p = new Path2D();
      p.moveTo(218, hipY - 30);
      p.lineTo(382, hipY - 30);
      p.lineTo(404, SOLE - 78);
      p.quadraticCurveTo(300, SOLE - 62, 196, SOLE - 78);
      p.closePath();
      drawPath(ctx, p, o.sarong, o.pantsSh, -16, 0);
      ctx.save();
      ctx.clip(p);
      ctx.fillStyle = o.sarongB || o.pantsSh;
      for (const y of [hipY + 40, hipY + 110, hipY + 180]) ctx.fillRect(180, y, 240, 14);
      ctx.fillStyle = o.pantsSh;
      for (let x = 200; x < 400; x += 46) {
        ctx.beginPath();
        ctx.moveTo(x, hipY + 64);
        ctx.lineTo(x + 16, hipY + 80);
        ctx.lineTo(x, hipY + 96);
        ctx.lineTo(x - 16, hipY + 80);
        ctx.fill();
      }
      ctx.restore();
      ctx.lineWidth = LW;
      ctx.strokeStyle = INK;
      ctx.stroke(p);
      ctx.beginPath();
      ctx.moveTo(300, hipY - 26);
      ctx.lineTo(314, SOLE - 70);
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.lineWidth = LW;
    } else {
      const longPants =
        who === 'dosen' ||
        who === 'petani' ||
        who === 'ilmuwan' ||
        who === 'apoteker' ||
        who === 'sultan' ||
        who === 'satpam' ||
        who === 'pendatang';
      const ph = longPants ? (who === 'petani' ? 200 : 245) : 120;
      const p = new Path2D();
      p.moveTo(222, hipY - 30);
      p.lineTo(378, hipY - 30);
      p.lineTo(388, hipY + ph);
      p.lineTo(306, hipY + ph);
      p.lineTo(300, hipY + 40);
      p.lineTo(294, hipY + ph);
      p.lineTo(212, hipY + ph);
      p.closePath();
      drawPath(ctx, p, o.pants, o.pantsSh, -16, 0);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(224, hipY - 12);
      ctx.lineTo(376, hipY - 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(300, hipY - 12);
      ctx.quadraticCurveTo(304, hipY + 14, 300, hipY + 32);
      ctx.stroke();
      for (const s2 of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(300 + s2 * 58, hipY - 10);
        ctx.quadraticCurveTo(300 + s2 * 66, hipY + 16, 300 + s2 * 76, hipY + 30);
        ctx.stroke();
      }
      if (o.cargo) {
        for (const s2 of [-1, 1]) {
          const cp = new Path2D();
          cp.roundRect(300 + s2 * 62 - 24, hipY + 46, 48, 50, 6);
          drawPath(ctx, cp, o.pantsSh, null);
          ctx.strokeStyle = INK;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(300 + s2 * 62 - 24, hipY + 60);
          ctx.lineTo(300 + s2 * 62 + 24, hipY + 60);
          ctx.stroke();
        }
      }
      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = 'rgba(30,20,40,.4)';
      ctx.lineWidth = 3;
      for (const s2 of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(300 + s2 * 12, hipY + ph - 12);
        ctx.lineTo(300 + s2 * 84, hipY + ph - 12);
        ctx.stroke();
      }
      ctx.restore();
    }
  } else {
    for (const s of [-1, 1]) {
      const sh = new Path2D();
      sh.roundRect(300 + s * 52 - 29, hipY + 30, 58, SOLE - 30 - hipY - 30, 22);
      drawPath(ctx, sh, o.skin, o.skinSh, s * 10, 0);
      if (o.shoe) drawPath(ctx, pathEll(300 + s * 56, SOLE - 16, 46, 20), o.shoe, null);
      const th = pathEll(300 + s * 52, hipY + 22, 56, 40);
      drawPath(ctx, th, o.pants, o.pantsSh, -12, 0);
    }
  }

  ctx.save();
  ctx.translate(300, hipY);
  ctx.rotate(rad(Number(st.torsoLean || 0)));
  ctx.translate(-300, -hipY);
  const top = 455 + dy;
  const torso = new Path2D();
  if (o.coat) {
    torso.moveTo(215, top + 20);
    torso.quadraticCurveTo(300, top - 14, 385, top + 20);
    torso.lineTo(400, hipY + 60);
    torso.lineTo(200, hipY + 60);
    torso.closePath();
  } else {
    torso.moveTo(212, top + 22);
    torso.quadraticCurveTo(300, top - 12, 388, top + 22);
    torso.lineTo(396, hipY - 6);
    torso.quadraticCurveTo(300, hipY + 10, 204, hipY - 6);
    torso.closePath();
  }
  drawPath(ctx, torso, o.shirt, o.shirtSh, -18, 0);
  if (!o.coat) {
    ctx.save();
    ctx.clip(torso);
    ctx.strokeStyle = 'rgba(75,35,70,.38)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(236, hipY - 40);
    ctx.quadraticCurveTo(258, hipY - 30, 272, hipY - 48);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(340, hipY - 30);
    ctx.quadraticCurveTo(356, hipY - 22, 368, hipY - 40);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(232, top + 70);
    ctx.quadraticCurveTo(244, top + 90, 240, top + 112);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(368, top + 70);
    ctx.quadraticCurveTo(356, top + 90, 360, top + 112);
    ctx.stroke();
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = 'rgba(75,35,70,.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(206, hipY - 18);
    ctx.quadraticCurveTo(300, hipY - 2, 394, hipY - 18);
    ctx.stroke();
    ctx.restore();
    if (o.collar) {
      for (const s2 of [-1, 1]) {
        const c = new Path2D();
        c.moveTo(300, top + 28);
        c.lineTo(300 + s2 * 42, top - 2);
        c.lineTo(300 + s2 * 52, top + 34);
        c.closePath();
        drawPath(ctx, c, o.collar, '#dcdcd4', 0, 0);
      }
    }
    if (o.badge) drawPath(ctx, pathEll(250, top + 92, 15, 18), o.badge, null);
    if (!o.collar) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(268, top + 2);
      ctx.quadraticCurveTo(300, top + 34, 332, top + 2);
      ctx.stroke();
      ctx.strokeStyle = o.shirtSh;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(272, top + 8);
      ctx.quadraticCurveTo(300, top + 36, 328, top + 8);
      ctx.stroke();
    }
  }
  if (o.daster) {
    ctx.save();
    ctx.clip(torso);
    for (let y = top + 30; y < hipY + 20; y += 56) {
      for (let x = 210; x < 400; x += 56) {
        const ox = (((y - top) / 56) | 0) % 2 ? 28 : 0;
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.fillStyle = o.daster;
          ctx.beginPath();
          ctx.arc(x + ox + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 0, 7);
          ctx.fill();
        }
        ctx.fillStyle = '#ffd23f';
        ctx.beginPath();
        ctx.arc(x + ox, y, 4, 0, 7);
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.lineWidth = LW;
    ctx.strokeStyle = INK;
    ctx.stroke(torso);
  }
  if (o.logo === 'bolt') {
    const b = new Path2D();
    b.moveTo(312, top + 70);
    b.lineTo(276, top + 136);
    b.lineTo(300, top + 136);
    b.lineTo(286, top + 190);
    b.lineTo(330, top + 118);
    b.lineTo(304, top + 118);
    b.closePath();
    drawPath(ctx, b, '#fbf8ef', null);
  }
  if (o.epaulet) {
    for (const s2 of [-1, 1]) {
      const e = new Path2D();
      e.roundRect(300 + s2 * 70 - 26, top + 2, 52, 18, 6);
      drawPath(ctx, e, o.epaulet, null);
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(300, top + 30);
    ctx.lineTo(300, hipY - 8);
    ctx.stroke();
    for (let i = 0; i < 4; i++) drawPath(ctx, pathEll(310, top + 70 + i * 44, 5, 5), '#e8e4d8', null);
    rrect(ctx, 326, top + 64, 48, 40, 6);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  if (o.batik) {
    ctx.save();
    ctx.clip(torso);
    ctx.strokeStyle = '#e8c07a';
    ctx.lineWidth = 4;
    for (let y = top; y < hipY + 40; y += 44) {
      for (let x = 200; x < 410; x += 44) {
        const ox = ((y - top) / 44) % 2 ? 22 : 0;
        ctx.beginPath();
        ctx.ellipse(x + ox, y, 12, 7, 0.8, 0, 7);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(x + ox, y, 12, 7, -0.8, 0, 7);
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.lineWidth = LW;
    ctx.strokeStyle = INK;
    ctx.stroke(torso);
  }
  if (o.coat) {
    ctx.fillStyle = o.inner || '#9fc3d8';
    ctx.beginPath();
    ctx.moveTo(270, top + 2);
    ctx.lineTo(300, top + 70);
    ctx.lineTo(330, top + 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(268, top + 4);
    ctx.lineTo(300, top + 90);
    ctx.lineTo(332, top + 4);
    ctx.moveTo(300, top + 90);
    ctx.lineTo(300, hipY + 55);
    ctx.stroke();
    if (!o.bowtie) {
      ctx.fillStyle = '#5aa0c8';
      ctx.fillRect(342, top + 70, 26, 7);
    }
    if (o.apron) {
      const ap = new Path2D();
      ap.moveTo(244, top + 96);
      ap.lineTo(356, top + 96);
      ap.lineTo(372, hipY + 150);
      ap.quadraticCurveTo(300, hipY + 162, 228, hipY + 150);
      ap.closePath();
      drawPath(ctx, ap, o.apron, '#dcd8cc', -10, 0);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(244, top + 96);
      ctx.lineTo(270, top + 6);
      ctx.moveTo(356, top + 96);
      ctx.lineTo(330, top + 6);
      ctx.stroke();
      rrect(ctx, 270, hipY + 40, 60, 46, 6);
      ctx.fillStyle = '#ebe7dc';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    if (o.bowtie) {
      const b = new Path2D();
      b.moveTo(300, top + 22);
      b.lineTo(272, top + 8);
      b.lineTo(272, top + 38);
      b.closePath();
      b.moveTo(300, top + 22);
      b.lineTo(328, top + 8);
      b.lineTo(328, top + 38);
      b.closePath();
      drawPath(ctx, b, o.bowtie, null);
      drawPath(ctx, pathEll(300, top + 22, 8, 8), o.bowtie, null);
    }
    if (o.steto) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(262, top + 8);
      ctx.quadraticCurveTo(250, top + 120, 300, top + 150);
      ctx.quadraticCurveTo(350, top + 120, 338, top + 8);
      ctx.stroke();
      ctx.strokeStyle = '#5b5f6b';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(300, top + 150);
      ctx.lineTo(300, top + 200);
      ctx.stroke();
      drawPath(ctx, pathEll(300, top + 214, 18, 18), '#c0c4cc', null);
    }
    if (o.watch) {
      ctx.strokeStyle = '#f2c14e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(306, top + 150);
      ctx.quadraticCurveTo(334, top + 176, 360, top + 150);
      ctx.stroke();
      drawPath(ctx, pathEll(362, top + 152, 9, 9), '#f2c14e', null);
      for (let i = 0; i < 3; i++) drawPath(ctx, pathEll(300, top + 110 + i * 46, 6, 6), '#f2c14e', null);
    }
  }
  if (o.tank) {
    ctx.fillStyle = o.skin;
    ctx.beginPath();
    ctx.moveTo(214, top + 22);
    ctx.quadraticCurveTo(240, top - 4, 262, top + 4);
    ctx.lineTo(258, top + 46);
    ctx.quadraticCurveTo(232, top + 40, 214, top + 22);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(386, top + 22);
    ctx.quadraticCurveTo(360, top - 4, 338, top + 4);
    ctx.lineTo(342, top + 46);
    ctx.quadraticCurveTo(368, top + 40, 386, top + 22);
    ctx.fill();
  }
  if (who === 'dimas') {
    rrect(ctx, 318, top + 60, 44, 40, 6);
    ctx.fillStyle = o.shirtSh;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
  if (o.towel) {
    const t = new Path2D();
    t.moveTo(230, top + 6);
    t.quadraticCurveTo(300, top + 40, 372, top + 6);
    t.lineTo(380, top + 30);
    t.lineTo(360, top + 150);
    t.lineTo(334, top + 150);
    t.lineTo(344, top + 44);
    t.quadraticCurveTo(300, top + 64, 240, top + 34);
    t.closePath();
    drawPath(ctx, t, '#f6f0e2', '#dcd2bd', -8, 0);
  }
  if (st.garland) {
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * (0.05 + (i / 12) * 0.9);
      const x = 300 - Math.cos(a) * 92;
      const y = top + 6 + Math.sin(a) * 88;
      drawPath(ctx, pathEll(x, y, 17, 17), ['#ff6f91', '#ffd23f', '#ff9f43'][i % 3], null);
      ctx.fillStyle = '#fff6c8';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 7);
      ctx.fill();
    }
  }

  const shY = top + 30;
  const [a1L, a2L] = st.armL || [10, 6];
  const [a1R, a2R] = st.armR || [10, 6];
  const sleeve = o.tank ? null : o.shirt;
  const L = drawArm(ctx, o, 222, shY, -1, a1L, a2L, sleeve);
  const R = drawArm(ctx, o, 378, shY, 1, a1R, a2R, sleeve);

  const hx = 300 + Number(st.headX || 0);
  const hy = 320 + dy + Number(st.headY || 0);
  ctx.save();
  ctx.translate(hx, hy + 120);
  ctx.rotate(rad(headTilt));
  ctx.translate(-hx, -(hy + 120));
  drawPath(
    ctx,
    (() => {
      const p = new Path2D();
      p.roundRect(272, hy + 100, 56, 50, 12);
      return p;
    })(),
    o.skin,
    o.skinSh,
    -8,
    0
  );
  ctx.fillStyle = 'rgba(120,60,50,.28)';
  ctx.beginPath();
  ctx.ellipse(300, hy + 112, 30, 10, 0, 0, Math.PI);
  ctx.fill();
  drawHead(ctx, o, who, hx, hy, st);
  ctx.restore();

  if (st.prop) drawProp(ctx, String(st.prop), st.propHand === 'L' ? L : R, st);
  ctx.restore();
  ctx.restore();
  return { L, R };
}

function drawHead(
  ctx: CanvasRenderingContext2D,
  o: OutfitConfig,
  who: string,
  hx: number,
  hy: number,
  st: DrawCharState
) {
  const W = 128;
  const H = 140;
  if (o.hairStyle === 'hijab') {
    const hj = new Path2D();
    hj.ellipse(hx, hy + 6, W + 22, H + 16, 0, 0, Math.PI * 2);
    hj.moveTo(hx - W - 10, hy + 60);
    hj.quadraticCurveTo(hx, hy + 250, hx + W + 10, hy + 60);
    drawPath(ctx, hj, o.hijab || '#9b6bd1', o.hijabSh, -16, 0);
  }
  if (o.hairStyle === 'long') {
    const lh = new Path2D();
    lh.moveTo(hx - W * 1.1, hy - 40);
    lh.bezierCurveTo(hx - W * 1.25, hy - H * 1.35, hx + W * 1.25, hy - H * 1.35, hx + W * 1.1, hy - 40);
    lh.quadraticCurveTo(hx + W * 1.3, hy + 120, hx + W * 1.05, hy + 200);
    lh.lineTo(hx - W * 1.05, hy + 200);
    lh.quadraticCurveTo(hx - W * 1.3, hy + 120, hx - W * 1.1, hy - 40);
    drawPath(ctx, lh, o.hair, '#3a2a34', 12, 0);
  }
  const head = new Path2D();
  head.moveTo(hx, hy - H);
  head.bezierCurveTo(hx + W * 0.95, hy - H, hx + W * 1.08, hy - 10, hx + W * 0.98, hy + 50);
  head.bezierCurveTo(hx + W * 0.85, hy + H * 1.02, hx - W * 0.85, hy + H * 1.02, hx - W * 0.98, hy + 50);
  head.bezierCurveTo(hx - W * 1.08, hy - 10, hx - W * 0.95, hy - H, hx, hy - H);
  if (o.hairStyle === 'hijab') {
    drawPath(ctx, pathEll(hx, hy + 22, W * 0.8, H * 0.86), o.skin, o.skinSh, -12, 0);
  } else {
    for (const s of [-1, 1]) {
      drawPath(ctx, pathEll(hx + s * (W + 4), hy + 22, 22, 30), o.skin, o.skinSh, -6, 0);
      ctx.strokeStyle = o.skinSh || INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(hx + s * (W + 6), hy + 22, 11, s > 0 ? -1.2 : Math.PI - 1.9, s > 0 ? 1.9 : Math.PI + 1.2);
      ctx.stroke();
    }
    drawPath(ctx, head, o.skin, o.skinSh, -16, 0);
  }
  ctx.lineWidth = LW;
  ctx.strokeStyle = INK;
  ctx.lineJoin = 'round';
  if (o.hairStyle === 'spiky') {
    const h = new Path2D();
    h.moveTo(hx - W * 1.02, hy - 4);
    const tips = [
      [-1.0, -96],
      [-0.72, -160],
      [-0.36, -184],
      [0.02, -192],
      [0.4, -182],
      [0.74, -156],
      [1.0, -94],
    ];
    h.quadraticCurveTo(hx - W * 1.12, hy - 60, hx + tips[0][0] * W, hy + tips[0][1]);
    for (let i = 1; i < tips.length; i++) {
      const [ax, ay] = tips[i - 1];
      const [bx, by] = tips[i];
      h.quadraticCurveTo(hx + ((ax + bx) / 2) * W, hy + (ay + by) / 2 + 30, hx + bx * W, hy + by);
    }
    h.quadraticCurveTo(hx + W * 1.12, hy - 60, hx + W * 1.02, hy - 4);
    h.quadraticCurveTo(hx + W * 0.92, hy - 70, hx + W * 0.55, hy - 92);
    h.quadraticCurveTo(hx + W * 0.1, hy - 78, hx - W * 0.25, hy - 96);
    h.quadraticCurveTo(hx - W * 0.75, hy - 88, hx - W * 1.02, hy - 4);
    h.closePath();
    drawPath(ctx, h, o.hair, '#46304a', 10, 8);
    ctx.strokeStyle = 'rgba(255,255,255,.3)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx - W * 0.2, hy - 60, W * 0.75, -2.35, -1.75);
    ctx.stroke();
    ctx.lineWidth = LW;
    ctx.strokeStyle = INK;
  } else if (o.hairStyle === 'messy') {
    const h = new Path2D();
    h.moveTo(hx - W * 1.0, hy - 6);
    const spikes = [
      [-1.05, -60],
      [-1.0, -112],
      [-0.78, -150],
      [-0.55, -132],
      [-0.36, -178],
      [-0.1, -146],
      [0.12, -186],
      [0.34, -148],
      [0.58, -170],
      [0.78, -128],
      [1.02, -122],
      [1.05, -40],
    ];
    for (let i = 0; i < spikes.length; i++) {
      const [sx, sy] = spikes[i];
      h.lineTo(hx + sx * W, hy + sy);
      if (i < spikes.length - 1) {
        const [nx, ny] = spikes[i + 1];
        h.lineTo(hx + ((sx + nx) / 2) * W, hy + (sy + ny) / 2 + 26);
      }
    }
    h.quadraticCurveTo(hx + W * 0.6, hy - 92, hx + W * 0.1, hy - 86);
    h.quadraticCurveTo(hx - W * 0.5, hy - 96, hx - W * 1.0, hy - 6);
    drawPath(ctx, h, o.hair, '#46304a', 10, 10);
    ctx.strokeStyle = 'rgba(255,255,255,.28)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (const [x1, y1, x2, y2] of [
      [-0.5, -120, -0.3, -132],
      [-0.15, -128, 0.05, -136],
      [0.25, -126, 0.42, -132],
    ]) {
      ctx.beginPath();
      ctx.moveTo(hx + x1 * W, hy + y1);
      ctx.lineTo(hx + x2 * W, hy + y2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(hx + 20, hy - 180);
    ctx.quadraticCurveTo(hx + 60, hy - 230, hx + 30, hy - 240);
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.strokeStyle = o.hair;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.lineWidth = LW;
    ctx.strokeStyle = INK;
  } else if (o.hairStyle === 'short') {
    const h = new Path2D();
    h.moveTo(hx - W, hy - 10);
    h.bezierCurveTo(hx - W * 1.05, hy - H * 1.2, hx + W * 1.05, hy - H * 1.2, hx + W, hy - 10);
    h.quadraticCurveTo(hx + W * 0.7, hy - 84, hx, hy - 90);
    h.quadraticCurveTo(hx - W * 0.7, hy - 84, hx - W, hy - 10);
    drawPath(ctx, h, o.hair, null);
  } else if (o.hairStyle === 'long') {
    const h = new Path2D();
    h.moveTo(hx - W, hy - 10);
    h.bezierCurveTo(hx - W * 1.05, hy - H * 1.22, hx + W * 1.05, hy - H * 1.22, hx + W, hy - 10);
    h.quadraticCurveTo(hx + W * 0.5, hy - 100, hx - W * 0.2, hy - 80);
    h.quadraticCurveTo(hx - W * 0.7, hy - 74, hx - W, hy - 10);
    drawPath(ctx, h, o.hair, null);
  } else if (o.hairStyle === 'bun') {
    const h = new Path2D();
    h.moveTo(hx - W, hy - 10);
    h.bezierCurveTo(hx - W * 1.05, hy - H * 1.2, hx + W * 1.05, hy - H * 1.2, hx + W, hy - 10);
    h.quadraticCurveTo(hx + W * 0.75, hy - 96, hx, hy - 104);
    h.quadraticCurveTo(hx - W * 0.75, hy - 96, hx - W, hy - 10);
    drawPath(ctx, h, o.hair, null);
    if (o.rollers) {
      for (const [dx, dy, r] of [
        [-70, -128, 0.5],
        [0, -150, 0],
        [70, -128, -0.5],
      ]) {
        ctx.save();
        ctx.translate(hx + dx, hy + dy);
        ctx.rotate(r);
        const rl = new Path2D();
        rl.roundRect(-34, -20, 68, 40, 18);
        drawPath(ctx, rl, o.rollers, '#e57fa8', 0, 0);
        ctx.strokeStyle = 'rgba(75,35,70,.5)';
        ctx.lineWidth = 3;
        for (const k of [-14, 0, 14]) {
          ctx.beginPath();
          ctx.moveTo(k, -18);
          ctx.lineTo(k, 18);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  } else if (o.hairStyle === 'bald') {
    for (const s of [-1, 1]) {
      const h = new Path2D();
      h.moveTo(hx + s * W * 0.98, hy + 30);
      h.quadraticCurveTo(hx + s * W * 1.12, hy - 50, hx + s * W * 0.72, hy - 96);
      h.quadraticCurveTo(hx + s * W * 0.82, hy - 30, hx + s * W * 0.98, hy + 30);
      drawPath(ctx, h, o.hair, null);
    }
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath();
    ctx.ellipse(hx - 40, hy - 108, 26, 10, -0.3, 0, 7);
    ctx.fill();
  }
  if (o.cap) {
    const c = new Path2D();
    c.moveTo(hx - W * 1.04, hy - 66);
    c.bezierCurveTo(hx - W, hy - H * 1.4, hx + W, hy - H * 1.4, hx + W * 1.04, hy - 66);
    c.quadraticCurveTo(hx, hy - 84, hx - W * 1.04, hy - 66);
    c.closePath();
    drawPath(ctx, c, o.cap, '#a8332b', 12, 8);
    drawPath(ctx, pathEll(hx + W * 0.2, hy - 160, 20, 10), '#f3f1ea', null);
    ctx.strokeStyle = 'rgba(75,35,70,.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(hx - W * 0.5, hy - 150);
    ctx.quadraticCurveTo(hx, hy - 186, hx + W * 0.5, hy - 150);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = LW;
  }
  if (o.peakCap) {
    const c = new Path2D();
    c.moveTo(hx - W * 1.0, hy - 70);
    c.bezierCurveTo(hx - W * 1.1, hy - H * 1.55, hx + W * 1.1, hy - H * 1.55, hx + W * 1.0, hy - 70);
    c.closePath();
    drawPath(ctx, c, o.peakCap, '#141b2e', 12, 6);
    const v = new Path2D();
    v.moveTo(hx - W * 1.05, hy - 70);
    v.quadraticCurveTo(hx, hy - 30, hx + W * 1.05, hy - 70);
    v.quadraticCurveTo(hx, hy - 52, hx - W * 1.05, hy - 70);
    drawPath(ctx, v, '#11141f', null);
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(hx - W * 0.9, hy - 92, W * 1.8, 10);
    const bd = new Path2D();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 12 : 26;
      bd.lineTo(hx + Math.cos(a) * r, hy - 140 + Math.sin(a) * r);
    }
    bd.closePath();
    drawPath(ctx, bd, '#f2c14e', null);
  }
  if (o.headband) {
    const b = new Path2D();
    b.moveTo(hx - W * 1.02, hy - 62);
    b.quadraticCurveTo(hx, hy - 112, hx + W * 1.02, hy - 62);
    b.lineTo(hx + W * 1.0, hy - 34);
    b.quadraticCurveTo(hx, hy - 82, hx - W * 1.0, hy - 34);
    b.closePath();
    drawPath(ctx, b, o.headband, null);
    drawPath(ctx, pathEll(hx + W * 1.08, hy - 40, 16, 26, 0.5), o.headband, null);
  }
  if (o.flower) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      drawPath(ctx, pathEll(hx + W * 0.92 + Math.cos(a) * 20, hy - 70 + Math.sin(a) * 20, 15, 15), o.flower, null);
    }
    drawPath(ctx, pathEll(hx + W * 0.92, hy - 70, 10, 10), '#ffd23f', null);
  }
  if (o.peci) {
    const pc = new Path2D();
    pc.moveTo(hx - W * 0.86, hy - 70);
    pc.lineTo(hx - W * 0.8, hy - 168);
    pc.quadraticCurveTo(hx, hy - 182, hx + W * 0.8, hy - 168);
    pc.lineTo(hx + W * 0.86, hy - 70);
    pc.quadraticCurveTo(hx, hy - 92, hx - W * 0.86, hy - 70);
    pc.closePath();
    drawPath(ctx, pc, o.peci, '#0e0b14', 10, 0);
    ctx.strokeStyle = 'rgba(255,255,255,.18)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(hx - W * 0.78, hy - 150);
    ctx.quadraticCurveTo(hx, hy - 164, hx + W * 0.78, hy - 150);
    ctx.stroke();
  }
  if (o.caping) {
    const c = new Path2D();
    c.moveTo(hx - W * 1.9, hy - 70);
    c.lineTo(hx, hy - 250);
    c.lineTo(hx + W * 1.9, hy - 70);
    c.quadraticCurveTo(hx, hy - 40, hx - W * 1.9, hy - 70);
    drawPath(ctx, c, '#e6c47a', '#c9a35a', 16, 0);
    ctx.save();
    ctx.clip(c);
    ctx.strokeStyle = 'rgba(120,85,40,.6)';
    ctx.lineWidth = 3;
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(hx, hy - 250);
      ctx.lineTo(hx + i * 42, hy - 40);
      ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth = LW;
    ctx.strokeStyle = INK;
    ctx.stroke(c);
  }

  const look: [number, number] = st.look || [0, 0];
  const eyes = st.blink ? 'closed' : st.eyes || 'open';
  const ey = hy + 6;
  drawEye(ctx, hx - 46, ey, eyes, look, 1, -1);
  drawEye(ctx, hx + 46, ey, eyes, look, 1, 1);
  drawBrows(ctx, hx, ey, st.brows || 'neutral');
  if (o.glasses) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(hx + s * 46 - 34, ey - 28, 68, 56, 14);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(hx - 12, ey - 6);
    ctx.lineTo(hx + 12, ey - 6);
    ctx.stroke();
  }
  if (st.shades) {
    ctx.fillStyle = '#1e1a26';
    ctx.beginPath();
    ctx.roundRect(hx - 92, ey - 30, 86, 56, 16);
    ctx.roundRect(hx + 6, ey - 30, 86, 56, 16);
    ctx.fill();
    ctx.fillRect(hx - 10, ey - 18, 20, 10);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(hx - 92, ey - 14);
    ctx.lineTo(hx - W, ey - 20);
    ctx.moveTo(hx + 92, ey - 14);
    ctx.lineTo(hx + W, ey - 20);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fillRect(hx - 76, ey - 20, 26, 8);
    ctx.fillRect(hx + 22, ey - 20, 26, 8);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(hx + 4, ey + 46, 10, rad(-60), rad(120));
  ctx.stroke();
  if (st.noseGlow) {
    const g = Number(st.noseGlow);
    const nx = hx + 4;
    const ny = ey + 46;
    ctx.save();
    const r = 50 + 130 * g;
    const gr = ctx.createRadialGradient(nx, ny, 4, nx, ny, r);
    gr.addColorStop(0, 'rgba(255,252,215,.95)');
    gr.addColorStop(0.2, 'rgba(255,230,110,.65)');
    gr.addColorStop(0.55, 'rgba(255,205,70,.2)');
    gr.addColorStop(1, 'rgba(255,190,50,0)');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(nx, ny, r, 0, 7);
    ctx.fill();
    ctx.restore();
    drawPath(ctx, pathEll(nx, ny, 20 + 12 * g, 18 + 10 * g), '#fff6b0', null);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.beginPath();
    ctx.ellipse(nx - 5, ny - 6, 6, 4, 0, 0, 7);
    ctx.fill();
  }
  if (o.mustacheBig) {
    const mc = o.mustacheBig;
    for (const s2 of [-1, 1]) {
      const m = new Path2D();
      m.moveTo(hx, ey + 60);
      m.quadraticCurveTo(hx + s2 * 30, ey + 50, hx + s2 * 62, ey + 66);
      m.quadraticCurveTo(hx + s2 * 74, ey + 54, hx + s2 * 70, ey + 76);
      m.quadraticCurveTo(hx + s2 * 36, ey + 84, hx, ey + 72);
      m.closePath();
      drawPath(ctx, m, mc, '#cfc9be', 0, 0);
    }
  } else if (o.mustache) {
    ctx.fillStyle = who === 'sultan' ? '#3a2a20' : '#6b6870';
    ctx.beginPath();
    ctx.ellipse(hx - 18, ey + 66, 22, 9, 0.2, 0, 7);
    ctx.ellipse(hx + 18, ey + 66, 22, 9, -0.2, 0, 7);
    ctx.fill();
  }
  if (st.puff) {
    for (const s2 of [-1, 1]) {
      drawPath(ctx, pathEll(hx + s2 * 76, ey + 72, 34, 26), o.skin, o.skinSh, -6, 0);
      ctx.fillStyle = 'rgba(240,105,118,.48)';
      ctx.beginPath();
      ctx.ellipse(hx + s2 * 76, ey + 68, 22, 14, 0, 0, 7);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = 'rgba(240,110,120,.35)';
    ctx.beginPath();
    ctx.ellipse(hx - 78, ey + 46, 20, 11, 0, 0, 7);
    ctx.ellipse(hx + 78, ey + 46, 20, 11, 0, 0, 7);
    ctx.fill();
  }
  if (o.beard) {
    const b = new Path2D();
    b.moveTo(hx - 70, ey + 60);
    b.quadraticCurveTo(hx - 60, ey + 170, hx, ey + 175);
    b.quadraticCurveTo(hx + 60, ey + 170, hx + 70, ey + 60);
    b.quadraticCurveTo(hx, ey + 110, hx - 70, ey + 60);
    drawPath(ctx, b, o.beard, '#cfc9be', 8, 0);
    ctx.fillStyle = o.beard;
    ctx.beginPath();
    ctx.ellipse(hx - 20, ey + 66, 26, 10, 0.2, 0, 7);
    ctx.ellipse(hx + 20, ey + 66, 26, 10, -0.2, 0, 7);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  drawMouth(ctx, hx, ey + 82, st.mouth || 'flat', Number(st.mouthOpen || 0));
  if (st.blushBig) {
    ctx.fillStyle = 'rgba(240,80,100,.55)';
    ctx.beginPath();
    ctx.ellipse(hx - 76, ey + 44, 30, 16, 0, 0, 7);
    ctx.ellipse(hx + 76, ey + 44, 30, 16, 0, 0, 7);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,50,80,.8)';
    ctx.lineWidth = 4;
    for (const s2 of [-1, 1]) {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(hx + s2 * 76 + i * 14 - 5, ey + 52);
        ctx.lineTo(hx + s2 * 76 + i * 14 + 5, ey + 36);
        ctx.stroke();
      }
    }
  }
  if (st.vein) {
    ctx.strokeStyle = '#e8344a';
    ctx.lineWidth = 9;
    const vx = hx + W * 0.55;
    const vy = hy - H * 0.62;
    for (const [dx, dy] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      ctx.beginPath();
      ctx.moveTo(vx + dx * 6, vy + dy * 6);
      ctx.quadraticCurveTo(vx + dx * 10, vy + dy * 22, vx + dx * 24, vy + dy * 10);
      ctx.stroke();
    }
  }
  if (st.gloom) {
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#5b4a8a';
    ctx.beginPath();
    ctx.ellipse(hx, hy - 70, W * 0.8, 60, 0, Math.PI, 0);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#5b4a8a';
    ctx.lineWidth = 5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(hx + i * 22, hy - 120);
      ctx.lineTo(hx + i * 22, hy - 60);
      ctx.stroke();
    }
    ctx.strokeStyle = INK;
  }
  if (st.sweat) {
    const p = new Path2D();
    p.moveTo(hx + W * 0.95, hy - 60);
    p.quadraticCurveTo(hx + W * 0.95 + 22, hy - 20, hx + W * 0.95, hy - 14);
    p.quadraticCurveTo(hx + W * 0.95 - 22, hy - 20, hx + W * 0.95, hy - 60);
    drawPath(ctx, p, '#9fd8ff', null);
  }
  if (st.fade) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, Number(st.fade));
    ctx.fillStyle = o.skin;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(hx + s * 46, ey - 8, 42, 46, 0, 0, 7);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(hx, ey + 66, 52, 34, 0, 0, 7);
    ctx.fill();
    ctx.restore();
  }
  if (st.monster) {
    const m = Math.min(1, Number(st.monster));
    ctx.save();
    ctx.clip(head);
    ctx.globalAlpha = 0.88 * m;
    ctx.fillStyle = '#1d1026';
    ctx.fillRect(hx - 300, hy - 300, 600, 600);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = m;
    ctx.strokeStyle = '#7a2a6a';
    ctx.lineWidth = 4;
    for (const [a, b, c, d] of [
      [-70, -100, -40, -60],
      [-40, -60, -52, -30],
      [60, -110, 35, -70],
      [35, -70, 50, -40],
    ]) {
      ctx.beginPath();
      ctx.moveTo(hx + a, hy + b);
      ctx.lineTo(hx + c, hy + d);
      ctx.stroke();
    }
    for (const s of [-1, 1]) {
      const ex = hx + s * 46;
      const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 46);
      g.addColorStop(0, 'rgba(255,230,120,1)');
      g.addColorStop(0.4, 'rgba(255,60,30,.85)');
      g.addColorStop(1, 'rgba(255,20,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ex, ey, 46, 0, 7);
      ctx.fill();
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(s * 0.3);
      ctx.fillStyle = '#ff2a12';
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.quadraticCurveTo(0, -18, 26, 0);
      ctx.quadraticCurveTo(0, 13, -26, 0);
      ctx.fill();
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, 7);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#ff5a2a';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx + s * 14, ey - 30);
      ctx.lineTo(hx + s * 76, ey - 50);
      ctx.stroke();
    }
    const MW = 64;
    const my = ey + 74;
    const mo = new Path2D();
    mo.moveTo(hx - MW, my + 16);
    mo.bezierCurveTo(hx - MW * 0.75, my - 24, hx + MW * 0.75, my - 24, hx + MW, my + 16);
    mo.bezierCurveTo(hx + MW * 0.55, my + 44, hx - MW * 0.55, my + 44, hx - MW, my + 16);
    mo.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill(mo);
    ctx.save();
    ctx.clip(mo);
    ctx.strokeStyle = '#120a18';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'miter';
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
      const tx = hx - MW + (2 * MW * i) / 12;
      const ty = my + 10 + (i % 2 ? 10 : -8);
      if (i) ctx.lineTo(tx, ty);
      else ctx.moveTo(tx, ty);
    }
    ctx.stroke();
    ctx.restore();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#120a18';
    ctx.stroke(mo);
    ctx.restore();
  }
  if (st.tears) {
    const tears = Number(st.tears);
    for (const s of [-1, 1]) {
      const p = new Path2D();
      const x = hx + s * 52;
      const y = ey + 34 + tears * 30;
      p.moveTo(x, y - 18);
      p.quadraticCurveTo(x + 14, y + 6, x, y + 12);
      p.quadraticCurveTo(x - 14, y + 6, x, y - 18);
      drawPath(ctx, p, '#9fd8ff', null);
    }
  }
}

function drawProp(
  ctx: CanvasRenderingContext2D,
  prop: string,
  hand: { hx: number; hy: number },
  st: DrawCharState
) {
  const { hx, hy } = hand;
  ctx.save();
  ctx.translate(hx, hy);
  if (prop === 'wallet' || prop === 'walletOpen') {
    if (prop === 'walletOpen') {
      drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-70, -60, 70, 90, 8); return p; })(), '#8a5232', '#6d3e24', 6, 0);
      drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(0, -60, 70, 90, 8); return p; })(), '#9b5f3a', '#7a4628', -6, 0);
      ctx.fillStyle = '#4a2a1a';
      ctx.fillRect(-60, -48, 50, 10);
      ctx.fillRect(10, -48, 50, 10);
    } else {
      drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-45, -60, 90, 70, 10); return p; })(), '#8a5232', '#6d3e24', -6, 0);
    }
  } else if (prop === 'phone') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-26, -78, 52, 96, 10); return p; })(), '#2d2a3a', null);
    ctx.fillStyle = st.phoneGlow ? '#bfe9ff' : '#3f6d8f';
    ctx.fillRect(-20, -70, 40, 78);
  } else if (prop === 'kopi') {
    const g = new Path2D();
    g.moveTo(-44, -110);
    g.lineTo(44, -110);
    g.lineTo(36, 10);
    g.quadraticCurveTo(0, 20, -36, 10);
    g.closePath();
    drawPath(ctx, g, 'rgba(230,244,255,.9)', null);
    ctx.save();
    ctx.clip(g);
    ctx.fillStyle = '#6b3f22';
    ctx.fillRect(-50, -80, 100, 100);
    ctx.fillStyle = '#c99a6b';
    ctx.fillRect(-50, -82, 100, 10);
    ctx.restore();
    ctx.strokeStyle = '#4b2346';
    ctx.lineWidth = 5;
    ctx.stroke(g);
  } else if (prop === 'sapu') {
    ctx.rotate(0.25);
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-8, -260, 16, 300, 6); return p; })(), '#b07445', null);
    const b = new Path2D();
    b.moveTo(-14, 30);
    b.lineTo(14, 30);
    b.lineTo(50, 160);
    b.lineTo(-50, 160);
    b.closePath();
    drawPath(ctx, b, '#e6c47a', '#c9a35a', 6, 0);
  } else if (prop === 'clipboard') {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-58, -130, 116, 150, 8); return p; })(), '#b07a45', null);
    drawPath(ctx, (() => { const p = new Path2D(); p.rect(-46, -112, 92, 120); return p; })(), '#fbfaf3', null);
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(-22, -140, 44, 22, 5); return p; })(), '#b8b8c0', null);
  } else if (prop === 'paper') {
    drawPath(ctx, (() => { const p = new Path2D(); p.rect(-50, -120, 100, 130); return p; })(), '#fbfaf3', '#e5e1d0', -6, 0);
    ctx.strokeStyle = '#9aa';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(-38, -96 + i * 18);
      ctx.lineTo(38, -96 + i * 18);
      ctx.stroke();
    }
  } else if (prop === 'esteh') {
    const g = new Path2D();
    g.moveTo(-44, -120);
    g.lineTo(44, -120);
    g.lineTo(34, 10);
    g.lineTo(-34, 10);
    g.closePath();
    drawPath(ctx, g, 'rgba(230,244,255,.9)', null);
    ctx.save();
    ctx.clip(g);
    ctx.fillStyle = '#b8642a';
    ctx.fillRect(-50, -95, 100, 110);
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.stroke(g);
  }
  ctx.restore();
  drawPath(ctx, pathEll(hx, hy, 25, 25), OUTFITS.dimas.skin, null);
}

export const POSE: Record<string, PoseConfig | ((t: number) => PoseConfig)> = {
  hang: { armL: [10, 4], armR: [10, 4] },
  hold: { armL: [10, 4], armR: [20, -70] },
  holdBoth: { armL: [18, -72], armR: [18, -72] },
  wave: (t: number) => ({ armL: [10, 4], armR: [150, 165 + Math.sin(t) * 22] as ArmPose }),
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
  clap: (t: number) => ({
    armL: [22, -78 - Math.max(0, Math.sin(t)) * 14] as ArmPose,
    armR: [22, -78 - Math.max(0, Math.sin(t)) * 14] as ArmPose,
  }),
};

export function idle(f: number, seed = 0) {
  const t = f / 30;
  return {
    bob: Math.sin(t * 2.1 + seed) * 0.006,
    sway: Math.sin(t * 1.3 + seed * 1.7) * 1.2,
    squash: Math.sin(t * 4.2 + seed) * 0.006,
  };
}

export function blinkAt(f: number, seed = 0): boolean {
  const period = 78 + ((seed * 13) % 37);
  const k = (f + seed * 31) % period;
  return k < 3;
}

function animalWrap(ctx: CanvasRenderingContext2D, st: DrawCharState, fn: () => void) {
  ctx.save();
  const squash = Number(st.squash || 0);
  const lean = Number(st.lean || 0);
  ctx.translate(300, SOLE);
  ctx.scale(1 + squash * 0.5, 1 - squash);
  ctx.rotate(rad(lean));
  ctx.translate(-300, -SOLE);
  fn();
  ctx.restore();
}

function drawFlamingo(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const PINK = '#ff8fb1';
    const PINK2 = '#f2689a';
    const LEG = '#f07aa0';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const leg = (pts: Array<[number, number]>) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 22;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      ctx.strokeStyle = LEG;
      ctx.lineWidth = 10;
      ctx.stroke();
    };
    leg([[290, 640], [292, 800], [290, 962]]);
    if (st.twoLegs) leg([[330, 640], [336, 800], [334, 962]]);
    else leg([[330, 640], [380, 760], [310, 790]]);
    drawPath(ctx, pathEll(272, 966, 44, 13), LEG, null);
    if (st.twoLegs) drawPath(ctx, pathEll(345, 966, 44, 13), LEG, null);
    drawPath(ctx, pathEll(280, 575, 135, 92, -0.12), PINK, '#f3a0bd', -16, 0);
    const hx = 340 + Number(st.headX || 0);
    const hy = 215 + Number(st.headY || 0);
    const neck = (w: number, c: string) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(355, 520);
      ctx.bezierCurveTo(440, 430, 250, 360, hx - 10, hy + 40);
      ctx.stroke();
    };
    neck(48, INK);
    neck(34, PINK);
    drawPath(ctx, pathEll(hx, hy, 70, 62), PINK, '#f3a0bd', -10, 0);
    const w = new Path2D();
    w.moveTo(190, 560);
    w.quadraticCurveTo(260, 500, 350, 540);
    w.quadraticCurveTo(320, 640, 190, 600);
    w.closePath();
    drawPath(ctx, w, PINK2, null);
    drawEye(ctx, hx - 4, hy - 10, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.05, 1);
  });
}

function drawAyam(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    ctx.lineCap = 'round';
    for (const x of [270, 330]) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(x, 760);
      ctx.lineTo(x, 955);
      ctx.stroke();
      ctx.strokeStyle = '#f2a33a';
      ctx.lineWidth = 9;
      ctx.stroke();
      drawPath(ctx, pathEll(x + 14, 962, 38, 12), '#f2a33a', null);
    }
    drawPath(ctx, pathEll(300, 680, 150, 110), '#f7f1e3', '#ddd2bb', -16, 0);
    drawPath(ctx, pathEll(360, 470, 78, 82), '#f7f1e3', null);
    drawEye(ctx, 385, 455, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 0.95, 1);
  });
}

function drawHyena(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const C = '#c9a56b';
    const C2 = '#a88650';
    drawPath(ctx, pathEll(300, 680, 150, 90), C, C2, 0, 14);
    drawPath(ctx, pathEll(480, 560, 82, 70), C, C2, -10, 0);
    drawEye(ctx, 488, 544, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 0.9, 1);
  });
}

function drawGurita(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const C = String(st.color || '#e0607e');
    const C2 = '#c24766';
    const m = new Path2D();
    m.moveTo(300, 170);
    m.bezierCurveTo(500, 175, 520, 520, 430, 610);
    m.quadraticCurveTo(300, 660, 170, 610);
    m.bezierCurveTo(80, 520, 100, 175, 300, 170);
    m.closePath();
    drawPath(ctx, m, C, C2, -20, 0);
    const eyes = st.blink ? 'closed' : st.eyes || 'open';
    drawEye(ctx, 238, 462, eyes, st.look || [0, 0], 1.35, -1);
    drawEye(ctx, 362, 462, eyes, st.look || [0, 0], 1.35, 1);
    drawMouth(ctx, 300, 530, st.mouth || 'smile', Number(st.mouthOpen || 0));
  });
}

function drawKaiju(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 610, 150, 220), '#5fbf4a', '#3f9a36', -22, 0);
    drawEye(ctx, 270, 288, st.eyes || 'squint', [0, 0], 0.55, -1);
    drawEye(ctx, 330, 288, st.eyes || 'squint', [0, 0], 0.55, 1);
  });
}

function drawPtero(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 570, 72, 96), '#c96a3a', '#a85428', -12, 0);
    drawPath(ctx, pathEll(335, 318, 62, 46), '#c96a3a', '#a85428', -8, 0);
    drawEye(ctx, 341, 308, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 0.8, 1);
  });
}

function drawAlien(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 700, 95, 120), '#b9c3d6', '#97a2b8', -12, 0);
    drawPath(ctx, pathEll(300, 380, 190, 200), '#7ee08a', '#4fb85e', -18, 0);
    for (const s of [-1, 1]) {
      drawPath(ctx, pathEll(300 + s * 80, 390, 58, 70, s * 0.35), '#1a1424', null);
    }
  });
}

function drawWorm(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 420, 130, 120), '#ff9ab8', '#e56f95', -14, 0);
    drawEye(ctx, 250, 410, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1, -1);
    drawEye(ctx, 350, 410, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1, 1);
  });
}

function drawKonsol(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, (() => { const p = new Path2D(); p.roundRect(140, 380, 320, 400, 30); return p; })(), '#3b3d45', '#2a2b31', -16, 0);
    drawEye(ctx, 238, 480, st.blink ? 'closed' : st.eyes || 'tired', [0, 0], 1, -1);
    drawEye(ctx, 362, 480, st.blink ? 'closed' : st.eyes || 'tired', [0, 0], 1, 1);
  });
}

function drawHantu(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const t = Number(st.t || 0);
    const dark = !!st.dark;
    const B = dark ? '#251c36' : '#f3eeff';
    const B2 = dark ? '#171024' : '#cfc4ef';
    const p = new Path2D();
    p.moveTo(125, 905);
    p.lineTo(125, 430);
    p.arc(300, 430, 175, Math.PI, 0);
    p.lineTo(475, 905);
    for (let i = 0; i < 5; i++) {
      const x0 = 475 - i * 70;
      const x1 = x0 - 70;
      p.quadraticCurveTo((x0 + x1) / 2, 975 + Math.sin(t * 4 + i * 1.7) * 18 * (i % 2 ? -1 : 1), x1, 905);
    }
    p.closePath();
    drawPath(ctx, p, B, B2, -18, 0);
  });
}

function drawOtak(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 610, 230, 185), '#ffb3c7', '#f08aa6', -18, 0);
    drawEye(ctx, 238, 600, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.25, -1);
    drawEye(ctx, 362, 600, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.25, 1);
  });
}

function drawNenek(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(310, 400, 118, 128), '#c98f68', '#a8714e', -14, 0);
    drawEye(ctx, 266, 396, st.blink ? 'closed' : st.eyes || 'squint', st.look || [0, 0], 0.85, -1);
    drawEye(ctx, 354, 396, st.blink ? 'closed' : st.eyes || 'squint', st.look || [0, 0], 0.85, 1);
  });
}

function drawKupu(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 700, 46, 150), '#3a2a46', '#2a1c36', -8, 0);
    drawPath(ctx, pathEll(300, 470, 105, 95), '#5a4470', '#46345a', -10, 0);
    drawEye(ctx, 260, 460, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.05, -1);
    drawEye(ctx, 340, 460, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.05, 1);
  });
}

function drawLalat(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    drawPath(ctx, pathEll(300, 720, 150, 170), '#3c4256', '#2c3040', -14, 0);
    drawPath(ctx, pathEll(300, 480, 150, 120), '#3c4256', '#2c3040', -12, 0);
    drawEye(ctx, 215, 450, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1, -1);
    drawEye(ctx, 385, 450, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1, 1);
  });
}

function drawBaterai(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const body = new Path2D();
    body.roundRect(175, 330, 250, 530, 46);
    drawPath(ctx, body, '#f4f6fb', '#d6dbe8', -16, 0);
    drawEye(ctx, 250, 450, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.0, -1);
    drawEye(ctx, 350, 450, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 1.0, 1);
  });
}

function drawSandal(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const col = String(st.col || '#3d8fd1');
    const s0 = new Path2D();
    s0.ellipse(300, 600, 130, 360, 0, 0, Math.PI * 2);
    drawPath(ctx, s0, col, '#d8d1bf', -10, 0);
    drawEye(ctx, 254, 690, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 0.9, -1);
    drawEye(ctx, 346, 690, st.blink ? 'closed' : st.eyes || 'open', st.look || [0, 0], 0.9, 1);
  });
}

function drawKucing(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const OR = '#f2a65a';
    const ORS = '#d8873d';
    const STR = '#c9702c';
    const WH = '#fbf3e6';
    const t = Number(st.t || 0);
    const pose = String(st.pose || 'sit');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const stripes = (clip: Path2D, xs: number[], y0: number, y1: number) => {
      ctx.save();
      ctx.clip(clip);
      ctx.strokeStyle = STR;
      ctx.lineWidth = 12;
      for (const x of xs) {
        ctx.beginPath();
        ctx.moveTo(x - 10, y0);
        ctx.quadraticCurveTo(x + 8, (y0 + y1) / 2, x - 4, y1);
        ctx.stroke();
      }
      ctx.restore();
    };
    if (pose === 'sleep') {
      const b = new Path2D();
      b.ellipse(300, SOLE - 120, 230, 120, 0, 0, 7);
      drawPath(ctx, b, OR, ORS, -14, 0);
      stripes(b, [190, 250, 310, 370], SOLE - 240, SOLE - 150);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 46;
      ctx.beginPath();
      ctx.moveTo(500, SOLE - 70);
      ctx.quadraticCurveTo(380, SOLE - 10, 200, SOLE - 40);
      ctx.stroke();
      ctx.strokeStyle = OR;
      ctx.lineWidth = 32;
      ctx.stroke();
      const hx = 150;
      const hy = SOLE - 150;
      for (const s of [-1, 1]) {
        const e = new Path2D();
        e.moveTo(hx + s * 50, hy - 60);
        e.lineTo(hx + s * 80, hy - 140);
        e.lineTo(hx + s * 100, hy - 50);
        e.closePath();
        drawPath(ctx, e, OR, null);
      }
      const h = pathEll(hx, hy, 110, 90);
      drawPath(ctx, h, OR, ORS, -10, 0);
      stripes(h, [130, 165], hy - 92, hy - 50);
      drawPath(ctx, pathEll(hx, hy + 36, 52, 34), WH, null);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 6;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(hx + s * 40, hy - 4, 16, 0.3, Math.PI - 0.3);
        ctx.stroke();
      }
      drawPath(ctx, pathEll(hx, hy + 22, 10, 7), '#ff8fa3', null);
      return;
    }
    const sw = Math.sin(t * 3) * 40;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 48;
    ctx.beginPath();
    ctx.moveTo(400, SOLE - 70);
    ctx.quadraticCurveTo(540 + sw * 0.3, SOLE - 160, 500 + sw, SOLE - 330);
    ctx.stroke();
    ctx.strokeStyle = OR;
    ctx.lineWidth = 34;
    ctx.stroke();
    ctx.strokeStyle = STR;
    ctx.lineWidth = 34;
    ctx.setLineDash([16, 30]);
    ctx.stroke();
    ctx.setLineDash([]);
    const walk = pose === 'walk' ? Math.sin(t * 8) * 22 : 0;
    const body = new Path2D();
    body.moveTo(190, SOLE - 30);
    body.quadraticCurveTo(160, SOLE - 330, 300, SOLE - 380);
    body.quadraticCurveTo(440, SOLE - 330, 420, SOLE - 30);
    body.quadraticCurveTo(300, SOLE, 190, SOLE - 30);
    body.closePath();
    drawPath(ctx, body, OR, ORS, -16, 0);
    stripes(body, [220, 380], SOLE - 300, SOLE - 180);
    const chest = new Path2D();
    chest.moveTo(250, SOLE - 330);
    chest.quadraticCurveTo(300, SOLE - 120, 350, SOLE - 330);
    chest.quadraticCurveTo(300, SOLE - 360, 250, SOLE - 330);
    drawPath(ctx, chest, WH, null);
    for (const [s, k] of [
      [-1, walk],
      [1, -walk],
    ]) {
      const p = new Path2D();
      p.roundRect(300 + s * 52 - 30 + k, SOLE - 170, 60, 160, 26);
      drawPath(ctx, p, OR, ORS, 6, 0);
      drawPath(ctx, pathEll(300 + s * 52 + k, SOLE - 16, 38, 20), WH, null);
    }
    const hx = 300;
    const hy = SOLE - 470;
    for (const s of [-1, 1]) {
      const e = new Path2D();
      e.moveTo(hx + s * 70, hy - 70);
      e.quadraticCurveTo(hx + s * 112, hy - 190, hx + s * 140, hy - 200);
      e.quadraticCurveTo(hx + s * 150, hy - 120, hx + s * 140, hy - 50);
      e.closePath();
      drawPath(ctx, e, OR, ORS, 0, 0);
      const ie = new Path2D();
      ie.moveTo(hx + s * 92, hy - 80);
      ie.quadraticCurveTo(hx + s * 116, hy - 150, hx + s * 130, hy - 160);
      ie.quadraticCurveTo(hx + s * 134, hy - 110, hx + s * 126, hy - 70);
      ie.closePath();
      ctx.fillStyle = '#ffb8c4';
      ctx.fill(ie);
    }
    const head = new Path2D();
    head.ellipse(hx, hy, 165, 135, 0, 0, 7);
    drawPath(ctx, head, OR, ORS, -12, 0);
    ctx.save();
    ctx.clip(head);
    ctx.strokeStyle = STR;
    ctx.lineWidth = 12;
    for (const d of [-36, 0, 36]) {
      ctx.beginPath();
      ctx.moveTo(hx + d, hy - 140);
      ctx.lineTo(hx + d * 0.8, hy - 88);
      ctx.stroke();
    }
    ctx.restore();
    const muz = new Path2D();
    muz.ellipse(hx - 34, hy + 52, 48, 38, 0, 0, 7);
    muz.ellipse(hx + 34, hy + 52, 48, 38, 0, 0, 7);
    ctx.fillStyle = WH;
    ctx.fill(muz);
    const eyes = st.blink ? 'closed' : st.eyes || 'open';
    drawEye(ctx, hx - 62, hy - 10, eyes, st.look || [0, 0], 0.95, -1);
    drawEye(ctx, hx + 62, hy - 10, eyes, st.look || [0, 0], 0.95, 1);
    if (st.brows) drawBrows(ctx, hx, hy - 10, st.brows);
    const nz = new Path2D();
    nz.moveTo(hx - 16, hy + 30);
    nz.lineTo(hx + 16, hy + 30);
    nz.lineTo(hx, hy + 46);
    nz.closePath();
    drawPath(ctx, nz, '#ff8fa3', null);
    drawMouth(ctx, hx, hy + 70, st.mouth || 'cat', Number(st.mouthOpen || 0));
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.5;
    for (const s of [-1, 1]) {
      for (const k of [-12, 6]) {
        ctx.beginPath();
        ctx.moveTo(hx + s * 76, hy + 52 + k * 0.4);
        ctx.lineTo(hx + s * 190, hy + 40 + k * 1.6);
        ctx.stroke();
      }
    }
  });
}

function drawKambing(ctx: CanvasRenderingContext2D, st: DrawCharState) {
  animalWrap(ctx, st, () => {
    const Wc = '#f4efe4';
    const Ws = '#d9d0bf';
    const t = Number(st.t || 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const [lx, ph] of [
      [205, 0],
      [255, 1.5],
      [345, 3],
      [395, 4.5],
    ]) {
      const k = st.walk ? Math.sin(t * 8 + ph) * 14 : 0;
      const p = new Path2D();
      p.roundRect(lx - 16 + k, SOLE - 230, 32, 214, 14);
      drawPath(ctx, p, Wc, Ws, 4, 0);
      drawPath(ctx, pathEll(lx + k, SOLE - 12, 20, 13), '#6b5a4a', null);
    }
    const b = new Path2D();
    b.ellipse(300, SOLE - 300, 175, 120, 0, 0, 7);
    drawPath(ctx, b, Wc, Ws, -12, 0);
    const hx = 230;
    const hy = SOLE - 520;
    drawPath(
      ctx,
      (() => {
        const p = new Path2D();
        p.moveTo(180, SOLE - 360);
        p.quadraticCurveTo(200, hy + 40, hx - 40, hy + 30);
        p.lineTo(hx + 60, hy + 40);
        p.quadraticCurveTo(280, SOLE - 380, 300, SOLE - 330);
        p.closePath();
        return p;
      })(),
      Wc,
      Ws,
      -6,
      0
    );
    for (const s of [-1, 1]) {
      const h = new Path2D();
      h.moveTo(hx + s * 30, hy - 70);
      h.quadraticCurveTo(hx + s * 90, hy - 170, hx + s * 40, hy - 190);
      h.quadraticCurveTo(hx + s * 60, hy - 140, hx + s * 12, hy - 72);
      h.closePath();
      drawPath(ctx, h, '#b9a98a', '#8f7f62', 0, 0);
      const e = new Path2D();
      e.ellipse(hx + s * 100, hy - 30, 48, 20, s * 0.4, 0, 7);
      drawPath(ctx, e, Wc, Ws, 0, 0);
    }
    const head = new Path2D();
    head.ellipse(hx, hy, 82, 98, 0, 0, 7);
    drawPath(ctx, head, Wc, Ws, -8, 0);
    drawPath(ctx, pathEll(hx, hy + 62, 52, 40), '#efe5d8', null);
    const eyes = st.blink ? 'closed' : st.eyes || 'open';
    drawEye(ctx, hx - 36, hy - 14, eyes, st.look || [0, 0], 0.8, -1);
    drawEye(ctx, hx + 36, hy - 14, eyes, st.look || [0, 0], 0.8, 1);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(hx - 14, hy + 54, 6, 8, 0, 0, 7);
    ctx.ellipse(hx + 14, hy + 54, 6, 8, 0, 0, 7);
    ctx.fill();
    drawMouth(
      ctx,
      hx,
      hy + 82,
      st.mouth || 'smile',
      Number(st.mouthOpen || 0) + (st.chew ? 0.15 * Math.abs(Math.sin(t * 9)) : 0)
    );
    const beard = new Path2D();
    beard.moveTo(hx - 18, hy + 96);
    beard.quadraticCurveTo(hx, hy + 170, hx + 6, hy + 172);
    beard.quadraticCurveTo(hx + 14, hy + 130, hx + 18, hy + 96);
    beard.closePath();
    drawPath(ctx, beard, '#e6dccb', null);
    drawPath(ctx, pathEll(hx + 60, hy + 150, 16, 18), '#d8b04a', null);
  });
}
