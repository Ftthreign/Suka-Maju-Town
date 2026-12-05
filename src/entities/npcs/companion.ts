import type * as THREE from "three";
import {
  CAT_HORROR_AUDIO_LINES,
  COMP_HORROR_AUDIO_LINES,
  COMP_PLACE_LINES,
  COMP_VOICE,
  NPC_SHIRT_COL,
} from "@/entities/npcs/npcData";
import { MOOD_META } from "@/entities/npcs/schedule";
import type {
  CompanionCheckInPayload,
  NpcRecord,
  NpcUpdateContext,
  SubtitlePayload,
} from "@/types/npc";

export interface CompanionDeps {
  groundAt: (x: number, z: number) => number;
  isNpcBlocked: (x: number, z: number, pad?: number) => boolean;
  lineWalkable: (x1: number, z1: number, x2: number, z2: number) => boolean;
  pickWanderSpot: (
    px: number,
    pz: number,
    minR: number,
    maxR: number,
    camPos?: THREE.Vector3 | null,
  ) => [number, number] | null;
  assignPath: (
    n: NpcRecord,
    gx: number,
    gz: number,
    threatPos?: { x: number; z: number } | null,
  ) => void;
  stepToward: (
    n: NpcRecord,
    tx: number,
    tz: number,
    speed: number,
    dt: number,
    t: number,
    exprKey: string,
  ) => { arrived: boolean; moved: number };
  followPath: (
    n: NpcRecord,
    speed: number,
    dt: number,
    t: number,
    exprKey: string,
    threatPos?: { x: number; z: number } | null,
  ) => boolean;
  setExpr: (n: NpcRecord, exprKey: string, stride?: number) => void;
  applyReaction: (
    n: NpcRecord,
    exprKey: string,
    line: string,
    duration?: number,
  ) => void;
  clearReaction: (n: NpcRecord) => void;
}

function pickRand<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function createCompanionController(deps: CompanionDeps) {
  const {
    groundAt,
    isNpcBlocked,
    lineWalkable,
    pickWanderSpot,
    assignPath,
    stepToward,
    followPath,
    setExpr,
    applyReaction,
    clearReaction,
  } = deps;

  let companion: NpcRecord | null = null;
  let compPathTimer = 0;
  let compCommentTimer = 11;
  let compLastPlace = "";
  let compLastWeather = 0;
  let compIdleSince = 0;
  let compIdleAskUntil = 0;
  let compLastPx = 0;
  let compLastPz = 0;
  let compDriveCommentCd = 0;
  let compAudioReactCd = 0;
  let compLampReactCd = 0;
  let compFlinchTimer = 0;
  let compWanderX = 0;
  let compWanderZ = 0;
  let compWanderActive = false;
  let compWanderWait = 1.8;

  function getCompVoice(n: NpcRecord | null) {
    if (!n) return COMP_VOICE.friendly;
    if (n.cfg.who === "kucing") return COMP_VOICE.kucing;
    if (n.cfg.who === "kambing") return COMP_VOICE.kambing;
    return COMP_VOICE[n.cfg.trait] || COMP_VOICE.friendly;
  }

  function dismissCompanion(
    silent = false,
    dismountPos: { x: number; z: number } | null = null,
  ): NpcRecord | null {
    if (!companion) return null;
    const old = companion;
    companion = null;
    compWanderActive = false;
    if (old.aiState === "riding" || old.ridingVeh) {
      old.ridingVeh = false;
      const sx = dismountPos ? dismountPos.x : old.mesh.position.x;
      const sz = dismountPos ? dismountPos.z : old.mesh.position.z;
      const sy = groundAt(sx, sz);
      old.mesh.position.set(sx, sy, sz);
      old.sh.position.set(sx, sy + 0.015, sz);
      old.mesh.visible = true;
      old.sh.visible = true;
    }
    const wasScared = (old.scareLevel || 0) > 0.35;
    old.scareLevel = 0;
    old.aiState = "return";
    const ax = old.cfg.ax ?? old.homeX;
    const az = old.cfg.az ?? old.homeZ;
    const bx = old.cfg.bx ?? ax;
    const bz = old.cfg.bz ?? az;
    const homeX = old.kind === "walker" ? ax + (bx - ax) * old.u : old.homeX;
    const homeZ = old.kind === "walker" ? az + (bz - az) * old.u : old.homeZ;
    assignPath(old, homeX, homeZ);
    if (!silent) {
      const v = getCompVoice(old);
      if (wasScared) applyReaction(old, "happy2", pickRand(v.leaveScared), 5.0);
      else applyReaction(old, "smile", pickRand(v.leave), 5.0);
    }
    return old;
  }

  function inviteCompanion(npcRef: NpcRecord | null): boolean {
    if (!npcRef || npcRef === companion) return false;
    if (companion) dismissCompanion(true);
    companion = npcRef;
    companion.activeByTime = true;
    companion.aiState = "companion";
    companion.scareLevel = 0;
    companion.path = null;
    companion.pathIdx = 0;
    companion.ridingVeh = false;
    compPathTimer = 0;
    compCommentTimer = 9 + Math.random() * 6;
    compLastPlace = "";
    compIdleSince = 0;
    compIdleAskUntil = performance.now() + 2600;
    compDriveCommentCd = 0;
    compAudioReactCd = 0;
    compLampReactCd = 0;
    compFlinchTimer = 0;
    compWanderActive = false;
    compWanderWait = 2.0;
    const v = getCompVoice(companion);
    applyReaction(companion, "happy", pickRand(v.invite), 5.0);
    return true;
  }

  function companionStay(isHorror = false): void {
    if (!companion) return;
    compIdleSince = 0;
    compIdleAskUntil = performance.now() + 18000;
    if (companion.aiState === "wait_here") {
      companion.aiState = "companion";
      companion.path = null;
      compWanderActive = false;
      const isCat = companion.cfg.who === "kucing";
      const isScared = isHorror || (companion.scareLevel || 0) > 0.35;
      applyReaction(
        companion,
        isScared ? "happy2" : "happy",
        isCat
          ? "Meong!! (seneng akhirnya dipanggil ikut lagi!)"
          : isScared
            ? "AKHIRNYA!! Ayo cepat ikut kamu lagi Dim, ngeri sendirian di sini!!"
            : "Oke siap Dim, ayo kita jalan lagi!",
        4.6,
      );
      return;
    }
    const v = getCompVoice(companion);
    if (isHorror || (companion.scareLevel || 0) > 0.35) {
      applyReaction(companion, "fear", pickRand(v.stayScared), 5.2);
    } else {
      applyReaction(companion, "smile", pickRand(v.stay), 4.5);
    }
  }

  function companionWaitHere(
    isHorror = false,
    dismountPos: { x: number; z: number } | null = null,
  ): boolean {
    if (!companion) return false;
    compIdleSince = 0;
    compIdleAskUntil = performance.now() + 24000;
    compWanderActive = false;
    if (companion.aiState === "riding" || companion.ridingVeh) {
      companion.ridingVeh = false;
      const sx = dismountPos ? dismountPos.x : companion.mesh.position.x;
      const sz = dismountPos ? dismountPos.z : companion.mesh.position.z;
      const sy = groundAt(sx, sz);
      companion.mesh.position.set(sx, sy, sz);
      companion.sh.position.set(sx, sy + 0.015, sz);
      companion.mesh.visible = true;
      companion.sh.visible = true;
    }
    companion.aiState = "wait_here";
    companion.waitX = companion.mesh.position.x;
    companion.waitZ = companion.mesh.position.z;
    companion.waitAbandonedSpoke = false;
    companion.path = null;
    const scared = isHorror || (companion.scareLevel || 0) > 0.3;
    const isCat = companion.cfg.who === "kucing";
    const isGoat = companion.cfg.who === "kambing";
    if (isCat) {
      applyReaction(
        companion,
        scared ? "fear2" : "smile",
        scared
          ? "MEOOONG!! (duduk kaku gemetar disuruh nunggu di tempat serem!)"
          : "Meong~ (duduk manis menunggu di tempat ini!)",
        5.2,
      );
    } else if (isGoat) {
      applyReaction(
        companion,
        scared ? "fear" : "smile",
        scared
          ? "M-MBEEEK!! (berdiri kaku ketakutan disuruh diem di sini!)"
          : "Mbeek~ (diem santai di sini sambil ngunyah rumput!)",
        5.0,
      );
    } else if (scared) {
      applyReaction(
        companion,
        "fear2",
        pickRand([
          "SERIUSAN AKU DISURUH DIEM DI KUBURAN SENDIRIAN DIM?! Jangan lama-lama ya, merinding pol ini!!",
          "W-WAAAH!! Masa aku disuruh nunggu di tempat horor gini sih, Dim?! Cepet jemput balik ya!!",
          "D-Dimas kamu tega banget nyuruh aku diem di sini!! Oke aku nggak gerak, tapi jangan tinggalin lama-lama!!",
        ]),
        5.8,
      );
    } else {
      applyReaction(
        companion,
        "smile",
        pickRand([
          "Oke Dim, aku diem tunggu di sini ya! Panggil lagi kalau mau lanjut atau boleh pulang!",
          "Siap Dim! Aku tunggu di tempat ini, jangan lupa balik ya!",
        ]),
        4.8,
      );
    }
    return true;
  }

  function onPlayerBoardVehicle(
    vehPos: { x: number; z: number } | null = null,
  ): void {
    if (!companion) return;
    if (companion.aiState === "riding" || companion.aiState === "wait_here") {
      return;
    }
    companion.aiState = "boarding";
    companion.path = null;
    compWanderActive = false;
    compIdleSince = 0;
    const scared = (companion.scareLevel || 0) > 0.35;
    const v = getCompVoice(companion);
    applyReaction(
      companion,
      scared ? "fear2" : "happy",
      pickRand(scared ? v.boardScared : v.board),
      4.0,
    );
    if (vehPos) assignPath(companion, vehPos.x, vehPos.z);
  }

  function onPlayerExitVehicle(
    exitPos: { x: number; z: number } | null = null,
    isHorror = false,
  ): void {
    if (!companion) return;
    if (companion.aiState === "riding" || companion.aiState === "boarding") {
      companion.ridingVeh = false;
      companion.aiState = "companion";
      companion.path = null;
      compWanderActive = false;
      compWanderWait = 2.0;
      const sx = exitPos ? exitPos.x + 1.25 : companion.mesh.position.x;
      const sz = exitPos ? exitPos.z + 0.75 : companion.mesh.position.z;
      const blocked = isNpcBlocked(sx, sz, 0.5);
      const fx = blocked ? (exitPos ? exitPos.x : sx) : sx;
      const fz = blocked ? (exitPos ? exitPos.z : sz) : sz;
      const sy = groundAt(fx, fz);
      companion.mesh.position.set(fx, sy, fz);
      companion.sh.position.set(fx, sy + 0.015, fz);
      companion.bubble.position.set(fx, sy + 1.85 * companion.sc + 0.32, fz);
      companion.mesh.visible = true;
      companion.sh.visible = true;
      compIdleSince = 0;
      const v = getCompVoice(companion);
      if (isHorror) {
        companion.scareLevel = Math.max(companion.scareLevel || 0, 0.65);
        applyReaction(companion, "fear", pickRand(v.exitVehHorror), 5.2);
      } else {
        applyReaction(companion, "smile", pickRand(v.exitVeh), 3.8);
      }
    }
  }

  function notifyCompanionAudioEvent(
    eventType: string,
    isNightNow = true,
  ): boolean {
    if (!companion) return false;
    if (eventType === "tpu_lamp_flicker") {
      if (compLampReactCd > 0) return false;
      compLampReactCd = 28;
    } else if (compAudioReactCd > 0) {
      return false;
    }
    const isCat = companion.cfg.who === "kucing";
    const isGoat = companion.cfg.who === "kambing";
    const lines = isCat
      ? CAT_HORROR_AUDIO_LINES[eventType]
      : COMP_HORROR_AUDIO_LINES[eventType];
    if (!isGoat && (!lines || !lines.length)) return false;
    if (eventType !== "thunder_clap" && !isNightNow) return false;
    const isMajor =
      eventType === "crack_branch" ||
      eventType === "ghost_laugh" ||
      eventType === "crying_lady" ||
      eventType === "whispering_lady" ||
      eventType === "thunder_clap";
    const boost = isMajor ? 0.45 : eventType === "tpu_lamp_flicker" ? 0.3 : 0.22;
    companion.scareLevel = Math.min(1.0, (companion.scareLevel || 0) + boost);
    const expr =
      eventType === "crack_branch" ||
      eventType === "thunder_clap" ||
      isMajor ||
      companion.scareLevel > 0.65
        ? "fear2"
        : "fear";
    const text = isGoat
      ? "MBEEEK!! (kaget denger suara aneh di kegelapan!)"
      : pickRand(lines);
    applyReaction(companion, expr, text, 5.4);
    if (isMajor) compFlinchTimer = 0.55;
    if (eventType !== "tpu_lamp_flicker") compAudioReactCd = isMajor ? 1.8 : 4.5;
    compCommentTimer = Math.max(compCommentTimer, 9);
    return true;
  }

  function getCompanionShirtColor(): string {
    if (!companion) return "#3b82f6";
    if (
      companion.cfg.who === "kucing" &&
      companion.cfg.name.includes("Angker")
    ) {
      return "#485060";
    }
    return NPC_SHIRT_COL[companion.cfg.who] || "#3b82f6";
  }

  function getCompanionWho(): string {
    return companion ? companion.cfg.who : "human";
  }

  function updateCompanionPerFrame(
    dt: number,
    playerPos: { x: number; z: number },
    isNight: boolean,
    hour: number,
    playerState: NpcUpdateContext,
  ): CompanionCheckInPayload | null {
    if (!companion) return null;

    const horrorProx = playerState.horrorProx || 0;
    const nearPlaceId = playerState.nearPlaceId || "";
    const weatherMode = playerState.weatherMode || 0;
    const dialogOpen = !!playerState.dialogOpen;

    if (compDriveCommentCd > 0) compDriveCommentCd -= dt;
    if (compAudioReactCd > 0) compAudioReactCd -= dt;
    if (compLampReactCd > 0) compLampReactCd -= dt;
    if (compFlinchTimer > 0) compFlinchTimer = Math.max(0, compFlinchTimer - dt);

    if (isNight && horrorProx > 0.16) {
      companion.scareLevel = Math.min(
        1.0,
        Math.max(companion.scareLevel || 0, horrorProx * 0.72) + dt * 0.045,
      );
    } else {
      companion.scareLevel = Math.max(
        0,
        (companion.scareLevel || 0) - dt * 0.1,
      );
    }

    let idleCheckIn: CompanionCheckInPayload | null = null;
    const nowMs = performance.now();
    const pMoved = Math.hypot(
      playerPos.x - compLastPx,
      playerPos.z - compLastPz,
    );
    compLastPx = playerPos.x;
    compLastPz = playerPos.z;
    const vehSpd = playerState.vehSpd || 0;
    const isStationary =
      pMoved < 0.045 &&
      Math.abs(vehSpd) < 0.45 &&
      companion.aiState !== "boarding" &&
      companion.aiState !== "wait_here";
    if (isStationary && !dialogOpen) {
      if (!compIdleSince) compIdleSince = nowMs;
      if (nowMs - compIdleSince >= 3100 && nowMs >= compIdleAskUntil) {
        const isHorrorNow =
          isNight &&
          (horrorProx > 0.16 || (companion.scareLevel || 0) > 0.32);
        const v = getCompVoice(companion);
        const q = pickRand(isHorrorNow ? v.idleAskHorror : v.idleAsk);
        idleCheckIn = {
          name: companion.cfg.name,
          isHorror: isHorrorNow,
          scareLevel: companion.scareLevel || 0,
          question: q,
        };
        applyReaction(companion, isHorrorNow ? "fear" : "suspicious", q, 5.5);
        compIdleSince = 0;
        compIdleAskUntil = nowMs + 18000;
      }
    } else {
      compIdleSince = 0;
    }

    if (companion.aiState === "riding" && compDriveCommentCd <= 0) {
      const isCat = companion.cfg.who === "kucing";
      if (playerState.vehDrifting) {
        applyReaction(
          companion,
          "shocked",
          isCat
            ? "MEOOONG!! (cakar nancap erat di jok pas nge-drift!)"
            : "ANJIR NGE-DRIFT!! Pegangan erat-erat nih aku, Dim!!",
          4.4,
        );
        compDriveCommentCd = 14;
        compCommentTimer = Math.max(compCommentTimer, 10);
      } else if (Math.abs(vehSpd) > 13.5) {
        applyReaction(
          companion,
          "surprised2",
          isCat
            ? "Meooong!! (kuping terbang kena angin kenceng!)"
            : "WOOY PELAN-PELAN DIM!! Ngebut amat mau terbang apa?!",
          4.4,
        );
        compDriveCommentCd = 16;
        compCommentTimer = Math.max(compCommentTimer, 10);
      }
    }

    compCommentTimer -= dt;
    if (compCommentTimer <= 0 && !dialogOpen && companion.reactTimer <= 0.2) {
      let spoke = false;
      const isCat = companion.cfg.who === "kucing";
      const isGoat = companion.cfg.who === "kambing";
      if (isCat) {
        const catLine =
          isNight && horrorProx > 0.2
            ? pickRand([
                "Mrrr... (bulu berdiri, ngeliatin bayangan di pojok gelap!)",
                "Meong... (tetap nempel di dekat kaki Dimas!)",
              ])
            : weatherMode === 2
              ? "Meooong! (nggak suka bulu kena hujan deras!)"
              : pickRand([
                  "Meong~ (mengendus bau gorengan sekitar)",
                  "Mrrr~ (jalan santai menikmati angin kota)",
                  "Meong! (ngeliatin burung di atas!)",
                ]);
        applyReaction(
          companion,
          isNight && horrorProx > 0.2 ? "fear" : "smile",
          catLine,
          4.6,
        );
        spoke = true;
      } else if (isGoat) {
        applyReaction(
          companion,
          isNight && horrorProx > 0.2 ? "fear" : "smile",
          isNight && horrorProx > 0.2
            ? "M-mbeek... (kaki gemeter di tempat gelap!)"
            : "Mbeeeek~ (asik jalan-jalan lihat rumput kota!)",
          4.4,
        );
        spoke = true;
      } else if (weatherMode !== compLastWeather && weatherMode > 0) {
        compLastWeather = weatherMode;
        const wLine =
          weatherMode === 2
            ? "Waduh hujan deras banget, Dim! Langitnya gelap mendung lagi, hati-hati!"
            : "Eh mulai gerimis nih, Dim! Adem sih tapi awas licin ya.";
        applyReaction(
          companion,
          weatherMode === 2 ? "surprised" : "smile",
          wLine,
          5.2,
        );
        spoke = true;
      } else if (nearPlaceId && nearPlaceId !== compLastPlace) {
        const key =
          nearPlaceId === "tpu" ||
          nearPlaceId === "rumahtua" ||
          nearPlaceId === "bambu"
            ? `${nearPlaceId}_${isNight ? "night" : "day"}`
            : nearPlaceId;
        const pool = COMP_PLACE_LINES[key];
        if (pool && pool.length) {
          compLastPlace = nearPlaceId;
          const scaryPlace =
            isNight &&
            (nearPlaceId === "tpu" ||
              nearPlaceId === "rumahtua" ||
              nearPlaceId === "bambu");
          applyReaction(
            companion,
            scaryPlace ? "fear" : "smile",
            pickRand(pool),
            5.6,
          );
          spoke = true;
        }
      } else if (isNight && horrorProx > 0.22) {
        applyReaction(
          companion,
          "fear",
          pickRand([
            "Kok suasananya makin mencekam sih, Dim... kita beneran nggak pulang aja?",
            "Dim, jangan jauh-jauh dari aku ya... merinding banget rasanya!",
            "Kamu sengaja bawa aku ke tempat angker buat nakut-nakutin aku kan, Dim?!",
          ]),
          5.2,
        );
        spoke = true;
      } else if (hour >= 16.5 && hour <= 18.1) {
        applyReaction(
          companion,
          "happy",
          "Langit sorenya cakep banget ya, Dim, warna jingga gitu!",
          4.8,
        );
        spoke = true;
      }
      compCommentTimer = spoke ? 16 + Math.random() * 10 : 5.0;
    }

    return idleCheckIn;
  }

  function stepRidingBeforeCull(
    n: NpcRecord,
    dt: number,
    playerPos: { x: number; y: number; z: number },
  ): boolean {
    if (n !== companion || n.aiState !== "riding") return false;
    n.mesh.visible = false;
    n.sh.visible = false;
    n.bubble.visible = false;
    n.mesh.position.set(playerPos.x, playerPos.y, playerPos.z);
    if (n.reactTimer > 0) {
      n.reactTimer -= dt;
      if (n.reactTimer <= 0) clearReaction(n);
    }
    return true;
  }

  function stepCompanionMovement(
    n: NpcRecord,
    dt: number,
    t: number,
    dPlayer: number,
    playerPos: { x: number; y: number; z: number },
    cameraPos: THREE.Vector3,
    isNight: boolean,
    playerState: NpcUpdateContext,
  ): { handled: boolean; boardedNow: boolean } {
    if (n !== companion) return { handled: false, boardedNow: false };
    const x = n.mesh.position.x;
    const z = n.mesh.position.z;
    const horrorProx = playerState.horrorProx || 0;

    if (n.aiState === "wait_here") {
      const wx = n.waitX !== undefined ? n.waitX : x;
      const wz = n.waitZ !== undefined ? n.waitZ : z;
      const scared =
        (n.scareLevel || 0) > 0.25 || (isNight && horrorProx > 0.16);
      if (scared && dPlayer > 9.5 && !n.waitAbandonedSpoke) {
        n.waitAbandonedSpoke = true;
        const isCat = n.cfg.who === "kucing";
        applyReaction(
          n,
          "fear2",
          isCat
            ? "MEOOOOONG!! (panik ditinggal sendirian di tempat gelap!)"
            : "WOOOY DIMAS!! KAMU BENERAN NINGGALIN AKU SENDIRIAN DI SINI?! BALIK WOOOY!!",
          5.8,
        );
      }
      const shiver = scared ? Math.sin(t * 32) * 0.032 : 0;
      const flinchHop =
        compFlinchTimer > 0
          ? Math.sin((compFlinchTimer / 0.55) * Math.PI) * 0.24
          : 0;
      const gy = groundAt(wx, wz);
      n.mesh.position.set(
        wx + shiver,
        gy + Math.sin(t * 2.4 + n.phase) * 0.01 + flinchHop,
        wz,
      );
      n.sh.position.set(wx, gy + 0.015, wz);
      n.bubble.position.set(wx, gy + 1.85 * n.sc + 0.32, wz);
      const exprWait =
        n.reactTimer > 0 && n.reactExpr
          ? n.reactExpr
          : scared
            ? "fear"
            : "idle";
      setExpr(n, exprWait, 0);
      return { handled: true, boardedNow: false };
    }

    if (n.aiState === "boarding") {
      const vx = playerPos.x;
      const vz = playerPos.z;
      const dv = Math.hypot(vx - x, vz - z);
      if (dv < 2.25 || Math.abs(playerState.vehSpd || 0) > 4.2 || dv > 34) {
        n.aiState = "riding";
        n.ridingVeh = true;
        n.path = null;
        const scared = (n.scareLevel || 0) > 0.35;
        const v = getCompVoice(n);
        applyReaction(
          n,
          scared ? "fear" : "happy",
          pickRand(scared ? v.boardedScared : v.boarded),
          3.8,
        );
        n.mesh.visible = false;
        n.sh.visible = false;
        return { handled: true, boardedNow: true };
      }
      compPathTimer -= dt;
      if (compPathTimer <= 0 || !n.path) {
        compPathTimer = 0.65;
        if (lineWalkable(x, z, vx, vz)) {
          n.path = [[vx, vz]];
          n.pathIdx = 0;
        } else {
          assignPath(n, vx, vz);
        }
      }
      followPath(
        n,
        5.8,
        dt,
        t,
        (n.scareLevel || 0) > 0.35 ? "fear2" : "happy",
      );
      return { handled: true, boardedNow: false };
    }

    if (n.aiState === "companion") {
      const scared = (n.scareLevel || 0) > 0.25;
      const maxLeash = scared ? 1.95 : 3.9;
      const followStop = scared ? 1.25 : 2.15;
      const playerMoving = !!playerState.walking;

      if (dPlayer > 44) {
        const spot = pickWanderSpot(
          playerPos.x,
          playerPos.z,
          scared ? 1.15 : 1.7,
          scared ? 1.6 : 2.4,
          cameraPos,
        );
        const tx = spot ? spot[0] : playerPos.x + 1.5;
        const tz = spot ? spot[1] : playerPos.z;
        const ty = groundAt(tx, tz);
        n.mesh.position.set(tx, ty, tz);
        n.sh.position.set(tx, ty + 0.015, tz);
        n.bubble.position.set(tx, ty + 1.85 * n.sc + 0.32, tz);
        n.path = null;
        compWanderActive = false;
      } else if (
        dPlayer > maxLeash ||
        (playerMoving && dPlayer > followStop + 0.55)
      ) {
        compWanderActive = false;
        const vx = (x - playerPos.x) / (dPlayer || 1);
        const vz = (z - playerPos.z) / (dPlayer || 1);
        const lat = n.sc < 0.8 ? 0.55 : 0.22;
        const gx = playerPos.x + vx * followStop - vz * lat;
        const gz = playerPos.z + vz * followStop + vx * lat;
        const moveSpd =
          dPlayer > 6.5
            ? 8.2
            : playerState.sprinting
              ? 9.6
              : scared
                ? 5.0
                : 4.35;
        const exprMove =
          n.reactTimer > 0 && n.reactExpr
            ? n.reactExpr
            : scared
              ? "fear"
              : "smile";
        if (lineWalkable(x, z, gx, gz)) {
          n.path = null;
          stepToward(n, gx, gz, moveSpd, dt, t, exprMove);
        } else {
          compPathTimer -= dt;
          if (compPathTimer <= 0 || !n.path) {
            compPathTimer = 0.7;
            assignPath(n, gx, gz);
          }
          followPath(n, moveSpd, dt, t, exprMove);
        }
      } else if (!playerMoving) {
        if (compWanderActive) {
          const dw = Math.hypot(compWanderX - x, compWanderZ - z);
          if (
            dw < 0.38 ||
            Math.hypot(
              compWanderX - playerPos.x,
              compWanderZ - playerPos.z,
            ) >
              maxLeash + 0.6
          ) {
            compWanderActive = false;
            compWanderWait = scared
              ? 3.2 + Math.random() * 2.8
              : 2.2 + Math.random() * 3.0;
          } else {
            const wSpd = scared ? 1.55 : 1.75;
            const exprW =
              n.reactTimer > 0 && n.reactExpr
                ? n.reactExpr
                : scared
                  ? "fear"
                  : "smile";
            const res = stepToward(
              n,
              compWanderX,
              compWanderZ,
              wSpd,
              dt,
              t,
              exprW,
            );
            if (res.moved < 0.002) {
              compWanderActive = false;
              compWanderWait = 2.0;
            }
          }
        } else {
          compWanderWait -= dt;
          if (compWanderWait <= 0) {
            const spot = pickWanderSpot(
              playerPos.x,
              playerPos.z,
              scared ? 1.05 : 1.55,
              scared ? 1.85 : 3.65,
              cameraPos,
            );
            if (spot) {
              compWanderX = spot[0];
              compWanderZ = spot[1];
              compWanderActive = true;
            } else {
              compWanderWait = 2.5;
            }
          }
          const shiver = scared ? Math.sin(t * 28) * 0.022 : 0;
          const flinchHop =
            compFlinchTimer > 0
              ? Math.sin((compFlinchTimer / 0.55) * Math.PI) * 0.22
              : 0;
          const gy = groundAt(x, z);
          n.mesh.position.set(
            x + shiver,
            gy + Math.sin(t * 2.6 + n.phase) * 0.01 + flinchHop,
            z,
          );
          n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32, z);
          const exprIdle =
            n.reactTimer > 0 && n.reactExpr
              ? n.reactExpr
              : scared
                ? "fear"
                : "smile";
          setExpr(n, exprIdle, 0);
        }
      } else {
        const gy = groundAt(x, z);
        n.mesh.position.set(x, gy + Math.sin(t * 2.6 + n.phase) * 0.01, z);
        n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32, z);
        const exprIdle =
          n.reactTimer > 0 && n.reactExpr
            ? n.reactExpr
            : scared
              ? "fear"
              : "smile";
        setExpr(n, exprIdle, 0);
      }
      return { handled: true, boardedNow: false };
    }

    return { handled: false, boardedNow: false };
  }

  function buildCompanionSubtitle(hideBubbles: boolean): SubtitlePayload | null {
    if (
      !companion ||
      companion.reactTimer <= 0 ||
      !companion.reactLine ||
      hideBubbles
    ) {
      return null;
    }
    const exprK = companion.reactExpr || "idle";
    const m = MOOD_META[exprK] || MOOD_META.idle;
    return {
      name: companion.cfg.name,
      emoji: m.emoji || "",
      text: companion.reactLine,
      scared:
        (companion.scareLevel || 0) > 0.35 ||
        exprK === "fear" ||
        exprK === "fear2",
    };
  }

  return {
    inviteCompanion,
    dismissCompanion,
    companionStay,
    companionWaitHere,
    onPlayerBoardVehicle,
    onPlayerExitVehicle,
    notifyCompanionAudioEvent,
    getCompanion: (): NpcRecord | null => companion,
    getCompanionShirtColor,
    getCompanionWho,
    updateCompanionPerFrame,
    stepRidingBeforeCull,
    stepCompanionMovement,
    buildCompanionSubtitle,
  };
}
