export interface DroneCamConfig {
  pos: [number, number, number];
  look: [number, number, number];
}

export interface DebugHooks {
  me?: unknown;
  town?: unknown;
  renderer?: unknown;
  npcs?: unknown;
  vehicles?: unknown;
  traffic?: unknown;
  cinematic?: unknown;
  atmosphere?: unknown;
  audio?: unknown;
  jump?: () => void;
  greetNearest?: () => void;
  setTestHour?: (hour: number | null | undefined) => void;
  setWeather?: (mode: number) => void;
  triggerLightning?: () => void;
  toggleCinema?: () => void;
  toggleRide?: () => void;
  setDroneCam?: (cfg: DroneCamConfig | null) => void;
  setTrainAt?: (z: number, dir?: number) => void;
  enterInterior?: (id: string) => void;
  exitInterior?: () => void;
  teleport?: (id: string) => void;
}

declare global {
  interface Window {
    ready?: boolean;
    __PLAYWRIGHT__?: boolean;
    __SUKAMAJU_DEBUG__?: DebugHooks;
  }
}

export function isDebugEnabled(): boolean {
  if (import.meta.env.DEV) return true;
  if (typeof window === 'undefined') return false;
  if (window.__PLAYWRIGHT__) return true;
  const params = new URLSearchParams(window.location.search);
  return params.get('debug') === '1';
}

/**
 * Expose engine debug/cinematography hooks on `window` ONLY in DEV, Playwright, or `?debug=1`.
 * Keeps production builds clean and prevents arbitrary console tampering by default.
 */
export function registerDebugHooks(hooks: DebugHooks): () => void {
  if (typeof window === 'undefined' || !isDebugEnabled()) {
    return () => {};
  }

  const win = window as unknown as Record<string, unknown>;
  const attachedKeys: string[] = [];

  window.__SUKAMAJU_DEBUG__ = hooks;
  for (const [key, value] of Object.entries(hooks)) {
    if (value !== undefined) {
      win[key] = value;
      attachedKeys.push(key);
    }
  }

  return () => {
    delete window.__SUKAMAJU_DEBUG__;
    for (const key of attachedKeys) {
      delete win[key];
    }
  };
}
