import type { SfxKey } from '@/types/audio';

export const FILE_ALIASES: Record<string, SfxKey> = {
  'motor engine': 'engine_motor',
  'motor ngegas': 'engine_motor_rev',
  'motor-engine-start-1.5scond': 'start_motor',
  'angkot engine idle': 'engine_angkot',
  'angkot engine start': 'start_angkot',
  'angkot honk': 'horn_angkot',
  'mobil akselerasi': 'engine_car',
  'car-engine-start-1scond': 'start_car',
  'car engine start': 'start_car_alt',
  'car drift': 'drift',
  'lampu per kedipan': 'lamp_flicker',
  'light rain': 'rain_light',
  'heavy rain with thunder': 'rain_heavy',
  'thunder clap': 'thunder_clap',
  river: 'river',
  'jangkrik-malam': 'ambience_night',
  'hollow wind': 'hollow_wind',
  'train pass': 'train_pass',
  'train honk mau berangkat': 'train_honk',
  'suara palang kereta': 'rail_bell',
  'ayam-kokok': 'rooster',
  'burung-pagi': 'birds',
  'burung-hantu': 'owl',
  'kucing-meong': 'cat',
  'whispering lady': 'whispering_lady',
  'crying lady': 'crying_lady',
  'ghost breath laugh': 'ghost_laugh',
  'crack branch': 'crack_branch',
  door: 'door',
  greetings: 'greet',
};

export const LOOP_KEYS = new Set<SfxKey>([
  'ambience_day',
  'ambience_night',
  'river',
  'rain_light',
  'rain_heavy',
  'fan_indoor',
  'train_pass',
  'rail_bell',
  'hollow_wind',
  'engine_motor',
  'engine_motor_rev',
  'engine_car',
  'engine_angkot',
  'drift',
]);

export const MUFFLE_KEYS = new Set<SfxKey>([
  'ambience_day',
  'ambience_night',
  'rain_light',
  'rain_heavy',
  'hollow_wind',
]);

/**
 * Load SFX file list from static manifest.json (no runtime /api/sfx-list server needed).
 * Explicitly checks `res.ok` so 404/500 responses are handled cleanly instead of silently failing.
 */
export async function fetchSfxManifest(baseUrl = '/assets/sfx'): Promise<string[]> {
  try {
    const res = await fetch(`${baseUrl}/manifest.json`);
    if (!res.ok) {
      throw new Error(`SFX manifest HTTP ${res.status}`);
    }
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return [];
    return data.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}
