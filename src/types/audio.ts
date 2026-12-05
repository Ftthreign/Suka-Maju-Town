export type LoopSfxKey =
  | 'ambience_day'
  | 'ambience_night'
  | 'river'
  | 'rain_light'
  | 'rain_heavy'
  | 'fan_indoor'
  | 'train_pass'
  | 'rail_bell'
  | 'hollow_wind'
  | 'engine_motor'
  | 'engine_motor_rev'
  | 'engine_car'
  | 'engine_angkot'
  | 'drift';

export type OneShotSfxKey =
  | 'start_motor'
  | 'start_angkot'
  | 'horn_angkot'
  | 'start_car'
  | 'start_car_alt'
  | 'lamp_flicker'
  | 'thunder_clap'
  | 'train_honk'
  | 'rooster'
  | 'birds'
  | 'owl'
  | 'cat'
  | 'whispering_lady'
  | 'crying_lady'
  | 'ghost_laugh'
  | 'crack_branch'
  | 'door'
  | 'greet'
  | 'npc_happy'
  | 'npc_angry'
  | 'npc_scared';

export type SfxKey = LoopSfxKey | OneShotSfxKey | (string & {});

export interface HorrorZone {
  name: string;
  x: number;
  z: number;
  radius: number;
}
