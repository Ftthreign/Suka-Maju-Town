export interface WibTimeInfo {
  hour: number;
  clockStr: string;
  label: string;
  icon: string;
}

export interface SkyState {
  isNight: boolean;
  nightFactor: number;
  mistStrength: number;
  sunDir: { x: number; y: number; z: number };
}

export type WeatherMode = 0 | 1 | 2;

export interface CinematicState {
  weatherMode: WeatherMode;
  rainIntensity: number;
  wetness: number;
}
