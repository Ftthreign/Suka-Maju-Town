import * as THREE from "three";
import type { MaterialLib } from "@/engine/materials";
import { createVehicleKit } from "@/entities/vehicles/vehicleKit";
import type {
  BuiltVehicleModel,
  TrafficVehicleInfo,
  VehicleEntry,
  VehicleExitResult,
  VehicleKind,
  VehicleKit,
  VehicleManager,
  VehicleProfile,
  VehicleTelemetry,
  VehicleUpdateInput,
} from "@/types/vehicle";
import type { TownInstance } from "@/types/world";

const PROFILES: Record<VehicleKind, VehicleProfile> = {
  motor: {
    maxFwd: 16.66,
    maxRev: 2.6,
    accel: 6.2,
    brake: 14.5,
    drag: 2.8,
    maxSteer: 0.48,
    steerSpd: 3.6,
    wheelbase: 1.28,
    grip: 11.5,
    driftGrip: 4.8,
    rollGain: 0.42,
    maxRoll: 0.34,
    pitchAccel: -0.036,
    pitchBrake: 0.068,
    suspBounce: 0.01,
    radius: 0.56,
    camDist: 3.55,
    camY: 1.82,
    fpEye: [0, 1.58, -0.05],
  },
  car: {
    maxFwd: 16.66,
    maxRev: 6.2,
    accel: 5.8,
    brake: 14.0,
    drag: 2.2,
    maxSteer: 0.46,
    steerSpd: 3.2,
    wheelbase: 2.38,
    grip: 8.6,
    driftGrip: 2.3,
    rollGain: -0.22,
    maxRoll: 0.14,
    pitchAccel: -0.028,
    pitchBrake: 0.048,
    suspBounce: 0.014,
    radius: 1.2,
    camDist: 5.5,
    camY: 2.32,
    fpEye: [0.38, 1.32, -0.02],
  },
  pickup: {
    maxFwd: 15.8,
    maxRev: 5.8,
    accel: 5.2,
    brake: 13.0,
    drag: 2.3,
    maxSteer: 0.44,
    steerSpd: 3.0,
    wheelbase: 2.42,
    grip: 8.0,
    driftGrip: 2.1,
    rollGain: -0.24,
    maxRoll: 0.15,
    pitchAccel: -0.032,
    pitchBrake: 0.052,
    suspBounce: 0.018,
    radius: 1.22,
    camDist: 5.8,
    camY: 2.42,
    fpEye: [0.38, 1.41, 0.72],
  },
  angkot: {
    maxFwd: 14.4,
    maxRev: 5.2,
    accel: 4.8,
    brake: 11.8,
    drag: 2.4,
    maxSteer: 0.42,
    steerSpd: 2.8,
    wheelbase: 2.58,
    grip: 7.4,
    driftGrip: 3.0,
    rollGain: -0.34,
    maxRoll: 0.18,
    pitchAccel: -0.036,
    pitchBrake: 0.062,
    suspBounce: 0.03,
    radius: 1.28,
    camDist: 6.3,
    camY: 2.7,
    fpEye: [0.42, 1.63, 1.02],
  },
};

/**
 * Drivable parked & hijacked vehicles manager with differentiated vehicle physics.
 */
export function buildVehicles(
  scene: THREE.Scene,
  town: Pick<TownInstance, "colliders" | "getSurfaceY" | "hasHighStep"> | null,
  mats: MaterialLib | null = null,
  kit: VehicleKit | null = null,
): VehicleManager {
  const vkit = kit || createVehicleKit(mats);
  const root = new THREE.Group();
  scene.add(root);

  const list: VehicleEntry[] = [];

  function registerVehicle(
    built: BuiltVehicleModel,
    x: number,
    z: number,
    yaw: number,
    source: "parked" | "traffic" | "taken" = "parked",
    trafficRef: TrafficVehicleInfo | null = null,
  ): VehicleEntry {
    const y = town?.getSurfaceY ? town.getSurfaceY(x, z, 2.5) : 0.05;
    built.g.position.set(x, y, z);
    built.g.rotation.y = yaw;
    if (source === "parked") root.add(built.g);
    const entry: VehicleEntry = {
      ...built,
      x,
      y,
      z,
      yaw,
      vx: 0,
      vz: 0,
      spd: 0,
      steer: 0,
      roll: built.kind === "motor" && source === "parked" ? 0.12 : 0,
      pitch: 0,
      drifting: false,
      braking: false,
      source,
      trafficRef,
      driven: false,
      profile: PROFILES[built.kind] || PROFILES.car,
    };
    if (entry.kind === "motor" && source === "parked") {
      entry.tiltG.rotation.z = 0.12;
      if (entry.kickstand) entry.kickstand.visible = true;
    }
    list.push(entry);
    return entry;
  }

  const parkedBikes: Array<[number, number, number, string]> = [
    [-39.8, 42.7, 0.3, "#2f4fa8"],
    [-41.0, 42.7, 0.18, "#d8453a"],
    [-22.6, 37.1, 2.8, "#22242c"],
    [-21.4, 37.1, 3.0, "#f3efe4"],
    [-77.2, 43.8, 0.15, "#d8453a"],
    [-75.9, 43.8, -0.1, "#2f9e5a"],
    [-70.8, 43.8, 0.25, "#2f4fa8"],
    [-17.4, 7.6, 0.18, "#f3efe4"],
    [-18.8, 7.6, -0.15, "#d8453a"],
    [25.2, 7.5, 0.15, "#22242c"],
    [26.6, 7.5, 0.1, "#2f4fa8"],
    [28.0, 7.5, -0.12, "#f4b942"],
    [-49.5, -6.7, 2.9, "#2f9e5a"],
    [-43.0, -6.7, 3.1, "#d8453a"],
  ];
  for (const [x, z, ry, col] of parkedBikes) {
    registerVehicle(vkit.makeScooter(col), x, z, ry, "parked");
  }

  for (let i = 0; i < 3; i++) {
    registerVehicle(
      vkit.makeAngkot(),
      101.0 + i * 5.8,
      28.4,
      Math.PI + 0.48,
      "parked",
    );
  }

  registerVehicle(vkit.makeCar("#2f78c4", false), 51.8, 11.8, Math.PI, "parked");
  registerVehicle(
    vkit.makeCar("#f3efe4", true),
    72.6,
    -14.5,
    Math.PI,
    "parked",
  );

  const smokeTex = (() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const x = c.getContext("2d");
    if (x) {
      const g = x.createRadialGradient(32, 32, 4, 32, 32, 30);
      g.addColorStop(0, "rgba(235,238,244,0.65)");
      g.addColorStop(1, "rgba(235,238,244,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  const smokePool: Array<{
    sp: THREE.Sprite;
    life: number;
    vx: number;
    vy: number;
    vz: number;
  }> = [];
  for (let i = 0; i < 24; i++) {
    const sm = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: smokeTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    sm.visible = false;
    root.add(sm);
    smokePool.push({ sp: sm, life: 0, vx: 0, vy: 0, vz: 0 });
  }
  let smokeIdx = 0;
  let smokeTimer = 0;
  function spawnSmoke(x: number, y: number, z: number) {
    const p = smokePool[smokeIdx++ % smokePool.length];
    p.sp.position.set(x, y + 0.18, z);
    p.sp.scale.set(0.55, 0.55, 1);
    p.sp.material.opacity = 0.55;
    p.sp.visible = true;
    p.life = 0.55;
    p.vx = (Math.random() - 0.5) * 0.6;
    p.vy = 0.7 + Math.random() * 0.4;
    p.vz = (Math.random() - 0.5) * 0.6;
  }

  let active: VehicleEntry | null = null;

  function registerTrafficVehicles(trafficList: TrafficVehicleInfo[]): void {
    for (const tv of trafficList) {
      if (!tv.built) continue;
      registerVehicle(
        tv.built,
        tv.g.position.x,
        tv.g.position.z,
        tv.g.rotation.y,
        "traffic",
        tv,
      );
    }
  }

  function syncTrafficPositions() {
    for (const v of list) {
      if (v.source === "traffic" && v.trafficRef && !v.driven) {
        v.x = v.trafficRef.g.position.x;
        v.y = v.trafficRef.g.position.y;
        v.z = v.trafficRef.g.position.z;
        v.yaw = v.trafficRef.g.rotation.y;
        v.spd = v.trafficRef.spd * (v.trafficRef.dir ?? 1);
      }
    }
  }

  function findNearest(x: number, z: number, maxDist = 3.8): VehicleEntry | null {
    syncTrafficPositions();
    let best: VehicleEntry | null = null;
    let bd = maxDist;
    for (const v of list) {
      if (v === active) continue;
      if (v.source === "traffic" && v.trafficRef && !v.trafficRef.activeNow)
        continue;
      const d =
        Math.hypot(v.x - x, v.z - z) - (v.kind === "motor" ? 0.2 : 0.8);
      if (d < bd) {
        bd = d;
        best = v;
      }
    }
    return best;
  }

  function isBlockedByParked(x: number, z: number, footY = 0): boolean {
    if (footY > 1.05) return false;
    for (const v of list) {
      if (v === active || v.source === "traffic") continue;
      const dx = x - v.x;
      const dz = z - v.z;
      if (Math.abs(dx) > 2.8 || Math.abs(dz) > 2.8) continue;
      const c = Math.cos(-v.yaw);
      const s = Math.sin(-v.yaw);
      const lx = dx * c + dz * s;
      const lz = -dx * s + dz * c;
      if (Math.abs(lx) < v.halfW + 0.25 && Math.abs(lz) < v.halfL + 0.25)
        return true;
    }
    return false;
  }

  function enterVehicle(v: VehicleEntry | null): boolean {
    if (!v || active) return false;
    syncTrafficPositions();
    if (v.source === "traffic" && v.trafficRef) {
      v.trafficRef.taken = true;
      v.source = "taken";
      v.spd = 0;
      v.vx = 0;
      v.vz = 0;
      if (v.npcRider) v.npcRider.visible = false;
    }
    active = v;
    v.driven = true;
    v.vx = 0;
    v.vz = 0;
    v.spd = 0;
    v.steer = 0;
    if (v.kickstand) v.kickstand.visible = false;
    if (v.dimasRider) v.dimasRider.visible = true;
    return true;
  }

  function exitVehicle(
    blockedFn?: (x: number, z: number, footY?: number) => boolean,
  ): VehicleExitResult | null {
    if (!active) return null;
    const v = active;
    v.driven = false;
    v.spd = 0;
    v.vx = 0;
    v.vz = 0;
    v.drifting = false;
    v.braking = false;
    if (v.dimasRider) v.dimasRider.visible = false;
    if (v.passengerSeat) v.passengerSeat.visible = false;
    if (v.catSeat) v.catSeat.visible = false;
    if (v.goatSeat) v.goatSeat.visible = false;
    if (v.kind === "motor") {
      v.roll = 0.12;
      v.pitch = 0;
      v.tiltG.rotation.set(0, 0, 0.12);
      if (v.kickstand) v.kickstand.visible = true;
    } else {
      v.roll = 0;
      v.pitch = 0;
      v.tiltG.rotation.set(0, 0, 0);
    }
    active = null;
    const sideDist = v.halfW + 1.05;
    const candidates: Array<[number, number]> = [
      [v.x + Math.cos(v.yaw) * sideDist, v.z - Math.sin(v.yaw) * sideDist],
      [v.x - Math.cos(v.yaw) * sideDist, v.z + Math.sin(v.yaw) * sideDist],
      [
        v.x - Math.sin(v.yaw) * (v.halfL + 1.0),
        v.z - Math.cos(v.yaw) * (v.halfL + 1.0),
      ],
      [v.x, v.z],
    ];
    for (const [ex, ez] of candidates) {
      if (!blockedFn || !blockedFn(ex, ez, v.y)) {
        return {
          x: ex,
          y: town ? town.getSurfaceY(ex, ez, v.y + 0.6) : v.y,
          z: ez,
          yaw: v.yaw + Math.PI,
        };
      }
    }
    return { x: v.x, y: v.y, z: v.z, yaw: v.yaw + Math.PI };
  }

  function vehicleBlocked(
    nx: number,
    nz: number,
    yaw: number,
    v: VehicleEntry,
  ): boolean {
    if (nx < -184 || nx > 168 || nz < -164 || nz > 164) return true;
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const r = v.profile.radius * 0.78;
    const checks: Array<[number, number]> =
      v.kind === "motor"
        ? [
            [nx + sinY * 0.66, nz + cosY * 0.66],
            [nx - sinY * 0.56, nz - cosY * 0.56],
          ]
        : [
            [nx + sinY * 1.18, nz + cosY * 1.18],
            [nx, nz],
            [nx - sinY * 1.15, nz - cosY * 1.15],
          ];
    for (const [cx, cz] of checks) {
      if (town?.colliders) {
        for (let i = 0; i < town.colliders.length; i++) {
          const [a, b, c, d, maxY] = town.colliders[i];
          if (maxY !== undefined && maxY < 0.4) continue;
          if (cx > a - r && cx < c + r && cz > b - r && cz < d + r)
            return true;
        }
      }
      if (town?.hasHighStep?.(cx, cz, v.y, 0.36)) return true;
      for (const o of list) {
        if (o === v || o.source === "traffic") continue;
        if (Math.hypot(cx - o.x, cz - o.z) < r + o.halfW * 0.85) return true;
      }
    }
    return false;
  }

  const headSpot = new THREE.SpotLight(
    "#fff0c4",
    0,
    28,
    Math.PI / 4.8,
    0.7,
    1.45,
  );
  scene.add(headSpot);
  scene.add(headSpot.target);

  function measureBeamClip(
    ox: number,
    oz: number,
    dx: number,
    dz: number,
    maxLen: number,
  ): number {
    if (!town || !town.colliders) return maxLen;
    for (let d = 0.4; d <= maxLen; d += 0.35) {
      const px = ox + dx * d;
      const pz = oz + dz * d;
      for (const [a, b, c, dd, maxY] of town.colliders) {
        if ((maxY === undefined ? 99 : maxY) < 0.8) continue;
        if (px > a && px < c && pz > b && pz < dd)
          return Math.max(0.25, d - 0.1);
      }
    }
    return maxLen;
  }

  function update(
    dt: number,
    t: number,
    input: VehicleUpdateInput,
    isNight: boolean,
    mistStrength = 0,
  ): VehicleTelemetry | null {
    for (const p of smokePool) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.sp.visible = false;
        continue;
      }
      p.sp.position.x += p.vx * dt;
      p.sp.position.y += p.vy * dt;
      p.sp.position.z += p.vz * dt;
      const sc = 0.55 + (0.55 - p.life) * 2.2;
      p.sp.scale.set(sc, sc, 1);
      p.sp.material.opacity = (p.life / 0.55) * 0.45;
    }

    const blinkOn = Math.floor(t * 5.2) % 2 === 0;
    const beamOpacity = isNight ? 0.14 + mistStrength * 0.14 : 0;

    for (const v of list) {
      if (v.source === "traffic" && !v.driven) continue;
      if (v.driven) {
        if (v.hlMat) {
          if (isNight) v.hlMat.color.setRGB(1.65, 1.52, 1.15);
          else v.hlMat.color.set("#e2ddc4");
        }
        if (v.drlMat) v.drlMat.color.set(isNight ? "#eefaff" : "#d2dde6");
        if (v.tlMat) {
          if (v.braking) v.tlMat.color.setRGB(1.85, 0.18, 0.16);
          else if (isNight) v.tlMat.color.setRGB(1.25, 0.16, 0.15);
          else v.tlMat.color.set("#7a2426");
        }
        if (v.hlBeam) {
          const showBeam = isNight;
          v.hlBeam.visible = showBeam;
          if (showBeam && v.beamMat && v.beamMat.uniforms) {
            v.beamMat.uniforms.uOpacity.value = beamOpacity;
            const fwdX = Math.sin(v.yaw);
            const fwdZ = Math.cos(v.yaw);
            const [, , hlZ] = v.hlOrigin || [0, 0.78, v.halfL];
            const clip = measureBeamClip(
              v.x + fwdX * hlZ,
              v.z + fwdZ * hlZ,
              fwdX,
              fwdZ,
              v.beamLen || 6.2,
            );
            v.hlBeam.scale.z = Math.max(0.06, clip / (v.beamLen || 6.2));
          }
        }
        if (v.blinkerLMat && v.blinkerRMat) {
          const leftOn = v.steer > 0.08 && blinkOn;
          const rightOn = v.steer < -0.08 && blinkOn;
          v.blinkerLMat.color.setRGB(
            leftOn ? 1.9 : 0.35,
            leftOn ? 1.15 : 0.22,
            leftOn ? 0.08 : 0.06,
          );
          v.blinkerRMat.color.setRGB(
            rightOn ? 1.9 : 0.35,
            rightOn ? 1.15 : 0.22,
            rightOn ? 0.08 : 0.06,
          );
        }
      } else {
        if (v.hlMat) v.hlMat.color.set("#767d8a");
        if (v.drlMat) v.drlMat.color.set("#6d7480");
        if (v.tlMat) v.tlMat.color.set("#4c181a");
        if (v.hlBeam) v.hlBeam.visible = false;
        if (v.blinkerLMat) v.blinkerLMat.color.set("#543410");
        if (v.blinkerRMat) v.blinkerRMat.color.set("#543410");
      }
    }

    if (!active) {
      headSpot.intensity = 0;
      return null;
    }

    const v = active;
    const P = v.profile;
    const rawThrottle = input.throttle || 0;
    const steerIn = input.steer || 0;
    const handbrake = !!input.handbrake;
    if (v.smoothThr === undefined) v.smoothThr = 0;
    const thrRate = rawThrottle > 0.05 ? 3.8 : 9.0;
    v.smoothThr += (rawThrottle - v.smoothThr) * Math.min(1, dt * thrRate);
    const throttle =
      Math.abs(rawThrottle) < 0.05 && Math.abs(v.smoothThr) < 0.04
        ? 0
        : v.smoothThr;

    const speedMag = Math.hypot(v.vx, v.vz);
    const speedFactor =
      1 / (1 + speedMag * (v.kind === "motor" ? 0.045 : 0.055));
    const targetSteer = steerIn * P.maxSteer * speedFactor;
    v.steer +=
      (targetSteer - v.steer) *
      Math.min(1, dt * (steerIn ? P.steerSpd : P.steerSpd * 1.9));

    const fwdX = Math.sin(v.yaw);
    const fwdZ = Math.cos(v.yaw);
    const rightX = Math.cos(v.yaw);
    const rightZ = -Math.sin(v.yaw);
    let vFwd = v.vx * fwdX + v.vz * fwdZ;
    let vLat = v.vx * rightX + v.vz * rightZ;

    let accelCmd = 0;
    v.braking = false;
    if (handbrake && Math.abs(vFwd) > 0.5) {
      v.braking = true;
      accelCmd =
        -Math.sign(vFwd) * P.brake * (v.kind === "motor" ? 0.85 : 0.52);
    } else if (throttle > 0.05) {
      if (vFwd < -0.5) {
        v.braking = true;
        accelCmd = P.brake;
      } else
        accelCmd =
          throttle * P.accel * (1 - Math.max(0, vFwd) / (P.maxFwd * 1.15));
    } else if (throttle < -0.05) {
      if (vFwd > 0.5) {
        v.braking = true;
        accelCmd = -P.brake;
      } else accelCmd = throttle * (P.accel * 0.65);
    } else {
      const dragDecel = Math.sign(vFwd) * Math.min(Math.abs(vFwd), P.drag * dt);
      vFwd -= dragDecel;
    }

    vFwd += accelCmd * dt;
    vFwd = Math.max(-P.maxRev, Math.min(P.maxFwd, vFwd));
    if (Math.abs(vFwd) < 0.06 && Math.abs(throttle) < 0.05) vFwd = 0;

    const isDrifting =
      handbrake && Math.abs(vFwd) > 5.5 && Math.abs(steerIn) > 0.15;
    v.drifting = isDrifting;
    const latGrip = isDrifting ? P.driftGrip : P.grip;
    const yawRate =
      (vFwd / P.wheelbase) * Math.tan(v.steer) * (isDrifting ? 1.42 : 1.0);
    v.yaw += yawRate * dt;

    const nFwdX = Math.sin(v.yaw);
    const nFwdZ = Math.cos(v.yaw);
    const nRightX = Math.cos(v.yaw);
    const nRightZ = -Math.sin(v.yaw);
    vLat += -vFwd * yawRate * (isDrifting ? 0.38 : 0.06) * dt;
    vLat *= Math.exp(-latGrip * dt);

    v.vx = nFwdX * vFwd + nRightX * vLat;
    v.vz = nFwdZ * vFwd + nRightZ * vLat;
    v.spd = vFwd;

    const nx = v.x + v.vx * dt;
    const nz = v.z + v.vz * dt;
    if (!vehicleBlocked(nx, nz, v.yaw, v)) {
      v.x = nx;
      v.z = nz;
    } else if (!vehicleBlocked(nx, v.z, v.yaw, v)) {
      v.x = nx;
      v.vz *= -0.15;
      v.vx *= 0.72;
    } else if (!vehicleBlocked(v.x, nz, v.yaw, v)) {
      v.z = nz;
      v.vx *= -0.15;
      v.vz *= 0.72;
    } else {
      v.vx *= -0.22;
      v.vz *= -0.22;
      v.spd *= -0.22;
    }

    const halfWB = P.wheelbase * 0.5;
    const yFront = town
      ? town.getSurfaceY(v.x + nFwdX * halfWB, v.z + nFwdZ * halfWB, v.y + 0.55)
      : 0.07;
    const yRear = town
      ? town.getSurfaceY(v.x - nFwdX * halfWB, v.z - nFwdZ * halfWB, v.y + 0.55)
      : 0.07;
    const targetY = (yFront + yRear) * 0.5;
    v.y += (targetY - v.y) * Math.min(1, dt * 18);
    const slopePitch = Math.atan2(yRear - yFront, P.wheelbase);

    const latAccel = vFwd * yawRate;
    const targetRoll = Math.max(
      -P.maxRoll,
      Math.min(P.maxRoll, -latAccel * P.rollGain * 0.055),
    );
    v.roll +=
      (targetRoll - v.roll) *
      Math.min(1, dt * (v.kind === "motor" ? 8.5 : 6.0));

    const dynPitch = v.braking
      ? P.pitchBrake * Math.min(1, Math.abs(vFwd) / 8)
      : throttle > 0.1
        ? P.pitchAccel * Math.min(1, Math.abs(vFwd) / 10 + 0.3)
        : 0;
    v.pitch += (slopePitch + dynPitch - v.pitch) * Math.min(1, dt * 10);
    const bounceY =
      Math.sin(t * (10 + speedMag * 0.8)) *
      P.suspBounce *
      Math.min(1, speedMag / 10);

    v.g.position.set(v.x, v.y, v.z);
    v.g.rotation.y = v.yaw;
    v.tiltG.position.y = Math.max(0, bounceY);
    v.tiltG.rotation.z = v.roll;
    v.tiltG.rotation.x = v.pitch;

    if (v.dimasRider) v.dimasRider.visible = !input.isFp;
    const wheelRadius = v.kind === "motor" ? 0.28 : 0.35;
    for (const wh of v.wheels) wh.rotation.x += (vFwd / wheelRadius) * dt;
    if (v.steerGroup) v.steerGroup.rotation.y = v.steer * 0.95;
    if (v.steerWheel) v.steerWheel.rotation.z = v.steer * 2.4;
    for (const pv of v.steerPivots) pv.rotation.y = v.steer;

    if (
      v.catSeat &&
      v.catSeat.visible &&
      v.catSeat.userData &&
      v.catSeat.userData.tailPivot
    ) {
      (v.catSeat.userData.tailPivot as THREE.Object3D).rotation.z =
        Math.sin(t * 5.2) * 0.28;
    }

    if (isDrifting) {
      smokeTimer -= dt;
      if (smokeTimer <= 0) {
        smokeTimer = 0.045;
        const rx = v.x - nFwdX * (v.halfL * 0.72);
        const rz = v.z - nFwdZ * (v.halfL * 0.72);
        if (v.kind === "motor") {
          spawnSmoke(rx, v.y, rz);
        } else {
          spawnSmoke(rx + nRightX * 0.75, v.y, rz + nRightZ * 0.75);
          spawnSmoke(rx - nRightX * 0.75, v.y, rz - nRightZ * 0.75);
        }
      }
    }

    if (isNight) {
      const [, hlY, hlZ] = v.hlOrigin || [0, 0.8, v.halfL];
      const ox = v.x + nFwdX * hlZ;
      const oy = v.y + hlY;
      const oz = v.z + nFwdZ * hlZ;
      const beamDist = 11.0;
      const pitchDown = 0.08;
      headSpot.intensity = 12.5;
      headSpot.position.set(ox, oy, oz);
      headSpot.target.position.set(
        ox + nFwdX * beamDist,
        oy - beamDist * Math.sin(pitchDown),
        oz + nFwdZ * beamDist,
      );
    } else {
      headSpot.intensity = 0;
    }

    return {
      x: v.x,
      y: v.y,
      z: v.z,
      yaw: v.yaw,
      spd: v.spd,
      kmh: Math.min(60, Math.round(Math.abs(v.spd) * 3.6)),
      kind: v.kind,
      label: v.label,
      drifting: v.drifting,
      braking: v.braking,
      roll: v.roll,
      steer: v.steer,
      profile: P,
    };
  }

  function setPassenger(
    shirtCol: string | null = null,
    who = "human",
  ): boolean {
    if (!active) return false;
    if (active.passengerSeat) active.passengerSeat.visible = false;
    if (active.catSeat) active.catSeat.visible = false;
    if (active.goatSeat) active.goatSeat.visible = false;
    if (!shirtCol) return true;
    if (who === "kucing" && active.catSeat) {
      active.catSeat.visible = true;
      const furMat = active.catSeat.userData?.furMat as
        | THREE.MeshStandardMaterial
        | undefined;
      if (furMat) furMat.color.set(shirtCol);
      return true;
    }
    if (who === "kambing" && active.goatSeat) {
      active.goatSeat.visible = true;
      return true;
    }
    if (active.passengerSeat) {
      active.passengerSeat.visible = true;
      const shirtMat = active.passengerSeat.userData?.shirtMat as
        | THREE.MeshStandardMaterial
        | undefined;
      if (shirtMat) shirtMat.color.set(shirtCol);
    }
    return true;
  }

  function getPassengerWorldPos(): { x: number; y: number; z: number } | null {
    if (!active) return null;
    const [lx, ly, lz] = active.passengerLocal || [0, 1.85, -0.5];
    const c = Math.cos(active.yaw);
    const s = Math.sin(active.yaw);
    return {
      x: active.x + lx * c + lz * s,
      y: active.y + ly,
      z: active.z - lx * s + lz * c,
    };
  }

  return {
    root,
    list,
    kit: vkit,
    registerTrafficVehicles,
    findNearest,
    isBlockedByParked,
    enterVehicle,
    exitVehicle,
    setPassenger,
    getPassengerWorldPos,
    getActive: () => active,
    update,
  };
}
