export interface OutfitConfig {
  skin: string;
  skinSh: string;
  hair: string;
  shirt: string;
  shirtSh: string;
  pants: string;
  pantsSh: string;
  shoe: string | null;
  socks?: string;
  sandal?: string;
  hairStyle: string;
  tank?: boolean;
  towel?: boolean;
  cap?: string;
  logo?: string;
  cargo?: boolean;
  rollers?: string;
  daster?: string;
  peakCap?: string;
  epaulet?: string;
  badge?: string;
  mustache?: boolean;
  mustacheBig?: string;
  collar?: string;
  glasses?: boolean;
  batik?: boolean;
  caping?: boolean;
  beard?: string;
  sarong?: string;
  sarongB?: string;
  flower?: string;
  headband?: string;
  hijab?: string;
  hijabSh?: string;
  coat?: boolean;
  inner?: string;
  apron?: string;
  bowtie?: string;
  watch?: boolean;
  peci?: string;
  steto?: boolean;
}

export type ArmPose = [upperDeg: number, lowerDeg: number];

export interface ExpressionPreset {
  eyes?: string;
  brows?: string;
  mouth?: string;
  blush?: boolean;
  sweat?: boolean;
  tears?: boolean;
  armL?: ArmPose;
  armR?: ArmPose;
  lean?: number;
  look?: [number, number];
}

export interface PoseConfig {
  armL: ArmPose;
  armR: ArmPose;
}

export interface DrawCharState extends ExpressionPreset {
  scale?: number;
  cx?: number;
  baseY?: number;
  pose?: string;
  hold?: string;
  dir?: number;
  headTilt?: number;
  walk?: number;
  bob?: number;
  t?: number;
  chew?: boolean;
  blink?: boolean;
  [key: string]: unknown;
}
