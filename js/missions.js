import * as THREE from "three";
import { markSharedResource as _markShared } from "./world.js";
import {
  MISSION_TYPES,
  MISSION_STATES,
  MISSION_TYPE_META,
  getLevelMissionPlan,
  createDefaultMissionSnapshot,
  sanitizeMissionSyncPayload,
  formatMissionHudBadge
} from "./data.js";

export {
  MISSION_TYPES,
  MISSION_STATES,
  MISSION_TYPE_META,
  getLevelMissionPlan,
  createDefaultMissionSnapshot,
  sanitizeMissionSyncPayload,
  formatMissionHudBadge
};

const {
  DoubleSide,
  AdditiveBlending,
  SRGBColorSpace,
  MathUtils,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  BoxGeometry,
  CylinderGeometry,
  ConeGeometry,
  OctahedronGeometry,
  IcosahedronGeometry,
  RingGeometry,
  PlaneGeometry,
  TorusGeometry,
  CanvasTexture
} = THREE;

const BIOME_HAZARD_COLORS = {
  valley_dawn: { hex: 0xf43f5e, status: "burn", label: "Sinar Reruntuhan" },
  valley_storm: { hex: 0xec4899, status: "curse", label: "Celah Badai" },
  valley_abyss: { hex: 0x10b981, status: "poison", label: "Retakan Bisa" },
  mist_crater: { hex: 0xf97316, status: "burn", label: "Aliran Magma" },
  coral_maelstrom: { hex: 0x06b6d4, status: "chill", label: "Arus Pasang" },
  frost_peaks: { hex: 0x38bdf8, status: "chill", label: "Retakan Gletser" },
  sky_throne: { hex: 0xfbbf24, status: "knock", label: "Lintasan Badai Aether" }
};

// === SHARED MODULE-CACHED GEOMETRIES & CANVAS TEXTURES (ZERO RUNTIME ALLOC) ===
let _sharedAssets = null;
const _badgeTexCache = Object.create(null);

function _getNumberBadgeTexture(numLabel) {
  const key = String(numLabel);
  if (_badgeTexCache[key]) return _badgeTexCache[key];
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.clearRect(0, 0, 64, 64);
  ctx.beginPath();
  ctx.arc(32, 32, 27, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#38bdf8";
  ctx.stroke();
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 34px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(key, 32, 34);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  _markShared(tex);
  _badgeTexCache[key] = tex;
  return tex;
}

function _getSharedMissionAssets() {
  if (_sharedAssets) return _sharedAssets;
  const g = {
    plinthBase: _markShared(new CylinderGeometry(1.15, 1.38, 0.42, 8)),
    pillarShaft: _markShared(new CylinderGeometry(0.42, 0.56, 2.25, 8)),
    pillarCap: _markShared(new CylinderGeometry(0.68, 0.52, 0.24, 8)),
    crystalOcta: _markShared(new OctahedronGeometry(0.62, 0)),
    crystalSmall: _markShared(new OctahedronGeometry(0.32, 0)),
    coreCrystal: _markShared(new OctahedronGeometry(1.05, 0)),
    coreRingOuter: _markShared(new TorusGeometry(1.62, 0.085, 8, 28)),
    coreRingInner: _markShared(new TorusGeometry(1.24, 0.065, 8, 24)),
    corePedestal: _markShared(new CylinderGeometry(1.35, 1.65, 0.46, 10)),
    groundRing: _markShared(new RingGeometry(1.35, 1.82, 24)),
    wideRing: _markShared(new RingGeometry(2.0, 2.38, 28)),
    beamTall: _markShared(new CylinderGeometry(0.18, 0.42, 11.5, 8, 1, true)),
    tetherLine: _markShared(new CylinderGeometry(0.11, 0.11, 1, 6, 1, true)),
    badgePlane: _markShared(new PlaneGeometry(0.95, 0.95)),
    hpBg: _markShared(new PlaneGeometry(1.5, 0.17)),
    hpFill: _markShared(new PlaneGeometry(1.42, 0.11)),
    bossDome: _markShared(new IcosahedronGeometry(2.55, 1)),
    crownRing: _markShared(new TorusGeometry(0.95, 0.085, 6, 18)),
    crownSpike: _markShared(new ConeGeometry(0.16, 0.55, 5)),
    padDisc: _markShared(new CylinderGeometry(1.85, 2.05, 0.22, 16)),
    padColumn: _markShared(new CylinderGeometry(0.38, 0.52, 6.2, 10, 1, true)),
    laneFloor: _markShared(new PlaneGeometry(3.4, 24)),
    laneWall: _markShared(new BoxGeometry(2.8, 1.55, 24)),
    railTrack: _markShared(new PlaneGeometry(0.55, 1))
  };
  _sharedAssets = g;
  return g;
}

// Reusable temp values to guarantee zero per-frame allocations
const _ZERO_UP = new THREE.Vector3(0, 1, 0);
const _tmpDir = new THREE.Vector3();
const _tmpMid = new THREE.Vector3();

function _orientCylinderBetween(mesh, ax, ay, az, bx, by, bz) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.hypot(dx, dy, dz);
  if (len < 0.05) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  _tmpMid.set((ax + bx) * 0.5, (ay + by) * 0.5, (az + bz) * 0.5);
  mesh.position.copy(_tmpMid);
  mesh.scale.set(1, len, 1);
  _tmpDir.set(dx / len, dy / len, dz / len);
  mesh.quaternion.setFromUnitVectors(_ZERO_UP, _tmpDir);
}

function _buildHpBar(assets, fillColorHex) {
  const grp = new Group();
  const bgMat = new MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.85, side: DoubleSide, depthTest: false });
  const fillMat = new MeshBasicMaterial({ color: fillColorHex, side: DoubleSide, depthTest: false });
  const bg = new Mesh(assets.hpBg, bgMat);
  const fill = new Mesh(assets.hpFill, fillMat);
  fill.position.z = 0.01;
  grp.add(bg, fill);
  return { group: grp, fill, fillMat, bgMat };
}

export function createMissionController(scene, getTerrainHeight) {
  const assets = _getSharedMissionAssets();
  const root = new Group();
  root.name = "mission_objectives_root";
  scene.add(root);

  const ownedMaterials = [];
  const trackMat = (m) => {
    ownedMaterials.push(m);
    return m;
  };

  // --- 1. RUNE SEQUENCE PILLARS (4 pooled composite pillars) ---
  const runePillars = [];
  for (let i = 0; i < 4; i++) {
    const grp = new Group();
    grp.visible = false;
    const stoneMat = trackMat(new MeshStandardMaterial({ color: 0x334155, roughness: 0.82, metalness: 0.12 }));
    const trimMat = trackMat(new MeshStandardMaterial({ color: 0x64748b, roughness: 0.42, metalness: 0.45 }));
    const crystalMat = trackMat(new MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.85, roughness: 0.22, metalness: 0.2 }));
    const ringMat = trackMat(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const beamMat = trackMat(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.26, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));

    const plinth = new Mesh(assets.plinthBase, stoneMat);
    plinth.position.y = 0.21;
    const shaft = new Mesh(assets.pillarShaft, stoneMat);
    shaft.position.y = 1.48;
    const cap = new Mesh(assets.pillarCap, trimMat);
    cap.position.y = 2.66;
    const crystal = new Mesh(assets.crystalOcta, crystalMat);
    crystal.position.y = 3.55;
    const gRing = new Mesh(assets.groundRing, ringMat);
    gRing.rotation.x = -Math.PI / 2;
    gRing.position.y = 0.08;
    const beam = new Mesh(assets.beamTall, beamMat);
    beam.position.y = 6.0;
    beam.visible = false;

    const badgeTex = _getNumberBadgeTexture(i + 1);
    const badgeMat = trackMat(new MeshBasicMaterial({
      map: badgeTex || null,
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      side: DoubleSide,
      depthWrite: false
    }));
    const badgeMesh = new Mesh(assets.badgePlane, badgeMat);
    badgeMesh.position.y = 4.65;

    grp.add(plinth, shaft, cap, crystal, gRing, beam, badgeMesh);
    root.add(grp);
    runePillars.push({
      id: i,
      root: grp,
      crystal,
      crystalMat,
      gRing,
      ringMat,
      beam,
      beamMat,
      badgeMesh,
      badgeMat,
      x: 0,
      z: 0,
      lit: false,
      wrongFlash: 0
    });
  }

  // --- 2. RELIC CORE (Defend / Escort Objective) ---
  const coreRoot = new Group();
  coreRoot.visible = false;
  const coreBaseMat = trackMat(new MeshStandardMaterial({ color: 0x475569, roughness: 0.72, metalness: 0.28 }));
  const coreCrystalMat = trackMat(new MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 1.25, roughness: 0.18, metalness: 0.3 }));
  const coreRingMat = trackMat(new MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.75, roughness: 0.28, metalness: 0.6 }));
  const coreAuraMat = trackMat(new MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
  const coreBase = new Mesh(assets.corePedestal, coreBaseMat);
  coreBase.position.y = 0.23;
  const coreCrystal = new Mesh(assets.coreCrystal, coreCrystalMat);
  coreCrystal.position.y = 2.05;
  const coreRingA = new Mesh(assets.coreRingOuter, coreRingMat);
  coreRingA.position.y = 2.05;
  const coreRingB = new Mesh(assets.coreRingInner, coreRingMat);
  coreRingB.position.y = 2.05;
  const coreAura = new Mesh(assets.wideRing, coreAuraMat);
  coreAura.rotation.x = -Math.PI / 2;
  coreAura.position.y = 0.1;
  const coreHpBar = _buildHpBar(assets, 0x34d399);
  coreHpBar.group.position.y = 3.75;
  ownedMaterials.push(coreHpBar.bgMat, coreHpBar.fillMat);
  coreRoot.add(coreBase, coreCrystal, coreRingA, coreRingB, coreAura, coreHpBar.group);
  root.add(coreRoot);

  const coreTrackMat = trackMat(new MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
  const coreTrackMesh = new Mesh(assets.railTrack, coreTrackMat);
  coreTrackMesh.rotation.x = -Math.PI / 2;
  coreTrackMesh.visible = false;
  root.add(coreTrackMesh);

  // --- 3. SHIELD BREAKER ANCHOR CRYSTALS (3 elevated sky-crystals + ground nodes + boss shield dome) ---
  const shieldCrystals = [];
  for (let i = 0; i < 3; i++) {
    const grp = new Group();
    grp.visible = false;
    const nodeBaseMat = trackMat(new MeshStandardMaterial({ color: 0x3b0764, roughness: 0.72, metalness: 0.25 }));
    const skyCrystalMat = trackMat(new MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 1.3, roughness: 0.18, metalness: 0.25 }));
    const ringMat = trackMat(new MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.65, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const dropBeamMat = trackMat(new MeshBasicMaterial({ color: 0xd8b4fe, transparent: true, opacity: 0.36, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));

    const groundBase = new Mesh(assets.plinthBase, nodeBaseMat);
    groundBase.scale.set(0.85, 0.85, 0.85);
    groundBase.position.y = 0.18;
    const groundGem = new Mesh(assets.crystalSmall, skyCrystalMat);
    groundGem.position.y = 1.05;
    const groundRing = new Mesh(assets.groundRing, ringMat);
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.y = 0.08;

    const skyGroup = new Group();
    skyGroup.position.y = 4.6;
    const skyMain = new Mesh(assets.coreCrystal, skyCrystalMat);
    skyMain.scale.set(0.82, 1.15, 0.82);
    const skyOrbit = new Mesh(assets.coreRingInner, ringMat);
    skyOrbit.scale.setScalar(0.8);
    skyGroup.add(skyMain, skyOrbit);

    const dropBeam = new Mesh(assets.tetherLine, dropBeamMat);
    dropBeam.position.y = 2.55;
    dropBeam.scale.set(1.6, 4.1, 1.6);

    const hpBar = _buildHpBar(assets, 0xc084fc);
    hpBar.group.position.y = 6.2;
    ownedMaterials.push(hpBar.bgMat, hpBar.fillMat);

    const tetherMat = trackMat(new MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.42, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const bossTether = new Mesh(assets.tetherLine, tetherMat);
    bossTether.visible = false;
    root.add(bossTether);

    grp.add(groundBase, groundGem, groundRing, skyGroup, dropBeam, hpBar.group);
    root.add(grp);
    shieldCrystals.push({
      id: i,
      root: grp,
      skyGroup,
      groundGem,
      skyCrystalMat,
      ringMat,
      hpBar,
      bossTether,
      tetherMat,
      x: 0,
      z: 0,
      skyHeight: 4.6,
      hp: 30,
      maxHp: 30,
      destroyed: false,
      hitFlash: 0
    });
  }

  const bossDomeMat = trackMat(new MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.28,
    wireframe: true,
    depthWrite: false,
    blending: AdditiveBlending
  }));
  const bossShieldDome = new Mesh(assets.bossDome, bossDomeMat);
  bossShieldDome.visible = false;
  root.add(bossShieldDome);

  // --- 4. ELITE COMMANDER MARKERS (2 pooled overhead crowns + ground command rings) ---
  const eliteMarkers = [];
  for (let i = 0; i < 2; i++) {
    const grp = new Group();
    grp.visible = false;
    const crownMat = trackMat(new MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf43f5e, emissiveIntensity: 1.05, roughness: 0.22, metalness: 0.65 }));
    const ringMat = trackMat(new MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.72, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const crownGroup = new Group();
    crownGroup.position.y = 3.55;
    const cRing = new Mesh(assets.crownRing, crownMat);
    cRing.rotation.x = Math.PI / 2;
    crownGroup.add(cRing);
    for (let s = 0; s < 4; s++) {
      const ang = (s / 4) * Math.PI * 2;
      const sp = new Mesh(assets.crownSpike, crownMat);
      sp.position.set(Math.sin(ang) * 0.85, 0.32, Math.cos(ang) * 0.85);
      crownGroup.add(sp);
    }
    const gRing = new Mesh(assets.wideRing, ringMat);
    gRing.rotation.x = -Math.PI / 2;
    gRing.position.y = 0.1;
    grp.add(crownGroup, gRing);
    root.add(grp);
    eliteMarkers.push({ root: grp, crownGroup, gRing, ringMat, enemyRef: null });
  }

  // --- 5. DUAL PILLARS + TELEGRAPHED HAZARD LANES ---
  const dualPillars = [];
  for (let i = 0; i < 2; i++) {
    const grp = new Group();
    grp.visible = false;
    const padMat = trackMat(new MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.35 }));
    const ringMat = trackMat(new MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const colMat = trackMat(new MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.28, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const pad = new Mesh(assets.padDisc, padMat);
    pad.position.y = 0.11;
    const ring = new Mesh(assets.wideRing, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.25;
    const col = new Mesh(assets.padColumn, colMat);
    col.position.y = 3.2;
    const gem = new Mesh(assets.crystalOcta, trackMat(new MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.0, roughness: 0.2, metalness: 0.3 })));
    gem.position.y = 1.95;
    grp.add(pad, ring, col, gem);
    root.add(grp);
    dualPillars.push({ id: i, root: grp, padMat, ring, ringMat, col, colMat, gem, x: 0, z: 0, lit: false });
  }
  const dualLinkMat = trackMat(new MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
  const dualLinkBeam = new Mesh(assets.tetherLine, dualLinkMat);
  dualLinkBeam.visible = false;
  root.add(dualLinkBeam);

  const hazardLanes = [];
  for (let i = 0; i < 2; i++) {
    const grp = new Group();
    grp.visible = false;
    const floorMat = trackMat(new MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.26, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const wallMat = trackMat(new MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.52, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
    const floorMesh = new Mesh(assets.laneFloor, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0.12;
    const wallMesh = new Mesh(assets.laneWall, wallMat);
    wallMesh.position.y = 0.82;
    wallMesh.visible = false;
    grp.add(floorMesh, wallMesh);
    root.add(grp);
    hazardLanes.push({
      id: i,
      root: grp,
      floorMesh,
      floorMat,
      wallMesh,
      wallMat,
      x: 0,
      z: 0,
      yaw: 0,
      width: 3.4,
      length: 24,
      phase: "idle", // idle | telegraph | active
      timer: 1.5 + i * 2.4,
      hitCooldown: 0
    });
  }

  // --- INTERNAL STATE MACHINE ---
  const st = {
    levelId: 1,
    biomeId: "valley_dawn",
    plan: getLevelMissionPlan(1, null),
    type: MISSION_TYPES.RELIC_HUNT,
    state: MISSION_STATES.IDLE,
    isDuel: false,
    progress: 0,
    target: 1,
    timerSec: 0,
    // Rune sequence
    seqOrder: [0, 1, 2],
    seqIdx: 0,
    seqPreviewTimer: 0,
    seqPreviewStep: 0,
    // Defend core
    coreHp: 0,
    coreMaxHp: 0,
    coreX: 0,
    coreZ: -6,
    coreMoves: false,
    corePathPhase: 0,
    coreHitFlash: 0,
    coreWaveTimer: 4.5,
    // Shield breakers
    crystalCount: 0,
    crystalMaxHp: 30,
    shieldedBossRef: null,
    // Elite hunt
    eliteRefs: [],
    elitesDead: 0,
    elitesTarget: 0,
    // Dual pillars
    pillarLit: [false, false],
    pillarWinSec: 0,
    syncWindowMax: 8.0,
    // Sync throttle
    periodicSyncAccum: 0,
    lastGuestActionAt: 0,
    biomeHazard: BIOME_HAZARD_COLORS.valley_dawn
  };

  function _hideAllVisuals() {
    for (let i = 0; i < runePillars.length; i++) {
      runePillars[i].root.visible = false;
      runePillars[i].beam.visible = false;
    }
    coreRoot.visible = false;
    coreTrackMesh.visible = false;
    for (let i = 0; i < shieldCrystals.length; i++) {
      shieldCrystals[i].root.visible = false;
      shieldCrystals[i].bossTether.visible = false;
    }
    bossShieldDome.visible = false;
    for (let i = 0; i < eliteMarkers.length; i++) {
      eliteMarkers[i].root.visible = false;
      eliteMarkers[i].enemyRef = null;
    }
    for (let i = 0; i < dualPillars.length; i++) {
      dualPillars[i].root.visible = false;
    }
    dualLinkBeam.visible = false;
    for (let i = 0; i < hazardLanes.length; i++) {
      hazardLanes[i].root.visible = false;
      hazardLanes[i].wallMesh.visible = false;
    }
  }

  function reset() {
    _hideAllVisuals();
    st.state = MISSION_STATES.IDLE;
    st.progress = 0;
    st.timerSec = 0;
    st.seqIdx = 0;
    st.seqPreviewTimer = 0;
    st.coreHitFlash = 0;
    st.shieldedBossRef = null;
    st.eliteRefs = [];
    st.elitesDead = 0;
    st.pillarLit[0] = false;
    st.pillarLit[1] = false;
    st.pillarWinSec = 0;
    st.periodicSyncAccum = 0;
  }

  function _updateCoreHpVisual() {
    const ratio = st.coreMaxHp > 0 ? Math.max(0.01, Math.min(1, st.coreHp / st.coreMaxHp)) : 0.01;
    coreHpBar.fill.scale.x = ratio;
    coreHpBar.fill.position.x = -(1 - ratio) * 0.71;
    coreHpBar.fillMat.color.setHex(ratio <= 0.35 ? 0xf43f5e : ratio <= 0.65 ? 0xf59e0b : 0x34d399);
  }

  function _updateCrystalHpVisual(cr) {
    const ratio = cr.maxHp > 0 ? Math.max(0.01, Math.min(1, cr.hp / cr.maxHp)) : 0.01;
    cr.hpBar.fill.scale.x = ratio;
    cr.hpBar.fill.position.x = -(1 - ratio) * 0.71;
  }

  function configureLevel(levelId, levelConfig, isDuel, enemies = []) {
    reset();
    st.levelId = Math.max(1, Math.min(50, Math.round(Number(levelId) || 1)));
    st.biomeId = levelConfig?.biomeId || "valley_dawn";
    st.biomeHazard = BIOME_HAZARD_COLORS[st.biomeId] || BIOME_HAZARD_COLORS.valley_dawn;
    st.isDuel = Boolean(isDuel);
    st.plan = getLevelMissionPlan(st.levelId, levelConfig);
    st.type = st.plan.type;
    st.target = st.plan.target || 1;

    if (st.isDuel || st.type === MISSION_TYPES.RELIC_HUNT || st.type === MISSION_TYPES.CHAPTER_BOSS) {
      st.state = MISSION_STATES.IDLE;
      return;
    }

    st.state = MISSION_STATES.ACTIVE;
    const isSky = st.biomeId === "sky_throne";

    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      const count = st.plan.pillarCount || 3;
      const rad = isSky ? 17.5 : 15.5;
      const offsetAng = ((st.levelId * 0.73) % (Math.PI * 2));
      // Deterministic permutation per level so order feels fresh and identical on Host & Guest
      const baseOrders3 = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [2, 0, 1], [1, 2, 0]];
      const baseOrders4 = [[0, 2, 1, 3], [1, 3, 0, 2], [2, 0, 3, 1], [3, 1, 2, 0], [0, 1, 3, 2]];
      st.seqOrder = (count === 4 ? baseOrders4 : baseOrders3)[st.levelId % 5].slice(0, count);
      st.seqIdx = 0;
      st.seqPreviewTimer = count * 0.72 + 0.6;
      st.seqPreviewStep = 0;
      for (let i = 0; i < 4; i++) {
        const p = runePillars[i];
        p.lit = false;
        p.wrongFlash = 0;
        if (i < count) {
          const ang = offsetAng + (i / count) * Math.PI * 2;
          p.x = Math.sin(ang) * rad;
          p.z = Math.cos(ang) * rad - 3.5;
          const py = getTerrainHeight(p.x, p.z, st.biomeId);
          p.root.position.set(p.x, py, p.z);
          // Re-label badge to show exact step number (1..N) in sequence!
          const stepPos = st.seqOrder.indexOf(i) + 1;
          const bTex = _getNumberBadgeTexture(stepPos > 0 ? stepPos : i + 1);
          if (bTex) {
            p.badgeMat.map = bTex;
            p.badgeMat.needsUpdate = true;
          }
          p.root.visible = true;
        } else {
          p.root.visible = false;
        }
      }
    } else if (st.type === MISSION_TYPES.DEFEND_CORE) {
      st.timerSec = st.plan.durationSec || 30;
      st.coreMaxHp = st.plan.coreMaxHp || 340;
      st.coreHp = st.coreMaxHp;
      st.coreMoves = Boolean(st.plan.coreMoves);
      st.corePathPhase = 0;
      st.coreX = 0;
      st.coreZ = st.coreMoves ? 8 : -5.5;
      st.coreWaveTimer = 4.2;
      const cy = getTerrainHeight(st.coreX, st.coreZ, st.biomeId);
      coreRoot.position.set(st.coreX, cy, st.coreZ);
      coreRoot.visible = true;
      _updateCoreHpVisual();
      if (st.coreMoves) {
        coreTrackMesh.position.set(0, cy + 0.09, -4.5);
        coreTrackMesh.scale.set(1, 25, 1);
        coreTrackMesh.visible = true;
      }
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS) {
      const count = st.plan.crystalCount || 2;
      st.crystalCount = count;
      st.crystalMaxHp = st.plan.crystalMaxHp || 32;
      const spots = count === 3
        ? [
            { x: -17, z: -14, h: 4.8 },
            { x: 17, z: -14, h: 5.4 },
            { x: 0, z: 12, h: 4.5 }
          ]
        : [
            { x: -16.5, z: -12, h: 4.8 },
            { x: 16.5, z: -12, h: 5.3 }
          ];
      for (let i = 0; i < 3; i++) {
        const cr = shieldCrystals[i];
        if (i < count) {
          cr.x = spots[i].x;
          cr.z = spots[i].z;
          cr.skyHeight = spots[i].h;
          cr.maxHp = st.crystalMaxHp;
          cr.hp = cr.maxHp;
          cr.destroyed = false;
          cr.hitFlash = 0;
          const cy = getTerrainHeight(cr.x, cr.z, st.biomeId);
          cr.root.position.set(cr.x, cy, cr.z);
          cr.skyGroup.position.y = cr.skyHeight;
          cr.root.visible = true;
          _updateCrystalHpVisual(cr);
        } else {
          cr.destroyed = true;
          cr.hp = 0;
          cr.root.visible = false;
          cr.bossTether.visible = false;
        }
      }
      st.shieldedBossRef = enemies.find((e) => e && e.isBoss && !e.defeated) || null;
      bossShieldDome.visible = Boolean(st.shieldedBossRef);
    } else if (st.type === MISSION_TYPES.ELITE_HUNT) {
      // Promote boss + strongest non-boss guard (or 2 bosses) into marked Elite Commanders
      const candidates = [];
      const bosses = enemies.filter((e) => e && e.isBoss && !e.defeated);
      const guards = enemies.filter((e) => e && !e.isBoss && !e.defeated);
      if (bosses.length > 0) candidates.push(bosses[0]);
      if (bosses.length > 1) {
        candidates.push(bosses[1]);
      } else if (guards.length > 0) {
        const eliteGuard = guards[0];
        eliteGuard._isMissionElite = true;
        eliteGuard.maxHp = Math.max(eliteGuard.maxHp, Math.round((levelConfig?.sentinelHp || 30) * 2.4));
        eliteGuard.hp = eliteGuard.maxHp;
        eliteGuard.root.scale.setScalar(1.24);
        if (eliteGuard.hpBarGroup) eliteGuard.hpBarGroup.visible = true;
        candidates.push(eliteGuard);
      }
      st.eliteRefs = candidates.slice(0, 2);
      st.elitesTarget = Math.max(1, st.eliteRefs.length);
      st.target = st.elitesTarget;
      st.elitesDead = 0;
      for (let i = 0; i < eliteMarkers.length; i++) {
        const mk = eliteMarkers[i];
        const targetE = st.eliteRefs[i] || null;
        mk.enemyRef = targetE;
        if (targetE) {
          targetE._isMissionElite = true;
          mk.root.position.copy(targetE.root.position);
          mk.root.visible = true;
        } else {
          mk.root.visible = false;
        }
      }
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      st.syncWindowMax = st.plan.syncWindowSec || 8.0;
      st.pillarLit[0] = false;
      st.pillarLit[1] = false;
      st.pillarWinSec = 0;
      const spreadX = isSky ? 17.5 : 15.5;
      const pillarZ = -7.5;
      const posList = [
        { x: -spreadX, z: pillarZ },
        { x: spreadX, z: pillarZ }
      ];
      for (let i = 0; i < 2; i++) {
        const dp = dualPillars[i];
        dp.x = posList[i].x;
        dp.z = posList[i].z;
        dp.lit = false;
        const py = getTerrainHeight(dp.x, dp.z, st.biomeId);
        dp.root.position.set(dp.x, py, dp.z);
        dp.root.visible = true;
      }
      // 2 Telegraphed Hazard Lanes crossing between the Dual Pillars
      for (let i = 0; i < 2; i++) {
        const hl = hazardLanes[i];
        hl.x = i === 0 ? -5.8 : 5.8;
        hl.z = pillarZ;
        hl.yaw = 0;
        hl.phase = "idle";
        hl.timer = 1.8 + i * 2.2;
        hl.hitCooldown = 0;
        const hy = getTerrainHeight(hl.x, hl.z, st.biomeId);
        hl.root.position.set(hl.x, hy, hl.z);
        hl.root.rotation.set(0, hl.yaw, 0);
        hl.floorMat.color.setHex(st.biomeHazard.hex);
        hl.wallMat.color.setHex(st.biomeHazard.hex);
        hl.wallMesh.visible = false;
        hl.root.visible = true;
      }
    }
  }

  function _checkAndMarkCompleted(result) {
    if (st.state !== MISSION_STATES.ACTIVE) return;
    if (st.type === MISSION_TYPES.RUNE_SEQUENCE && st.seqIdx >= (st.plan.pillarCount || 3)) {
      st.progress = st.target;
      st.state = MISSION_STATES.COMPLETED;
      result.justCompleted = true;
      result.dirtyImmediate = true;
    } else if (st.type === MISSION_TYPES.DEFEND_CORE && st.timerSec <= 0 && st.coreHp > 0) {
      st.progress = st.target;
      st.state = MISSION_STATES.COMPLETED;
      result.justCompleted = true;
      result.dirtyImmediate = true;
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS && st.progress >= st.crystalCount) {
      st.state = MISSION_STATES.COMPLETED;
      bossShieldDome.visible = false;
      result.justCompleted = true;
      result.dirtyImmediate = true;
    } else if (st.type === MISSION_TYPES.ELITE_HUNT && st.elitesDead >= st.elitesTarget) {
      st.progress = st.elitesTarget;
      st.state = MISSION_STATES.COMPLETED;
      result.justCompleted = true;
      result.dirtyImmediate = true;
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS && st.pillarLit[0] && st.pillarLit[1]) {
      st.progress = 2;
      st.pillarWinSec = 0;
      st.state = MISSION_STATES.COMPLETED;
      result.justCompleted = true;
      result.dirtyImmediate = true;
      for (let i = 0; i < hazardLanes.length; i++) {
        hazardLanes[i].phase = "idle";
        hazardLanes[i].wallMesh.visible = false;
        hazardLanes[i].root.visible = false;
      }
    }
  }

  function _tryTouchRunePillar(idx, isGuest, onGuestAction, resultOut) {
    if (st.type !== MISSION_TYPES.RUNE_SEQUENCE || st.state !== MISSION_STATES.ACTIVE) return false;
    const p = runePillars[idx];
    if (!p || !p.root.visible || p.lit) return false;
    if (isGuest) {
      const nowMs = performance.now();
      if (nowMs - st.lastGuestActionAt < 380) return false;
      st.lastGuestActionAt = nowMs;
      onGuestAction?.({ action: "touch_pillar", index: idx });
      return true;
    }
    const expectedIdx = st.seqOrder[st.seqIdx];
    if (idx === expectedIdx) {
      p.lit = true;
      st.seqIdx += 1;
      st.progress = st.seqIdx;
      if (resultOut) {
        resultOut.pillarLitIndex = idx;
        resultOut.dirtyImmediate = true;
        _checkAndMarkCompleted(resultOut);
      }
      return "correct";
    } else {
      // Wrong order: measured shockwave & reset current sequence gently (never instant fail)
      p.wrongFlash = 0.75;
      st.seqIdx = 0;
      st.progress = 0;
      for (let i = 0; i < runePillars.length; i++) runePillars[i].lit = false;
      st.seqPreviewTimer = 2.0;
      if (resultOut) {
        resultOut.wrongOrderShock = { x: p.x, z: p.z };
        resultOut.dirtyImmediate = true;
      }
      return "wrong";
    }
  }

  function _tryDamageCrystal(idx, dmg, isGuest, onGuestAction, resultOut) {
    if (st.type !== MISSION_TYPES.SHIELD_BREAKERS || st.state !== MISSION_STATES.ACTIVE) return false;
    const cr = shieldCrystals[idx];
    if (!cr || cr.destroyed || !cr.root.visible) return false;
    const cleanDmg = Math.max(2, Math.round(dmg || 4));
    if (isGuest) {
      const nowMs = performance.now();
      if (nowMs - st.lastGuestActionAt < 200) return false;
      st.lastGuestActionAt = nowMs;
      cr.hitFlash = 0.16;
      onGuestAction?.({ action: "hit_crystal", index: idx, damage: cleanDmg });
      return true;
    }
    cr.hp = Math.max(0, cr.hp - cleanDmg);
    cr.hitFlash = 0.2;
    _updateCrystalHpVisual(cr);
    if (resultOut) resultOut.crystalHit = { x: cr.x, y: cr.root.position.y + 2.2, z: cr.z, dmg: cleanDmg, broken: cr.hp <= 0 };
    if (cr.hp <= 0) {
      cr.destroyed = true;
      cr.root.visible = false;
      cr.bossTether.visible = false;
      let brokenCount = 0;
      for (let i = 0; i < st.crystalCount; i++) {
        if (shieldCrystals[i].destroyed) brokenCount++;
      }
      st.progress = brokenCount;
      if (resultOut) {
        resultOut.dirtyImmediate = true;
        _checkAndMarkCompleted(resultOut);
      }
    } else if (resultOut) {
      resultOut.dirtyPeriodic = true;
    }
    return true;
  }

  function _tryActivateDualPillar(idx, isGuest, onGuestAction, resultOut) {
    if (st.type !== MISSION_TYPES.DUAL_PILLARS || st.state !== MISSION_STATES.ACTIVE) return false;
    const dp = dualPillars[idx];
    if (!dp || !dp.root.visible || st.pillarLit[idx]) return false;
    if (isGuest) {
      const nowMs = performance.now();
      if (nowMs - st.lastGuestActionAt < 350) return false;
      st.lastGuestActionAt = nowMs;
      onGuestAction?.({ action: "step_dual_pillar", index: idx });
      return true;
    }
    st.pillarLit[idx] = true;
    dp.lit = true;
    st.progress = (st.pillarLit[0] ? 1 : 0) + (st.pillarLit[1] ? 1 : 0);
    if (st.progress === 1) {
      st.pillarWinSec = st.syncWindowMax;
    }
    if (resultOut) {
      resultOut.dualPillarActivated = idx;
      resultOut.dirtyImmediate = true;
      _checkAndMarkCompleted(resultOut);
    }
    return true;
  }

  function onPlayerAttackArea(cx, cz, rad, damage, opts = null) {
    const res = {
      hit: false,
      pillarLitIndex: -1,
      wrongOrderShock: null,
      crystalHit: null,
      dualPillarActivated: -1,
      justCompleted: false,
      dirtyImmediate: false,
      dirtyPeriodic: false
    };
    if (st.state !== MISSION_STATES.ACTIVE) return res;
    const isGuest = Boolean(opts?.isGuest);
    const onGuestAction = opts?.onGuestAction || null;

    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      for (let i = 0; i < (st.plan.pillarCount || 3); i++) {
        const p = runePillars[i];
        if (!p.root.visible || p.lit) continue;
        if (Math.hypot(p.x - cx, p.z - cz) <= rad + 1.45) {
          const outcome = _tryTouchRunePillar(i, isGuest, onGuestAction, res);
          if (outcome) res.hit = true;
          break;
        }
      }
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS) {
      for (let i = 0; i < st.crystalCount; i++) {
        const cr = shieldCrystals[i];
        if (cr.destroyed || !cr.root.visible) continue;
        // Both elevated crystal (via 3D projectiles/skills) and ground anchor node are hittable!
        const horizDist = Math.hypot(cr.x - cx, cr.z - cz);
        if (horizDist <= rad + 1.65) {
          if (_tryDamageCrystal(i, damage, isGuest, onGuestAction, res)) {
            res.hit = true;
          }
        }
      }
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      for (let i = 0; i < 2; i++) {
        const dp = dualPillars[i];
        if (!dp.root.visible || st.pillarLit[i]) continue;
        if (Math.hypot(dp.x - cx, dp.z - cz) <= rad + 1.85) {
          if (_tryActivateDualPillar(i, isGuest, onGuestAction, res)) {
            res.hit = true;
          }
        }
      }
    }
    return res;
  }

  function onPlayerInteract(px, pz, reach, opts = null) {
    return onPlayerAttackArea(px, pz, Math.max(2.6, reach * 0.72), 6, opts);
  }

  function onEnemyDefeated(enemy) {
    const res = { eliteDefeated: false, justCompleted: false, dirtyImmediate: false };
    if (st.type !== MISSION_TYPES.ELITE_HUNT || st.state !== MISSION_STATES.ACTIVE || !enemy) return res;
    const idx = st.eliteRefs.indexOf(enemy);
    if (idx >= 0) {
      let deadCount = 0;
      for (let i = 0; i < st.eliteRefs.length; i++) {
        if (st.eliteRefs[i]?.defeated) deadCount++;
      }
      st.elitesDead = deadCount;
      st.progress = deadCount;
      res.eliteDefeated = true;
      res.dirtyImmediate = true;
      _checkAndMarkCompleted(res);
    }
    return res;
  }

  function handleGuestAction(msg) {
    const res = {
      pillarLitIndex: -1,
      wrongOrderShock: null,
      crystalHit: null,
      dualPillarActivated: -1,
      justCompleted: false,
      dirtyImmediate: false,
      dirtyPeriodic: false
    };
    if (!msg || st.state !== MISSION_STATES.ACTIVE) return res;
    const idx = Math.round(Number(msg.index) || 0);
    if (msg.action === "touch_pillar" && idx >= 0 && idx < 4) {
      _tryTouchRunePillar(idx, false, null, res);
    } else if (msg.action === "hit_crystal" && idx >= 0 && idx < 3) {
      _tryDamageCrystal(idx, Number(msg.damage) || 5, false, null, res);
    } else if (msg.action === "step_dual_pillar" && idx >= 0 && idx < 2) {
      _tryActivateDualPillar(idx, false, null, res);
    }
    return res;
  }

  function isBossShielded(enemy) {
    if (!enemy || !enemy.isBoss) return false;
    return st.type === MISSION_TYPES.SHIELD_BREAKERS && st.state === MISSION_STATES.ACTIVE && st.progress < st.crystalCount;
  }

  function getCoreTargetForEnemies() {
    if (st.type !== MISSION_TYPES.DEFEND_CORE || st.state !== MISSION_STATES.ACTIVE || st.coreHp <= 0) return null;
    return { x: st.coreX, z: st.coreZ, radius: 1.95, active: true };
  }

  function applyCoreDamage(dmg) {
    if (st.type !== MISSION_TYPES.DEFEND_CORE || st.state !== MISSION_STATES.ACTIVE) return { failed: false, hp: st.coreHp };
    const clean = Math.max(1, Math.round(dmg || 10));
    st.coreHp = Math.max(0, st.coreHp - clean);
    st.coreHitFlash = 0.22;
    _updateCoreHpVisual();
    if (st.coreHp <= 0) {
      st.state = MISSION_STATES.FAILED;
      return { failed: true, hp: 0, dirtyImmediate: true };
    }
    return { failed: false, hp: st.coreHp, dirtyPeriodic: true };
  }

  function update(dt, nowSec, ctx = {}) {
    const out = {
      dirtyImmediate: false,
      dirtyPeriodic: false,
      justCompleted: false,
      coreDestroyed: false,
      wrongOrderShock: null,
      pillarLitIndex: -1,
      dualPillarActivated: -1,
      hazardHitPlayer: false,
      hazardDmg: 0,
      hazardStatus: "",
      spawnWave: false
    };
    if (st.state === MISSION_STATES.IDLE || st.isDuel) return out;

    const isAuthoritative = !ctx.isCoopGuest;
    const camPos = ctx.cameraPosition || null;
    const px = Number(ctx.playerX) || 0;
    const pz = Number(ctx.playerZ) || 0;
    const playerDowned = Boolean(ctx.playerDowned);
    const remotePlayers = Array.isArray(ctx.remotePlayers) ? ctx.remotePlayers : null;
    const enemies = Array.isArray(ctx.enemies) ? ctx.enemies : [];
    const onGuestAction = ctx.onGuestAction || null;

    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      if (st.seqPreviewTimer > 0) {
        st.seqPreviewTimer = Math.max(0, st.seqPreviewTimer - dt);
        st.seqPreviewStep = Math.floor(nowSec * 1.65) % Math.max(1, st.seqOrder.length);
      }
      const nextPillarIdx = st.state === MISSION_STATES.ACTIVE ? st.seqOrder[st.seqIdx] : -1;
      for (let i = 0; i < (st.plan.pillarCount || 3); i++) {
        const p = runePillars[i];
        if (!p.root.visible) continue;
        p.crystal.rotation.y += dt * (p.lit ? 2.8 : 1.3);
        p.crystal.position.y = 3.55 + Math.sin(nowSec * 3.1 + i) * 0.16;
        if (camPos) p.badgeMesh.lookAt(camPos.x, p.badgeMesh.position.y + p.root.position.y, camPos.z);
        if (p.wrongFlash > 0) {
          p.wrongFlash = Math.max(0, p.wrongFlash - dt);
          p.crystalMat.color.setHex(0xf43f5e);
          p.crystalMat.emissive.setHex(0xe11d48);
          p.ringMat.color.setHex(0xf43f5e);
          p.beam.visible = false;
        } else if (p.lit) {
          p.crystalMat.color.setHex(0x34d399);
          p.crystalMat.emissive.setHex(0x10b981);
          p.ringMat.color.setHex(0x34d399);
          p.beamMat.color.setHex(0x34d399);
          p.beamMat.opacity = 0.24;
          p.beam.visible = true;
        } else {
          const isPreview = st.seqPreviewTimer > 0 && st.seqOrder[st.seqPreviewStep] === i;
          const isNext = i === nextPillarIdx;
          const colHex = isNext ? 0xfbbf24 : isPreview ? 0x38bdf8 : 0x64748b;
          p.crystalMat.color.setHex(colHex);
          p.crystalMat.emissive.setHex(isNext ? 0xf59e0b : isPreview ? 0x0ea5e9 : 0x1e293b);
          p.crystalMat.emissiveIntensity = isNext ? 1.45 + Math.sin(nowSec * 6.5) * 0.35 : isPreview ? 1.15 : 0.35;
          p.ringMat.color.setHex(colHex);
          p.ringMat.opacity = isNext ? 0.72 + Math.sin(nowSec * 5.5) * 0.2 : 0.35;
          p.beam.visible = isNext || isPreview;
          p.beamMat.color.setHex(isNext ? 0xfbbf24 : 0x38bdf8);
          p.beamMat.opacity = isNext ? 0.32 : 0.18;
        }
        // Touch-in-range activation for next pillar (or any pillar if player steps onto its glowing ring)
        if (st.state === MISSION_STATES.ACTIVE && !p.lit && !playerDowned && Math.hypot(px - p.x, pz - p.z) <= 2.15) {
          if (i === nextPillarIdx) {
            _tryTouchRunePillar(i, !isAuthoritative, onGuestAction, out);
          }
        }
      }
    } else if (st.type === MISSION_TYPES.DEFEND_CORE) {
      coreCrystal.rotation.y += dt * 1.45;
      coreCrystal.position.y = 2.05 + Math.sin(nowSec * 2.8) * 0.16;
      coreRingA.rotation.x += dt * 1.1;
      coreRingA.rotation.y += dt * 0.85;
      coreRingB.rotation.z -= dt * 1.4;
      coreRingB.rotation.y -= dt * 0.65;
      if (camPos) coreHpBar.group.lookAt(camPos.x, coreRoot.position.y + 3.75, camPos.z);

      if (st.coreHitFlash > 0) {
        st.coreHitFlash = Math.max(0, st.coreHitFlash - dt);
        coreCrystalMat.emissive.setHex(0xf43f5e);
        coreCrystalMat.emissiveIntensity = 1.9;
      } else {
        const hpRatio = st.coreMaxHp > 0 ? st.coreHp / st.coreMaxHp : 1;
        coreCrystalMat.emissive.setHex(hpRatio <= 0.35 ? 0xf43f5e : st.state === MISSION_STATES.COMPLETED ? 0x34d399 : 0xf59e0b);
        coreCrystalMat.emissiveIntensity = 1.15 + Math.sin(nowSec * 4.0) * 0.2;
      }

      if (st.state === MISSION_STATES.ACTIVE && isAuthoritative) {
        st.timerSec = Math.max(0, st.timerSec - dt);
        st.progress = Math.max(0, Math.round((st.plan.durationSec || 30) - st.timerSec));
        if (st.coreMoves) {
          st.corePathPhase += dt * 0.18;
          const pingPong = Math.sin(st.corePathPhase);
          st.coreX = Math.sin(st.corePathPhase * 0.5) * 4.5;
          st.coreZ = -4.5 + pingPong * 11.5;
          const cy = getTerrainHeight(st.coreX, st.coreZ, st.biomeId);
          coreRoot.position.set(st.coreX, cy, st.coreZ);
        }
        st.coreWaveTimer -= dt;
        if (st.coreWaveTimer <= 0) {
          st.coreWaveTimer = 6.2;
          out.spawnWave = true;
        }
        st.periodicSyncAccum += dt;
        if (st.periodicSyncAccum >= 0.32) {
          st.periodicSyncAccum = 0;
          out.dirtyPeriodic = true;
        }
        if (st.coreHp <= 0) {
          st.state = MISSION_STATES.FAILED;
          out.coreDestroyed = true;
          out.dirtyImmediate = true;
        } else if (st.timerSec <= 0) {
          _checkAndMarkCompleted(out);
        }
      } else if (!isAuthoritative) {
        // Guest smoothly interpolates moving Relic Core position
        const targetY = getTerrainHeight(st.coreX, st.coreZ, st.biomeId);
        const lerpA = 1 - Math.exp(-8 * dt);
        coreRoot.position.x = MathUtils.lerp(coreRoot.position.x, st.coreX, lerpA);
        coreRoot.position.z = MathUtils.lerp(coreRoot.position.z, st.coreZ, lerpA);
        coreRoot.position.y = MathUtils.lerp(coreRoot.position.y, targetY, lerpA);
      }
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS) {
      const activeBoss = (st.shieldedBossRef && !st.shieldedBossRef.defeated)
        ? st.shieldedBossRef
        : enemies.find((e) => e && e.isBoss && !e.defeated) || null;
      st.shieldedBossRef = activeBoss;
      const shieldUp = st.state === MISSION_STATES.ACTIVE && st.progress < st.crystalCount && Boolean(activeBoss);
      bossShieldDome.visible = shieldUp;
      if (shieldUp && activeBoss) {
        bossShieldDome.position.set(activeBoss.root.position.x, activeBoss.root.position.y + 1.85, activeBoss.root.position.z);
        bossShieldDome.rotation.y += dt * 0.9;
        bossDomeMat.opacity = 0.24 + Math.sin(nowSec * 5.0) * 0.08;
      }
      for (let i = 0; i < st.crystalCount; i++) {
        const cr = shieldCrystals[i];
        if (cr.destroyed || !cr.root.visible) {
          cr.bossTether.visible = false;
          continue;
        }
        cr.skyGroup.rotation.y += dt * 1.4;
        cr.skyGroup.position.y = cr.skyHeight + Math.sin(nowSec * 2.8 + i * 1.3) * 0.25;
        cr.groundGem.rotation.y -= dt * 2.1;
        if (camPos) cr.hpBar.group.lookAt(camPos.x, cr.root.position.y + 6.2, camPos.z);
        if (cr.hitFlash > 0) {
          cr.hitFlash = Math.max(0, cr.hitFlash - dt);
          cr.skyCrystalMat.emissive.setHex(0xffffff);
          cr.skyCrystalMat.emissiveIntensity = 2.0;
        } else {
          cr.skyCrystalMat.emissive.setHex(0xa855f7);
          cr.skyCrystalMat.emissiveIntensity = 1.25;
        }
        if (shieldUp && activeBoss) {
          _orientCylinderBetween(
            cr.bossTether,
            cr.x,
            cr.root.position.y + cr.skyGroup.position.y,
            cr.z,
            activeBoss.root.position.x,
            activeBoss.root.position.y + 2.0,
            activeBoss.root.position.z
          );
        } else {
          cr.bossTether.visible = false;
        }
      }
    } else if (st.type === MISSION_TYPES.ELITE_HUNT) {
      let aliveElites = 0;
      for (let i = 0; i < eliteMarkers.length; i++) {
        const mk = eliteMarkers[i];
        const eRef = mk.enemyRef;
        if (eRef && !eRef.defeated && eRef.root.visible) {
          aliveElites++;
          mk.root.visible = true;
          mk.root.position.set(eRef.root.position.x, eRef.root.position.y, eRef.root.position.z);
          mk.crownGroup.rotation.y += dt * 1.9;
          mk.crownGroup.position.y = (eRef.isBoss ? 4.2 : 3.2) + Math.sin(nowSec * 3.8 + i) * 0.16;
          mk.gRing.scale.setScalar(1 + Math.sin(nowSec * 4.2 + i) * 0.08);
        } else {
          mk.root.visible = false;
        }
      }
      if (isAuthoritative && st.state === MISSION_STATES.ACTIVE && st.eliteRefs.length > 0 && aliveElites === 0) {
        st.elitesDead = st.elitesTarget;
        st.progress = st.elitesTarget;
        _checkAndMarkCompleted(out);
      }
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      // Animate dual pillars + proximity step detection (supports Solo Dash & 2-player Co-op split!)
      for (let i = 0; i < 2; i++) {
        const dp = dualPillars[i];
        if (!dp.root.visible) continue;
        const lit = st.pillarLit[i];
        dp.lit = lit;
        dp.gem.rotation.y += dt * (lit ? 3.2 : 1.4);
        dp.gem.position.y = 1.95 + Math.sin(nowSec * 3.5 + i) * 0.15;
        dp.ringMat.color.setHex(lit ? 0x34d399 : 0x22d3ee);
        dp.colMat.color.setHex(lit ? 0x34d399 : 0x22d3ee);
        dp.colMat.opacity = lit ? 0.44 : 0.2;
        if (st.state === MISSION_STATES.ACTIVE && !lit) {
          let stepped = !playerDowned && Math.hypot(px - dp.x, pz - dp.z) <= 2.35;
          if (!stepped && isAuthoritative && remotePlayers) {
            for (let r = 0; r < remotePlayers.length; r++) {
              const rp = remotePlayers[r];
              if (rp && rp.connected && !rp.downed && Math.hypot(rp.x - dp.x, rp.z - dp.z) <= 2.45) {
                stepped = true;
                break;
              }
            }
          }
          if (stepped) {
            _tryActivateDualPillar(i, !isAuthoritative, onGuestAction, out);
          }
        }
      }
      // Sync countdown timer when exactly 1 pillar is active
      if (isAuthoritative && st.state === MISSION_STATES.ACTIVE && st.progress === 1) {
        st.pillarWinSec = Math.max(0, st.pillarWinSec - dt);
        st.periodicSyncAccum += dt;
        if (st.periodicSyncAccum >= 0.3) {
          st.periodicSyncAccum = 0;
          out.dirtyPeriodic = true;
        }
        if (st.pillarWinSec <= 0) {
          st.pillarLit[0] = false;
          st.pillarLit[1] = false;
          st.progress = 0;
          out.dirtyImmediate = true;
        }
      }
      if (st.pillarLit[0] && st.pillarLit[1]) {
        _orientCylinderBetween(
          dualLinkBeam,
          dualPillars[0].x,
          dualPillars[0].root.position.y + 2.0,
          dualPillars[0].z,
          dualPillars[1].x,
          dualPillars[1].root.position.y + 2.0,
          dualPillars[1].z
        );
      } else {
        dualLinkBeam.visible = false;
      }

      // Telegraphed Hazard Lanes (runs deterministically on both Host & Guest)
      if (st.state === MISSION_STATES.ACTIVE) {
        for (let i = 0; i < hazardLanes.length; i++) {
          const hl = hazardLanes[i];
          if (!hl.root.visible) continue;
          hl.hitCooldown = Math.max(0, hl.hitCooldown - dt);
          hl.timer -= dt;
          if (hl.phase === "idle") {
            hl.floorMat.opacity = 0.1;
            hl.wallMesh.visible = false;
            if (hl.timer <= 0) {
              hl.phase = "telegraph";
              hl.timer = 1.45;
            }
          } else if (hl.phase === "telegraph") {
            const pulse = 0.3 + Math.abs(Math.sin(nowSec * 12)) * 0.42;
            hl.floorMat.color.setHex(0xf43f5e);
            hl.floorMat.opacity = pulse;
            hl.wallMesh.visible = false;
            if (hl.timer <= 0) {
              hl.phase = "active";
              hl.timer = 1.35;
              hl.wallMesh.visible = true;
            }
          } else if (hl.phase === "active") {
            hl.floorMat.color.setHex(st.biomeHazard.hex);
            hl.floorMat.opacity = 0.56;
            hl.wallMesh.visible = true;
            hl.wallMat.opacity = 0.48 + Math.sin(nowSec * 16) * 0.14;
            hl.wallMesh.scale.y = 0.85 + Math.sin(nowSec * 14) * 0.22;
            if (!playerDowned && hl.hitCooldown <= 0) {
              const dx = Math.abs(px - hl.x);
              const dz = Math.abs(pz - hl.z);
              if (dx <= hl.width * 0.52 && dz <= hl.length * 0.5) {
                hl.hitCooldown = 0.72;
                out.hazardHitPlayer = true;
                out.hazardDmg = 14 + st.plan.chapterId * 4;
                out.hazardStatus = st.biomeHazard.status;
              }
            }
            if (hl.timer <= 0) {
              hl.phase = "idle";
              hl.timer = 2.6;
              hl.wallMesh.visible = false;
            }
          }
        }
      }
    }

    return out;
  }

  function applyRemoteState(remoteSnap, enemies = []) {
    const clean = sanitizeMissionSyncPayload(remoteSnap);
    if (!clean) return;
    if (clean.type !== st.type) return;
    st.state = clean.state;
    st.progress = clean.progress;
    st.target = clean.target;
    st.timerSec = clean.timerSec;
    st.coreHp = clean.coreHp;
    if (clean.coreMaxHp > 0) st.coreMaxHp = clean.coreMaxHp;
    st.coreX = clean.coreX;
    st.coreZ = clean.coreZ;
    st.seqOrder = clean.seqOrder;
    st.seqIdx = clean.seqIdx;
    st.pillarLit[0] = clean.pillarLit[0];
    st.pillarLit[1] = clean.pillarLit[1];
    st.pillarWinSec = clean.pillarWinSec;
    st.elitesDead = clean.elitesDead;
    if (clean.elitesTarget > 0) st.elitesTarget = clean.elitesTarget;

    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      const litSet = new Set(st.seqOrder.slice(0, st.seqIdx));
      for (let i = 0; i < runePillars.length; i++) {
        runePillars[i].lit = litSet.has(i);
      }
    } else if (st.type === MISSION_TYPES.DEFEND_CORE) {
      _updateCoreHpVisual();
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS) {
      for (let i = 0; i < st.crystalCount; i++) {
        const cr = shieldCrystals[i];
        const nextHp = i < clean.crystalHps.length ? clean.crystalHps[i] : cr.hp;
        cr.hp = nextHp;
        cr.destroyed = nextHp <= 0;
        cr.root.visible = !cr.destroyed;
        if (cr.destroyed) cr.bossTether.visible = false;
        _updateCrystalHpVisual(cr);
      }
      if (st.state === MISSION_STATES.COMPLETED) bossShieldDome.visible = false;
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      for (let i = 0; i < 2; i++) dualPillars[i].lit = st.pillarLit[i];
      if (st.state === MISSION_STATES.COMPLETED) {
        for (let i = 0; i < hazardLanes.length; i++) {
          hazardLanes[i].root.visible = false;
          hazardLanes[i].wallMesh.visible = false;
        }
      }
    } else if (st.type === MISSION_TYPES.ELITE_HUNT && Array.isArray(enemies) && st.eliteRefs.length === 0) {
      const bosses = enemies.filter((e) => e && e.isBoss);
      const guards = enemies.filter((e) => e && !e.isBoss);
      st.eliteRefs = bosses.length >= 2 ? bosses.slice(0, 2) : [bosses[0], guards[0]].filter(Boolean);
      for (let i = 0; i < eliteMarkers.length; i++) eliteMarkers[i].enemyRef = st.eliteRefs[i] || null;
    }
  }

  function getSyncPayload() {
    const crystalHps = [];
    for (let i = 0; i < st.crystalCount; i++) {
      crystalHps.push(Math.max(0, Math.round(shieldCrystals[i].hp)));
    }
    return {
      type: st.type,
      state: st.state,
      progress: st.progress,
      target: st.target,
      timerSec: Math.round(st.timerSec * 10) / 10,
      coreHp: Math.round(st.coreHp),
      coreMaxHp: Math.round(st.coreMaxHp),
      coreX: Math.round(st.coreX * 100) / 100,
      coreZ: Math.round(st.coreZ * 100) / 100,
      seqOrder: st.seqOrder.slice(0, 4),
      seqIdx: st.seqIdx,
      crystalHps,
      crystalMaxHp: Math.round(st.crystalMaxHp),
      pillarLit: [Boolean(st.pillarLit[0]), Boolean(st.pillarLit[1])],
      pillarWinSec: Math.round(st.pillarWinSec * 10) / 10,
      elitesDead: st.elitesDead,
      elitesTarget: st.elitesTarget
    };
  }

  function getNearestObjective(px, pz) {
    if (st.state !== MISSION_STATES.ACTIVE) return null;
    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      const nextIdx = st.seqOrder[st.seqIdx];
      const p = runePillars[nextIdx];
      if (p && p.root.visible) {
        return { x: p.x, z: p.z, label: `Segel #${st.seqIdx + 1}`, colorHex: "#fbbf24" };
      }
    } else if (st.type === MISSION_TYPES.DEFEND_CORE) {
      return { x: st.coreX, z: st.coreZ, label: `Inti ${Math.ceil(st.timerSec)}d`, colorHex: "#f59e0b" };
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS) {
      let best = null;
      let bestD = Infinity;
      for (let i = 0; i < st.crystalCount; i++) {
        const cr = shieldCrystals[i];
        if (cr.destroyed || !cr.root.visible) continue;
        const d = Math.hypot(cr.x - px, cr.z - pz);
        if (d < bestD) {
          bestD = d;
          best = cr;
        }
      }
      if (best) return { x: best.x, z: best.z, label: `Kristal ${st.progress}/${st.crystalCount}`, colorHex: "#c084fc" };
    } else if (st.type === MISSION_TYPES.ELITE_HUNT) {
      let best = null;
      let bestD = Infinity;
      for (let i = 0; i < st.eliteRefs.length; i++) {
        const e = st.eliteRefs[i];
        if (!e || e.defeated) continue;
        const d = Math.hypot(e.root.position.x - px, e.root.position.z - pz);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
      if (best) return { x: best.root.position.x, z: best.root.position.z, label: `Elite ${st.elitesDead}/${st.elitesTarget}`, colorHex: "#f43f5e" };
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      let best = null;
      let bestD = Infinity;
      for (let i = 0; i < 2; i++) {
        const dp = dualPillars[i];
        if (!dp.root.visible || st.pillarLit[i]) continue;
        const d = Math.hypot(dp.x - px, dp.z - pz);
        if (d < bestD) {
          bestD = d;
          best = dp;
        }
      }
      if (best) return { x: best.x, z: best.z, label: `Pilar ${st.progress}/2`, colorHex: "#22d3ee" };
    }
    return null;
  }

  function appendMinimapMarkers(markers) {
    if (st.state !== MISSION_STATES.ACTIVE) return;
    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      const nextIdx = st.seqOrder[st.seqIdx];
      for (let i = 0; i < (st.plan.pillarCount || 3); i++) {
        const p = runePillars[i];
        if (!p.root.visible) continue;
        markers.push({ id: `ms_rune_${i}`, kind: "seal", x: p.x, z: p.z, colorHex: p.lit ? "#34d399" : i === nextIdx ? "#fbbf24" : "#64748b" });
      }
    } else if (st.type === MISSION_TYPES.DEFEND_CORE) {
      markers.push({ id: "ms_core", kind: "egg", x: st.coreX, z: st.coreZ, colorHex: "#f59e0b" });
    } else if (st.type === MISSION_TYPES.SHIELD_BREAKERS) {
      for (let i = 0; i < st.crystalCount; i++) {
        const cr = shieldCrystals[i];
        if (cr.destroyed || !cr.root.visible) continue;
        markers.push({ id: `ms_cr_${i}`, kind: "seal", x: cr.x, z: cr.z, colorHex: "#c084fc" });
      }
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      for (let i = 0; i < 2; i++) {
        const dp = dualPillars[i];
        if (!dp.root.visible) continue;
        markers.push({ id: `ms_dp_${i}`, kind: "seal", x: dp.x, z: dp.z, colorHex: st.pillarLit[i] ? "#34d399" : "#22d3ee" });
      }
    }
  }

  function getInteractPrompt(px, pz, reach) {
    if (st.state !== MISSION_STATES.ACTIVE) return null;
    if (st.type === MISSION_TYPES.RUNE_SEQUENCE) {
      const nextIdx = st.seqOrder[st.seqIdx];
      const p = runePillars[nextIdx];
      if (p && p.root.visible && !p.lit && Math.hypot(px - p.x, pz - p.z) <= reach + 0.6) {
        return { kind: "seal", label: `Segel #${st.seqIdx + 1}`, keyHint: "X", clickable: true };
      }
    } else if (st.type === MISSION_TYPES.DUAL_PILLARS) {
      for (let i = 0; i < 2; i++) {
        const dp = dualPillars[i];
        if (dp.root.visible && !st.pillarLit[i] && Math.hypot(px - dp.x, pz - dp.z) <= reach + 0.6) {
          return { kind: "seal", label: `Aktifkan Pilar ${i + 1}`, keyHint: "X", clickable: true };
        }
      }
    }
    return null;
  }

  function getState() {
    return st;
  }

  function dispose() {
    reset();
    scene.remove(root);
    for (let i = 0; i < ownedMaterials.length; i++) {
      ownedMaterials[i]?.dispose?.();
    }
    ownedMaterials.length = 0;
  }

  return {
    configureLevel,
    reset,
    dispose,
    update,
    onPlayerAttackArea,
    onPlayerInteract,
    onEnemyDefeated,
    handleGuestAction,
    isBossShielded,
    getCoreTargetForEnemies,
    applyCoreDamage,
    applyRemoteState,
    getSyncPayload,
    getNearestObjective,
    appendMinimapMarkers,
    getInteractPrompt,
    getState
  };
}
