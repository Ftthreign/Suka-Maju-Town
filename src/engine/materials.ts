import * as THREE from 'three';

export type TextureKind =
  | 'grass'
  | 'grassBump'
  | 'asphalt'
  | 'asphaltPlain'
  | 'asphaltBump'
  | 'paving'
  | 'pavingBump'
  | 'dirt'
  | 'stucco'
  | 'stuccoBump'
  | 'stuccoAged'
  | 'stuccoAgedBump'
  | 'roof'
  | 'roofBump'
  | 'wood'
  | 'zinc'
  | 'stone'
  | 'stoneBump'
  | 'ballast'
  | 'foliage'
  | 'water'
  | 'waterBump'
  | 'rice'
  | 'kerb';

export interface TimeEnvMaps {
  day: THREE.Texture;
  golden: THREE.Texture;
  night: THREE.Texture;
}

export interface MaterialLib {
  baseTex: Record<TextureKind, THREE.CanvasTexture>;
  tiledClone: (tex: THREE.CanvasTexture, rx: number, ry: number) => THREE.CanvasTexture;
  buildSkyEnvMap: () => THREE.Texture | null;
  buildTimeEnvMaps: () => TimeEnvMaps | null;
  setWetness: (wet: number) => void;
  matte: (
    color: string,
    kind?: string,
    rx?: number,
    ry?: number,
    rough?: number,
    metal?: number
  ) => THREE.MeshStandardMaterial;
  glossy: (color: string, rough?: number, metal?: number) => THREE.MeshStandardMaterial;
  glass: (color?: string, emissive?: string | null) => THREE.MeshStandardMaterial;
  riverWaterMat: THREE.MeshStandardMaterial;
  update: (dt: number) => void;
  dispose: () => void;
}

/**
 * Semi-Realistic PBR Material & 512x512 Procedural Texture Library + PMREM Sky IBL.
 */
export function createMaterialLib(renderer?: THREE.WebGLRenderer | null): MaterialLib {
  const maxAniso = Math.min(8, renderer ? renderer.capabilities.getMaxAnisotropy() : 4);
  const ownedTextures: THREE.Texture[] = [];
  const ownedMaterials: THREE.Material[] = [];

  function rng(seed: number): () => number {
    let s = seed | 0;
    return () => {
      s = (s * 1664525 + 1013904223) | 0;
      return ((s >>> 0) % 10000) / 10000;
    };
  }

  function makeTex(
    size: number,
    drawFn: (ctx: CanvasRenderingContext2D, S: number) => void,
    isColor = true
  ): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (ctx) drawFn(ctx, size);
    const t = new THREE.CanvasTexture(c);
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    ownedTextures.push(t);
    return t;
  }

  function paintAsphaltBase(ctx: CanvasRenderingContext2D, S: number, r: () => number): void {
    ctx.fillStyle = '#40434c';
    ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 42; i++) {
      const v = 52 + Math.floor(r() * 26);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},0.16)`;
      ctx.beginPath();
      ctx.arc(r() * S, r() * S, 18 + r() * 44, 0, 7);
      ctx.fill();
    }
    for (let i = 0; i < 6500; i++) {
      const v = 42 + Math.floor(r() * 68);
      const sz = r() > 0.82 ? 2.4 : 1.4;
      ctx.fillStyle = `rgba(${v},${v + 1},${v + 4},${0.25 + r() * 0.35})`;
      ctx.fillRect(r() * S, r() * S, sz, sz);
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(145,148,158,${0.12 + r() * 0.16})`;
      ctx.fillRect(r() * S, r() * S, 1.3, 1.3);
    }
    ctx.strokeStyle = 'rgba(24,26,30,0.34)';
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 2; k++) {
      let cx = r() * S;
      let cy = r() * S;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (let s = 0; s < 7; s++) {
        cx += (r() - 0.5) * 34;
        cy += (r() - 0.5) * 26;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }
  }

  const baseTex: Record<TextureKind, THREE.CanvasTexture> = {
    grass: makeTex(512, (ctx, S) => {
      const r = rng(11);
      ctx.fillStyle = '#6da14c';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 65; i++) {
        const cx = r() * S;
        const cy = r() * S;
        const rad = 32 + r() * 72;
        const pick = r();
        const col = pick < 0.38 ? '78,124,48' : pick < 0.74 ? '138,180,86' : '106,124,62';
        const alpha = 0.14 + r() * 0.1;
        for (const ox of [-S, 0, S]) {
          for (const oy of [-S, 0, S]) {
            const px = cx + ox;
            const py = cy + oy;
            if (px + rad < 0 || px - rad > S || py + rad < 0 || py - rad > S) continue;
            const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
            g.addColorStop(0, `rgba(${col},${alpha})`);
            g.addColorStop(1, `rgba(${col},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(px, py, rad, 0, 7);
            ctx.fill();
          }
        }
      }
      for (let i = 0; i < 4800; i++) {
        const g = 102 + Math.floor(r() * 72);
        ctx.fillStyle = `rgba(${Math.floor(g * 0.65)},${g},${Math.floor(g * 0.43)},0.32)`;
        ctx.fillRect(r() * S, r() * S, 2, 2);
      }
      ctx.lineCap = 'round';
      for (let i = 0; i < 1800; i++) {
        const x = r() * S;
        const y = r() * S;
        ctx.strokeStyle = r() > 0.5 ? 'rgba(68,112,42,0.36)' : 'rgba(156,198,98,0.32)';
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (r() - 0.5) * 3.8, y - 4 - r() * 5.5);
        ctx.stroke();
      }
    }),

    grassBump: makeTex(
      256,
      (ctx, S) => {
        const r = rng(12);
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 2400; i++) {
          const v = 90 + Math.floor(r() * 80);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(r() * S, r() * S, 2, 3);
        }
      },
      false
    ),

    asphalt: makeTex(512, (ctx, S) => {
      const r = rng(22);
      paintAsphaltBase(ctx, S, r);
      const drawTrack = (cy: number, halfW: number, alpha: number) => {
        const g = ctx.createLinearGradient(0, cy - halfW, 0, cy + halfW);
        g.addColorStop(0, 'rgba(22,24,30,0)');
        g.addColorStop(0.5, `rgba(22,24,30,${alpha})`);
        g.addColorStop(1, 'rgba(22,24,30,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, cy - halfW, S, halfW * 2);
      };
      drawTrack(S * 0.18, S * 0.055, 0.22);
      drawTrack(S * 0.34, S * 0.055, 0.22);
      drawTrack(S * 0.66, S * 0.055, 0.22);
      drawTrack(S * 0.82, S * 0.055, 0.22);
      const gTop = ctx.createLinearGradient(0, 0, 0, S * 0.07);
      gTop.addColorStop(0, 'rgba(128,124,112,0.18)');
      gTop.addColorStop(1, 'rgba(128,124,112,0)');
      ctx.fillStyle = gTop;
      ctx.fillRect(0, 0, S, S * 0.07);
      const gBot = ctx.createLinearGradient(0, S * 0.93, 0, S);
      gBot.addColorStop(0, 'rgba(128,124,112,0)');
      gBot.addColorStop(1, 'rgba(128,124,112,0.18)');
      ctx.fillStyle = gBot;
      ctx.fillRect(0, S * 0.93, S, S * 0.07);
    }),

    asphaltPlain: makeTex(512, (ctx, S) => {
      const r = rng(23);
      paintAsphaltBase(ctx, S, r);
      ctx.fillStyle = 'rgba(22,24,30,0.09)';
      ctx.fillRect(0, 0, S, S);
      const rg = ctx.createRadialGradient(S * 0.5, S * 0.5, S * 0.08, S * 0.5, S * 0.5, S * 0.48);
      rg.addColorStop(0, 'rgba(20,22,28,0.11)');
      rg.addColorStop(1, 'rgba(20,22,28,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, S, S);
    }),

    asphaltBump: makeTex(
      256,
      (ctx, S) => {
        const r = rng(24);
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 4000; i++) {
          const v = 70 + Math.floor(r() * 116);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(r() * S, r() * S, 2, 2);
        }
      },
      false
    ),

    paving: makeTex(512, (ctx, S) => {
      const r = rng(33);
      ctx.fillStyle = '#928c7e';
      ctx.fillRect(0, 0, S, S);
      const rows = 10;
      const cols = 5;
      const rh = S / rows;
      const cw = S / cols;
      for (let j = 0; j < rows; j++) {
        const ox = (j % 2) * (cw / 2);
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + ox;
          const y = j * rh;
          const v = 188 + Math.floor((r() - 0.5) * 26);
          const g = ctx.createLinearGradient(x, y, x, y + rh);
          g.addColorStop(0, `rgb(${v + 8},${v + 4},${v - 5})`);
          g.addColorStop(1, `rgb(${v - 10},${v - 14},${v - 22})`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.roundRect(x + 2, y + 2, cw - 4, rh - 4, 3);
          ctx.fill();
        }
      }
      for (let i = 0; i < 1800; i++) {
        const v = 140 + Math.floor(r() * 80);
        ctx.fillStyle = `rgba(${v},${v - 3},${v - 8},0.22)`;
        ctx.fillRect(r() * S, r() * S, 2, 2);
      }
    }),

    pavingBump: makeTex(
      256,
      (ctx, S) => {
        ctx.fillStyle = '#383838';
        ctx.fillRect(0, 0, S, S);
        const rows = 10;
        const cols = 5;
        const rh = S / rows;
        const cw = S / cols;
        ctx.fillStyle = '#d4d4d4';
        for (let j = 0; j < rows; j++) {
          const ox = (j % 2) * (cw / 2);
          for (let i = -1; i <= cols; i++) {
            ctx.beginPath();
            ctx.roundRect(i * cw + ox + 1.5, j * rh + 1.5, cw - 3, rh - 3, 2);
            ctx.fill();
          }
        }
      },
      false
    ),

    dirt: makeTex(512, (ctx, S) => {
      const r = rng(44);
      ctx.fillStyle = '#a4825c';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 110; i++) {
        ctx.fillStyle = r() > 0.5 ? 'rgba(130,96,62,0.24)' : 'rgba(196,168,126,0.2)';
        ctx.beginPath();
        ctx.arc(r() * S, r() * S, 12 + r() * 34, 0, 7);
        ctx.fill();
      }
      for (const cy of [S * 0.28, S * 0.72]) {
        const g = ctx.createLinearGradient(0, cy - 34, 0, cy + 34);
        g.addColorStop(0, 'rgba(104,74,44,0)');
        g.addColorStop(0.5, 'rgba(104,74,44,0.28)');
        g.addColorStop(1, 'rgba(104,74,44,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, cy - 34, S, 68);
      }
      for (let i = 0; i < 2800; i++) {
        const v = 86 + Math.floor(r() * 110);
        ctx.fillStyle = `rgba(${v + 16},${v},${v - 20},0.35)`;
        ctx.fillRect(r() * S, r() * S, 2 + r() * 2, 2);
      }
    }),

    stucco: makeTex(512, (ctx, S) => {
      const r = rng(55);
      ctx.fillStyle = '#f3f1ec';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 70; i++) {
        const v = 226 + Math.floor(r() * 22);
        const cx = r() * S;
        const cy = r() * S;
        const rad = 26 + r() * 64;
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        g.addColorStop(0, `rgba(${v},${v - 2},${v - 4},0.14)`);
        g.addColorStop(1, `rgba(${v},${v - 2},${v - 4},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, 7);
        ctx.fill();
      }
      for (let i = 0; i < 4000; i++) {
        const v = 216 + Math.floor(r() * 34);
        ctx.fillStyle = `rgba(${v},${v - 2},${v - 4},0.26)`;
        ctx.fillRect(r() * S, r() * S, 2, 2);
      }
    }),

    stuccoBump: makeTex(
      256,
      (ctx, S) => {
        const r = rng(56);
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 2800; i++) {
          const v = 108 + Math.floor(r() * 44);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(r() * S, r() * S, 2.5, 2.5);
        }
      },
      false
    ),

    stuccoAged: makeTex(512, (ctx, S) => {
      const r = rng(59);
      ctx.fillStyle = '#ece7de';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 65; i++) {
        const v = 222 + Math.floor(r() * 20);
        const rad = 28 + r() * 64;
        const cx = r() * S;
        const cy = r() * S;
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        g.addColorStop(0, `rgba(${v},${v - 4},${v - 8},0.13)`);
        g.addColorStop(1, `rgba(${v},${v - 4},${v - 8},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, 7);
        ctx.fill();
      }
      for (let i = 0; i < 3800; i++) {
        const v = 212 + Math.floor(r() * 34);
        ctx.fillStyle = `rgba(${v},${v - 4},${v - 8},0.24)`;
        ctx.fillRect(r() * S, r() * S, 2, 2);
      }
    }),

    stuccoAgedBump: makeTex(
      256,
      (ctx, S) => {
        const r = rng(60);
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 2800; i++) {
          const v = 108 + Math.floor(r() * 44);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(r() * S, r() * S, 2.5, 2.5);
        }
      },
      false
    ),

    roof: makeTex(512, (ctx, S) => {
      const r = rng(66);
      ctx.fillStyle = '#c8c8c8';
      ctx.fillRect(0, 0, S, S);
      const rows = 10;
      const cols = 10;
      const rh = S / rows;
      const cw = S / cols;
      for (let j = 0; j < rows; j++) {
        const ox = (j % 2) * (cw / 2);
        for (let i = -1; i <= cols; i++) {
          const x = i * cw + ox;
          const y = j * rh;
          const v = 208 + Math.floor((r() - 0.5) * 32);
          const g = ctx.createLinearGradient(x, y, x, y + rh);
          g.addColorStop(0, `rgb(${v + 18},${v + 16},${v + 14})`);
          g.addColorStop(0.65, `rgb(${v - 4},${v - 6},${v - 8})`);
          g.addColorStop(1, `rgb(${v - 54},${v - 54},${v - 56})`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.roundRect(x + 1, y + 1, cw - 2, rh - 1, [3, 3, 12, 12]);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.14)';
          ctx.fillRect(x + cw * 0.25, y + 3, cw * 0.24, rh - 8);
        }
      }
    }),

    roofBump: makeTex(
      256,
      (ctx, S) => {
        ctx.fillStyle = '#404040';
        ctx.fillRect(0, 0, S, S);
        const rows = 10;
        const cols = 10;
        const rh = S / rows;
        const cw = S / cols;
        for (let j = 0; j < rows; j++) {
          const ox = (j % 2) * (cw / 2);
          for (let i = -1; i <= cols; i++) {
            const x = i * cw + ox;
            const y = j * rh;
            const g = ctx.createLinearGradient(x, y, x, y + rh);
            g.addColorStop(0, '#c0c0c0');
            g.addColorStop(0.8, '#e8e8e8');
            g.addColorStop(1, '#303030');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.roundRect(x + 1, y + 1, cw - 2, rh - 1, [2, 2, 6, 6]);
            ctx.fill();
          }
        }
      },
      false
    ),

    wood: makeTex(512, (ctx, S) => {
      const r = rng(77);
      ctx.fillStyle = '#d6cfc4';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 8; i++) {
        const y = i * (S / 8);
        const ph = S / 8;
        const v = 204 + Math.floor((r() - 0.5) * 30);
        ctx.fillStyle = `rgb(${v},${v - 8},${v - 18})`;
        ctx.fillRect(0, y, S, ph - 1.5);
        ctx.strokeStyle = 'rgba(95,78,58,0.22)';
        ctx.lineWidth = 1.6;
        for (let k = 0; k < 8; k++) {
          const ly = y + 4 + k * (ph / 8);
          ctx.beginPath();
          ctx.moveTo(0, ly);
          ctx.bezierCurveTo(
            S * 0.33,
            ly + (r() - 0.5) * 6,
            S * 0.66,
            ly + (r() - 0.5) * 6,
            S,
            ly
          );
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(60,46,32,0.42)';
        ctx.fillRect(0, y + ph - 2, S, 2);
      }
    }),

    zinc: makeTex(256, (ctx, S) => {
      const r = rng(79);
      for (let x = 0; x < S; x += 16) {
        const g = ctx.createLinearGradient(x, 0, x + 16, 0);
        g.addColorStop(0, '#b8c2ca');
        g.addColorStop(0.38, '#eef4f8');
        g.addColorStop(0.82, '#8b96a0');
        g.addColorStop(1, '#b8c2ca');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 16, S);
      }
      for (let i = 0; i < 48; i++) {
        const rx = r() * S;
        const ry = r() * S;
        const rr = 6 + r() * 18;
        const g = ctx.createRadialGradient(rx, ry, 1, rx, ry, rr);
        g.addColorStop(0, r() > 0.35 ? 'rgba(148,80,44,0.34)' : 'rgba(116,96,74,0.24)');
        g.addColorStop(1, 'rgba(148,80,44,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(rx, ry, rr, 0, 7);
        ctx.fill();
      }
      for (let i = 0; i < 16; i++) {
        const sx = Math.floor(r() * 16) * 16 + 11;
        ctx.fillStyle = 'rgba(136,72,38,0.22)';
        ctx.fillRect(sx, r() * S * 0.5, 4, S * (0.25 + r() * 0.45));
      }
    }),

    stone: makeTex(512, (ctx, S) => {
      const r = rng(88);
      ctx.fillStyle = '#6c6a63';
      ctx.fillRect(0, 0, S, S);
      const rows = 8;
      const cols = 5;
      const rh = S / rows;
      const cw = S / cols;
      for (let j = 0; j < rows; j++) {
        const ox = (j % 2) * (cw * 0.45);
        for (let i = -1; i <= cols; i++) {
          const v = 136 + Math.floor((r() - 0.5) * 42);
          const x = i * cw + ox + 3;
          const y = j * rh + 3;
          ctx.fillStyle = `rgb(${v},${v - 2},${v - 8})`;
          ctx.beginPath();
          ctx.roundRect(x, y, cw - 6, rh - 6, 8);
          ctx.fill();
        }
      }
      for (let i = 0; i < 1800; i++) {
        const v = 90 + Math.floor(r() * 88);
        ctx.fillStyle = `rgba(${v},${v},${v - 5},0.25)`;
        ctx.fillRect(r() * S, r() * S, 2.5, 2.5);
      }
    }),

    stoneBump: makeTex(
      256,
      (ctx, S) => {
        ctx.fillStyle = '#282828';
        ctx.fillRect(0, 0, S, S);
        const rows = 8;
        const cols = 5;
        const rh = S / rows;
        const cw = S / cols;
        ctx.fillStyle = '#d0d0d0';
        for (let j = 0; j < rows; j++) {
          const ox = (j % 2) * (cw * 0.45);
          for (let i = -1; i <= cols; i++) {
            ctx.beginPath();
            ctx.roundRect(i * cw + ox + 2, j * rh + 2, cw - 4, rh - 4, 5);
            ctx.fill();
          }
        }
      },
      false
    ),

    ballast: makeTex(256, (ctx, S) => {
      const r = rng(99);
      ctx.fillStyle = '#7e786d';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 2000; i++) {
        const v = 86 + Math.floor(r() * 94);
        ctx.fillStyle = `rgb(${v},${v - 4},${v - 10})`;
        ctx.fillRect(r() * S, r() * S, 2 + r() * 3, 2 + r() * 2.5);
      }
    }),

    foliage: makeTex(512, (ctx, S) => {
      const r = rng(111);
      ctx.fillStyle = '#bccca8';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 650; i++) {
        const v = 165 + Math.floor(r() * 80);
        ctx.fillStyle = `rgba(${v - 10},${v + 10},${v - 18},0.55)`;
        ctx.beginPath();
        ctx.ellipse(r() * S, r() * S, 6 + r() * 14, 4 + r() * 9, r() * 3.14, 0, 7);
        ctx.fill();
      }
    }),

    water: makeTex(256, (ctx, S) => {
      const r = rng(123);
      ctx.fillStyle = '#318bb8';
      ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 70; i++) {
        const x = r() * S;
        const y = r() * S;
        ctx.strokeStyle = r() > 0.4 ? 'rgba(165,228,252,0.42)' : 'rgba(22,94,132,0.34)';
        ctx.lineWidth = 1.6 + r() * 2.6;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 8, y + 18, x - 4, y + 36);
        ctx.stroke();
      }
    }),

    waterBump: makeTex(
      256,
      (ctx, S) => {
        const r = rng(124);
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, S, S);
        for (let i = 0; i < 95; i++) {
          const x = r() * S;
          const y = r() * S;
          const rad = 10 + r() * 22;
          const g = ctx.createRadialGradient(x, y, 1, x, y, rad);
          g.addColorStop(0, r() > 0.5 ? 'rgba(232,232,232,0.48)' : 'rgba(36,36,36,0.48)');
          g.addColorStop(1, 'rgba(128,128,128,0)');
          ctx.fillStyle = g;
          ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        }
      },
      false
    ),

    rice: makeTex(256, (ctx, S) => {
      const r = rng(135);
      ctx.fillStyle = '#cbe0b4';
      ctx.fillRect(0, 0, S, S);
      for (let y = 0; y < S; y += 12) {
        ctx.fillStyle = 'rgba(85,120,68,0.24)';
        ctx.fillRect(0, y, S, 3);
      }
      for (let i = 0; i < 520; i++) {
        const x = r() * S;
        const y = r() * S;
        ctx.strokeStyle = r() > 0.5 ? 'rgba(240,252,200,0.46)' : 'rgba(115,156,82,0.42)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (r() - 0.5) * 4, y - 7);
        ctx.stroke();
      }
    }),

    kerb: makeTex(256, (ctx, S) => {
      const r = rng(147);
      ctx.fillStyle = '#ece9df';
      ctx.fillRect(0, 0, S / 2, S);
      ctx.fillStyle = '#292c34';
      ctx.fillRect(S / 2, 0, S / 2, S);
      for (let i = 0; i < 450; i++) {
        ctx.fillStyle = r() > 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
        ctx.fillRect(r() * S, r() * S, 2.5, 2.5);
      }
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, S * 0.78, S, S * 0.22);
    }),
  };

  const bumpMapLookup: Partial<Record<TextureKind, [THREE.CanvasTexture, number]>> = {
    grass: [baseTex.grassBump, 0.04],
    asphalt: [baseTex.asphaltBump, 0.035],
    asphaltPlain: [baseTex.asphaltBump, 0.035],
    paving: [baseTex.pavingBump, 0.045],
    stucco: [baseTex.stuccoBump, 0.038],
    stuccoAged: [baseTex.stuccoAgedBump, 0.056],
    roof: [baseTex.roofBump, 0.075],
    stone: [baseTex.stoneBump, 0.068],
  };

  function tiledClone(tex: THREE.CanvasTexture, rx: number, ry: number): THREE.CanvasTexture {
    const t = tex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = maxAniso;
    ownedTextures.push(t);
    return t;
  }

  function bakeGradientEnv(pmrem: THREE.PMREMGenerator, stops: [number, string][]): THREE.Texture {
    const envScene = new THREE.Scene();
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createLinearGradient(0, 0, 0, 128);
      for (const [pos, col] of stops) g.addColorStop(pos, col);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 128);
    }
    const eqTex = new THREE.CanvasTexture(c);
    eqTex.colorSpace = THREE.SRGBColorSpace;
    eqTex.mapping = THREE.EquirectangularReflectionMapping;
    const domeGeo = new THREE.SphereGeometry(50, 18, 12);
    const domeMat = new THREE.MeshBasicMaterial({ map: eqTex, side: THREE.BackSide });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    envScene.add(dome);
    const rt = pmrem.fromScene(envScene, 0.035);
    eqTex.dispose();
    domeGeo.dispose();
    domeMat.dispose();
    ownedTextures.push(rt.texture);
    return rt.texture;
  }

  let envMaps: TimeEnvMaps | null = null;
  function buildTimeEnvMaps(): TimeEnvMaps | null {
    if (!renderer) return null;
    if (envMaps) return envMaps;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    envMaps = {
      day: bakeGradientEnv(pmrem, [
        [0.0, '#3a86dc'],
        [0.45, '#b6dff8'],
        [0.51, '#fff2d8'],
        [0.56, '#6ca456'],
        [1.0, '#3d5836'],
      ]),
      golden: bakeGradientEnv(pmrem, [
        [0.0, '#445896'],
        [0.36, '#e68c58'],
        [0.51, '#ffcf88'],
        [0.58, '#5a603e'],
        [1.0, '#2a2d24'],
      ]),
      night: bakeGradientEnv(pmrem, [
        [0.0, '#070b1a'],
        [0.42, '#14203b'],
        [0.52, '#22314d'],
        [0.6, '#121a20'],
        [1.0, '#090d12'],
      ]),
    };
    pmrem.dispose();
    return envMaps;
  }

  function buildSkyEnvMap(): THREE.Texture | null {
    const maps = buildTimeEnvMaps();
    return maps ? maps.day : null;
  }

  const cache = new Map<string, THREE.MeshStandardMaterial>();
  const wettableMats: Array<{
    mat: THREE.MeshStandardMaterial;
    baseRough: number;
    baseEnv: number;
    isAsphalt: boolean;
  }> = [];

  const cached = (
    key: string,
    factory: () => THREE.MeshStandardMaterial
  ): THREE.MeshStandardMaterial => {
    let m = cache.get(key);
    if (!m) {
      m = factory();
      cache.set(key, m);
      ownedMaterials.push(m);
    }
    return m;
  };

  const matte = (
    color: string,
    kind = 'stucco',
    rx = 2,
    ry = 2,
    rough = 0.86,
    metal = 0.03
  ): THREE.MeshStandardMaterial =>
    cached(`m:${color}:${kind}:${rx}:${ry}:${rough}:${metal}`, () => {
      const k = kind as TextureKind;
      const tex = baseTex[k] ? tiledClone(baseTex[k], rx, ry) : null;
      const bmInfo = bumpMapLookup[k];
      const opts: THREE.MeshStandardMaterialParameters = {
        color,
        map: tex,
        roughness: rough,
        metalness: metal,
        envMapIntensity: 0.58,
      };
      if (bmInfo) {
        opts.bumpMap = tiledClone(bmInfo[0], rx, ry);
        opts.bumpScale = bmInfo[1];
      }
      const mat = new THREE.MeshStandardMaterial(opts);
      if (kind === 'asphalt' || kind === 'asphaltPlain' || kind === 'paving') {
        wettableMats.push({
          mat,
          baseRough: rough,
          baseEnv: 0.58,
          isAsphalt: kind !== 'paving',
        });
      }
      return mat;
    });

  let lastWet = -1;
  function setWetness(wet: number): void {
    const w = Math.max(0, Math.min(1, wet));
    if (Math.abs(w - lastWet) < 0.01) return;
    lastWet = w;
    for (const item of wettableMats) {
      const targetRough = item.isAsphalt ? 0.44 : 0.52;
      const targetEnv = item.isAsphalt ? 0.96 : 0.82;
      item.mat.roughness = item.baseRough + (targetRough - item.baseRough) * w;
      item.mat.envMapIntensity = item.baseEnv + (targetEnv - item.baseEnv) * w;
    }
  }

  const glossy = (color: string, rough = 0.26, metal = 0.24): THREE.MeshStandardMaterial =>
    cached(
      `g:${color}:${rough}:${metal}`,
      () =>
        new THREE.MeshStandardMaterial({
          color,
          roughness: rough,
          metalness: metal,
          envMapIntensity: 1.2,
        })
    );

  const glass = (color = '#9ad4ff', emissive: string | null = null): THREE.MeshStandardMaterial => {
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.09,
      metalness: 0.38,
      envMapIntensity: 1.6,
      emissive: emissive ? new THREE.Color(emissive) : new THREE.Color('#000000'),
      emissiveIntensity: 0,
    });
    ownedMaterials.push(mat);
    return mat;
  };

  const waterTex = tiledClone(baseTex.water, 2, 46);
  const waterBumpTex = tiledClone(baseTex.waterBump, 2.5, 52);
  const riverWaterMat = new THREE.MeshStandardMaterial({
    color: '#3698ca',
    map: waterTex,
    bumpMap: waterBumpTex,
    bumpScale: 0.09,
    roughness: 0.12,
    metalness: 0.3,
    envMapIntensity: 1.55,
  });
  ownedMaterials.push(riverWaterMat);

  function update(dt: number): void {
    waterTex.offset.y -= dt * 0.14;
    waterBumpTex.offset.y -= dt * 0.2;
  }

  function dispose(): void {
    for (const t of ownedTextures) t.dispose();
    for (const m of ownedMaterials) m.dispose();
    cache.clear();
  }

  return {
    baseTex,
    tiledClone,
    buildSkyEnvMap,
    buildTimeEnvMaps,
    setWetness,
    matte,
    glossy,
    glass,
    riverWaterMat,
    update,
    dispose,
  };
}
