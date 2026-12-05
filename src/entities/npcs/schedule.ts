import * as THREE from "three";
import { drawChar, EXPRESSIONS } from "@/entities/cast";
import type { DrawCharState } from "@/types/character";
import type { MoodMeta, NpcConfig, NpcRecord, TimePhase } from "@/types/npc";

export function getTimePhase(hour: number): TimePhase {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 4.5 && h < 5.5) return "subuh";
  if (h >= 5.5 && h < 7.5) return "rush";
  if (h >= 7.5 && h < 15.5) return "siang";
  if (h >= 15.5 && h < 18.0) return "sore";
  if (h >= 18.0 && h < 19.0) return "maghrib";
  if (h >= 19.0 && h < 23.0) return "malam";
  return "larut";
}

export function inSchedule(
  hour: number,
  ranges?: Array<[number, number]>,
): boolean {
  if (!ranges) return true;
  const h = ((hour % 24) + 24) % 24;
  for (const [a, b] of ranges) {
    if (a <= b) {
      if (h >= a && h < b) return true;
    } else {
      if (h >= a || h < b) return true;
    }
  }
  return false;
}

export const MOOD_META: Record<string, MoodMeta> = {
  idle: { emoji: "", border: "#4b2346", nameCol: "#c0392b" },
  smile: { emoji: "🙂", border: "#2f8f5b", nameCol: "#1f7a48" },
  smile2: { emoji: "😁", border: "#2f8f5b", nameCol: "#1f7a48" },
  happy: { emoji: "😄", border: "#d99a1e", nameCol: "#b56e00" },
  happy2: { emoji: "😊", border: "#2f9e94", nameCol: "#1d756d" },
  kiss: { emoji: "😘", border: "#d9538f", nameCol: "#b8326e" },
  puff: { emoji: "😤", border: "#d97200", nameCol: "#b55600" },
  sad: { emoji: "😢", border: "#4f7aa8", nameCol: "#365a85" },
  angry: { emoji: "😠", border: "#c0392b", nameCol: "#a62014" },
  angry2: { emoji: "😡", border: "#a81313", nameCol: "#990d0d" },
  disgust: { emoji: "🤢", border: "#668832", nameCol: "#4c6b1c" },
  fear: { emoji: "😨", border: "#5c5ca8", nameCol: "#41418c" },
  fear2: { emoji: "😱", border: "#5c5ca8", nameCol: "#41418c" },
  shocked: { emoji: "😳", border: "#7b4397", nameCol: "#5f2c7a" },
  surprised: { emoji: "😮", border: "#e07a2f", nameCol: "#b85b14" },
  surprised2: { emoji: "😲", border: "#e07a2f", nameCol: "#b85b14" },
  suspicious: { emoji: "🤨", border: "#7a4b94", nameCol: "#5c2e75" },
  tired: { emoji: "😪", border: "#5e6485", nameCol: "#424763" },
};

export function animalStateFor(
  who: string,
  exprKey: string,
  t = 0,
): DrawCharState {
  if (exprKey === "fear" || exprKey === "fear2" || exprKey === "shocked") {
    return {
      t,
      eyes: "wide",
      brows: "worried",
      mouth: "o",
      lean: -8,
      sweat: true,
    };
  }
  if (exprKey === "angry" || exprKey === "angry2" || exprKey === "puff") {
    return { t, eyes: "angry", brows: "angry", mouth: "frown", lean: 6 };
  }
  if (
    exprKey === "happy" ||
    exprKey === "happy2" ||
    exprKey === "smile2" ||
    exprKey === "kiss"
  ) {
    return {
      t: 1.4,
      eyes: "happy",
      mouth: who === "kucing" ? "cat" : "smile",
      chew: who === "kambing",
    };
  }
  if (exprKey === "disgust" || exprKey === "suspicious") {
    return {
      t,
      eyes: "suspicious",
      brows: "skeptic",
      mouth: "flat",
      lean: -4,
    };
  }
  if (exprKey === "sad") {
    return { t, eyes: "sad", brows: "sad", mouth: "sad", lean: -3 };
  }
  if (exprKey === "tired") {
    return who === "kucing"
      ? { t, pose: "sleep" }
      : { t, eyes: "tired", mouth: "flat" };
  }
  if (exprKey === "surprised" || exprKey === "surprised2") {
    return { t, eyes: "wide", brows: "raised", mouth: "o" };
  }
  return {
    t: 0,
    eyes: "open",
    mouth: who === "kucing" ? "cat" : "smile",
    chew: who === "kambing",
  };
}

export function renderNpcCanvas(
  canvas: HTMLCanvasElement,
  tex: THREE.CanvasTexture,
  who: string,
  exprKey: string,
  stride = 0,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(0.5, 0.5);
  const isAnimal = who === "kucing" || who === "kambing";
  if (isAnimal) {
    drawChar(ctx, who, animalStateFor(who, exprKey, stride ? 1.2 : 0));
  } else {
    const preset =
      EXPRESSIONS[exprKey as keyof typeof EXPRESSIONS] || EXPRESSIONS.idle;
    const st: DrawCharState = { ...preset };
    if (stride === 1) {
      st.armL = [42, 24];
      st.armR = [5, 12];
      st.lean = (st.lean || 0) + 3;
    } else if (stride === 2) {
      st.armL = [5, 12];
      st.armR = [42, 24];
      st.lean = (st.lean || 0) - 2;
    }
    drawChar(ctx, who, st);
  }
  ctx.restore();
  tex.needsUpdate = true;
}

export function drawBubbleCanvas(
  c: HTMLCanvasElement,
  name: string,
  line: string,
  exprKey = "idle",
  isReaction = false,
): void {
  const x = c.getContext("2d");
  if (!x) return;
  const meta = MOOD_META[exprKey] || MOOD_META.idle;
  x.clearRect(0, 0, c.width, c.height);

  x.fillStyle = isReaction
    ? "rgba(255, 252, 238, 0.98)"
    : "rgba(255, 253, 246, 0.95)";
  x.strokeStyle = isReaction ? meta.border : "#4b2346";
  x.lineWidth = isReaction ? 9 : 8;
  x.beginPath();
  x.roundRect(14, 12, 612, 136, 28);
  x.fill();
  x.stroke();

  x.fillStyle = isReaction
    ? "rgba(255, 252, 238, 0.98)"
    : "rgba(255, 253, 246, 0.95)";
  x.beginPath();
  x.moveTo(296, 144);
  x.lineTo(320, 178);
  x.lineTo(344, 144);
  x.closePath();
  x.fill();
  x.beginPath();
  x.moveTo(296, 146);
  x.lineTo(320, 178);
  x.lineTo(344, 146);
  x.stroke();

  const title = isReaction && meta.emoji ? `${name} ${meta.emoji}` : name;
  x.fillStyle = isReaction ? meta.nameCol : "#c0392b";
  x.font = "900 28px Segoe UI, Arial, sans-serif";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(title, 320, 46);

  x.fillStyle = "#241a2e";
  const maxW = 564;
  x.font = "700 29px Segoe UI, Arial, sans-serif";
  if (x.measureText(line).width <= maxW) {
    x.fillText(line, 320, 102);
  } else {
    x.font = "700 25px Segoe UI, Arial, sans-serif";
    const words = line.split(" ");
    let l1 = "";
    let l2 = "";
    for (const w of words) {
      const test = l1 ? `${l1} ${w}` : w;
      if (x.measureText(test).width <= maxW && !l2) l1 = test;
      else l2 = l2 ? `${l2} ${w}` : w;
    }
    x.fillText(l1, 320, 86);
    x.fillText(l2, 320, 118);
  }
}

export function makeBubbleSprite(name: string, line: string) {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 190;
  drawBubbleCanvas(c, name, line);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: tex,
      color: "#e6e4de",
      transparent: true,
      depthTest: true,
    }),
  );
  sp.scale.set(1.85, 0.55, 1);
  sp.visible = false;
  sp.renderOrder = 14;
  return { sp, canvas: c, tex };
}

export function pickIdleLine(cfg: NpcConfig, phase: TimePhase): string {
  if (!cfg.lines) return cfg.line || "";
  return (
    cfg.lines[phase] ||
    cfg.lines.siang ||
    cfg.lines.malam ||
    Object.values(cfg.lines)[0] ||
    ""
  );
}

export function getIdleExpression(
  n: NpcRecord,
  phase: TimePhase,
  dPlayer: number,
): string {
  if (
    phase === "larut" ||
    (phase === "malam" &&
      (n.cfg.trait === "nightguard" || n.cfg.name === "Bayu"))
  ) {
    return "tired";
  }
  if (n.cfg.trait === "debt") return "suspicious";
  if (n.cfg.name === "Pak Dosen" && dPlayer < 6.0) return "suspicious";
  if (n.kind === "resident" && dPlayer < 6.5 && n.cfg.trait !== "strict")
    return "smile";
  return "idle";
}
