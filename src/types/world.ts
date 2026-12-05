import type * as THREE from "three";
import type { MaterialLib } from "@/engine/materials";

export type RoadKind = "raya" | "jalan" | "gang" | "tanah";

export type RoadTuple = readonly [
  name: string,
  x1: number,
  z1: number,
  x2: number,
  z2: number,
  width: number,
  kind: RoadKind,
];

export interface PlaceViewPoint {
  x: number;
  z: number;
  lookX: number;
  lookZ: number;
  pitch?: number;
}

export interface Place {
  id: string;
  name: string;
  kind: string;
  x: number;
  z: number;
  w: number;
  d: number;
  h?: number;
  face?: number;
  color?: string;
  roof?: "flat" | "gable";
  roofColor?: string;
  sign?: string;
  signColor?: string;
  glassFront?: boolean;
  awningColor?: string;
  apronToZ?: number;
  apronToX?: number;
  schoolYard?: boolean;
  stripeColors?: string[];
  atm?: boolean;
  mailbox?: boolean;
  wartegDetail?: boolean;
  ojek?: boolean;
  porch?: boolean;
  flag?: boolean;
  cross?: boolean;
  crossColor?: string;
  floors?: number;
  kosDetail?: boolean;
  desc: string;
  ide: string;
  _ry?: number;
  _wx?: number;
  _wz?: number;
  _view?: PlaceViewPoint;
  _photoCam?: {
    x: number;
    y: number;
    z: number;
    lookX: number;
    lookZ: number;
  };
}

/**
 * [x1, z1, x2, z2, maxY, minY]
 * maxY = 99 for full-height walls/poles/trees; minY for elevated balcony railings!
 */
export type ColliderTuple = [
  x1: number,
  z1: number,
  x2: number,
  z2: number,
  maxY: number,
  minY: number,
];

export interface SurfaceRamp {
  axis: "x" | "z";
  a: number;
  b: number;
  y1: number;
  y2: number;
}

export interface SurfaceRect {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  y: number;
  stair?: boolean;
  ramp?: SurfaceRamp;
}

export interface LampInfo {
  x: number;
  y: number;
  z: number;
  bulb?: THREE.Mesh;
  isTpu?: boolean;
  color?: string;
  range?: number;
  isBeacon?: boolean;
}

export interface CrossingGateInfo {
  arm: THREE.Group;
  side: number;
}

export interface CrossingLightInfo {
  mat: THREE.MeshBasicMaterial;
  phase: number;
}

export interface WaterStreakInfo {
  mesh: THREE.Mesh;
  baseX: number;
  speed: number;
  phase: number;
}

export interface NightLightEntry {
  light: THREE.PointLight;
  maxI: number;
}

export interface NeonMatEntry {
  mat: THREE.MeshStandardMaterial;
  dayI: number;
  nightI: number;
}

export interface TownBuildOptions {
  x?: number;
  z?: number;
  mats?: MaterialLib | null;
}

export type MaterialLibrary = MaterialLib;

export interface TownInstance {
  root: THREE.Group;
  colliders: ColliderTuple[];
  addCol: (
    cx: number,
    cz: number,
    w: number,
    d: number,
    maxY?: number,
    minY?: number,
  ) => number;
  addLocalCol: (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
    w: number,
    d: number,
    maxY?: number,
    minY?: number,
  ) => void;
  surfaces: SurfaceRect[];
  addSurface: (
    x: number,
    z: number,
    w: number,
    d: number,
    topY: number,
    extra?: Partial<SurfaceRect> | boolean | null,
  ) => void;
  getSurfaceY: (x: number, z: number, maxY?: number) => number;
  hasHighStep: (x: number, z: number, footY: number, stepMax?: number) => boolean;
  setNight: (n: number | boolean) => void;
  updateProximityLights: (
    px: number,
    pz: number,
    nightFactor: number,
    time?: number,
  ) => void;
  mergeStaticChunks: (targetRoot: THREE.Object3D, chunkSize?: number) => void;
  lampBulbs: THREE.Mesh[];
  lampInfos: LampInfo[];
  waterStreaks: WaterStreakInfo[];
  crossingGates: CrossingGateInfo[];
  crossingLights: CrossingLightInfo[];
  overlapsAny: (x1: number, z1: number, x2OrR: number, z2?: number) => boolean;
}
