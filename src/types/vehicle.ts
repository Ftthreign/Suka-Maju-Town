import type * as THREE from "three";

export type VehicleKind = "motor" | "car" | "pickup" | "angkot";

export interface VehicleDriveState {
  id: string;
  kind: VehicleKind;
  name: string;
  x: number;
  y: number;
  z: number;
  yaw: number;
  spd: number;
  kmh: number;
  drifting: boolean;
  headingX: number;
  headingZ: number;
  maxSpd: number;
}

export interface VehicleProfile {
  maxFwd: number;
  maxRev: number;
  accel: number;
  brake: number;
  drag: number;
  maxSteer: number;
  steerSpd: number;
  wheelbase: number;
  grip: number;
  driftGrip: number;
  rollGain: number;
  maxRoll: number;
  pitchAccel: number;
  pitchBrake: number;
  suspBounce: number;
  radius: number;
  camDist: number;
  camY: number;
  fpEye: [number, number, number];
}

export interface BuiltVehicleModel {
  g: THREE.Group;
  tiltG: THREE.Group;
  steerGroup: THREE.Group | null;
  steerWheel?: THREE.Group | null;
  steerPivots: THREE.Group[];
  wheels: THREE.Object3D[];
  kickstand: THREE.Object3D | null;
  npcRider: THREE.Group | null;
  dimasRider: THREE.Group;
  passengerSeat: THREE.Group;
  catSeat: THREE.Group;
  goatSeat: THREE.Group;
  passengerLocal: [number, number, number];
  hlMat: THREE.MeshBasicMaterial;
  tlMat: THREE.MeshBasicMaterial;
  drlMat?: THREE.MeshBasicMaterial;
  blinkerLMat: THREE.MeshBasicMaterial;
  blinkerRMat: THREE.MeshBasicMaterial;
  hlBeam: THREE.Object3D;
  beamMat: THREE.ShaderMaterial;
  hlOrigin: [number, number, number];
  beamLen: number;
  kind: VehicleKind;
  label: string;
  len: number;
  halfW: number;
  halfL: number;
}

export interface ScooterBuildOptions {
  npcJacket?: string;
  npcHelmet?: string;
}

export interface VehicleKit {
  makeScooter: (
    bikeCol?: string,
    opts?: ScooterBuildOptions,
  ) => BuiltVehicleModel;
  makeCar: (color?: string, isPickup?: boolean) => BuiltVehicleModel;
  makeAngkot: () => BuiltVehicleModel;
  matOf: (
    c: string,
    rough?: number,
    metal?: number,
  ) => THREE.MeshStandardMaterial;
}

export interface RouteSegment {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  dx: number;
  dz: number;
  len: number;
  startS: number;
  yaw: number;
}

export interface TrafficRoute {
  closed: boolean;
  segs: RouteSegment[];
  totalLen: number;
}

export interface TrafficVehicleInfo {
  tier: number;
  daytimeOnly?: boolean;
  route: TrafficRoute;
  startFrac: number;
  maxSpd: number;
  build: () => BuiltVehicleModel;
  built: BuiltVehicleModel;
  g: THREE.Group;
  group?: THREE.Group;
  wheels: THREE.Object3D[];
  len: number;
  kind: VehicleKind;
  s: number;
  x: number;
  z: number;
  yaw: number;
  dx: number;
  dz: number;
  spd: number;
  dir?: number;
  steer: number;
  roll: number;
  pitch: number;
  braking: boolean;
  taken: boolean;
  activeNow: boolean;
  stallTime: number;
}

export interface VehicleEntry extends BuiltVehicleModel {
  x: number;
  y: number;
  z: number;
  yaw: number;
  vx: number;
  vz: number;
  spd: number;
  steer: number;
  roll: number;
  pitch: number;
  drifting: boolean;
  braking: boolean;
  smoothThr?: number;
  source: "parked" | "traffic" | "taken";
  trafficRef: TrafficVehicleInfo | null;
  driven: boolean;
  profile: VehicleProfile;
}

export interface VehicleUpdateInput {
  throttle?: number;
  steer?: number;
  handbrake?: boolean;
  isFp?: boolean;
}

export interface VehicleTelemetry {
  x: number;
  y: number;
  z: number;
  yaw: number;
  spd: number;
  kmh: number;
  kind: VehicleKind;
  label: string;
  drifting: boolean;
  braking: boolean;
  roll: number;
  steer: number;
  profile: VehicleProfile;
}

export interface VehicleExitResult {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface VehicleManager {
  root: THREE.Group;
  list: VehicleEntry[];
  kit: VehicleKit;
  registerTrafficVehicles: (trafficList: TrafficVehicleInfo[]) => void;
  findNearest: (x: number, z: number, maxDist?: number) => VehicleEntry | null;
  isBlockedByParked: (x: number, z: number, footY?: number) => boolean;
  enterVehicle: (v: VehicleEntry | null) => boolean;
  exitVehicle: (
    blockedFn?: (x: number, z: number, footY?: number) => boolean,
  ) => VehicleExitResult | null;
  setPassenger: (shirtCol?: string | null, who?: string) => boolean;
  getPassengerWorldPos: () => { x: number; y: number; z: number } | null;
  getActive: () => VehicleEntry | null;
  update: (
    dt: number,
    t: number,
    input: VehicleUpdateInput,
    isNight: boolean,
    mistStrength?: number,
  ) => VehicleTelemetry | null;
}

export interface TrafficTrainState {
  z: number;
  dir: number;
  spd: number;
  maxSpd: number;
  stopTimer: number;
  stoppedThisPass: boolean;
  departHornFired: boolean;
  cooldownTimer: number;
  active: boolean;
  halfLen: number;
}

export interface TrafficManager {
  root: THREE.Group;
  vehicles: TrafficVehicleInfo[];
  train: TrafficTrainState;
  npcSpots: THREE.SpotLight[];
  update: (
    dt: number,
    t: number,
    playerPos: { x: number; z: number },
    isNight: boolean,
    hour?: number,
    mistStrength?: number,
    onTrainDepartHorn?: ((x: number, z: number, dir: number) => void) | null,
  ) => void;
  setTrainAt: (z: number, dir?: number) => void;
  getGateProg: () => number;
}
