import type * as THREE from "three";

export type TimePhase =
  | "subuh"
  | "rush"
  | "siang"
  | "sore"
  | "maghrib"
  | "malam"
  | "larut";

export type NpcTrait =
  | "strict"
  | "friendly"
  | "animal"
  | "elder"
  | "couple"
  | "merchant"
  | "debt"
  | "nightguard"
  | "kid";

export type NpcAiState =
  | "normal"
  | "flee"
  | "peek"
  | "return"
  | "commute_home"
  | "commute_work"
  | "companion"
  | "boarding"
  | "riding"
  | "wait_here";

export interface MoodMeta {
  emoji: string;
  border: string;
  nameCol: string;
}

export interface ReactionEntry {
  expr: string;
  line: string;
}

export interface NpcCommuteConfig {
  homeX: number;
  homeZ: number;
  toWork: [number, number];
  toHome: [number, number];
  toWorkLine: string;
  toHomeLine: string;
}

export interface NpcConfig {
  who: string;
  name: string;
  trait: NpcTrait;
  x?: number;
  z?: number;
  ax?: number;
  az?: number;
  bx?: number;
  bz?: number;
  speed?: number;
  scale?: number;
  hours?: Array<[number, number]>;
  commute?: NpcCommuteConfig;
  line?: string;
  lines?: Partial<Record<TimePhase, string>>;
}

export interface NpcRecord {
  kind: "resident" | "walker";
  cfg: NpcConfig;
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  sh: THREE.Mesh;
  canvas: HTMLCanvasElement;
  tex: THREE.CanvasTexture;
  bubble: THREE.Sprite;
  bubCanvas: HTMLCanvasElement;
  bubTex: THREE.CanvasTexture;
  sc: number;
  baseY: number;
  homeX: number;
  homeZ: number;
  phase: number;
  activeByTime: boolean;
  lastDrawKey: string;
  currentExpr: string;
  aiState: NpcAiState;
  hideX: number;
  hideZ: number;
  peekX: number;
  peekZ: number;
  path: Array<[number, number]> | null;
  pathIdx: number;
  goalX: number;
  goalZ: number;
  stuckTimer: number;
  fleeCd: number;
  peekToggleTimer: number;
  peekingOut: boolean;
  lastHideCol: unknown;
  stateTimer: number;
  reactTimer: number;
  reactExpr: string | null;
  reactLine: string;
  greetCount: number;
  jumpCount: number;
  jumpResetTimer: number;
  crowdTimer: number;
  bumpCooldown: number;
  greetedRecently: number;
  u: number;
  dir: number;
  pathLen: number;
  scareLevel?: number;
  ridingVeh?: boolean;
  waitX?: number;
  waitZ?: number;
  waitAbandonedSpoke?: boolean;
  socialTimer?: number;
  socialCd?: number;
  dodgeTimer?: number;
  dodgeCd?: number;
  dodgeX?: number;
  dodgeZ?: number;
  rainCd?: number;
  autoGreetCd?: number;
  walkPause?: number;
  roamActive?: boolean;
  roamX?: number;
  roamZ?: number;
  roamWait?: number;
}

export interface NpcUpdateContext {
  driving?: boolean;
  walking?: boolean;
  sprinting?: boolean;
  vehSpd?: number;
  vehDrifting?: boolean;
  passengerWorldPos?: { x: number; y: number; z: number } | null;
  horrorProx?: number;
  nearPlaceId?: string;
  weatherMode?: number;
  dialogOpen?: boolean;
}

export interface SubtitlePayload {
  name: string;
  emoji: string;
  text: string;
  scared: boolean;
}

export interface CompanionCheckInPayload {
  name: string;
  isHorror: boolean;
  scareLevel: number;
  question: string;
}

export interface NpcUpdateResult {
  idleCheckIn: CompanionCheckInPayload | null;
  companionBoardedNow: boolean;
  activeSubtitle: SubtitlePayload | null;
}

export interface NpcManager {
  group: THREE.Group;
  npcs: NpcRecord[];
  update: (
    dt: number,
    t: number,
    playerPos: { x: number; y: number; z: number; yaw?: number },
    cameraPos: THREE.Vector3,
    isNight: boolean,
    hideBubbles?: boolean,
    hour?: number,
    playerState?: NpcUpdateContext,
  ) => NpcUpdateResult;
  triggerEvent: (
    type: string,
    payload?: {
      x?: number;
      z?: number;
      radius?: number;
      targetName?: string;
    },
  ) => unknown;
  getNearestNPC: (
    px: number,
    pz: number,
    maxDist?: number,
  ) => NpcRecord | null;
  previewExpression: (
    name: string,
    exprKey: string,
    customLine?: string,
  ) => boolean;
  inviteCompanion: (npcRef: NpcRecord | null) => boolean;
  dismissCompanion: (
    silent?: boolean,
    dismountPos?: { x: number; z: number } | null,
  ) => NpcRecord | null;
  companionStay: (isHorror?: boolean) => void;
  companionWaitHere: (
    isHorror?: boolean,
    dismountPos?: { x: number; z: number } | null,
  ) => boolean;
  onPlayerBoardVehicle: (vehPos?: { x: number; z: number } | null) => void;
  onPlayerExitVehicle: (
    exitPos?: { x: number; z: number } | null,
    isHorror?: boolean,
  ) => void;
  notifyCompanionAudioEvent: (eventType: string, isNightNow?: boolean) => boolean;
  getCompanion: () => NpcRecord | null;
  getCompanionShirtColor: () => string;
  getCompanionWho: () => string;
}
