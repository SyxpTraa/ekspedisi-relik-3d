import React from "react";
import * as jsxRuntime from "react/jsx-runtime";
const $r = jsxRuntime;
import { createRoot } from "react-dom/client";
import { RoomEnvironment as lh } from "three/examples/jsm/environments/RoomEnvironment.js";
import * as THREE from "three";
const {
  DoubleSide: la,
  AdditiveBlending: _addBlend,
  PCFSoftShadowMap: Qf,
  ACESFilmicToneMapping: nd,
  SRGBColorSpace: ci,
  MathUtils: St,
  Quaternion: qs,
  Vector3: Ee,
  Matrix4: Mn,
  Group: Ne,
  Color: da,
  FogExp2: Qp,
  Scene: Pl,
  Mesh: T,
  MeshBasicMaterial: sa,
  InstancedMesh: ui,
  BoxGeometry: We,
  CylinderGeometry: kt,
  ConeGeometry: Ut,
  CircleGeometry: Es,
  DodecahedronGeometry: En,
  OctahedronGeometry: Ma,
  RingGeometry: ti,
  SphereGeometry: Ss,
  TorusGeometry: ln,
  MeshStandardMaterial: qe,
  PerspectiveCamera: Gi,
  HemisphereLight: ed,
  DirectionalLight: qr,
  Clock: fm,
  PMREMGenerator: au,
  WebGLRenderer: oh
} = THREE;
import { AudioManager as Wy } from "./audio.js";
import {
  buildWorld as RL,
  createPortal as BL,
  createRelicPedestal as DL,
  getRelicSpotsForBiome as rd,
  GRAPHICS_PROFILES as _gfxProfiles,
  getTerrainHeight as Vt,
  setActiveBiome as mS,
  disposeObjectTree as r8,
  WORLD_RADIUS as tt,
  isNearCampfire as EL,
  isOnIcePatch as uS,
  BIOME_LANDMARKS as ld,
  resolveCircleCollisions as hS,
  isOverSkyVoid as TL,
  getNearestSkyIsland as wL,
  hasObstacleBlockingRay as pS,
  _groundTexCache,
  resetRelicSharedResources,
  createRuneSwitch
} from "./world.js";
import {
  LEVELS as cn,
  RELICS as Ul,
  CHARACTERS as Sn,
  WEAPONS as Vi,
  PETS as di,
  getCharacterCombatStats as bo,
  getPetCombatStats as cd,
  UI_PRESET_COMPACT as Ti,
  UI_PRESET_WIDE as Wi,
  DEFAULT_UI_LAYOUT as zl,
  getCharacterXpRequired as nu,
  getPetXpRequired as uh,
  isLevelUnlocked as Ky,
  EQUIPMENT_ITEMS,
  SHOP_PASSIVES,
  CHARACTER_SHOP_COSTS,
  PET_SHOP_COSTS,
  WEAPON_SHOP_COSTS,
  STARTER_CHARACTER_ID,
  STARTER_PET_ID,
  STARTER_WEAPON_ID,
  DUEL_REWARDS,
  formatShards,
  getEquipmentModifiers,
  getLevelShardRewards,
  getShopPassiveCost,
  getHeroCoopRole,
  QUEST_PHASES,
  MAX_LEVEL_ID,
  getChapterByLevel,
  getChapterLevelNumber,
  getNextLevelId,
  getQuickStartTip,
  getStoryBeatText,
  computeQuestMachineState,
  getBossTacticalCue,
  getBiomeDefaultArchetype,
  getEnemyArchetypeStats,
  pickNextBiomeArchetype,
  MISSION_TYPES,
  MISSION_STATES,
  createDefaultMissionSnapshot,
  sanitizeMissionSyncPayload,
  formatMissionHudBadge
} from "./data.js";
import { createMissionController } from "./missions.js";
import {
  createPetModel as Zy,
  applyPetSkin as jy,
  createEnemyEntity as NL,
  createRideDragon as PL,
  createGolemSummon as LL,
  createDragonSummon as IL,
  createBatSummon as kL,
  createSkeletonSummon as HL,
  createFireTornado as zL,
  createArrow as UL,
  createRemotePlayer as OL,
  resetArrowSharedResources,
  createArenaSealCrystal,
  createDragonEggPickup,
  createFireTornadoVisual,
  createAbyssVortexVisual
} from "./entities.js";
import {
  COOP_COLOR_PRESETS,
  createPlayerCharacter as Am,
  applyPlayerCharacterStyle as Lm,
  syncWeaponAugmentPlacement,
  animatePlayerCharacter,
  angleDelta as hh,
  vibrateDevice as $y,
  createPlayerInputAndCamera,
  stepPlayerMovement,
  updatePlayerCamera
} from "./player.js";
import {
  detectTouchDevice as ES,
  loadProgression as d3,
  loadArmoryState,
  loadUiLayout as wU,
  loadPlayerName as vU,
  loadProgress as EU,
  loadVaelUltiMode as bU,
  loadGraphicsQuality as xU,
  loadCameraSensitivity,
  saveProgression as SU,
  saveArmoryState,
  saveUiLayout as TU,
  isLevelObjectiveComplete as MS,
  saveProgress as u3,
  saveVaelUltiMode as MU,
  saveGraphicsQuality as yU,
  saveCameraSensitivity,
  savePlayerName,
  sanitizeArmoryState,
  hasSavedPlayerProfile,
  PLAYER_NAME_STORAGE_KEY as x3,
  loadDailyMissions,
  saveDailyMissions,
  advanceDailyMissions,
  claimDailyMissionReward,
  loadPlayerRecords,
  savePlayerRecords,
  evaluateAchievementBadges,
  loadQuickGuideDismissed,
  saveQuickGuideDismissed,
  encodeSaveBackupCode,
  decodeSaveBackupCode,
  applyImportedSaveBundle,
  resetAllSavedDataSafe,
  loadStoryProgress,
  recordStoryBeatSeen
} from "./storage.js";
import {
  coopClient as fi,
  REVIVE_CIRCLE_RADIUS,
  BLEEDOUT_DURATION_SEC,
  parseRoomInviteFromUrl,
  clearRoomInviteFromUrl,
  syncCoopWorldSnapshot,
  syncCoopRemotePlayersToScene,
  syncCoopRemoteSummonsToScene,
  clearCoopRemoteSummonPool,
  disposeCoopRemoteSummonPool,
  syncCoopReviveCirclesToScene,
  clearCoopReviveCirclePool,
  disposeCoopReviveCirclePool
} from "./coop.js";
import {
  GameMenus as o3,
  TouchControls as n3,
  GameHud as t3,
  UiLayoutEditor as s3,
  UpgradeModal as l3,
  CoopModal as a3,
  EquipmentModal,
  ShopModal,
  MissionsRecordsModal,
  SaveBackupModal
} from "./ui.js";
var jL = jsxRuntime, wn = new Ee(), dh = new Ee(), Qy = new Ee(), d8 = new Ee(0, 1, 0), gS = new Ee(0, 0, 1), fh = new qs(), iu = new Mn(), ou = new Ee(), XL = new Ee(), YL = new da(16707722), KL = new da(3718648);
function ZL({ status: t, paused: e = false, selectedCharacter: a, selectedPet: n, selectedLevel: i, equippedWeapon: o, equipmentVisuals: eqVis = null, vaelUltiMode: s, charStats: l, petStats: c, portalAwakened: u, bossDefeated: h, needsHeal: p, muted: f, graphicsQuality: m = "high", cameraSensitivity: camSensProp = 1, coopMode: M = "offline", coopMatchMode = "coop3", isCoopHost = false, coopSnapshot: w = null, localCoopPlayerId: x = null, downed: d = false, onRelicCollected: g, onEnemyDefeated: S, onBossRespawned: E, onHealPickup: C, onDamageTaken: A, onPortalReached: b, onEventMessage: _, onBossTacticalCue, onTickHud: N, onWebglStateChange: k, onPlayerMoveSync: V, onCoopActionIntent: te, onCoopHitEnemy: q, onCoopDestroyObstacle: H, onCoopPvpHit, onCoopSyncHostWorld, onCoopEnemyEvent, onCoopSealLit, onCoopCollectDragonEgg, onCoopCheckpointReached, onCheckpointReached, onArenaSealLit, onDragonEggSpawned, onDragonEggCollected, onMissionStateUpdate, onMissionFailed, onCoopMissionAction, controlsRef: se }) {
  let O = React.useRef(null), Z = React.useRef(null), z = React.useRef(null), Y = React.useRef(null), $ = React.useRef(t);
  $.current = t;
  let ie = React.useRef(e);
  ie.current = e;
  let de = React.useRef(a);
  de.current = a;
  let Se = React.useRef(n);
  Se.current = n;
  let W = React.useRef(l);
  W.current = l;
  let pe = React.useRef(c);
  pe.current = c;
  let fe = React.useRef(i);
  fe.current = i;
  let Re = React.useRef(o), K = React.useRef(o);
  Re.current = o;
  let Pe = React.useRef(s);
  Pe.current = s;
  let Ue = React.useRef(u);
  Ue.current = u;
  let ee = React.useRef(h);
  ee.current = h;
  let Ge = React.useRef(p);
  Ge.current = p;
  let nt = React.useRef(m);
  nt.current = m;
  let camSensRef = React.useRef(camSensProp);
  camSensRef.current = camSensProp;
  let rt = React.useRef(M);
  rt.current = M;
  let coopMatchModeRef = React.useRef(coopMatchMode);
  coopMatchModeRef.current = coopMatchMode;
  let isCoopHostRef = React.useRef(isCoopHost);
  isCoopHostRef.current = isCoopHost;
  let Wt = React.useRef(w);
  Wt.current = w;
  let Qt = React.useRef(x);
  Qt.current = x;
  let qt = React.useRef(d);
  qt.current = d;
  let eqVisRef = React.useRef(eqVis);
  eqVisRef.current = eqVis;
  let jt = React.useRef(null), fa = React.useRef(null), resetPetRef = React.useRef(null), at = React.useRef({ onRelicCollected: g, onEnemyDefeated: S, onBossRespawned: E, onHealPickup: C, onDamageTaken: A, onPortalReached: b, onEventMessage: _, onBossTacticalCue, onTickHud: N, onWebglStateChange: k, onPlayerMoveSync: V, onCoopActionIntent: te, onCoopHitEnemy: q, onCoopDestroyObstacle: H, onCoopPvpHit, onCoopSyncHostWorld, onCoopEnemyEvent, onCoopSealLit, onCoopCollectDragonEgg, onCoopCheckpointReached, onCheckpointReached, onArenaSealLit, onDragonEggSpawned, onDragonEggCollected, onMissionStateUpdate, onMissionFailed, onCoopMissionAction });
  return at.current = { onRelicCollected: g, onEnemyDefeated: S, onBossRespawned: E, onHealPickup: C, onDamageTaken: A, onPortalReached: b, onEventMessage: _, onBossTacticalCue, onTickHud: N, onWebglStateChange: k, onPlayerMoveSync: V, onCoopActionIntent: te, onCoopHitEnemy: q, onCoopDestroyObstacle: H, onCoopPvpHit, onCoopSyncHostWorld, onCoopEnemyEvent, onCoopSealLit, onCoopCollectDragonEgg, onCoopCheckpointReached, onCheckpointReached, onArenaSealLit, onDragonEggSpawned, onDragonEggCollected, onMissionStateUpdate, onMissionFailed, onCoopMissionAction }, React.useEffect(() => {
    Z.current?.setMuted(f);
  }, [f]), React.useEffect(() => {
    fa.current?.(m);
  }, [m]), React.useEffect(() => {
    let ze = z.current;
    ze && (Lm(ze, a, COOP_COLOR_PRESETS.player1, eqVis), syncWeaponAugmentPlacement(ze, Re.current));
    resetPetRef.current?.(true, a !== "dragon_tamer");
  }, [a, eqVis]), React.useEffect(() => {
    let ze = Y.current;
    ze && jy(ze, n);
    resetPetRef.current?.(true, false);
  }, [n]), React.useEffect(() => {
    let ze = z.current;
    ze && (Object.keys(ze.weaponMeshes).forEach((Be) => {
      ze.weaponMeshes[Be].visible = Be === o;
    }), syncWeaponAugmentPlacement(ze, o), K.current !== o && $.current === "playing" && Z.current?.playEquip(), K.current = o);
  }, [o]), React.useEffect(() => {
    jt.current?.(i);
  }, [i]), React.useEffect(() => {
    let ze = O.current;
    if (!ze) return;
    let Be = new Wy();
    Be.setMuted(f), Z.current = Be;
    let ae = document.createElement("canvas").getContext("webgl2");
    if (!ae) {
      at.current.onWebglStateChange(false, true);
      return;
    }
    let Ca = ae.getExtension("WEBGL_debug_renderer_info"), ga = Ca ? Ca.UNMASKED_RENDERER_WEBGL : ae.RENDERER, ra = String(ae.getParameter(ga));
    ae.getExtension("WEBGL_lose_context")?.loseContext();
    let It = typeof window < "u" && (typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches || (typeof navigator < "u" && navigator.maxTouchPoints > 0 && window.innerWidth < 1024));
    let _initLow = nt.current === "low";
    let Ze = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(ra), Nt = new oh({ antialias: !Ze && !It && !_initLow, powerPreference: It || _initLow ? "low-power" : "default" });
    Nt.outputColorSpace = ci, Nt.toneMapping = nd, Nt.toneMappingExposure = 1.14;
    Nt.setPixelRatio(Ze ? 1 : Math.min(window.devicePixelRatio || 1, It ? (_initLow ? 1.0 : 1.25) : (_initLow ? 1.2 : 1.5))), Nt.setSize(ze.clientWidth, ze.clientHeight), Nt.shadowMap.enabled = !Ze && !It && !_initLow, Nt.shadowMap.type = Qf, Nt.domElement.classList.add("gameplay-canvas-3d"), Nt.domElement.style.display = "block", Nt.domElement.style.width = "100%", Nt.domElement.style.height = "100%", Nt.domElement.style.touchAction = "none", ze.appendChild(Nt.domElement);
    let zt = cn[fe.current], I = new Pl();
    I.background = new da(zt.skyHex);
    let R = new Qp(zt.skyHex, It ? Math.min(0.0122, Math.max(0.0095, zt.fogDensity * 0.88)) : Math.max(0.011, zt.fogDensity));
    I.fog = R;
    let me = ze.clientWidth / Math.max(1, ze.clientHeight), ot = (v) => v < 0.72 ? 72 : v < 1 ? 64 : v > 1.55 ? 62 : 58, He = new Gi(ot(me), me, 0.25, 205), ht = new au(Nt), _roomEnv = new lh(), xt = ht.fromScene(_roomEnv, 0.04).texture;
    _roomEnv.dispose(), I.environment = xt, ht.dispose();
    let ke = new ed(zt.hemiSkyHex, 0x1e2638, It ? 0.98 : 0.9);
    I.add(ke);
    let Ae = new qr(zt.sunHex, It ? 2.55 : 2.45);
    Ae.position.set(16, 24, 14), Ae.castShadow = !Ze, Ae.shadow.mapSize.set(768, 768), Ae.shadow.camera.near = 2, Ae.shadow.camera.far = 64, Ae.shadow.camera.left = -22, Ae.shadow.camera.right = 22, Ae.shadow.camera.top = 22, Ae.shadow.camera.bottom = -22, Ae.shadow.bias = -5e-4, Ae.shadow.normalBias = 0.02, I.add(Ae), I.add(Ae.target);
    let yt = new qr(0x78b4eb, It ? 1.12 : 0.95);
    yt.position.set(-18, 12, -16), I.add(yt);
    let X = Nt.capabilities.getMaxAnisotropy(), ne = RL(I, X, Ze, zt.biomeId, nt.current), ue = BL(X, Ze), runeSwitch = createRuneSwitch(zt.biomeId, Ze);
    I.add(ue.root);
    I.add(runeSwitch.root);
    let $e = Ul.map((v) => {
      let oe = DL(v, Ze);
      return I.add(oe.root), oe;
    }), arenaSeals = (cn[10]?.sealPositions || []).map((sp) => {
      let seal = createArenaSealCrystal(sp.id, sp.x, sp.z, Ze);
      return seal.root.visible = false, seal.tetherMesh.visible = false, I.add(seal.root), I.add(seal.tetherMesh), seal;
    }), dragonEgg = createDragonEggPickup(Ze), sealsLit = 0, dragonEggSpawned = false, dragonEggCollected = false, sealPromptThrottle = 0, lastGuestSealReqAt = 0, lastGuestEggReqAt = 0, reachedCheckpoints = /* @__PURE__ */ new Set(), lastGuestCpReqAt = 0, Ve = new Ne();
    dragonEgg.root.visible = false;
    I.add(dragonEgg.root);
    let missionCtrl = createMissionController(I, Vt), _missionLastNetSyncAt = 0;
    let duelArenaRingMat = new sa({ color: 0xf43f5e, transparent: true, opacity: 0.62, side: la, depthWrite: false, blending: _addBlend });
    let duelArenaRing = new T(new ti(23.2, 24.4, 48), duelArenaRingMat);
    duelArenaRing.rotation.x = -Math.PI / 2;
    duelArenaRing.position.set(0, Vt(0, 0, zt.biomeId) + 0.14, 0);
    duelArenaRing.visible = false;
    I.add(duelArenaRing);
    I.add(Ve);
    let he = [], At = /* @__PURE__ */ new Map(), Ft = /* @__PURE__ */ new Set(), lt = rd(zt.biomeId), _activeProf = _gfxProfiles[nt.current] || _gfxProfiles.high, _cachedColliders = ne.getColliders(), _ffBiome = "", _curShadowSize = 768, _refreshFireflies = (biomeId) => {
      if (!(_ffBiome === biomeId || typeof P3 > "u")) {
        _ffBiome = biomeId, IS.color.setHex(biomeId === "frost_peaks" ? 14742270 : biomeId === "sky_throne" ? 15324671 : biomeId === "mist_crater" ? 0xfb923c : biomeId === "coral_maelstrom" ? 0x67e8f9 : 16639626);
        for (let i00 = 0; i00 < P3.length; i00++) {
          let f00 = P3[i00];
          f00.baseY = Math.max(0, Vt(f00.x, f00.z, biomeId)) + f00.height;
        }
      }
    }, aa = (v) => {
      let pr = _gfxProfiles[v] || _gfxProfiles.medium;
      _activeProf = pr;
      let oe = Ze ? 1 : Math.min(window.devicePixelRatio || 1, It ? Math.min(pr.dprMobile, 1.25) : Math.min(pr.dprDesktop, 1.5));
      Nt.setPixelRatio(oe);
      let we = !Ze && pr.shadows && (!It || v === "high");
      if (Nt.shadowMap.enabled = we, Ae.castShadow = we, we) {
        Nt.shadowMap.autoUpdate = pr.shadowStride <= 1, _curShadowSize !== pr.shadowSize && (_curShadowSize = pr.shadowSize, Ae.shadow.mapSize.set(pr.shadowSize, pr.shadowSize), Ae.shadow.map && (Ae.shadow.map.dispose(), Ae.shadow.map = null));
        let fr = pr.shadowFrustum;
        Ae.shadow.camera.left = -fr, Ae.shadow.camera.right = fr, Ae.shadow.camera.top = fr, Ae.shadow.camera.bottom = -fr, Ae.shadow.camera.updateProjectionMatrix(), Nt.shadowMap.needsUpdate = true;
      } else Nt.shadowMap.autoUpdate = false, Ae.shadow.map && (Ae.shadow.map.dispose(), Ae.shadow.map = null);
      let mobFf = It ? Math.max(14, Math.round(pr.fireflies * 0.65)) : pr.fireflies;
      let mobSp = It ? Math.max(16, Math.round(pr.sparks * 0.65)) : Math.max(16, pr.sparks);
      He.far !== pr.cameraFar && (He.far = pr.cameraFar, He.updateProjectionMatrix()), wd.count = Math.min(w1, mobFf), nl.count = Math.min(s0, mobSp), ne.applyQuality(v), Ft.forEach((id0) => ne.setIcePillarBroken(id0, true)), _cachedColliders = ne.getColliders();
    };
    fa.current = aa;
    const _syncDynamicRunMap = (notify = false) => {
      const curLv = cn[fe.current];
      const target = curLv ? curLv.relicTarget : 4;
      let collected = 0;
      for (let i = 0; i < $e.length && i < target; i++) {
        if ($e[i].collected) collected++;
      }
      const res = ne.setRunProgress({
        switchActivated: runeSwitch.activated,
        relicsCollected: collected,
        relicTarget: target,
        portalAwakened: Boolean(Ue.current),
      });
      if (notify && res && res.newlyTriggeredEvents && res.newlyTriggeredEvents.length > 0) {
        const hasBridge = res.newlyTriggeredEvents.includes("bridge_raised");
        const hasGate = res.newlyTriggeredEvents.includes("gate_opened");
        if (hasBridge && hasGate) {
          at.current.onEventMessage("Peta bereaksi! Jembatan Aether naik & Dinding Segel bergeser terbuka!");
        } else if (hasBridge) {
          at.current.onEventMessage("Jembatan Aether muncul! Jalur baru menyala dan kini dapat dilalui.");
        } else if (hasGate) {
          at.current.onEventMessage("Dinding Segel Kuno bergeser terbuka! Akses ruangan kini terbuka.");
        }
      }
      return res;
    };
    let _recentWaveArchetypes = [], _waveRotationSeed = 1;
    function Yt(v) {
      try {
        let oe = cn[v] || cn[1];
        let isDuel = rt.current === "online" && coopMatchModeRef.current === "duel1v1";
        Ft.clear(), reachedCheckpoints.clear(), lastGuestCpReqAt = 0, mS(oe.biomeId), ne.rebuildBiome(oe.biomeId), ne.regenerateRunMap(oe.biomeId, null, v), ne.setRunProgress({ switchActivated: false, relicsCollected: 0, relicTarget: oe.relicTarget, portalAwakened: false }), _cachedColliders = ne.getColliders(), _refreshFireflies(oe.biomeId), lt = rd(oe.biomeId), I.background && I.background.setHex ? I.background.setHex(oe.skyHex) : I.background = new da(oe.skyHex), R.color.setHex(oe.skyHex), R.density = It ? Math.min(0.0122, oe.fogDensity * 0.88) : oe.fogDensity, Ae.color.setHex(oe.sunHex), ke.color.setHex(oe.hemiSkyHex), ue.root.position.set(0, Vt(0, 0, oe.biomeId), 0), ue.root.visible = !isDuel, runeSwitch.setBiomePosition(oe.biomeId), runeSwitch.setActivated(false), runeSwitch.root.visible = !isDuel, duelArenaRing.position.set(0, Vt(0, 0, oe.biomeId) + 0.16, 0), duelArenaRing.visible = isDuel, $e.forEach((we, gt) => {
          let _e = !isDuel && gt < oe.relicTarget, pt = lt[gt] ?? Ul[gt];
          we.id = pt.id, we.root.position.set(pt.x, Vt(pt.x, pt.z, oe.biomeId), pt.z), we.root.visible = _e, we.collected = !_e, we.crystal.visible = _e, we.runeRing.visible = _e, we.beam.visible = _e;
        }), he.forEach((we) => {
          r8(we.root), Ve.remove(we.root);
        });
        let _initWaveRecent = [];
        he = isDuel ? [] : (oe.sentinels || []).map((we) => {
          let gt = we.archetype || (we.isBoss ? "boss" : getBiomeDefaultArchetype(oe.biomeId));
          let meta = getEnemyArchetypeStats(gt);
          let _e = we.isBoss
            ? we.bossHp ?? (v >= 5 ? 115 : v === 4 ? 90 : 65)
            : Math.max(5, Math.round(oe.sentinelHp * (meta.hpMult || 1)));
          let pt = NL(we.x, we.z, we.angle, Ze, !!we.isBoss, _e, gt, we.bossVariant ?? oe.bossVariant ?? "standard", we.twinSide, oe.biomeId);
          pt.zoneId = we.zoneId || "";
          if (!we.isBoss) _initWaveRecent.push(gt);
          return Ve.add(pt.root), pt;
        });
        _recentWaveArchetypes = _initWaveRecent.slice(-8);
        _waveRotationSeed = v * 7 + 3;
        Tt.forEach((we) => {
          we.active = false, we.hp = 0, we.life = 0, we.root.visible = false, we.hpBarGroup.visible = false;
          we.applyBiomeTheme?.(oe.biomeId);
        });
        sealsLit = 0, dragonEggSpawned = false, dragonEggCollected = false, sealPromptThrottle = 0, lastGuestSealReqAt = 0, lastGuestEggReqAt = 0, arenaSeals.forEach((seal, sIdx) => {
          if (!seal || !seal.root) return;
          let lvSealTarget = oe.sealTarget || 0;
          let spPos = Array.isArray(oe.sealPositions) ? oe.sealPositions[sIdx] : null;
          if (spPos) {
            seal.x = spPos.x;
            seal.z = spPos.z;
          }
          seal.setTheme?.(oe.sealKind || "dragon_seal");
          seal.root.position.set(seal.x, Vt(seal.x, seal.z, oe.biomeId), seal.z);
          seal.setLit?.(false);
          seal.chargeProgress = 0;
          seal.root.visible = !isDuel && lvSealTarget > 0 && sIdx < lvSealTarget;
          if (seal.tetherMesh) seal.tetherMesh.visible = false;
        });
        if (dragonEgg && dragonEgg.root) {
          dragonEgg.spawned = false;
          dragonEgg.collected = false;
          dragonEgg.root.visible = false;
        }
        missionCtrl.configureLevel(v, oe, isDuel, he);
        _missionLastNetSyncAt = 0;
        at.current.onMissionStateUpdate?.(missionCtrl.getSyncPayload(), true);
        Nt.shadowMap.enabled && (Nt.shadowMap.needsUpdate = true);
      } catch (initErr) {
        console.error("[LevelInit] Error during level reset:", initErr);
      }
    }
    let y = Am(Ze, de.current, COOP_COLOR_PRESETS.player1);
    eqVisRef.current && Lm(y, de.current, COOP_COLOR_PRESETS.player1, eqVisRef.current);
    z.current = y, Object.keys(y.weaponMeshes).forEach((v) => {
      y.weaponMeshes[v].visible = v === Re.current;
    }), I.add(y.root);
    let re = Zy(Ze, Se.current);
    Y.current = re, I.add(re.root);
    let ve = PL(Ze);
    ve.root.visible = false, I.add(ve.root);
    let xe = LL(Ze);
    xe.root.visible = false, I.add(xe.root);
    let Le = IL(Ze);
    Le.root.visible = false, I.add(Le.root);
    let Lt = Array.from({ length: 8 }, () => {
      let v = kL(Ze);
      return I.add(v.root), v;
    }), na = Array.from({ length: 5 }, () => {
      let v = HL(Ze);
      return I.add(v.root), v;
    }), Tt = Array.from({ length: 10 }, () => {
      let v = zL(Ze);
      return I.add(v.root), v;
    }), Fa = 0, Ua = 0, pn = 0, jn = false, mn = 0, hi = 0, pi = 0, jo = false, _s = new Ma(0.24, 0), _sHalo = new Ma(0.35, 0), Jn = Array.from({ length: 72 }, () => {
      let v = new qe({ color: 12616956, emissive: 12616956, emissiveIntensity: 1.75, roughness: 0.16, metalness: 0.15, flatShading: true });
      let haloMat = new sa({ color: 12616956, transparent: true, opacity: 0.42, depthWrite: false, blending: _addBlend });
      let oe = new T(_s, v);
      let halo = new T(_sHalo, haloMat);
      oe.add(halo);
      return oe.visible = false, I.add(oe), { mesh: oe, mat: v, haloMat, active: false, visualOnly: false, vx: 0, vy: 0, vz: 0, life: 0, damage: 2, isEnemy: false, appliesChill: false, appliesStun: false, isPiercing: false, homingTarget: "none", homingTimer: 0, triggersChain: false, explodesNova: false, grantUlti: true, vampiricHeal: 0, manaOnHit: 0, aoeBlastRadius: 0, aoeBlastColor: 16347926, hitSet: /* @__PURE__ */ new Set(), hitMinionSet: /* @__PURE__ */ new Set() };
    }), mi = Array.from({ length: 72 }, () => {
      let v = UL(Ze);
      return v.visualOnly = false, I.add(v.group), v;
    }), yr = new kt(0.055, 0.055, 1, 5), Zl = Array.from({ length: 28 }, () => {
      let v = new sa({ color: 15235577, transparent: true, opacity: 0.92, depthWrite: false, blending: _addBlend }), oe = new T(yr, v);
      return oe.visible = false, I.add(oe), { mesh: oe, mat: v, life: 0, maxLife: 0.24, baseLen: 1 };
    }), vd = new ti(0.7, 1, 24), vdInner = new ti(0.48, 0.56, 6), jl = Array.from({ length: 22 }, () => {
      let v = new sa({ color: 16096779, transparent: true, opacity: 0.88, side: la, depthWrite: false, blending: _addBlend }), oe = new T(vd, v);
      let innerRing = new T(vdInner, v);
      innerRing.position.z = 0.01;
      oe.add(innerRing);
      return oe.rotation.x = -Math.PI / 2, oe.visible = false, I.add(oe), { mesh: oe, mat: v, life: 0, maxLife: 0.42, maxRadius: 4.5 };
    }), cu = new kt(0.9, 1.55, 20, 12, 1, true), L = Array.from({ length: 10 }, () => {
      let v = new sa({ color: 16498468, transparent: true, opacity: 0.82, side: la, depthWrite: false, blending: _addBlend }), oe = new T(cu, v);
      return oe.visible = false, I.add(oe), { mesh: oe, mat: v, life: 0 };
    }), j = new Ne(), Ie = new T(new Ss(0.65, 16, 14), new sa({ color: 1573906 })), be = new T(new ln(1.5, 0.08, 10, 32), new sa({ color: 14753096, transparent: true, opacity: 0.88 })), Te = new T(new ln(2.3, 0.06, 10, 32), new sa({ color: 9647082, transparent: true, opacity: 0.7 }));
    Te.rotation.x = Math.PI / 2, j.add(Ie, be, Te), j.visible = false, I.add(j);
    let Pt = 0, Zt = 0, Et = 0, Ot = 0, ea = false, ma = new Ne(), Ia = [], oa = [], za = new sa({ color: 1841431, transparent: true, opacity: 0.78, depthWrite: false, side: la });
    Ia.push({ mat: za, baseOpacity: 0.78 });
    let On = new T(new Es(3.4, 24), za);
    On.rotation.x = -Math.PI / 2, On.position.y = 0.01, ma.add(On);
    let gn = new sa({ color: 16347926, transparent: true, opacity: 0.72, depthWrite: false, side: la });
    Ia.push({ mat: gn, baseOpacity: 0.72 });
    let nn = new T(new Es(1.65, 20), gn);
    nn.rotation.x = -Math.PI / 2, nn.position.y = 0.025, ma.add(nn);
    let _i = new sa({ color: 16096779, transparent: true, opacity: 0.46, depthWrite: false, side: la });
    Ia.push({ mat: _i, baseOpacity: 0.46 });
    let ia = new T(new ti(5.6, 7.2, 36), _i);
    ia.rotation.x = -Math.PI / 2, ia.position.y = 0.018, ma.add(ia);
    let Ci = new sa({ color: 789001, transparent: true, opacity: 0.88, depthWrite: false });
    Ia.push({ mat: Ci, baseOpacity: 0.88 });
    let Ja = new sa({ color: 16498468, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    Ia.push({ mat: Ja, baseOpacity: 0.92 });
    let vr = new qe({ color: 4472892, emissive: 8138002, emissiveIntensity: 0.45, roughness: 0.88, metalness: 0.12, transparent: true, opacity: 0.96 });
    Ia.push({ mat: vr, baseOpacity: 0.96 });
    for (let v = 0; v < 10; v++) {
      let oe = v / 10 * Math.PI * 2 + (v % 2 === 0 ? 0.14 : -0.11), we = 2.6 + v % 3 * 0.45, gt = 2.3 + (v + 1) % 3 * 0.4, _e = Math.sin(oe) * (1.1 + we * 0.5), pt = Math.cos(oe) * (1.1 + we * 0.5), Fe = new T(new We(0.36, 0.05, we), Ci);
      Fe.position.set(_e, 0.03, pt), Fe.rotation.y = oe;
      let vt = new T(new We(0.14, 0.07, we * 0.92), Ja);
      vt.position.set(_e, 0.045, pt), vt.rotation.y = oe, ma.add(Fe, vt);
      let ft = oe + (v % 2 === 0 ? 0.34 : -0.34), De = Math.sin(oe) * (1.1 + we), bt = Math.cos(oe) * (1.1 + we), et = De + Math.sin(ft) * (gt * 0.5), Me = bt + Math.cos(ft) * (gt * 0.5), je = new T(new We(0.26, 0.045, gt), Ci);
      je.position.set(et, 0.03, Me), je.rotation.y = ft;
      let Je = new T(new We(0.1, 0.06, gt * 0.9), Ja);
      Je.position.set(et, 0.042, Me), Je.rotation.y = ft, ma.add(je, Je);
    }
    let Di = new En(0.45, 0);
    for (let v = 0; v < 12; v++) {
      let oe = v / 12 * Math.PI * 2 + 0.2, we = v % 2 === 0 ? 2.15 : 4.45, gt = new T(Di, vr);
      gt.position.set(Math.sin(oe) * we, 0.22, Math.cos(oe) * we), gt.scale.set(0.85, 0.7 + v % 3 * 0.32, 0.9), gt.rotation.set((v % 2 ? 1 : -1) * 0.35, oe, 0.25), ma.add(gt), oa.push(gt);
    }
    ma.visible = false, I.add(ma);
    let Eo = 0, io = new Ne(), Cs = [], Ya = new sa({ color: 15680580, transparent: true, opacity: 0.86, side: la, depthWrite: false });
    Cs.push({ mat: Ya, baseOpacity: 0.86 });
    let gi = new T(new ti(1.45, 2.38, 28, 1, -Math.PI * 0.92, Math.PI * 0.84), Ya);
    gi.rotation.x = -Math.PI / 2;
    let Yi = new sa({ color: 16347926, transparent: true, opacity: 0.92, side: la, depthWrite: false });
    Cs.push({ mat: Yi, baseOpacity: 0.92 });
    let In = new T(new ti(1.75, 2.34, 28, 1, -Math.PI * 0.86, Math.PI * 0.72), Yi);
    In.rotation.x = -Math.PI / 2, In.position.y = 0.08;
    let ai = new sa({ color: 16707722, transparent: true, opacity: 0.96, side: la, depthWrite: false });
    Cs.push({ mat: ai, baseOpacity: 0.96 });
    let Jo = new T(new ti(2.04, 2.38, 28, 1, -Math.PI * 0.8, Math.PI * 0.6), ai);
    Jo.rotation.x = -Math.PI / 2, Jo.position.y = 0.16;
    let bd = new T(new ti(1.85, 2.32, 24, 1, -Math.PI * 0.82, Math.PI * 0.64), Yi);
    bd.rotation.set(-Math.PI / 2 + 0.18, 0, 0.16), bd.position.y = 0.34;
    let wS = new Ut(0.28, 1.35, 6), $m = new T(wS, Yi);
    $m.position.set(-2.05, 0.1, 0.15), $m.rotation.z = Math.PI * 0.42, $m.rotation.y = 0.3;
    let e0 = new T(wS, Yi);
    e0.position.set(2.05, 0.1, 0.15), e0.rotation.z = -Math.PI * 0.42, e0.rotation.y = -0.3, io.add(gi, In, Jo, bd, $m, e0), io.visible = false, I.add(io);
    let d1 = false, uu = 0, b3 = 0.92, Md = 0, Ed = 0, el = 0, tl = 1, TS = 9, f1 = /* @__PURE__ */ new Set(), h1 = /* @__PURE__ */ new Set(), Qo = new Ne(), yh = [], _S = [], CS = new sa({ color: 16707722, transparent: true, opacity: 0.72, side: la, depthWrite: false });
    yh.push({ mat: CS, baseOpacity: 0.72 });
    let p1 = new T(new kt(1.65, 0.45, 7.6, 14, 1, true), CS);
    p1.position.y = 3.8, Qo.add(p1);
    let m1 = new sa({ color: 16347926, transparent: true, opacity: 0.56, side: la, depthWrite: false });
    yh.push({ mat: m1, baseOpacity: 0.56 });
    let g1 = new T(new kt(2.85, 0.95, 6.8, 16, 1, true), m1);
    g1.position.y = 3.5, Qo.add(g1);
    let RS = new sa({ color: 15680580, transparent: true, opacity: 0.85, side: la, depthWrite: false });
    yh.push({ mat: RS, baseOpacity: 0.85 });
    for (let v = 0; v < 4; v++) {
      let oe = new T(new ln(0.95 + v * 0.48, 0.1, 8, 28), RS);
      oe.rotation.x = Math.PI / 2 + (v % 2 === 0 ? 0.18 : -0.18), oe.position.y = 0.75 + v * 1.65, Qo.add(oe), _S.push(oe);
    }
    let x1 = new T(new ti(2.1, 4.2, 32), m1);
    x1.rotation.x = -Math.PI / 2, x1.position.y = 0.08, Qo.add(x1), Qo.visible = false, I.add(Qo);
    let al = 0, t0 = 0, Gn = 0, Fn = 0, vh = 3, y1 = new sa({ color: 1096065, transparent: true, opacity: 0.72, side: la, depthWrite: false }), br = new T(new ti(4.9, 5.75, 36), y1);
    br.rotation.x = -Math.PI / 2, br.visible = false, I.add(br);
    let a0 = false, bh = 0, Mh = 0, n0 = 0, Eh = 0, i0 = 0, o0 = 0, AS = 2, v1 = false, Sd = 0, M3 = 0, E3 = 0, b1 = 0, M1 = 1, E1 = 5, du = [0, 0, 0, 0, 0], Sh = 0, S3 = new ti(0.22, 0.94, 24), S3Border = new ti(0.9, 1.02, 28), _aoeBorderMat = new sa({ color: 0xfef08a, transparent: true, opacity: 0.92, side: la, depthWrite: false, blending: _addBlend }), w3 = new kt(0.75, 1.15, 16, 14, 1, true), T3 = new Es(1, 24), _3 = new qe({ color: 4531989, roughness: 0.9, metalness: 0.05 }), LS = new qe({ color: 2278750, emissive: 1409085, emissiveIntensity: 0.5, roughness: 0.5 }), C3 = new Ut(0.24, 2.2, 6), R3 = new Ut(0.14, 1.45, 5), _s1FallGeo = new En(0.55, 0), S1 = Array.from({ length: 18 }, () => {
      let v = new sa({ color: 16007006, transparent: true, opacity: 0.65, side: la, depthWrite: false }), oe = new T(S3, v);
      oe.rotation.x = -Math.PI / 2, oe.visible = false, I.add(oe);
      let borderMesh = new T(S3Border, _aoeBorderMat);
      borderMesh.rotation.x = -Math.PI / 2, borderMesh.visible = false, I.add(borderMesh);
      let we = new sa({ color: 16007006, transparent: true, opacity: 0.85, side: la, depthWrite: false }), gt = new T(w3, we);
      gt.visible = false, I.add(gt);
      let fallMat = new qe({ color: 16007006, emissive: 16007006, emissiveIntensity: 1.5, roughness: 0.28, metalness: 0.2, flatShading: true });
      let fallMesh = new T(_s1FallGeo, fallMat);
      fallMesh.visible = false, I.add(fallMesh);
      let _e = new sa({ color: 1096065, transparent: true, opacity: 0.42, side: la, depthWrite: false }), pt = new T(T3, _e);
      pt.rotation.x = -Math.PI / 2, pt.visible = false, I.add(pt);
      let Fe = new Ne();
      for (let vt = 0; vt < 5; vt++) {
        let ft = vt / 5 * Math.PI * 2 + 0.3, De = vt === 0 ? 0.15 : 0.68, bt = new T(C3, vt % 2 === 0 ? _3 : LS);
        bt.position.set(Math.cos(ft) * De, 0.9, Math.sin(ft) * De), bt.rotation.z = -Math.cos(ft) * 0.36, bt.rotation.x = Math.sin(ft) * 0.36, Fe.add(bt);
        let et = new T(R3, LS);
        et.position.set(Math.cos(ft + 0.5) * 0.95, 0.55, Math.sin(ft + 0.5) * 0.95), et.rotation.z = -Math.cos(ft + 0.5) * 0.55, et.rotation.x = Math.sin(ft + 0.5) * 0.55, Fe.add(et);
      }
      return Fe.visible = false, I.add(Fe), { ringMesh: oe, ringMat: v, borderMesh, beamMesh: gt, beamMat: we, fallMesh, fallMat, poolMesh: pt, poolMat: _e, rootClusterGroup: Fe, active: false, zoneKind: "meteor", x: 0, z: 0, radius: 2.5, timer: 0, duration: 0.9, damageAmount: 1, tallReach: false, detonated: false, detonateLife: 0, lingerTimer: 0, lingerDuration: 0, debuffTickAccum: 0 };
    }), _bwRingGeo = new ln(1, 0.18, 7, 28), _bwSkirtGeo = new kt(1.04, 0.92, 0.65, 22, 1, true), _bwSweepArcGeo = new ti(0.7, 1.95, 18, 1, -Math.PI * 0.44, Math.PI * 0.88), _bwSweepBarGeo = new We(2.8, 0.32, 0.52), _bwVortexConeGeo = new kt(1.65, 0.45, 4.4, 12, 1, true), _bwVortexRingGeo = new ln(1.18, 0.1, 6, 18), _bwSpireGeo = new Ut(0.95, 5.4, 7), _bwSpireRingGeo = new ti(0.85, 1.28, 18), bossWaves = Array.from({ length: 14 }, () => {
      let root = new Ne();
      let mat = new sa({ color: 0xf43f5e, transparent: true, opacity: 0.82, side: la, depthWrite: false, blending: _addBlend });
      let coreMat = new qe({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 1.45, roughness: 0.2, metalness: 0.15, transparent: true, opacity: 0.9, flatShading: true });
      let ringGroup = new Ne();
      let rTorus = new T(_bwRingGeo, coreMat);
      rTorus.rotation.x = Math.PI / 2, rTorus.position.y = 0.28;
      let rSkirt = new T(_bwSkirtGeo, mat);
      rSkirt.position.y = 0.36;
      ringGroup.add(rTorus, rSkirt), ringGroup.visible = false;
      let sweepGroup = new Ne();
      let swArc = new T(_bwSweepArcGeo, mat);
      swArc.rotation.x = -Math.PI / 2, swArc.rotation.z = Math.PI / 2, swArc.position.y = 0.85;
      let swBar = new T(_bwSweepBarGeo, coreMat);
      swBar.position.set(0, 0.95, 0.45);
      sweepGroup.add(swArc, swBar), sweepGroup.visible = false;
      let vortexGroup = new Ne();
      let vxCone = new T(_bwVortexConeGeo, mat);
      vxCone.position.y = 2.2;
      let vxR1 = new T(_bwVortexRingGeo, coreMat);
      vxR1.rotation.x = Math.PI / 2 + 0.18, vxR1.position.y = 0.85;
      let vxR2 = new T(_bwVortexRingGeo, coreMat);
      vxR2.rotation.x = Math.PI / 2 - 0.18, vxR2.position.y = 2.45, vxR2.scale.setScalar(1.25);
      vortexGroup.add(vxCone, vxR1, vxR2), vortexGroup.visible = false;
      let pillarGroup = new Ne();
      let plSpire = new T(_bwSpireGeo, coreMat);
      plSpire.position.y = 2.7;
      let plBase = new T(_bwSpireRingGeo, mat);
      plBase.rotation.x = -Math.PI / 2, plBase.position.y = 0.14;
      pillarGroup.add(plSpire, plBase), pillarGroup.visible = false;
      root.add(ringGroup, sweepGroup, vortexGroup, pillarGroup), root.visible = false, I.add(root);
      return { root, mat, coreMat, ringGroup, sweepGroup, vortexGroup, pillarGroup, active: false, waveKind: "ring", x: 0, z: 0, dirX: 0, dirZ: 1, yaw: 0, radius: 1, maxRadius: 6, speed: 12, life: 0, maxLife: 0.6, damage: 1, statusKind: "", height: 2.0, colorHex: 0xf43f5e, hitPlayer: false, tickAccum: 0, hitSummons: /* @__PURE__ */ new Set() };
    }), _triShaftGeo = new kt(0.042, 0.048, 1.85, 6), _triGuardGeo = new We(0.56, 0.065, 0.095), _triCenterGeo = new Ut(0.068, 0.68, 4), _triSideGeo = new Ut(0.05, 0.48, 4), _triHaloGeo = new ln(0.32, 0.045, 5, 14), _triShaftMat = new qe({ color: 0x0e7490, emissive: 0x0891b2, emissiveIntensity: 0.55, metalness: 0.72, roughness: 0.24, flatShading: true }), _triGoldMat = new qe({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.35, metalness: 0.85, roughness: 0.2, flatShading: true }), _triProngMat = new qe({ color: 0xa5f3fc, emissive: 0x06b6d4, emissiveIntensity: 1.55, metalness: 0.55, roughness: 0.16, flatShading: true }), _triHaloMat = new sa({ color: 0x67e8f9, transparent: true, opacity: 0.78, side: la, depthWrite: false, blending: _addBlend }), tridentPool = Array.from({ length: 6 }, () => {
      let grp = new Ne();
      let sh = new T(_triShaftGeo, _triShaftMat);
      sh.rotation.x = Math.PI / 2, sh.position.z = -0.1;
      let gd = new T(_triGuardGeo, _triGoldMat);
      gd.position.z = 0.78;
      let cp = new T(_triCenterGeo, _triProngMat);
      cp.rotation.x = Math.PI / 2, cp.position.z = 1.18;
      let lp = new T(_triSideGeo, _triProngMat);
      lp.rotation.set(Math.PI / 2, 0, 0.16), lp.position.set(-0.24, 0, 1.08);
      let rp = new T(_triSideGeo, _triProngMat);
      rp.rotation.set(Math.PI / 2, 0, -0.16), rp.position.set(0.24, 0, 1.08);
      let halo = new T(_triHaloGeo, _triHaloMat);
      halo.position.z = 0.65;
      grp.add(sh, gd, cp, lp, rp, halo), grp.visible = false, I.add(grp);
      return { group: grp, halo, active: false, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, damage: 3, isPiercing: true, grantUlti: true, visualOnly: false, knockback: 10, chillSec: 2.4, burstOnHit: false, sourceSkill: "trident", hitSet: /* @__PURE__ */ new Set() };
    }), _aqWaveArchGeo = new kt(1.85, 2.55, 5.2, 12, 1, true, 0, Math.PI), _aqWaveFoamGeo = new ln(2.25, 0.24, 6, 16, Math.PI), _aqWaveWakeGeo = new ti(0.95, 2.75, 16, 1, -Math.PI * 0.44, Math.PI * 0.88), aquosWaves = Array.from({ length: 2 }, () => {
      let grp = new Ne();
      let wMat = new qe({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.95, transparent: true, opacity: 0.84, roughness: 0.18, metalness: 0.25, side: la, flatShading: true });
      let fMat = new sa({ color: 0xe0f2fe, transparent: true, opacity: 0.92, side: la, depthWrite: false, blending: _addBlend });
      let arch = new T(_aqWaveArchGeo, wMat);
      arch.rotation.set(Math.PI / 2, Math.PI / 2, 0), arch.position.set(0, 1.25, 0.25);
      let foam = new T(_aqWaveFoamGeo, fMat);
      foam.rotation.set(0, 0, 0), foam.position.set(0, 2.1, 0.72);
      let wake = new T(_aqWaveWakeGeo, fMat);
      wake.rotation.set(-Math.PI / 2, 0, Math.PI / 2), wake.position.set(0, 0.14, -0.3);
      grp.add(arch, foam, wake), grp.visible = false, I.add(grp);
      return { group: grp, wMat, fMat, active: false, x: 0, z: 0, dirX: 0, dirZ: 1, yaw: 0, speed: 19.5, life: 0, maxLife: 1.05, damage: 6, visualOnly: false, hitSet: /* @__PURE__ */ new Set(), splashTick: 0 };
    }), A3 = new Ma(0.32, 0), L3 = new qe({ color: 1096065, emissive: 1096065, emissiveIntensity: 0.9, roughness: 0.2 }), wh = Array.from({ length: 6 }, () => {
      let v = new T(A3, L3);
      return v.visible = false, I.add(v), { mesh: v, active: false, x: 0, z: 0, life: 0, attracted: false };
    }), w1 = 95, I3 = new Ma(0.06, 0), IS = new sa({ color: 16639626, transparent: true, opacity: 0.72 }), wd = new ui(I3, IS, w1);
    wd.frustumCulled = false;
    let P3 = Array.from({ length: w1 }, () => {
      let v = Math.random() * Math.PI * 2, oe = 4 + Math.random() * 54, fx = Math.cos(v) * oe, fz = Math.sin(v) * oe, fh0 = 0.7 + Math.random() * 2.2;
      return { x: fx, z: fz, offset: Math.random() * 10, height: fh0, baseY: fh0 };
    });
    I.add(wd);
    let s0 = 48, k3 = new Ma(0.085, 0), PS = new sa({ color: 0xffffff, transparent: true, opacity: 0.95 }), nl = new ui(k3, PS, s0), _sparkCol = new da(16096779), _sparkCursor = 0;
    nl.frustumCulled = false, nl.visible = false, I.add(nl);
    let Th = Array.from({ length: s0 }, (_, si) => {
      nl.setColorAt(si, _sparkCol);
      return { pos: new Ee(), vel: new Ee(), life: 0, maxLife: 0.5 };
    });
    if (nl.instanceColor) nl.instanceColor.needsUpdate = true;
    function wt(v, oe, we, gt, burstCap = 0) {
      let poolCap = Math.max(1, Math.min(s0, nl.count || s0));
      let defaultBurst = It ? Math.max(6, Math.min(10, Math.round(_activeProf.sparks * 0.35))) : Math.max(10, Math.min(16, Math.round(_activeProf.sparks * 0.45)));
      let count = burstCap > 0 ? Math.min(poolCap, burstCap) : Math.min(poolCap, defaultBurst);
      _sparkCol.set(gt);
      nl.visible = true;
      for (let _e = 0; _e < count; _e++) {
        let slot = _sparkCursor % poolCap;
        _sparkCursor = (slot + 1) % poolCap;
        let pt = Math.random() * Math.PI * 2, Fe = Math.random() * Math.PI * 0.65, vt = 2.6 + Math.random() * 4.2;
        Th[slot].pos.set(v, oe, we), Th[slot].vel.set(Math.cos(pt) * Math.cos(Fe) * vt, Math.sin(Fe) * vt + 1.5, Math.sin(pt) * Math.cos(Fe) * vt), Th[slot].life = 0.55, Th[slot].maxLife = 0.55;
        nl.setColorAt(slot, _sparkCol);
      }
      if (nl.instanceColor) nl.instanceColor.needsUpdate = true;
    }
    Yt(fe.current), aa(nt.current), jt.current = Yt, Ze || Nt.compile(I, He);
    let Jl = 0, _hitstopCd = 0, _triggerImpactFeel = (shake = 0.2, stopSec = 0.032) => {
      if (shake > 0) xi = Math.max(xi, shake);
      if (stopSec > 0 && _hitstopCd <= 0) {
        let cap = rt.current === "online" ? 0.024 : (It ? 0.034 : 0.046);
        Jl = Math.max(Jl, Math.min(cap, stopSec));
        _hitstopCd = 0.24;
      }
    }, H3 = 1, Ql = [], il = (v, oe, we, gt, _e, pt = false) => {
      Ql.length >= 24 && Ql.shift(), Ql.push({ id: H3++, text: v, x: oe + (Math.random() - 0.5) * 0.5, y: we, z: gt + (Math.random() - 0.5) * 0.5, vy: pt ? 2.6 : 1.9, colorHex: _e, isCrit: pt, life: pt ? 0.95 : 0.78, maxLife: pt ? 0.95 : 0.78 });
    }, _h = (v, oe) => {
      let we = wh.find((pt) => !pt.active);
      if (!we) return;
      let gt = St.clamp(v, -tt + 1.5, tt - 1.5), _e = St.clamp(oe, -tt + 1.5, tt - 1.5);
      we.active = true, we.x = gt, we.z = _e, we.life = 14, we.attracted = false, we.mesh.position.set(gt, Vt(gt, _e) + 0.85, _e), we.mesh.visible = true;
    }, le = 0, ce = 5.5, _t = Vt(le, ce), Vn = 0, kS = 0, HS = 0, Jt = 0, ni = true, $l = 0, r0 = 0, DS = 1, $o = -1.2, es = 5.2, Mr = _t + 1.5, ec = 1.4, So = 0, l0 = 0, sharkPhase = "follow", sharkTimer = 0, sharkDur = 0.34, sharkStartX = -1.2, sharkStartY = _t + 1.5, sharkStartZ = 5.2, sharkTargetX = 0, sharkTargetY = _t + 1.2, sharkTargetZ = 0, sharkTargetEnemy = null, sharkTargetMinion = null, sharkTargetDuelId = null, sharkHitDone = false, petPhase = "follow", petTelegraphTimer = 0, petTelegraphDur = 0.28, petPendingIsHeal = false, petPendingTargetEnemy = null, petPendingTargetMinion = null, petPendingTargetDuelId = null, petPendingX = 0, petPendingY = 0, petPendingZ = 0, dragonAimPitch = -0.14, dragonBreathMaxDur = 0.42, js = 0, ol = 0, Js = 0, fu = 0, NS = 7, hu = 0, BS = 5, pu = 0, ts = 0, oo = 0, shieldHp = 0, shieldMaxHp = 0, shieldMaxDuration = 0, shieldFlashTimer = 0, fortifyTimer = 0, bladeTempestTimer = 0, bladeTempestTick = 0, ultiCooldown = 0, ultiCooldownMax = 18, as = 0, Ch = 0, so = 0, Bo = 0, Rh = 0, ns = 0, Qs = 0, c0 = 8, is = false, mu = false, Td = false, tc = false, gu = 0, xu = 0, u0 = 0, Tn = 0, ii = 0, d0 = false, sl = 0, Ah = 0, ac = 0, T1 = 0.42, Lh = 0, _d = 0, os = 0, rl = 0, _1 = 0.24, Ki = null, oi = "none", wo = 0, Er = 0.45, Sr = 0, Rs = 0.24, $s = -Math.PI / 2, nc = 0.8, ic = 0, f0 = "sword", Zi = 0, xi = 0, C1 = 0, Ih = false, oc = 0, sc = 0, R1 = 4.6, ro = 0, As = 100, un = As, Ls = 0.25, yu = 0.44, rc = 11.8;
    const resetAllPetAndCompanionStates = (snapToHero = false, clearDragon = false) => {
      sharkPhase = "follow";
      sharkTimer = 0;
      sharkTargetEnemy = null;
      sharkTargetMinion = null;
      sharkTargetDuelId = null;
      sharkHitDone = false;
      petPhase = "follow";
      petTelegraphTimer = 0;
      petPendingIsHeal = false;
      petPendingTargetEnemy = null;
      petPendingTargetMinion = null;
      petPendingTargetDuelId = null;
      So = 0;
      if (re.sharkTelegraphRing) re.sharkTelegraphRing.visible = false;
      if (re.petTelegraphRing) re.petTelegraphRing.visible = false;
      if (re.sharkJawPivot) re.sharkJawPivot.rotation.x = 0.05;
      if (re.bodyGroup) {
        re.bodyGroup.rotation.x = 0;
        re.bodyGroup.rotation.z = 0;
      }
      if (clearDragon) {
        Tn = 0;
        sl = 0;
        dragonAimPitch = -0.14;
        ve.root.visible = false;
        ve.breathConeMesh.visible = false;
        if (ve.jawEmberMesh) ve.jawEmberMesh.visible = false;
        al = 0;
        Qo.visible = false;
        ii = 0;
        y.witchWingsGroup.visible = false;
        bladeTempestTimer = 0;
      }
      if (snapToHero) {
        let _c = Math.cos(Jt), _s = Math.sin(Jt);
        $o = le - _c * 1.15 - _s * 0.65;
        es = ce + _s * 1.15 - _c * 0.65;
        Mr = _t + 1.48;
        re.root.position.set($o, Mr, es);
        re.root.rotation.y = Jt;
      }
      re.root.visible = Se.current !== "none" && Boolean(di[Se.current]);
    };
    const resetSharkPetState = resetAllPetAndCompanionStates;
    resetPetRef.current = (snap = true, clearDragon = false) => resetAllPetAndCompanionStates(snap, clearDragon);
    ou.set(le, _t + 1.25, ce), He.position.set(le + 2, _t + 2.8, ce + 6), He.lookAt(ou);
    let A1 = 0, L1 = 0, Is = {}, I1 = (v, oe = true, we = 0) => {
      oe && (oc += 1, sc = R1 + pe.current.comboWindowBonusSec);
      const cdScale = ultiCooldown > 0 ? 0.2 : 1;
      Tn <= 0 && al <= 0 && bladeTempestTimer <= 0 && v > 0 && (ro = Math.min(100, ro + v * 0.58 * cdScale * pe.current.ultiChargeMult)), we > 0 && (un = Math.min(As, un + we));
    }, ka = (v, oe, we, gt, _dur = 0.42) => {
      let _e = jl.find((pt) => pt.life <= 0);
      _e && (_e.life = _dur, _e.maxLife = _dur, _e.maxRadius = we, _e.mat.color.setHex(gt), _e.mat.opacity = 0.92, _e.mesh.position.set(v, Vt(v, oe) + 0.16, oe), _e.mesh.rotation.z = Math.random() * Math.PI, _e.mesh.scale.setScalar(0.35), _e.mesh.visible = true);
    }, Ph = (v, oe, we, gt, _e, pt, Fe = 15235577, _dur = 0.24) => {
      let vt = Zl.find((De) => De.life <= 0);
      if (!vt) return;
      wn.set(v, oe, we), dh.set(gt, _e, pt), Qy.subVectors(dh, wn);
      let ft = Math.max(0.05, Qy.length());
      vt.mesh.position.addVectors(wn, dh).multiplyScalar(0.5), vt.baseLen = ft, vt.mesh.scale.set(1, ft, 1), Qy.normalize(), fh.setFromUnitVectors(d8, Qy), vt.mesh.quaternion.copy(fh), vt.mat.color.setHex(Fe), vt.mat.opacity = 0.95, vt.life = _dur, vt.maxLife = _dur, vt.mesh.visible = true;
    }, _spawnPillar = (px, pz, colorHex, life = 0.7, scale = 1.2, opacity = 0.88) => {
      let chosen = null;
      for (let i = 0; i < L.length; i++) {
        if (L[i].life <= 0) { chosen = L[i]; break; }
        if (!chosen || L[i].life < chosen.life) chosen = L[i];
      }
      if (!chosen) return;
      let cx = St.clamp(px, -tt + 1.5, tt - 1.5), cz = St.clamp(pz, -tt + 1.5, tt - 1.5), cy = Vt(cx, cz);
      chosen.life = life, chosen.mat.color.setHex(colorHex), chosen.mat.opacity = opacity, chosen.mesh.position.set(cx, cy + 10, cz), chosen.mesh.scale.setScalar(scale), chosen.mesh.visible = true;
    }, _spawnTridentProj = (x, y0, z, vx, vy, vz, dmg, life = 0.85, opts = {}) => {
      let slot = tridentPool.find((p) => !p.active) || tridentPool[0];
      if (!slot) return;
      slot.active = true, slot.vx = vx, slot.vy = vy, slot.vz = vz, slot.life = life, slot.maxLife = life, slot.damage = dmg;
      slot.isPiercing = opts.isPiercing !== false, slot.grantUlti = opts.grantUlti !== false, slot.visualOnly = Boolean(opts.visualOnly);
      slot.knockback = opts.knockback ?? 10.5, slot.chillSec = opts.chillSec ?? 2.4, slot.burstOnHit = Boolean(opts.burstOnHit);
      slot.sourceSkill = opts.sourceSkill || "trident", slot.hitSet.clear();
      slot.group.position.set(x, y0, z), slot.group.scale.setScalar(opts.scale || 1.08);
      wn.set(vx, vy, vz), wn.lengthSq() > 1e-4 && (wn.normalize(), fh.setFromUnitVectors(gS, wn), slot.group.quaternion.copy(fh));
      slot.group.visible = true;
    }, _spawnAquosWave = (x, z, dirX, dirZ, dmg, visualOnly = false) => {
      let slot = aquosWaves.find((w) => !w.active) || aquosWaves[0];
      if (!slot) return;
      let len = Math.max(0.01, Math.hypot(dirX, dirZ));
      slot.active = true, slot.x = x, slot.z = z, slot.dirX = dirX / len, slot.dirZ = dirZ / len;
      slot.yaw = Math.atan2(slot.dirX, slot.dirZ), slot.speed = 19.5, slot.life = 1.05, slot.maxLife = 1.05;
      slot.damage = dmg, slot.visualOnly = Boolean(visualOnly), slot.hitSet.clear(), slot.splashTick = 0;
      slot.wMat.opacity = 0.84, slot.fMat.opacity = 0.92;
      slot.group.position.set(x, Vt(x, z), z), slot.group.rotation.set(0, slot.yaw, 0), slot.group.scale.setScalar(1), slot.group.visible = true;
    }, _actionSeq = 0, _r2 = (n) => Math.round((Number(n) || 0) * 100) / 100, _emitCoopAction = (payload) => {
      if (rt.current !== "online" || !payload) return;
      _actionSeq += 1;
      payload.seq = _actionSeq;
      if (!payload.slot) {
        let k0 = payload.kind || "attack";
        payload.slot = k0 === "weapon_skill" ? "weapon_skill" : k0 === "skill" ? "skill" : (k0 === "shield" || k0 === "shield_break") ? "shield" : k0 === "ulti" ? "ulti" : k0 === "pet_attack" ? "pet" : k0 === "dash" ? "dash" : "attack";
      }
      if (typeof payload.x !== "number") payload.x = _r2(le);
      if (typeof payload.y !== "number") payload.y = _r2(_t);
      if (typeof payload.z !== "number") payload.z = _r2(ce);
      if (typeof payload.yaw !== "number") payload.yaw = _r2(Jt);
      if (!payload.characterId) payload.characterId = de.current;
      if (!payload.weapon) payload.weapon = payload.weaponId || Re.current;
      payload.timestamp = Math.round(performance.now());
      at.current.onCoopActionIntent?.(payload);
    }, _spawnArcaneBurstTrails = (cx, cy, cz, colorHex, count = 4, radius = 2.4, rise = 1.6) => {
      let effCount = It ? Math.max(2, Math.ceil(count * 0.6)) : count;
      let baseAng = Math.random() * Math.PI * 2;
      for (let i = 0; i < effCount; i++) {
        let ang = baseAng + (i / effCount) * Math.PI * 2;
        Ph(cx, cy, cz, cx + Math.cos(ang) * radius, cy + rise * (0.65 + (i % 2) * 0.4), cz + Math.sin(ang) * radius, colorHex, 0.26);
      }
    }, _isCoopHostOnline = () => rt.current === "online" && coopMatchModeRef.current === "coop3" && isCoopHostRef.current && !fi.isPlaceholderMode(), _emitEnemyEvent = (evt) => {
      if (_isCoopHostOnline() && evt) at.current.onCoopEnemyEvent?.(evt);
    }, _lastCueAt = 0, _pushTacticalCue = (skillKind, force = false) => {
      if (!skillKind || $.current !== "playing") return;
      let nowMs = performance.now();
      if (!force && nowMs - _lastCueAt < 1850) return;
      let cue = getBossTacticalCue(skillKind, {
        shieldReady: pu <= 0.05 && un >= 40 && oo <= 0,
        ultiReady: ro >= 100 && ultiCooldown <= 0
      });
      if (cue) {
        _lastCueAt = nowMs;
        at.current.onBossTacticalCue?.(cue);
      }
    }, _DIR_SKILLS = /* @__PURE__ */ new Set(["charge", "dash_slash", "earth_fissure", "root_quake", "glacial_breath", "glacier_spire", "aether_spear", "ember_jet", "garuda_gale", "garuda_dive"]), _spawnBossWave = (wk, x, z, yaw, rad, spd, dur, colorHex, dmg = 1, statusKind = "", height = 2.0, fromSync = false) => {
      let slot = bossWaves.find((b0) => !b0.active) || bossWaves.reduce((best, b0) => (!best || b0.life < best.life ? b0 : best), null);
      if (!slot) return;
      let cx = St.clamp(x, -tt + 1.5, tt - 1.5), cz = St.clamp(z, -tt + 1.5, tt - 1.5), cy = Vt(cx, cz);
      let kind = wk === "sweep" || wk === "vortex" || wk === "wind_pillar" ? wk : "ring";
      slot.active = true, slot.waveKind = kind, slot.x = cx, slot.z = cz, slot.yaw = yaw || 0, slot.dirX = Math.sin(slot.yaw), slot.dirZ = Math.cos(slot.yaw), slot.radius = kind === "ring" ? 0.95 : Math.max(1.2, rad || 2.5), slot.maxRadius = Math.max(2.2, rad || 6.0), slot.speed = Math.max(0, spd || 0), slot.life = Math.max(0.25, dur || 0.6), slot.maxLife = slot.life, slot.damage = Math.max(1, dmg || 1), slot.statusKind = statusKind || "", slot.height = Math.max(1.1, height || 2.0), slot.colorHex = colorHex || 0xf43f5e, slot.hitPlayer = false, slot.tickAccum = 0.25, slot.hitSummons.clear();
      slot.mat.color.setHex(slot.colorHex), slot.mat.opacity = 0.84;
      slot.coreMat.color.setHex(slot.colorHex), slot.coreMat.emissive.setHex(slot.colorHex), slot.coreMat.opacity = 0.92;
      slot.ringGroup.visible = kind === "ring";
      slot.sweepGroup.visible = kind === "sweep";
      slot.vortexGroup.visible = kind === "vortex";
      slot.pillarGroup.visible = kind === "wind_pillar";
      slot.root.position.set(cx, cy, cz);
      slot.root.rotation.set(0, slot.yaw, 0);
      if (kind === "ring") slot.ringGroup.scale.set(0.95, 1.1, 0.95);
      else if (kind === "sweep") slot.sweepGroup.scale.set(Math.max(0.7, slot.maxRadius * 0.45), 1, 1);
      else if (kind === "vortex") slot.vortexGroup.scale.set(slot.maxRadius * 0.58, 1, slot.maxRadius * 0.58);
      else if (kind === "wind_pillar") slot.pillarGroup.scale.set(slot.maxRadius * 0.55, 0.25, slot.maxRadius * 0.55);
      slot.root.visible = true;
      if (!fromSync && _isCoopHostOnline()) {
        _emitEnemyEvent({ k: "wv", wk: kind, x: _r2(cx), z: _r2(cz), yaw: _r2(slot.yaw), rad: _r2(slot.maxRadius), spd: _r2(slot.speed), dur: _r2(slot.maxLife), c: slot.colorHex, dmg: slot.damage, st: slot.statusKind, h: _r2(slot.height) });
      }
    }, er = (v, oe, we, gt, _e = 16007006, pt = 1, Fe = false, vt = "meteor", ft = 0, fromSync = false) => {
      let De = S1.find((je) => !je.active);
      if (!De) return;
      let bt = St.clamp(v, -tt + 2, tt - 2), et = St.clamp(oe, -tt + 2, tt - 2);
      De.active = true, De.detonated = false, De.zoneKind = vt, De.x = bt, De.z = et, De.radius = we, De.duration = gt, De.timer = gt, De.damageAmount = pt, De.tallReach = Fe, De.lingerDuration = ft, De.lingerTimer = ft, De.debuffTickAccum = 0.25, De.ringMat.color.setHex(_e), De.beamMat.color.setHex(_e), De.poolMat.color.setHex(_e), De.fallMat.color.setHex(_e), De.fallMat.emissive.setHex(_e);
      let Me = Vt(bt, et);
      let hasFallProj = vt === "meteor" || vt === "inferno" || vt === "frost" || vt === "aether";
      De.ringMesh.position.set(bt, Me + 0.11, et), De.ringMesh.visible = true, De.borderMesh.position.set(bt, Me + 0.13, et), De.borderMesh.scale.setScalar(we), De.borderMesh.visible = true, De.beamMesh.visible = false, De.fallMesh.position.set(bt, Me + 14.5, et), De.fallMesh.scale.setScalar(St.clamp(we * 0.32, 0.72, 1.35)), De.fallMesh.visible = hasFallProj, De.poolMesh.position.set(bt, Me + 0.08, et), De.poolMesh.scale.setScalar(we), De.poolMesh.visible = false, De.rootClusterGroup.position.set(bt, Me, et), De.rootClusterGroup.scale.set(Math.max(0.85, we * 0.45), 0.05, Math.max(0.85, we * 0.45)), De.rootClusterGroup.visible = false;
      if (!fromSync && _isCoopHostOnline()) {
        _emitEnemyEvent({ k: "hz", x: _r2(bt), z: _r2(et), rad: _r2(we), d: _r2(gt), c: _e, dmg: pt, b: Fe ? 1 : 0, t: vt, dur: _r2(ft) });
      }
    }, Uo = (v, oe, isCounter = false, opts = null) => {
      if (!v || v.defeated) return;
      let wasTelegraphing = Boolean(v.pendingSkill || v.pendingMelee);
      let wasStunned = v.stunTimer > 0.1;
      let forceBreak = Boolean(opts?.forceBreak);
      let hasPoise = Boolean(v.isBoss || (v.poiseMax || 0) > 0);
      if (hasPoise) {
        if (!forceBreak && (v.poiseBreakCooldown || 0) > 0) {
          v.hitFlinchTimer = Math.max(v.hitFlinchTimer || 0, 0.14);
          return;
        }
        let poiseDmg = forceBreak ? (v.poiseMax || 100) + 10 : Math.max(8, Math.round((oe || 1) * (isCounter ? 17 : 10.5) * (wasTelegraphing ? 1.45 : 1)));
        v.poise = Math.max(0, (v.poise ?? v.poiseMax ?? 100) - poiseDmg);
        v.poiseRegenDelay = 3.2;
        if (v.poiseFillMesh && (v.poiseMax || 0) > 0) {
          let pr = Math.max(0.01, v.poise / v.poiseMax);
          v.poiseFillMesh.scale.x = pr;
          v.poiseFillMesh.position.x = -(1 - pr) * 0.53;
        }
        if (!forceBreak && v.poise > 0) {
          v.hitFlinchTimer = Math.max(v.hitFlinchTimer || 0, 0.14);
          if (isCounter || wasTelegraphing) {
            let sx = v.root.position.x, sy = v.root.position.y + 1.5, sz = v.root.position.z;
            wt(sx, sy, sz, "#fbbf24", 6);
            il("POSTUR!", sx, sy + 0.8, sz, "#fbbf24", false);
          }
          return;
        }
        let dur = forceBreak ? Math.max(2.9, oe || 3.0) : (v.isBoss ? 2.85 : 1.75);
        v.stunTimer = Math.max(v.stunTimer, dur);
        v._staggerRecoil = 1;
        v.poise = 0;
        v.poiseBreakCooldown = v.isBoss ? 11.5 : 6.0;
        v.poiseRegenDelay = dur + 1.0;
        v.pendingSkill = null;
        v.pendingMelee = false;
        v.castingTimer = 0;
        v.meleeWindupTimer = 0;
        v.chargeTimer = 0;
        v.telegraphMesh && (v.telegraphMesh.visible = false);
        v.dirTelegraphGroup && (v.dirTelegraphGroup.visible = false);
        let sx = v.root.position.x, sy = v.root.position.y + 1.7, sz = v.root.position.z;
        ka(sx, sz, v.isBoss ? 4.4 : 2.8, 0xfbbf24, 0.42);
        wt(sx, sy, sz, "#fbbf24");
        il(v.isBoss ? "POSTUR PECAH!" : "STAGGER!", sx, sy + 0.95, sz, "#fbbf24", true);
        _triggerImpactFeel(v.isBoss ? 0.28 : 0.18, v.isBoss ? 0.04 : 0.025);
        I1(v.isBoss ? 9 : 4, true, v.isBoss ? 12 : 5);
        if (v.isBoss) {
          _pushTacticalCue("stagger_open", true);
          let bIdx = he.indexOf(v);
          if (bIdx >= 0 && _isCoopHostOnline()) {
            _emitEnemyEvent({ k: "st", idx: bIdx, dur: _r2(dur), x: _r2(sx), z: _r2(sz), brk: 1 });
          }
        }
        return;
      }
      let dur = oe * (wasTelegraphing ? 1.25 : 1);
      v.stunTimer = Math.max(v.stunTimer, dur);
      v._staggerRecoil = 1;
      if (wasTelegraphing) {
        v.pendingSkill = null;
        v.pendingMelee = false;
        v.castingTimer = 0;
        v.meleeWindupTimer = 0;
        v.telegraphMesh && (v.telegraphMesh.visible = false);
        v.dirTelegraphGroup && (v.dirTelegraphGroup.visible = false);
      }
      if (!wasStunned || wasTelegraphing || isCounter) {
        let sx = v.root.position.x, sy = v.root.position.y + 1.5, sz = v.root.position.z;
        ka(sx, sz, 2.5, wasTelegraphing || isCounter ? 0xfbbf24 : 0x38bdf8, 0.34);
        wt(sx, sy, sz, wasTelegraphing || isCounter ? "#fbbf24" : "#38bdf8");
        il(wasTelegraphing || isCounter ? "COUNTER!" : "STAGGER!", sx, sy + 0.85, sz, "#fbbf24", wasTelegraphing || isCounter);
        _triggerImpactFeel(wasTelegraphing || isCounter ? 0.2 : 0.12, wasTelegraphing || isCounter ? 0.03 : 0.02);
        I1(wasTelegraphing || isCounter ? 6 : 3, true, wasTelegraphing || isCounter ? 8 : 3);
      }
    }, _lightArenaSeal = (seal, fromHost = false) => {
      let curLvCfg = cn[fe.current];
      let sealTarget = curLvCfg?.sealTarget || 0;
      if (!seal || seal.lit || sealTarget <= 0 || seal.id >= sealTarget) return false;
      let isValve = curLvCfg?.sealKind === "crater_valve";
      let isBeacon = curLvCfg?.sealKind === "tide_beacon";
      let isCrystal = curLvCfg?.sealKind === "glacier_crystal";
      let isTower = curLvCfg?.sealKind === "wind_tower";
      if (!fromHost && _isCoopGuest()) {
        let nowMs = performance.now();
        if (nowMs - lastGuestSealReqAt < 450) return false;
        lastGuestSealReqAt = nowMs;
        at.current.onCoopSealLit?.(seal.id);
        wt(seal.x, seal.root.position.y + 2.1, seal.z, isTower ? "#fbbf24" : isValve || isBeacon || isCrystal ? "#22d3ee" : "#38bdf8");
        return true;
      }
      seal.setLit?.(true);
      seal.chargeProgress = 1;
      let sealStates = arenaSeals.map((s0, idx0) => idx0 < sealTarget && Boolean(s0 && s0.lit));
      sealsLit = sealStates.filter(Boolean).length;
      un = Math.min(As, un + 28);
      I1(7, true, 0);
      Be.playQuestComplete();
      ka(seal.x, seal.z, 5.2, isTower ? 0xfbbf24 : isValve || isBeacon || isCrystal ? 0x22d3ee : 0x38bdf8, 0.48);
      wt(seal.x, seal.root.position.y + 2.1, seal.z, isTower ? "#fbbf24" : isValve || isBeacon || isCrystal ? "#22d3ee" : "#38bdf8");
      il(isValve ? `KATUP KAWAH ${sealsLit}/${sealTarget}!` : isBeacon ? `MERCUSUAR ${sealsLit}/${sealTarget}!` : isCrystal ? `KRISTAL GLETSER ${sealsLit}/${sealTarget}!` : isTower ? `MENARA ANGIN ${sealsLit}/${sealTarget}!` : `PENYEGEL ${sealsLit}/${sealTarget} AKTIF!`, seal.x, seal.root.position.y + 2.9, seal.z, isTower ? "#fbbf24" : isValve || isBeacon || isCrystal ? "#22d3ee" : "#38bdf8", true);
      at.current.onArenaSealLit?.(sealsLit, sealStates);
      if (sealsLit >= sealTarget) {
        let bossTarget = he.find((it) => it.isBoss && !it.defeated && (isValve ? it.bossVariant === "kala_raksasa" : isBeacon ? it.bossVariant === "baruna" : isCrystal ? it.bossVariant === "glacier_deity" : isTower ? it.bossVariant === "garuda_sakti" : it.bossVariant === "demon_dragon"));
        Be.playSkyJudgement();
        xi = 0.45;
        if (bossTarget) {
          if (bossTarget.flightState && bossTarget.flightState !== "ground") {
            bossTarget.flightState = "landing";
            bossTarget.flightTimer = 0.42;
          }
          Uo(bossTarget, isTower ? 4.4 : isValve || isBeacon || isCrystal ? 4.2 : 3.2, true, { forceBreak: true });
          ka(bossTarget.root.position.x, bossTarget.root.position.z, 7.8, isTower ? 0xfbbf24 : isValve || isBeacon || isCrystal ? 0x22d3ee : 0xfbbf24, 0.56);
          wt(bossTarget.root.position.x, bossTarget.root.position.y + 2.2, bossTarget.root.position.z, "#fbbf24");
          if (isValve) {
            il("PANAS KAWAH REDA · SERANG!", bossTarget.root.position.x, bossTarget.root.position.y + 3.6, bossTarget.root.position.z, "#fbbf24", true);
          } else if (isBeacon) {
            il("TAMENG BADAI PECAH · SERANG!", bossTarget.root.position.x, bossTarget.root.position.y + 3.6, bossTarget.root.position.z, "#fbbf24", true);
          } else if (isCrystal) {
            il("ZIRAH GLETSER PECAH · SERANG!", bossTarget.root.position.x, bossTarget.root.position.y + 3.6, bossTarget.root.position.z, "#fbbf24", true);
          } else if (isTower) {
            il("ARUS ANGIN REDA · SERANG!", bossTarget.root.position.x, bossTarget.root.position.y + 3.6, bossTarget.root.position.z, "#fbbf24", true);
          }
        }
        at.current.onEventMessage(isValve ? "3 Katup aktif! Panas Kala Raksasa reda, serang habis!" : isBeacon ? "3 Mercusuar aktif! Tameng badai Baruna pecah, serang habis!" : isCrystal ? "3 Kristal aktif! Zirah es Sang Hyang Gletser pecah, serang habis!" : isTower ? "3 Menara aktif! Arus angin Garuda Sakti reda, serang habis!" : "4 Segel aktif! Perisai Naga runtuh!");
      } else {
        at.current.onEventMessage(isValve ? `Katup Kawah terbuka (${sealsLit}/${sealTarget})! Aktifkan semua katup!` : isBeacon ? `Mercusuar Arus menyala (${sealsLit}/${sealTarget})! Nyalakan semuanya!` : isCrystal ? `Kristal Gletser aktif (${sealsLit}/${sealTarget})! Pecahkan semuanya!` : isTower ? `Menara Angin aktif (${sealsLit}/${sealTarget})! Aktifkan semua menara!` : `Penyegel Sisi Arena menyala (${sealsLit}/${sealTarget})!`);
      }
      return true;
    }, _handleMissionActionOutcome = (res) => {
      if (!res) return;
      let mState = missionCtrl.getState();
      if (res.pillarLitIndex >= 0) {
        Be.playQuestComplete();
        ka(le, ce, 3.6, 0x34d399, 0.34);
        wt(le, _t + 1.2, ce, "#34d399");
        il(`SEGEL ${mState.progress}/${mState.target}`, le, _t + 2.3, ce, "#34d399", true);
      }
      if (res.wrongOrderShock) {
        let wx = res.wrongOrderShock.x, wz = res.wrongOrderShock.z, wy = Vt(wx, wz);
        Be.playHammerSlam();
        ka(wx, wz, 5.2, 0xf43f5e, 0.42);
        wt(wx, wy + 1.2, wz, "#f43f5e");
        il("URUTAN SALAH!", wx, wy + 2.35, wz, "#f43f5e", true);
        at.current.onEventMessage("Urutan Rune salah! Ikuti sorotan nomor dari awal.");
        let pd = Math.hypot(le - wx, ce - wz);
        if (pd < 5.2 && pd > 0.05) {
          lc((le - wx) / pd, (ce - wz) / pd, 18);
        }
        if (!_isCoopGuest()) {
          let guardRevive = he.find((g0) => g0 && !g0.isBoss && g0.defeated);
          if (guardRevive) {
            let rx = St.clamp(wx + 3.2, -tt + 2, tt - 2), rz = St.clamp(wz + 2.4, -tt + 2, tt - 2);
            guardRevive.defeated = false;
            guardRevive.hp = Math.max(4, Math.round(guardRevive.maxHp * 0.65));
            guardRevive.root.position.set(rx, Vt(rx, rz), rz);
            guardRevive.root.visible = true;
            guardRevive.hpBarGroup.visible = true;
            guardRevive.hpFillMesh.scale.x = 0.65;
            guardRevive.hpFillMesh.position.x = -0.35 * 0.53;
            wt(rx, Vt(rx, rz) + 1.0, rz, "#f43f5e");
          }
        }
      }
      if (res.crystalHit) {
        let ch = res.crystalHit;
        Be.playEnemyHit();
        wt(ch.x, ch.y, ch.z, ch.broken ? "#fbbf24" : "#c084fc");
        il(ch.broken ? "KRISTAL PECAH!" : `-${ch.dmg}`, ch.x, ch.y + 0.65, ch.z, ch.broken ? "#fbbf24" : "#c084fc", ch.broken);
        if (ch.broken) {
          Be.playHammerSlam();
          ka(ch.x, ch.z, 5.4, 0xc084fc, 0.44);
        }
      }
      if (res.dualPillarActivated >= 0) {
        Be.playQuestComplete();
        ka(le, ce, 3.8, 0x22d3ee, 0.34);
        il(`PILAR ${res.dualPillarActivated + 1} AKTIF!`, le, _t + 2.25, ce, "#22d3ee", true);
      }
      if (res.justCompleted) {
        Be.playQuestComplete();
        ka(le, ce, 6.2, 0x34d399, 0.5);
        wt(le, _t + 1.5, ce, "#34d399");
        if (mState.type === MISSION_TYPES.SHIELD_BREAKERS) {
          he.forEach((b0) => {
            if (b0 && b0.isBoss && !b0.defeated) {
              Uo(b0, 3.6, true, { forceBreak: true });
              ka(b0.root.position.x, b0.root.position.z, 6.8, 0xc084fc, 0.5);
              wt(b0.root.position.x, b0.root.position.y + 2.0, b0.root.position.z, "#fbbf24");
            }
          });
          at.current.onEventMessage("Perisai Kristal hancur! Boss rentan — serang habis!");
        } else if (mState.type === MISSION_TYPES.DUAL_PILLARS) {
          at.current.onEventMessage("Dwi-Pilar selaras! Bahaya padam — kalahkan Boss!");
        } else if (mState.type === MISSION_TYPES.RUNE_SEQUENCE) {
          at.current.onEventMessage("Ritual Segel selesai! Gerbang Suci terbuka!");
        } else if (mState.type === MISSION_TYPES.DEFEND_CORE) {
          at.current.onEventMessage("Inti Relik selamat! Masuki Gerbang Suci!");
        } else if (mState.type === MISSION_TYPES.ELITE_HUNT) {
          at.current.onEventMessage("Semua Komandan Elite tumbang! Masuki Gerbang Suci!");
        }
      }
      if (res.dirtyImmediate) {
        _missionLastNetSyncAt = performance.now();
        at.current.onMissionStateUpdate?.(missionCtrl.getSyncPayload(), true);
      } else if (res.dirtyPeriodic && performance.now() - _missionLastNetSyncAt >= 280) {
        _missionLastNetSyncAt = performance.now();
        at.current.onMissionStateUpdate?.(missionCtrl.getSyncPayload(), false);
      }
    }, _checkSealHit = (cx, cz, rad, dmg = 5) => {
      let sealTarget = cn[fe.current]?.sealTarget || 0;
      if (sealTarget > 0) {
        for (let i = 0; i < arenaSeals.length && i < sealTarget; i++) {
          let s = arenaSeals[i];
          if (s && !s.lit && Math.hypot(s.x - cx, s.z - cz) <= rad + 1.35) {
            _lightArenaSeal(s);
          }
        }
      }
      let mRes = missionCtrl.onPlayerAttackArea(cx, cz, rad, dmg, {
        isGuest: _isCoopGuest(),
        onGuestAction: (act) => at.current.onCoopMissionAction?.(act)
      });
      if (mRes && mRes.hit) _handleMissionActionOutcome(mRes);
    }, _collectDragonEgg = (fromHost = false) => {
      if (!dragonEggSpawned || dragonEggCollected) return false;
      if (!fromHost && _isCoopGuest()) {
        let nowMs = performance.now();
        if (nowMs - lastGuestEggReqAt < 450) return false;
        lastGuestEggReqAt = nowMs;
        at.current.onCoopCollectDragonEgg?.();
        return true;
      }
      dragonEggCollected = true;
      if (dragonEgg) {
        dragonEgg.collected = true;
        if (dragonEgg.root) dragonEgg.root.visible = false;
      }
      Be.playLevelUp();
      ka(0, 0, 5.6, 0xfbbf24, 0.52);
      wt(0, Vt(0, 0) + 1.6, 0, "#fbbf24");
      il("TELUR NAGA DIDAPAT!", 0, Vt(0, 0) + 2.5, 0, "#fbbf24", true);
      at.current.onDragonEggCollected?.();
      return true;
    }, _activateCheckpointById = (cpId, fromHost = false) => {
      if (!cpId || _isDuelOnline()) return false;
      if (reachedCheckpoints.has(cpId)) return false;
      if (!fromHost && _isCoopGuest()) {
        let nowMs = performance.now();
        if (nowMs - lastGuestCpReqAt < 450) return false;
        lastGuestCpReqAt = nowMs;
        at.current.onCoopCheckpointReached?.(cpId);
        let cpTarget = ne.getCheckpoints().find((c0) => c0.id === cpId);
        if (cpTarget) wt(cpTarget.x, cpTarget.y + 1.4, cpTarget.z, "#38bdf8");
        return true;
      }
      let cp = ne.activateCheckpoint(cpId);
      if (!cp) return false;
      reachedCheckpoints.add(cp.id);
      un = Math.min(As, un + 20);
      Be.playQuestComplete();
      ka(cp.x, cp.z, 3.8, 0x34d399, 0.36);
      wt(cp.x, cp.y + 1.5, cp.z, "#34d399");
      il(`${cp.label} AKTIF! +80 HP`, cp.x, cp.y + 2.5, cp.z, "#34d399", true);
      at.current.onHealPickup(80);
      at.current.onCheckpointReached?.(cp, Array.from(reachedCheckpoints));
      return true;
    }, D3 = (v = false) => {
      let oe = Math.max(0, fe.current - 1);
      return Math.round(v ? 188 + oe * 14 : 100 + oe * 8);
    }, zo = (v, oe, we, gt, _e, pt = 15, fromSync = false) => {
      let _maxMinions = It && nt.current === "low" ? 4 : 6;
      if (Tt.filter((et) => et.active).length >= _maxMinions) return;
      let vt = Tt.find((et) => !et.active);
      if (!vt) return;
      let _curBiome = (cn[fe.current] || cn[1]).biomeId || "valley_dawn";
      let ft = St.clamp(oe, -tt + 1.5, tt - 1.5), De = St.clamp(we, -tt + 1.5, tt - 1.5), bt = Vt(ft, De);
      vt.applyBiomeTheme?.(_curBiome);
      let _mFxHex = _curBiome === "mist_crater" ? "#f97316" : _curBiome === "coral_maelstrom" ? "#22d3ee" : _curBiome === "frost_peaks" ? "#38bdf8" : _curBiome === "sky_throne" ? "#fbbf24" : v === "snake" ? "#10b981" : v === "sprout_golem" ? "#22c55e" : v === "drakeling" ? "#f97316" : "#e11d48";
      vt.active = true, vt.kind = v, vt.maxHp = gt, vt.hp = gt, vt.damage = _e, vt.life = pt, vt.attackCooldown = 0.75, vt.hitFlashTimer = 0, vt.chillTimer = 0, vt.phase = Math.random() * Math.PI * 2, vt.snakeGroup.visible = v === "snake", vt.impGroup.visible = v === "imp", vt.golemGroup.visible = v === "sprout_golem", vt.drakelingGroup.visible = v === "drakeling", vt.hpBarGroup.visible = true, vt.hpFillMesh.scale.x = 1, vt.hpFillMesh.position.x = 0, vt.root.position.set(ft, bt, De), vt.root.rotation.y = Math.atan2(le - ft, ce - De), vt.root.visible = true, Be.playBossMinionSpawn(), wt(ft, bt + 0.85, De, _mFxHex);
      if (!fromSync && _isCoopHostOnline()) {
        _emitEnemyEvent({ k: "mn", mk: v, x: _r2(ft), z: _r2(De), hp: gt, dmg: _e, life: _r2(pt) });
      }
    }, _n = (v, oe, we, gt, _e, pt = true) => {
      if (!v.active || v.hp <= 0) return;
      v.hp = Math.max(0, v.hp - Math.max(1, Math.round(oe))), v.hitFlashTimer = 0.16;
      let Fe = St.clamp(v.root.position.x + we * Math.min(1.4, _e * 0.08), -tt + 1.2, tt - 1.2), vt = St.clamp(v.root.position.z + gt * Math.min(1.4, _e * 0.08), -tt + 1.2, tt - 1.2);
      v.root.position.set(Fe, Vt(Fe, vt), vt);
      let ft = v.hp / Math.max(1, v.maxHp);
      v.hpBarGroup.visible = v.hp > 0, v.hpFillMesh.scale.x = Math.max(0.01, ft), v.hpFillMesh.position.x = -(1 - ft) * 0.37, I1(pt ? 2 : 0, true, pt ? 2 : 0), v.hp <= 0 ? (v.active = false, v.life = 0, v.root.visible = false, v.hpBarGroup.visible = false, un = Math.min(As, un + 4), pt && Tn <= 0 && (ro = Math.min(100, ro + 2 * (ultiCooldown > 0 ? 0.2 : 1))), Be.playEnemyDefeat(), wt(Fe, v.root.position.y + 0.85, vt, "#fbbf24")) : (Be.playEnemyHit(), wt(Fe, v.root.position.y + 0.75, vt, "#38bdf8"));
    }, _calcShieldDurability = (baseHp = 180) => {
      let bonus = (W.current?.shieldHpBonus || 0) + Math.max(0, (W.current?.maxHealth || 400) - 400) * 0.25;
      let roleMult = W.current?.shieldDurMult || 1;
      return Math.max(80, Math.round((baseHp + bonus) * roleMult));
    }, _activateShield = (durationSec, baseHp) => {
      let dur = _calcShieldDurability(baseHp);
      oo = Math.max(oo, durationSec);
      shieldMaxDuration = Math.max(shieldMaxDuration, durationSec);
      shieldMaxHp = Math.max(shieldMaxHp, dur);
      shieldHp = Math.min(shieldMaxHp, Math.max(shieldHp, dur));
      shieldFlashTimer = 0.14;
      y.shieldDomeMesh.visible = true;
      y.shieldDomeMesh.scale.setScalar(1);
      return { shieldHp, shieldMaxHp, shieldDuration: oo };
    }, _breakShield = (reason = "broken", notifyNet = true) => {
      let wasActive = oo > 0 || shieldHp > 0 || y.shieldDomeMesh.visible;
      oo = 0, shieldHp = 0, shieldMaxHp = 0, shieldMaxDuration = 0, shieldFlashTimer = 0;
      y.shieldDomeMesh.visible = false;
      y.shieldDomeMesh.scale.setScalar(1);
      if (wasActive) {
        if (reason === "broken") {
          ka(le, ce, 3.6, 0xf43f5e, 0.36);
          ka(le, ce, 2.4, 0xfbbf24, 0.28);
          wt(le, _t + 1.15, ce, "#fb7185");
          _spawnArcaneBurstTrails(le, _t + 1.05, ce, 0xfbbf24, 5, 2.1, 1.3);
          _triggerImpactFeel(0.26, 0.036);
          Be.playHammerSlam();
          il("PERISAI PECAH!", le, _t + 2.25, ce, "#fb7185", true);
          at.current.onEventMessage("Perisai hancur menahan serangan!");
        } else {
          ka(le, ce, 2.2, 0xfbbf24, 0.26);
          wt(le, _t + 1.05, ce, "#fbbf24");
          Be.playEquip();
          il("Perisai Habis", le, _t + 2.1, ce, "#fde68a");
        }
        if (notifyNet && rt.current === "online") {
          _emitCoopAction({ kind: "shield_break", reason });
        }
      }
    }, ss = (v, oe) => {
      if (oo > 0 && shieldHp > 0) {
        shieldHp = Math.max(0, shieldHp - 22);
        shieldFlashTimer = 0.14;
        wt(le, _t + 1.1, ce, "#f59e0b");
        if (shieldHp <= 0) _breakShield("broken");
        return;
      }
      if (v === "root") {
        let we = so > 0;
        so = Math.max(so, oe), js = 0, we || (Be.playHammerSlam(), wt(le, _t + 0.5, ce, "#22c55e"), at.current.onEventMessage("TERJERAT AKAR! Gerak & Dash terkunci sementara!"));
      } else if (v === "poison") {
        let we = as > 0;
        as = Math.max(as, oe), we || (Ch = 0.65, wt(le, _t + 1, ce, "#10b981"), at.current.onEventMessage("TERKENA RACUN! HP berkurang berkala!"));
      } else if (v === "burn") {
        let we = Bo > 0;
        Bo = Math.max(Bo, oe), we || (Rh = 0.65, wt(le, _t + 1, ce, "#f97316"), at.current.onEventMessage("TERBAKAR INFERNO! Api membakar HP & melambatkan gerak!"));
      } else if (v === "curse") {
        let we = ns > 0;
        ns = Math.max(ns, oe), we || (wt(le, _t + 1, ce, "#e11d48"), at.current.onEventMessage("TERKUTUK ABYSS! Kecepatan gerak menurun drastis!"));
      }
    }, lc = (v, oe, we = 1) => {
      if (Zi > 0 || qt.current) return;
      let gt = we >= 10 ? Math.round(we) : D3(we > 1), _e = we > 1 && we !== gt ? true : gt >= 150;
      if (fortifyTimer > 0) gt = Math.max(1, Math.round(gt * 0.55));
      if (oo > 0 && shieldHp > 0) {
        let prevSh = shieldHp;
        shieldHp = Math.max(0, prevSh - gt);
        shieldFlashTimer = 0.16;
        Zi = Math.max(Zi, 0.28);
        if (shieldHp > 0) {
          Be.playEquip(), wt(le, _t + 1.1, ce, "#fbbf24"), il(`-${gt} PERISAI`, le, _t + 2.15, ce, "#fbbf24");
          return;
        }
        let overflow = Math.max(0, gt - prevSh);
        _breakShield("broken");
        let bleed = overflow >= 12 ? Math.round(overflow * 0.4) : 0;
        if (bleed <= 0) return;
        gt = bleed;
        _e = gt >= 150;
      }
      if (Zi = 1.2 + W.current.extraInvulnSeconds, xi = _e ? 0.48 : 0.35, $y(_e ? 70 : 45), Be.playHit(), so <= 0) {
        le += v * (_e ? 2.4 : 1.9), ce += oe * (_e ? 2.4 : 1.9);
        let pt = Math.hypot(le, ce);
        pt > tt && (le *= tt / pt, ce *= tt / pt);
      }
      wt(le, _t + 1, ce, "#ef4444"), il(`-${gt}`, le, _t + 2.15, ce, "#f43f5e", _e), at.current.onDamageTaken(gt);
    }, To = (v, oe, we = 0, gt = 0, _e = -1) => {
      let pt = Math.max(1, Math.round(oe));
      if (v === "golem") {
        if (Fa <= 0 || xe.hp <= 0) return;
        xe.hp = Math.max(0, xe.hp - pt), xe.hitFlashTimer = 0.2;
        let Fe = xe.hp / Math.max(1, xe.maxHp);
        xe.hpBarGroup.visible = xe.hp > 0, xe.hpFillMesh.scale.x = Math.max(0.01, Fe), xe.hpFillMesh.position.x = -(1 - Fe) * 0.53;
        let vt = St.clamp(xe.root.position.x + we * 0.4, -tt + 1, tt - 1), ft = St.clamp(xe.root.position.z + gt * 0.4, -tt + 1, tt - 1);
        xe.root.position.set(vt, Vt(vt, ft), ft), Be.playEnemyHit(), wt(vt, xe.root.position.y + 1.3, ft, "#38bdf8"), xe.hp <= 0 && (Fa = 0, xe.root.visible = false, ka(vt, ft, 3.2, 14251782), wt(vt, xe.root.position.y + 1.2, ft, "#f59e0b"), at.current.onEventMessage("Golem Tanah hancur setelah menahan gempuran musuh!"));
      } else if (v === "tiger") {
        if (mn <= 0 || Le.hp <= 0) return;
        Le.hp = Math.max(0, Le.hp - pt), Le.hitFlashTimer = 0.2;
        let Fe = Le.hp / Math.max(1, Le.maxHp);
        Le.hpBarGroup.visible = Le.hp > 0, Le.hpFillMesh.scale.x = Math.max(0.01, Fe), Le.hpFillMesh.position.x = -(1 - Fe) * 0.46;
        let vt = St.clamp(Le.root.position.x + we * 0.55, -tt + 1, tt - 1), ft = St.clamp(Le.root.position.z + gt * 0.55, -tt + 1, tt - 1);
        Le.root.position.set(vt, Vt(vt, ft), ft), Be.playEnemyHit(), wt(vt, Le.root.position.y + 0.9, ft, "#34d399"), Le.hp <= 0 && (mn = 0, Le.root.visible = false, ka(vt, ft, 2.6, 3462041), wt(vt, Le.root.position.y + 0.9, ft, "#34d399"), at.current.onEventMessage("Harimau Rimba tumbang setelah bertarung sengit!"));
      } else if (v === "undead") {
        let Fe = na[_e];
        if (!Fe || !Fe.active || Fe.hp <= 0) return;
        Fe.hp = Math.max(0, Fe.hp - pt), Fe.hitFlashTimer = 0.18;
        let vt = Fe.hp / Math.max(1, Fe.maxHp);
        Fe.hpBarGroup.visible = Fe.hp > 0, Fe.hpFillMesh.scale.x = Math.max(0.01, vt), Fe.hpFillMesh.position.x = -(1 - vt) * 0.39;
        let ft = St.clamp(Fe.root.position.x + we * 0.45, -tt + 1, tt - 1), De = St.clamp(Fe.root.position.z + gt * 0.45, -tt + 1, tt - 1);
        Fe.root.position.set(ft, Vt(ft, De), De), Be.playEnemyHit(), wt(ft, Fe.root.position.y + 1, De, "#34d399"), Fe.hp <= 0 && (Fe.active = false, Fe.timer = 0, Fe.root.visible = false, ka(ft, De, 2, 3462041), wt(ft, Fe.root.position.y + 1, De, "#e11d48"));
      }
    }, _isDuelOnline = () => rt.current === "online" && coopMatchModeRef.current === "duel1v1", _isCoopGuest = () => rt.current === "online" && coopMatchModeRef.current === "coop3" && !isCoopHostRef.current && !fi.isPlaceholderMode(), _getNearestDuelTarget = (maxRange = 28) => {
      if (!_isDuelOnline()) return null;
      let best = null, bestD = maxRange;
      At.forEach((rp) => {
        let d0 = Math.hypot(rp.root.position.x - le, rp.root.position.z - ce);
        if (d0 < bestD) { bestD = d0; best = rp; }
      });
      return best;
    }, _hitDuelOpponent = (cx, cz, radius, rawDamage, sourceSkill = "attack", stunSec = 0, grantUlti = true) => {
      if (!_isDuelOnline() || $.current !== "playing") return false;
      let hitAny = false;
      let snapPlayers = Wt.current?.players;
      At.forEach((rp) => {
        if (Array.isArray(snapPlayers)) {
          let sp = snapPlayers.find((p0) => p0.id === rp.id);
          if (sp && (sp.downed || sp.hp <= 0 || !sp.connected)) return;
        }
        let dx = rp.root.position.x - cx, dz = rp.root.position.z - cz, dd = Math.hypot(dx, dz);
        let dy = Math.abs(rp.root.position.y - _t);
        if (dd <= radius + 0.95 && dy <= 4.2) {
          let pvpDmg = sourceSkill === "pet_attack"
            ? Math.max(14, Math.min(85, Math.round(rawDamage * 15)))
            : Math.max(16, Math.min(185, Math.round(rawDamage * 14)));
          let nx = dx / Math.max(0.01, dd), nz = dz / Math.max(0.01, dd);
          hitAny = true;
          rp.hitFlashTimer = 0.22;
          I1(grantUlti ? 3 : 1, true, grantUlti ? 6 : 2);
          if (sourceSkill !== "attack" && sourceSkill !== "pet_attack" || rawDamage >= 4) _triggerImpactFeel(0.22, 0.024);
          Be.playEnemyHit();
          wt(rp.root.position.x, rp.root.position.y + 1.25, rp.root.position.z, "#fb7185");
          at.current.onCoopPvpHit?.({ targetId: rp.id, damage: pvpDmg, sourceSkill, dirX: nx, dirZ: nz, stunSec });
        }
      });
      return hitAny;
    }, en = (v, oe, we, gt, _e, pt = true, fromRemote = false, attackerId = null) => {
      if (v.defeated) return;
      let Fe = Math.max(1, Math.round(oe));
      if (!fromRemote && _isCoopGuest()) {
        let bt = he.indexOf(v);
        v.hitFlashTimer = 0.16;
        il(`${Fe}`, v.root.position.x, v.root.position.y + (v.isBoss ? 2.8 : 2.1), v.root.position.z, "#38bdf8", Fe >= 6);
        if (Fe >= 6 || _e >= 11) _triggerImpactFeel(0.16, 0.022);
        I1(pt ? 3 : 0, true, pt ? 4 : 0);
        Be.playEnemyHit(), $y(12), wt(v.root.position.x, v.root.position.y + 1.2, v.root.position.z, "#38bdf8");
        bt >= 0 && at.current.onCoopHitEnemy?.(bt, Fe, we, gt, _e);
        return;
      }
      if (_isCoopHostOnline()) {
        let atkId = attackerId || (fromRemote ? null : Qt.current);
        if (atkId) {
          if (!v._threatMap) v._threatMap = Object.create(null);
          v._threatMap[atkId] = Math.min(999, (v._threatMap[atkId] || 0) + Fe * (v.isBoss ? 1.65 : 1.4));
          v._aggroPlayerId = atkId;
          v._aggroTimer = v.isBoss ? 5.2 : 4.2;
        }
      }
      let sealLocked = fe.current === 10 && v.isBoss && v.bossVariant === "demon_dragon" && sealsLit < 4;
      let valveLocked = fe.current === 20 && v.isBoss && v.bossVariant === "kala_raksasa" && sealsLit < 3;
      let beaconLocked = fe.current === 30 && v.isBoss && v.bossVariant === "baruna" && sealsLit < 3;
      let crystalLocked = fe.current === 40 && v.isBoss && v.bossVariant === "glacier_deity" && sealsLit < 3;
      let towerLocked = fe.current === 50 && v.isBoss && v.bossVariant === "garuda_sakti" && sealsLit < 3;
      let missionShieldLocked = missionCtrl.isBossShielded(v);
      let minSealHp = sealLocked ? Math.max(1, Math.ceil(v.maxHp * 0.15)) : (valveLocked || beaconLocked || crystalLocked || towerLocked || missionShieldLocked) ? Math.max(1, Math.ceil(v.maxHp * 0.25)) : 0;
      if (missionShieldLocked) Fe = Math.max(1, Math.round(Fe * 0.22));
      else if (valveLocked || beaconLocked || crystalLocked || towerLocked) Fe = Math.max(1, Math.round(Fe * 0.68));
      if (v.isBoss && v.stunTimer > 0.05) Fe = Math.max(1, Math.round(Fe * (((v.bossVariant === "kala_raksasa" || v.bossVariant === "baruna" || v.bossVariant === "glacier_deity" || v.bossVariant === "garuda_sakti") && sealsLit >= 3) ? 1.55 : 1.35)));
      let clampedSeal = (sealLocked || valveLocked || beaconLocked || crystalLocked || towerLocked || missionShieldLocked) && v.hp - Fe <= minSealHp;
      v.hp = Math.max(minSealHp, v.hp - Fe), v.hitFlashTimer = 0.18;
      if (v.isBoss || (v.poiseMax || 0) > 0) {
        v.hitFlinchTimer = Math.max(v.hitFlinchTimer || 0, 0.14);
        if (v.stunTimer <= 0 && (v.poiseBreakCooldown || 0) <= 0 && (v.poise || 0) > 0) {
          let chip = Math.min(7, Math.max(2, Math.round(Fe * 0.42)));
          v.poise = Math.max(0, v.poise - chip);
          v.poiseRegenDelay = 3.0;
          if (v.poise <= 0) Uo(v, 1.8, false);
        }
      }
      if ((clampedSeal || missionShieldLocked) && sealPromptThrottle <= 0) {
        sealPromptThrottle = 2.6;
        ka(v.root.position.x, v.root.position.z, 4.4, missionShieldLocked ? 0xc084fc : valveLocked ? 0xf97316 : beaconLocked ? 0x22d3ee : crystalLocked ? 0xf43f5e : 0xfbbf24, 0.38);
        let mSt = missionCtrl.getState();
        il(missionShieldLocked ? `KRISTAL ${mSt.progress}/${mSt.target}!` : valveLocked ? `KATUP ${sealsLit}/3!` : beaconLocked ? `MERCUSUAR ${sealsLit}/3!` : crystalLocked ? `KRISTAL ${sealsLit}/3!` : towerLocked ? `MENARA ${sealsLit}/3!` : `SEGEL ${sealsLit}/4!`, v.root.position.x, v.root.position.y + 3.2, v.root.position.z, missionShieldLocked ? "#c084fc" : valveLocked ? "#fb923c" : beaconLocked ? "#22d3ee" : crystalLocked ? "#fb7185" : "#fbbf24", true);
        if (!missionShieldLocked) _pushTacticalCue(valveLocked ? "valve_locked" : beaconLocked ? "beacon_locked" : crystalLocked ? "crystal_locked" : towerLocked ? "tower_locked" : "seal_locked", true);
      }
      let vt = v.isBoss ? (v.stunTimer > 0 ? 0.26 : 0.08) : ((v.archetype === "glacier_brute" || v.archetype === "cloud_warden") ? 0.30 : (v.archetype === "golem_kawah" || v.archetype === "coral_golem" || v.archetype === "trench_crab" ? 0.32 : (v.archetype === "juggernaut" || v.archetype === "magma_beetle") ? 0.35 : 1));
      v.knockVelX = we * _e * vt, v.knockVelZ = gt * _e * vt;
      let ft = Fe >= 6 || _e >= 11 || (v.isBoss && v.stunTimer > 0.05);
      il(`${Fe}${ft ? "!" : ""}`, v.root.position.x, v.root.position.y + (v.isBoss ? 2.8 : 2.1), v.root.position.z, ft ? "#fbbf24" : "#e2e8f0", ft), ft && !fromRemote && _triggerImpactFeel(0.16, 0.03);
      if (!fromRemote) I1(pt ? 3 : 0, true, pt ? 4 : 0);
      let De = v.hp / v.maxHp;
      v.hpBarGroup.visible = v.hp > 0 && (v.isBoss || v.hp < v.maxHp), v.hpFillMesh.scale.x = Math.max(0.01, De), v.hpFillMesh.position.x = -(1 - De) * 0.53, v.isBoss && !v.enraged && v.hp > 0 && v.hp <= v.maxHp * 0.55 && (v.enraged = true, v.skillCooldown = Math.min(v.skillCooldown, 0.7), Be.playBossEnrage(), _triggerImpactFeel(0.32, 0.034), ka(v.root.position.x, v.root.position.z, 7.2, 16007006), wt(v.root.position.x, v.root.position.y + 1.8, v.root.position.z, "#f43f5e"), _pushTacticalCue("enrage", true));
      if (v.hp <= 0) {
        v.defeated = true, v.pendingSkill = null, v.pendingMelee = false, v.meleeWindupTimer = 0, v._guestTelegraphTimer = 0, v._guestSwoopTimer = 0, v._guestChargeTimer = 0, v._aggroTimer = 0, v._aggroPlayerId = null, v._preferredPlayerId = null, v._threatMap = null, v.coreEyeGroup && v.coreEyeGroup.scale.setScalar(1), v.telegraphMesh.visible = false, v.dirTelegraphGroup && (v.dirTelegraphGroup.visible = false), v.respawnTimer = v._isMissionElite ? 9999 : v.isBoss ? (fe.current === 10 || fe.current === 20 || fe.current === 30 || fe.current === 40 || fe.current === 50 ? 9999 : 20) : cn[fe.current].sentinelRespawnSec, v.root.visible = false, v.hpBarGroup.visible = false, un = Math.min(As, un + 8), pt && Tn <= 0 && (ro = Math.min(100, ro + 5 * (ultiCooldown > 0 ? 0.2 : 1))), _triggerImpactFeel(v.isBoss ? 0.34 : 0.16, v.isBoss ? 0.046 : 0.032);
        v.isBoss ? (_h(v.root.position.x - 0.9, v.root.position.z), _h(v.root.position.x + 0.9, v.root.position.z)) : Math.random() < 0.28 && _h(v.root.position.x, v.root.position.z);
        if (fe.current === 10 && v.isBoss && v.bossVariant === "demon_dragon") {
          Be.playQuestComplete();
          ka(v.root.position.x, v.root.position.z, 8.5, 0xfbbf24, 0.65);
          ka(v.root.position.x, v.root.position.z, 6.2, 0x38bdf8, 0.52);
          wt(v.root.position.x, v.root.position.y + 1.8, v.root.position.z, "#fbbf24");
          arenaSeals.forEach((s) => { if (s?.tetherMesh) s.tetherMesh.visible = false; });
          if (!dragonEggSpawned) {
            dragonEggSpawned = true;
            if (dragonEgg && dragonEgg.root) {
              dragonEgg.spawned = true;
              dragonEgg.collected = false;
              dragonEgg.root.position.set(0, Vt(0, 0), 0);
              dragonEgg.root.visible = true;
            }
            ka(0, 0, 5.5, 0xfbbf24, 0.55);
            wt(0, Vt(0, 0) + 1.4, 0, "#fbbf24");
            at.current.onDragonEggSpawned?.();
          }
          at.current.onEventMessage("NAGA IBLIS TERSEGEL! Telur Naga terjatuh di tengah arena — segera ambil!");
        } else if (fe.current === 20 && v.isBoss && v.bossVariant === "kala_raksasa") {
          Be.playQuestComplete();
          ka(v.root.position.x, v.root.position.z, 8.8, 0xf97316, 0.65);
          ka(v.root.position.x, v.root.position.z, 6.2, 0x22d3ee, 0.52);
          wt(v.root.position.x, v.root.position.y + 1.8, v.root.position.z, "#fb923c");
          arenaSeals.forEach((s) => { if (s?.tetherMesh) s.tetherMesh.visible = false; });
          at.current.onEventMessage("Kala Raksasa tumbang! Gerbang Kawah terbuka!");
        } else if (fe.current === 30 && v.isBoss && v.bossVariant === "baruna") {
          Be.playQuestComplete();
          ka(v.root.position.x, v.root.position.z, 9.0, 0x22d3ee, 0.65);
          ka(v.root.position.x, v.root.position.z, 6.4, 0xfbbf24, 0.52);
          wt(v.root.position.x, v.root.position.y + 1.8, v.root.position.z, "#22d3ee");
          arenaSeals.forEach((s) => { if (s?.tetherMesh) s.tetherMesh.visible = false; });
          at.current.onEventMessage("Baruna takluk! Badai samudra mereda!");
        } else if (fe.current === 40 && v.isBoss && v.bossVariant === "glacier_deity") {
          Be.playQuestComplete();
          ka(v.root.position.x, v.root.position.z, 9.2, 0x38bdf8, 0.65);
          ka(v.root.position.x, v.root.position.z, 6.6, 0xfbbf24, 0.52);
          wt(v.root.position.x, v.root.position.y + 1.8, v.root.position.z, "#38bdf8");
          arenaSeals.forEach((s) => { if (s?.tetherMesh) s.tetherMesh.visible = false; });
          at.current.onEventMessage("Sang Hyang Gletser takluk! Badai kutub mereda!");
        } else if (fe.current === 50 && v.isBoss && v.bossVariant === "garuda_sakti") {
          Be.playQuestComplete();
          ka(v.root.position.x, v.root.position.z, 9.6, 0xfbbf24, 0.68);
          ka(v.root.position.x, v.root.position.z, 6.8, 0x38bdf8, 0.54);
          wt(v.root.position.x, v.root.position.y + 1.8, v.root.position.z, "#fbbf24");
          arenaSeals.forEach((s) => { if (s?.tetherMesh) s.tetherMesh.visible = false; });
          at.current.onEventMessage("Garuda Sakti takluk! Gerbang Angkasa damai!");
        }
        let mDefRes = missionCtrl.onEnemyDefeated(v);
        if (mDefRes && (mDefRes.eliteDefeated || mDefRes.justCompleted)) _handleMissionActionOutcome(mDefRes);
        Be.playEnemyDefeat(), $y(28), wt(v.root.position.x, v.root.position.y + 1.2, v.root.position.z, v.isBoss ? "#f43f5e" : "#f59e0b"), at.current.onEnemyDefeated(v.isBoss);
      } else {
        Be.playEnemyHit(), $y(14), wt(v.root.position.x, v.root.position.y + 1.2, v.root.position.z, "#38bdf8");
      }
    }, Cn = (v, oe, we, gt, _e, pt, Fe, vt, ft, De, bt = 1, et = false, Me = false, je) => {
      let Je = Jn.find((ye) => !ye.active);
      Je && (Je.active = true, Je.visualOnly = Boolean(je?.visualOnly), Je.sourceSkill = je?.sourceSkill ?? "projectile", Je.vx = gt, Je.vy = _e, Je.vz = pt, Je.life = ft, Je.damage = vt, Je.isEnemy = De, Je.appliesChill = et, Je.appliesStun = Me, Je.isPiercing = je?.isPiercing ?? false, Je.homingTarget = je?.homingTarget ?? "none", Je.homingTimer = je?.homingTimer ?? (je?.homingTarget ? 1 : 0), Je.triggersChain = je?.triggersChain ?? false, Je.explodesNova = je?.explodesNova ?? false, Je.grantUlti = je?.grantUlti ?? true, Je.vampiricHeal = je?.vampiricHeal ?? 0, Je.manaOnHit = je?.manaOnHit ?? 0, Je.aoeBlastRadius = je?.aoeBlastRadius ?? 0, Je.aoeBlastColor = je?.aoeBlastColor ?? 16347926, Je.hitSet.clear(), Je.hitMinionSet.clear(), Je.mat.color.setHex(Fe), Je.mat.emissive.setHex(Fe), Je.haloMat && Je.haloMat.color.setHex(Fe), Je.mesh.quaternion.identity(), Je.mesh.scale.set(bt, je?.scaleY ?? bt, je?.scaleZ ?? bt), Je.mesh.position.set(v, oe, we), Je.mesh.visible = true);
    }, kh = (v, oe, we, gt, _e, pt, Fe, vt, ft) => {
      let De = mi.find((bt) => !bt.active);
      De && (De.active = true, De.visualOnly = Boolean(ft?.visualOnly), De.stuckTimer = 0, De.vx = gt, De.vy = _e, De.vz = pt, De.gravity = ft?.gravity ?? 3, De.life = vt, De.damage = Fe, De.isPiercing = ft?.isPiercing ?? false, De.grantUlti = ft?.grantUlti ?? true, De.hitSet.clear(), De.shaftMat.color.setHex(ft?.shaftHex ?? 8736014), De.tipMat.color.setHex(14870768), De.tipMat.emissive.setHex(ft?.tipHex ?? 1096065), De.fletchMat.color.setHex(ft?.fletchHex ?? 3462041), De.trailMat.color.setHex(ft?.tipHex ?? 7268279), De.trailMat.opacity = 0.46, De.trailMesh.visible = true, De.group.scale.setScalar(ft?.scale ?? 1), De.group.position.set(v, oe, we), wn.set(gt, _e, pt), wn.lengthSq() > 1e-4 && (wn.normalize(), fh.setFromUnitVectors(gS, wn), De.group.quaternion.copy(fh)), De.group.visible = true);
    }, Hh = () => {
      if ($.current !== "playing" || ie.current || qt.current) return;
      if (ac > 0) {
        Ki = { type: "attack", expiresAt: performance.now() + 140 };
        return;
      }
      let v = Sn[de.current], oe = W.current, we = Re.current, gt = Vi[we], _e = oc >= 3 ? 0.85 : 1;
      if (Tn > 0) {
        let je = (d0 ? 0.44 : 0.5) * oe.attackCooldownMult * _e;
        ac = je, T1 = je, rl = 0.24, sl = 0.42, dragonBreathMaxDur = 0.42, Be.playDragonBreath();
        let Je = null, ye = 26, targetYOff = 1.25;
        he.forEach((Qa) => {
          if (Qa.defeated) return;
          let yi = Math.hypot(Qa.root.position.x - le, Qa.root.position.z - ce);
          yi < ye && (ye = yi, Je = Qa, targetYOff = Qa.isBoss ? 1.55 : 1.15);
        });
        Tt.forEach((Qa) => {
          if (!Qa.active) return;
          let yi = Math.hypot(Qa.root.position.x - le, Qa.root.position.z - ce);
          yi < ye && (ye = yi, Je = Qa, targetYOff = 0.85);
        });
        if (!Je && _isDuelOnline()) {
          let duelT = _getNearestDuelTarget(26);
          if (duelT) {
            Je = duelT;
            targetYOff = 1.25;
          }
        }
        let Xe, Ye, Dt;
        if (Je) {
          let Qa = Je, yi = Qa.root.position.x - le, lo = Qa.root.position.y + targetYOff - (_t + 0.68), ar = Qa.root.position.z - ce;
          Jt = Math.atan2(yi, ar);
          let Ps = Math.max(0.01, Math.hypot(yi, lo, ar));
          Xe = yi / Ps, Ye = St.clamp(lo / Ps, -0.78, 0.68), Dt = ar / Ps;
        } else {
          let cosP = Math.cos(yu);
          let lookX = -Math.sin(Ls) * cosP, lookY = St.clamp(-Math.sin(yu), -0.68, 0.58), lookZ = -Math.cos(Ls) * cosP;
          let lookLen = Math.max(0.01, Math.hypot(lookX, lookY, lookZ));
          Xe = lookX / lookLen;
          Ye = lookY / lookLen;
          Dt = lookZ / lookLen;
          if (Math.hypot(Xe, Dt) > 0.08) Jt = Math.atan2(Xe, Dt);
        }
        dragonAimPitch = St.clamp(-Math.asin(St.clamp(Ye, -0.78, 0.68)), -0.72, 0.68);
        let ua = Math.sin(Jt), ya = Math.cos(Jt), Oa = le + ua * 2.05, Va = _t + 0.68, Ra = ce + ya * 2.05;
        wt(Oa, Va, Ra, "#f97316");
        _emitCoopAction({ kind: "attack", sub: "dragon_breath", dirX: _r2(Xe), dirY: _r2(Ye), dirZ: _r2(Dt), dragonPitch: _r2(dragonAimPitch), isCombo: d0 });
        let Rn = d0 ? [-0.16, 0, 0.16] : [-0.08, 0.08], dn = Math.atan2(Xe, Dt), Ct = Math.max(0.12, Math.hypot(Xe, Dt)), ct = 27, on = Math.max(2, Math.round(2.45 * oe.skillDamageMult));
        Rn.forEach((Qa, yi) => {
          let lo = dn + Qa;
          Cn(Oa, Va, Ra, Math.sin(lo) * Ct * ct, Ye * ct, Math.cos(lo) * Ct * ct, yi === 1 ? 16707722 : 16347926, on, 1.12, false, 1.44, false, false, { grantUlti: false, sourceSkill: "dragon_breath", aoeBlastRadius: d0 ? 2.25 : 1.65, aoeBlastColor: 16347926 });
        });
        return;
      }
      let pt = Lh;
      os = pt;
      let Fe = pt === 2;
      Lh = (pt + 1) % 3, _d = 1.65;
      let vt = (we === "staff" ? gt.cooldown * v.staffCooldownMult : gt.cooldown) * oe.attackCooldownMult * _e;
      ac = vt, T1 = vt, _1 = we === "hammer" ? Fe ? 0.4 : 0.32 : we === "sword" ? Fe ? 0.34 : 0.24 : we === "bow" ? Fe ? 0.32 : 0.26 : Fe ? 0.32 : 0.25, rl = _1;
      let ft = we === "staff" || we === "bow" ? gt.range : gt.range + 2.4, De = null, bt = ft;
      if (he.forEach((je) => {
        if (je.defeated) return;
        let Je = Math.hypot(je.root.position.x - le, je.root.position.z - ce);
        Je < bt && (bt = Je, De = je);
      }), !De && _isDuelOnline()) {
        let duelT = _getNearestDuelTarget(ft + 2);
        duelT && (De = duelT, bt = Math.hypot(duelT.root.position.x - le, duelT.root.position.z - ce));
      }
      if (De) {
        let je = De, Je = Math.atan2(je.root.position.x - le, je.root.position.z - ce);
        (Math.abs(hh(Jt, Je)) < 2.1 || bt < (we === "staff" ? 11.5 : 4.8)) && (Jt = Je);
      }
      let et = Math.sin(Jt), Me = Math.cos(Jt);
      _emitCoopAction({
        kind: "attack",
        weapon: we,
        comboStep: pt,
        isCombo: Fe,
        dirX: _r2(et),
        dirZ: _r2(Me),
        targetX: De ? _r2(De.root.position.x) : null,
        targetY: De ? _r2(De.root.position.y + 1.25) : null,
        targetZ: De ? _r2(De.root.position.z) : null
      });
      if (we === "sword") {
        Be.playSwordSlash(), Be.playSwordWave(Fe), le += et * (Fe ? 0.95 : 0.45), ce += Me * (Fe ? 0.95 : 0.45);
        _checkSealHit(le, ce, Fe ? gt.range + 1.2 : gt.range);
        let je = Math.hypot(le, ce);
        je > tt && (le *= tt / je, ce *= tt / je), y.slashArcMaterial.color.set(Fe ? "#22d3ee" : gt.colorHex), y.slashArcMesh.scale.setScalar(Fe ? 1.55 : oc >= 3 ? 1.25 : 1.08), Fe ? (y.slashArcMesh.rotation.x = -Math.PI / 2, y.slashArcMesh.rotation.y = 0, $s = -Math.PI, nc = Math.PI * 2, Rs = 0.3) : pt === 1 ? (y.slashArcMesh.rotation.x = -Math.PI / 2 - 0.36, y.slashArcMesh.rotation.y = -0.22, $s = Math.PI * 0.2, nc = -1.75, Rs = 0.22) : (y.slashArcMesh.rotation.x = -Math.PI / 2 + 0.38, y.slashArcMesh.rotation.y = 0.22, $s = -Math.PI * 0.85, nc = 1.65, Rs = 0.22), y.slashArcMesh.rotation.z = $s, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.9, Sr = Rs;
        let Je = gt.damage + v.bonusMeleeDamage + oe.weaponDamageBonus;
        _isDuelOnline() && _hitDuelOpponent(le + et * (Fe ? 0.4 : 0.9), ce + Me * (Fe ? 0.4 : 0.9), Fe ? gt.range + 1.1 : gt.range + 0.3, Fe ? Je + 1 : Je, "sword");
        Fe ? (xi = 0.14, ka(le, ce, 4.9, 3718648), wt(le, _t + 1, ce, "#22d3ee"), Jn.forEach((ye) => {
          !ye.active || !ye.isEnemy || Math.hypot(ye.mesh.position.x - le, ye.mesh.position.z - ce) < 3.6 && (ye.active = false, ye.mesh.visible = false, wt(ye.mesh.position.x, ye.mesh.position.y, ye.mesh.position.z, "#38bdf8"));
        }), he.forEach((ye) => {
          if (ye.defeated || (ye.flightY || 0) > 3.1) return;
          let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
          Dt <= gt.range + 1 + (ye.isBoss ? 0.6 : 0) && en(ye, Je + 1, Xe / Math.max(0.01, Dt), Ye / Math.max(0.01, Dt), 11.5);
        }), Tt.forEach((ye) => {
          if (!ye.active) return;
          let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
          Dt <= gt.range + 1 && _n(ye, Je + 1, Xe / Math.max(0.01, Dt), Ye / Math.max(0.01, Dt), 11.5);
        }), [-0.28, 0, 0.28].forEach((ye) => {
          let Xe = Jt + ye;
          Cn(le + Math.sin(Xe) * 0.9, _t + 1.1, ce + Math.cos(Xe) * 0.9, Math.sin(Xe) * 23, 0, Math.cos(Xe) * 23, 2282478, Math.max(1, Math.round(Je * 0.75)), 0.46, false, 2.6, false, false, { isPiercing: true, scaleY: 0.36, scaleZ: 1.5 });
        })) : (he.forEach((ye) => {
          if (ye.defeated || (ye.flightY || 0) > 2.9) return;
          let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
          if (Dt <= gt.range + (ye.isBoss ? 0.5 : 0)) {
            let ua = Xe / Math.max(0.01, Dt), ya = Ye / Math.max(0.01, Dt);
            (ua * et + ya * Me > 0.05 || Dt < 2) && en(ye, Je, ua, ya, 8.8);
          }
        }), Tt.forEach((ye) => {
          if (!ye.active) return;
          let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
          if (Dt <= gt.range) {
            let ua = Xe / Math.max(0.01, Dt), ya = Ye / Math.max(0.01, Dt);
            (ua * et + ya * Me > 0.05 || Dt < 2) && _n(ye, Je, ua, ya, 8.8);
          }
        }), Cn(le + et * 0.9, _t + 1.1, ce + Me * 0.9, et * 22, 0, Me * 22, 3718648, Math.max(1, Math.round(Je * 0.6)), 0.46, false, 2.3, false, false, { isPiercing: true, scaleY: 0.32, scaleZ: 1.35 }));
      } else if (we === "hammer") {
        Be.playHammerSlam(), xi = Fe ? 0.28 : 0.17;
        let je = le + et * 1.3, Je = ce + Me * 1.3, ye = (Fe ? 5.8 : gt.range) + 0.2;
        _checkSealHit(je, Je, ye);
        y.slashArcMaterial.color.set(gt.colorHex), y.slashArcMesh.scale.setScalar(Fe ? 1.65 : 1.38), Fe ? (y.slashArcMesh.rotation.x = -Math.PI / 2, y.slashArcMesh.rotation.y = 0, $s = -Math.PI * 0.7, nc = 1.4, Rs = 0.3) : pt === 1 ? (y.slashArcMesh.rotation.x = -Math.PI / 2 - 0.45, y.slashArcMesh.rotation.y = -0.14, $s = Math.PI * 0.15, nc = -1.3, Rs = 0.26) : (y.slashArcMesh.rotation.x = -Math.PI / 2 + 0.2, y.slashArcMesh.rotation.y = 0.12, $s = -Math.PI * 0.9, nc = 1.8, Rs = 0.26), y.slashArcMesh.rotation.z = $s, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.92, Sr = Rs, ka(je, Je, ye, 16096779), wt(je, Vt(je, Je) + 0.5, Je, "#f59e0b"), Jn.forEach((Ye) => {
          !Ye.active || !Ye.isEnemy || Math.hypot(Ye.mesh.position.x - je, Ye.mesh.position.z - Je) < ye && (Ye.active = false, Ye.mesh.visible = false, wt(Ye.mesh.position.x, Ye.mesh.position.y, Ye.mesh.position.z, "#fbbf24"));
        });
        let Xe = gt.damage + v.bonusMeleeDamage + oe.weaponDamageBonus;
        _isDuelOnline() && _hitDuelOpponent(je, Je, ye, Fe ? Xe + 2 : Xe, "hammer", Fe ? 0.75 : 0.35);
        if (he.forEach((Ye) => {
          if (Ye.defeated) return;
          let Dt = Ye.root.position.x - je, ua = Ye.root.position.z - Je;
          if (Math.hypot(Dt, ua) <= ye + (Ye.isBoss ? 0.6 : 0)) {
            let Oa = (Ye.root.position.x - le) / Math.max(0.01, Math.hypot(Ye.root.position.x - le, Ye.root.position.z - ce)), Va = (Ye.root.position.z - ce) / Math.max(0.01, Math.hypot(Ye.root.position.x - le, Ye.root.position.z - ce));
            !Ye.isBoss && Ye.pendingSkill && (Ye.pendingSkill = null, Ye.telegraphMesh.visible = false, Ye.dirTelegraphGroup && (Ye.dirTelegraphGroup.visible = false)), Uo(Ye, Fe ? 2.2 : 1.5), en(Ye, Fe ? Xe + 2 : Xe, Oa, Va, Fe ? 15 : 13);
          }
        }), Tt.forEach((Ye) => {
          if (!Ye.active) return;
          let Dt = Ye.root.position.x - je, ua = Ye.root.position.z - Je;
          if (Math.hypot(Dt, ua) <= ye) {
            let Oa = Math.max(0.01, Math.hypot(Ye.root.position.x - le, Ye.root.position.z - ce));
            _n(Ye, Fe ? Xe + 2 : Xe, (Ye.root.position.x - le) / Oa, (Ye.root.position.z - ce) / Oa, Fe ? 14 : 11);
          }
        }), Fe) for (let Ye = 0; Ye < 3; Ye++) {
          let Dt = 2.6 + Ye * 2.5, ua = le + et * Dt, ya = ce + Me * Dt, Oa = Vt(ua, ya), Va = L[Ye];
          Va.life = 0.58, Va.mat.color.setHex(16347926), Va.mesh.position.set(ua, Oa + 10, ya), Va.mesh.scale.setScalar(1.15), Va.mesh.visible = true, Va.mat.opacity = 0.85, wt(ua, Oa + 0.9, ya, "#f97316"), he.forEach((Ra) => {
            if (!Ra.defeated && Math.hypot(Ra.root.position.x - ua, Ra.root.position.z - ya) < 3) {
              let Rn = Math.max(0.01, Math.hypot(Ra.root.position.x - le, Ra.root.position.z - ce));
              en(Ra, Math.max(2, Math.round(Xe * 0.55)), (Ra.root.position.x - le) / Rn, (Ra.root.position.z - ce) / Rn, 10, false);
            }
          }), Tt.forEach((Ra) => {
            if (Ra.active && Math.hypot(Ra.root.position.x - ua, Ra.root.position.z - ya) < 3) {
              let Rn = Math.max(0.01, Math.hypot(Ra.root.position.x - le, Ra.root.position.z - ce));
              _n(Ra, Math.max(2, Math.round(Xe * 0.55)), (Ra.root.position.x - le) / Rn, (Ra.root.position.z - ce) / Rn, 10, false);
            }
          });
        }
      } else if (we === "staff") {
        Be.playStaffCast();
        let je = et, Je = 0, ye = Me;
        if (De) {
          let Va = De, Ra = Va.root.position.x - le, Rn = Va.root.position.y + 1.25 - (_t + 1.25), dn = Va.root.position.z - ce, Ct = Math.max(0.01, Math.hypot(Ra, Rn, dn));
          je = Ra / Ct, Je = Rn / Ct, ye = dn / Ct;
        }
        let Xe = 26, Ye = gt.damage + oe.weaponDamageBonus, Dt = Fe ? Math.max(1, Math.round(Ye * 0.8)) : Ye, ua = Math.atan2(je, ye), ya = Math.max(0.05, Math.hypot(je, ye));
        (Fe ? [-0.24, 0, 0.24] : [0]).forEach((Va) => {
          let Ra = ua + Va;
          Cn(le + Math.sin(Ra) * 0.75, _t + 1.25, ce + Math.cos(Ra) * 0.75, Math.sin(Ra) * ya * Xe, Je * Xe, Math.cos(Ra) * ya * Xe, Fe ? 15235577 : 12616956, Dt, 1.05, false, Fe ? 1.22 : 1.05, false, false, { homingTarget: "enemy", homingTimer: 0.95, triggersChain: true, explodesNova: Fe });
        });
      } else if (we === "bow") {
        Be.playBowShoot(Fe);
        let je = le + et * 0.72 + Math.cos(Jt) * 0.25, Je = _t + 1.24, ye = ce + Me * 0.72 - Math.sin(Jt) * 0.25, Xe = 3, Ye = Fe ? 39 : 36, Dt = et, ua = 0.04, ya = Me;
        if (De) {
          let Ct = De, ct = Ct.root.position.x - je, on = Ct.root.position.y + 1.22 - Je, Qa = Ct.root.position.z - ye, lo = Math.max(0.5, Math.hypot(ct, on, Qa)) / Ye, ar = on + 0.5 * Xe * lo * lo, Ps = Math.max(0.01, Math.hypot(ct, ar, Qa));
          Dt = ct / Ps, ua = ar / Ps, ya = Qa / Ps;
        }
        let Oa = gt.damage + (de.current === "ranger" ? 1 : 0) + oe.weaponDamageBonus, Va = Fe ? Math.max(2, Math.round(Oa * 0.85)) : Oa;
        Fe && (ni && Tn <= 0 && ii <= 0 && (Vn = Math.max(Vn, 4.2), ni = false), wt(je, Je, ye, "#34d399"));
        let Ra = Math.atan2(Dt, ya), Rn = Math.max(0.05, Math.hypot(Dt, ya));
        (Fe ? [-0.17, 0, 0.17] : [0]).forEach((Ct) => {
          let ct = Ra + Ct;
          kh(je + Math.sin(ct) * 0.22, Je, ye + Math.cos(ct) * 0.22, Math.sin(ct) * Rn * Ye, ua * Ye, Math.cos(ct) * Rn * Ye, Va, 1.65, { isPiercing: Fe, grantUlti: true, gravity: Xe, tipHex: Fe ? 16498468 : 1096065, fletchHex: Fe ? 7268279 : 3462041, scale: Fe ? 1.16 : 1.02 });
        });
      } else if (we === "trident") {
        Be.playSwordSlash(), Be.playSwordWave(Fe), le += et * (Fe ? 0.78 : 0.42), ce += Me * (Fe ? 0.78 : 0.42);
        let je = Math.hypot(le, ce);
        je > tt && (le *= tt / je, ce *= tt / je);
        let reach = Fe ? gt.range + 0.9 : gt.range;
        _checkSealHit(le + et * 1.1, ce + Me * 1.1, reach);
        y.slashArcMaterial.color.set(Fe ? "#67e8f9" : "#06b6d4"), y.slashArcMesh.scale.setScalar(Fe ? 1.62 : 1.24);
        Fe ? (y.slashArcMesh.rotation.x = -Math.PI / 2, y.slashArcMesh.rotation.y = 0, $s = -Math.PI, nc = Math.PI * 2, Rs = 0.3) : pt === 1 ? (y.slashArcMesh.rotation.x = -Math.PI / 2 - 0.22, y.slashArcMesh.rotation.y = -0.18, $s = Math.PI * 0.25, nc = -1.85, Rs = 0.24) : (y.slashArcMesh.rotation.x = -Math.PI / 2 + 0.16, y.slashArcMesh.rotation.y = 0.14, $s = -Math.PI * 0.72, nc = 1.44, Rs = 0.22);
        y.slashArcMesh.rotation.z = $s, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.92, Sr = Rs;
        let Je = gt.damage + v.bonusMeleeDamage + oe.weaponDamageBonus + (de.current === "aquos" ? 1 : 0);
        _isDuelOnline() && _hitDuelOpponent(le + et * 1.1, ce + Me * 1.1, reach, Fe ? Je + 1 : Je, "trident");
        if (Fe) {
          xi = 0.15, ka(le, ce, 5.1, 0x06b6d4, 0.36), wt(le + et * 1.1, _t + 1.1, ce + Me * 1.1, "#22d3ee");
          Jn.forEach((ye) => {
            !ye.active || !ye.isEnemy || Math.hypot(ye.mesh.position.x - le, ye.mesh.position.z - ce) < 4.0 && (ye.active = false, ye.mesh.visible = false, wt(ye.mesh.position.x, ye.mesh.position.y, ye.mesh.position.z, "#67e8f9"));
          });
          he.forEach((ye) => {
            if (ye.defeated || (ye.flightY || 0) > 3.2) return;
            let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
            Dt <= reach + (ye.isBoss ? 0.65 : 0) && (ye.chillTimer = Math.max(ye.chillTimer, 2.2), en(ye, Je + 1, Xe / Math.max(0.01, Dt), Ye / Math.max(0.01, Dt), 11.5));
          });
          Tt.forEach((ye) => {
            if (!ye.active) return;
            let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
            Dt <= reach && (ye.chillTimer = Math.max(ye.chillTimer, 2.2), _n(ye, Je + 1, Xe / Math.max(0.01, Dt), Ye / Math.max(0.01, Dt), 11.5));
          });
          let tvx = et * 30, tvy = 0, tvz = Me * 30;
          if (De) {
            let tx = De.root.position.x - le, ty = De.root.position.y + 1.15 - (_t + 1.15), tz = De.root.position.z - ce, tL = Math.max(0.01, Math.hypot(tx, ty, tz));
            tvx = tx / tL * 30, tvy = ty / tL * 30, tvz = tz / tL * 30;
          }
          _spawnTridentProj(le + et * 0.9, _t + 1.15, ce + Me * 0.9, tvx, tvy, tvz, Math.max(2, Math.round(Je * 0.85)), 0.72, { isPiercing: true, scale: 1.05, burstOnHit: true, chillSec: 2.4, sourceSkill: "trident" });
        } else {
          wt(le + et * 1.4, _t + 1.05, ce + Me * 1.4, "#06b6d4", 6);
          he.forEach((ye) => {
            if (ye.defeated || (ye.flightY || 0) > 3.1) return;
            let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
            if (Dt <= reach + (ye.isBoss ? 0.55 : 0)) {
              let ua = Xe / Math.max(0.01, Dt), ya = Ye / Math.max(0.01, Dt);
              (ua * et + ya * Me > 0.1 || Dt < 2.2) && (ye.chillTimer = Math.max(ye.chillTimer, 1.5), en(ye, Je, ua, ya, 9.2));
            }
          });
          Tt.forEach((ye) => {
            if (!ye.active) return;
            let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
            if (Dt <= reach) {
              let ua = Xe / Math.max(0.01, Dt), ya = Ye / Math.max(0.01, Dt);
              (ua * et + ya * Me > 0.1 || Dt < 2.2) && (ye.chillTimer = Math.max(ye.chillTimer, 1.5), _n(ye, Je, ua, ya, 9.2));
            }
          });
        }
      }
    }, P1 = () => {
      if (!($.current !== "playing" || ie.current || qt.current)) {
        if (Tn > 0 || ii > 0) {
          let v = Vt(le, ce);
          _t < v + 9.2 && (Vn = 7.4, Tn > 0 ? (Be.playDragonWing(), wt(le, _t - 0.3, ce, "#f97316")) : (Be.playJump(), wt(le, _t + 0.5, ce, "#e11d48")));
          return;
        }
        ni || $l > 0 ? (Vn = 9.6, ni = false, $l = 0, Be.playJump()) : Ki = { type: "jump", expiresAt: performance.now() + 130 };
      }
    }, k1 = () => {
      if (!($.current !== "playing" || ie.current || qt.current)) {
        if (so > 0) {
          Be.playEquip(), at.current.onEventMessage("Terjerat akar! Tidak bisa Dash atau bergerak sementara!");
          return;
        }
        ol <= 0 && js <= 0 ? (js = 0.34, Zi = Math.max(Zi, 0.24), ol = W.current.dashCooldown, Be.playDash(), ka(le, ce, 2.8, 0x38bdf8, 0.3), ka(le, ce, 1.8, 0xfbbf24, 0.22), Ph(le, _t + 0.9, ce, le - Math.sin(Jt) * 3.1, _t + 0.9, ce - Math.cos(Jt) * 3.1, 0x38bdf8, 0.28), wt(le, _t + 0.8, ce, "#38bdf8"), _emitCoopAction({ kind: "dash", dirX: _r2(Math.sin(Jt)), dirZ: _r2(Math.cos(Jt)) })) : Ki = { type: "dash", expiresAt: performance.now() + 130 };
      }
    }, H1 = () => {
      if (!($.current !== "playing" || ie.current || qt.current)) {
        if (pu > 0) {
          Ki = { type: "shield", expiresAt: performance.now() + 130 };
          return;
        }
        if (un < 40) {
          Be.playEquip(), at.current.onEventMessage("Mana tidak cukup! Aegis Burst butuh 40 Mana.");
          return;
        }
        let _aeRad = 5.4 * (W.current?.skillRadiusMult || 1);
        let _shInit = _activateShield(5.5, 180);
        un = Math.max(0, un - 40), pu = 16, as = 0, so = 0, Bo = 0, ns = 0, Qs = 0, y.rootTrapGroup.visible = false, y.pulseRing.visible = true, y.pulseRing.scale.setScalar(_aeRad / 4.2), y.pulseMaterial.color.set("#f59e0b"), y.pulseMaterial.opacity = 0.94, Js = 0.48, ka(le, ce, _aeRad, 0xf59e0b, 0.45), _spawnArcaneBurstTrails(le, _t + 1.0, ce, 0xfbbf24, 6, 2.6, 1.45), Be.playComboResonance(), wt(le, _t + 1.1, ce, "#f59e0b");
        Jn.forEach((pr) => {
          !pr.active || !pr.isEnemy || Math.hypot(pr.mesh.position.x - le, pr.mesh.position.z - ce) <= _aeRad && (pr.active = false, pr.mesh.visible = false);
        });
        let _countered = 0;
        _isDuelOnline() && _hitDuelOpponent(le, ce, _aeRad, Math.max(2, Math.round(2 + (W.current?.weaponDamageBonus || 0))), "shield", 0.6, false);
        he.forEach((et) => {
          if (et.defeated) return;
          let dx = et.root.position.x - le, dz = et.root.position.z - ce, dd = Math.hypot(dx, dz);
          if (dd <= _aeRad + (et.isBoss ? 0.6 : 0)) {
            let isTel = Boolean(et.pendingSkill || et.pendingMelee);
            Uo(et, isTel ? 2.4 : 1.5, true);
            en(et, Math.max(2, Math.round(2 + (W.current?.weaponDamageBonus || 0))), dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 13.5, false);
            _countered++;
          }
        });
        _emitCoopAction({ kind: "shield", dirX: _r2(Math.sin(Jt)), dirZ: _r2(Math.cos(Jt)), shieldHp: _shInit.shieldHp, shieldMaxHp: _shInit.shieldMaxHp, shieldDuration: 5.5, radiusMult: _r2(W.current?.skillRadiusMult || 1) }), at.current.onEventMessage(_countered > 0 ? `AEGIS BURST! ${_countered} Sentinel Stagger · Perisai 5.5d (${_shInit.shieldHp} HP)` : `Perisai aktif 5.5 dtk (${_shInit.shieldHp} HP)! Hancur jika ketahanan habis.`);
      }
    }, D1 = () => {
      if ($.current !== "playing" || ie.current || qt.current) return;
      if (fu > 0) {
        Ki = { type: "weapon_skill", expiresAt: performance.now() + 130 };
        return;
      }
      if (un < 25) {
        Be.playEquip(), at.current.onEventMessage("Mana tidak cukup! Relic Pulse butuh 25 Mana.");
        return;
      }
      let v = Re.current, oe = Vi[v], we = Sn[de.current], gt = W.current, _eqRad = gt.skillRadiusMult || 1;
      un = Math.max(0, un - 25), fu = oe.weaponSkillCooldown, NS = oe.weaponSkillCooldown, Tn <= 0 && (ro = Math.min(100, ro + 3.5 * (ultiCooldown > 0 ? 0.2 : 1) * pe.current.ultiChargeMult)), Be.playWeaponSkill(v);
      // Relic Pulse: resonansi sakelar kuno dalam jangkauan & counter-stagger Sentinel yang sedang telegraph
      let _pulseRad = 6.6 * _eqRad;
      if (!runeSwitch.activated && Math.hypot(le - runeSwitch.x, ce - runeSwitch.z) <= _pulseRad) {
        _activateRuneSwitch();
      }
      _checkSealHit(le, ce, _pulseRad);
      wh.forEach((shOrb) => {
        if (shOrb.active && Math.hypot(shOrb.mesh.position.x - le, shOrb.mesh.position.z - ce) <= _pulseRad * 1.4) {
          shOrb.attracted = true;
        }
      });
      he.forEach((et) => {
        if (et.defeated) return;
        let dd = Math.hypot(et.root.position.x - le, et.root.position.z - ce);
        if (dd <= _pulseRad && (et.pendingSkill || et.pendingMelee)) {
          Uo(et, 1.8, true);
        }
      });
      let _e = le + Math.sin(Jt) * 8.5, pt = _t + 1.25, Fe = ce + Math.cos(Jt) * 8.5, vt = 21;
      he.forEach((et) => {
        if (et.defeated) return;
        let Me = Math.hypot(et.root.position.x - le, et.root.position.z - ce);
        Me < vt && (vt = Me, _e = et.root.position.x, pt = et.root.position.y + 1.25, Fe = et.root.position.z);
      }), Tt.forEach((et) => {
        if (!et.active) return;
        let Me = Math.hypot(et.root.position.x - le, et.root.position.z - ce);
        Me < vt && (vt = Me, _e = et.root.position.x, pt = et.root.position.y + 0.85, Fe = et.root.position.z);
      }), _isDuelOnline() && (() => {
        let dt0 = _getNearestDuelTarget(22);
        if (dt0) {
          let Me = Math.hypot(dt0.root.position.x - le, dt0.root.position.z - ce);
          if (Me < vt) { vt = Me; _e = dt0.root.position.x; pt = dt0.root.position.y + 1.25; Fe = dt0.root.position.z; }
        }
      })(), vt < 21 && (Jt = Math.atan2(_e - le, Fe - ce));
      let ft = Math.sin(Jt), De = Math.cos(Jt), bt = oe.damage + we.bonusMeleeDamage + gt.weaponDamageBonus;
      _emitCoopAction({ kind: "weapon_skill", weapon: v, dirX: _r2(ft), dirZ: _r2(De), targetX: _r2(_e), targetY: _r2(pt), targetZ: _r2(Fe), radiusMult: _r2(_eqRad) });
      if (y.pulseRing.visible = true, y.pulseRing.scale.setScalar(_eqRad), y.pulseMaterial.color.set(oe.colorHex), y.pulseMaterial.opacity = 0.9, Js = 0.44, _spawnArcaneBurstTrails(le, _t + 1.1, ce, v === "sword" ? 0x22d3ee : v === "hammer" ? 0xf59e0b : v === "staff" ? 0xe879f9 : v === "trident" ? 0x22d3ee : 0x34d399, 4, 2.2 * _eqRad, 1.3), v === "sword") {
        oi = "sword_tempest", Er = 0.42, wo = 0.42;
        let et = le, Me = ce;
        le = St.clamp(le + ft * 2.35, -tt + 1, tt - 1), ce = St.clamp(ce + De * 2.35, -tt + 1, tt - 1), _t = Vt(le, ce), Zi = Math.max(Zi, 0.6), xi = 0.24;
        for (let ye = 0; ye <= 2; ye++) {
          let Xe = ye / 2, Ye = et + (le - et) * Xe, Dt = Me + (ce - Me) * Xe;
          wt(Ye, Vt(Ye, Dt) + 1, Dt, "#22d3ee");
        }
        let _swRad = 4.8 * _eqRad;
        y.slashArcMaterial.color.set("#22d3ee"), y.slashArcMesh.scale.setScalar(1.85 * _eqRad), y.slashArcMesh.rotation.x = -Math.PI / 2, y.slashArcMesh.rotation.y = 0, $s = -Math.PI, nc = Math.PI * 2.5, Rs = 0.38, y.slashArcMesh.rotation.z = $s, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.96, Sr = Rs, ka(le, ce, 5.6 * _eqRad, 3718648), Jn.forEach((ye) => {
          !ye.active || !ye.isEnemy || Math.hypot(ye.mesh.position.x - le, ye.mesh.position.z - ce) < _swRad && (ye.active = false, ye.mesh.visible = false);
        });
        let je = Math.max(3, Math.round(bt * 1.45));
        _isDuelOnline() && _hitDuelOpponent(le, ce, _swRad, je, "weapon_skill", 0, false);
        he.forEach((ye) => {
          if (ye.defeated) return;
          let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
          Dt <= _swRad + (ye.isBoss ? 0.6 : 0) && en(ye, je, Xe / Math.max(0.01, Dt), Ye / Math.max(0.01, Dt), 12, false);
        }), Tt.forEach((ye) => {
          if (!ye.active) return;
          let Xe = ye.root.position.x - le, Ye = ye.root.position.z - ce, Dt = Math.hypot(Xe, Ye);
          Dt <= _swRad && _n(ye, je, Xe / Math.max(0.01, Dt), Ye / Math.max(0.01, Dt), 12, false);
        });
        let Je = Math.max(2, Math.round(bt * 0.95));
        [-0.42, -0.21, 0, 0.21, 0.42].forEach((ye) => {
          let Xe = Jt + ye;
          Cn(le + Math.sin(Xe) * 0.95, _t + 1.15, ce + Math.cos(Xe) * 0.95, Math.sin(Xe) * 26, 0, Math.cos(Xe) * 26, 2282478, Je, 0.6, false, 2.4, false, false, { isPiercing: true, scaleY: 0.28, scaleZ: 2.8, grantUlti: false });
        }), at.current.onEventMessage(`SKILL SENJATA: ${oe.weaponSkillName}! Terjangan badai & 5 Sabit Aether!`);
      } else if (v === "hammer") {
        oi = "hammer_quake", Er = 0.5, wo = 0.5, ni && Tn <= 0 && ii <= 0 && (Vn = Math.max(Vn, 5.2), ni = false);
        let et = St.clamp(le + ft * 2, -tt + 1.5, tt - 1.5), Me = St.clamp(ce + De * 2, -tt + 1.5, tt - 1.5);
        Sd = 0.22, M3 = et, E3 = Me, b1 = ft, M1 = De, E1 = Math.max(4, Math.round(bt * 1.55)), wt(le, _t + 1.8, ce, "#fbbf24"), at.current.onEventMessage(`SKILL SENJATA: ${oe.weaponSkillName}! Lompatan gempa & 3 pilar magma!`);
      } else if (v === "staff") {
        oi = "staff_channel", Er = 0.46, wo = 0.46;
        let et = le + ft * 0.55, Me = _t + 2.45, je = ce + De * 0.55, Je = _e - le, ye = pt - (_t + 1.35), Xe = Fe - ce, Ye = Math.max(0.01, Math.hypot(Je, ye, Xe)), Dt = Math.max(0.05, Math.hypot(Je, Xe)), ua = Math.atan2(Je, Xe), ya = St.clamp(ye / Ye + 0.22, -0.25, 0.55), Oa = Math.sqrt(Math.max(0.15, 1 - ya * ya)), Va = 23.5, Ra = Math.max(2, Math.round(bt * 1.1));
        ka(le, ce, 4.4 * _eqRad, 15235577), wt(et, Me, je, "#e879f9"), [-0.4, -0.2, 0, 0.2, 0.4].forEach((Rn, dn) => {
          let Ct = ua + Rn, ct = et + Math.sin(Ct) * 1.15, on = Me + (dn % 2 === 0 ? 0.3 : -0.1), Qa = je + Math.cos(Ct) * 1.15;
          dn % 2 === 0 && Ph(et, Me, je, ct, on, Qa, 15235577), Cn(ct, on, Qa, Math.sin(Ct) * Oa * Va, ya * Va, Math.cos(Ct) * Oa * Va, dn % 2 === 0 ? 15235577 : 12616956, Ra, 1.35, false, 1.35, false, false, { homingTarget: "enemy", homingTimer: 1.3, triggersChain: true, explodesNova: dn === 2, grantUlti: false });
        }), at.current.onEventMessage(`SKILL SENJATA: ${oe.weaponSkillName}! 5 Bola Astral berantai petir meluncur!`);
      } else if (v === "trident") {
        oi = "trident_throw", Er = 0.44, wo = 0.44, xi = 0.2;
        let sx = le + ft * 0.9, sy = _t + 1.25, sz = ce + De * 0.9;
        let dx = _e - sx, dy = pt - sy, dz = Fe - sz, dLen = Math.max(0.01, Math.hypot(dx, dy, dz));
        let spd = 34, tvx = (dx / dLen) * spd, tvy = St.clamp(dy / dLen, -0.25, 0.35) * spd, tvz = (dz / dLen) * spd;
        let tDmg = Math.max(4, Math.round(bt * 1.55));
        Ph(sx, sy, sz, sx + (dx / dLen) * 14, sy + St.clamp(dy / dLen, -0.25, 0.35) * 14, sz + (dz / dLen) * 14, 0x22d3ee, 0.24);
        ka(le, ce, 4.4 * _eqRad, 0x06b6d4, 0.36), wt(sx, sy, sz, "#67e8f9");
        Jn.forEach((ye) => {
          !ye.active || !ye.isEnemy || Math.hypot(ye.mesh.position.x - le, ye.mesh.position.z - ce) < 4.2 * _eqRad && (ye.active = false, ye.mesh.visible = false);
        });
        _spawnTridentProj(sx, sy, sz, tvx, tvy, tvz, tDmg, 0.92, { isPiercing: true, grantUlti: false, scale: 1.38, knockback: 13.5, chillSec: 3.2, burstOnHit: true, sourceSkill: "weapon_skill" });
        at.current.onEventMessage(`SKILL SENJATA: ${oe.weaponSkillName}! Trisula Arus 3D melesat menembus barisan musuh!`);
      } else {
        oi = "bow_sky", Er = 0.48, wo = 0.48;
        let et = St.clamp(_e, -tt + 2.5, tt - 2.5), Me = St.clamp(Fe, -tt + 2.5, tt - 2.5), je = Vt(et, Me), Je = le + ft * 0.45, ye = _t + 1.95, Xe = ce + De * 0.45, Ye = et - Je, Dt = Me - Xe;
        kh(Je, ye, Xe, Ye * 0.42, 44, Dt * 0.42, Math.max(2, Math.round(bt * 0.9)), 0.44, { isPiercing: true, grantUlti: false, gravity: 1.4, shaftHex: 16498468, tipHex: 16707722, fletchHex: 1096065, scale: 1.45 }), wt(Je, ye + 0.3, Xe, "#fef08a"), ka(et, Me, 5.7 * _eqRad, 3462041), a0 = true, bh = 0.36, Mh = 1.35, n0 = 0, Eh = 18, i0 = et, o0 = Me, AS = Math.max(2, Math.round(bt * 0.78)), v1 = false, br.position.set(et, je + 0.12, Me), br.scale.setScalar(_eqRad), br.visible = true, y1.opacity = 0.78, at.current.onEventMessage(`SKILL SENJATA: ${oe.weaponSkillName}! Panah sinyal melesat ke langit \u2014 hujan panah turun!`);
      }
    }, N1 = () => {
      if ($.current !== "playing" || ie.current || qt.current) return;
      if (hu > 0) {
        Ki = { type: "skill", expiresAt: performance.now() + 130 };
        return;
      }
      if (un < 40) {
        Be.playEquip(), at.current.onEventMessage("Mana tidak cukup! Butuh 40 Mana \u2014 serang musuh untuk isi Mana.");
        return;
      }
      let v = de.current, oe = Sn[v], we = W.current, _e = oc >= 3 && un >= 60, _skRad = we.skillRadiusMult || 1, _eqWep = Re.current;
      un = Math.max(0, un - (_e ? 60 : 40)), hu = we.skillCooldown, BS = we.skillCooldown, _emitCoopAction({ kind: "skill", characterId: v, weaponId: _eqWep, isCombo: _e, dirX: _r2(Math.sin(Jt)), dirZ: _r2(Math.cos(Jt)), radiusMult: _r2(_skRad) }), _e ? (Be.playComboResonance(), I1(6, true, 0)) : Tn <= 0 && (ro = Math.min(100, ro + 3.5 * (ultiCooldown > 0 ? 0.2 : 1) * pe.current.ultiChargeMult)), y.pulseRing.visible = true, y.pulseRing.scale.setScalar(_skRad), y.pulseMaterial.color.set(oe.accentHex), y.pulseMaterial.opacity = 0.92, Js = 0.45, _spawnArcaneBurstTrails(le, _t + 1.05, ce, v === "ranger" ? 0x34d399 : v === "paladin" ? 0xfbbf24 : v === "mage" ? 0xe11d48 : v === "bulwark" ? 0xf59e0b : v === "acrobat" || v === "aquos" ? 0x06b6d4 : 0xf97316, _e ? 6 : 4, (_e ? 3.2 : 2.3) * _skRad, 1.5);
      let _flashHeroSlash = (hexStr, sc = 1.45, sweep = Math.PI * 1.9, dur = 0.3) => {
        y.slashArcMaterial.color.set(hexStr);
        y.slashArcMesh.scale.setScalar(sc * _skRad);
        y.slashArcMesh.rotation.x = -Math.PI / 2;
        y.slashArcMesh.rotation.y = 0;
        $s = -Math.PI * 0.9;
        nc = sweep;
        Rs = dur;
        y.slashArcMesh.rotation.z = $s;
        y.slashArcMesh.visible = true;
        y.slashArcMaterial.opacity = 0.92;
        Sr = dur;
      };
      let Fe = Math.sin(Jt), vt = Math.cos(Jt);
      if (v === "ranger") {
        oi = "ranger_wind", Er = 0.44, wo = 0.44, ni && Tn <= 0 && ii <= 0 && (Vn = Math.max(Vn, 4), ni = false), Be.playSkillVolley(), ts = Math.max(ts, _e ? 5.5 : 3.5), Zi = Math.max(Zi, 0.75);
        let ft = (_e ? 6.2 : 4.8) * _skRad * (_eqWep === "hammer" ? 1.18 : 1);
        ka(le, ce, ft, _e ? 16498468 : 3462041), ka(le, ce, ft * 0.65, 7268279), wt(le, _t + 1.1, ce, _e ? "#fbbf24" : "#34d399"), Jn.forEach((Me) => {
          !Me.active || !Me.isEnemy || Math.hypot(Me.mesh.position.x - le, Me.mesh.position.z - ce) < ft && (Me.active = false, Me.mesh.visible = false);
        });
        let De = Math.round((_e ? 4 : 2.4) * we.skillDamageMult);
        _isDuelOnline() && _hitDuelOpponent(le, ce, ft, De, "skill", _eqWep === "hammer" ? 0.55 : 0, false);
        he.forEach((Me) => {
          if (Me.defeated) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= ft + (Me.isBoss ? 0.5 : 0) && (Me.chillTimer = Math.max(Me.chillTimer, _e ? 4.2 : 3), _eqWep === "hammer" && Uo(Me, _e ? 1.4 : 0.9), en(Me, De, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 11.5, false));
        }), Tt.forEach((Me) => {
          if (!Me.active) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= ft && (Me.chillTimer = Math.max(Me.chillTimer, _e ? 4.2 : 3), _n(Me, De, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 11.5, false));
        });
        let et = Math.max(2, Math.round((_e ? 3.2 : 2.4) * we.skillDamageMult));
        if (_eqWep === "bow") {
          Be.playBowShoot(_e);
          let bt = _e ? [-0.52, -0.39, -0.26, -0.13, 0, 0.13, 0.26, 0.39, 0.52] : [-0.32, -0.16, 0, 0.16, 0.32];
          bt.forEach((Me) => {
            let je = Jt + Me, Je = 35;
            kh(le + Math.sin(je) * 0.75, _t + 1.24, ce + Math.cos(je) * 0.75, Math.sin(je) * Je, 1.1, Math.cos(je) * Je, et, 1.45, { isPiercing: _e, grantUlti: false, gravity: 2.8, tipHex: _e ? 16498468 : 3462041, fletchHex: 3462041, scale: _e ? 1.12 : 1 });
          });
          at.current.onEventMessage(_e ? "COMBO SKILL: Jaring Angin Rimba! Badai dorong + 9 panah penembus & Sprint 5.5 dtk!" : "Jaring Angin Rimba! Dorong musuh, 5 panah zamrud & Sprint cepat!");
        } else if (_eqWep === "sword") {
          Be.playSwordWave(_e);
          _flashHeroSlash(_e ? "#fbbf24" : "#34d399", _e ? 1.65 : 1.42, Math.PI * 2.1, 0.32);
          let bt = _e ? [-0.42, -0.21, 0, 0.21, 0.42] : [-0.24, 0, 0.24];
          bt.forEach((Me) => {
            let je = Jt + Me;
            Cn(le + Math.sin(je) * 0.85, _t + 1.15, ce + Math.cos(je) * 0.85, Math.sin(je) * 27, 0, Math.cos(je) * 27, _e ? 16498468 : 3462041, Math.max(3, et + 1), 0.72, false, 2.25, true, false, { isPiercing: true, grantUlti: false, scaleY: 0.3, scaleZ: 2.0, sourceSkill: "skill" });
          });
          at.current.onEventMessage(_e ? "COMBO SKILL: Tebasan Angin Rimba! 5 Sabit Angin penembus & Sprint 5.5 dtk!" : "Tebasan Angin Rimba! 3 Sabit Angin zamrud & Sprint cepat!");
        } else if (_eqWep === "trident") {
          Be.playSwordWave(_e);
          _flashHeroSlash("#2dd4bf", _e ? 1.6 : 1.38, Math.PI * 1.9, 0.3);
          let bt = _e ? [-0.36, -0.18, 0, 0.18, 0.36] : [-0.22, 0, 0.22];
          bt.forEach((Me) => {
            let je = Jt + Me;
            _spawnTridentProj(le + Math.sin(je) * 0.85, _t + 1.2, ce + Math.cos(je) * 0.85, Math.sin(je) * 32, 0, Math.cos(je) * 32, Math.max(3, et + 1), 0.85, { isPiercing: true, grantUlti: false, scale: _e ? 1.16 : 1.0, knockback: 9, chillSec: 2.8, burstOnHit: _e, sourceSkill: "skill" });
          });
          at.current.onEventMessage(_e ? "COMBO SKILL: Tombak Badai Rimba! 5 Trisula Angin penembus & Sprint 5.5 dtk!" : "Tombak Badai Rimba! 3 Trisula Angin & Sprint cepat!");
        } else if (_eqWep === "hammer") {
          Be.playHammerSlam();
          _flashHeroSlash(_e ? "#fbbf24" : "#34d399", _e ? 1.7 : 1.48, Math.PI * 1.7, 0.32);
          let bt = _e ? [-0.46, -0.23, 0, 0.23, 0.46] : [-0.28, 0, 0.28];
          bt.forEach((Me) => {
            let je = Jt + Me;
            Cn(le + Math.sin(je) * 0.85, _t + 1.15, ce + Math.cos(je) * 0.85, Math.sin(je) * 24, 0, Math.cos(je) * 24, _e ? 16498468 : 3462041, Math.max(3, et + 1), 0.78, false, 1.45, true, _e, { grantUlti: false, aoeBlastRadius: 2.1, aoeBlastColor: 3462041, sourceSkill: "skill" });
          });
          at.current.onEventMessage(_e ? "COMBO SKILL: Hentakan Badai Rimba! Gelombang kejut luas, stun & 5 bola angin!" : "Hentakan Badai Rimba! Gelombang angin luas, stun singkat & Sprint!");
        } else {
          Be.playStaffCast();
          let bt = _e ? [-0.42, -0.21, 0, 0.21, 0.42] : [-0.24, 0, 0.24];
          bt.forEach((Me) => {
            let je = Jt + Me;
            Cn(le + Math.sin(je) * 0.85, _t + 1.24, ce + Math.cos(je) * 0.85, Math.sin(je) * 26, 0, Math.cos(je) * 26, _e ? 16498468 : 3462041, Math.max(3, et + 1), 1.05, false, 1.24, true, false, { homingTarget: "enemy", homingTimer: 0.9, isPiercing: _e, grantUlti: false, sourceSkill: "skill" });
          });
          at.current.onEventMessage(_e ? "COMBO SKILL: Pusaran Roh Angin! 5 Orb Angin pelacak & Sprint 5.5 dtk!" : "Pusaran Roh Angin! 3 Orb Angin pelacak & Sprint cepat!");
        }
      } else if (v === "paladin") {
        oi = "paladin_pray", Er = 0.48, wo = 0.48, Be.playHammerSlam(), Be.playSkyJudgement(), xi = _e ? 0.34 : 0.22, as = 0, so = 0, Bo = 0, ns = 0, y.rootTrapGroup.visible = false;
        _flashHeroSlash("#fbbf24", _e ? 1.62 : 1.38, Math.PI * 1.9, 0.3);
        let ft = _e ? 150 : 95;
        at.current.onHealPickup(ft);
        let De = (_e ? 6.6 : 5.4) * _skRad;
        ka(le, ce, De, 16096779), wt(le, _t + 1.1, ce, "#fbbf24");
        let bt = L[3];
        bt.life = 0.65, bt.mat.color.setHex(16707722), bt.mesh.position.set(le, _t + 10, ce), bt.mesh.scale.setScalar(1.3), bt.mesh.visible = true, bt.mat.opacity = 0.85, Jn.forEach((Me) => {
          !Me.active || !Me.isEnemy || Math.hypot(Me.mesh.position.x - le, Me.mesh.position.z - ce) < De && (Me.active = false, Me.mesh.visible = false);
        });
        let et = Math.round((_e ? 6 : 4) * we.skillDamageMult);
        _isDuelOnline() && _hitDuelOpponent(le, ce, De, et, "skill", _e ? 0.9 : 0.5, false);
        if (he.forEach((Me) => {
          if (Me.defeated) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= De + (Me.isBoss ? 0.6 : 0) && (!Me.isBoss && Me.pendingSkill && (Me.pendingSkill = null, Me.telegraphMesh.visible = false, Me.dirTelegraphGroup && (Me.dirTelegraphGroup.visible = false)), Uo(Me, _e ? 2.4 : 1.7), en(Me, et, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 12, false));
        }), Tt.forEach((Me) => {
          if (!Me.active) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= De && _n(Me, et, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 11, false);
        }), _e) {
          let Me = he.filter((Je) => !Je.defeated).sort((Je, ye) => Math.hypot(Je.root.position.x - le, Je.root.position.z - ce) - Math.hypot(ye.root.position.x - le, ye.root.position.z - ce)), je = Math.max(3, Math.round(3.5 * we.skillDamageMult));
          for (let Je = 0; Je < 3; Je++) {
            let ye = Jt + (Je - 1) * 0.75, Xe = St.clamp(le + Math.sin(ye) * 4.8, -tt + 1.5, tt - 1.5), Ye = St.clamp(ce + Math.cos(ye) * 4.8, -tt + 1.5, tt - 1.5);
            Me[Je] && (Xe = Me[Je].root.position.x, Ye = Me[Je].root.position.z);
            let Dt = Vt(Xe, Ye), ua = L[Je];
            ua.life = 0.74, ua.mat.color.setHex(16498468), ua.mesh.position.set(Xe, Dt + 10, Ye), ua.mesh.scale.setScalar(1.25), ua.mesh.visible = true, ua.mat.opacity = 0.9, ka(Xe, Ye, 3.2, 16498468), wt(Xe, Dt + 1.2, Ye, "#fbbf24"), _isDuelOnline() && _hitDuelOpponent(Xe, Ye, 3.4, je, "skill", 0.45, false), he.forEach((ya) => {
              if (ya.defeated) return;
              let Oa = ya.root.position.x - Xe, Va = ya.root.position.z - Ye, Ra = Math.hypot(Oa, Va);
              Ra <= 3.4 && (Uo(ya, 1.4), en(ya, je, Oa / Math.max(0.01, Ra), Va / Math.max(0.01, Ra), 8, false));
            });
          }
        }
        at.current.onEventMessage(_e ? "COMBO SKILL: Benteng Cahaya Suci! Pulih +150 HP, 3 Pilar Cahaya & Stun area!" : "Benteng Cahaya Suci! Pulih +95 HP, murnikan kutukan & hentikan musuh!");
      } else if (v === "mage") {
        oi = "mage_necro", Er = 0.48, wo = 0.48, Be.playUndeadRise(), Be.playDarkCurse(), ol = 0;
        let ft = Math.min(4, 2 + Math.floor((we.level - 1) / 4) + (_e ? 1 : 0)), De = 5 + Math.floor(we.level * 1.5);
        na.forEach((Me, je) => {
          Me.active = false, Me.hp = 0, Me.timer = 0, Me.root.visible = false, Me.hpBarGroup.visible = false, du[je] = 0;
        });
        for (let Me = 0; Me < ft; Me++) {
          let je = na[Me], Je = Me / ft * Math.PI * 2 + Jt, ye = le + Math.sin(Je) * 2.7, Xe = ce + Math.cos(Je) * 2.7, Ye = Math.hypot(ye, Xe);
          Ye > tt - 1 && (ye *= (tt - 1) / Ye, Xe *= (tt - 1) / Ye);
          let Dt = Vt(ye, Xe);
          je.active = true, je.maxHp = De, je.hp = De, je.timer = 12, je.attackCooldown = 0.45 + Me * 0.1, je.swingAnimTimer = 0, je.hitFlashTimer = 0, je.hpBarGroup.visible = true, je.hpFillMesh.scale.x = 1, je.hpFillMesh.position.x = 0, du[Me] = 0.45, je.root.position.set(ye, Dt - 1.35, Xe), je.root.rotation.y = Je, je.root.visible = true, ka(ye, Xe, 1.9, 3462041), wt(ye, Dt + 0.65, Xe, "#34d399");
        }
        let bt = (_e ? 6.2 : 4.8) * _skRad;
        ka(le, ce, bt, 14753096);
        let et = Math.max(2, Math.round((_e ? 3.2 : 2.2) * we.skillDamageMult));
        _isDuelOnline() && _hitDuelOpponent(le, ce, bt, et, "skill", 0, false);
        if (he.forEach((Me) => {
          if (Me.defeated) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= bt + (Me.isBoss ? 0.5 : 0) && (Me.chillTimer = Math.max(Me.chillTimer, 2.8), _e && Ph(Me.root.position.x, Me.root.position.y + 1.2, Me.root.position.z, le, _t + 1.2, ce, 14753096), en(Me, et, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 7.5, false));
        }), Tt.forEach((Me) => {
          if (!Me.active) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= bt && (Me.chillTimer = Math.max(Me.chillTimer, 2.8), _n(Me, et, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 7.5, false));
        }), wh.forEach((Me) => {
          Me.active && (Me.attracted = true);
        }), _e) {
          at.current.onHealPickup(100);
          for (let Me = 0; Me < 6; Me++) {
            let je = Me / 6 * Math.PI * 2 + Jt;
            Cn(le + Math.sin(je) * 0.9, _t + 1.25, ce + Math.cos(je) * 0.9, Math.sin(je) * 21, 0, Math.cos(je) * 21, 14753096, 2, 0.85, false, 1.1, true, false, { grantUlti: false, sourceSkill: "skill" });
          }
        }
        at.current.onEventMessage(_e ? `COMBO SKILL: Bangkitkan ${ft} Mayat Hidup (${De} HP) + Sedot Darah +100 HP!` : `Bangkitkan ${ft} Mayat Hidup (${De} HP, 12 dtk) dari dalam tanah!`);
      } else if (v === "dragon_tamer") {
        oi = "fire_cast", Er = 0.46, wo = 0.46, Be.playFireBurst(), xi = 0.24;
        _flashHeroSlash("#f97316", _e ? 1.58 : 1.35, Math.PI * 1.8, 0.28);
        let ft = null, De = 22;
        if (he.forEach((Xe) => {
          if (Xe.defeated) return;
          let Ye = Math.hypot(Xe.root.position.x - le, Xe.root.position.z - ce);
          Ye < De && (De = Ye, ft = Xe);
        }), !ft && _isDuelOnline()) {
          let duelT = _getNearestDuelTarget(22);
          duelT && (ft = duelT, De = Math.hypot(duelT.root.position.x - le, duelT.root.position.z - ce));
        }
        if (ft) {
          let Xe = ft;
          Jt = Math.atan2(Xe.root.position.x - le, Xe.root.position.z - ce);
        }
        let bt = Math.sin(Jt), et = Math.cos(Jt);
        wt(le + bt * 1.1, _t + 1.3, ce + et * 1.1, "#fef08a");
        let Me = _e ? 14 : 8, je = Math.round(3 * we.skillDamageMult);
        for (let Xe = 0; Xe < Me; Xe++) {
          let Ye = _e ? Xe / Me * Math.PI * 2 + Jt : Jt + (Xe - (Me - 1) / 2) * 0.19, Dt = _e ? 24 : 26;
          Cn(le + Math.sin(Ye) * 0.9, _t + 1.25, ce + Math.cos(Ye) * 0.9, Math.sin(Ye) * Dt, 0, Math.cos(Ye) * Dt, Xe % 2 === 0 ? 16347926 : 15680580, je, 0.95, false, 1.38, false, false, { grantUlti: false, sourceSkill: "skill" });
        }
        let Je = he.filter((Xe) => !Xe.defeated).sort((Xe, Ye) => Math.hypot(Xe.root.position.x - le, Xe.root.position.z - ce) - Math.hypot(Ye.root.position.x - le, Ye.root.position.z - ce)), ye = Math.round(4 * we.skillDamageMult);
        let duelOppMagma = _isDuelOnline() ? _getNearestDuelTarget(22) : null;
        for (let Xe = 0; Xe < 3; Xe++) {
          let Ye = L[Xe], Dt = le + Math.sin(Jt + (Xe - 1) * 0.45) * 5.2, ua = ce + Math.cos(Jt + (Xe - 1) * 0.45) * 5.2;
          if (Je[Xe]) { Dt = Je[Xe].root.position.x; ua = Je[Xe].root.position.z; }
          else if (Xe === 1 && duelOppMagma) { Dt = duelOppMagma.root.position.x; ua = duelOppMagma.root.position.z; }
          let ya = Vt(Dt, ua);
          Ye.life = 0.65, Ye.mat.color.setHex(16347926), Ye.mesh.position.set(Dt, ya + 10, ua), Ye.mesh.scale.setScalar(1.15), Ye.mesh.visible = true, Ye.mat.opacity = 0.88, ka(Dt, ua, 3.3 * _skRad, 16347926), wt(Dt, ya + 1.2, ua, "#f97316"), _isDuelOnline() && _hitDuelOpponent(Dt, ua, 3.6 * _skRad, ye, "skill", 0, false), he.forEach((Oa) => {
            if (Oa.defeated) return;
            let Va = Oa.root.position.x - Dt, Ra = Oa.root.position.z - ua, Rn = Math.hypot(Va, Ra);
            Rn <= 3.6 * _skRad && en(Oa, ye, Va / Math.max(0.01, Rn), Ra / Math.max(0.01, Rn), 8.5, false);
          }), Tt.forEach((Oa) => {
            if (!Oa.active) return;
            let Va = Oa.root.position.x - Dt, Ra = Oa.root.position.z - ua, Rn = Math.hypot(Va, Ra);
            Rn <= 3.6 * _skRad && _n(Oa, ye, Va / Math.max(0.01, Rn), Ra / Math.max(0.01, Rn), 8.5, false);
          });
        }
        if (_e) {
          let infRad = 7.5 * _skRad;
          ka(le, ce, infRad, 15680580);
          let Xe = Math.round(5 * we.skillDamageMult);
          _isDuelOnline() && _hitDuelOpponent(le, ce, infRad, Xe, "skill", 0.7, false);
          he.forEach((Ye) => {
            if (Ye.defeated) return;
            let Dt = Ye.root.position.x - le, ua = Ye.root.position.z - ce, ya = Math.hypot(Dt, ua);
            ya < infRad && (Uo(Ye, 2), en(Ye, Xe, Dt / Math.max(0.01, ya), ua / Math.max(0.01, ya), 11, false));
          }), Tt.forEach((Ye) => {
            if (!Ye.active) return;
            let Dt = Ye.root.position.x - le, ua = Ye.root.position.z - ce, ya = Math.hypot(Dt, ua);
            ya < infRad && _n(Ye, Xe, Dt / Math.max(0.01, ya), ua / Math.max(0.01, ya), 11, false);
          });
        }
        wt(le, _t + 1, ce, "#f97316"), at.current.onEventMessage(_e ? "COMBO SKILL! Badai Semburan Api Neraka 14 bola api + Gelombang Inferno!" : "Semburan Api Neraka! Hujan bola api & 3 pilar magma membakar musuh!");
      } else if (v === "bulwark") {
        oi = "hammer_quake", Er = 0.5, wo = 0.5, Be.playHammerSlam(), xi = _e ? 0.38 : 0.26, fortifyTimer = Math.max(fortifyTimer, _e ? 6.0 : 4.5);
        _flashHeroSlash("#f59e0b", _e ? 1.72 : 1.5, Math.PI * 2.0, 0.32);
        let healAmt = _e ? 135 : 85;
        at.current.onHealPickup(healAmt);
        let rad = (_e ? 7.2 : 5.8) * _skRad;
        ka(le, ce, rad, 0xf59e0b), ka(le, ce, rad * 0.65, 0xfef08a), wt(le, _t + 0.9, ce, "#f59e0b");
        _checkSealHit(le, ce, rad);
        Jn.forEach((Me) => {
          !Me.active || !Me.isEnemy || Math.hypot(Me.mesh.position.x - le, Me.mesh.position.z - ce) < rad && (Me.active = false, Me.mesh.visible = false);
        });
        let dmg = Math.round((_e ? 6 : 4) * we.skillDamageMult);
        _isDuelOnline() && _hitDuelOpponent(le, ce, rad, dmg, "skill", _e ? 1.1 : 0.7, false);
        he.forEach((Me) => {
          if (Me.defeated) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= rad + (Me.isBoss ? 0.6 : 0) && (Uo(Me, _e ? 2.8 : 2.2, true), en(Me, dmg, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 14.5, false));
        });
        Tt.forEach((Me) => {
          if (!Me.active) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= rad && _n(Me, dmg, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 14, false);
        });
        if (_e) {
          for (let Je = 0; Je < 3; Je++) {
            let ang = Jt + (Je - 1) * 0.72, px = St.clamp(le + Math.sin(ang) * 4.5, -tt + 1.5, tt - 1.5), pz = St.clamp(ce + Math.cos(ang) * 4.5, -tt + 1.5, tt - 1.5), py = Vt(px, pz);
            let pl = L[Je];
            pl.life = 0.72, pl.mat.color.setHex(0xf59e0b), pl.mesh.position.set(px, py + 10, pz), pl.mesh.scale.setScalar(1.25), pl.mesh.visible = true, pl.mat.opacity = 0.9, ka(px, pz, 3.2, 0xf59e0b);
          }
        }
        at.current.onEventMessage(_e ? "COMBO SKILL: Hantaman Bastion! Stun 2.8 dtk, +135 HP, 3 Pilar & Benteng -45% Dmg!" : "Hantaman Bastion! Gelombang gempa stun musuh, +85 HP & -45% Dmg (4.5 dtk)!");
      } else if (v === "acrobat") {
        oi = "sword_tempest", Er = 0.4, wo = 0.4, Be.playDash(), Be.playSwordWave(_e), Zi = Math.max(Zi, 0.85), ts = Math.max(ts, _e ? 5.2 : 4.0);
        _flashHeroSlash("#06b6d4", _e ? 1.62 : 1.4, Math.PI * 2.2, 0.3);
        let startX = le, startZ = ce, dashLen = _e ? 6.2 : 5.2;
        let nextPos = hS(St.clamp(le + Fe * dashLen, -tt + 1.5, tt - 1.5), St.clamp(ce + vt * dashLen, -tt + 1.5, tt - 1.5), 0.72, _cachedColliders, Ft);
        le = nextPos.x, ce = nextPos.z, _t = Vt(le, ce);
        _checkSealHit(le, ce, 3.5);
        Ph(startX, Vt(startX, startZ) + 1.0, startZ, le, _t + 1.0, ce, 0x06b6d4, 0.34);
        ka(startX, startZ, 3.2, 0x06b6d4, 0.28);
        ka(le, ce, (_e ? 5.2 : 4.2) * _skRad, 0x06b6d4, 0.36);
        wt(le, _t + 1.0, ce, "#06b6d4");
        let dmg = Math.round((_e ? 5 : 3.5) * we.skillDamageMult);
        let sweepRad = (_e ? 4.4 : 3.6) * _skRad;
        let midX = (startX + le) * 0.5, midZ = (startZ + ce) * 0.5;
        _isDuelOnline() && _hitDuelOpponent(le, ce, sweepRad, dmg, "skill", 0, false);
        he.forEach((Me) => {
          if (Me.defeated) return;
          let d1 = Math.hypot(Me.root.position.x - le, Me.root.position.z - ce);
          let d2 = Math.hypot(Me.root.position.x - midX, Me.root.position.z - midZ);
          if (Math.min(d1, d2) <= sweepRad) {
            en(Me, dmg, Fe, vt, 9.5, false);
          }
        });
        Tt.forEach((Me) => {
          if (!Me.active) return;
          let d1 = Math.hypot(Me.root.position.x - le, Me.root.position.z - ce);
          let d2 = Math.hypot(Me.root.position.x - midX, Me.root.position.z - midZ);
          if (Math.min(d1, d2) <= sweepRad) {
            _n(Me, dmg, Fe, vt, 9.5, false);
          }
        });
        let fan = _e ? [-0.56, -0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42, 0.56] : [-0.34, -0.17, 0, 0.17, 0.34];
        let dagDmg = Math.max(2, Math.round((_e ? 3 : 2.2) * we.skillDamageMult));
        fan.forEach((angOff) => {
          let ang = Jt + angOff;
          Cn(le + Math.sin(ang) * 0.75, _t + 1.15, ce + Math.cos(ang) * 0.75, Math.sin(ang) * 28, 0, Math.cos(ang) * 28, 0x06b6d4, dagDmg, 0.85, false, 1.35, false, false, { homingTarget: "enemy", homingTimer: 0.75, isPiercing: _e, scaleY: 0.35, scaleZ: 1.9, grantUlti: false, sourceSkill: "skill" });
        });
        at.current.onEventMessage(_e ? "COMBO SKILL: Langkah Bayangan! Terjang 6.2m kebal + 9 Belati Aether penembus!" : "Langkah Bayangan! Terjang lincah + 5 Belati Aether pelacak & Sprint cepat!");
      } else if (v === "aquos") {
        oi = "aquos_vortex", Er = 0.48, wo = 0.48, Be.playWeaponSkill("trident"), Be.playSwordWave(_e), xi = _e ? 0.3 : 0.2, as = 0, Bo = 0, ns = 0, y.rootTrapGroup.visible = false;
        _flashHeroSlash("#22d3ee", _e ? 1.7 : 1.45, Math.PI * 2.2, 0.34);
        let wardDur = _e ? 5.8 : 4.5;
        let healAmt = _e ? 125 : 80;
        fortifyTimer = Math.max(fortifyTimer, wardDur);
        at.current.onHealPickup(healAmt);
        let rad = (_e ? 6.8 : 5.5) * _skRad;
        ka(le, ce, rad, 0x06b6d4, 0.48), ka(le, ce, rad * 0.65, 0x67e8f9, 0.36), wt(le, _t + 1.1, ce, "#22d3ee");
        _checkSealHit(le, ce, rad);
        Jn.forEach((Me) => {
          !Me.active || !Me.isEnemy || Math.hypot(Me.mesh.position.x - le, Me.mesh.position.z - ce) <= rad && (Me.active = false, Me.mesh.visible = false);
        });
        let dmg = Math.max(3, Math.round((_e ? 5.2 : 3.6) * we.skillDamageMult));
        _isDuelOnline() && _hitDuelOpponent(le, ce, rad, dmg, "skill", _e ? 0.7 : 0.4, false);
        he.forEach((Me) => {
          if (Me.defeated) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= rad + (Me.isBoss ? 0.6 : 0) && (Me.chillTimer = Math.max(Me.chillTimer, _e ? 4.5 : 3.2), Uo(Me, _e ? 1.8 : 1.2), en(Me, dmg, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 13.5, false));
        });
        Tt.forEach((Me) => {
          if (!Me.active) return;
          let je = Me.root.position.x - le, Je = Me.root.position.z - ce, ye = Math.hypot(je, Je);
          ye <= rad && (Me.chillTimer = Math.max(Me.chillTimer, _e ? 4.5 : 3.2), _n(Me, dmg, je / Math.max(0.01, ye), Je / Math.max(0.01, ye), 13, false));
        });
        if (_e) {
          let near = he.filter((Je) => !Je.defeated).sort((a0, b0) => Math.hypot(a0.root.position.x - le, a0.root.position.z - ce) - Math.hypot(b0.root.position.x - le, b0.root.position.z - ce));
          let pDmg = Math.max(3, Math.round(3.4 * we.skillDamageMult));
          let duelOppAq = _isDuelOnline() ? _getNearestDuelTarget(20) : null;
          for (let k = 0; k < 3; k++) {
            let ang = Jt + (k - 1) * 0.75, px = St.clamp(le + Math.sin(ang) * 4.8, -tt + 1.5, tt - 1.5), pz = St.clamp(ce + Math.cos(ang) * 4.8, -tt + 1.5, tt - 1.5);
            if (near[k]) { px = near[k].root.position.x; pz = near[k].root.position.z; }
            else if (k === 1 && duelOppAq) { px = duelOppAq.root.position.x; pz = duelOppAq.root.position.z; }
            let py = Vt(px, pz), pl = L[k];
            pl.life = 0.76, pl.mat.color.setHex(0x06b6d4), pl.mesh.position.set(px, py + 10, pz), pl.mesh.scale.setScalar(1.25), pl.mesh.visible = true, pl.mat.opacity = 0.9, ka(px, pz, 3.2, 0x22d3ee, 0.36), wt(px, py + 1.1, pz, "#67e8f9");
            _isDuelOnline() && _hitDuelOpponent(px, pz, 3.4, pDmg, "skill", 0.35, false);
            he.forEach((ya) => {
              if (ya.defeated) return;
              let Oa = ya.root.position.x - px, Va = ya.root.position.z - pz, Ra = Math.hypot(Oa, Va);
              Ra <= 3.4 && (ya.chillTimer = Math.max(ya.chillTimer, 3.4), en(ya, pDmg, Oa / Math.max(0.01, Ra), Va / Math.max(0.01, Ra), 8.5, false));
            });
            Tt.forEach((ya) => {
              if (!ya.active) return;
              let Oa = ya.root.position.x - px, Va = ya.root.position.z - pz, Ra = Math.hypot(Oa, Va);
              Ra <= 3.4 && (ya.chillTimer = Math.max(ya.chillTimer, 3.4), _n(ya, pDmg, Oa / Math.max(0.01, Ra), Va / Math.max(0.01, Ra), 8.5, false));
            });
          }
        }
        at.current.onEventMessage(_e ? `COMBO SKILL: Pusaran Tirai Samudra! Zirah Air ${wardDur}d (-45% Dmg), +${healAmt} HP & 3 Pilar Air!` : `Pusaran Tirai Samudra! Zirah Air ${wardDur}d (-45% Dmg), +${healAmt} HP & hempasan ombak!`);
      }
    }, US = () => {
      if ($.current !== "playing" || ie.current || qt.current) return;
      if (ultiCooldown > 0) {
        Be.playEquip(), at.current.onEventMessage(`Ultimate masih cooldown (${Math.ceil(ultiCooldown)} dtk)!`);
        return;
      }
      if (ro < 100) return;
      let v = de.current, oe = Sn[v], we = W.current, _eqWep = Re.current;
      ro = 0, ultiCooldown = we.ultiCooldownSec || 18, ultiCooldownMax = ultiCooldown, oc += 3, sc = R1 + pe.current.comboWindowBonusSec, xi = 0.42, $y(65), Be.playUltimate();
      let _ultDragonPitch = 0.14;
      y.pulseRing.visible = true, y.pulseRing.scale.setScalar(1), y.pulseMaterial.color.set(oe.accentHex), y.pulseMaterial.opacity = 0.95, Js = 0.55;
      let gt = Math.sin(Jt), _e = Math.cos(Jt);
      let _emitUlti = (extra = null) => {
        _emitCoopAction({ kind: "ulti", slot: "ulti", characterId: v, weapon: _eqWep, vaelUltiMode: Pe.current, dirX: _r2(Math.sin(Jt)), dirZ: _r2(Math.cos(Jt)), duration: v === "mage" ? 9 : v === "dragon_tamer" ? (Pe.current === "dragon" ? 6.8 + (we.extraDragonSeconds || 0) : 4.8) : v === "acrobat" ? 3.6 : 0, ...(extra || {}) });
      };
      if (oi = v === "paladin" ? "hammer_quake" : "ulti_roar", Er = 0.52, wo = 0.52, v === "ranger") {
        _emitUlti();
        Be.playTigerRoar(), Zi = Math.max(Zi, 1.6), ts = Math.max(ts, 4.5);
        let pt = le + gt * 2.2, Fe = ce + _e * 2.2, vt = Math.hypot(pt, Fe);
        vt > tt - 1 && (pt *= (tt - 1) / vt, Fe *= (tt - 1) / vt);
        let ft = Vt(pt, Fe);
        mn = 14, hi = 0.35, pi = 0, jo = true;
        let De = 14 + Math.floor(we.level * 0.8);
        Le.maxHp = De, Le.hp = De, Le.hitFlashTimer = 0, Le.hpBarGroup.visible = true, Le.hpFillMesh.scale.x = 1, Le.hpFillMesh.position.x = 0, Le.root.position.set(pt, ft, Fe), Le.root.rotation.y = Jt, Le.root.scale.setScalar(1.42), Le.root.visible = true, ka(pt, Fe, 5.2, 16498468), wt(pt, ft + 0.95, Fe, "#fbbf24");
        let bt = Math.max(3, Math.round(4.2 * we.ultiDamageMult));
        if (_eqWep === "bow") {
          Be.playBowShoot(true);
          for (let et = 0; et < 12; et++) {
            let Me = et / 12 * Math.PI * 2 + Jt, je = 36;
            kh(le + Math.sin(Me) * 0.9, _t + 1.25, ce + Math.cos(Me) * 0.9, Math.sin(Me) * je, 1.4, Math.cos(Me) * je, bt, 1.45, { isPiercing: true, grantUlti: false, gravity: 2.6, tipHex: 16498468, fletchHex: 1096065, scale: 1.2 });
          }
          at.current.onEventMessage("ULTI: Panggil Harimau Agung! Harimau Rimba (14 dtk) + Badai 12 Panah Penembus!");
        } else if (_eqWep === "sword") {
          Be.playSwordWave(true);
          y.slashArcMaterial.color.set("#34d399"), y.slashArcMesh.scale.setScalar(1.8), y.slashArcMesh.rotation.set(-Math.PI / 2, 0, -Math.PI), $s = -Math.PI, nc = Math.PI * 2.6, Rs = 0.38, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.95, Sr = 0.38;
          for (let et = 0; et < 10; et++) {
            let Me = et / 10 * Math.PI * 2 + Jt;
            Cn(le + Math.sin(Me) * 0.9, _t + 1.18, ce + Math.cos(Me) * 0.9, Math.sin(Me) * 28, 0, Math.cos(Me) * 28, et % 2 === 0 ? 16498468 : 3462041, bt + 1, 0.78, false, 2.3, true, false, { isPiercing: true, grantUlti: false, scaleY: 0.3, scaleZ: 2.1, sourceSkill: "ulti" });
          }
          at.current.onEventMessage("ULTI: Harimau Agung & Cincin Taring Angin! Harimau Rimba (14 dtk) + 10 Sabit Badai!");
        } else if (_eqWep === "trident") {
          Be.playSwordWave(true);
          for (let et = 0; et < 8; et++) {
            let Me = et / 8 * Math.PI * 2 + Jt;
            _spawnTridentProj(le + Math.sin(Me) * 0.95, _t + 1.24, ce + Math.cos(Me) * 0.95, Math.sin(Me) * 32, 0, Math.cos(Me) * 32, bt + 1, 0.9, { isPiercing: true, grantUlti: false, scale: 1.22, knockback: 11, chillSec: 3.2, burstOnHit: true, sourceSkill: "ulti" });
          }
          at.current.onEventMessage("ULTI: Harimau Agung & Badai Trisula Rimba! Harimau Rimba (14 dtk) + 8 Trisula Badai!");
        } else {
          Be.playSkillVolley();
          for (let et = 0; et < 10; et++) {
            let Me = et / 10 * Math.PI * 2 + Jt;
            Cn(le + Math.sin(Me) * 0.9, _t + 1.24, ce + Math.cos(Me) * 0.9, Math.sin(Me) * 27, 0, Math.cos(Me) * 27, et % 2 === 0 ? 16498468 : 3462041, bt + 1, 1.05, false, 1.32, true, false, { homingTarget: "enemy", homingTimer: 0.95, isPiercing: true, grantUlti: false, sourceSkill: "ulti" });
          }
          at.current.onEventMessage("ULTI: Harimau Agung & Badai Zamrud! Harimau Rimba (14 dtk) + 10 Gelombang Angin!");
        }
      } else if (v === "paladin") {
        _emitUlti();
        Be.playGolemSummon(), Be.playHammerSlam(), Be.playSkyJudgement(), xi = 0.55, rl = 0.4, at.current.onHealPickup(140);
        y.slashArcMaterial.color.set("#fbbf24"), y.slashArcMesh.scale.setScalar(1.75), y.slashArcMesh.rotation.set(-Math.PI / 2, 0, -Math.PI), $s = -Math.PI, nc = Math.PI * 2.2, Rs = 0.36, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.95, Sr = 0.36;
        let pt = le + gt * 2.5, Fe = ce + _e * 2.5, vt = Math.hypot(pt, Fe);
        vt > tt - 1 && (pt *= (tt - 1) / vt, Fe *= (tt - 1) / vt);
        let ft = Vt(pt, Fe);
        Fa = 14, Ua = 1.1, pn = 0.36, jn = true;
        let De = 16 + Math.floor(we.level * 0.9);
        xe.maxHp = De, xe.hp = De, xe.hitFlashTimer = 0, xe.hpBarGroup.visible = true, xe.hpFillMesh.scale.x = 1, xe.hpFillMesh.position.x = 0, xe.root.position.set(pt, ft, Fe), xe.root.rotation.y = Jt, xe.root.scale.setScalar(1.3), xe.root.visible = true;
        let bt = le + gt * 1.9, et = ce + _e * 1.9, Me = Math.hypot(bt, et);
        Me > tt - 1 && (bt *= (tt - 1) / Me, et *= (tt - 1) / Me);
        let je = Vt(bt, et);
        ma.position.set(bt, je + 0.05, et), ma.rotation.y = Jt, ma.visible = true, Eo = 4.5, Ia.forEach((ye) => {
          ye.mat.opacity = ye.baseOpacity;
        }), ka(bt, et, 7.2, 16096779), wt(bt, je + 0.9, et, "#fbbf24"), Jn.forEach((ye) => {
          !ye.active || !ye.isEnemy || Math.hypot(ye.mesh.position.x - bt, ye.mesh.position.z - et) < 7.2 && (ye.active = false, ye.mesh.visible = false);
        });
        let Je = Math.max(4, Math.round(6 * we.ultiDamageMult));
        _isDuelOnline() && _hitDuelOpponent(bt, et, 7.2, Je, "ulti", 1.1, false);
        he.forEach((ye) => {
          if (ye.defeated) return;
          let Xe = ye.root.position.x - bt, Ye = ye.root.position.z - et, Dt = Math.hypot(Xe, Ye);
          if (Dt <= 7.2 + (ye.isBoss ? 0.6 : 0)) {
            Uo(ye, 2.8);
            let ua = Math.max(0.01, Dt);
            en(ye, Je, Xe / ua, Ye / ua, 14, false);
          }
        }), Tt.forEach((ye) => {
          if (!ye.active) return;
          let Xe = ye.root.position.x - bt, Ye = ye.root.position.z - et, Dt = Math.hypot(Xe, Ye);
          if (Dt <= 7.2) {
            let ua = Math.max(0.01, Dt);
            _n(ye, Je, Xe / ua, Ye / ua, 13, false);
          }
        }), at.current.onEventMessage("ULTI: Golem Titan & Hentakan Suci! Golem Batu (14 dtk), retakan tanah & pulih +140 HP!");
      } else if (v === "mage") {
        ol = 0, ii = 9 + Math.min(2, (we.level - 1) * 0.25), Vn = 6.6, ni = false, y.witchWingsGroup.visible = true, Be.playBatScreech(), Be.playDarkCurse(), ea = true, Et = St.clamp(le + gt * 5.2, -tt + 1.5, tt - 1.5), Ot = St.clamp(ce + _e * 5.2, -tt + 1.5, tt - 1.5), Pt = 3.6, Zt = 0.65, j.position.set(Et, Vt(Et, Ot) + 1.4, Ot), j.visible = true;
        _emitUlti({ targetX: _r2(Et), targetZ: _r2(Ot), duration: _r2(ii) });
        let pt = Math.min(8, 4 + Math.floor((we.level - 1) / 2)), Fe = Math.max(2, Math.round((2.6 + we.level * 0.45) * we.ultiDamageMult)), vt = 0;
        for (let bt = 0; bt < Lt.length && vt < pt; bt++) {
          let et = Lt[bt];
          if (et.active) continue;
          let Me = vt / pt * Math.PI * 2 + Jt;
          et.active = true, et.life = 4.8, et.maxLife = 4.8, et.damage = Fe, et.orbitPhase = vt * 1.1, et.vx = Math.sin(Me) * 12, et.vy = 2.8, et.vz = Math.cos(Me) * 12, et.root.position.set(le + Math.sin(Me) * 1, _t + 1.8, ce + Math.cos(Me) * 1), et.root.rotation.y = Me, et.root.visible = true, vt += 1;
        }
        let ft = he.filter((bt) => !bt.defeated).sort((bt, et) => Math.hypot(bt.root.position.x - le, bt.root.position.z - ce) - Math.hypot(et.root.position.x - le, et.root.position.z - ce)), De = Math.max(3, Math.round(3.5 * we.ultiDamageMult));
        let duelOppUlt = _getNearestDuelTarget(26);
        for (let bt = 0; bt < 3; bt++) {
          let et = L[bt], Me = le + Math.cos(bt / 3 * Math.PI * 2) * 5.8, je = ce + Math.sin(bt / 3 * Math.PI * 2) * 5.8;
          if (ft[bt]) { Me = ft[bt].root.position.x; je = ft[bt].root.position.z; }
          else if (bt === 0 && duelOppUlt) { Me = duelOppUlt.root.position.x; je = duelOppUlt.root.position.z; }
          let Je = Vt(Me, je);
          et.life = 0.85, et.mat.color.setHex(14753096), et.mesh.position.set(Me, Je + 10, je), et.mesh.scale.setScalar(1.4), et.mesh.visible = true, et.mat.opacity = 0.9, wt(Me, Je + 1.4, je, "#e11d48"), _isDuelOnline() && _hitDuelOpponent(Me, je, 4.5, De, "ulti", 0.75, false), he.forEach((ye) => {
            if (!ye.defeated && Math.hypot(ye.root.position.x - Me, ye.root.position.z - je) <= 4.5) {
              ye.chillTimer = Math.max(ye.chillTimer, 3), Uo(ye, 2);
              let Ye = Math.max(0.01, Math.hypot(ye.root.position.x - le, ye.root.position.z - ce));
              en(ye, De, (ye.root.position.x - le) / Ye, (ye.root.position.z - ce) / Ye, 9.5, false);
            }
          }), Tt.forEach((ye) => {
            if (ye.active && Math.hypot(ye.root.position.x - Me, ye.root.position.z - je) <= 4.5) {
              let Ye = Math.max(0.01, Math.hypot(ye.root.position.x - le, ye.root.position.z - ce));
              _n(ye, De, (ye.root.position.x - le) / Ye, (ye.root.position.z - ce) / Ye, 9.5, false);
            }
          });
        }
        wh.forEach((bt) => {
          bt.active && (bt.attracted = true);
        }), at.current.onEventMessage(`ULTI: Penyihir Iblis Bersayap! Terbang gelap, ${pt} Kelelawar (${Fe} Dmg) & Pusaran Abyss!`);
      } else if (v === "dragon_tamer") {
        let pt = null, Fe = 24;
        if (he.forEach((De) => {
          if (De.defeated) return;
          let bt = Math.hypot(De.root.position.x - le, De.root.position.z - ce);
          bt < Fe && (Fe = bt, pt = De);
        }), !pt && _isDuelOnline()) {
          let opp = _getNearestDuelTarget(26);
          if (opp) {
            pt = opp;
            Fe = Math.hypot(opp.root.position.x - le, opp.root.position.z - ce);
          }
        }
        if (pt) {
          let De = pt;
          Jt = Math.atan2(De.root.position.x - le, De.root.position.z - ce);
        }
        let vt = Math.sin(Jt), ft = Math.cos(Jt);
        if (Pe.current === "dragon") {
          Tn = 6.8 + we.extraDragonSeconds, d0 = true, sl = 0.72, dragonBreathMaxDur = 0.72, Ah = 0, Vn = 7.2, ni = false, Zi = Math.max(Zi, 1.4), xi = 0.44, Be.playDragonRoar(), Be.playDragonBreath();
          let De = le + vt * 2.05, bt = _t + 1.35, et = ce + ft * 2.05;
          ka(le, ce, 6.5, 16347926), wt(De, bt, et, "#f97316");
          let Me = -0.14;
          if (pt) {
            let Xe = pt, Ye = Xe.root.position.x - le, Dt = Xe.root.position.y + 1.25 - bt, ua = Xe.root.position.z - ce, ya = Math.max(0.01, Math.hypot(Ye, Dt, ua));
            Me = St.clamp(Dt / ya, -0.75, 0.62);
          }
          dragonAimPitch = St.clamp(-Math.asin(St.clamp(Me, -0.75, 0.62)), -0.72, 0.68);
          _ultDragonPitch = dragonAimPitch;
          _emitUlti({ dragonPitch: _r2(_ultDragonPitch) });
          let je = Math.max(0.12, Math.sqrt(Math.max(0.02, 1 - Me * Me))), Je = Math.max(3, Math.round(3.3 * we.ultiDamageMult)), ye = 27.5;
          [-0.28, -0.14, 0, 0.14, 0.28].forEach((Xe, Ye) => {
            let Dt = Jt + Xe;
            Cn(De, bt, et, Math.sin(Dt) * je * ye, Me * ye, Math.cos(Dt) * je * ye, Ye % 2 === 0 ? 16347926 : 16707722, Je, 1.18, false, 1.55, false, false, { grantUlti: false, sourceSkill: "ulti", aoeBlastRadius: 2.15, aoeBlastColor: 16347926 });
          }), at.current.onEventMessage("ULTI: Naga Sembur Api! Terbang menunggangi Naga & arahkan semburan api (F)!");
        } else {
          Zi = Math.max(Zi, 1), xi = 0.45, Be.playFireTornado();
          let De = le + vt * 6, bt = ce + ft * 6;
          if (pt && Fe <= 14) {
            let Me = pt;
            De = Me.root.position.x, bt = Me.root.position.z;
          }
          let et = Math.hypot(De, bt);
          et > tt - 2.5 && (De *= (tt - 2.5) / et, bt *= (tt - 2.5) / et), Gn = De, Fn = bt, al = 4.8, t0 = 0.12, vh = Math.round(3 * we.ultiDamageMult), Qo.position.set(Gn, Vt(Gn, Fn), Fn), Qo.scale.setScalar(1), yh.forEach((Me) => {
            Me.mat.opacity = Me.baseOpacity;
          }), Qo.visible = true, _emitUlti({ targetX: _r2(Gn), targetZ: _r2(Fn), duration: 4.8 }), ka(Gn, Fn, 6.4, 16347926), wt(Gn, Vt(Gn, Fn) + 1.5, Fn, "#f97316"), at.current.onEventMessage("ULTI: Tornado Api! Pusaran api raksasa menyedot & membakar semua musuh!");
        }
      } else if (v === "bulwark") {
        _emitUlti();
        let _shUlt = _activateShield(6.0, 260);
        Be.playHammerSlam(), Be.playSkyJudgement(), xi = 0.56, fortifyTimer = Math.max(fortifyTimer, 6), at.current.onHealPickup(180);
        _emitCoopAction({ kind: "shield", dirX: _r2(gt), dirZ: _r2(_e), shieldHp: _shUlt.shieldHp, shieldMaxHp: _shUlt.shieldMaxHp, shieldDuration: 6.0, radiusMult: 1.25 });
        let cx = St.clamp(le + gt * 1.4, -tt + 1.5, tt - 1.5), cz = St.clamp(ce + _e * 1.4, -tt + 1.5, tt - 1.5), cy = Vt(cx, cz);
        ma.position.set(cx, cy + 0.05, cz), ma.rotation.y = Jt, ma.visible = true, Eo = 4.8, Ia.forEach((ye) => { ye.mat.opacity = ye.baseOpacity; });
        ka(cx, cz, 8.2, 0xf59e0b, 0.52), ka(cx, cz, 6.0, 0xfef08a, 0.42), ka(cx, cz, 3.8, 0xf97316, 0.34), wt(cx, cy + 1.0, cz, "#fbbf24");
        _checkSealHit(cx, cz, 8.2);
        Jn.forEach((ye) => {
          !ye.active || !ye.isEnemy || Math.hypot(ye.mesh.position.x - cx, ye.mesh.position.z - cz) < 8.2 && (ye.active = false, ye.mesh.visible = false);
        });
        let uDmg = Math.max(5, Math.round(7.2 * we.ultiDamageMult));
        _isDuelOnline() && _hitDuelOpponent(cx, cz, 8.2, uDmg, "ulti", 1.2, false);
        he.forEach((ye) => {
          if (ye.defeated) return;
          let dx = ye.root.position.x - cx, dz = ye.root.position.z - cz, dd = Math.hypot(dx, dz);
          if (dd <= 8.2 + (ye.isBoss ? 0.7 : 0)) {
            Uo(ye, 3.0, true);
            en(ye, uDmg, dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 16, false);
          }
        });
        Tt.forEach((ye) => {
          if (!ye.active) return;
          let dx = ye.root.position.x - cx, dz = ye.root.position.z - cz, dd = Math.hypot(dx, dz);
          dd <= 8.2 && _n(ye, uDmg, dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 15, false);
        });
        for (let k = 0; k < 4; k++) {
          let ang = k / 4 * Math.PI * 2 + Jt, px = St.clamp(cx + Math.sin(ang) * 4.4, -tt + 1.5, tt - 1.5), pz = St.clamp(cz + Math.cos(ang) * 4.4, -tt + 1.5, tt - 1.5), py = Vt(px, pz);
          let pl = L[k];
          pl.life = 0.82, pl.mat.color.setHex(0xf59e0b), pl.mesh.position.set(px, py + 10, pz), pl.mesh.scale.setScalar(1.32), pl.mesh.visible = true, pl.mat.opacity = 0.92;
        }
        at.current.onEventMessage(`ULTI: Amukan Titan! Stun 3d · Perisai 6d (${_shUlt.shieldHp} HP) & +180 HP!`);
      } else if (v === "acrobat") {
        _emitUlti();
        Be.playSwordWave(true), bladeTempestTimer = 3.6, bladeTempestTick = 0, ts = Math.max(ts, 4.2), Zi = Math.max(Zi, 1.4), ka(le, ce, 5.4, 0x06b6d4, 0.42), wt(le, _t + 1.1, ce, "#06b6d4");
        at.current.onEventMessage("ULTI: Badai Seribu Bilah! Putaran bilah sian melesatkan sabit penembus ke segala arah (3.6 dtk)!");
      } else if (v === "aquos") {
        _emitUlti();
        Be.playWeaponSkill("trident"), Be.playSkyJudgement(), xi = 0.48, Zi = Math.max(Zi, 1.35), ts = Math.max(ts, 4.0);
        y.slashArcMaterial.color.set("#67e8f9"), y.slashArcMesh.scale.setScalar(1.8), y.slashArcMesh.rotation.set(-Math.PI / 2, 0, -Math.PI), $s = -Math.PI, nc = Math.PI * 2.4, Rs = 0.36, y.slashArcMesh.visible = true, y.slashArcMaterial.opacity = 0.95, Sr = 0.36;
        let isTridentBonus = _eqWep === "trident";
        let waveDmg = Math.max(6, Math.round(6.8 * we.ultiDamageMult));
        let triDmg = Math.max(4, Math.round(4.4 * we.ultiDamageMult * (isTridentBonus ? 1.15 : 1)));
        let pillarDmg = Math.max(4, Math.round(triDmg * 0.85));
        ka(le, ce, 6.2, 0x06b6d4, 0.48), ka(le, ce, 3.8, 0x67e8f9, 0.36), wt(le, _t + 1.2, ce, "#67e8f9");
        _spawnAquosWave(St.clamp(le + gt * 1.4, -tt + 2, tt - 2), St.clamp(ce + _e * 1.4, -tt + 2, tt - 2), gt, _e, waveDmg, false);
        let fan = It ? [-0.34, 0, 0.34] : [-0.44, -0.22, 0, 0.22, 0.44];
        fan.forEach((off) => {
          let ang = Jt + off;
          _spawnTridentProj(le + Math.sin(ang) * 1.0, _t + 1.35, ce + Math.cos(ang) * 1.0, Math.sin(ang) * 32, 0, Math.cos(ang) * 32, triDmg, 0.92, { isPiercing: true, grantUlti: false, scale: isTridentBonus ? 1.48 : 1.38, knockback: 13.5, chillSec: 3.8, burstOnHit: true, sourceSkill: "ulti" });
        });
        for (let k = 0; k < 3; k++) {
          let distK = 4.6 + k * 4.4, px = St.clamp(le + gt * distK, -tt + 1.5, tt - 1.5), pz = St.clamp(ce + _e * distK, -tt + 1.5, tt - 1.5), py = Vt(px, pz);
          let pl = L[k];
          pl.life = 0.85, pl.mat.color.setHex(0x22d3ee), pl.mesh.position.set(px, py + 10, pz), pl.mesh.scale.setScalar(1.38), pl.mesh.visible = true, pl.mat.opacity = 0.92, ka(px, pz, 3.8, 0x06b6d4, 0.42);
          _isDuelOnline() && _hitDuelOpponent(px, pz, 4.0, pillarDmg, "ulti", 0.65, false);
          he.forEach((ya) => {
            if (ya.defeated) return;
            let dx = ya.root.position.x - px, dz = ya.root.position.z - pz, dd = Math.hypot(dx, dz);
            dd <= 4.0 + (ya.isBoss ? 0.5 : 0) && (ya.chillTimer = Math.max(ya.chillTimer, 3.6), en(ya, pillarDmg, dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 10.5, false));
          });
          Tt.forEach((ya) => {
            if (!ya.active) return;
            let dx = ya.root.position.x - px, dz = ya.root.position.z - pz, dd = Math.hypot(dx, dz);
            dd <= 4.0 && (ya.chillTimer = Math.max(ya.chillTimer, 3.6), _n(ya, pillarDmg, dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 10.5, false));
          });
        }
        at.current.onEventMessage(isTridentBonus ? "ULTI: Amukan Arus & Trisula Agung (+15% Resonansi Trisula)! Gelombang Pasang + 3 Pilar Samudra!" : "ULTI: Amukan Arus & Trisula Agung! Gelombang Pasang 3D, Trisula Agung & 3 Pilar Samudra!");
      }
    }, N3 = (overrideLevelId = null) => {
      if (typeof overrideLevelId === "number" && overrideLevelId >= 1 && overrideLevelId <= MAX_LEVEL_ID) {
        fe.current = overrideLevelId;
      }
      le = 0, ce = 5.5, _t = Vt(le, ce), Vn = 0, Jt = Math.PI, ni = true, $o = -1.2, es = 5.2, Mr = _t + 1.5, ec = 1.4, So = 0, l0 = 0, resetAllPetAndCompanionStates(true, true), js = 0, ol = 0, Js = 0, fu = 0, hu = 0, pu = 0, ts = 0, oo = 0, shieldHp = 0, shieldMaxHp = 0, shieldMaxDuration = 0, shieldFlashTimer = 0, fortifyTimer = 0, bladeTempestTimer = 0, bladeTempestTick = 0, ultiCooldown = 0, ultiCooldownMax = 18, as = 0, Ch = 0, so = 0, Bo = 0, Rh = 0, ns = 0, Qs = 0, c0 = 8, is = false, mu = false, Td = false, tc = false, gu = 0, xu = 0, u0 = 0, Ki = null, Ql.length = 0, Jl = 0, Tn = 0, ii = 0, d0 = false, sl = 0, Ah = 0, ve.root.visible = false, ve.breathConeMesh.visible = false, ve.jawEmberMesh && (ve.jawEmberMesh.visible = false), y.witchWingsGroup.visible = false, Fa = 0, Ua = 0, pn = 0, jn = false, xe.hp = xe.maxHp, xe.hitFlashTimer = 0, xe.root.visible = false, mn = 0, hi = 0, pi = 0, jo = false, Le.hp = Le.maxHp, Le.hitFlashTimer = 0, Le.root.visible = false, Lt.forEach((v) => {
        v.active = false, v.life = 0, v.root.visible = false;
      }), na.forEach((v) => {
        v.active = false, v.hp = 0, v.timer = 0, v.root.visible = false, v.hpBarGroup.visible = false;
      }), Tt.forEach((v) => {
        v.active = false, v.hp = 0, v.life = 0, v.root.visible = false, v.hpBarGroup.visible = false;
      }), y.shieldDomeMesh.visible = false, y.shieldDomeMesh.scale.setScalar(1), y.rootTrapGroup.visible = false, Pt = 0, ea = false, j.visible = false, Eo = 0, ma.visible = false, d1 = false, uu = 0, f1.clear(), h1.clear(), io.visible = false, al = 0, Qo.visible = false, ic = 0, Object.keys(y.weaponMeshes).forEach((v) => {
        y.weaponMeshes[v].visible = v === Re.current;
      }), syncWeaponAugmentPlacement(y, Re.current), oc = 0, sc = 0, ro = 0, un = As, L.forEach((v) => {
        v.life = 0, v.mesh.visible = false;
      }), S1.forEach((v) => {
        v.active = false, v.ringMesh.visible = false, v.borderMesh.visible = false, v.beamMesh.visible = false, v.fallMesh.visible = false, v.poolMesh.visible = false, v.rootClusterGroup.visible = false;
      }), bossWaves.forEach((v) => {
        v.active = false, v.life = 0, v.root.visible = false;
      }), tridentPool.forEach((v) => {
        v.active = false, v.life = 0, v.group.visible = false;
      }), aquosWaves.forEach((v) => {
        v.active = false, v.life = 0, v.group.visible = false;
      }), ne.windWaystones.forEach((v) => {
        v.cooldown = 0;
      }), ac = 0, Lh = 0, _d = 0, rl = 0, oi = "none", wo = 0, a0 = false, br.visible = false, Sd = 0, Sh = 0, du.fill(0), Sr = 0, y.bodyGroup.rotation.set(0, 0, 0), y.weaponMount.rotation.set(0, 0, 0), y.bowStringMesh.position.z = -0.27, y.bowNockedArrow.visible = true, Zi = 0, xi = 0, C1 = 0, Ih = false, Zl.forEach((v) => {
        v.life = 0, v.mesh.visible = false;
      }), jl.forEach((v) => {
        v.life = 0, v.mesh.visible = false;
      }), ue.vortexMaterial.color.setHex(4674921), ue.vortexMaterial.opacity = 0.25, ue.beaconMesh.visible = false, Jn.forEach((v) => {
        v.active = false, v.mesh.visible = false;
      }), mi.forEach((v) => {
        v.active = false, v.stuckTimer = 0, v.group.visible = false;
      }), wh.forEach((v) => {
        v.active = false, v.mesh.visible = false;
      }), (() => {
        for (let si = 0; si < s0; si++) Th[si].life = 0;
        nl.visible = false;
        clearCoopRemoteSummonPool(_remoteSummonPool);
        clearCoopReviveCirclePool(_reviveCirclePool);
        reachedCheckpoints.clear();
        sealsLit = 0;
        dragonEggSpawned = false;
        dragonEggCollected = false;
        At.forEach((rp) => {
          rp.lastActionSeq = -1;
          rp.hitFlashTimer = 0;
          rp.remoteActionTimer = 0;
          rp.slashTimer = 0;
          rp.pulseTimer = 0;
          rp.remoteShieldTimer = 0;
          rp.remoteShieldHp = 0;
          rp.remoteShieldFlash = 0;
          rp.remoteShieldOverride = null;
          rp.remoteShieldOverrideTimer = 0;
          rp.remoteBladeTempestTimer = 0;
          rp.remoteWitchFlightTimer = 0;
          rp.remoteDragonFlightTimer = 0;
          rp.remoteBowRainTimer = 0;
          rp.remoteHammerQuakeTimer = 0;
          rp.petCastTimer = 0;
          if (rp.hero) {
            rp.hero.bodyGroup.visible = true;
            rp.hero.slashArcMesh && (rp.hero.slashArcMesh.visible = false);
            rp.hero.pulseRing && (rp.hero.pulseRing.visible = false);
            rp.hero.shieldDomeMesh && (rp.hero.shieldDomeMesh.visible = false);
            rp.hero.witchWingsGroup && (rp.hero.witchWingsGroup.visible = false);
            rp.hero.bodyGroup.rotation.y = 0;
          }
        });
        he.forEach((m0) => {
          m0._aggroPlayerId = null;
          m0._aggroTimer = 0;
          m0._preferredPlayerId = null;
          m0._targetSwitchTimer = 0;
          m0._threatMap = null;
          m0._guestTelegraphTimer = 0;
          m0._guestTelegraphDur = 0.45;
          m0._guestTelegraphRad = 2.5;
          m0._guestSwoopTimer = 0;
          m0._guestChargeTimer = 0;
          m0.telegraphMesh && (m0.telegraphMesh.visible = false);
          m0.coreEyeGroup && m0.coreEyeGroup.scale.setScalar(1);
        });
      })(), Yt(fe.current), (() => {
        let isDuel = _isDuelOnline();
        if (isDuel) {
          let amHost = isCoopHostRef.current;
          le = amHost ? -13 : 13;
          ce = 0;
          Jt = amHost ? Math.PI / 2 : -Math.PI / 2;
          _t = Vt(le, ce);
          Ls = amHost ? -Math.PI / 2 : Math.PI / 2;
        } else if (rt.current === "online" && Wt.current) {
          let meP = (Wt.current.players || []).find((p0) => p0.id === Qt.current);
          if (meP) {
            le = meP.x || 0;
            ce = meP.z || 5.5;
            Jt = meP.yaw ?? Math.PI;
          }
          _t = Vt(le, ce);
          Ls = 0;
        } else {
          _t = Vt(le, ce);
          Ls = 0;
        }
        $o = le - 1.2;
        es = ce - 0.3;
        Mr = _t + 1.5;
      })(), yu = 0.46, rc = 12.6, _camSpringArm.currentDist = 12.6, ou.set(le, _t + 1.35, ce);
    };
    const _camSpringArm = { currentDist: 12.6 };
    const _activateRuneSwitch = () => {
      if (runeSwitch.activated) return false;
      runeSwitch.setActivated(true);
      un = Math.min(As, un + 60);
      ts = Math.max(ts, 6);
      ro = Math.min(100, ro + 8 * (ultiCooldown > 0 ? 0.2 : 1));
      const _morphRes = _syncDynamicRunMap(false);
      Be.playQuestComplete();
      wt(runeSwitch.x, runeSwitch.root.position.y + 1.5, runeSwitch.z, "#34d399");
      il("SEGEL AKTIF! +60 MP", runeSwitch.x, runeSwitch.root.position.y + 2.4, runeSwitch.z, "#34d399", true);
      if (_morphRes && _morphRes.newlyTriggeredEvents && _morphRes.newlyTriggeredEvents.length > 0) {
        at.current.onEventMessage("Sakelar Segel Kuno aktif! Jembatan Aether naik & Dinding Segel bergeser terbuka (+60 MP).");
      } else {
        at.current.onEventMessage("Sakelar Segel Kuno aktif! Resonansi Relik (+60 Mana & Kecepatan +32%).");
      }
      return true;
    };
    const _onInteract = () => {
      if ($.current !== "playing" || ie.current || qt.current) return;
      const interactReach = 4.5 + (W.current?.interactRangeBonus || 0);
      if (fe.current === 10 && dragonEggSpawned && !dragonEggCollected && Math.hypot(le, ce) <= interactReach + 0.6) {
        _collectDragonEgg();
        return;
      }
      const activeSealTarget = cn[fe.current]?.sealTarget || 0;
      if (activeSealTarget > 0) {
        for (let sIdx = 0; sIdx < arenaSeals.length && sIdx < activeSealTarget; sIdx++) {
          const seal = arenaSeals[sIdx];
          if (!seal.lit && Math.hypot(le - seal.x, ce - seal.z) <= interactReach + 0.6) {
            _lightArenaSeal(seal);
            return;
          }
        }
      }
      let mInt = missionCtrl.onPlayerInteract(le, ce, interactReach, {
        isGuest: _isCoopGuest(),
        onGuestAction: (act) => at.current.onCoopMissionAction?.(act)
      });
      if (mInt && mInt.hit) {
        _handleMissionActionOutcome(mInt);
        return;
      }
      if (!runeSwitch.activated && Math.hypot(le - runeSwitch.x, ce - runeSwitch.z) <= interactReach) {
        _activateRuneSwitch();
      }
    };
    se.current = { restart: N3, resetCompanionState: () => { resetAllPetAndCompanionStates(true, true); clearCoopRemoteSummonPool(_remoteSummonPool); clearCoopReviveCirclePool(_reviveCirclePool); }, playReviveBurst: (rx, ry, rz, isLocal = false) => {
      let bx = typeof rx === "number" ? rx : le, bz = typeof rz === "number" ? rz : ce, by = typeof ry === "number" ? ry : Vt(bx, bz);
      if (isLocal) {
        Zi = Math.max(Zi, 2.4);
        as = 0, so = 0, Bo = 0, ns = 0, Qs = 0;
        y.pulseRing.visible = true, y.pulseRing.scale.setScalar(1), y.pulseMaterial.color.set("#34d399"), y.pulseMaterial.opacity = 0.95, Js = 0.55;
      }
      ka(bx, bz, 4.6, 0x34d399, 0.52);
      ka(bx, bz, 2.8, 0x6ee7b7, 0.42);
      wt(bx, by + 1.25, bz, "#34d399", 14);
      il("PULIH!", bx, by + 2.4, bz, "#34d399", true);
      if (isLocal || Math.hypot(bx - le, bz - ce) < 34) Be.playHealPickup();
    }, resetCamera: () => _playerInputRig.resetCamera(Jt), triggerInteract: _onInteract, triggerJump: P1, triggerDash: k1, triggerWeaponSkill: D1, triggerSkill: N1, triggerShield: H1, triggerUlti: US, triggerAttack: Hh, triggerLevelUpCelebration: () => {
      Be.playLevelUp(), y.pulseRing.visible = true, y.pulseRing.scale.setScalar(1), y.pulseMaterial.color.set("#fbbf24"), y.pulseMaterial.opacity = 0.95, Js = 0.55, wt(le, _t + 1.5, ce, "#fbbf24");
    }, triggerUpgradeSound: () => {
      Be.playUpgrade();
    }, setMoveInput: (v, oe) => {
      A1 = v, L1 = oe;
    }, applyHostEnemyHit: (hit) => {
      if (!hit || typeof hit.enemyIdx !== "number") return;
      let target = he[hit.enemyIdx];
      if (!target || target.defeated) return;
      if (hit.stunSec > 0) Uo(target, hit.stunSec, true);
      en(target, hit.damage || 1, hit.dirX || 0, hit.dirZ || 0, hit.knockback || 5, false, true, hit.attackerId || hit.playerId || null);
    }, applyHostSealLit: (sealId) => {
      let s0 = arenaSeals[sealId];
      if (s0 && !s0.lit) _lightArenaSeal(s0, true);
    }, applyHostDragonEggCollected: () => {
      if (dragonEggSpawned && !dragonEggCollected) _collectDragonEgg(true);
    }, applyHostCheckpointReached: (cpId) => {
      _activateCheckpointById(cpId, true);
    }, applyHostMissionAction: (msg) => {
      let res = missionCtrl.handleGuestAction(msg);
      _handleMissionActionOutcome(res);
    }, applyRemoteMissionState: (snap) => {
      missionCtrl.applyRemoteState(snap, he);
    }, playRemoteAction: (pid, intent) => {
      let rp = At.get(pid);
      if (!rp || !intent) return;
      if (typeof intent.seq === "number" && intent.seq > 0) {
        if (rp.lastActionSeq === intent.seq) return;
        rp.lastActionSeq = intent.seq;
      }
      let kind = intent.kind || "attack";
      let charId = intent.characterId || rp.characterId || "ranger";
      let weapId = intent.weapon || rp.weaponId || "sword";
      let isCombo = Boolean(intent.isCombo);
      let comboStep = Number(intent.comboStep) || 0;
      let radMult = Math.max(0.75, Math.min(1.6, Number(intent.radiusMult) || 1));
      let nearDist = Math.hypot((typeof intent.x === "number" ? intent.x : rp.root.position.x) - rp.root.position.x, (typeof intent.z === "number" ? intent.z : rp.root.position.z) - rp.root.position.z);
      let rx = typeof intent.x === "number" && nearDist <= 6.5 ? intent.x : rp.root.position.x;
      let rz = typeof intent.z === "number" && nearDist <= 6.5 ? intent.z : rp.root.position.z;
      let ry = typeof intent.y === "number" && nearDist <= 6.5 ? intent.y : rp.root.position.y;
      let yaw = typeof intent.yaw === "number" ? intent.yaw : (rp.root.rotation.y || 0);
      let dx = typeof intent.dirX === "number" ? intent.dirX : Math.sin(yaw);
      let dz = typeof intent.dirZ === "number" ? intent.dirZ : Math.cos(yaw);
      let dLen = Math.hypot(dx, dz);
      if (dLen > 0.01) { dx /= dLen; dz /= dLen; } else { dx = Math.sin(yaw); dz = Math.cos(yaw); }
      let aimYaw = Math.atan2(dx, dz);
      let camDist = Math.hypot(rx - le, rz - ce);
      let audible = camDist < 34;
      let mobileTrim = It || nt.current === "low";
      let charData = Sn[charId] || Sn.ranger;
      let weapData = Vi[weapId] || Vi.sword;
      let triggerRemotePulse = (hexColor, dur = 0.45, baseScale = 1) => {
        if (!rp.hero || !rp.hero.pulseRing || !rp.hero.pulseMaterial) return;
        rp.pulseTimer = dur;
        rp.pulseMaxDur = dur;
        rp.pulseBaseScale = baseScale;
        rp.hero.pulseMaterial.color.set(hexColor);
        rp.hero.pulseMaterial.opacity = 0.92;
        rp.hero.pulseRing.scale.setScalar(baseScale);
        rp.hero.pulseRing.visible = true;
      };
      let triggerRemoteSlash = (hexColor, scale, rotX, rotY, startAng, sweep, dur) => {
        if (!rp.hero || !rp.hero.slashArcMesh || !rp.hero.slashArcMaterial) return;
        rp.hero.slashArcMaterial.color.set(hexColor);
        rp.hero.slashArcMaterial.opacity = 0.92;
        rp.hero.slashArcMesh.scale.setScalar(scale);
        rp.hero.slashArcMesh.rotation.x = rotX;
        rp.hero.slashArcMesh.rotation.y = rotY;
        rp.hero.slashArcMesh.rotation.z = startAng;
        rp.hero.slashArcMesh.visible = true;
        rp.slashStartAngle = startAng;
        rp.slashSweep = sweep;
        rp.slashMaxDur = dur;
        rp.slashTimer = dur;
      };

      rp.remoteActionTimer = kind === "ulti" ? 0.56 : kind === "skill" || kind === "weapon_skill" ? 0.44 : kind === "dash" ? 0.2 : 0.28;

      if (kind === "dash") {
        ka(rx, rz, 2.6, 0x38bdf8, 0.28);
        ka(rx, rz, 1.7, 0xfbbf24, 0.2);
        Ph(rx, ry + 0.9, rz, rx - dx * 2.9, ry + 0.9, rz - dz * 2.9, 0x38bdf8, 0.26);
        wt(rx, ry + 0.85, rz, "#38bdf8", 8);
        audible && Be.playDash();
      } else if (kind === "shield") {
        let shHp = Math.max(60, Math.round(Number(intent.shieldHp) || 180));
        let shMax = Math.max(shHp, Math.round(Number(intent.shieldMaxHp) || shHp));
        let shDur = Math.max(1.5, Math.min(7, Number(intent.shieldDuration) || 5.5));
        rp.remoteShieldHp = shHp;
        rp.remoteShieldMaxHp = shMax;
        rp.remoteShieldTimer = shDur;
        rp.remoteShieldMaxDur = shDur;
        rp.remoteShieldFlash = 0.14;
        rp.remoteShieldOverride = "active";
        rp.remoteShieldOverrideTimer = 0.45;
        if (rp.hero && rp.hero.shieldDomeMesh) {
          rp.hero.shieldDomeMesh.visible = true;
          rp.hero.shieldDomeMesh.scale.setScalar(1);
        }
        triggerRemotePulse("#f59e0b", 0.48, radMult);
        ka(rx, rz, 5.2 * radMult, 0xf59e0b, 0.44);
        _spawnArcaneBurstTrails(rx, ry + 1.0, rz, 0xfbbf24, mobileTrim ? 4 : 6, 2.5, 1.4);
        wt(rx, ry + 1.15, rz, "#f59e0b", 10);
        audible && Be.playComboResonance();
      } else if (kind === "shield_break") {
        rp.remoteShieldTimer = 0;
        rp.remoteShieldHp = 0;
        rp.remoteShieldOverride = "broken";
        rp.remoteShieldOverrideTimer = 0.45;
        if (rp.hero && rp.hero.shieldDomeMesh) {
          rp.hero.shieldDomeMesh.visible = false;
          rp.hero.shieldDomeMesh.scale.setScalar(1);
        }
        let isBroken = intent.reason !== "expired";
        ka(rx, rz, isBroken ? 3.5 : 2.1, isBroken ? 0xf43f5e : 0xfbbf24, isBroken ? 0.36 : 0.25);
        if (isBroken) {
          ka(rx, rz, 2.3, 0xfbbf24, 0.26);
          _spawnArcaneBurstTrails(rx, ry + 1.05, rz, 0xfbbf24, mobileTrim ? 3 : 5, 2.0, 1.25);
          audible && Be.playHammerSlam();
          il("PERISAI PECAH!", rx, ry + 2.25, rz, "#fb7185", true);
        } else {
          audible && Be.playEquip();
        }
        wt(rx, ry + 1.15, rz, isBroken ? "#fb7185" : "#fbbf24", isBroken ? 12 : 7);
      } else if (kind === "attack") {
        if (intent.sub === "dragon_breath") {
          let dirY = typeof intent.dirY === "number" ? intent.dirY : -0.2;
          rp.remoteDragonBreathTimer = 0.42;
          rp.remoteDragonPitch = typeof intent.dragonPitch === "number" ? intent.dragonPitch : St.clamp(-Math.asin(St.clamp(dirY, -0.75, 0.65)), -0.72, 0.68);
          let ox = rx + dx * 2.0, oy = ry + 0.72, oz = rz + dz * 2.0;
          wt(ox, oy, oz, "#f97316", 9);
          audible && Be.playDragonBreath();
          let spread = isCombo && !mobileTrim ? [-0.16, 0, 0.16] : [-0.09, 0.09];
          let hLen = Math.max(0.15, Math.sqrt(Math.max(0.02, 1 - dirY * dirY)));
          for (let i = 0; i < spread.length; i++) {
            let a0 = aimYaw + spread[i];
            Cn(ox, oy, oz, Math.sin(a0) * hLen * 27, dirY * 27, Math.cos(a0) * hLen * 27, i === 1 ? 16707722 : 16347926, 0, 1.08, false, 1.44, false, false, { visualOnly: true, aoeBlastRadius: isCombo ? 2.1 : 1.5, aoeBlastColor: 16347926 });
          }
        } else if (weapId === "sword") {
          audible && (Be.playSwordSlash(), Be.playSwordWave(isCombo));
          let swColor = isCombo ? "#22d3ee" : weapData.colorHex;
          if (isCombo) {
            triggerRemoteSlash(swColor, 1.55, -Math.PI / 2, 0, -Math.PI, Math.PI * 2, 0.3);
            ka(rx, rz, 4.8, 3718648, 0.38);
            wt(rx, ry + 1.0, rz, "#22d3ee", 10);
            let swAngles = mobileTrim ? [-0.24, 0, 0.24] : [-0.28, 0, 0.28];
            for (let i = 0; i < swAngles.length; i++) {
              let a0 = aimYaw + swAngles[i];
              Cn(rx + Math.sin(a0) * 0.9, ry + 1.1, rz + Math.cos(a0) * 0.9, Math.sin(a0) * 23, 0, Math.cos(a0) * 23, 2282478, 0, 0.46, false, 2.4, false, false, { visualOnly: true, isPiercing: true, scaleY: 0.36, scaleZ: 1.5 });
            }
          } else {
            if (comboStep === 1) triggerRemoteSlash(swColor, 1.14, -Math.PI / 2 - 0.36, -0.22, Math.PI * 0.2, -1.75, 0.22);
            else triggerRemoteSlash(swColor, 1.14, -Math.PI / 2 + 0.38, 0.22, -Math.PI * 0.85, 1.65, 0.22);
            Cn(rx + dx * 0.9, ry + 1.1, rz + dz * 0.9, dx * 22, 0, dz * 22, 3718648, 0, 0.44, false, 2.2, false, false, { visualOnly: true, isPiercing: true, scaleY: 0.32, scaleZ: 1.35 });
            wt(rx + dx * 1.1, ry + 1.05, rz + dz * 1.1, rp.isDuelEnemy ? "#fb7185" : "#38bdf8", 7);
          }
        } else if (weapId === "hammer") {
          audible && Be.playHammerSlam();
          let hx = rx + dx * 1.3, hz = rz + dz * 1.3, hy = Vt(hx, hz);
          let hRad = isCombo ? 5.6 : 4.2;
          if (isCombo) triggerRemoteSlash(weapData.colorHex, 1.65, -Math.PI / 2, 0, -Math.PI * 0.7, 1.4, 0.3);
          else if (comboStep === 1) triggerRemoteSlash(weapData.colorHex, 1.38, -Math.PI / 2 - 0.45, -0.14, Math.PI * 0.15, -1.3, 0.26);
          else triggerRemoteSlash(weapData.colorHex, 1.38, -Math.PI / 2 + 0.2, 0.12, -Math.PI * 0.9, 1.8, 0.26);
          ka(hx, hz, hRad, 16096779, 0.38);
          wt(hx, hy + 0.55, hz, "#f59e0b", 10);
          if (isCombo) {
            let pCount = mobileTrim ? 2 : 3;
            for (let k = 0; k < pCount; k++) {
              let distK = 2.6 + k * 2.5;
              _spawnPillar(rx + dx * distK, rz + dz * distK, 16347926, 0.56, 1.15, 0.85);
            }
          }
        } else if (weapId === "staff") {
          audible && Be.playStaffCast();
          let vx = dx, vy = 0, vz = dz;
          if (typeof intent.targetX === "number" && typeof intent.targetZ === "number") {
            let tx = intent.targetX - rx, ty = (typeof intent.targetY === "number" ? intent.targetY : ry + 1.25) - (ry + 1.25), tz = intent.targetZ - rz;
            let tLen = Math.max(0.01, Math.hypot(tx, ty, tz));
            vx = tx / tLen; vy = ty / tLen; vz = tz / tLen;
          }
          let baseYaw = Math.atan2(vx, vz), hMag = Math.max(0.05, Math.hypot(vx, vz));
          let fan = isCombo ? [-0.24, 0, 0.24] : [0];
          for (let i = 0; i < fan.length; i++) {
            let a0 = baseYaw + fan[i];
            Cn(rx + Math.sin(a0) * 0.75, ry + 1.25, rz + Math.cos(a0) * 0.75, Math.sin(a0) * hMag * 26, vy * 26, Math.cos(a0) * hMag * 26, isCombo ? 15235577 : 12616956, 0, 1.0, false, isCombo ? 1.2 : 1.05, false, false, { visualOnly: true });
          }
          wt(rx + dx * 0.85, ry + 1.25, rz + dz * 0.85, "#c084fc", 7);
        } else if (weapId === "bow") {
          audible && Be.playBowShoot(isCombo);
          let bx = rx + dx * 0.72, by = ry + 1.24, bz = rz + dz * 0.72;
          let spd = isCombo ? 39 : 36, vx = dx, vy = 0.04, vz = dz;
          if (typeof intent.targetX === "number" && typeof intent.targetZ === "number") {
            let tx = intent.targetX - bx, ty = (typeof intent.targetY === "number" ? intent.targetY : ry + 1.22) - by, tz = intent.targetZ - bz;
            let fl = Math.max(0.5, Math.hypot(tx, ty, tz)) / spd;
            let ay = ty + 1.5 * fl * fl, aLen = Math.max(0.01, Math.hypot(tx, ay, tz));
            vx = tx / aLen; vy = ay / aLen; vz = tz / aLen;
          }
          let baseYaw = Math.atan2(vx, vz), hMag = Math.max(0.05, Math.hypot(vx, vz));
          let fan = isCombo ? [-0.17, 0, 0.17] : [0];
          for (let i = 0; i < fan.length; i++) {
            let a0 = baseYaw + fan[i];
            kh(bx + Math.sin(a0) * 0.22, by, bz + Math.cos(a0) * 0.22, Math.sin(a0) * hMag * spd, vy * spd, Math.cos(a0) * hMag * spd, 0, 1.5, { visualOnly: true, isPiercing: isCombo, gravity: 3, tipHex: isCombo ? 16498468 : 1096065, fletchHex: isCombo ? 7268279 : 3462041, scale: isCombo ? 1.15 : 1.02 });
          }
          isCombo && wt(bx, by, bz, "#34d399", 8);
        } else if (weapId === "trident") {
          audible && (Be.playSwordSlash(), Be.playSwordWave(isCombo));
          if (isCombo) {
            triggerRemoteSlash("#67e8f9", 1.62, -Math.PI / 2, 0, -Math.PI, Math.PI * 2, 0.3);
            ka(rx, rz, 5.0, 0x06b6d4, 0.36);
            wt(rx + dx * 1.1, ry + 1.1, rz + dz * 1.1, "#22d3ee", 9);
            _spawnTridentProj(rx + dx * 0.9, ry + 1.15, rz + dz * 0.9, dx * 30, 0, dz * 30, 0, 0.72, { visualOnly: true, scale: 1.05, burstOnHit: true });
          } else {
            if (comboStep === 1) triggerRemoteSlash("#06b6d4", 1.24, -Math.PI / 2 - 0.22, -0.18, Math.PI * 0.25, -1.85, 0.24);
            else triggerRemoteSlash("#06b6d4", 1.24, -Math.PI / 2 + 0.16, 0.14, -Math.PI * 0.72, 1.44, 0.22);
            wt(rx + dx * 1.35, ry + 1.05, rz + dz * 1.35, "#06b6d4", 6);
          }
        } else {
          wt(rx + dx * 1.15, ry + 1.1, rz + dz * 1.15, rp.isDuelEnemy ? "#fb7185" : "#38bdf8", 8);
        }
      } else if (kind === "weapon_skill") {
        audible && Be.playWeaponSkill(weapId);
        triggerRemotePulse(weapData.colorHex, 0.46, radMult);
        _spawnArcaneBurstTrails(rx, ry + 1.1, rz, weapId === "sword" || weapId === "trident" ? 0x22d3ee : weapId === "hammer" ? 0xf59e0b : weapId === "staff" ? 0xe879f9 : 0x34d399, mobileTrim ? 3 : 4, 2.2 * radMult, 1.3);
        if (weapId === "sword") {
          triggerRemoteSlash("#22d3ee", 1.85 * radMult, -Math.PI / 2, 0, -Math.PI, Math.PI * 2.5, 0.38);
          ka(rx, rz, 5.5 * radMult, 3718648, 0.42);
          wt(rx, ry + 1.05, rz, "#22d3ee", 10);
          let fan = mobileTrim ? [-0.36, 0, 0.36] : [-0.42, -0.21, 0, 0.21, 0.42];
          for (let i = 0; i < fan.length; i++) {
            let a0 = aimYaw + fan[i];
            Cn(rx + Math.sin(a0) * 0.95, ry + 1.15, rz + Math.cos(a0) * 0.95, Math.sin(a0) * 26, 0, Math.cos(a0) * 26, 2282478, 0, 0.58, false, 2.35, false, false, { visualOnly: true, isPiercing: true, scaleY: 0.28, scaleZ: 2.6 });
          }
        } else if (weapId === "hammer") {
          wt(rx, ry + 1.75, rz, "#fbbf24", 10);
          rp.remoteHammerQuakeTimer = 0.22;
          rp.remoteHammerQuakeX = rx;
          rp.remoteHammerQuakeZ = rz;
          rp.remoteHammerQuakeDirX = dx;
          rp.remoteHammerQuakeDirZ = dz;
        } else if (weapId === "staff") {
          let sx = rx + dx * 0.55, sy = ry + 2.4, sz = rz + dz * 0.55;
          let tx = typeof intent.targetX === "number" ? intent.targetX : rx + dx * 8.5;
          let ty = typeof intent.targetY === "number" ? intent.targetY : ry + 1.25;
          let tz = typeof intent.targetZ === "number" ? intent.targetZ : rz + dz * 8.5;
          let vx = tx - rx, vy = ty - (ry + 1.35), vz = tz - rz;
          let vLen = Math.max(0.01, Math.hypot(vx, vy, vz));
          let baseYaw = Math.atan2(vx, vz), pitchY = St.clamp(vy / vLen + 0.22, -0.25, 0.55), hMag = Math.sqrt(Math.max(0.15, 1 - pitchY * pitchY));
          ka(rx, rz, 4.4 * radMult, 15235577, 0.4);
          wt(sx, sy, sz, "#e879f9", 10);
          let fan = mobileTrim ? [-0.32, 0, 0.32] : [-0.4, -0.2, 0, 0.2, 0.4];
          for (let i = 0; i < fan.length; i++) {
            let a0 = baseYaw + fan[i], ox = sx + Math.sin(a0) * 1.15, oy = sy + (i % 2 === 0 ? 0.3 : -0.1), oz = sz + Math.cos(a0) * 1.15;
            if (i % 2 === 0) Ph(sx, sy, sz, ox, oy, oz, 15235577, 0.24);
            Cn(ox, oy, oz, Math.sin(a0) * hMag * 23.5, pitchY * 23.5, Math.cos(a0) * hMag * 23.5, i % 2 === 0 ? 15235577 : 12616956, 0, 1.25, false, 1.32, false, false, { visualOnly: true });
          }
        } else if (weapId === "trident") {
          let sx = rx + dx * 0.9, sy = ry + 1.25, sz = rz + dz * 0.9;
          Ph(sx, sy, sz, sx + dx * 14, sy, sz + dz * 14, 0x22d3ee, 0.24);
          ka(rx, rz, 4.4 * radMult, 0x06b6d4, 0.36);
          wt(sx, sy, sz, "#67e8f9", 9);
          _spawnTridentProj(sx, sy, sz, dx * 34, 0, dz * 34, 0, 0.9, { visualOnly: true, scale: 1.38, burstOnHit: true });
        } else {
          let tx = St.clamp(typeof intent.targetX === "number" ? intent.targetX : rx + dx * 8.5, -tt + 2.5, tt - 2.5);
          let tz = St.clamp(typeof intent.targetZ === "number" ? intent.targetZ : rz + dz * 8.5, -tt + 2.5, tt - 2.5);
          let sx = rx + dx * 0.45, sy = ry + 1.95, sz = rz + dz * 0.45;
          kh(sx, sy, sz, (tx - sx) * 0.42, 44, (tz - sz) * 0.42, 0, 0.44, { visualOnly: true, isPiercing: true, gravity: 1.4, shaftHex: 16498468, tipHex: 16707722, fletchHex: 1096065, scale: 1.42 });
          wt(sx, sy + 0.3, sz, "#fef08a", 9);
          ka(tx, tz, 5.6 * radMult, 3462041, 0.55);
          rp.remoteBowRainTimer = 1.25;
          rp.remoteBowRainTick = 0.34;
          rp.remoteBowRainX = tx;
          rp.remoteBowRainZ = tz;
        }
      } else if (kind === "skill") {
        let skColorHex = charId === "ranger" ? 0x34d399 : charId === "paladin" ? 0xfbbf24 : charId === "mage" ? 0xe11d48 : charId === "bulwark" ? 0xf59e0b : charId === "acrobat" || charId === "aquos" ? 0x06b6d4 : 0xf97316;
        triggerRemotePulse(charData.accentHex, 0.46, radMult);
        _spawnArcaneBurstTrails(rx, ry + 1.05, rz, skColorHex, isCombo && !mobileTrim ? 6 : 3, (isCombo ? 3.1 : 2.3) * radMult, 1.45);
        if (charId === "ranger") {
          audible && (Be.playSkillVolley(), weapId === "bow" ? Be.playBowShoot(isCombo) : Be.playSwordWave(isCombo));
          let rRad = (isCombo ? 6.0 : 4.7) * radMult;
          ka(rx, rz, rRad, isCombo ? 16498468 : 3462041, 0.42);
          ka(rx, rz, rRad * 0.65, 7268279, 0.32);
          wt(rx, ry + 1.1, rz, isCombo ? "#fbbf24" : "#34d399", 10);
          let fan = isCombo ? (mobileTrim ? [-0.42, -0.21, 0, 0.21, 0.42] : [-0.48, -0.24, 0, 0.24, 0.48]) : (mobileTrim ? [-0.26, 0, 0.26] : [-0.32, -0.16, 0, 0.16, 0.32]);
          for (let i = 0; i < fan.length; i++) {
            let a0 = aimYaw + fan[i];
            if (weapId === "bow") {
              kh(rx + Math.sin(a0) * 0.75, ry + 1.24, rz + Math.cos(a0) * 0.75, Math.sin(a0) * 35, 1.1, Math.cos(a0) * 35, 0, 1.35, { visualOnly: true, isPiercing: isCombo, gravity: 2.8, tipHex: isCombo ? 16498468 : 3462041, fletchHex: 3462041, scale: isCombo ? 1.12 : 1 });
            } else if (weapId === "trident") {
              _spawnTridentProj(rx + Math.sin(a0) * 0.85, ry + 1.2, rz + Math.cos(a0) * 0.85, Math.sin(a0) * 32, 0, Math.cos(a0) * 32, 0, 0.82, { visualOnly: true, scale: isCombo ? 1.14 : 0.98, burstOnHit: isCombo });
            } else {
              Cn(rx + Math.sin(a0) * 0.85, ry + 1.16, rz + Math.cos(a0) * 0.85, Math.sin(a0) * 26, 0, Math.cos(a0) * 26, isCombo ? 16498468 : 3462041, 0, 0.76, false, weapId === "sword" ? 2.15 : 1.28, false, false, { visualOnly: true, isPiercing: true, scaleY: weapId === "sword" ? 0.3 : 1.28, scaleZ: weapId === "sword" ? 1.95 : 1.28 });
            }
          }
        } else if (charId === "paladin") {
          audible && (Be.playHammerSlam(), Be.playSkyJudgement());
          ka(rx, rz, (isCombo ? 6.5 : 5.3) * radMult, 16096779, 0.46);
          wt(rx, ry + 1.1, rz, "#fbbf24", 10);
          _spawnPillar(rx, rz, 16707722, 0.65, 1.3, 0.85);
          if (isCombo) {
            let pCount = mobileTrim ? 2 : 3;
            for (let k = 0; k < pCount; k++) {
              let a0 = aimYaw + (k - (pCount - 1) * 0.5) * 0.8;
              let px = rx + Math.sin(a0) * 4.6, pz = rz + Math.cos(a0) * 4.6;
              _spawnPillar(px, pz, 16498468, 0.72, 1.22, 0.88);
              ka(px, pz, 3.0, 16498468, 0.36);
            }
          }
        } else if (charId === "mage") {
          audible && (Be.playUndeadRise(), Be.playDarkCurse());
          ka(rx, rz, (isCombo ? 6.0 : 4.7) * radMult, 14753096, 0.44);
          wt(rx, ry + 1.0, rz, "#34d399", 10);
          let spots = mobileTrim ? 2 : 3;
          for (let k = 0; k < spots; k++) {
            let a0 = (k / spots) * Math.PI * 2 + aimYaw;
            ka(rx + Math.sin(a0) * 2.6, rz + Math.cos(a0) * 2.6, 1.9, 3462041, 0.34);
          }
          if (isCombo) {
            let bolts = mobileTrim ? 4 : 6;
            for (let k = 0; k < bolts; k++) {
              let a0 = (k / bolts) * Math.PI * 2 + aimYaw;
              Cn(rx + Math.sin(a0) * 0.9, ry + 1.25, rz + Math.cos(a0) * 0.9, Math.sin(a0) * 21, 0, Math.cos(a0) * 21, 14753096, 0, 0.85, false, 1.1, false, false, { visualOnly: true });
            }
          }
        } else if (charId === "dragon_tamer") {
          audible && Be.playFireBurst();
          wt(rx + dx * 1.1, ry + 1.25, rz + dz * 1.1, "#fef08a", 10);
          let fCount = isCombo ? (mobileTrim ? 7 : 10) : (mobileTrim ? 5 : 7);
          for (let k = 0; k < fCount; k++) {
            let a0 = isCombo ? (k / fCount) * Math.PI * 2 + aimYaw : aimYaw + (k - (fCount - 1) / 2) * 0.2;
            Cn(rx + Math.sin(a0) * 0.9, ry + 1.25, rz + Math.cos(a0) * 0.9, Math.sin(a0) * 25, 0, Math.cos(a0) * 25, k % 2 === 0 ? 16347926 : 15680580, 0, 0.9, false, 1.35, false, false, { visualOnly: true });
          }
          let pCount = mobileTrim ? 2 : 3;
          for (let k = 0; k < pCount; k++) {
            let a0 = aimYaw + (k - (pCount - 1) * 0.5) * 0.45;
            let px = rx + Math.sin(a0) * 5.0, pz = rz + Math.cos(a0) * 5.0;
            _spawnPillar(px, pz, 16347926, 0.64, 1.15, 0.86);
            ka(px, pz, 3.1, 16347926, 0.36);
          }
          isCombo && ka(rx, rz, 7.2, 15680580, 0.48);
        } else if (charId === "bulwark") {
          audible && Be.playHammerSlam();
          let bRad = (isCombo ? 7.0 : 5.6) * radMult;
          ka(rx, rz, bRad, 0xf59e0b, 0.46);
          ka(rx, rz, bRad * 0.65, 0xfef08a, 0.35);
          wt(rx, ry + 0.95, rz, "#f59e0b", 12);
          if (isCombo) {
            let pCount = mobileTrim ? 2 : 3;
            for (let k = 0; k < pCount; k++) {
              let a0 = aimYaw + (k - (pCount - 1) * 0.5) * 0.72;
              let px = rx + Math.sin(a0) * 4.5, pz = rz + Math.cos(a0) * 4.5;
              _spawnPillar(px, pz, 0xf59e0b, 0.7, 1.22, 0.88);
              ka(px, pz, 3.1, 0xf59e0b, 0.36);
            }
          }
        } else if (charId === "acrobat") {
          audible && (Be.playDash(), Be.playSwordWave(isCombo));
          let dashLen = isCombo ? 6.0 : 5.0;
          let ex = St.clamp(rx + dx * dashLen, -tt + 1.5, tt - 1.5), ez = St.clamp(rz + dz * dashLen, -tt + 1.5, tt - 1.5);
          Ph(rx, ry + 1.0, rz, ex, Vt(ex, ez) + 1.0, ez, 0x06b6d4, 0.34);
          ka(rx, rz, 3.1, 0x06b6d4, 0.28);
          ka(ex, ez, (isCombo ? 5.1 : 4.1) * radMult, 0x06b6d4, 0.36);
          wt(ex, Vt(ex, ez) + 1.0, ez, "#06b6d4", 10);
          let fan = isCombo ? (mobileTrim ? [-0.42, -0.21, 0, 0.21, 0.42] : [-0.52, -0.35, -0.17, 0, 0.17, 0.35, 0.52]) : (mobileTrim ? [-0.3, 0, 0.3] : [-0.34, -0.17, 0, 0.17, 0.34]);
          for (let i = 0; i < fan.length; i++) {
            let a0 = aimYaw + fan[i];
            Cn(ex + Math.sin(a0) * 0.75, Vt(ex, ez) + 1.15, ez + Math.cos(a0) * 0.75, Math.sin(a0) * 28, 0, Math.cos(a0) * 28, 0x06b6d4, 0, 0.82, false, 1.32, false, false, { visualOnly: true, isPiercing: isCombo, scaleY: 0.35, scaleZ: 1.85 });
          }
        } else if (charId === "aquos") {
          audible && (Be.playWeaponSkill("trident"), Be.playSwordWave(isCombo));
          let aqRad = (isCombo ? 6.6 : 5.4) * radMult;
          ka(rx, rz, aqRad, 0x06b6d4, 0.48);
          ka(rx, rz, aqRad * 0.65, 0x67e8f9, 0.36);
          wt(rx, ry + 1.1, rz, "#22d3ee", 11);
          if (isCombo) {
            let pCount = mobileTrim ? 2 : 3;
            for (let k = 0; k < pCount; k++) {
              let a0 = aimYaw + (k - (pCount - 1) * 0.5) * 0.75;
              let px = rx + Math.sin(a0) * 4.8, pz = rz + Math.cos(a0) * 4.8;
              _spawnPillar(px, pz, 0x06b6d4, 0.74, 1.22, 0.88);
              ka(px, pz, 3.1, 0x22d3ee, 0.36);
            }
          }
        } else {
          ka(rx, rz, 4.6, 0x38bdf8, 0.4);
          wt(rx, ry + 1.2, rz, "#38bdf8", 10);
        }
      } else if (kind === "ulti") {
        audible && Be.playUltimate();
        triggerRemotePulse(charData.accentHex, 0.56, 1.15);
        _spawnArcaneBurstTrails(rx, ry + 1.25, rz, charId === "mage" ? 0xe11d48 : charId === "acrobat" || charId === "aquos" ? 0x06b6d4 : charId === "dragon_tamer" ? 0xf97316 : 0xfbbf24, mobileTrim ? 4 : 6, 3.4, 2.0);
        if (charId === "ranger") {
          audible && (Be.playTigerRoar(), weapId === "bow" ? Be.playBowShoot(true) : Be.playSwordWave(true));
          let px = rx + dx * 2.2, pz = rz + dz * 2.2;
          ka(px, pz, 5.4, 16498468, 0.48);
          wt(px, Vt(px, pz) + 1.0, pz, "#fbbf24", 12);
          let arrCnt = mobileTrim ? 6 : 10;
          for (let k = 0; k < arrCnt; k++) {
            let a0 = (k / arrCnt) * Math.PI * 2 + aimYaw;
            if (weapId === "bow") {
              kh(rx + Math.sin(a0) * 0.9, ry + 1.25, rz + Math.cos(a0) * 0.9, Math.sin(a0) * 36, 1.4, Math.cos(a0) * 36, 0, 1.38, { visualOnly: true, isPiercing: true, gravity: 2.6, tipHex: 16498468, fletchHex: 1096065, scale: 1.18 });
            } else if (weapId === "trident") {
              _spawnTridentProj(rx + Math.sin(a0) * 0.95, ry + 1.24, rz + Math.cos(a0) * 0.95, Math.sin(a0) * 32, 0, Math.cos(a0) * 32, 0, 0.88, { visualOnly: true, scale: 1.18, burstOnHit: true });
            } else {
              Cn(rx + Math.sin(a0) * 0.9, ry + 1.2, rz + Math.cos(a0) * 0.9, Math.sin(a0) * 28, 0, Math.cos(a0) * 28, k % 2 === 0 ? 16498468 : 3462041, 0, 0.82, false, weapId === "sword" ? 2.2 : 1.32, false, false, { visualOnly: true, isPiercing: true, scaleY: weapId === "sword" ? 0.3 : 1.32, scaleZ: weapId === "sword" ? 2.0 : 1.32 });
            }
          }
        } else if (charId === "paladin") {
          audible && (Be.playGolemSummon(), Be.playHammerSlam(), Be.playSkyJudgement());
          let cx = rx + dx * 1.9, cz = rz + dz * 1.9;
          ka(cx, cz, 7.2, 16096779, 0.52);
          ka(cx, cz, 4.6, 16707722, 0.4);
          wt(cx, Vt(cx, cz) + 1.0, cz, "#fbbf24", 14);
          let pCount = mobileTrim ? 3 : 4;
          for (let k = 0; k < pCount; k++) {
            let a0 = (k / pCount) * Math.PI * 2 + aimYaw;
            _spawnPillar(cx + Math.sin(a0) * 3.8, cz + Math.cos(a0) * 3.8, 16498468, 0.78, 1.28, 0.9);
          }
        } else if (charId === "mage") {
          audible && (Be.playBatScreech(), Be.playDarkCurse());
          rp.remoteWitchFlightTimer = Math.max(6, Math.min(11, Number(intent.duration) || 9));
          if (rp.hero && rp.hero.witchWingsGroup) rp.hero.witchWingsGroup.visible = true;
          let vx = typeof intent.targetX === "number" ? intent.targetX : (rx + dx * 5.0), vz = typeof intent.targetZ === "number" ? intent.targetZ : (rz + dz * 5.0);
          ka(vx, vz, 6.2, 14753096, 0.54);
          wt(vx, Vt(vx, vz) + 1.3, vz, "#e11d48", 12);
          let pCount = mobileTrim ? 2 : 3;
          for (let k = 0; k < pCount; k++) {
            let a0 = (k / pCount) * Math.PI * 2 + aimYaw;
            _spawnPillar(rx + Math.cos(a0) * 5.2, rz + Math.sin(a0) * 5.2, 14753096, 0.85, 1.35, 0.9);
          }
        } else if (charId === "dragon_tamer") {
          if (intent.vaelUltiMode === "dragon") {
            audible && (Be.playDragonRoar(), Be.playDragonBreath());
            rp.remoteDragonFlightTimer = Math.max(5, Math.min(10, Number(intent.duration) || 7));
            rp.remoteDragonBreathTimer = 0.68;
            rp.remoteDragonPitch = typeof intent.dragonPitch === "number" ? intent.dragonPitch : 0.14;
            ka(rx, rz, 6.4, 16347926, 0.5);
            let ox = rx + dx * 2.0, oy = ry + 1.35, oz = rz + dz * 2.0;
            wt(ox, oy, oz, "#f97316", 12);
            let fan = mobileTrim ? [-0.25, 0, 0.25] : [-0.28, -0.14, 0, 0.14, 0.28];
            for (let i = 0; i < fan.length; i++) {
              let a0 = aimYaw + fan[i];
              Cn(ox, oy, oz, Math.sin(a0) * 27, -3.4, Math.cos(a0) * 27, i % 2 === 0 ? 16347926 : 16707722, 0, 1.12, false, 1.52, false, false, { visualOnly: true, aoeBlastRadius: 2.0, aoeBlastColor: 16347926 });
            }
          } else {
            audible && Be.playFireTornado();
            let tx = typeof intent.targetX === "number" ? intent.targetX : (rx + dx * 5.8), tz = typeof intent.targetZ === "number" ? intent.targetZ : (rz + dz * 5.8);
            ka(tx, tz, 6.6, 16347926, 0.56);
            ka(tx, tz, 4.2, 16707722, 0.44);
            wt(tx, Vt(tx, tz) + 1.5, tz, "#f97316", 14);
            _spawnPillar(tx, tz, 16347926, 1.15, 1.65, 0.92);
            let ringP = mobileTrim ? 2 : 3;
            for (let k = 0; k < ringP; k++) {
              let a0 = (k / ringP) * Math.PI * 2 + aimYaw;
              _spawnPillar(tx + Math.sin(a0) * 2.8, tz + Math.cos(a0) * 2.8, 15680580, 0.85, 1.05, 0.8);
            }
          }
        } else if (charId === "bulwark") {
          audible && (Be.playHammerSlam(), Be.playSkyJudgement());
          let cx = rx + dx * 1.4, cz = rz + dz * 1.4;
          ka(cx, cz, 8.2, 0xf59e0b, 0.52);
          ka(cx, cz, 6.0, 0xfef08a, 0.42);
          ka(cx, cz, 3.8, 0xf97316, 0.34);
          wt(cx, Vt(cx, cz) + 1.0, cz, "#fbbf24", 14);
          let pCount = mobileTrim ? 3 : 4;
          for (let k = 0; k < pCount; k++) {
            let a0 = (k / pCount) * Math.PI * 2 + aimYaw;
            _spawnPillar(cx + Math.sin(a0) * 4.4, cz + Math.cos(a0) * 4.4, 0xf59e0b, 0.82, 1.32, 0.92);
          }
        } else if (charId === "acrobat") {
          audible && Be.playSwordWave(true);
          rp.remoteBladeTempestTimer = Math.max(2.5, Math.min(4.5, Number(intent.duration) || 3.6));
          rp.remoteBladeTempestTick = 0.05;
          ka(rx, rz, 5.4, 0x06b6d4, 0.44);
          wt(rx, ry + 1.1, rz, "#06b6d4", 12);
        } else if (charId === "aquos") {
          audible && (Be.playWeaponSkill("trident"), Be.playSkyJudgement());
          ka(rx, rz, 6.2, 0x06b6d4, 0.48);
          wt(rx, ry + 1.2, rz, "#67e8f9", 12);
          _spawnAquosWave(St.clamp(rx + dx * 1.4, -tt + 2, tt - 2), St.clamp(rz + dz * 1.4, -tt + 2, tt - 2), dx, dz, 0, true);
          let fan = mobileTrim ? [-0.34, 0, 0.34] : [-0.42, -0.21, 0, 0.21, 0.42];
          for (let k = 0; k < fan.length; k++) {
            let a0 = aimYaw + fan[k];
            _spawnTridentProj(rx + Math.sin(a0) * 1.0, ry + 1.35, rz + Math.cos(a0) * 1.0, Math.sin(a0) * 32, 0, Math.cos(a0) * 32, 0, 0.9, { visualOnly: true, scale: 1.4, burstOnHit: true });
          }
          let pCount = mobileTrim ? 2 : 3;
          for (let k = 0; k < pCount; k++) {
            let dK = 4.6 + k * 4.4;
            _spawnPillar(rx + dx * dK, rz + dz * dK, 0x22d3ee, 0.82, 1.35, 0.9);
          }
        } else {
          ka(rx, rz, 6.2, 0xfbbf24, 0.48);
          wt(rx, ry + 1.4, rz, "#fbbf24", 12);
        }
      } else if (kind === "pet_attack") {
        rp.petCastTimer = 0.42;
        let pId = intent.petId || rp.petId || "ember_fox";
        let px = rx, py = ry + 1.55, pz = rz;
        if (rp.pet && rp.pet.root) {
          rp.pet.root.getWorldPosition(wn);
          if (Math.hypot(wn.x - rx, wn.z - rz) <= 5) {
            px = wn.x; py = wn.y; pz = wn.z;
          }
        }
        if (pId === "tiger_shark") {
          let tx = typeof intent.targetX === "number" ? intent.targetX : (px + dx * 6);
          let ty = typeof intent.targetY === "number" ? intent.targetY : (ry + 1.2);
          let tz = typeof intent.targetZ === "number" ? intent.targetZ : (pz + dz * 6);
          rp.sharkTargetX = tx;
          rp.sharkTargetY = ty;
          rp.sharkTargetZ = tz;
          if (intent.phase === "telegraph") {
            rp.sharkTelegraphTimer = 0.34;
            ka(tx, tz, 1.9, 0x22d3ee, 0.32);
            audible && Be.playSharkTelegraph();
          } else {
            rp.sharkTelegraphTimer = 0;
            rp.sharkLungeTimer = 0.36;
            rp.sharkLungeDur = 0.36;
            ka(tx, tz, Number(intent.aoeRadius) || 2.4, 0x14b8a6, 0.32);
            wt(tx, ty, tz, "#2dd4bf", 8);
            audible && Be.playSharkBite();
          }
        } else if (intent.phase === "telegraph") {
          rp.petTelegraphTimer = 0.3;
          let pCol = typeof intent.colorHex === "number" ? intent.colorHex
            : pId === "baby_dragon" ? 0xf97316
              : pId === "shadow_bat" ? 16007006
                : pId === "frost_owl" ? 3718648
                  : pId === "emerald_wisp" ? 3462041 : 16347926;
          ka(px, pz, 1.45, pCol, 0.28);
        } else if (intent.isHeal) {
          rp.petTelegraphTimer = 0;
          ka(rx, rz, 2.8, 3462041, 0.36);
          wt(rx, ry + 1.2, rz, "#34d399", 8);
          audible && Be.playPetCast();
        } else {
          rp.petTelegraphTimer = 0;
          let tx = typeof intent.targetX === "number" ? intent.targetX : (px + dx * 12);
          let ty = typeof intent.targetY === "number" ? intent.targetY : (ry + 1.2);
          let tz = typeof intent.targetZ === "number" ? intent.targetZ : (pz + dz * 12);
          let qx = tx - px, qy = ty - py, qz = tz - pz;
          let aimP = Math.atan2(qx, qz);
          let hD = Math.max(0.05, Math.hypot(qx, qz));
          let tD = Math.max(0.01, Math.hypot(qx, qy, qz));
          let bc = Math.max(1, Math.min(3, Number(intent.boltCount) || 1));
          let spread = bc === 3 ? [-0.17, 0, 0.17] : bc === 2 ? [-0.09, 0.09] : [0];
          let pCol = typeof intent.colorHex === "number" ? intent.colorHex
            : pId === "baby_dragon" ? 0xf97316
              : pId === "shadow_bat" ? 16007006
                : pId === "frost_owl" ? 3718648
                  : pId === "emerald_wisp" ? 3462041 : 16347926;
          let pHexStr = pId === "baby_dragon" ? "#f97316"
            : pId === "shadow_bat" ? "#f43f5e"
              : pId === "frost_owl" ? "#38bdf8"
                : pId === "emerald_wisp" ? "#34d399" : "#fb923c";
          let spd = pId === "baby_dragon" ? 25 : pId === "shadow_bat" || pId === "frost_owl" ? 24 : 22.5;
          let bScale = pId === "baby_dragon" ? 1.04 : 0.92;
          if (pId === "baby_dragon") {
            audible && Be.playDragonBreath();
            ka(px, pz, 2.1, 0xf97316, 0.28);
          } else if (pId === "shadow_bat") {
            audible && Be.playPetSonicDrain();
            ka(px, pz, 2.2, 16007006, 0.28);
          } else {
            audible && Be.playPetCast();
            ka(px, pz, 1.8, pCol, 0.24);
          }
          wt(px, py, pz, pHexStr, 7);
          for (let i = 0; i < spread.length; i++) {
            let ang = aimP + spread[i];
            let hRatio = hD / tD;
            Cn(px, py, pz, Math.sin(ang) * hRatio * spd, (qy / tD) * spd, Math.cos(ang) * hRatio * spd, pCol, 0, 1.12, false, bScale, false, false, { visualOnly: true, aoeBlastRadius: Number(intent.aoeRadius) || 0, aoeBlastColor: pCol });
          }
        }
      } else {
        wt(rx + dx * 1.15, ry + 1.1, rz + dz * 1.15, rp.isDuelEnemy ? "#fb7185" : "#38bdf8", 8);
      }
    }, applySyncedEnemyEvent: (evt) => {
      if (!evt || !_isCoopGuest() || $.current !== "playing") return;
      if (evt.k === "hz") {
        er(evt.x, evt.z, evt.rad, evt.d, evt.c, evt.dmg, Boolean(evt.b), evt.t || "meteor", evt.dur || 0, true);
        return;
      }
      if (evt.k === "mn") {
        zo(evt.mk, evt.x, evt.z, evt.hp, evt.dmg, evt.life, true);
        return;
      }
      if (evt.k === "wv") {
        _spawnBossWave(evt.wk, evt.x, evt.z, evt.yaw, evt.rad, evt.spd, evt.dur, evt.c, evt.dmg, evt.st, evt.h, true);
        return;
      }
      let mob = he[evt.idx];
      if (evt.k === "st") {
        if (mob && !mob.defeated) {
          mob.stunTimer = Math.max(mob.stunTimer || 0, evt.dur || 2.5);
          mob._staggerRecoil = 1;
          mob._guestTelegraphTimer = 0;
          mob.telegraphMesh && (mob.telegraphMesh.visible = false);
          mob.dirTelegraphGroup && (mob.dirTelegraphGroup.visible = false);
          let sx = typeof evt.x === "number" ? evt.x : mob.root.position.x;
          let sz = typeof evt.z === "number" ? evt.z : mob.root.position.z;
          let sy = mob.root.position.y + 1.6;
          ka(sx, sz, mob.isBoss ? 4.4 : 2.8, 0xfbbf24, 0.42);
          wt(sx, sy, sz, "#fbbf24");
          il(mob.isBoss ? "POSTUR PECAH!" : "STAGGER!", sx, sy + 0.9, sz, "#fbbf24", true);
          if (mob.isBoss) _pushTacticalCue("stagger_open", true);
        }
        return;
      }
      if (evt.k === "tg") {
        if (evt.sk === "dragon_takeoff") {
          let isIceDrg = evt.bv === "ice_wyrm";
          Be.playDragonRoar();
          ka(evt.x, evt.z, 5.5, evt.c || (isIceDrg ? 0x38bdf8 : 0xf97316), 0.45);
          _pushTacticalCue("dragon_takeoff");
          return;
        }
        if (evt.sk === "dragon_swoop_tg") {
          let isIceDrg = evt.bv === "ice_wyrm";
          Be.playDragonRoar();
          ka(evt.tx, evt.tz, 4.8, evt.c || (isIceDrg ? 0x38bdf8 : 0xf43f5e), 0.55);
          _pushTacticalCue("dragon_swoop_tg");
          return;
        }
        if (mob && !mob.defeated) {
          mob._guestTelegraphTimer = evt.dur || 0.45;
          mob._guestTelegraphDur = evt.dur || 0.45;
          mob._guestTelegraphRad = evt.rad || 2.5;
          mob._guestTelegraphSkill = evt.sk || "melee";
          mob._guestTelegraphColor = evt.c || mob.baseVisorColor;
          if (mob.isBoss && evt.sk && evt.sk !== "melee" && Math.hypot((evt.x ?? mob.root.position.x) - le, (evt.z ?? mob.root.position.z) - ce) < 30) {
            _pushTacticalCue(evt.sk);
          }
        }
        return;
      }
      if (evt.k === "sk") {
        if (mob) {
          mob._guestTelegraphTimer = 0;
          mob.telegraphMesh && (mob.telegraphMesh.visible = false);
          mob.dirTelegraphGroup && (mob.dirTelegraphGroup.visible = false);
          mob.coreEyeGroup && mob.coreEyeGroup.scale.setScalar(1);
        }
        let Sa = evt.sk, D = evt.x, Y0 = evt.y, F = evt.z, Oe = evt.tx, Qe = evt.ty, Ke = evt.tz;
        let _curBiome = (cn[fe.current] || cn[1]).biomeId;
        let isBoss = Boolean(evt.ib), isEnraged = Boolean(evt.en), ar = evt.ar || (mob ? mob.archetype : getBiomeDefaultArchetype(_curBiome)), bv = evt.bv || "", lv = evt.lv || fe.current, ph = evt.ph || 0;
        let arMeta = getEnemyArchetypeStats(ar);
        let isTank = arMeta.role === "tank";
        let isFrostMob = arMeta.statusEffect === "frost" || bv === "ice_yeti" || bv === "frost_queen" || bv === "ice_wyrm" || bv === "glacier_deity";
        let isPoisonMob = arMeta.statusEffect === "poison" || bv === "serpent_demon";
        let vCol = evt.c || (mob ? mob.baseVisorColor : arMeta.projectileHex || 16007006);
        let audible = Math.hypot(D - le, F - ce) < 42;
        if (Sa === "melee") {
          ka(D, F, isBoss ? 3.1 : 2.2, vCol, 0.28);
          let reach = Math.max(2.6, evt.rad || (isBoss ? 4.5 : 3.5));
          let pd = Math.hypot(le - D, ce - F);
          if (!qt.current && pd < reach && _t < Vt(D, F) + 1.85) {
            lc((le - D) / Math.max(0.01, pd), (ce - F) / Math.max(0.01, pd), evt.dmg || 1);
          }
          return;
        }
        if (Sa === "dragon_swoop") {
          audible && Be.playDragonRoar();
          if (mob) {
            mob._guestSwoopTimer = 0.85;
            mob._guestSwoopHitDone = false;
            mob._guestSwoopEnraged = isEnraged;
            mob._guestSwoopIce = bv === "ice_wyrm";
          }
          return;
        }
        if (Sa === "dragon_land") {
          audible && Be.playHammerSlam();
          ka(D, F, 5.4, vCol, 0.44);
          wt(D, Vt(D, F) + 0.8, F, bv === "ice_wyrm" ? "#38bdf8" : "#f97316");
          return;
        }
        ka(D, F, isBoss ? 3.8 : 2.6, vCol, 0.34);
        _spawnArcaneBurstTrails(D, Y0 + 1.35, F, vCol, isBoss ? 5 : 3, isBoss ? 2.6 : 1.8, 1.1);
        let si = Oe - D, An = Qe + 1.15 - (Y0 + 1.45), co = Ke - F, xn = Math.atan2(si, co), cc = Math.max(0.01, Math.hypot(si, co)), Mu = Math.max(0.01, Math.hypot(si, An, co)), _o = An / Mu, uo = cc / Mu, ta = (pa) => _o > 0.1 ? _o * pa * 0.92 : St.clamp(_o, -0.35, 0.5) * 5.2;
        if (Sa === "orb") {
          audible && Be.playEnemySkillCast();
          (lv >= 3 ? [-0.14, 0, 0.14] : [-0.1, 0.1]).forEach((Bt) => {
            let Xt = xn + Bt, mt = 16.5;
            Cn(D, Y0 + 1.35, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, vCol, 1, 2.2, true, 1.25, isFrostMob);
          });
        } else if (Sa === "dash_slash") {
          audible && Be.playEnemyCharge();
          if (mob) {
            let pa = Oe - D, Bt = Ke - F, Xt = Math.max(0.01, Math.hypot(pa, Bt));
            mob._guestChargeTimer = 0.36;
            mob._guestChargeVelX = pa / Xt * 15.8;
            mob._guestChargeVelZ = Bt / Xt * 15.8;
            mob._guestChargeHitDone = false;
            mob._guestChargeDmg = isBoss && isEnraged && lv >= 4 ? 2 : 1;
          }
          [-0.18, 0.18].forEach((mt) => {
            let xa = xn + mt, va = 15.5;
            Cn(D, Y0 + 1.3, F, Math.sin(xa) * uo * va, _o * va, Math.cos(xa) * uo * va, vCol, 1, 1.9, true, 1.2, isFrostMob || isPoisonMob);
          });
        } else if (Sa === "fan") {
          audible && Be.playEnemySkillCast();
          (isBoss && isEnraged ? [-0.52, -0.26, 0, 0.26, 0.52] : lv >= 4 ? [-0.4, -0.2, 0, 0.2, 0.4] : [-0.3, 0, 0.3]).forEach((Bt) => {
            let Xt = xn + Bt, mt = 16;
            Cn(D, Y0 + 1.6, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, isFrostMob ? 0x38bdf8 : vCol, 1, 2.4, true, 1.35, isFrostMob);
          });
        } else if (Sa === "flame_spiral") {
          audible && Be.playEnemySkillCast();
          let pa = isBoss ? isEnraged ? 12 : 10 : 8;
          for (let Bt = 0; Bt < pa; Bt++) {
            let Xt = Bt / pa * Math.PI * 2 + ph * 0.7, mt = isBoss ? 14.5 : 13, xa = ta(mt), va = Math.sqrt(Math.max(0.15, mt * mt - xa * xa)) / mt;
            Cn(D, Y0 + 1.5, F, Math.sin(Xt) * va * mt, xa, Math.cos(Xt) * va * mt, isBoss ? 16007006 : vCol, 1, 2.3, true, 1.32);
          }
        } else if (Sa === "slam") {
          audible && Be.playEnemySkillCast();
          let pa = evt.rad || (isBoss ? 6.4 : isTank ? 5.2 : 4.2);
          let isMagmaSlam = bv === "kala_raksasa" || ar === "golem_kawah";
          ka(D, F, pa, isMagmaSlam ? 0xf97316 : vCol);
          wt(D, Y0 + 0.4, F, isFrostMob ? "#38bdf8" : isMagmaSlam ? "#fb923c" : "#f43f5e");
          if (isTank || isBoss) {
            for (let mt = 0; mt < 4; mt++) {
              let xa = mt / 4 * Math.PI * 2 + xn, va = 12.5, ri = _o > 0.14 ? _o * va * 0.85 : 0;
              Cn(D, Y0 + 1.1, F, Math.sin(xa) * va, ri, Math.cos(xa) * va, isMagmaSlam ? 0xf97316 : vCol, 1, 1.9, true, 1.2, isFrostMob);
            }
          }
        } else if (Sa === "earth_fissure") {
          audible && Be.playHammerSlam();
          if (bv === "kala_raksasa" || ar === "golem_kawah") {
            ka(D, F, isBoss ? 5.6 : 4.2, 0xf97316);
            wt(D, Y0 + 0.5, F, "#fb923c");
          }
        } else if (Sa === "ember_jet") {
          audible && Be.playFireBurst();
          wt(D, Y0 + 1.4, F, "#fb923c");
          (isEnraged ? [-0.34, -0.17, 0, 0.17, 0.34] : [-0.24, -0.12, 0, 0.12, 0.24]).forEach((pa) => {
            let Bt = xn + pa, Xt = 18.2;
            Cn(D, Y0 + 1.65, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xf97316, isEnraged ? 2 : 1, 2.35, true, 1.44, false);
          });
        } else if (Sa === "tidal_wave") {
          audible && Be.playEnemySkillCast();
          ka(D, F, 9.0, 0x22d3ee, 0.52);
          wt(D, Y0 + 1.1, F, "#38bdf8");
          let twCnt = isEnraged ? 10 : 8;
          for (let mt = 0; mt < twCnt; mt++) {
            let xa = mt / twCnt * Math.PI * 2 + xn, va = 15.2, ri = ta(va), uc = Math.sqrt(Math.max(0.15, va * va - ri * ri)) / va;
            Cn(D, Y0 + 1.25, F, Math.sin(xa) * uc * va, ri, Math.cos(xa) * uc * va, mt % 2 === 0 ? 0x22d3ee : 0xfbbf24, 1, 2.25, true, 1.32, true);
          }
        } else if (Sa === "meteor") {
          audible && Be.playEnemySkillCast();
        } else if (Sa === "charge") {
          audible && Be.playEnemyCharge();
          wt(D, Y0 + 0.9, F, "#f59e0b");
          if (mob) {
            let pa = Oe - D, Bt = Ke - F, Xt = Math.max(0.01, Math.hypot(pa, Bt)), mt = isBoss ? 20 : 18;
            mob._guestChargeTimer = isBoss ? 0.64 : 0.58;
            mob._guestChargeVelX = pa / Xt * mt;
            mob._guestChargeVelZ = Bt / Xt * mt;
            mob._guestChargeHitDone = false;
            mob._guestChargeDmg = isBoss && isEnraged && lv >= 4 ? 2 : 1;
          }
        } else if (Sa === "blink") {
          audible && Be.playEnemyBlink();
          if (typeof evt.sx === "number" && typeof evt.sz === "number") {
            wt(evt.sx, Vt(evt.sx, evt.sz) + 1.2, evt.sz, "#22d3ee");
          }
          let Bt = Vt(D, F);
          wt(D, Bt + 1.2, F, "#22d3ee");
          let Xt = Oe - D, mt = Qe + 1.15 - (Bt + 1.3), xa = Ke - F, va = Math.atan2(Xt, xa), ri = Math.max(0.01, Math.hypot(Xt, xa)), uc = Math.max(0.01, Math.hypot(Xt, mt, xa)), nw = ri / uc, z3 = mt / uc;
          [-0.2, 0, 0.2].forEach((O3) => {
            let iw = va + O3, O1 = 19;
            Cn(D, Bt + 1.3, F, Math.sin(iw) * nw * O1, z3 * O1, Math.cos(iw) * nw * O1, isPoisonMob ? 0x4ade80 : vCol, 1, 2, true, 1.18, isPoisonMob || isFrostMob);
          });
        } else if (Sa === "homing_spark") {
          audible && Be.playEnemyBlink();
          let pa = isBoss ? 3 : 2;
          for (let Bt = 0; Bt < pa; Bt++) {
            let Xt = xn + (Bt - (pa - 1) / 2) * 0.45, mt = 12.6;
            Cn(D, Y0 + 1.4, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, vCol, 1, 2.8, true, 1.3, isFrostMob, false, { homingTarget: "player", homingTimer: 1.45 });
          }
        } else if (Sa === "shock_nova") {
          audible && Be.playEnemyBlink();
          let pa = isBoss ? isEnraged ? 12 : 9 : 7, Bt = bv === "serpent_demon";
          wt(D, Y0 + 1.2, F, Bt ? "#10b981" : "#38bdf8");
          for (let Xt = 0; Xt < pa; Xt++) {
            let mt = Xt / pa * Math.PI * 2 + ph * 0.5, xa = 14, va = ta(xa), ri = Math.sqrt(Math.max(0.15, xa * xa - va * va)) / xa;
            Cn(D, Y0 + 1.3, F, Math.sin(mt) * ri * xa, va, Math.cos(mt) * ri * xa, Bt ? 1096065 : vCol, 1, 2.2, true, 1.25, Bt || isFrostMob);
          }
        } else if (Sa === "abyss_vortex") {
          audible && Be.playDarkCurse();
          ka(D, F, 6.4, vCol);
          wt(D, Y0 + 1.5, F, "#e11d48");
          let Bt = isEnraged ? 10 : 8;
          for (let Xt = 0; Xt < Bt; Xt++) {
            let mt = Xt / Bt * Math.PI * 2 + xn, xa = 15.5, va = ta(xa), ri = Math.sqrt(Math.max(0.15, xa * xa - va * va)) / xa;
            Cn(D, Y0 + 1.4, F, Math.sin(mt) * ri * xa, va, Math.cos(mt) * ri * xa, vCol, 1, 2.2, true, 1.3);
          }
        } else if (Sa === "venom_barrage") {
          audible && Be.playEnemySkillCast();
          (isBoss ? (isEnraged ? [-0.52, -0.34, -0.17, 0, 0.17, 0.34, 0.52] : [-0.42, -0.21, 0, 0.21, 0.42]) : [-0.26, 0, 0.26]).forEach((Bt) => {
            let Xt = xn + Bt, mt = 16.5;
            Cn(D, Y0 + 1.4, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, isPoisonMob ? 0x4ade80 : vCol, 1, 2.5, true, 1.32, true, false, { homingTarget: "player", homingTimer: isBoss ? 1 : 0.7 });
          });
        } else if (Sa === "inferno_ring") {
          audible && Be.playFireBurst();
          let Xt = isEnraged ? 12 : 8;
          for (let mt = 0; mt < Xt; mt++) {
            let xa = mt / Xt * Math.PI * 2 + xn, va = 15, ri = ta(va), uc = Math.sqrt(Math.max(0.15, va * va - ri * ri)) / va;
            Cn(D, Y0 + 1.6, F, Math.sin(xa) * uc * va, ri, Math.cos(xa) * uc * va, 16347926, 1, 2.2, true, 1.35);
          }
        } else if (Sa === "root_quake") {
          audible && Be.playHammerSlam();
          ka(D, F, 7.2, 2278750);
          wt(D, Y0 + 0.8, F, "#4ade80");
        } else if (Sa === "blizzard_nova") {
          audible && Be.playEnemySkillCast();
          ka(D, F, isBoss ? 7.6 : 5.4, 3718648);
          wt(D, Y0 + 1.4, F, "#bae6fd");
          let pa = isBoss ? (isEnraged ? 12 : 9) : 6;
          for (let Bt = 0; Bt < pa; Bt++) {
            let Xt = Bt / pa * Math.PI * 2 + ph * 0.4, mt = 14.2;
            Cn(D, Y0 + 1.4, F, Math.sin(Xt) * mt, ta(mt), Math.cos(Xt) * mt, vCol, 1, 2.4, true, 1.3, true);
          }
        } else if (Sa === "glacial_breath") {
          audible && Be.playDragonBreath();
          [-0.36, -0.18, 0, 0.18, 0.36].forEach((pa) => {
            let Bt = xn + pa, Xt = 17.5;
            Cn(D, Y0 + 1.65, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 8246268, isEnraged ? 2 : 1, 2.3, true, 1.42, true);
          });
        } else if (Sa === "glacier_spire") {
          audible && Be.playHammerSlam();
          ka(D, F, 6.2, 0x38bdf8, 0.44);
          wt(D, Y0 + 1.2, F, "#38bdf8");
          [-0.24, 0.24].forEach((pa) => {
            let Bt = xn + pa, Xt = 17.8;
            Cn(D, Y0 + 1.55, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xf43f5e, 1, 2.25, true, 1.32, true);
          });
        } else if (Sa === "garuda_gale") {
          audible && Be.playSkyJudgement();
          ka(D, F, 7.6, 0xfbbf24, 0.46);
          wt(D, Y0 + 1.6, F, "#fbbf24");
          (isEnraged ? [-0.46, -0.23, 0, 0.23, 0.46] : [-0.34, -0.17, 0, 0.17, 0.34]).forEach((pa) => {
            let Bt = xn + pa, Xt = 19.2;
            Cn(D, Y0 + 1.75, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xfbbf24, isEnraged ? 2 : 1, 2.25, true, 1.4, false, false, { isPiercing: true, scaleZ: 2.1 });
          });
        } else if (Sa === "garuda_dive") {
          audible && Be.playDash();
          ka(D, F, 6.4, 0xf43f5e, 0.44);
          wt(D, Y0 + 1.4, F, "#fbbf24");
          [-0.26, 0.26].forEach((pa) => {
            let Bt = xn + pa, Xt = 18.6;
            Cn(D, Y0 + 1.65, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xf43f5e, 1, 2.15, true, 1.34);
          });
        } else if (Sa === "aether_spear") {
          audible && Be.playEnemyBlink();
          (isBoss && isEnraged ? [-0.32, -0.16, 0, 0.16, 0.32] : [-0.2, 0, 0.2]).forEach((Bt) => {
            let Xt = xn + Bt, mt = 20.5;
            Cn(D, Y0 + 1.7, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, vCol, isBoss && isEnraged ? 2 : 1, 2.2, true, 1.38, false, false, { isPiercing: true, scaleZ: 2.2 });
          });
        } else if (Sa === "sky_beam") {
          audible && Be.playDarkCurse();
          ka(D, F, isBoss ? 7.8 : 5.2, vCol);
        }
      }
    }, applyPvpHitEffect: (evt) => {
      if (!evt) return;
      if (evt.targetId === Qt.current) {
        if (typeof evt.targetShieldHp === "number") {
          shieldHp = Math.max(0, Math.round(evt.targetShieldHp));
          if (typeof evt.targetShieldMaxHp === "number" && evt.targetShieldMaxHp > 0) shieldMaxHp = Math.max(shieldMaxHp, Math.round(evt.targetShieldMaxHp));
        }
        if (evt.shieldBroken) {
          _breakShield("broken", false);
          if ((evt.damage || 0) > 0) {
            Zi = Math.max(Zi, 0.22);
            xi = Math.max(xi, 0.28);
            $y(40);
            wt(le, _t + 1.1, ce, "#f43f5e");
            il(`-${evt.damage}`, le, _t + 2.0, ce, "#f43f5e", evt.damage >= 80);
          }
        } else if (evt.blocked) {
          shieldFlashTimer = 0.16;
          Be.playEquip();
          wt(le, _t + 1.2, ce, "#fbbf24");
          il(evt.shieldAbsorbed ? `-${evt.shieldAbsorbed} PERISAI` : "TERTAHAN!", le, _t + 2.2, ce, "#fbbf24", true);
        } else {
          Zi = Math.max(Zi, 0.22);
          xi = evt.damage >= 90 ? 0.36 : 0.2;
          $y(evt.damage >= 90 ? 55 : 28);
          Be.playHit();
          if (so <= 0) {
            le += (evt.dirX || 0) * 1.35;
            ce += (evt.dirZ || 0) * 1.35;
            let dd = Math.hypot(le, ce);
            if (dd > 23.2) { le *= 23.2 / dd; ce *= 23.2 / dd; }
          }
          if (evt.stunSec > 0) so = Math.max(so, Math.min(1.2, evt.stunSec));
          wt(le, _t + 1.1, ce, "#f43f5e");
          il(`-${evt.damage}`, le, _t + 2.2, ce, "#f43f5e", evt.damage >= 80);
        }
      } else {
        let rp = At.get(evt.targetId);
        if (rp) {
          rp.hitFlashTimer = 0.24;
          if (typeof evt.targetShieldHp === "number") rp.remoteShieldHp = Math.max(0, Math.round(evt.targetShieldHp));
          if (typeof evt.targetShieldMaxHp === "number" && evt.targetShieldMaxHp > 0) rp.remoteShieldMaxHp = Math.max(rp.remoteShieldMaxHp || 0, Math.round(evt.targetShieldMaxHp));
          if (evt.shieldBroken) {
            rp.remoteShieldTimer = 0;
            rp.remoteShieldHp = 0;
            rp.remoteShieldOverride = "broken";
            rp.remoteShieldOverrideTimer = 0.45;
            if (rp.hero && rp.hero.shieldDomeMesh) rp.hero.shieldDomeMesh.visible = false;
            ka(rp.root.position.x, rp.root.position.z, 3.4, 0xf43f5e, 0.34);
            _spawnArcaneBurstTrails(rp.root.position.x, rp.root.position.y + 1.05, rp.root.position.z, 0xfbbf24, It ? 3 : 5, 2.0, 1.25);
            wt(rp.root.position.x, rp.root.position.y + 1.2, rp.root.position.z, "#fb7185");
            Be.playHammerSlam();
            il("PERISAI PECAH!", rp.root.position.x, rp.root.position.y + 2.35, rp.root.position.z, "#fb7185", true);
            if ((evt.damage || 0) > 0) il(`-${evt.damage}`, rp.root.position.x, rp.root.position.y + 1.95, rp.root.position.z, "#fde047", evt.damage >= 80);
          } else if (evt.blocked) {
            rp.remoteShieldFlash = 0.16;
            wt(rp.root.position.x, rp.root.position.y + 1.2, rp.root.position.z, "#fbbf24");
            il(evt.shieldAbsorbed ? `-${evt.shieldAbsorbed} PERISAI` : "TERTAHAN", rp.root.position.x, rp.root.position.y + 2.3, rp.root.position.z, "#fbbf24", false);
          } else {
            wt(rp.root.position.x, rp.root.position.y + 1.2, rp.root.position.z, "#fb7185");
            il(`-${evt.damage}`, rp.root.position.x, rp.root.position.y + 2.3, rp.root.position.z, "#fde047", evt.damage >= 80);
          }
        }
      }
    } };
    const _playerInputRig = createPlayerInputAndCamera({
      domElement: Nt.domElement,
      container: ze,
      camera: He,
      renderer: Nt,
      getFovForAspect: ot,
      getStatus: () => $.current,
      keys: Is,
      cameraState: {
        getYaw: () => Ls,
        setYaw: (val) => {
          Ls = val;
        },
        getPitch: () => yu,
        setPitch: (val) => {
          yu = val;
        },
        getDistance: () => rc,
        setDistance: (val) => {
          rc = val;
        }
      },
      actions: {
        onJump: P1,
        onDash: k1,
        onWeaponSkill: D1,
        onSkill: N1,
        onShield: H1,
        onUlti: US,
        onAttack: Hh,
        onInteract: _onInteract
      },
      getCameraSensitivity: () => camSensRef.current,
      onWebglStateChange: (lost, fallback) => at.current.onWebglStateChange(lost, fallback)
    });
    const _emitEventMsg = (msg) => at.current.onEventMessage(msg);
    const _emitVoidFall = () => lc(0, 0, 160);
    const _pmCtx = {
      isMenuOrbit: false,
      canControl: false,
      elapsed: 0,
      biomeId: zt.biomeId,
      joyX: 0,
      joyZ: 0,
      keys: Is,
      cameraSensitivity: 1,
      x: 0,
      y: 0,
      z: 0,
      yaw: 0,
      velY: 0,
      vx: 0,
      vz: 0,
      grounded: true,
      coyoteTimer: 0,
      iceVelX: 0,
      iceVelZ: 0,
      camYaw: 0,
      camPitch: 0.46,
      camDist: 12.6,
      stunTimer: 0,
      dashTimer: 0,
      onIce: false,
      slowTimer: 0,
      chilledTimer: 0,
      bogTimer: 0,
      sprintBoostTimer: 0,
      dragonFlightTimer: 0,
      tornadoFlightTimer: 0,
      baseMoveSpeed: 9,
      heroSpeedBonusMult: 1,
      colliders: _cachedColliders,
      destroyedObstacles: Ft,
      activePointers: 0,
      lastManualOrbitTime: 0,
      spawnSparks: wt,
      spawnFloatingText: il,
      onEventMessage: _emitEventMsg,
      onVoidFallDamage: _emitVoidFall
    };
    const _animCfg = {
      elapsed: 0,
      speed: 0,
      grounded: true,
      velY: 0,
      groundOffset: 0,
      isDragonFlight: false,
      isTornadoFlight: false,
      isAttacking: false,
      isCasting: false,
      activeWeapon: Re.current,
      skillCooldownRatio: 0,
      skillReady: true
    };
    const _camUpdateCfg = {
      x: 0,
      y: 0,
      z: 0,
      biomeId: zt.biomeId,
      camYaw: 0,
      camPitch: 0.46,
      camDist: 12.6,
      isDragonFlight: false,
      isTornadoFlight: false,
      shake: 0,
      colliders: _cachedColliders,
      destroyedObstacles: Ft,
      springArmState: _camSpringArm
    };
    let Rd = 0, B1 = false, $S = 0, ew = 0, h0 = 0, tw = 0, U1 = 1 / 60, aw = new fm(), _frameIdx = 0, _simTick = 0, _lastMenuRender = 0, _lastRenderTime = 0, _tabHidden = typeof document < "u" && document.hidden, _AaPool = /* @__PURE__ */ new Set(), _YnPool = /* @__PURE__ */ new Map(), _QnPool = /* @__PURE__ */ new Set(), _dnPool = /* @__PURE__ */ new Set(), _meleeSlots = [], _ringSlots = [], _minionSlots = [], _emptyPopups = Object.freeze([]), _compactEnemyPool = [], _compactEnemyOut = [], _remoteSummonPool = { g: [], t: [], u: [], f: [], v: [], b: [] }, _remoteSummonFactories = { g: LL, t: IL, u: HL, f: createFireTornadoVisual, v: createAbyssVortexVisual, b: kL }, _reviveCirclePool = [], _localSummonPool = Array.from({ length: 10 }, () => ({ k: "u", x: 0, y: 0, z: 0, yaw: 0, s: 1 })), _localSummonsOut = [], _moveSyncPayload = { x: 0, y: 0, z: 0, yaw: 0, vx: 0, vz: 0, shieldActive: false, shieldHp: 0, shieldMaxHp: 0, shieldSec: 0, fortifyActive: false, flying: false, flightKind: "none", dragonPitch: 0, dragonBreathing: false, attacking: false, summons: _localSummonsOut }, _coopAlivePlayers = Array.from({ length: 4 }, () => ({ id: "", x: 0, y: 0, z: 0, isLocal: false })), _coopAliveCount = 0, _targetOut = { targetX: 0, targetY: 0, targetZ: 0, targetDist: 0, targetKind: "player", targetIndex: -1, targetPlayerId: "", isLocalPlayer: true }, _suspendLoop = () => {
      _tabHidden = true;
      if (Rd) {
        cancelAnimationFrame(Rd);
        clearTimeout(Rd);
        Rd = 0;
      }
    }, _resumeLoop = () => {
      if (B1 || (typeof document < "u" && document.hidden)) return;
      _tabHidden = false;
      aw.getDelta();
      h0 = 0;
      let nowMs = performance.now();
      _lastMenuRender = nowMs;
      _lastRenderTime = nowMs;
      if (!Rd) z1();
    }, _onVis = () => {
      document.hidden ? _suspendLoop() : _resumeLoop();
    };
    document.addEventListener("visibilitychange", _onVis);
    window.addEventListener("pagehide", _suspendLoop);
    window.addEventListener("pageshow", _resumeLoop);
    function B3(v) {
      let oe = Nt.getContext(), we = oe.fenceSync(oe.SYNC_GPU_COMMANDS_COMPLETE, 0);
      oe.flush();
      let gt = () => {
        if (B1) {
          we && oe.deleteSync(we);
          return;
        }
        (we && oe.getSyncParameter(we, oe.SYNC_STATUS)) === oe.UNSIGNALED ? Rd = window.setTimeout(gt, 5) : (we && oe.deleteSync(we), Rd = window.setTimeout(v, 80));
      };
      Rd = window.setTimeout(gt, 5);
    }
    let U3 = (v) => {
      tw += v;
      let oe = tw, we = $.current, gt = ie.current && we === "playing", _e = we === "playing" && !gt && !qt.current, pt = we === "menu" || we === "briefing", Fe = cn[fe.current], vt = Sn[de.current], ft = W.current, De = pe.current, bt = di[Se.current] || di.ember_fox, et = Fe.biomeId;
      if (Ki) {
        if (performance.now() > Ki.expiresAt) Ki = null;
        else if (_e) {
          let r = Ki.type;
          r === "attack" && ac <= 0 ? (Ki = null, Hh()) : r === "dash" && ol <= 0 && js <= 0 ? (Ki = null, k1()) : r === "jump" && (ni || $l > 0) ? (Ki = null, P1()) : r === "weapon_skill" && fu <= 0 ? (Ki = null, D1()) : r === "skill" && hu <= 0 ? (Ki = null, N1()) : r === "shield" && pu <= 0 && (Ki = null, H1());
        }
      }
      if (_e) {
        C1 += v;
        let r = tc ? 2.4 : 1;
        let roleManaMult = 1 + (W.current?.coopManaRegenBonus || 0);
        un = Math.min(As, un + (3.2 + De.manaRegenPerSec) * roleManaMult * r * v);
      }
      for (let r = Ql.length - 1; r >= 0; r--) {
        let G = Ql[r];
        G.life -= v, G.y += G.vy * v, G.vy *= Math.exp(-3.2 * v), G.life <= 0 && Ql.splice(r, 1);
      }
      if (et === "frost_peaks" && _e) c0 -= v, c0 <= 0 && (is = !is, c0 = is ? 9.5 : 22, is && at.current.onEventMessage("BADAI SALJU! Berlindung di dekat Api Unggun atau aktifkan Perisai!")), Td = EL(et, le, ce), mu = ni && uS(et, le, ce), tc = false, Td ? (Qs = 0, u0 += v, u0 >= 0.75 && (u0 = 0, un = Math.min(As, un + 5), Ge.current && (at.current.onHealPickup(24), il("+24 HANGAT", le, _t + 2, ce, "#fb923c")))) : is && oo <= 0 && (Qs = Math.max(Qs, 1.1));
      else if (et === "sky_throne" && _e) {
        is = false, mu = false, Td = false, tc = false;
        for (let r of ld[et]) {
          let G = Math.hypot(le - r.x, ce - r.z);
          r.kind === "wind_pad" && G <= r.radius && _t <= Vt(r.x, r.z) + 1.8 && Vn < 10 ? (Vn = 16.5, ni = false, $l = 0, ts = Math.max(ts, 2.2), Be.playJump(), wt(le, _t + 0.5, ce, "#38bdf8"), il("DORONGAN ANGIN!", le, _t + 2.1, ce, "#38bdf8")) : r.kind === "aether_altar" && G <= r.radius && (tc = true);
        }
      } else is = false, mu = false, Td = false, tc = false;
      if (ne.floatingMonoliths.forEach((r, G) => {
        r.position.y = 14.5 + G % 2 * 3 + Math.sin(oe * 0.9 + G) * 0.75, r.rotation.y += v * 0.18;
      }), ne.waterMesh) {
        let r = ne.waterMesh.material;
        r.emissiveIntensity = 0.28 + Math.sin(oe * 2) * 0.1;
      }
      ne.campfireFlames.forEach((r, G) => {
        let J = 0.88 + Math.sin(oe * 14 + G * 2.1) * 0.18;
        r.scale.set(J, 0.9 + J * 0.2, J);
      }), ne.windPadRings.forEach((r, G) => {
        r.rotation.z += v * (2.6 + G % 2 * 0.6);
      }), ne.altarPrisms.forEach((r, G) => {
        r.rotation.y += v * 1.8, r.position.y = 1.65 + Math.sin(oe * 2.4 + G) * 0.22;
      }), ne.cloudSeaRings.forEach((r, G) => {
        r.rotation.z += v * (G % 2 === 0 ? 0.04 : -0.03);
      }), ne.windWaystones.forEach((r) => {
        r.cooldown = Math.max(0, r.cooldown - v), r.ringMesh.rotation.y += v * (r.cooldown > 0 ? 0.5 : 2.5), r.ringMesh.visible = r.cooldown <= 0, _e && r.cooldown <= 0 && Math.hypot(le - r.x, ce - r.z) < (Tn > 0 || ii > 0 ? 3.2 : 2.1) && (r.cooldown = 8, ts = Math.max(ts, 3.6), Be.playSkillVolley(), wt(r.x, Vt(r.x, r.z) + 1.2, r.z, "#22d3ee"), at.current.onEventMessage("Batu Angin aktif! Kecepatan gerak meningkat!"));
      });
      let Me = De.skillHasteMult * (tc ? 1.25 : 1);
      ultiCooldown = Math.max(0, ultiCooldown - v);
      fortifyTimer = Math.max(0, fortifyTimer - v);
      sealPromptThrottle = Math.max(0, sealPromptThrottle - v);
      if (bladeTempestTimer > 0 && _e) {
        bladeTempestTimer = Math.max(0, bladeTempestTimer - v);
        bladeTempestTick -= v;
        y.bodyGroup.rotation.y += v * 16;
        if (bladeTempestTick <= 0) {
          bladeTempestTick = 0.22;
          Be.playSwordSlash();
          ka(le, ce, 5.2, 0x06b6d4, 0.25);
          _checkSealHit(le, ce, 4.8);
          let bDmg = Math.max(2, Math.round(2.4 * ft.ultiDamageMult));
          let baseA = oe * 3.5;
          for (let k = 0; k < 4; k++) {
            let ang = baseA + k * (Math.PI * 0.5);
            Cn(le + Math.sin(ang) * 0.9, _t + 1.1, ce + Math.cos(ang) * 0.9, Math.sin(ang) * 27, 0, Math.cos(ang) * 27, 0x06b6d4, bDmg, 0.55, false, 1.9, false, false, { isPiercing: true, scaleY: 0.3, scaleZ: 2.1, grantUlti: false });
          }
          _isDuelOnline() && _hitDuelOpponent(le, ce, 4.8, bDmg, "ulti", 0, false);
          he.forEach((Q) => {
            if (Q.defeated || (Q.flightY || 0) > 3.2) return;
            let dx = Q.root.position.x - le, dz = Q.root.position.z - ce, dd = Math.hypot(dx, dz);
            dd <= 4.8 + (Q.isBoss ? 0.6 : 0) && en(Q, bDmg, dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 7.5, false);
          });
          Tt.forEach((Q) => {
            if (!Q.active) return;
            let dx = Q.root.position.x - le, dz = Q.root.position.z - ce, dd = Math.hypot(dx, dz);
            dd <= 4.8 && _n(Q, bDmg, dx / Math.max(0.01, dd), dz / Math.max(0.01, dd), 7.5, false);
          });
        }
      } else if (!_e) {
        bladeTempestTimer = 0;
      }
      if (At.size > 0 && we === "playing" && !gt) {
        let mobileTrim = It || nt.current === "low";
        At.forEach((rp) => {
          if (rp.remoteHammerQuakeTimer > 0) {
            rp.remoteHammerQuakeTimer = Math.max(0, rp.remoteHammerQuakeTimer - v);
            if (rp.remoteHammerQuakeTimer === 0) {
              let qx = St.clamp(rp.remoteHammerQuakeX + rp.remoteHammerQuakeDirX * 1.9, -tt + 1.5, tt - 1.5);
              let qz = St.clamp(rp.remoteHammerQuakeZ + rp.remoteHammerQuakeDirZ * 1.9, -tt + 1.5, tt - 1.5);
              let qy = Vt(qx, qz);
              ka(qx, qz, 6.2, 16096779, 0.45);
              ka(qx, qz, 3.6, 16707722, 0.34);
              wt(qx, qy + 0.85, qz, "#f59e0b", 10);
              if (Math.hypot(qx - le, qz - ce) < 34) Be.playHammerSlam();
              let pCount = mobileTrim ? 2 : 3;
              for (let k = 0; k < pCount; k++) {
                let dK = 2.4 + k * 2.55;
                let px = rp.remoteHammerQuakeX + rp.remoteHammerQuakeDirX * dK;
                let pz = rp.remoteHammerQuakeZ + rp.remoteHammerQuakeDirZ * dK;
                _spawnPillar(px, pz, k === 2 ? 15680580 : 16347926, 0.66 + k * 0.08, 1.2, 0.88);
                ka(px, pz, 2.7, 16347926, 0.32);
              }
            }
          }
          if (rp.remoteBowRainTimer > 0) {
            rp.remoteBowRainTimer = Math.max(0, rp.remoteBowRainTimer - v);
            rp.remoteBowRainTick -= v;
            if (rp.remoteBowRainTick <= 0 && rp.remoteBowRainTimer > 0) {
              rp.remoteBowRainTick = mobileTrim ? 0.14 : 0.1;
              let ang = Math.random() * Math.PI * 2, rad = Math.sqrt(Math.random()) * 5.0;
              let ax = St.clamp(rp.remoteBowRainX + Math.cos(ang) * rad, -tt + 1.5, tt - 1.5);
              let az = St.clamp(rp.remoteBowRainZ + Math.sin(ang) * rad, -tt + 1.5, tt - 1.5);
              let ay = Vt(ax, az) + 17.0 + Math.random() * 3.0;
              kh(ax, ay, az, (Math.random() - 0.5) * 2.0, -30, (Math.random() - 0.5) * 2.0, 0, 1.0, { visualOnly: true, gravity: 10, tipHex: 3462041, fletchHex: 7268279, scale: 1.08 });
            }
          }
          if (rp.remoteBladeTempestTimer > 0) {
            rp.remoteBladeTempestTimer = Math.max(0, rp.remoteBladeTempestTimer - v);
            rp.remoteBladeTempestTick -= v;
            if (rp.remoteBladeTempestTick <= 0 && rp.remoteBladeTempestTimer > 0) {
              rp.remoteBladeTempestTick = mobileTrim ? 0.32 : 0.26;
              let bx = rp.root.position.x, by = rp.root.position.y, bz = rp.root.position.z;
              ka(bx, bz, 4.9, 0x06b6d4, 0.25);
              let bCount = mobileTrim ? 2 : 4;
              let baseA = oe * 3.5;
              for (let k = 0; k < bCount; k++) {
                let ang = baseA + k * ((Math.PI * 2) / bCount);
                Cn(bx + Math.sin(ang) * 0.9, by + 1.1, bz + Math.cos(ang) * 0.9, Math.sin(ang) * 27, 0, Math.cos(ang) * 27, 0x06b6d4, 0, 0.5, false, 1.85, false, false, { visualOnly: true, isPiercing: true, scaleY: 0.3, scaleZ: 2.0 });
              }
            }
          }
        });
      }
      let _hadShield = oo > 0 && shieldHp > 0;
      shieldFlashTimer = Math.max(0, shieldFlashTimer - v);
      if (ol = Math.max(0, ol - v), fu = Math.max(0, fu - v * Me), hu = Math.max(0, hu - v * Me), pu = Math.max(0, pu - v * Me), ts = Math.max(0, ts - v), oo = Math.max(0, oo - v), _hadShield && (oo <= 0 || shieldHp <= 0) && _breakShield(shieldHp <= 0 ? "broken" : "expired"), so = Math.max(0, so - v), ns = Math.max(0, ns - v), Qs = Math.max(0, Qs - v), _e && (oo <= 0 || shieldHp <= 0) ? (as > 0 && (as = Math.max(0, as - v), Ch -= v, Ch <= 0 && (Ch = 0.9, wt(le, _t + 1, ce, "#10b981"), at.current.onDamageTaken(36))), Bo > 0 && (Bo = Math.max(0, Bo - v), Rh -= v, Rh <= 0 && (Rh = 0.85, wt(le, _t + 1, ce, "#f97316"), at.current.onDamageTaken(42)))) : oo > 0 && shieldHp > 0 && (as = 0, so = 0, Bo = 0, ns = 0), de.current !== "dragon_tamer" ? Tn = 0 : _e && Tn > 0 && (Tn = Math.max(0, Tn - v), Tn === 0 && (d0 = false, Vn = -1.2)), de.current !== "mage" ? ii = 0 : _e && ii > 0 && (ii = Math.max(0, ii - v), ii === 0 && (Vn = -1.2)), sl = Math.max(0, sl - v), ac = Math.max(0, ac - v), _d > 0 && (_d = Math.max(0, _d - v), _d === 0 && (Lh = 0)), rl = Math.max(0, rl - v), wo = Math.max(0, wo - v), wo === 0 && (oi = "none"), Sh = Math.max(0, Sh - v), Sd > 0 && _e && (Sd = Math.max(0, Sd - v), Sd === 0)) {
        let r = St.clamp(le + b1 * 1.9, -tt + 1.5, tt - 1.5), G = St.clamp(ce + M1 * 1.9, -tt + 1.5, tt - 1.5), J = Vt(r, G);
        _triggerImpactFeel(0.4, 0.038), Be.playHammerSlam(), ka(r, G, 6.4, 16096779), ka(r, G, 3.8, 16707722), wt(r, J + 0.85, G, "#f59e0b"), _checkSealHit(r, G, 6.4), Jn.forEach((Q) => {
          !Q.active || !Q.isEnemy || Math.hypot(Q.mesh.position.x - r, Q.mesh.position.z - G) < 6.4 && (Q.active = false, Q.mesh.visible = false);
        }), _isDuelOnline() && _hitDuelOpponent(r, G, 6.4, E1, "weapon_skill", 0.75, false), he.forEach((Q) => {
          if (Q.defeated) return;
          let B = Q.root.position.x - r, ge = Q.root.position.z - G, D = Math.hypot(B, ge);
          D <= 6.4 + (Q.isBoss ? 0.6 : 0) && (!Q.isBoss && Q.pendingSkill && (Q.pendingSkill = null, Q.telegraphMesh.visible = false, Q.dirTelegraphGroup && (Q.dirTelegraphGroup.visible = false)), Uo(Q, 2.2), en(Q, E1, B / Math.max(0.01, D), ge / Math.max(0.01, D), 14.5, false));
        }), Tt.forEach((Q) => {
          if (!Q.active) return;
          let B = Q.root.position.x - r, ge = Q.root.position.z - G, D = Math.hypot(B, ge);
          D <= 6.4 && _n(Q, E1, B / Math.max(0.01, D), ge / Math.max(0.01, D), 14, false);
        });
        for (let Q = 0; Q < 3; Q++) {
          let B = 2.4 + Q * 2.55, ge = St.clamp(le + b1 * B, -tt + 1.5, tt - 1.5), D = St.clamp(ce + M1 * B, -tt + 1.5, tt - 1.5), F = Vt(ge, D), it = L[Q];
          it.life = 0.66 + Q * 0.1, it.mat.color.setHex(Q === 2 ? 15680580 : 16347926), it.mesh.position.set(ge, F + 10, D), it.mesh.scale.setScalar(1.22), it.mesh.visible = true, it.mat.opacity = 0.88, ka(ge, D, 2.8, 16347926), wt(ge, F + 1, D, "#f97316");
        }
      }
      if (a0 && _e) if (br.rotation.z += v * 1.4, bh > 0) {
        bh = Math.max(0, bh - v);
        let r = 0.92 + Math.sin(oe * 18) * 0.08;
        if (br.scale.setScalar(r), bh === 0 && !v1) {
          v1 = true;
          let G = Vt(i0, o0);
          Be.playBowShoot(true), wt(i0, G + 16.5, o0, "#fef08a");
        }
      } else {
        for (Mh = Math.max(0, Mh - v), n0 -= v, y1.opacity = Math.min(0.78, Mh * 0.9); Eh > 0 && n0 <= 0; ) {
          n0 += 0.068, Eh -= 1;
          let r = Math.random() * Math.PI * 2, G = Math.sqrt(Math.random()) * 5.2, J = St.clamp(i0 + Math.cos(r) * G, -tt + 1.5, tt - 1.5), Q = St.clamp(o0 + Math.sin(r) * G, -tt + 1.5, tt - 1.5), ge = Vt(J, Q) + 17.5 + Math.random() * 3.5;
          kh(J + (Math.random() - 0.5) * 0.9, ge, Q + (Math.random() - 0.5) * 0.9, (Math.random() - 0.5) * 2.4, -29 - Math.random() * 5, (Math.random() - 0.5) * 2.4, AS, 1.1, { isPiercing: false, grantUlti: false, gravity: 10, tipHex: Eh % 3 === 0 ? 16498468 : 3462041, fletchHex: 7268279, scale: 1.12 });
        }
        Mh <= 0 && Eh <= 0 && (a0 = false, br.visible = false);
      }
      if (ic > 0) {
        ic = Math.max(0, ic - v);
        let r = ic > 0 ? f0 : Re.current;
        Object.keys(y.weaponMeshes).forEach((G) => {
          y.weaponMeshes[G].visible = G === r;
        });
      }
      if (Zi = Math.max(0, Zi - v), sc > 0 && (sc = Math.max(0, sc - v), sc === 0 && (oc = 0)), oo > 0 && shieldHp > 0) {
        let _shRatio = shieldHp / Math.max(1, shieldMaxHp);
        let _lowSh = _shRatio <= 0.3 || oo <= 1.2;
        y.shieldDomeMesh.visible = true;
        y.shieldDomeMesh.rotation.y += v * (_lowSh ? 3.2 : 1.4);
        y.shieldDomeMesh.scale.setScalar(shieldFlashTimer > 0 ? 1.07 : _lowSh ? 0.96 + Math.sin(oe * 20) * 0.045 : 1 + Math.sin(oe * 7) * 0.02);
        y.shieldDomeMaterial.color.setHex(shieldFlashTimer > 0 ? 0xfffbeb : _shRatio <= 0.3 ? 0xf43f5e : _shRatio <= 0.6 ? 0xf97316 : 0xfbbf24);
        y.shieldDomeMaterial.opacity = shieldFlashTimer > 0 ? 0.56 : _lowSh ? 0.16 + Math.abs(Math.sin(oe * 18)) * 0.28 : 0.18 + _shRatio * 0.16 + Math.sin(oe * 8) * 0.05;
      } else {
        y.shieldDomeMesh.visible = false;
      }
      if (so > 0 && _e) {
        y.rootTrapGroup.visible = true, y.rootTrapGroup.rotation.y = Math.sin(oe * 7) * 0.08;
        let r = 1 + Math.sin(oe * 10) * 0.05;
        y.rootTrapGroup.scale.set(r, 1, r);
      } else y.rootTrapGroup.visible = false;
      _pmCtx.isMenuOrbit = pt;
      _pmCtx.canControl = _e;
      _pmCtx.elapsed = oe;
      _pmCtx.biomeId = et;
      _pmCtx.joyX = A1;
      _pmCtx.joyZ = L1;
      _pmCtx.cameraSensitivity = camSensRef.current;
      _pmCtx.x = le;
      _pmCtx.y = _t;
      _pmCtx.z = ce;
      _pmCtx.yaw = Jt;
      _pmCtx.velY = Vn;
      _pmCtx.vx = kS;
      _pmCtx.vz = HS;
      _pmCtx.grounded = ni;
      _pmCtx.coyoteTimer = $l;
      _pmCtx.iceVelX = gu;
      _pmCtx.iceVelZ = xu;
      _pmCtx.camYaw = Ls;
      _pmCtx.camPitch = yu;
      _pmCtx.camDist = rc;
      _pmCtx.stunTimer = so;
      _pmCtx.dashTimer = js;
      _pmCtx.onIce = mu;
      _pmCtx.slowTimer = ns;
      _pmCtx.chilledTimer = Bo;
      _pmCtx.bogTimer = Qs;
      _pmCtx.sprintBoostTimer = ts;
      _pmCtx.dragonFlightTimer = Tn;
      _pmCtx.tornadoFlightTimer = ii;
      _pmCtx.baseMoveSpeed = ft.moveSpeed;
      _pmCtx.heroSpeedBonusMult = De.heroSpeedBonusMult;
      _pmCtx.colliders = _cachedColliders;
      _pmCtx.activePointers = _playerInputRig.getActivePointerCount();
      _pmCtx.lastManualOrbitTime = _playerInputRig.getLastManualOrbitTime();
      const _pmRes = stepPlayerMovement(_pmCtx, v);
      le = _pmCtx.x;
      _t = _pmCtx.y;
      ce = _pmCtx.z;
      if (_isDuelOnline()) {
        let _duelR = Math.hypot(le, ce);
        if (_duelR > 23.2) {
          le *= 23.2 / _duelR;
          ce *= 23.2 / _duelR;
        }
      }
      Jt = _pmCtx.yaw;
      Vn = _pmCtx.velY;
      kS = _pmCtx.vx;
      HS = _pmCtx.vz;
      ni = _pmCtx.grounded;
      $l = _pmCtx.coyoteTimer;
      gu = _pmCtx.iceVelX;
      xu = _pmCtx.iceVelZ;
      Ls = _pmCtx.camYaw;
      yu = _pmCtx.camPitch;
      rc = _pmCtx.camDist;
      js = _pmCtx.dashTimer;
      let ye = _pmRes.inputMag, Xe = _pmRes.appliedSpeed, ua = _pmRes.groundHeight, ya = _pmRes.isDragonFlight, Oa = _pmRes.isTornadoFlight;
      if (y.root.position.set(le, _t, ce), y.root.rotation.y = Jt, y.bodyGroup.visible = Zi > 0 ? Math.floor(Zi * 16) % 2 === 0 : true, y.witchWingsGroup.visible = Oa, ya) {
        ve.root.visible = true, ve.root.position.set(le, _t - 0.46, ce), ve.root.rotation.y = Jt;
        let r = Xe > 1.5 ? 11.5 : 8.2, G = Xe > 1.5 ? 0.56 : 0.42, J = Math.sin(oe * r) * G;
        ve.leftWingPivot.rotation.z = J;
        ve.rightWingPivot.rotation.z = -J;
        ve.bodyGroup.rotation.x = St.damp(ve.bodyGroup.rotation.x, Xe > 1.5 ? 0.1 : -0.04, 8, v);
        ve.tailGroup.rotation.y = Math.sin(oe * 4.8) * 0.24;
        ve.tailGroup.rotation.x = Math.cos(oe * 3.6) * 0.1;
        let tgtNeckPitch = (sl > 0 ? dragonAimPitch * 0.42 : 0) + Math.sin(oe * 3.8) * 0.04;
        let tgtHeadPitch = sl > 0 ? dragonAimPitch * 0.58 : 0;
        if (ve.neckGroup) ve.neckGroup.rotation.x = St.damp(ve.neckGroup.rotation.x, tgtNeckPitch, 14, v);
        if (ve.headGroup) ve.headGroup.rotation.x = St.damp(ve.headGroup.rotation.x, tgtHeadPitch, 14, v);
        ve.jawPivot.rotation.x = sl > 0 ? 0.54 : 0.08 + Math.sin(oe * 3) * 0.04;
        ve.emberLight.intensity = sl > 0 ? 3.5 : 2.1;
        if (sl > 0) {
          let brRatio = Math.min(1, sl / Math.max(0.15, dragonBreathMaxDur));
          ve.breathConeMesh.visible = true;
          let Q = 0.84 + Math.sin(oe * 38) * 0.16;
          ve.breathConeMesh.scale.set(Q, Q * 1.08, Q);
          ve.breathConeMat.opacity = Math.min(0.84, brRatio * 0.84);
          if (ve.jawEmberMesh) {
            ve.jawEmberMesh.visible = true;
            ve.jawEmberMesh.scale.setScalar(0.9 + Math.sin(oe * 32) * 0.22);
            if (ve.jawEmberMat) ve.jawEmberMat.opacity = Math.min(0.92, brRatio * 0.92);
          }
        } else {
          ve.breathConeMesh.visible = false;
          if (ve.jawEmberMesh) ve.jawEmberMesh.visible = false;
        }
        Ah += v, Ah >= 0.72 && (Ah = 0, Be.playDragonWing());
      } else {
        ve.root.visible = false;
        ve.breathConeMesh.visible = false;
        if (ve.jawEmberMesh) ve.jawEmberMesh.visible = false;
      }
      _animCfg.elapsed = oe;
      _animCfg.speed = Xe;
      _animCfg.grounded = ni;
      _animCfg.velY = Vn;
      _animCfg.groundOffset = Math.max(0, _t - ua);
      _animCfg.isDragonFlight = ya;
      _animCfg.isTornadoFlight = Oa;
      _animCfg.isAttacking = rl > 0;
      _animCfg.isCasting = wo > 0 && oi !== "none";
      _animCfg.activeWeapon = ic > 0 ? f0 : Re.current;
      _animCfg.skillCooldownRatio = hu / Math.max(0.5, BS);
      _animCfg.skillReady = hu <= 0.02;
      const _animRes = animatePlayerCharacter(y, _animCfg, v);
      if (_animRes.stepTriggered) Be.playStep();
      if (wo > 0 && oi !== "none") {
        let r = St.clamp(1 - wo / Math.max(0.05, Er), 0, 1);
        if (oi === "bow_sky") {
          y.bodyGroup.rotation.x = -0.28 * Math.sin(Math.min(1, r * 1.4) * Math.PI * 0.5), y.bodyGroup.rotation.y = -0.38, y.rightArmPivot.rotation.set(-2.45, 0.35, -0.18), y.weaponMount.rotation.set(-0.58, 0, 0.12);
          let G = r < 0.4 ? r / 0.4 : Math.max(0, 1 - (r - 0.4) / 0.2);
          y.leftArmPivot.rotation.set(-2.25, 0.35 + G * 0.55, 0.25), y.bowStringMesh.position.z = -0.27 - G * 0.16, y.bowNockedArrow.visible = r < 0.42;
        } else if (oi === "sword_tempest") y.bodyGroup.rotation.y = r * Math.PI * 4, y.bodyGroup.rotation.x = 0.16, y.rightArmPivot.rotation.set(-1.45, 0.4, -1.25), y.leftArmPivot.rotation.set(-0.9, 0, 0.65), y.weaponMount.rotation.set(0, 0, -Math.PI / 2);
        else if (oi === "hammer_quake") {
          if (r < 0.44) {
            let G = r / 0.44;
            y.rightArmPivot.rotation.set(-1.35 - G * 1.45, 0, 0.14), y.leftArmPivot.rotation.set(-1.25 - G * 1.45, 0, -0.14), y.bodyGroup.rotation.x = -0.24 * G;
          } else {
            let G = (r - 0.44) / 0.56;
            y.rightArmPivot.rotation.set(-2.8 + G * 3.35, 0, 0.14), y.leftArmPivot.rotation.set(-2.7 + G * 2.95, 0, -0.14), y.bodyGroup.rotation.x = -0.24 + G * 0.58;
          }
          y.weaponMount.rotation.set(0.14, 0, 0), y.bodyGroup.rotation.y = 0;
        } else if (oi === "staff_channel") y.bodyGroup.position.y += Math.sin(r * Math.PI) * 0.22, y.bodyGroup.rotation.x = -0.12, y.rightArmPivot.rotation.set(-2.45, 0, -0.22), y.leftArmPivot.rotation.set(-1.55, -0.3, 0.48), y.weaponMount.rotation.set(0.12, 0, r * Math.PI * 2);
        else if (oi === "ranger_wind") y.bodyGroup.rotation.y = r * Math.PI * 2, y.bodyGroup.rotation.x = 0.08, y.rightArmPivot.rotation.set(-1.52, 0.45, -0.25), y.leftArmPivot.rotation.set(-1.42, -0.45, 0.42), y.weaponMount.rotation.set(0, 0, -Math.PI / 4), y.bowNockedArrow.visible = r > 0.45;
        else if (oi === "paladin_pray") y.bodyGroup.rotation.x = r < 0.4 ? -0.16 : 0.12, y.rightArmPivot.rotation.set(-2.48 + r * 0.55, 0, -0.28), y.leftArmPivot.rotation.set(-2.15 + r * 0.65, 0.25, 0.48), y.weaponMount.rotation.set(0.2, 0, 0);
        else if (oi === "mage_necro") y.bodyGroup.position.y += Math.sin(r * Math.PI) * 0.28, y.bodyGroup.rotation.x = -0.12, y.rightArmPivot.rotation.set(-1.95, 0, -0.62), y.leftArmPivot.rotation.set(-1.95, 0, 0.62), y.weaponMount.rotation.set(0.25, 0, Math.sin(r * Math.PI * 2) * 0.35);
        else if (oi === "fire_cast") {
          if (r < 0.3) {
            let G = r / 0.3;
            y.rightArmPivot.rotation.set(-0.4 - G * 0.4, 0, -0.35), y.leftArmPivot.rotation.set(-0.4 - G * 0.4, 0, 0.35), y.bodyGroup.rotation.x = -0.2 * G;
          } else {
            let G = (r - 0.3) / 0.7;
            y.rightArmPivot.rotation.set(-1.72, -0.22 * G, -0.15), y.leftArmPivot.rotation.set(-1.72, 0.22 * G, 0.15), y.bodyGroup.rotation.x = 0.24 * Math.sin(G * Math.PI);
          }
          y.weaponMount.rotation.set(0.35, 0, 0);
        } else if (oi === "trident_throw") {
          if (r < 0.32) {
            let G = r / 0.32;
            y.rightArmPivot.rotation.set(-2.35 - G * 0.35, -0.35, -0.25), y.leftArmPivot.rotation.set(-1.35, 0.25, 0.35), y.bodyGroup.rotation.y = -0.38 * G, y.bodyGroup.rotation.x = -0.14 * G;
          } else {
            let G = (r - 0.32) / 0.68;
            y.rightArmPivot.rotation.set(-2.7 + G * 1.65, -0.35 + G * 0.72, -0.25 + G * 0.32), y.leftArmPivot.rotation.set(-1.35 + G * 0.8, 0.25, 0.35), y.bodyGroup.rotation.y = -0.38 + G * 0.76, y.bodyGroup.rotation.x = 0.22 * Math.sin(G * Math.PI);
          }
          y.weaponMount.rotation.set(0.18, 0, 0);
        } else if (oi === "aquos_vortex") {
          y.bodyGroup.position.y += Math.sin(r * Math.PI) * 0.24, y.bodyGroup.rotation.x = r < 0.35 ? -0.16 : 0.12, y.rightArmPivot.rotation.set(-2.1, 0, -0.68), y.leftArmPivot.rotation.set(-2.1, 0, 0.68), y.weaponMount.rotation.set(0.18, 0, r * Math.PI * 2);
        } else oi === "ulti_roar" && (y.bodyGroup.position.y += Math.sin(r * Math.PI) * 0.2, y.bodyGroup.rotation.x = r < 0.35 ? 0.18 : -0.22, y.rightArmPivot.rotation.set(-1.9, 0, -0.85), y.leftArmPivot.rotation.set(-1.9, 0, 0.85), y.weaponMount.rotation.set(0, 0, -0.35));
      } else if (rl > 0) {
        let r = St.clamp(1 - rl / Math.max(0.05, _1), 0, 1), G = ic > 0 ? f0 : Re.current;
        if (G === "sword") os === 0 ? (y.rightArmPivot.rotation.x = -2.15 + r * 2.65, y.rightArmPivot.rotation.y = 0.85 - r * 1.8, y.rightArmPivot.rotation.z = -0.35 + r * 0.72, y.weaponMount.rotation.set(0.32, 0, -0.38 + r * 0.85), y.bodyGroup.rotation.y = 0.36 - r * 0.74, y.bodyGroup.rotation.x = Math.sin(r * Math.PI) * 0.14) : os === 1 ? (y.rightArmPivot.rotation.x = -0.55 - r * 1.25, y.rightArmPivot.rotation.y = -1.15 + r * 2.25, y.rightArmPivot.rotation.z = 0.45 - r * 0.9, y.weaponMount.rotation.set(0.22, 0, 0.45 - r * 0.9), y.bodyGroup.rotation.y = -0.38 + r * 0.84, y.bodyGroup.rotation.x = 0.14) : (y.rightArmPivot.rotation.x = -1.45, y.rightArmPivot.rotation.y = 0.55, y.rightArmPivot.rotation.z = -0.95, y.leftArmPivot.rotation.z = -0.55, y.weaponMount.rotation.set(0, 0, -Math.PI / 2), y.bodyGroup.rotation.y = r * Math.PI * 2, y.bodyGroup.rotation.x = 0.12);
        else if (G === "hammer") if (os === 0) {
          let J = r < 0.3 ? r / 0.3 * 0.12 : 0.12 + (r - 0.3) / 0.7 * 0.88;
          y.rightArmPivot.rotation.x = -1.9 + J * 1.65, y.rightArmPivot.rotation.y = 1.25 - J * 2.35, y.rightArmPivot.rotation.z = -0.4 + J * 0.65, y.weaponMount.rotation.set(0.25, 0, 0), y.bodyGroup.rotation.y = 0.45 - J * 0.95, y.bodyGroup.rotation.x = Math.sin(r * Math.PI) * 0.16;
        } else if (os === 1) y.rightArmPivot.rotation.x = 0.65 - r * 2.85, y.rightArmPivot.rotation.y = -0.6 + r * 1.05, y.rightArmPivot.rotation.z = 0.25 - r * 0.45, y.weaponMount.rotation.set(0.18, 0, 0), y.bodyGroup.rotation.x = 0.22 - r * 0.38, y.bodyGroup.rotation.y = -0.22 + r * 0.44;
        else {
          if (r < 0.36) {
            let J = r / 0.36;
            y.rightArmPivot.rotation.x = -1.2 - J * 1.45, y.leftArmPivot.rotation.x = -1.1 - J * 1.45, y.bodyGroup.rotation.x = -0.22 * J;
          } else {
            let J = (r - 0.36) / 0.64;
            y.rightArmPivot.rotation.x = -2.65 + J * 3.1, y.leftArmPivot.rotation.x = -2.55 + J * 2.75, y.bodyGroup.rotation.x = -0.22 + J * 0.54;
          }
          y.rightArmPivot.rotation.y = 0, y.rightArmPivot.rotation.z = 0.14, y.leftArmPivot.rotation.z = -0.14, y.weaponMount.rotation.set(0.12, 0, 0), y.bodyGroup.rotation.y = 0;
        }
        else if (G === "bow") {
          if (y.bodyGroup.rotation.y = os === 2 ? -0.52 : -0.45, y.bodyGroup.rotation.x = os === 2 ? -0.16 : 0.04, y.rightArmPivot.rotation.x = -Math.PI / 2 + (os === 2 ? -0.08 : 0), y.rightArmPivot.rotation.y = 0.45, y.rightArmPivot.rotation.z = os === 2 ? -0.12 : 0, os === 2) y.weaponMount.rotation.set(0, 0, -Math.PI / 2 + 0.18), y.leftArmPivot.rotation.x = -1.25, y.leftArmPivot.rotation.y = -0.4 + r * 0.5, y.leftArmPivot.rotation.z = 0.35;
          else {
            let J = os === 1 ? -0.38 : 0.1;
            y.weaponMount.rotation.set(0, 0, J);
            let Q = r < 0.35 ? 1 - r / 0.35 : 0;
            y.leftArmPivot.rotation.x = -1.48, y.leftArmPivot.rotation.y = 0.45 + Q * 0.55, y.leftArmPivot.rotation.z = 0.25;
          }
          if (r < 0.35) {
            let J = Math.sin(r / 0.35 * Math.PI * 3) * 0.04;
            y.bowStringMesh.position.z = -0.27 - J, y.bowNockedArrow.visible = false;
          } else y.bowStringMesh.position.z = -0.27, y.bowNockedArrow.visible = true;
        } else if (G === "trident") {
          if (os === 0) {
            let thrust = Math.sin(r * Math.PI);
            y.rightArmPivot.rotation.set(-1.32 - thrust * 0.24, 0.18 - thrust * 0.32, -0.12), y.leftArmPivot.rotation.set(-0.95, 0.22, 0.25), y.weaponMount.rotation.set(0.08, 0, 0), y.bodyGroup.rotation.y = -0.22 + thrust * 0.44, y.bodyGroup.rotation.x = thrust * 0.18;
          } else if (os === 1) {
            y.rightArmPivot.rotation.set(-1.18, 0.95 - r * 1.9, -0.38 + r * 0.76), y.weaponMount.rotation.set(0.18, 0, -0.3 + r * 0.6), y.bodyGroup.rotation.y = 0.42 - r * 0.84, y.bodyGroup.rotation.x = 0.12;
          } else {
            y.rightArmPivot.rotation.set(-1.55, 0.45, -0.82), y.leftArmPivot.rotation.set(-1.1, -0.35, 0.42), y.weaponMount.rotation.set(0.1, 0, r * Math.PI * 2), y.bodyGroup.rotation.y = r * Math.PI * 2, y.bodyGroup.rotation.x = 0.14;
          }
        } else os === 0 ? (y.rightArmPivot.rotation.x = -1.55 + Math.sin(r * Math.PI) * 0.45, y.rightArmPivot.rotation.y = 0, y.rightArmPivot.rotation.z = 0, y.weaponMount.rotation.set(0.42 - r * 0.32, 0, 0), y.bodyGroup.rotation.x = Math.sin(r * Math.PI) * 0.12) : os === 1 ? (y.rightArmPivot.rotation.x = -1.32, y.rightArmPivot.rotation.y = (0.5 - r) * 0.55, y.rightArmPivot.rotation.z = -0.28 + Math.sin(r * Math.PI) * 0.42, y.weaponMount.rotation.set(0.15, 0, r * Math.PI * 2), y.leftArmPivot.rotation.x = -0.95, y.bodyGroup.rotation.y = 0.25 - r * 0.5) : (y.rightArmPivot.rotation.x = -2.5 + r * 0.38, y.rightArmPivot.rotation.y = 0, y.rightArmPivot.rotation.z = -0.18, y.leftArmPivot.rotation.x = -1.65, y.leftArmPivot.rotation.z = -0.35, y.weaponMount.rotation.set(0, 0, 0), y.bodyGroup.rotation.x = -0.14 * Math.sin(r * Math.PI));
      } else {
        let r = (ic > 0 ? f0 : Re.current) === "bow";
        y.rightArmPivot.rotation.y = St.damp(y.rightArmPivot.rotation.y, 0, 12, v), y.rightArmPivot.rotation.z = St.damp(y.rightArmPivot.rotation.z, r ? -0.16 : 0, 12, v), y.leftArmPivot.rotation.y = St.damp(y.leftArmPivot.rotation.y, 0, 12, v), y.leftArmPivot.rotation.z = St.damp(y.leftArmPivot.rotation.z, 0, 12, v), y.weaponMount.rotation.x = St.damp(y.weaponMount.rotation.x, 0, 14, v), y.weaponMount.rotation.y = St.damp(y.weaponMount.rotation.y, 0, 14, v), y.weaponMount.rotation.z = St.damp(y.weaponMount.rotation.z, 0, 14, v), y.bowStringMesh.position.z = -0.27, y.bowNockedArrow.visible = true;
      }
      So = Math.max(0, So - v);
      let _petIdNow = Se.current;
      if (_petIdNow === "none" || !di[_petIdNow]) {
        if (re.root.visible) re.root.visible = false;
        if (sharkPhase !== "follow") resetSharkPetState(false);
      } else if (_petIdNow === "tiger_shark") {
        if (!re.root.visible) re.root.visible = true;
        let Ra = Math.cos(Jt), Rn = -Math.sin(Jt), dn = -Math.sin(Jt), Ct = -Math.cos(Jt);
        let ct = le - Ra * 1.18 + dn * 0.68, on = ce - Rn * 1.18 + Ct * 0.68, Qa = _t + 1.48 + Math.sin(oe * 3.1) * 0.12;
        if (!_e && sharkPhase !== "follow") {
          resetSharkPetState(false);
        }
        if (sharkPhase === "follow") {
          $o = St.damp($o, ct, 8.2, v), es = St.damp(es, on, 8.2, v), Mr = St.damp(Mr, Qa, 8.2, v);
          re.root.position.set($o, Mr, es);
          re.root.rotation.y += hh(re.root.rotation.y, Jt) * (1 - Math.exp(-8 * v));
          re.bodyGroup.rotation.x = St.damp(re.bodyGroup.rotation.x, Math.sin(oe * 3.1) * 0.05, 10, v);
          re.bodyGroup.rotation.z = St.damp(re.bodyGroup.rotation.z, Math.sin(oe * 5.8) * 0.06, 10, v);
          if (re.sharkTailPivot) re.sharkTailPivot.rotation.y = Math.sin(oe * 7.6) * 0.3;
          let fGl = Math.sin(oe * 5.2) * 0.12;
          if (re.sharkLeftFinPivot) re.sharkLeftFinPivot.rotation.z = fGl;
          if (re.sharkRightFinPivot) re.sharkRightFinPivot.rotation.z = -fGl;
          if (re.sharkJawPivot) re.sharkJawPivot.rotation.x = St.damp(re.sharkJawPivot.rotation.x, 0.05, 12, v);
          if (re.sharkTelegraphRing && re.sharkTelegraphRing.visible) re.sharkTelegraphRing.visible = false;
          if (_e) {
            ec = Math.max(0, ec - v);
            if (ec <= 0) {
              let _duelNow = _isDuelOnline();
              let _snapPs = _duelNow ? Wt.current?.players : null;
              let bestD = _duelNow ? 26 : 19, bE = null, bM = null, bDuel = null, bX = 0, bY = 0, bZ = 0;
              he.forEach((J) => {
                if (J.defeated) return;
                let Q = Math.hypot(J.root.position.x - $o, J.root.position.z - es);
                Q < bestD && (bestD = Q, bE = J, bM = null, bDuel = null, bX = J.root.position.x, bY = J.root.position.y + 1.15, bZ = J.root.position.z);
              });
              Tt.forEach((J) => {
                if (!J.active) return;
                let Q = Math.hypot(J.root.position.x - $o, J.root.position.z - es);
                Q < bestD && (bestD = Q, bE = null, bM = J, bDuel = null, bX = J.root.position.x, bY = J.root.position.y + 0.85, bZ = J.root.position.z);
              });
              _duelNow && At.forEach((rp) => {
                if (Array.isArray(_snapPs)) {
                  let sp0 = _snapPs.find((p0) => p0.id === rp.id);
                  if (sp0 && (sp0.downed || sp0.hp <= 0 || !sp0.connected)) return;
                }
                let Q = Math.hypot(rp.root.position.x - $o, rp.root.position.z - es);
                Q < bestD && (bestD = Q, bE = null, bM = null, bDuel = rp.id, bX = rp.root.position.x, bY = rp.root.position.y + 1.2, bZ = rp.root.position.z);
              });
              if (bE || bM || bDuel) {
                sharkPhase = "telegraph";
                sharkTimer = 0.34;
                sharkDur = 0.34;
                sharkHitDone = false;
                sharkTargetEnemy = bE;
                sharkTargetMinion = bM;
                sharkTargetDuelId = bDuel;
                sharkTargetX = bX;
                sharkTargetY = bY;
                sharkTargetZ = bZ;
                if (re.sharkTelegraphRing) re.sharkTelegraphRing.visible = true;
                Be.playSharkTelegraph();
                ka(sharkTargetX, sharkTargetZ, 1.9, 0x22d3ee, 0.34);
                _emitCoopAction({ kind: "pet_attack", petId: "tiger_shark", phase: "telegraph", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(sharkTargetX), targetY: _r2(sharkTargetY), targetZ: _r2(sharkTargetZ) });
              }
            }
          }
        } else if (sharkPhase === "telegraph") {
          sharkTimer = Math.max(0, sharkTimer - v);
          let targetAlive = false;
          if (sharkTargetEnemy && !sharkTargetEnemy.defeated) {
            targetAlive = true;
            sharkTargetX = sharkTargetEnemy.root.position.x;
            sharkTargetY = sharkTargetEnemy.root.position.y + 1.15;
            sharkTargetZ = sharkTargetEnemy.root.position.z;
          } else if (sharkTargetMinion && sharkTargetMinion.active) {
            targetAlive = true;
            sharkTargetX = sharkTargetMinion.root.position.x;
            sharkTargetY = sharkTargetMinion.root.position.y + 0.85;
            sharkTargetZ = sharkTargetMinion.root.position.z;
          } else if (sharkTargetDuelId && _isDuelOnline()) {
            let dp = At.get(sharkTargetDuelId);
            if (dp) {
              targetAlive = true;
              sharkTargetX = dp.root.position.x;
              sharkTargetY = dp.root.position.y + 1.2;
              sharkTargetZ = dp.root.position.z;
            }
          }
          if (!targetAlive) {
            resetSharkPetState(false);
          } else {
            let aimAng = Math.atan2(sharkTargetX - $o, sharkTargetZ - es);
            re.root.rotation.y += hh(re.root.rotation.y, aimAng) * (1 - Math.exp(-18 * v));
            let rec = Math.sin((1 - sharkTimer / sharkDur) * Math.PI) * 0.34;
            re.root.position.set($o - Math.sin(aimAng) * rec, Mr + 0.14, es - Math.cos(aimAng) * rec);
            re.bodyGroup.rotation.x = -0.14;
            re.bodyGroup.rotation.z = Math.sin(oe * 20) * 0.08;
            if (re.sharkTailPivot) re.sharkTailPivot.rotation.y = Math.sin(oe * 20) * 0.42;
            if (re.sharkJawPivot) re.sharkJawPivot.rotation.x = St.damp(re.sharkJawPivot.rotation.x, 0.48, 16, v);
            if (re.sharkTelegraphRing) {
              re.sharkTelegraphRing.visible = true;
              let tp = 1 + Math.sin(oe * 24) * 0.16;
              re.sharkTelegraphRing.scale.setScalar(tp);
              re.sharkTelegraphRing.rotation.z += v * 5.8;
            }
            if (sharkTimer <= 0) {
              sharkPhase = "lunge";
              sharkTimer = 0.28;
              sharkDur = 0.28;
              sharkHitDone = false;
              sharkStartX = $o;
              sharkStartY = Mr;
              sharkStartZ = es;
              l0 += 1;
              if (re.sharkTelegraphRing) re.sharkTelegraphRing.visible = false;
              Be.playSharkBite();
              _emitCoopAction({ kind: "pet_attack", petId: "tiger_shark", phase: "lunge", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(sharkTargetX), targetY: _r2(sharkTargetY), targetZ: _r2(sharkTargetZ), aoeRadius: _r2(De.aoeRadius || 2.35), colorHex: 0x14b8a6 });
            }
          }
        } else if (sharkPhase === "lunge") {
          sharkTimer = Math.max(0, sharkTimer - v);
          let p = 1 - sharkTimer / Math.max(0.05, sharkDur);
          let eased = Math.min(1, p * 1.22);
          let dxS = sharkTargetX - sharkStartX, dyS = sharkTargetY - sharkStartY, dzS = sharkTargetZ - sharkStartZ;
          let aimAng = Math.atan2(dxS, dzS);
          $o = sharkStartX + dxS * eased;
          Mr = sharkStartY + dyS * eased + Math.sin(p * Math.PI) * 0.28;
          es = sharkStartZ + dzS * eased;
          re.root.position.set($o, Mr, es);
          re.root.rotation.y = aimAng;
          re.bodyGroup.rotation.x = 0.24;
          re.bodyGroup.rotation.z = Math.sin(oe * 18) * 0.14;
          if (re.sharkTailPivot) re.sharkTailPivot.rotation.y = Math.sin(oe * 28) * 0.6;
          if (re.sharkLeftFinPivot) re.sharkLeftFinPivot.rotation.z = 0.22;
          if (re.sharkRightFinPivot) re.sharkRightFinPivot.rotation.z = -0.22;
          if (re.sharkJawPivot) re.sharkJawPivot.rotation.x = p < 0.55 ? 0.44 : 0.04;
          if (!sharkHitDone && p >= 0.55) {
            sharkHitDone = true;
            let isSurge = l0 % 3 === 0;
            let biteDmg = Math.max(2, (De.baseBoltDamage || 3) + (isSurge ? 2 : 1));
            let biteRad = (De.aoeRadius || 2.35) + (isSurge ? 0.95 : 0);
            let chillDur = 1.35 + (De.chillDurationBonusSec || 0.75);
            ka(sharkTargetX, sharkTargetZ, biteRad, isSurge ? 0x22d3ee : 0x14b8a6, 0.34);
            wt(sharkTargetX, sharkTargetY, sharkTargetZ, "#2dd4bf", isSurge ? 11 : 7);
            un = Math.min(As, un + (De.manaOnCast || 4));
            let dirLen = Math.max(0.05, Math.hypot(dxS, dzS));
            let nxS = dxS / dirLen, nzS = dzS / dirLen;
            he.forEach((Kn) => {
              if (Kn.defeated) return;
              let dE = Math.hypot(Kn.root.position.x - sharkTargetX, Kn.root.position.z - sharkTargetZ);
              if (dE <= biteRad + (Kn.isBoss ? 0.85 : 0.25)) {
                Kn.chillTimer = Math.max(Kn.chillTimer || 0, chillDur);
                if (isSurge) Uo(Kn, 0.65);
                en(Kn, biteDmg, nxS, nzS, isSurge ? 6.5 : 4.2, false);
              }
            });
            Tt.forEach((Kn) => {
              if (!Kn.active) return;
              let dM = Math.hypot(Kn.root.position.x - sharkTargetX, Kn.root.position.z - sharkTargetZ);
              if (dM <= biteRad + 0.3) {
                Kn.chillTimer = Math.max(Kn.chillTimer || 0, chillDur);
                _n(Kn, biteDmg, nxS, nzS, 5.5, false);
              }
            });
            if (_isDuelOnline()) {
              _hitDuelOpponent(sharkTargetX, sharkTargetZ, biteRad + 0.45, biteDmg, "pet_attack", isSurge ? 0.45 : 0, false);
            }
          }
          if (sharkTimer <= 0) {
            sharkPhase = "return";
            sharkTimer = 0.36;
            sharkDur = 0.36;
            ec = De.cooldown;
          }
        } else {
          sharkTimer = Math.max(0, sharkTimer - v);
          $o = St.damp($o, ct, 10.5, v), es = St.damp(es, on, 10.5, v), Mr = St.damp(Mr, Qa, 10.5, v);
          re.root.position.set($o, Mr, es);
          let retAng = Math.atan2(ct - $o, on - es);
          re.root.rotation.y += hh(re.root.rotation.y, Math.hypot(ct - $o, on - es) > 0.6 ? retAng : Jt) * (1 - Math.exp(-12 * v));
          re.bodyGroup.rotation.x = St.damp(re.bodyGroup.rotation.x, 0, 12, v);
          re.bodyGroup.rotation.z = St.damp(re.bodyGroup.rotation.z, 0, 12, v);
          if (re.sharkTailPivot) re.sharkTailPivot.rotation.y = Math.sin(oe * 14) * 0.42;
          if (re.sharkJawPivot) re.sharkJawPivot.rotation.x = St.damp(re.sharkJawPivot.rotation.x, 0.05, 14, v);
          if (sharkTimer <= 0) {
            sharkPhase = "follow";
            sharkTargetEnemy = null;
            sharkTargetMinion = null;
            sharkTargetDuelId = null;
          }
        }
      } else {
        if (!re.root.visible) re.root.visible = true;
        if (sharkPhase !== "follow") resetAllPetAndCompanionStates(false, false);
        if (!_e && petPhase !== "follow") {
          petPhase = "follow";
          petTelegraphTimer = 0;
          petPendingTargetEnemy = null;
          petPendingTargetMinion = null;
          petPendingTargetDuelId = null;
          if (re.petTelegraphRing) re.petTelegraphRing.visible = false;
        }
        let _petColHex = Se.current === "baby_dragon" ? 0xf97316 : Se.current === "shadow_bat" ? 16007006 : Se.current === "frost_owl" ? 3718648 : Se.current === "emerald_wisp" ? 3462041 : 16347926;
        let isTel = petPhase === "telegraph";
        let Va = So > 0 ? Math.sin(So / 0.42 * Math.PI) * 0.85 : isTel ? -0.26 * Math.sin((1 - petTelegraphTimer / Math.max(0.05, petTelegraphDur)) * Math.PI) : 0;
        let Ra = Math.cos(Jt), Rn = -Math.sin(Jt), dn = -Math.sin(Jt), Ct = -Math.cos(Jt), ct = le - Ra * 1.15 + dn * (0.65 - Va), on = ce - Rn * 1.15 + Ct * (0.65 - Va), Qa = _t + 1.55 + Math.sin(oe * 3.6) * 0.14 + (So > 0 ? 0.22 : isTel ? 0.16 : 0);
        $o = St.damp($o, ct, 8.5, v), es = St.damp(es, on, 8.5, v), Mr = St.damp(Mr, Qa, 8.5, v), re.root.position.set($o, Mr, es);
        let desiredPetYaw = isTel && !petPendingIsHeal ? Math.atan2(petPendingX - $o, petPendingZ - es) : Jt;
        re.root.rotation.y += hh(re.root.rotation.y, desiredPetYaw) * (1 - Math.exp(-(isTel ? 16 : 8) * v));
        re.bodyGroup.rotation.x = St.damp(re.bodyGroup.rotation.x, So > 0 ? 0.36 : isTel ? -0.18 : 0, 14, v);
        let yi = So > 0 || isTel ? 18 : 10.5, lo = Math.sin(oe * yi) * (So > 0 ? 0.62 : isTel ? 0.5 : 0.38);
        re.leftWingPivot.rotation.z = lo, re.rightWingPivot.rotation.z = -lo;
        let ar = Math.sin(oe * (So > 0 || isTel ? 20 : 12.5)) * (So > 0 ? 0.72 : 0.52);
        if (re.dragonLeftWingPivot && re.dragonRightWingPivot) {
          let dr = Math.sin(oe * (So > 0 || isTel ? 17 : 10.5)) * (So > 0 ? 0.7 : 0.44);
          re.dragonLeftWingPivot.rotation.z = dr, re.dragonRightWingPivot.rotation.z = -dr;
        }
        re.batLeftWingPivot.rotation.z = ar, re.batRightWingPivot.rotation.z = -ar, re.haloRing.rotation.z += v * (So > 0 ? 5.5 : isTel ? 4.8 : 2.2);
        if (isTel) {
          petTelegraphTimer = Math.max(0, petTelegraphTimer - v);
          if (re.petTelegraphRing) {
            re.petTelegraphRing.visible = true;
            re.petTelegraphRing.rotation.z += v * 5.2;
            re.petTelegraphRing.scale.setScalar(1 + Math.sin(oe * 24) * 0.16);
          }
          let validNow = false;
          if (petPendingIsHeal) {
            validNow = true;
          } else if (petPendingTargetEnemy && !petPendingTargetEnemy.defeated) {
            validNow = true;
            petPendingX = petPendingTargetEnemy.root.position.x;
            petPendingY = petPendingTargetEnemy.root.position.y + (petPendingTargetEnemy.isBoss ? 1.45 : 1.15);
            petPendingZ = petPendingTargetEnemy.root.position.z;
          } else if (petPendingTargetMinion && petPendingTargetMinion.active) {
            validNow = true;
            petPendingX = petPendingTargetMinion.root.position.x;
            petPendingY = petPendingTargetMinion.root.position.y + 0.85;
            petPendingZ = petPendingTargetMinion.root.position.z;
          } else if (petPendingTargetDuelId && _isDuelOnline()) {
            let dp = At.get(petPendingTargetDuelId);
            if (dp) {
              validNow = true;
              petPendingX = dp.root.position.x;
              petPendingY = dp.root.position.y + 1.25;
              petPendingZ = dp.root.position.z;
            }
          }
          if (!validNow) {
            petPhase = "follow";
            petTelegraphTimer = 0;
            petPendingTargetEnemy = null;
            petPendingTargetMinion = null;
            petPendingTargetDuelId = null;
            if (re.petTelegraphRing) re.petTelegraphRing.visible = false;
          } else if (petTelegraphTimer <= 0) {
            petPhase = "follow";
            if (re.petTelegraphRing) re.petTelegraphRing.visible = false;
            if (Se.current === "emerald_wisp" && petPendingIsHeal) {
              let hasDebuff = as > 0 || Bo > 0 || ns > 0 || so > 0;
              ec = De.cooldown, So = 0.42, Be.playPetCast(), as = 0, Bo = 0, ns = 0, so = 0, y.rootTrapGroup.visible = false, un = Math.min(As, un + De.manaOnCast), ka(le, ce, 2.8, 3462041), wt(le, _t + 1.2, ce, "#34d399"), at.current.onHealPickup(De.healAmount), at.current.onEventMessage(hasDebuff ? `Roh Zamrud memulihkan +${De.healAmount} HP, +${De.manaOnCast} Mana & memurnikan kutukan!` : `Roh Zamrud memulihkan +${De.healAmount} HP & +${De.manaOnCast} Mana!`), _emitCoopAction({ kind: "pet_attack", petId: "emerald_wisp", phase: "cast", x: _r2($o), y: _r2(Mr), z: _r2(es), isHeal: true });
            } else if (Se.current === "emerald_wisp") {
              ec = Math.max(1.8, 3.4 * (De.cooldown / bt.cooldown)), So = 0.42, Be.playPetCast();
              let B = petPendingX - $o, ge = petPendingY - Mr, D = petPendingZ - es, F = Math.max(0.01, Math.hypot(B, ge, D)), it = 23;
              Cn($o, Mr, es, B / F * it, ge / F * it, D / F * it, 3462041, De.baseBoltDamage, 1.12, false, 0.95, false, true, { grantUlti: false, manaOnHit: 5, sourceSkill: "pet_attack" });
              _emitCoopAction({ kind: "pet_attack", petId: "emerald_wisp", phase: "cast", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(petPendingX), targetY: _r2(petPendingY), targetZ: _r2(petPendingZ), boltCount: 1, colorHex: 3462041, isHeal: false });
            } else {
              ec = De.cooldown, So = 0.42, l0 += 1;
              let Q = petPendingX - $o, B = petPendingY - Mr, ge = petPendingZ - es, D = Math.atan2(Q, ge), F = Math.max(0.05, Math.hypot(Q, ge)), it = Math.max(0.01, Math.hypot(Q, B, ge)), dt = De.multiBoltCount === 3 ? [-0.17, 0, 0.17] : De.multiBoltCount === 2 ? [-0.09, 0.09] : [0];
              if (Se.current === "shadow_bat") {
                Be.playPetSonicDrain(), ka($o, es, 2.2, 16007006), wt($o, Mr, es, "#f43f5e");
                let Oe = 24, Qe = l0 % 3 === 0;
                dt.forEach((Ke) => {
                  let Rt = D + Ke, $t = F / it;
                  Cn($o, Mr, es, Math.sin(Rt) * $t * Oe, B / it * Oe, Math.cos(Rt) * $t * Oe, 16007006, De.baseBoltDamage, 1.25, false, 0.92 + De.damageBonus * 0.05, false, Qe, { grantUlti: false, sourceSkill: "pet_attack", homingTarget: "enemy", homingTimer: 1.2, vampiricHeal: De.vampiricHealPerHit, manaOnHit: De.manaOnCast, aoeBlastRadius: De.aoeRadius, aoeBlastColor: 16007006 });
                });
                _emitCoopAction({ kind: "pet_attack", petId: "shadow_bat", phase: "cast", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(petPendingX), targetY: _r2(petPendingY), targetZ: _r2(petPendingZ), boltCount: dt.length, colorHex: 16007006, aoeRadius: _r2(De.aoeRadius || 0), isHeal: false });
              } else if (Se.current === "baby_dragon") {
                Be.playDragonBreath(), ka($o, es, 2.1, 0xf97316, 0.28), wt($o, Mr, es, "#f97316");
                let Oe = 25, Qe = l0 % 3 === 0, _drgAoe = De.aoeRadius || 2.8;
                dt.forEach((Ke) => {
                  let Rt = D + Ke, $t = F / it;
                  Cn($o, Mr, es, Math.sin(Rt) * $t * Oe, B / it * Oe, Math.cos(Rt) * $t * Oe, 0xf97316, De.baseBoltDamage, 1.25, false, 1.02 + De.damageBonus * 0.05, false, Qe, { grantUlti: false, sourceSkill: "pet_attack", homingTarget: "enemy", homingTimer: 1.15, manaOnHit: De.manaOnCast, aoeBlastRadius: _drgAoe, aoeBlastColor: 0xf97316 });
                });
                _emitCoopAction({ kind: "pet_attack", petId: "baby_dragon", phase: "cast", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(petPendingX), targetY: _r2(petPendingY), targetZ: _r2(petPendingZ), boltCount: dt.length, colorHex: 0xf97316, aoeRadius: _r2(_drgAoe), isHeal: false });
              } else {
                Be.playPetCast();
                let Oe = Se.current === "frost_owl", Qe = Oe && l0 % 3 === 0, Ke = Oe ? 24 : 22, _pCol = Oe ? 3718648 : 16347926;
                dt.forEach((Rt) => {
                  let $t = D + Rt, wa = F / it;
                  Cn($o, Mr, es, Math.sin($t) * wa * Ke, B / it * Ke, Math.cos($t) * wa * Ke, _pCol, De.baseBoltDamage, 1.15, false, 0.88 + De.damageBonus * 0.06, Oe, Qe, Oe ? { grantUlti: false, sourceSkill: "pet_attack" } : { grantUlti: false, sourceSkill: "pet_attack", aoeBlastRadius: De.aoeRadius, aoeBlastColor: 16347926 });
                });
                _emitCoopAction({ kind: "pet_attack", petId: Se.current, phase: "cast", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(petPendingX), targetY: _r2(petPendingY), targetZ: _r2(petPendingZ), boltCount: dt.length, colorHex: _pCol, aoeRadius: _r2(Oe ? 0 : (De.aoeRadius || 0)), isHeal: false });
              }
            }
            petPendingTargetEnemy = null;
            petPendingTargetMinion = null;
            petPendingTargetDuelId = null;
          }
        } else {
          if (re.petTelegraphRing && re.petTelegraphRing.visible) re.petTelegraphRing.visible = false;
          if (_e) {
            ec = Math.max(0, ec - v);
            if (ec <= 0) {
              let _duelNow = _isDuelOnline();
              let bestD = _duelNow ? 26 : 17.5, bE = null, bM = null, bDuel = null, bX = 0, bY = 0, bZ = 0;
              let _snapPs = _duelNow ? Wt.current?.players : null;
              he.forEach((J) => {
                if (J.defeated) return;
                let Q = Math.hypot(J.root.position.x - $o, J.root.position.z - es);
                Q < bestD && (bestD = Q, bE = J, bM = null, bDuel = null, bX = J.root.position.x, bY = J.root.position.y + (J.isBoss ? 1.45 : 1.15), bZ = J.root.position.z);
              });
              Tt.forEach((J) => {
                if (!J.active) return;
                let Q = Math.hypot(J.root.position.x - $o, J.root.position.z - es);
                Q < bestD && (bestD = Q, bE = null, bM = J, bDuel = null, bX = J.root.position.x, bY = J.root.position.y + 0.85, bZ = J.root.position.z);
              });
              _duelNow && At.forEach((rp) => {
                if (Array.isArray(_snapPs)) {
                  let sp0 = _snapPs.find((p0) => p0.id === rp.id);
                  if (sp0 && (sp0.downed || sp0.hp <= 0 || !sp0.connected)) return;
                }
                let Q = Math.hypot(rp.root.position.x - $o, rp.root.position.z - es);
                Q < bestD && (bestD = Q, bE = null, bM = null, bDuel = rp.id, bX = rp.root.position.x, bY = rp.root.position.y + 1.25, bZ = rp.root.position.z);
              });
              let wantWispHeal = Se.current === "emerald_wisp" && (Ge.current || as > 0 || Bo > 0 || ns > 0 || so > 0);
              let canTarget = Boolean(bE || bM || bDuel) && (Se.current !== "emerald_wisp" || bestD < (_duelNow ? 22 : 14));
              if (wantWispHeal || canTarget) {
                petPhase = "telegraph";
                petTelegraphTimer = 0.28;
                petTelegraphDur = 0.28;
                petPendingIsHeal = wantWispHeal;
                petPendingTargetEnemy = wantWispHeal ? null : bE;
                petPendingTargetMinion = wantWispHeal ? null : bM;
                petPendingTargetDuelId = wantWispHeal ? null : bDuel;
                petPendingX = wantWispHeal ? le : bX;
                petPendingY = wantWispHeal ? _t + 1.2 : bY;
                petPendingZ = wantWispHeal ? ce : bZ;
                if (re.petTelegraphRing) re.petTelegraphRing.visible = true;
                ka($o, es, 1.45, _petColHex, 0.28);
                _emitCoopAction({ kind: "pet_attack", petId: Se.current, phase: "telegraph", x: _r2($o), y: _r2(Mr), z: _r2(es), targetX: _r2(petPendingX), targetY: _r2(petPendingY), targetZ: _r2(petPendingZ), colorHex: _petColHex, isHeal: wantWispHeal });
              }
            }
          }
        }
      }
      if (L.forEach((r) => {
        if (r.life > 0) {
          r.life = Math.max(0, r.life - v);
          let G = Math.min(1, r.life / 0.72);
          r.mat.opacity = Math.min(0.92, G * 0.92);
          let J = 1 + (1 - G) * 0.55;
          r.mesh.scale.set(J, 1, J), r.mesh.rotation.y += v * 5.2, r.life === 0 && (r.mesh.visible = false);
        }
      }), Pt > 0) {
        Pt = Math.max(0, Pt - v), Zt -= v, be.rotation.z += v * 4.2, be.rotation.x += v * 2.1, Te.rotation.z -= v * 3.8;
        let r = (ea ? 1.22 : 1) + Math.sin(oe * 8) * 0.1;
        if (j.scale.setScalar(r), he.forEach((G) => {
          if (G.defeated) return;
          let J = Et - G.root.position.x, Q = Ot - G.root.position.z, B = Math.hypot(J, Q);
          if (B < (ea ? 13.5 : 11.5) && B > 0.6) {
            let D = G.isBoss ? 3.2 : 6.2;
            G.root.position.x += J / B * D * v, G.root.position.z += Q / B * D * v;
          }
        }), Tt.forEach((G) => {
          if (!G.active) return;
          let J = Et - G.root.position.x, Q = Ot - G.root.position.z, B = Math.hypot(J, Q);
          B < (ea ? 13.5 : 11.5) && B > 0.6 && (G.root.position.x += J / B * 6.5 * v, G.root.position.z += Q / B * 6.5 * v);
        }), Zt <= 0 && (Zt = 0.85, _isDuelOnline() && _hitDuelOpponent(Et, Ot, 5.8, 1.4, "skill", 0, false), he.forEach((G) => {
          G.defeated || Math.hypot(G.root.position.x - Et, G.root.position.z - Ot) < 5.8 && (G.chillTimer = Math.max(G.chillTimer, 2.8), en(G, 1, 0, 0, 1, false));
        }), Tt.forEach((G) => {
          G.active && Math.hypot(G.root.position.x - Et, G.root.position.z - Ot) < 5.8 && (G.chillTimer = Math.max(G.chillTimer, 2.8), _n(G, 1, 0, 0, 1, false));
        })), Pt === 0) {
          j.visible = false, Be.playDarkCurse(), xi = 0.28, wt(Et, j.position.y, Ot, "#e11d48");
          let G = Math.round((ea ? 6 : 4) * ft.skillDamageMult), J = ea ? 9 : 7.5, Q = 0;
          _isDuelOnline() && _hitDuelOpponent(Et, Ot, J, G, "skill", 0.9, false);
          if (he.forEach((B) => {
            if (B.defeated) return;
            let ge = B.root.position.x - Et, D = B.root.position.z - Ot, F = Math.hypot(ge, D);
            if (F < J) {
              Q += 1, B.chillTimer = Math.max(B.chillTimer, 2.8), Uo(B, 2.6);
              let it = ge / Math.max(0.01, F), dt = D / Math.max(0.01, F);
              en(B, G, it, dt, 10.5, false);
            }
          }), Tt.forEach((B) => {
            if (!B.active) return;
            let ge = B.root.position.x - Et, D = B.root.position.z - Ot, F = Math.hypot(ge, D);
            if (F < J) {
              Q += 1, B.chillTimer = Math.max(B.chillTimer, 2.8);
              let it = ge / Math.max(0.01, F), dt = D / Math.max(0.01, F);
              _n(B, G, it, dt, 10.5, false);
            }
          }), ea) {
            Q >= 2 && at.current.onHealPickup(140);
            for (let B = 0; B < 6; B++) {
              let ge = B / 6 * Math.PI * 2;
              Cn(Et, j.position.y, Ot, Math.sin(ge) * 22, 0, Math.cos(ge) * 22, 14753096, 2, 0.75, false, 1.05, true, false, { grantUlti: false });
            }
          }
        }
      }
      if (Fa > 0) if (Fa = Math.max(0, Fa - v), Ua = Math.max(0, Ua - v), pn = Math.max(0, pn - v), xe.hitFlashTimer = Math.max(0, xe.hitFlashTimer - v), xe.hpBarGroup.lookAt(He.position), Fa === 0) xe.root.visible = false, wt(xe.root.position.x, xe.root.position.y + 1.2, xe.root.position.z, "#d97706");
      else {
        let r = xe.root.position.x, G = xe.root.position.z, J = null, Q = 24;
        he.forEach((D) => {
          if (D.defeated) return;
          let F = Math.hypot(D.root.position.x - r, D.root.position.z - G);
          F < Q && (Q = F, J = { x: D.root.position.x, z: D.root.position.z });
        }), Tt.forEach((D) => {
          if (!D.active) return;
          let F = Math.hypot(D.root.position.x - r, D.root.position.z - G);
          F < Q && (Q = F, J = { x: D.root.position.x, z: D.root.position.z });
        }), _isDuelOnline() && At.forEach((rp) => {
          let F = Math.hypot(rp.root.position.x - r, rp.root.position.z - G);
          F < Q && (Q = F, J = { x: rp.root.position.x, z: rp.root.position.z });
        });
        let B = false;
        if (J) {
          let D = J, F = D.x - r, it = D.z - G, dt = Math.hypot(F, it);
          if (xe.root.rotation.y = Math.atan2(F, it), dt > 2.4) {
            B = true;
            let Oe = jn ? 7.8 : 6.8;
            r += F / Math.max(0.01, dt) * Oe * v, G += it / Math.max(0.01, dt) * Oe * v;
          }
          if (_e && dt <= 3.6 && Ua <= 0) {
            Ua = 2.05, pn = 0.36, Be.playHammerSlam(), xi = 0.16, ka(r, G, 4.2, 14251782), wt(r, Vt(r, G) + 0.6, G, "#f59e0b");
            let Oe = Math.min(4, 2 + Math.floor(ft.level * 0.2));
            _isDuelOnline() && _hitDuelOpponent(r, G, 4.2, Oe, "summon_golem", 0.55, false);
            he.forEach((Qe) => {
              if (Qe.defeated) return;
              let Ke = Qe.root.position.x - r, Rt = Qe.root.position.z - G, $t = Math.hypot(Ke, Rt);
              $t <= 4.2 && (Uo(Qe, 0.9), !Qe.isBoss && (Qe.pendingSkill = null, Qe.telegraphMesh.visible = false, Qe.dirTelegraphGroup && (Qe.dirTelegraphGroup.visible = false)), en(Qe, Oe, Ke / Math.max(0.01, $t), Rt / Math.max(0.01, $t), 9, false));
            }), Tt.forEach((Qe) => {
              if (!Qe.active) return;
              let Ke = Qe.root.position.x - r, Rt = Qe.root.position.z - G, $t = Math.hypot(Ke, Rt);
              $t <= 4.2 && _n(Qe, Oe, Ke / Math.max(0.01, $t), Rt / Math.max(0.01, $t), 9, false);
            });
          }
        } else {
          let D = le + Math.cos(Jt) * 2.6, F = ce - Math.sin(Jt) * 2.6, it = D - r, dt = F - G, Oe = Math.hypot(it, dt);
          if (Oe > 0.6) {
            B = true, xe.root.rotation.y = Math.atan2(it, dt);
            let Qe = 7.5;
            r += it / Oe * Qe * v, G += dt / Oe * Qe * v;
          }
        }
        let ge = Math.hypot(r, G);
        if (ge > tt - 1 && (r *= (tt - 1) / ge, G *= (tt - 1) / ge), xe.root.position.set(r, Vt(r, G), G), xe.hitFlashTimer > 0 ? (xe.coreMat.color.setHex(16777215), xe.coreMat.emissive.setHex(16007006), xe.coreMat.emissiveIntensity = 1.9) : (xe.coreMat.color.setHex(16707722), xe.coreMat.emissive.setHex(16096779), xe.coreMat.emissiveIntensity = 0.95 + Math.sin(oe * 6) * 0.25), pn > 0) {
          let F = -2 + (1 - pn / 0.36) * 2.4;
          xe.leftArmPivot.rotation.x = F, xe.rightArmPivot.rotation.x = F;
        } else if (B) {
          let D = Math.sin(oe * 8) * 0.52;
          xe.leftLegPivot.rotation.x = D, xe.rightLegPivot.rotation.x = -D, xe.leftArmPivot.rotation.x = -D * 0.65, xe.rightArmPivot.rotation.x = D * 0.65;
        } else xe.leftLegPivot.rotation.x = St.damp(xe.leftLegPivot.rotation.x, 0, 10, v), xe.rightLegPivot.rotation.x = St.damp(xe.rightLegPivot.rotation.x, 0, 10, v), xe.leftArmPivot.rotation.x = St.damp(xe.leftArmPivot.rotation.x, -0.15, 10, v), xe.rightArmPivot.rotation.x = St.damp(xe.rightArmPivot.rotation.x, -0.15, 10, v);
      }
      if (mn > 0) if (mn = Math.max(0, mn - v), hi = Math.max(0, hi - v), pi = Math.max(0, pi - v), Le.hitFlashTimer = Math.max(0, Le.hitFlashTimer - v), Le.hpBarGroup.lookAt(He.position), mn === 0) Le.root.visible = false, wt(Le.root.position.x, Le.root.position.y + 0.9, Le.root.position.z, "#34d399");
      else {
        let r = Le.root.position.x, G = Le.root.position.z, J = null, Q = null, B = null, ge = 26;
        he.forEach((dt) => {
          if (dt.defeated) return;
          let Oe = Math.hypot(dt.root.position.x - r, dt.root.position.z - G);
          Oe < ge && (ge = Oe, J = dt, Q = null, B = { x: dt.root.position.x, z: dt.root.position.z });
        }), Tt.forEach((dt) => {
          if (!dt.active) return;
          let Oe = Math.hypot(dt.root.position.x - r, dt.root.position.z - G);
          Oe < ge && (ge = Oe, J = null, Q = dt, B = { x: dt.root.position.x, z: dt.root.position.z });
        }), _isDuelOnline() && At.forEach((rp) => {
          let Oe = Math.hypot(rp.root.position.x - r, rp.root.position.z - G);
          Oe < ge && (ge = Oe, J = null, Q = null, B = { x: rp.root.position.x, z: rp.root.position.z });
        });
        let D = false;
        if (B) {
          let dt = B, Oe = dt.x - r, Qe = dt.z - G, Ke = Math.hypot(Oe, Qe);
          if (Le.root.rotation.y = Math.atan2(Oe, Qe), Ke > 1.7) {
            D = true;
            let Rt = jo ? 16.5 : 13.5;
            r += Oe / Math.max(0.01, Ke) * Rt * v, G += Qe / Math.max(0.01, Ke) * Rt * v;
          }
          if (_e && Ke <= 4.6 && hi <= 0) {
            hi = 1.25, pi = 0.28, Be.playTigerRoar();
            let Rt = Oe / Math.max(0.01, Ke), $t = Qe / Math.max(0.01, Ke);
            r = St.clamp(r + Rt * 1.4, -tt + 1, tt - 1), G = St.clamp(G + $t * 1.4, -tt + 1, tt - 1);
            let wa = Math.min(4, Math.max(2, Math.round(2.3 + ft.level * 0.16)));
            _isDuelOnline() && _hitDuelOpponent(r, G, jo ? 4.4 : 2.9, wa, "summon_tiger", jo ? 0.45 : 0, false);
            jo ? (ka(r, G, 4.4, 16498468), wt(r, Vt(r, G) + 0.85, G, "#fbbf24"), he.forEach((Kn) => {
              if (Kn.defeated) return;
              let Na = Kn.root.position.x - r, Sa = Kn.root.position.z - G, si = Math.hypot(Na, Sa);
              if (si <= 4.4 + (Kn.isBoss ? 0.6 : 0)) {
                Uo(Kn, 0.8);
                let An = Math.max(0.01, si);
                en(Kn, wa, Na / An, Sa / An, 8, false);
              }
            }), Tt.forEach((Kn) => {
              if (!Kn.active) return;
              let Na = Kn.root.position.x - r, Sa = Kn.root.position.z - G, si = Math.hypot(Na, Sa);
              if (si <= 4.4) {
                let An = Math.max(0.01, si);
                _n(Kn, wa, Na / An, Sa / An, 8, false);
              }
            })) : (ka(r, G, 2.4, 3462041), wt(r, Vt(r, G) + 0.8, G, "#34d399"), J ? en(J, wa, Rt, $t, 6, false) : Q && _n(Q, wa, Rt, $t, 6, false));
          }
        } else {
          let dt = le - Math.cos(Jt) * 2.1, Oe = ce + Math.sin(Jt) * 2.1, Qe = dt - r, Ke = Oe - G, Rt = Math.hypot(Qe, Ke);
          if (Rt > 0.6) {
            D = true, Le.root.rotation.y = Math.atan2(Qe, Ke);
            let $t = 12;
            r += Qe / Rt * $t * v, G += Ke / Rt * $t * v;
          }
        }
        let F = Math.hypot(r, G);
        F > tt - 1 && (r *= (tt - 1) / F, G *= (tt - 1) / F);
        let it = pi > 0 ? Math.sin(pi / 0.28 * Math.PI) * 0.55 : 0;
        if (Le.root.position.set(r, Vt(r, G) + it, G), Le.hitFlashTimer > 0 ? (Le.auraMat.color.setHex(16777215), Le.auraMat.emissive.setHex(16007006)) : jo ? (Le.auraMat.color.setHex(16707722), Le.auraMat.emissive.setHex(16096779)) : (Le.auraMat.color.setHex(7268279), Le.auraMat.emissive.setHex(1096065)), Le.tailPivot.rotation.y = Math.sin(oe * 9) * 0.45, Le.jawPivot.rotation.x = pi > 0 ? 0.52 : 0.08, D) {
          let dt = Math.sin(oe * 16) * 0.65;
          Le.frontLeftLeg.rotation.x = dt, Le.frontRightLeg.rotation.x = dt, Le.backLeftLeg.rotation.x = -dt, Le.backRightLeg.rotation.x = -dt;
        } else Le.frontLeftLeg.rotation.x = St.damp(Le.frontLeftLeg.rotation.x, 0, 12, v), Le.frontRightLeg.rotation.x = St.damp(Le.frontRightLeg.rotation.x, 0, 12, v), Le.backLeftLeg.rotation.x = St.damp(Le.backLeftLeg.rotation.x, 0, 12, v), Le.backRightLeg.rotation.x = St.damp(Le.backRightLeg.rotation.x, 0, 12, v);
      }
      Lt.forEach((r) => {
        if (!r.active) return;
        r.life = Math.max(0, r.life - v);
        let G = Math.sin(oe * 20 + r.orbitPhase) * 0.65;
        r.leftWingPivot.rotation.z = G, r.rightWingPivot.rotation.z = -G;
        let J = null, Q = 30;
        if (he.forEach((D) => {
          if (D.defeated) return;
          let F = Math.hypot(D.root.position.x - r.root.position.x, D.root.position.z - r.root.position.z);
          F < Q && (Q = F, J = { x: D.root.position.x, y: D.root.position.y + 1.25, z: D.root.position.z });
        }), Tt.forEach((D) => {
          if (!D.active) return;
          let F = Math.hypot(D.root.position.x - r.root.position.x, D.root.position.z - r.root.position.z);
          F < Q && (Q = F, J = { x: D.root.position.x, y: D.root.position.y + 0.85, z: D.root.position.z });
        }), _isDuelOnline() && At.forEach((rp) => {
          let F = Math.hypot(rp.root.position.x - r.root.position.x, rp.root.position.z - r.root.position.z);
          F < Q && (Q = F, J = { x: rp.root.position.x, y: rp.root.position.y + 1.2, z: rp.root.position.z });
        }), J && v > 0) {
          let D = J, F = D.x - r.root.position.x, it = D.y - r.root.position.y, dt = D.z - r.root.position.z, Oe = Math.max(0.01, Math.hypot(F, it, dt)), Qe = 19.5, Ke = 1 - Math.exp(-8.5 * v);
          r.vx += (F / Oe * Qe - r.vx) * Ke, r.vy += (it / Oe * Qe - r.vy) * Ke, r.vz += (dt / Oe * Qe - r.vz) * Ke;
        }
        r.root.position.x += r.vx * v, r.root.position.y += r.vy * v, r.root.position.z += r.vz * v, r.root.rotation.y = Math.atan2(r.vx, r.vz);
        let B = null;
        for (let D of he) if (!D.defeated && Math.hypot(D.root.position.x - r.root.position.x, D.root.position.y + 1.2 - r.root.position.y, D.root.position.z - r.root.position.z) < (D.isBoss ? 1.85 : 1.35)) {
          B = D;
          break;
        }
        let ge = null;
        if (!B) {
          for (let D of Tt) if (D.active && Math.hypot(D.root.position.x - r.root.position.x, D.root.position.y + 0.8 - r.root.position.y, D.root.position.z - r.root.position.z) < 1.25) {
            ge = D;
            break;
          }
        }
        let duelBatHit = false;
        if (!B && !ge && _isDuelOnline()) {
          for (let [, rp] of At.entries()) {
            if (Math.hypot(rp.root.position.x - r.root.position.x, rp.root.position.y + 1.2 - r.root.position.y, rp.root.position.z - r.root.position.z) < 1.55) {
              duelBatHit = true;
              break;
            }
          }
        }
        if (B) {
          let D = B, F = r.root.position.x, it = r.root.position.y, dt = r.root.position.z;
          r.active = false, r.life = 0, r.root.visible = false, D.chillTimer = Math.max(D.chillTimer, 1.8), ka(F, dt, 2.2, 14753096), wt(F, it, dt, "#e11d48");
          let Oe = Math.max(0.01, Math.hypot(r.vx, r.vz));
          en(D, r.damage, r.vx / Oe, r.vz / Oe, 5.5, false);
        } else if (ge) {
          let D = ge, F = r.root.position.x, it = r.root.position.y, dt = r.root.position.z;
          r.active = false, r.life = 0, r.root.visible = false, D.chillTimer = Math.max(D.chillTimer, 1.8), ka(F, dt, 2.2, 14753096), wt(F, it, dt, "#e11d48");
          let Oe = Math.max(0.01, Math.hypot(r.vx, r.vz));
          _n(D, r.damage, r.vx / Oe, r.vz / Oe, 5.5, false);
        } else if (duelBatHit) {
          let F = r.root.position.x, it = r.root.position.y, dt = r.root.position.z;
          r.active = false, r.life = 0, r.root.visible = false, ka(F, dt, 2.2, 14753096), wt(F, it, dt, "#e11d48");
          _hitDuelOpponent(F, dt, 2.4, r.damage, "summon_bat", 0.3, false);
        } else r.life <= 0 && (r.active = false, r.root.visible = false);
      });
      let Ps = ft.level >= 7 ? 2 : 1;
      if (na.forEach((r, G) => {
        if (!r.active) return;
        if (r.timer = Math.max(0, r.timer - v), r.attackCooldown = Math.max(0, r.attackCooldown - v), r.swingAnimTimer = Math.max(0, r.swingAnimTimer - v), r.hitFlashTimer = Math.max(0, r.hitFlashTimer - v), r.hpBarGroup.lookAt(He.position), r.timer <= 0 || r.hp <= 0) {
          r.active = false, r.root.visible = false, r.hpBarGroup.visible = false, wt(r.root.position.x, r.root.position.y + 0.9, r.root.position.z, "#34d399");
          return;
        }
        let J = r.root.position.x, Q = r.root.position.z, B = null, ge = null, D = null, F = 24;
        he.forEach((Qe) => {
          if (Qe.defeated) return;
          let Ke = Math.hypot(Qe.root.position.x - J, Qe.root.position.z - Q);
          Ke < F && (F = Ke, B = Qe, ge = null, D = { x: Qe.root.position.x, y: Qe.root.position.y, z: Qe.root.position.z });
        }), Tt.forEach((Qe) => {
          if (!Qe.active) return;
          let Ke = Math.hypot(Qe.root.position.x - J, Qe.root.position.z - Q);
          Ke < F && (F = Ke, B = null, ge = Qe, D = { x: Qe.root.position.x, y: Qe.root.position.y, z: Qe.root.position.z });
        }), _isDuelOnline() && At.forEach((rp) => {
          let Ke = Math.hypot(rp.root.position.x - J, rp.root.position.z - Q);
          Ke < F && (F = Ke, B = null, ge = null, D = { x: rp.root.position.x, y: rp.root.position.y, z: rp.root.position.z, isDuelTarget: true });
        });
        let it = false;
        if (D) {
          let Qe = D, Ke = Qe.x - J, Rt = Qe.z - Q, $t = Math.hypot(Ke, Rt);
          if (r.root.rotation.y = Math.atan2(Ke, Rt), $t > 2.05) {
            it = true;
            let wa = 7.6;
            J += Ke / Math.max(0.01, $t) * wa * v, Q += Rt / Math.max(0.01, $t) * wa * v;
          }
          if (_e && $t <= 2.85 && r.attackCooldown <= 0) {
            r.attackCooldown = 1.35, r.swingAnimTimer = 0.28, Be.playSwordSlash();
            let wa = Math.max(0.01, $t);
            wt(Qe.x, Qe.y + 1, Qe.z, "#34d399");
            if (Qe.isDuelTarget) _hitDuelOpponent(J, Q, 3.1, Math.max(1.4, Ps), "summon_undead", 0, false);
            else if (B) en(B, Ps, Ke / wa, Rt / wa, 5.5, false);
            else if (ge) _n(ge, Ps, Ke / wa, Rt / wa, 5.5, false);
          }
        } else {
          let Qe = Jt + (G - 3) * 0.55, Ke = le + Math.sin(Qe) * 2.8, Rt = ce + Math.cos(Qe) * 2.8, $t = Ke - J, wa = Rt - Q, Kn = Math.hypot($t, wa);
          Kn > 0.65 && (it = true, r.root.rotation.y = Math.atan2($t, wa), J += $t / Kn * 8.2 * v, Q += wa / Kn * 8.2 * v);
        }
        let dt = Math.hypot(J, Q);
        dt > tt - 1 && (J *= (tt - 1) / dt, Q *= (tt - 1) / dt), du[G] > 0 && (du[G] = Math.max(0, du[G] - v));
        let Oe = du[G] / 0.45 * 1.35;
        if (r.root.position.set(J, Vt(J, Q) - Oe, Q), r.hitFlashTimer > 0 ? (r.coreMat.color.setHex(16777215), r.coreMat.emissive.setHex(16007006)) : (r.coreMat.color.setHex(7268279), r.coreMat.emissive.setHex(1096065)), r.swingAnimTimer > 0) {
          let Qe = 1 - r.swingAnimTimer / 0.28;
          r.rightArmPivot.rotation.x = -1.7 + Qe * 2.3, r.leftArmPivot.rotation.x = -0.35;
        } else if (it) {
          let Qe = Math.sin(oe * 9.5 + G) * 0.55;
          r.leftLegPivot.rotation.x = Qe, r.rightLegPivot.rotation.x = -Qe, r.leftArmPivot.rotation.x = -Qe * 0.55, r.rightArmPivot.rotation.x = Qe * 0.55 - 0.25;
        } else r.leftLegPivot.rotation.x = St.damp(r.leftLegPivot.rotation.x, 0, 10, v), r.rightLegPivot.rotation.x = St.damp(r.rightLegPivot.rotation.x, 0, 10, v), r.rightArmPivot.rotation.x = St.damp(r.rightArmPivot.rotation.x, -0.25, 10, v);
      }), al > 0) {
        al = Math.max(0, al - v), t0 -= v, p1.rotation.y += v * 7.5, g1.rotation.y -= v * 5.2, _S.forEach((B, ge) => {
          B.rotation.z += v * (4.5 + ge * 1.1) * (ge % 2 === 0 ? 1 : -1);
        });
        let r = al < 0.7 ? al / 0.7 : 1, G = 1 + Math.sin(oe * 12) * 0.07;
        Qo.scale.set(G, 0.85 + 0.15 * r, G), yh.forEach((B) => {
          B.mat.opacity = B.baseOpacity * r;
        });
        let J = null, Q = 26;
        if (he.forEach((B) => {
          if (B.defeated) return;
          let ge = Math.hypot(B.root.position.x - Gn, B.root.position.z - Fn);
          ge < Q && (Q = ge, J = { x: B.root.position.x, z: B.root.position.z });
        }), Tt.forEach((B) => {
          if (!B.active) return;
          let ge = Math.hypot(B.root.position.x - Gn, B.root.position.z - Fn);
          ge < Q && (Q = ge, J = { x: B.root.position.x, z: B.root.position.z });
        }), _isDuelOnline() && At.forEach((rp) => {
          let ge = Math.hypot(rp.root.position.x - Gn, rp.root.position.z - Fn);
          ge < Q && (Q = ge, J = { x: rp.root.position.x, z: rp.root.position.z });
        }), J && Q > 0.8) {
          let B = J, ge = B.x - Gn, D = B.z - Fn;
          Gn += ge / Q * 6 * v, Fn += D / Q * 6 * v;
          let F = Math.hypot(Gn, Fn);
          F > tt - 2 && (Gn *= (tt - 2) / F, Fn *= (tt - 2) / F);
        }
        Qo.position.set(Gn, Vt(Gn, Fn), Fn), he.forEach((B) => {
          if (B.defeated) return;
          let ge = Gn - B.root.position.x, D = Fn - B.root.position.z, F = Math.hypot(ge, D);
          if (F < 13.5 && F > 0.7) {
            let it = B.isBoss ? 3.5 : 6.8;
            B.root.position.x += ge / F * it * v, B.root.position.z += D / F * it * v;
          }
        }), Tt.forEach((B) => {
          if (!B.active) return;
          let ge = Gn - B.root.position.x, D = Fn - B.root.position.z, F = Math.hypot(ge, D);
          F < 13.5 && F > 0.7 && (B.root.position.x += ge / F * 6.8 * v, B.root.position.z += D / F * 6.8 * v);
        }), Jn.forEach((B) => {
          !B.active || !B.isEnemy || Math.hypot(B.mesh.position.x - Gn, B.mesh.position.z - Fn) < 5.2 && (B.active = false, B.mesh.visible = false);
        }), t0 <= 0 && (t0 = 0.42, _isDuelOnline() && _hitDuelOpponent(Gn, Fn, 6.2, vh, "ulti", 0, false), he.forEach((B) => {
          if (B.defeated) return;
          let ge = B.root.position.x - Gn, D = B.root.position.z - Fn, F = Math.hypot(ge, D);
          if (F <= 6.2 + (B.isBoss ? 0.6 : 0)) {
            let it = Math.max(0.01, F);
            en(B, vh, ge / it, D / it, 3.5, false), wt(B.root.position.x, B.root.position.y + 1.2, B.root.position.z, "#f97316");
          }
        }), Tt.forEach((B) => {
          if (!B.active) return;
          let ge = B.root.position.x - Gn, D = B.root.position.z - Fn, F = Math.hypot(ge, D);
          if (F <= 6.2) {
            let it = Math.max(0.01, F);
            _n(B, vh, ge / it, D / it, 3.5, false);
          }
        })), al === 0 && (Qo.visible = false, Be.playFireBurst(), ka(Gn, Fn, 7.2, 16347926), wt(Gn, Vt(Gn, Fn) + 1.4, Fn, "#ef4444"), _isDuelOnline() && _hitDuelOpponent(Gn, Fn, 7.2, vh * 2, "ulti", 0.85, false), he.forEach((B) => {
          if (B.defeated) return;
          let ge = B.root.position.x - Gn, D = B.root.position.z - Fn, F = Math.hypot(ge, D);
          if (F <= 7.2) {
            Uo(B, 1.8);
            let it = Math.max(0.01, F);
            en(B, vh * 2, ge / it, D / it, 12, false);
          }
        }), Tt.forEach((B) => {
          if (!B.active) return;
          let ge = B.root.position.x - Gn, D = B.root.position.z - Fn, F = Math.hypot(ge, D);
          if (F <= 7.2) {
            let it = Math.max(0.01, F);
            _n(B, vh * 2, ge / it, D / it, 12, false);
          }
        }));
      }
      if (Zl.forEach((r) => {
        if (r.life > 0) {
          r.life = Math.max(0, r.life - v);
          let ratio = r.life / Math.max(0.05, r.maxLife || 0.24);
          let thickness = 0.25 + ratio * 0.85;
          r.mesh.scale.set(thickness, r.baseLen || r.mesh.scale.y, thickness);
          r.mat.opacity = Math.min(0.95, ratio * 0.95);
          r.life === 0 && (r.mesh.visible = false);
        }
      }), jl.forEach((r) => {
        if (r.life > 0) {
          r.life = Math.max(0, r.life - v);
          let G = 1 - r.life / Math.max(0.05, r.maxLife);
          let eased = 1 - (1 - G) * (1 - G);
          r.mesh.scale.setScalar(0.35 + eased * (r.maxRadius - 0.35));
          r.mesh.rotation.z += v * 2.4;
          r.mat.opacity = Math.pow(1 - G, 1.35) * 0.92;
          r.life === 0 && (r.mesh.visible = false);
        }
      }), S1.forEach((r) => {
        if (!r.active) return;
        let G = Vt(r.x, r.z);
        if (r.detonated) {
          if (r.fallMesh.visible = false, r.detonateLife = Math.max(0, r.detonateLife - v), r.lingerTimer = Math.max(0, r.lingerTimer - v), r.beamMat.opacity = Math.max(0, r.detonateLife / 0.42 * 0.85), r.detonateLife <= 0 && (r.beamMesh.visible = false), r.zoneKind === "root" && r.lingerTimer > 0) {
            let J = Math.min(1.05, Math.max(0.15, r.lingerTimer / 0.45));
            r.rootClusterGroup.scale.y = J;
          }
          if (r.lingerTimer > 0 && _e) {
            let J = Math.min(1, r.lingerTimer / 0.7);
            r.ringMat.opacity = 0.45 * J, r.poolMat.opacity = (0.36 + Math.sin(oe * 6) * 0.08) * J, r.debuffTickAccum -= v, r.debuffTickAccum <= 0 && (r.debuffTickAccum = 0.55, Math.hypot(le - r.x, ce - r.z) < r.radius && _t < G + 1.55 && (r.zoneKind === "poison" ? ss("poison", 3.2) : r.zoneKind === "inferno" ? ss("burn", 2.6) : r.zoneKind === "abyss" ? ss("curse", 2.4) : r.zoneKind === "root" && ss("root", 1.4)));
          } else r.ringMat.opacity = Math.max(0, r.detonateLife / 0.42 * 0.65);
          r.detonateLife <= 0 && r.lingerTimer <= 0 && (r.active = false, r.ringMesh.visible = false, r.borderMesh.visible = false, r.beamMesh.visible = false, r.fallMesh.visible = false, r.poolMesh.visible = false, r.rootClusterGroup.visible = false);
        } else {
          r.timer -= v;
          let J = 1 - Math.max(0, r.timer) / Math.max(0.05, r.duration);
          let impendPulse = J > 0.72 ? (1 + Math.sin(oe * 38) * 0.055) : 1;
          if (r.fallMesh.visible) {
            r.fallMesh.position.set(r.x, G + 0.5 + (1 - J * J) * 14.2, r.z);
            r.fallMesh.rotation.x += v * 5.8, r.fallMesh.rotation.y += v * 7.2;
          }
          if (r.ringMesh.scale.setScalar(r.radius * (0.28 + J * 0.72)), r.ringMat.opacity = Math.min(0.96, 0.48 + J * 0.48 + (J > 0.72 ? 0.08 : 0)), r.borderMesh.visible = true, r.borderMesh.scale.setScalar(r.radius * impendPulse), _e && r.zoneKind === "abyss" && oo <= 0) {
            let Q = r.x - le, B = r.z - ce, ge = Math.hypot(Q, B);
            ge < r.radius * 2.2 && ge > 0.45 && (le += Q / ge * 2.35 * v, ce += B / ge * 2.35 * v);
          }
          if (r.timer <= 0) {
            r.detonated = true, r.detonateLife = 0.42, r.borderMesh.visible = false, r.fallMesh.visible = false, r.beamMesh.position.set(r.x, G + 8, r.z), r.beamMesh.visible = true, r.zoneKind === "root" ? (r.rootClusterGroup.visible = true, r.rootClusterGroup.scale.set(Math.max(0.85, r.radius * 0.45), 1.05, Math.max(0.85, r.radius * 0.45)), r.poolMesh.visible = true, r.poolMat.opacity = 0.32) : (r.zoneKind === "poison" || r.zoneKind === "inferno" || r.zoneKind === "abyss") && (r.poolMesh.visible = true, r.poolMat.opacity = 0.46), Be.playHammerSlam();
            let Q = r.zoneKind === "root" ? "#22c55e" : r.zoneKind === "poison" ? "#10b981" : r.zoneKind === "inferno" ? "#f97316" : r.zoneKind === "abyss" ? "#e11d48" : "#f43f5e";
            if (wt(r.x, G + 0.6, r.z, Q), _e) {
              let B = Math.hypot(le - r.x, ce - r.z), ge = r.tallReach ? 4.8 : 1.35, D = _t > G + ge;
              if (B < r.radius && !D) {
                let F = (le - r.x) / Math.max(0.01, B), it = (ce - r.z) / Math.max(0.01, B);
                lc(F, it, r.damageAmount), r.zoneKind === "root" ? ss("root", 1.8) : r.zoneKind === "poison" ? ss("poison", 3.5) : r.zoneKind === "inferno" ? ss("burn", 3) : r.zoneKind === "abyss" || r.zoneKind === "aether" ? ss("curse", 2.8) : r.zoneKind === "frost" && oo <= 0 && (Qs = Math.max(Qs, 2.8));
              }
              if (Fa > 0 && xe.hp > 0) {
                let F = Math.hypot(xe.root.position.x - r.x, xe.root.position.z - r.z);
                F < r.radius + 0.5 && To("golem", r.damageAmount, (xe.root.position.x - r.x) / Math.max(0.01, F), (xe.root.position.z - r.z) / Math.max(0.01, F));
              }
              if (mn > 0 && Le.hp > 0) {
                let F = Math.hypot(Le.root.position.x - r.x, Le.root.position.z - r.z);
                F < r.radius + 0.35 && To("tiger", r.damageAmount, (Le.root.position.x - r.x) / Math.max(0.01, F), (Le.root.position.z - r.z) / Math.max(0.01, F));
              }
              na.forEach((F, it) => {
                if (!F.active || F.hp <= 0) return;
                let dt = Math.hypot(F.root.position.x - r.x, F.root.position.z - r.z);
                dt < r.radius + 0.35 && To("undead", r.damageAmount, (F.root.position.x - r.x) / Math.max(0.01, dt), (F.root.position.z - r.z) / Math.max(0.01, dt), it);
              });
            }
          }
        }
      }), bossWaves.forEach((bw) => {
        if (!bw.active) return;
        bw.life = Math.max(0, bw.life - v);
        let prog = 1 - bw.life / Math.max(0.05, bw.maxLife);
        let fade = bw.life < 0.2 ? bw.life / 0.2 : 1;
        bw.mat.opacity = 0.84 * fade;
        bw.coreMat.opacity = 0.92 * fade;
        let applyWaveStatus = () => {
          if (!bw.statusKind) return;
          if (bw.statusKind === "burn") ss("burn", 2.4);
          else if (bw.statusKind === "root") ss("root", 1.45);
          else if (bw.statusKind === "poison") ss("poison", 3.0);
          else if (bw.statusKind === "curse") ss("curse", 2.4);
          else if (bw.statusKind === "frost" && oo <= 0) Qs = Math.max(Qs, 2.4);
        };
        if (bw.waveKind === "ring") {
          bw.radius = Math.min(bw.maxRadius, bw.radius + bw.speed * v);
          let gy = Vt(bw.x, bw.z);
          bw.root.position.set(bw.x, gy, bw.z);
          bw.ringGroup.scale.set(bw.radius, 0.9 + (1 - prog) * 0.45, bw.radius);
          bw.ringGroup.rotation.y += v * 2.2;
          if (_e && !qt.current && !bw.hitPlayer) {
            let pd = Math.hypot(le - bw.x, ce - bw.z);
            if (Math.abs(pd - bw.radius) <= 1.2 && _t < gy + bw.height) {
              bw.hitPlayer = true;
              lc((le - bw.x) / Math.max(0.01, pd), (ce - bw.z) / Math.max(0.01, pd), bw.damage);
              applyWaveStatus();
            }
          }
          if (_e && !_isCoopGuest()) {
            if (Fa > 0 && xe.hp > 0 && !bw.hitSummons.has("golem")) {
              let sd = Math.hypot(xe.root.position.x - bw.x, xe.root.position.z - bw.z);
              if (Math.abs(sd - bw.radius) <= 1.35) { bw.hitSummons.add("golem"); To("golem", bw.damage, (xe.root.position.x - bw.x) / Math.max(0.01, sd), (xe.root.position.z - bw.z) / Math.max(0.01, sd)); }
            }
            if (mn > 0 && Le.hp > 0 && !bw.hitSummons.has("tiger")) {
              let sd = Math.hypot(Le.root.position.x - bw.x, Le.root.position.z - bw.z);
              if (Math.abs(sd - bw.radius) <= 1.25) { bw.hitSummons.add("tiger"); To("tiger", bw.damage, (Le.root.position.x - bw.x) / Math.max(0.01, sd), (Le.root.position.z - bw.z) / Math.max(0.01, sd)); }
            }
          }
        } else if (bw.waveKind === "sweep") {
          bw.x += bw.dirX * bw.speed * v;
          bw.z += bw.dirZ * bw.speed * v;
          let gy = Vt(bw.x, bw.z);
          let curHalfW = bw.maxRadius * (0.72 + prog * 0.45);
          bw.root.position.set(bw.x, gy, bw.z);
          bw.sweepGroup.scale.set(Math.max(0.7, curHalfW * 0.52), 1 + prog * 0.2, 1 + prog * 0.25);
          if (_e && !qt.current && !bw.hitPlayer) {
            let dx = le - bw.x, dz = ce - bw.z;
            let fwd = dx * bw.dirX + dz * bw.dirZ;
            let lat = dx * bw.dirZ - dz * bw.dirX;
            if (Math.abs(fwd) <= 1.45 && Math.abs(lat) <= curHalfW && _t < gy + bw.height) {
              bw.hitPlayer = true;
              lc(bw.dirX, bw.dirZ, bw.damage);
              applyWaveStatus();
            }
          }
        } else if (bw.waveKind === "vortex") {
          let gy = Vt(bw.x, bw.z);
          bw.root.position.set(bw.x, gy, bw.z);
          bw.vortexGroup.rotation.y += v * 6.5;
          let pulse = 0.92 + Math.sin(oe * 10) * 0.08;
          bw.vortexGroup.scale.set(bw.maxRadius * 0.56 * pulse, 0.95 + Math.sin(oe * 8) * 0.08, bw.maxRadius * 0.56 * pulse);
          if (_e && !qt.current) {
            let vx = bw.x - le, vz = bw.z - ce, vd0 = Math.hypot(vx, vz);
            if (oo <= 0 && vd0 < bw.maxRadius * 1.95 && vd0 > 0.55) {
              le += (vx / vd0) * 2.4 * v;
              ce += (vz / vd0) * 2.4 * v;
            }
            bw.tickAccum -= v;
            if (bw.tickAccum <= 0 && vd0 < bw.maxRadius && _t < gy + bw.height) {
              bw.tickAccum = 0.82;
              lc((le - bw.x) / Math.max(0.01, vd0), (ce - bw.z) / Math.max(0.01, vd0), bw.damage);
              applyWaveStatus();
            }
          }
        } else if (bw.waveKind === "wind_pillar") {
          let gy = Vt(bw.x, bw.z);
          bw.root.position.set(bw.x, gy, bw.z);
          bw.pillarGroup.rotation.y += v * 8.2;
          let eruptY = prog < 0.22 ? 0.25 + (prog / 0.22) * 0.95 : 1.2 * fade;
          bw.pillarGroup.scale.set(bw.maxRadius * 0.52, Math.max(0.15, eruptY), bw.maxRadius * 0.52);
          if (_e && !qt.current && !bw.hitPlayer && prog >= 0.14 && prog <= 0.85) {
            let pd = Math.hypot(le - bw.x, ce - bw.z);
            if (pd < bw.maxRadius && _t < gy + bw.height) {
              bw.hitPlayer = true;
              lc((le - bw.x) / Math.max(0.01, pd), (ce - bw.z) / Math.max(0.01, pd), bw.damage);
              applyWaveStatus();
            }
          }
        }
        if (bw.life <= 0) {
          bw.active = false;
          bw.root.visible = false;
        }
      }), Eo > 0) {
        Eo = Math.max(0, Eo - v);
        let r = Eo < 1.6 ? Eo / 1.6 : 1, G = Eo > 4.2 ? 0.4 + (4.5 - Eo) / 0.3 * 0.6 : 1;
        Ia.forEach((J) => {
          J.mat.opacity = J.baseOpacity * r;
        }), oa.forEach((J, Q) => {
          let B = 0.22 * G * (0.3 + 0.7 * r);
          J.position.y = B + (Q % 2 === 0 ? 0.03 : 0);
        }), Eo === 0 && (ma.visible = false);
      }
      if (d1) {
        uu = Math.max(0, uu - v);
        let r = 1 - uu / b3;
        Md += el * 22.5 * v, Ed += tl * 22.5 * v;
        let G = Vt(Md, Ed) + 1.15, J = 1.15 + r * 3.5;
        io.position.set(Md, G, Ed), io.scale.set(J, 1 + r * 0.3, 1.15 + r * 0.45);
        let Q = uu < 0.25 ? uu / 0.25 : 1;
        Cs.forEach((ge) => {
          ge.mat.opacity = ge.baseOpacity * Q;
        });
        let B = 2.1 + r * 4.4;
        he.forEach((ge) => {
          if (ge.defeated || f1.has(ge)) return;
          let D = ge.root.position.x - Md, F = ge.root.position.z - Ed, it = D * el + F * tl, dt = D * tl - F * el;
          Math.abs(it) <= 2.6 + (ge.isBoss ? 0.8 : 0) && Math.abs(dt) <= B + (ge.isBoss ? 0.9 : 0) && (f1.add(ge), Uo(ge, 1.8), en(ge, TS, el, tl, 11, false), wt(ge.root.position.x, ge.root.position.y + 1.2, ge.root.position.z, "#f97316"));
        }), Tt.forEach((ge) => {
          if (!ge.active || h1.has(ge)) return;
          let D = ge.root.position.x - Md, F = ge.root.position.z - Ed, it = D * el + F * tl, dt = D * tl - F * el;
          Math.abs(it) <= 2.6 && Math.abs(dt) <= B && (h1.add(ge), _n(ge, TS, el, tl, 11, false));
        }), Jn.forEach((ge) => {
          if (!ge.active || !ge.isEnemy) return;
          let D = ge.mesh.position.x - Md, F = ge.mesh.position.z - Ed, it = D * el + F * tl, dt = D * tl - F * el;
          Math.abs(it) <= 2.4 && Math.abs(dt) <= B && (ge.active = false, ge.mesh.visible = false);
        }), uu <= 0 && (d1 = false, io.visible = false);
      }
      if (Sr > 0) {
        Sr = Math.max(0, Sr - v);
        let r = 1 - Sr / Math.max(0.05, Rs);
        y.slashArcMaterial.opacity = Sr / Math.max(0.05, Rs) * 0.85, y.slashArcMesh.rotation.z = $s + r * nc, Sr === 0 && (y.slashArcMesh.visible = false);
      }
      if (Js > 0) {
        Js = Math.max(0, Js - v);
        let r = 1 - Js / 0.55;
        y.pulseRing.scale.setScalar(1 + r * 10.5), y.pulseMaterial.opacity = (1 - r) * 0.85, Js === 0 && (y.pulseRing.visible = false);
      }
      _coopAliveCount = 0;
      let _isOnlineCoopPlaying = we === "playing" && !gt && rt.current === "online" && coopMatchModeRef.current === "coop3";
      if (_isOnlineCoopPlaying) {
        let _locId0 = Qt.current || "local";
        if (!qt.current) {
          let _sl0 = _coopAlivePlayers[_coopAliveCount++];
          _sl0.id = _locId0, _sl0.x = le, _sl0.y = _t, _sl0.z = ce, _sl0.isLocal = true;
        }
        let _snapP = Wt.current?.players;
        if (Array.isArray(_snapP)) {
          for (let pi0 = 0; pi0 < _snapP.length && _coopAliveCount < _coopAlivePlayers.length; pi0++) {
            let sp = _snapP[pi0];
            if (!sp || !sp.id || sp.id === _locId0 || sp.connected === false || sp.downed || (typeof sp.hp === "number" && sp.hp <= 0)) continue;
            let rpObj = At.get(sp.id);
            let rx0 = rpObj ? rpObj.root.position.x : (typeof sp.x === "number" ? sp.x : 0);
            let rz0 = rpObj ? rpObj.root.position.z : (typeof sp.z === "number" ? sp.z : 0);
            let ry0 = rpObj ? rpObj.root.position.y : (typeof sp.y === "number" ? sp.y : Vt(rx0, rz0));
            let _sl1 = _coopAlivePlayers[_coopAliveCount++];
            _sl1.id = sp.id, _sl1.x = rx0, _sl1.y = ry0, _sl1.z = rz0, _sl1.isLocal = false;
          }
        }
      } else if (_e) {
        let _slSolo = _coopAlivePlayers[_coopAliveCount++];
        _slSolo.id = Qt.current || "local", _slSolo.x = le, _slSolo.y = _t, _slSolo.z = ce, _slSolo.isLocal = true;
      }
      // Keep enemy, boss, and minion AI fully active whenever at least one Co-op teammate is alive (even if Host is downed!)
      let _aiActive = _e || (_isOnlineCoopPlaying && _coopAliveCount > 0);
      if (_coopAliveCount === 0) {
        let _slFallback = _coopAlivePlayers[_coopAliveCount++];
        _slFallback.id = Qt.current || "local", _slFallback.x = le, _slFallback.y = _t, _slFallback.z = ce, _slFallback.isLocal = true;
      }
      Jn.forEach((r) => {
        if (!r.active) return;
        if (r.life -= v, r.homingTarget !== "none" && r.homingTimer > 0 && v > 0) {
          if (r.homingTimer = Math.max(0, r.homingTimer - v), r.homingTarget === "enemy") {
            let _duelHoming = _isDuelOnline();
            let B = null, ge = _duelHoming ? 26 : 18;
            if (he.forEach((D) => {
              if (D.defeated || r.hitSet.has(D)) return;
              let F = Math.hypot(D.root.position.x - r.mesh.position.x, D.root.position.z - r.mesh.position.z);
              F < ge && (ge = F, B = { x: D.root.position.x, y: D.root.position.y + 1.25, z: D.root.position.z });
            }), Tt.forEach((D) => {
              if (!D.active || r.hitMinionSet.has(D)) return;
              let F = Math.hypot(D.root.position.x - r.mesh.position.x, D.root.position.z - r.mesh.position.z);
              F < ge && (ge = F, B = { x: D.root.position.x, y: D.root.position.y + 0.85, z: D.root.position.z });
            }), _duelHoming && At.forEach((rp) => {
              if (r.hitSet.has(rp)) return;
              let F = Math.hypot(rp.root.position.x - r.mesh.position.x, rp.root.position.z - r.mesh.position.z);
              F < ge && (ge = F, B = { x: rp.root.position.x, y: rp.root.position.y + 1.2, z: rp.root.position.z });
            }), B) {
              let D = B, F = Math.max(1, Math.hypot(r.vx, r.vy, r.vz));
              wn.set(D.x - r.mesh.position.x, D.y - r.mesh.position.y, D.z - r.mesh.position.z).normalize().multiplyScalar(F);
              let it = 1 - Math.exp(-9.5 * v);
              r.vx += (wn.x - r.vx) * it, r.vy += (wn.y - r.vy) * it, r.vz += (wn.z - r.vz) * it;
            }
          } else if (r.homingTarget === "player" && _aiActive) {
            let B = _coopAlivePlayers[0].x, ge = _coopAlivePlayers[0].y + 1.15, D = _coopAlivePlayers[0].z, F = 9999;
            for (let pi0 = 0; pi0 < _coopAliveCount; pi0++) {
              let cp0 = _coopAlivePlayers[pi0];
              let pd0 = Math.hypot(cp0.x - r.mesh.position.x, cp0.z - r.mesh.position.z);
              if (pd0 < F) { F = pd0; B = cp0.x; ge = cp0.y + 1.15; D = cp0.z; }
            }
            if (Fa > 0 && xe.hp > 0) {
              let Oe = Math.hypot(xe.root.position.x - r.mesh.position.x, xe.root.position.z - r.mesh.position.z);
              Oe < F && (F = Oe, B = xe.root.position.x, ge = xe.root.position.y + 1.25, D = xe.root.position.z);
            }
            if (mn > 0 && Le.hp > 0) {
              let Oe = Math.hypot(Le.root.position.x - r.mesh.position.x, Le.root.position.z - r.mesh.position.z);
              Oe < F && (F = Oe, B = Le.root.position.x, ge = Le.root.position.y + 0.85, D = Le.root.position.z);
            }
            na.forEach((Oe) => {
              if (!Oe.active || Oe.hp <= 0) return;
              let Qe = Math.hypot(Oe.root.position.x - r.mesh.position.x, Oe.root.position.z - r.mesh.position.z);
              Qe < F && (F = Qe, B = Oe.root.position.x, ge = Oe.root.position.y + 1.05, D = Oe.root.position.z);
            });
            let it = Math.max(1, Math.hypot(r.vx, r.vy, r.vz));
            wn.set(B - r.mesh.position.x, ge - r.mesh.position.y, D - r.mesh.position.z).normalize().multiplyScalar(it);
            let dt = 1 - Math.exp(-3.8 * v);
            r.vx += (wn.x - r.vx) * dt, r.vy += (wn.y - r.vy) * dt, r.vz += (wn.z - r.vz) * dt;
          }
        }
        r.mesh.position.x += r.vx * v, r.mesh.position.y += r.vy * v, r.mesh.position.z += r.vz * v, Math.abs(r.mesh.scale.z - r.mesh.scale.x) > 0.15 ? (wn.set(r.vx, r.vy, r.vz), wn.lengthSq() > 0.01 && (wn.normalize(), r.mesh.quaternion.setFromUnitVectors(gS, wn))) : (r.mesh.rotation.y += v * 6.5, r.mesh.rotation.x += v * 3.8);
        let G = false, J = Vt(r.mesh.position.x, r.mesh.position.z), Q = pS(r.mesh.position.x, r.mesh.position.y, r.mesh.position.z, J, 0.36, _cachedColliders, Ft);
        if (r.visualOnly) {
          if (Q && !r.isPiercing) {
            if (r.aoeBlastRadius > 0) ka(r.mesh.position.x, r.mesh.position.z, r.aoeBlastRadius, r.aoeBlastColor, 0.32);
            wt(r.mesh.position.x, r.mesh.position.y, r.mesh.position.z, "#94a3b8", 5);
            G = true;
          }
          if (!G && !r.isPiercing) {
            for (let B of he) {
              if (B.defeated) continue;
              let ge = B.root.position.x - r.mesh.position.x, D = B.root.position.y + 1.25 - r.mesh.position.y, F = B.root.position.z - r.mesh.position.z, it = B.isBoss ? 1.7 : 1.3;
              if (ge * ge + D * D + F * F < it * it) {
                if (r.aoeBlastRadius > 0) ka(r.mesh.position.x, r.mesh.position.z, r.aoeBlastRadius, r.aoeBlastColor, 0.32);
                wt(r.mesh.position.x, r.mesh.position.y, r.mesh.position.z, "#38bdf8", 5);
                G = true;
                break;
              }
            }
          }
          if (!G && !r.isPiercing && _isDuelOnline()) {
            let ge = le - r.mesh.position.x, D = _t + 1.2 - r.mesh.position.y, F = ce - r.mesh.position.z;
            if (ge * ge + D * D + F * F < 1.65) {
              if (r.aoeBlastRadius > 0) ka(r.mesh.position.x, r.mesh.position.z, r.aoeBlastRadius, r.aoeBlastColor, 0.32);
              G = true;
            }
          }
          (G || r.life <= 0) && (r.active = false, r.mesh.visible = false);
          return;
        }
        if (Q) {
          if (!r.isEnemy && Q.destructible) {
            Ft.add(Q.id), ne.setIcePillarBroken(Q.id, true), at.current.onCoopDestroyObstacle?.(Q.id), ka(Q.x, Q.z, 3.2, 8246268), wt(Q.x, Vt(Q.x, Q.z) + 1.4, Q.z, "#7dd3fc"), il("PILAR ES HANCUR!", Q.x, Vt(Q.x, Q.z) + 2.2, Q.z, "#7dd3fc", true), _h(Q.x, Q.z);
          } else {
            wt(r.mesh.position.x, r.mesh.position.y, r.mesh.position.z, "#94a3b8");
          }
          if (!r.isEnemy && r.aoeBlastRadius > 0 && _isDuelOnline()) {
            ka(r.mesh.position.x, r.mesh.position.z, r.aoeBlastRadius, r.aoeBlastColor);
            _hitDuelOpponent(r.mesh.position.x, r.mesh.position.z, r.aoeBlastRadius, Math.max(1, r.damage * 0.75), r.sourceSkill || "projectile", 0, r.grantUlti);
          }
          if (!r.isPiercing) G = true;
        }
        if (r.isEnemy) {
          if (_e) {
            let B = le - r.mesh.position.x, ge = _t + 1.15 - r.mesh.position.y, D = ce - r.mesh.position.z, F = Tn > 0 || ii > 0;
            if (Math.hypot(B, ge, D) < (F ? 1.28 : 1.08)) {
              let it = Math.max(0.01, Math.hypot(r.vx, r.vz));
              lc(r.vx / it, r.vz / it, r.damage), r.appliesChill && fe.current >= 8 && ss("poison", 2.8), G = true;
            } else if (Fa > 0 && xe.hp > 0 && Math.hypot(xe.root.position.x - r.mesh.position.x, xe.root.position.y + 1.25 - r.mesh.position.y, xe.root.position.z - r.mesh.position.z) < 1.38) {
              let it = Math.max(0.01, Math.hypot(r.vx, r.vz));
              To("golem", r.damage, r.vx / it, r.vz / it), G = true;
            } else if (mn > 0 && Le.hp > 0 && Math.hypot(Le.root.position.x - r.mesh.position.x, Le.root.position.y + 0.85 - r.mesh.position.y, Le.root.position.z - r.mesh.position.z) < 1.15) {
              let it = Math.max(0.01, Math.hypot(r.vx, r.vz));
              To("tiger", r.damage, r.vx / it, r.vz / it), G = true;
            } else for (let it = 0; it < na.length; it++) {
              let dt = na[it];
              if (!(!dt.active || dt.hp <= 0) && Math.hypot(dt.root.position.x - r.mesh.position.x, dt.root.position.y + 1.05 - r.mesh.position.y, dt.root.position.z - r.mesh.position.z) < 1.05) {
                let Oe = Math.max(0.01, Math.hypot(r.vx, r.vz));
                To("undead", r.damage, r.vx / Oe, r.vz / Oe, it), G = true;
                break;
              }
            }
          }
        } else {
          for (let B of he) {
            if (B.defeated || r.hitSet.has(B)) continue;
            let ge = B.root.position.x - r.mesh.position.x, D = B.root.position.y + 1.25 - r.mesh.position.y, F = B.root.position.z - r.mesh.position.z, it = (B.isBoss ? 1.7 : 1.3) + (r.isPiercing ? 0.55 : 0);
            if (ge * ge + D * D + F * F < it * it) {
              r.hitSet.add(B), r.appliesChill && (B.chillTimer = Math.max(B.chillTimer, 2.8 + De.chillDurationBonusSec)), r.appliesStun && Uo(B, 1.8);
              let dt = Math.max(0.01, Math.hypot(r.vx, r.vz));
              if (en(B, r.damage, r.vx / dt, r.vz / dt, 6, r.grantUlti), r.triggersChain) {
                let Oe = 0, Qe = Math.max(2, Math.round(r.damage * 0.65));
                for (let Ke of he) {
                  if (Ke === B || Ke.defeated || Oe >= 2) continue;
                  let Rt = Ke.root.position.x - B.root.position.x, $t = Ke.root.position.z - B.root.position.z, wa = Math.hypot(Rt, $t);
                  wa <= 7.2 && (Oe += 1, Be.playChainLightning(), Ph(B.root.position.x, B.root.position.y + 1.3, B.root.position.z, Ke.root.position.x, Ke.root.position.y + 1.3, Ke.root.position.z, 15235577), wt(Ke.root.position.x, Ke.root.position.y + 1.3, Ke.root.position.z, "#e879f9"), en(Ke, Qe, Rt / Math.max(0.01, wa), $t / Math.max(0.01, wa), 4.5, false));
                }
              }
              if (r.explodesNova && (ka(B.root.position.x, B.root.position.z, 3.5, 12616956), wt(B.root.position.x, B.root.position.y + 1.2, B.root.position.z, "#c084fc"), he.forEach((Oe) => {
                if (Oe === B || Oe.defeated) return;
                let Qe = Oe.root.position.x - B.root.position.x, Ke = Oe.root.position.z - B.root.position.z, Rt = Math.hypot(Qe, Ke);
                Rt < 3.5 && (Uo(Oe, 0.85), en(Oe, Math.max(2, r.damage), Qe / Math.max(0.01, Rt), Ke / Math.max(0.01, Rt), 7.5, false));
              })), r.vampiricHeal > 0 && (at.current.onHealPickup(r.vampiricHeal), wt(le, _t + 1.1, ce, "#f43f5e")), r.manaOnHit > 0 && (un = Math.min(As, un + r.manaOnHit)), r.aoeBlastRadius > 0) {
                ka(B.root.position.x, B.root.position.z, r.aoeBlastRadius, r.aoeBlastColor);
                let Oe = r.aoeBlastColor === 16007006 ? "#f43f5e" : "#fb923c";
                wt(B.root.position.x, B.root.position.y + 1.1, B.root.position.z, Oe);
                let Qe = Math.max(2, Math.round(r.damage * 0.7));
                he.forEach((Ke) => {
                  if (Ke === B || Ke.defeated) return;
                  let Rt = Ke.root.position.x - B.root.position.x, $t = Ke.root.position.z - B.root.position.z, wa = Math.hypot(Rt, $t);
                  wa <= r.aoeBlastRadius && en(Ke, Qe, Rt / Math.max(0.01, wa), $t / Math.max(0.01, wa), 4.5, false);
                });
              }
              if (!r.isPiercing) {
                G = true;
                break;
              }
            }
          }
          if (!G) for (let B of Tt) {
            if (!B.active || r.hitMinionSet.has(B)) continue;
            let ge = B.root.position.x - r.mesh.position.x, D = B.root.position.y + 0.85 - r.mesh.position.y, F = B.root.position.z - r.mesh.position.z, it = 1.15 + (r.isPiercing ? 0.45 : 0);
            if (Math.hypot(ge, D, F) < it) {
              r.hitMinionSet.add(B), r.appliesChill && (B.chillTimer = Math.max(B.chillTimer, 2.8 + De.chillDurationBonusSec));
              let dt = Math.max(0.01, Math.hypot(r.vx, r.vz));
              if (_n(B, r.damage, r.vx / dt, r.vz / dt, 6, r.grantUlti), r.triggersChain) {
                let Oe = 0, Qe = Math.max(2, Math.round(r.damage * 0.65));
                for (let Ke of he) {
                  if (Ke.defeated || Oe >= 2) continue;
                  let Rt = Ke.root.position.x - B.root.position.x, $t = Ke.root.position.z - B.root.position.z, wa = Math.hypot(Rt, $t);
                  wa <= 7.2 && (Oe += 1, Be.playChainLightning(), Ph(B.root.position.x, B.root.position.y + 0.9, B.root.position.z, Ke.root.position.x, Ke.root.position.y + 1.3, Ke.root.position.z, 15235577), en(Ke, Qe, Rt / Math.max(0.01, wa), $t / Math.max(0.01, wa), 4.5, false));
                }
                for (let Ke of Tt) {
                  if (Ke === B || !Ke.active || Oe >= 2) continue;
                  let Rt = Ke.root.position.x - B.root.position.x, $t = Ke.root.position.z - B.root.position.z, wa = Math.hypot(Rt, $t);
                  wa <= 7.2 && (Oe += 1, Be.playChainLightning(), Ph(B.root.position.x, B.root.position.y + 0.9, B.root.position.z, Ke.root.position.x, Ke.root.position.y + 0.9, Ke.root.position.z, 15235577), _n(Ke, Qe, Rt / Math.max(0.01, wa), $t / Math.max(0.01, wa), 4.5, false));
                }
              }
              if (r.explodesNova && (ka(B.root.position.x, B.root.position.z, 3.5, 12616956), he.forEach((Oe) => {
                if (Oe.defeated) return;
                let Qe = Oe.root.position.x - B.root.position.x, Ke = Oe.root.position.z - B.root.position.z, Rt = Math.hypot(Qe, Ke);
                Rt < 3.5 && en(Oe, Math.max(2, r.damage), Qe / Math.max(0.01, Rt), Ke / Math.max(0.01, Rt), 7.5, false);
              }), Tt.forEach((Oe) => {
                if (Oe === B || !Oe.active) return;
                let Qe = Oe.root.position.x - B.root.position.x, Ke = Oe.root.position.z - B.root.position.z, Rt = Math.hypot(Qe, Ke);
                Rt < 3.5 && _n(Oe, Math.max(2, r.damage), Qe / Math.max(0.01, Rt), Ke / Math.max(0.01, Rt), 7.5, false);
              })), r.vampiricHeal > 0 && (at.current.onHealPickup(r.vampiricHeal), wt(le, _t + 1.1, ce, "#f43f5e")), r.manaOnHit > 0 && (un = Math.min(As, un + r.manaOnHit)), r.aoeBlastRadius > 0) {
                ka(B.root.position.x, B.root.position.z, r.aoeBlastRadius, r.aoeBlastColor);
                let Oe = Math.max(2, Math.round(r.damage * 0.7));
                he.forEach((Qe) => {
                  if (Qe.defeated) return;
                  let Ke = Qe.root.position.x - B.root.position.x, Rt = Qe.root.position.z - B.root.position.z, $t = Math.hypot(Ke, Rt);
                  $t <= r.aoeBlastRadius && en(Qe, Oe, Ke / Math.max(0.01, $t), Rt / Math.max(0.01, $t), 4.5, false);
                }), Tt.forEach((Qe) => {
                  if (Qe === B || !Qe.active) return;
                  let Ke = Qe.root.position.x - B.root.position.x, Rt = Qe.root.position.z - B.root.position.z, $t = Math.hypot(Ke, Rt);
                  $t <= r.aoeBlastRadius && _n(Qe, Oe, Ke / Math.max(0.01, $t), Rt / Math.max(0.01, $t), 4.5, false);
                });
              }
              if (!r.isPiercing) {
                G = true;
                break;
              }
            }
          }
          if (!G && _isDuelOnline()) {
            for (let [, rp] of At.entries()) {
              if (r.hitSet.has(rp)) continue;
              let ge = rp.root.position.x - r.mesh.position.x, D = rp.root.position.y + 1.2 - r.mesh.position.y, F = rp.root.position.z - r.mesh.position.z, it = 1.45 + (r.isPiercing ? 0.45 : 0);
              if (ge * ge + D * D + F * F < it * it) {
                r.hitSet.add(rp);
                let _duelRad = Math.max(1.85, r.aoeBlastRadius || 0);
                _hitDuelOpponent(r.mesh.position.x, r.mesh.position.z, _duelRad, r.damage, r.sourceSkill || "projectile", r.appliesStun ? 0.6 : 0, r.grantUlti);
                if (r.vampiricHeal > 0) { at.current.onHealPickup(r.vampiricHeal); wt(le, _t + 1.1, ce, "#f43f5e"); }
                if (r.manaOnHit > 0) un = Math.min(As, un + r.manaOnHit);
                if (r.aoeBlastRadius > 0) {
                  ka(r.mesh.position.x, r.mesh.position.z, r.aoeBlastRadius, r.aoeBlastColor);
                  wt(r.mesh.position.x, r.mesh.position.y, r.mesh.position.z, r.aoeBlastColor === 16007006 ? "#f43f5e" : "#fb923c");
                }
                if (!r.isPiercing) { G = true; break; }
              }
            }
          }
          if (!G && (cn[fe.current]?.sealTarget || 0) > 0) {
            let _pSealTarget = cn[fe.current]?.sealTarget || 0;
            for (let sIdx = 0; sIdx < arenaSeals.length && sIdx < _pSealTarget; sIdx++) {
              let seal = arenaSeals[sIdx];
              if (!seal.lit && Math.hypot(seal.x - r.mesh.position.x, seal.z - r.mesh.position.z) < 1.65) {
                _lightArenaSeal(seal);
                if (!r.isPiercing) { G = true; break; }
              }
            }
          }
          if (!G) {
            let mProj = missionCtrl.onPlayerAttackArea(r.mesh.position.x, r.mesh.position.z, 1.5, r.damage || 4, {
              isGuest: _isCoopGuest(),
              onGuestAction: (act) => at.current.onCoopMissionAction?.(act)
            });
            if (mProj && mProj.hit) {
              _handleMissionActionOutcome(mProj);
              if (!r.isPiercing) G = true;
            }
          }
        }
        (G || r.life <= 0) && (r.active = false, r.mesh.visible = false);
      }), mi.forEach((r) => {
        if (!r.active) return;
        if (r.stuckTimer > 0) {
          r.stuckTimer = Math.max(0, r.stuckTimer - v), r.stuckTimer === 0 && (r.active = false, r.group.visible = false);
          return;
        }
        r.life -= v, r.vy -= r.gravity * v, r.group.position.x += r.vx * v, r.group.position.y += r.vy * v, r.group.position.z += r.vz * v, wn.set(r.vx, r.vy, r.vz), wn.lengthSq() > 1e-4 && (wn.normalize(), fh.setFromUnitVectors(gS, wn), r.group.quaternion.copy(fh));
        if (r.visualOnly) {
          if (r.life <= 0) {
            r.active = false, r.group.visible = false;
            return;
          }
          let J0 = Vt(r.group.position.x, r.group.position.z);
          if (pS(r.group.position.x, r.group.position.y, r.group.position.z, J0, 0.28, _cachedColliders, Ft)) {
            r.stuckTimer = 0.55, r.trailMesh.visible = false;
            return;
          }
          if (r.group.position.y <= J0 + 0.08) {
            r.group.position.y = J0 + 0.08, r.stuckTimer = 0.65, r.trailMesh.visible = false;
          }
          return;
        }
        let G = false;
        for (let ge = 0; ge < he.length; ge++) {
          let D = he[ge];
          if (D.defeated || r.hitSet.has(ge)) continue;
          let F = D.root.position.x - r.group.position.x, it = D.root.position.y + 1.2 - r.group.position.y, dt = D.root.position.z - r.group.position.z, Oe = (D.isBoss ? 1.85 : 1.35) + (r.isPiercing ? 0.45 : 0);
          if (F * F + it * it + dt * dt < Oe * Oe) {
            r.hitSet.add(ge), Be.playArrowHit();
            let Qe = Math.max(0.01, Math.hypot(r.vx, r.vz));
            if (en(D, r.damage, r.vx / Qe, r.vz / Qe, r.isPiercing ? 8 : 5.5, r.grantUlti), wt(r.group.position.x, r.group.position.y, r.group.position.z, "#34d399"), !r.isPiercing) {
              G = true;
              break;
            }
          }
        }
        if (!G) for (let ge = 0; ge < Tt.length; ge++) {
          let D = Tt[ge];
          if (!D.active || r.hitSet.has(100 + ge)) continue;
          let F = D.root.position.x - r.group.position.x, it = D.root.position.y + 0.85 - r.group.position.y, dt = D.root.position.z - r.group.position.z, Oe = 1.2 + (r.isPiercing ? 0.4 : 0);
          if (F * F + it * it + dt * dt < Oe * Oe) {
            r.hitSet.add(100 + ge), Be.playArrowHit();
            let Qe = Math.max(0.01, Math.hypot(r.vx, r.vz));
            if (_n(D, r.damage, r.vx / Qe, r.vz / Qe, r.isPiercing ? 8 : 5.5, r.grantUlti), wt(r.group.position.x, r.group.position.y, r.group.position.z, "#34d399"), !r.isPiercing) {
              G = true;
              break;
            }
          }
        }
        if (!G && _isDuelOnline()) {
          for (let [, rp] of At.entries()) {
            if (r.hitSet.has(rp.id)) continue;
            let F = rp.root.position.x - r.group.position.x, it = rp.root.position.y + 1.2 - r.group.position.y, dt = rp.root.position.z - r.group.position.z, Oe = 1.35 + (r.isPiercing ? 0.4 : 0);
            if (F * F + it * it + dt * dt < Oe * Oe) {
              r.hitSet.add(rp.id);
              Be.playArrowHit();
              _hitDuelOpponent(r.group.position.x, r.group.position.z, 1.8, r.damage, "arrow", 0, r.grantUlti);
              wt(r.group.position.x, r.group.position.y, r.group.position.z, "#34d399");
              if (!r.isPiercing) { G = true; break; }
            }
          }
        }
        if (!G && (cn[fe.current]?.sealTarget || 0) > 0) {
          let _aSealTarget = cn[fe.current]?.sealTarget || 0;
          for (let sIdx = 0; sIdx < arenaSeals.length && sIdx < _aSealTarget; sIdx++) {
            let seal = arenaSeals[sIdx];
            if (!seal.lit && Math.hypot(seal.x - r.group.position.x, seal.z - r.group.position.z) < 1.55) {
              _lightArenaSeal(seal);
              if (!r.isPiercing) { G = true; break; }
            }
          }
        }
        if (!G) {
          let mArr = missionCtrl.onPlayerAttackArea(r.group.position.x, r.group.position.z, 1.45, r.damage || 4, {
            isGuest: _isCoopGuest(),
            onGuestAction: (act) => at.current.onCoopMissionAction?.(act)
          });
          if (mArr && mArr.hit) {
            _handleMissionActionOutcome(mArr);
            if (!r.isPiercing) G = true;
          }
        }
        if (G || r.life <= 0) {
          r.active = false, r.group.visible = false;
          return;
        }
        let J = Vt(r.group.position.x, r.group.position.z), Q = pS(r.group.position.x, r.group.position.y, r.group.position.z, J, 0.28, _cachedColliders, Ft);
        if (Q) if (Q.destructible) Ft.add(Q.id), ne.setIcePillarBroken(Q.id, true), at.current.onCoopDestroyObstacle?.(Q.id), ka(Q.x, Q.z, 3, 8246268), wt(Q.x, Vt(Q.x, Q.z) + 1.2, Q.z, "#7dd3fc"), _h(Q.x, Q.z);
        else {
          r.stuckTimer = 0.85, r.trailMesh.visible = false;
          return;
        }
        let B = Vt(r.group.position.x, r.group.position.z);
        r.group.position.y <= B + 0.08 && (r.group.position.y = B + 0.08, r.stuckTimer = 1.15, r.trailMesh.visible = false, wt(r.group.position.x, B + 0.16, r.group.position.z, "#a7f3d0"));
      }), tridentPool.forEach((tr) => {
        if (!tr.active) return;
        tr.life -= v;
        tr.group.position.x += tr.vx * v, tr.group.position.y += tr.vy * v, tr.group.position.z += tr.vz * v;
        tr.halo && (tr.halo.rotation.z += v * 12);
        if (tr.life <= 0 || Math.hypot(tr.group.position.x, tr.group.position.z) > tt + 4) {
          tr.active = false, tr.group.visible = false;
          return;
        }
        if (tr.visualOnly) return;
        let dead = false;
        let dirLen = Math.max(0.01, Math.hypot(tr.vx, tr.vz)), dirX = tr.vx / dirLen, dirZ = tr.vz / dirLen;
        for (let ge = 0; ge < he.length; ge++) {
          let D = he[ge];
          if (D.defeated || tr.hitSet.has(ge)) continue;
          let dx = D.root.position.x - tr.group.position.x, dy = D.root.position.y + 1.2 - tr.group.position.y, dz = D.root.position.z - tr.group.position.z, hitR = D.isBoss ? 2.15 : 1.65;
          if (dx * dx + dy * dy + dz * dz < hitR * hitR) {
            tr.hitSet.add(ge), D.chillTimer = Math.max(D.chillTimer, tr.chillSec);
            en(D, tr.damage, dirX, dirZ, tr.knockback, tr.grantUlti);
            wt(tr.group.position.x, tr.group.position.y, tr.group.position.z, "#22d3ee");
            tr.burstOnHit && ka(tr.group.position.x, tr.group.position.z, 3.4, 0x06b6d4, 0.32);
            if (!tr.isPiercing) { dead = true; break; }
          }
        }
        if (!dead) for (let ge = 0; ge < Tt.length; ge++) {
          let D = Tt[ge];
          if (!D.active || tr.hitSet.has(100 + ge)) continue;
          let dx = D.root.position.x - tr.group.position.x, dy = D.root.position.y + 0.85 - tr.group.position.y, dz = D.root.position.z - tr.group.position.z;
          if (dx * dx + dy * dy + dz * dz < 2.25) {
            tr.hitSet.add(100 + ge), D.chillTimer = Math.max(D.chillTimer, tr.chillSec);
            _n(D, tr.damage, dirX, dirZ, tr.knockback, tr.grantUlti);
            wt(tr.group.position.x, tr.group.position.y, tr.group.position.z, "#22d3ee");
          }
        }
        if (!dead && _isDuelOnline()) {
          for (let [, rp] of At.entries()) {
            if (tr.hitSet.has(rp.id)) continue;
            let dx = rp.root.position.x - tr.group.position.x, dy = rp.root.position.y + 1.2 - tr.group.position.y, dz = rp.root.position.z - tr.group.position.z;
            if (dx * dx + dy * dy + dz * dz < 3.24) {
              tr.hitSet.add(rp.id);
              _hitDuelOpponent(tr.group.position.x, tr.group.position.z, 2.2, tr.damage, tr.sourceSkill, 0.25, tr.grantUlti);
              wt(tr.group.position.x, tr.group.position.y, tr.group.position.z, "#22d3ee");
              tr.burstOnHit && ka(tr.group.position.x, tr.group.position.z, 3.2, 0x06b6d4, 0.32);
            }
          }
        }
        if (!dead && (cn[fe.current]?.sealTarget || 0) > 0) {
          let _tSealTarget = cn[fe.current]?.sealTarget || 0;
          for (let sIdx = 0; sIdx < arenaSeals.length && sIdx < _tSealTarget; sIdx++) {
            let seal = arenaSeals[sIdx];
            if (!seal.lit && Math.hypot(seal.x - tr.group.position.x, seal.z - tr.group.position.z) < 1.8) _lightArenaSeal(seal);
          }
        }
        if (!dead) {
          let mTri = missionCtrl.onPlayerAttackArea(tr.group.position.x, tr.group.position.z, 1.75, tr.damage || 5, {
            isGuest: _isCoopGuest(),
            onGuestAction: (act) => at.current.onCoopMissionAction?.(act)
          });
          if (mTri && mTri.hit) {
            _handleMissionActionOutcome(mTri);
            if (!tr.isPiercing) dead = true;
          }
        }
        if (dead) { tr.active = false, tr.group.visible = false; return; }
        let grY = Vt(tr.group.position.x, tr.group.position.z);
        if (tr.group.position.y <= grY + 0.12) {
          tr.active = false, tr.group.visible = false, ka(tr.group.position.x, tr.group.position.z, 3.2, 0x06b6d4, 0.32), wt(tr.group.position.x, grY + 0.4, tr.group.position.z, "#67e8f9");
        }
      }), aquosWaves.forEach((aw) => {
        if (!aw.active) return;
        aw.life -= v;
        if (aw.life <= 0) {
          aw.active = false, aw.group.visible = false;
          return;
        }
        aw.x += aw.dirX * aw.speed * v, aw.z += aw.dirZ * aw.speed * v;
        let wy = Vt(aw.x, aw.z), prog = 1 - aw.life / Math.max(0.05, aw.maxLife);
        let fade = aw.life < 0.25 ? aw.life / 0.25 : 1;
        aw.group.position.set(aw.x, wy, aw.z);
        aw.group.scale.set(1 + prog * 0.45, 0.92 + Math.sin(prog * Math.PI) * 0.32, 1 + prog * 0.2);
        aw.wMat.opacity = 0.84 * fade, aw.fMat.opacity = 0.92 * fade;
        aw.splashTick -= v;
        if (aw.splashTick <= 0) {
          aw.splashTick = It ? 0.22 : 0.14;
          wt(aw.x, wy + 0.75, aw.z, "#67e8f9", 5);
        }
        if (aw.visualOnly) return;
        let hitW = 3.6 + prog * 1.4;
        Jn.forEach((pr) => {
          !pr.active || !pr.isEnemy || Math.hypot(pr.mesh.position.x - aw.x, pr.mesh.position.z - aw.z) <= hitW && (pr.active = false, pr.mesh.visible = false);
        });
        _checkSealHit(aw.x, aw.z, hitW);
        he.forEach((D, idx) => {
          if (D.defeated || aw.hitSet.has(idx)) return;
          if (Math.hypot(D.root.position.x - aw.x, D.root.position.z - aw.z) <= hitW + (D.isBoss ? 0.85 : 0)) {
            aw.hitSet.add(idx), D.chillTimer = Math.max(D.chillTimer, 3.8), Uo(D, 1.8);
            en(D, aw.damage, aw.dirX, aw.dirZ, 15.5, false);
            ka(D.root.position.x, D.root.position.z, 3.2, 0x22d3ee, 0.34);
          }
        });
        Tt.forEach((D, idx) => {
          if (!D.active || aw.hitSet.has(200 + idx)) return;
          if (Math.hypot(D.root.position.x - aw.x, D.root.position.z - aw.z) <= hitW) {
            aw.hitSet.add(200 + idx), D.chillTimer = Math.max(D.chillTimer, 3.8);
            _n(D, aw.damage, aw.dirX, aw.dirZ, 15, false);
          }
        });
        if (_isDuelOnline() && !aw.hitSet.has("duel")) {
          let opp = _getNearestDuelTarget(60);
          if (opp && Math.hypot(opp.root.position.x - aw.x, opp.root.position.z - aw.z) <= hitW) {
            aw.hitSet.add("duel");
            _hitDuelOpponent(aw.x, aw.z, hitW, aw.damage, "ulti", 0.85, false);
          }
        }
      }), wh.forEach((r) => {
        if (!r.active) return;
        r.life -= v;
        let G = Math.hypot(le - r.x, ce - r.z);
        if ((r.attracted || G < ft.orbMagnetRadius + 2.2) && _e) {
          let B = le - r.x, ge = ce - r.z, D = Math.hypot(B, ge);
          D > 0.2 && (r.x += B / D * 14 * v, r.z += ge / D * 14 * v, r.mesh.position.x = r.x, r.mesh.position.z = r.z);
        }
        r.mesh.rotation.y += v * 2.6, r.mesh.position.y = Vt(r.x, r.z) + 0.85 + Math.sin(oe * 3.5) * 0.14;
        let Q = Tn > 0 || ii > 0 ? Math.max(2.4, ft.orbMagnetRadius) : ft.orbMagnetRadius;
        _e && G < Q ? (r.active = false, r.mesh.visible = false, Be.playRelicPickup(2), wt(r.x, r.mesh.position.y, r.z, "#10b981"), il("+120 HP", le, _t + 2, ce, "#10b981"), at.current.onHealPickup(120)) : r.life <= 0 && (r.active = false, r.mesh.visible = false);
      }), ne.updateDynamicMap(v, oe, le, ce, nt.current), (() => {
        if (_e && !_isDuelOnline()) {
          let cps = ne.getCheckpoints();
          for (let ci0 = 0; ci0 < cps.length; ci0++) {
            let cp = cps[ci0];
            if (!cp || cp.activated || reachedCheckpoints.has(cp.id)) continue;
            if (Math.hypot(le - cp.x, ce - cp.z) <= (cp.radius || 3.4) && Math.abs(_t - cp.y) < 3.2) {
              _activateCheckpointById(cp.id);
            }
          }
        }
      })(), (() => {
        const swDist = Math.hypot(le - runeSwitch.x, ce - runeSwitch.z);
        const swSpin = runeSwitch.activated ? 2.6 : swDist < 5.5 ? 3.2 : 1.2;
        runeSwitch.runeRing.rotation.z += v * swSpin;
        runeSwitch.crystal.rotation.y += v * (runeSwitch.activated ? 2.8 : 1.5);
        runeSwitch.crystal.position.y = 1.48 + Math.sin(oe * (runeSwitch.activated ? 3.6 : 2.2)) * 0.14;
        if (_e && !runeSwitch.activated && swDist < 2.05 && Math.abs(_t - runeSwitch.root.position.y) < 2.5) {
          _activateRuneSwitch();
        }
      })(), $e.forEach((r, G) => {
        if (!(G >= Fe.relicTarget || r.collected)) {
          let J = Math.hypot(le - r.root.position.x, ce - r.root.position.z);
          let nearBoost = J < 6.5 ? 2.2 : 1;
          r.crystal.rotation.y += v * 1.4 * nearBoost;
          r.crystal.position.y = 1.95 + Math.sin(oe * 2.1 * nearBoost + G) * 0.16;
          r.runeRing.rotation.x = Math.sin(oe * 1.2 + G) * 0.65;
          r.runeRing.rotation.y += v * 1.8 * nearBoost;
          if (_e) {
            let Q = Tn > 0 || ii > 0, B = Q ? 7.5 : 2.8;
            if (J < (Q ? 2.8 : 2.25) && Math.abs(_t - r.root.position.y) < B) {
              r.collected = true, r.crystal.visible = false, r.runeRing.visible = false, r.beam.visible = false, ro = Math.min(100, ro + 8 * (ultiCooldown > 0 ? 0.2 : 1)), un = Math.min(As, un + 25);
              let ge = lt[G] ?? Ul[G];
              Be.playRelicPickup(G + 1), wt(r.root.position.x, r.root.position.y + 1.8, r.root.position.z, ge.colorHex), il("+180 HP", le, _t + 2.2, ce, "#34d399", true), at.current.onHealPickup(180), at.current.onRelicCollected(ge.id, ge.name), _syncDynamicRunMap(true);
            }
          }
        }
      });
      let _lvSealTarget = Fe?.sealTarget || 0;
      if (_lvSealTarget > 0) {
        let _isValveLv = Fe?.sealKind === "crater_valve";
        let _isBeaconLv = Fe?.sealKind === "tide_beacon";
        let _isCrystalLv = Fe?.sealKind === "glacier_crystal";
        let _isTowerLv = Fe?.sealKind === "wind_tower";
        let sealBoss = he.find((e0) => e0 && e0.isBoss && !e0.defeated && (_isValveLv ? e0.bossVariant === "kala_raksasa" : _isBeaconLv ? e0.bossVariant === "baruna" : _isCrystalLv ? e0.bossVariant === "glacier_deity" : _isTowerLv ? e0.bossVariant === "garuda_sakti" : e0.bossVariant === "demon_dragon"));
        let _sealRoleMult = (rt.current === "online" && coopMatchModeRef.current !== "duel1v1") ? getHeroCoopRole(de.current).sealChargeMult : 1;
        for (let sIdx = 0; sIdx < arenaSeals.length && sIdx < _lvSealTarget; sIdx++) {
          let seal = arenaSeals[sIdx];
          if (!seal || !seal.root) continue;
          if (seal.crystal) {
            seal.crystal.rotation.y += v * (seal.lit ? 3.2 : (1.1 + seal.chargeProgress * 3.0));
            seal.crystal.position.y = (_isValveLv ? 3.35 : _isBeaconLv ? 3.45 : _isCrystalLv ? 3.55 : _isTowerLv ? 3.6 : 3.25) + Math.sin(oe * (seal.lit ? 3.8 : 2.2) + sIdx) * (seal.lit ? 0.14 : 0.2);
          }
          if ((_isValveLv || _isBeaconLv || _isTowerLv) && seal.valveWheel) {
            seal.valveWheel.rotation.y += v * (seal.lit ? 3.8 : (0.95 + seal.chargeProgress * 5.2));
          }
          let sRing = seal.ring || seal.runeRing;
          if (sRing) {
            sRing.rotation.z += v * (seal.lit ? 2.6 : (0.85 + seal.chargeProgress * 2.8));
            let ringPulse = seal.lit ? 1.05 : (1.0 + seal.chargeProgress * 0.36 + Math.sin(oe * 5.5 + sIdx) * 0.08);
            sRing.scale.setScalar(ringPulse);
          }
          if (_e && !seal.lit) {
            let sd = Math.hypot(le - seal.x, ce - seal.z);
            if (sd <= 2.95 && Math.abs(_t - seal.root.position.y) < 3.0) {
              let prevPct = Math.floor(seal.chargeProgress * 2);
              seal.chargeProgress += (v / 0.85) * _sealRoleMult;
              let nextPct = Math.floor(seal.chargeProgress * 2);
              if (nextPct > prevPct && seal.chargeProgress < 1) {
                ka(seal.x, seal.z, 3.2, _isTowerLv ? 0xfbbf24 : _isValveLv || _isBeaconLv || _isCrystalLv ? 0x22d3ee : 0x38bdf8, 0.32);
                il(_isValveLv ? "MEMBUKA KATUP 50%..." : _isBeaconLv ? "MENYALAKAN MERCUSUAR 50%..." : _isCrystalLv ? "MEMECAHKAN KRISTAL 50%..." : _isTowerLv ? "MENGAKTIFKAN MENARA 50%..." : "MENYEGEL 50%...", seal.x, seal.root.position.y + 2.6, seal.z, _isTowerLv ? "#fbbf24" : _isValveLv || _isBeaconLv || _isCrystalLv ? "#22d3ee" : "#38bdf8");
              }
              if (seal.chargeProgress >= 1) _lightArenaSeal(seal);
            } else {
              seal.chargeProgress = Math.max(0, seal.chargeProgress - v * 0.45);
            }
          }
          if (seal.tetherMesh) {
            if (seal.lit && sealBoss && sealBoss.root) {
              let sx = seal.x, sy = seal.root.position.y + 3.25, sz = seal.z;
              let tx = sealBoss.root.position.x, ty = sealBoss.root.position.y + 2.1, tz = sealBoss.root.position.z;
              wn.set(sx, sy, sz), dh.set(tx, ty, tz), Qy.subVectors(dh, wn);
              let tLen = Math.max(0.1, Qy.length());
              seal.tetherMesh.position.addVectors(wn, dh).multiplyScalar(0.5);
              seal.tetherMesh.scale.set(1, tLen, 1);
              Qy.normalize();
              fh.setFromUnitVectors(d8, Qy);
              seal.tetherMesh.quaternion.copy(fh);
              seal.tetherMesh.visible = true;
            } else {
              seal.tetherMesh.visible = false;
            }
          }
        }
        if (fe.current === 10 && dragonEggSpawned && !dragonEggCollected && dragonEgg && dragonEgg.root && dragonEgg.root.visible) {
          if (dragonEgg.eggGroup) {
            dragonEgg.eggGroup.rotation.y += v * 1.45;
            dragonEgg.eggGroup.position.y = 1.15 + Math.sin(oe * 2.8) * 0.16;
          }
          let eRing = dragonEgg.groundRing || dragonEgg.ringMesh;
          if (eRing) eRing.rotation.z += v * 1.9;
          if (_e && Math.hypot(le, ce) < 2.6 && Math.abs(_t - dragonEgg.root.position.y) < 3.0) {
            _collectDragonEgg();
          }
        }
      }
      if (!_isDuelOnline() && we === "playing" && !gt) {
        let mTick = missionCtrl.update(v, oe, {
          isCoopGuest: _isCoopGuest(),
          cameraPosition: He.position,
          playerX: le,
          playerZ: ce,
          playerDowned: qt.current,
          remotePlayers: Wt.current?.players,
          enemies: he,
          onGuestAction: (act) => at.current.onCoopMissionAction?.(act)
        });
        if (mTick) {
          if (mTick.pillarLitIndex >= 0 || mTick.wrongOrderShock || mTick.dualPillarActivated >= 0 || mTick.justCompleted || mTick.dirtyImmediate || mTick.dirtyPeriodic) {
            _handleMissionActionOutcome(mTick);
          }
          if (mTick.hazardHitPlayer) {
            lc(0, 0, mTick.hazardDmg || 18);
            if (mTick.hazardStatus && mTick.hazardStatus !== "knock" && mTick.hazardStatus !== "chill") {
              ss(mTick.hazardStatus, 2.2);
            } else if (mTick.hazardStatus === "chill") {
              Qs = Math.max(Qs, 2.2);
            }
          }
          if (mTick.spawnWave && !_isCoopGuest()) {
            let coreRef = missionCtrl.getCoreTargetForEnemies();
            if (coreRef) {
              let revived = 0;
              for (let wi = 0; wi < he.length && revived < 2; wi++) {
                let m0 = he[wi];
                if (!m0 || m0.isBoss || !m0.defeated) continue;
                let waveAng = Math.random() * Math.PI * 2;
                let wx = St.clamp(coreRef.x + Math.cos(waveAng) * 14.5, -tt + 2.5, tt - 2.5);
                let wz = St.clamp(coreRef.z + Math.sin(waveAng) * 14.5, -tt + 2.5, tt - 2.5);
                m0.defeated = false;
                m0.hp = Math.max(5, Math.round(m0.maxHp * 0.78));
                m0.stunTimer = 0;
                m0.chillTimer = 0;
                m0.pendingSkill = null;
                m0.pendingMelee = false;
                m0.root.position.set(wx, Vt(wx, wz), wz);
                m0.root.visible = true;
                m0.hpBarGroup.visible = true;
                m0.hpFillMesh.scale.x = 0.78;
                m0.hpFillMesh.position.x = -0.22 * 0.53;
                wt(wx, Vt(wx, wz) + 1.0, wz, "#f59e0b");
                revived++;
              }
            }
          }
          if (mTick.coreDestroyed) {
            Be.playHammerSlam();
            at.current.onMissionStateUpdate?.(missionCtrl.getSyncPayload(), true);
            at.current.onMissionFailed?.("Inti Relik hancur!");
          }
        }
      }
      let bu = Ue.current;
      if (bu && !Ih ? (Ih = true, ue.vortexMaterial.color.setHex(16096779), ue.vortexMaterial.opacity = 0.92, ue.beaconMesh.visible = true, ue.beaconMaterial.opacity = 0.28, Be.playQuestComplete(), _syncDynamicRunMap(false)) : !bu && Ih && (Ih = false, ue.vortexMaterial.color.setHex(4674921), ue.vortexMaterial.opacity = 0.25, ue.beaconMesh.visible = false, _syncDynamicRunMap(false)), ue.vortexMesh.rotation.z += v * (bu ? 2.4 : 0.45), bu) {
        let r = 1 + Math.sin(oe * 4) * 0.06;
        ue.vortexMesh.scale.setScalar(r), _e && Math.hypot(le, ce) < 2.6 && (Be.playVictory(), wt(0, Vt(0, 0) + 2, 0, "#f59e0b"), at.current.onPortalReached());
      }
      _simTick++;
      let _nearestAliveDistSq = (px, pz) => {
        let bestSq = 1e9;
        for (let pi0 = 0; pi0 < _coopAliveCount; pi0++) {
          let cp0 = _coopAlivePlayers[pi0], ddx = px - cp0.x, ddz = pz - cp0.z, sq = ddx * ddx + ddz * ddz;
          if (sq < bestSq) bestSq = sq;
        }
        return bestSq;
      };
      let ll = (r, G, mob = null) => {
        let _p0 = _coopAlivePlayers[0];
        let Q = _p0.x, B = _p0.y, ge = _p0.z, D = Math.hypot(_p0.x - r, _p0.z - G), F = 1e9, it = "player", dt = -1, tPid = _p0.id || (Qt.current || "local"), tIsLoc = Boolean(_p0.isLocal);
        if (mob && _coopAliveCount > 1) {
          if (mob._aggroTimer > 0) {
            mob._aggroTimer = Math.max(0, mob._aggroTimer - v);
            if (mob._aggroTimer <= 0) mob._aggroPlayerId = null;
          }
          mob._targetSwitchTimer = (mob._targetSwitchTimer || 0) - v;
          let prefAlive = false;
          if (mob._preferredPlayerId) {
            for (let pi0 = 0; pi0 < _coopAliveCount; pi0++) {
              if (_coopAlivePlayers[pi0].id === mob._preferredPlayerId) { prefAlive = true; break; }
            }
          }
          if (mob._targetSwitchTimer <= 0 || !prefAlive) {
            let curIdx = -1;
            for (let pi0 = 0; pi0 < _coopAliveCount; pi0++) {
              if (_coopAlivePlayers[pi0].id === mob._preferredPlayerId) { curIdx = pi0; break; }
            }
            let nextIdx = curIdx >= 0 ? (curIdx + 1) % _coopAliveCount : Math.floor((mob.phase || 0) * 10) % _coopAliveCount;
            mob._preferredPlayerId = _coopAlivePlayers[nextIdx].id;
            mob._targetSwitchTimer = (mob.isBoss ? 4.8 : 5.4) + ((mob.phase || 0) % 2.1);
          }
        }
        for (let pi0 = 0; pi0 < _coopAliveCount; pi0++) {
          let cp = _coopAlivePlayers[pi0];
          let d0 = Math.hypot(cp.x - r, cp.z - G);
          let sc0 = d0;
          if (mob && _coopAliveCount > 1) {
            if (mob._aggroTimer > 0 && mob._aggroPlayerId === cp.id) sc0 -= 6.5;
            if (mob._preferredPlayerId === cp.id) sc0 -= 4.2;
            if (mob._threatMap && mob._threatMap[cp.id] > 0) {
              sc0 -= Math.min(5.0, mob._threatMap[cp.id] * 0.45);
              mob._threatMap[cp.id] = Math.max(0, mob._threatMap[cp.id] - v * 0.6);
            }
          }
          if (sc0 < F) {
            F = sc0, Q = cp.x, B = cp.y, ge = cp.z, D = d0, it = "player", dt = -1, tPid = cp.id, tIsLoc = cp.isLocal;
          }
        }
        if (Fa > 0 && xe.hp > 0) {
          let Oe = xe.root.position.x, Qe = xe.root.position.z, Ke = Math.hypot(Oe - r, Qe - G), Rt = Ke * 0.65;
          Rt < F && Ke < 16.5 && (F = Rt, Q = Oe, B = xe.root.position.y, ge = Qe, D = Ke, it = "golem", tPid = "", tIsLoc = false);
        }
        if (mn > 0 && Le.hp > 0) {
          let Oe = Le.root.position.x, Qe = Le.root.position.z, Ke = Math.hypot(Oe - r, Qe - G), Rt = Ke * 0.78;
          Rt < F && Ke < 15.5 && (F = Rt, Q = Oe, B = Le.root.position.y, ge = Qe, D = Ke, it = "tiger", tPid = "", tIsLoc = false);
        }
        for (let Qe = 0; Qe < na.length; Qe++) {
          let Oe = na[Qe];
          if (!Oe.active || Oe.hp <= 0) continue;
          let Ke = Oe.root.position.x, Rt = Oe.root.position.z, $t = Math.hypot(Ke - r, Rt - G), wa = $t * 0.72;
          wa < F && $t < 15 && (F = wa, Q = Ke, B = Oe.root.position.y, ge = Rt, D = $t, it = "undead", dt = Qe, tPid = "", tIsLoc = false);
        }
        let coreTgt = missionCtrl.getCoreTargetForEnemies();
        if (coreTgt && (!mob || !mob.isBoss)) {
          let cDist = Math.hypot(coreTgt.x - r, coreTgt.z - G);
          let cScore = cDist * 0.56;
          if (cScore < F && D > 4.8) {
            F = cScore, Q = coreTgt.x, B = Vt(coreTgt.x, coreTgt.z), ge = coreTgt.z, D = cDist, it = "core", dt = -1, tPid = "", tIsLoc = false;
          }
        }
        return _targetOut.targetX = Q, _targetOut.targetY = B, _targetOut.targetZ = ge, _targetOut.targetDist = D, _targetOut.targetKind = it, _targetOut.targetIndex = dt, _targetOut.targetPlayerId = tPid, _targetOut.isLocalPlayer = tIsLoc, _targetOut;
      }, Aa = _AaPool, Yn = _YnPool, activeCasters = 0, maxCasters = fe.current >= 7 ? 2 : 1, ji = false;
      if (Aa.clear(), Yn.clear(), _aiActive) {
        let r = _meleeSlots, G = _ringSlots, chaseSq = Fe.sentinelChaseRange * Fe.sentinelChaseRange;
        r.length = 0, G.length = 0;
        for (let qi2 = 0; qi2 < he.length; qi2++) {
          let Q = he[qi2];
          if (Q.defeated || (!Q.isBoss && Q.pendingSkill !== null && (activeCasters += 1), Q.stunTimer > 0)) continue;
          let dSq0 = 1e9, dx0 = Q.root.position.x - le, dz0 = Q.root.position.z - ce;
          for (let pi0 = 0; pi0 < _coopAliveCount; pi0++) {
            let cp0 = _coopAlivePlayers[pi0], ddx = Q.root.position.x - cp0.x, ddz = Q.root.position.z - cp0.z, sq = ddx * ddx + ddz * ddz;
            if (sq < dSq0) { dSq0 = sq; dx0 = ddx; dz0 = ddz; }
          }
          if (dSq0 >= chaseSq) continue;
          let B = Math.sqrt(dSq0);
          G.push({ s: Q, angle: Math.atan2(dx0, dz0) }), !Q.isBoss && getEnemyArchetypeStats(Q.archetype).role !== "ranged" && r.push({ s: Q, dist: B, cd: Q.attackCooldown });
        }
        ji = activeCasters >= maxCasters;
        r.sort((Q, B) => Q.dist + (Q.cd > 0.35 ? 2.4 : 0) - (B.dist + (B.cd > 0.35 ? 2.4 : 0)));
        let maxMelee = fe.current >= 8 ? 3 : 2;
        for (let Q = 0; Q < Math.min(maxMelee, r.length); Q++) Aa.add(r[Q].s);
        G.sort((Q, B) => Q.angle - B.angle);
        let J = G.length;
        for (let Q = 0; Q < J; Q++) {
          let B = Q / J * Math.PI * 2 + oe * 0.18;
          Yn.set(G[Q].s, B);
        }
      }
      if (!_isDuelOnline()) he.forEach((r, _mobIdx) => {
        if (_isCoopGuest()) {
          if (r.defeated) return;
          r.hpBarGroup.visible && r.hpBarGroup.lookAt(He.position);
          if (r.hitFlashTimer > 0) r.hitFlashTimer = Math.max(0, r.hitFlashTimer - v);
          if ((r.hitFlinchTimer || 0) > 0) r.hitFlinchTimer = Math.max(0, r.hitFlinchTimer - v);
          let wf = Math.sin(oe * ((r.flightY || 0) > 0.4 ? 11.5 : 4.8) + (r.phase || 0)) * ((r.flightY || 0) > 0.4 ? 0.58 : 0.24);
          if (r.leftWingPivot && r.rightWingPivot) {
            r.leftWingPivot.rotation.z = wf, r.rightWingPivot.rotation.z = -wf;
          }
          if (r.wingLeftPivot && r.wingRightPivot) {
            r.wingLeftPivot.rotation.z = wf, r.wingRightPivot.rotation.z = -wf;
          }
          if (r.canFly && r.flightShadowMesh) {
            r.flightShadowMesh.position.y = 0.04 - (r.flightY || 0);
            r.flightShadowMesh.scale.setScalar(St.clamp(1 - (r.flightY || 0) * 0.075, 0.45, 1.15));
          }
          if ((r.stunTimer || 0) > 0) {
            r.stunTimer = Math.max(0, r.stunTimer - v);
            r._staggerRecoil = Math.max(0, (r._staggerRecoil || 0) - v * 2.4);
            r.telegraphMesh && (r.telegraphMesh.visible = false);
            r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
            r.body.rotation.x = St.damp(r.body.rotation.x, -0.26 - (r._staggerRecoil || 0) * 0.16, 12, v);
            r.body.rotation.z = Math.sin(oe * 24) * 0.1;
            if (r.visorMat) {
              let stFl = Math.sin(oe * 24) > 0;
              r.visorMat.color.setHex(stFl ? 0xfef08a : 0x38bdf8);
              r.visorMat.emissive.setHex(stFl ? 0xf59e0b : 0x0284c7);
              r.visorMat.emissiveIntensity = stFl ? 1.15 : 0.45;
            }
            return;
          }
          r.body.rotation.x = St.damp(r.body.rotation.x, 0, 10, v);
          r.body.rotation.z = St.damp(r.body.rotation.z, 0, 10, v);
          r.body.position.x = (r.hitFlinchTimer || 0) > 0 ? Math.sin(oe * 72) * 0.06 : 0;
          if (r._guestTelegraphTimer > 0) {
            r._guestTelegraphTimer = Math.max(0, r._guestTelegraphTimer - v);
            let gtDur = Math.max(0.08, r._guestTelegraphDur || 0.45);
            let gtProg = 1 - r._guestTelegraphTimer / gtDur;
            let gtFlash = Math.sin(oe * 42) > 0;
            let gSk = r._guestTelegraphSkill || "melee";
            let isDirTg = _DIR_SKILLS.has(gSk);
            if (r.visorMat) {
              r.visorMat.color.setHex(gtFlash ? 0xfffbeb : 0xfef08a);
              r.visorMat.emissive.setHex(gtFlash ? 0xffffff : (r._guestTelegraphColor || 0xf43f5e));
              r.visorMat.emissiveIntensity = 2.4 + gtProg * 1.8;
            }
            r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(1.08 + gtProg * 0.7);
            r.body.rotation.x = St.damp(r.body.rotation.x, -0.16 * gtProg, 12, v);
            if (isDirTg && r.dirTelegraphGroup && r.dirTelegraphMat) {
              r.dirTelegraphGroup.visible = true;
              r.dirTelegraphGroup.scale.set(r.isBoss ? 1.25 : 0.9, 1, 0.75 + gtProg * 0.55);
              r.dirTelegraphMat.opacity = Math.min(0.95, 0.42 + gtProg * 0.52);
              r.telegraphMesh && (r.telegraphMesh.visible = false);
            } else if (r.telegraphMesh && r.telegraphMat) {
              r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
              let isAoeTg = gSk === "slam" || gSk === "shock_nova" || gSk === "blizzard_nova" || gSk === "inferno_ring" || gSk === "root_quake" || gSk === "abyss_vortex";
              r.telegraphMesh.visible = true;
              r.telegraphMesh.scale.setScalar(isAoeTg ? (0.8 + gtProg * Math.max(1.2, (r._guestTelegraphRad || 4.8) - 0.8)) : (0.95 + gtProg * 0.65));
              r.telegraphMat.opacity = Math.min(0.95, 0.45 + gtProg * 0.5);
            }
            r.pauldronRing && (r.pauldronRing.rotation.y += v * (7.5 + gtProg * 6));
            if (r._guestTelegraphTimer <= 0) {
              r.telegraphMesh && (r.telegraphMesh.visible = false);
              r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
              r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(1);
              if (r.visorMat) {
                let vc = r.isBoss && r.enraged ? 16007006 : r.baseVisorColor;
                r.visorMat.color.setHex(vc); r.visorMat.emissive.setHex(vc); r.visorMat.emissiveIntensity = 1.65;
              }
            }
          } else {
            if (r.telegraphMesh && r.telegraphMesh.visible) r.telegraphMesh.visible = false;
            if (r.dirTelegraphGroup && r.dirTelegraphGroup.visible) r.dirTelegraphGroup.visible = false;
            if (r.pauldronRing) r.pauldronRing.rotation.y += v * 1.8;
          }
          if (r._guestSwoopTimer > 0) {
            r._guestSwoopTimer = Math.max(0, r._guestSwoopTimer - v);
            if (!r._guestSwoopHitDone && _e && !qt.current) {
              let spD = Math.hypot(le - r.root.position.x, ce - r.root.position.z);
              if (spD < 3.8 && _t < Vt(r.root.position.x, r.root.position.z) + 3.2) {
                r._guestSwoopHitDone = true;
                lc((le - r.root.position.x) / Math.max(0.01, spD), (ce - r.root.position.z) / Math.max(0.01, spD), r._guestSwoopEnraged ? 2 : 1);
                ss(r._guestSwoopIce ? "curse" : "burn", 2.8);
              }
            }
          }
          if (r._guestChargeTimer > 0) {
            r._guestChargeTimer = Math.max(0, r._guestChargeTimer - v);
            if (!r._guestChargeHitDone && _e && !qt.current) {
              let chD = Math.hypot(le - r.root.position.x, ce - r.root.position.z);
              if (chD < (r.isBoss ? 2.25 : 1.95) && _t < Vt(r.root.position.x, r.root.position.z) + 2) {
                r._guestChargeHitDone = true;
                let cvLen = Math.max(0.01, Math.hypot(r._guestChargeVelX || 0, r._guestChargeVelZ || 0));
                lc((r._guestChargeVelX || (le - r.root.position.x)) / cvLen, (r._guestChargeVelZ || (ce - r.root.position.z)) / cvLen, r._guestChargeDmg || 1);
              }
            }
          }
          return;
        }
        if (r.defeated) {
          let _isFinalBossLv = fe.current === 10 || fe.current === 20 || fe.current === 30 || fe.current === 40 || fe.current === 50;
          if (!r.isBoss || (_aiActive && !Ue.current && !_isFinalBossLv)) {
            r.respawnTimer -= v;
            if (r.respawnTimer <= 0) {
              if (!r.isBoss && !r._isMissionElite) {
                let _nextArch = pickNextBiomeArchetype({
                  biomeId: Fe.biomeId,
                  zoneId: r.zoneId || "",
                  chapterLevel: getChapterLevelNumber(fe.current),
                  seed: (_waveRotationSeed++ + _mobIdx),
                  recent: _recentWaveArchetypes,
                  excludeArchetype: r.archetype
                });
                _recentWaveArchetypes.push(_nextArch);
                if (_recentWaveArchetypes.length > 8) _recentWaveArchetypes.shift();
                if (_nextArch && _nextArch !== r.archetype) {
                  let _nMeta = getEnemyArchetypeStats(_nextArch);
                  let _nMaxHp = Math.max(5, Math.round(Fe.sentinelHp * (_nMeta.hpMult || 1)));
                  let _hx = r.homeX, _hz = r.homeZ, _pa = r.patrolAngle || 0, _zid = r.zoneId || "";
                  r8(r.root), Ve.remove(r.root);
                  let _swapped = NL(_hx, _hz, _pa, Ze, false, _nMaxHp, _nextArch, "standard", undefined, Fe.biomeId);
                  _swapped.zoneId = _zid;
                  _swapped.homeX = _hx;
                  _swapped.homeZ = _hz;
                  Ve.add(_swapped.root);
                  he[_mobIdx] = _swapped;
                  wt(_hx, Vt(_hx, _hz) + 1.1, _hz, Fe.accentHex || "#fb923c");
                  return;
                }
              }
              r.defeated = false, r.enraged = false, r.hp = r.maxHp, r.poise = r.poiseMax || 0, r.poiseBreakCooldown = 0, r.poiseRegenDelay = 0, r.hitFlinchTimer = 0, r.stunTimer = 0, r.chillTimer = 0, r.hitFlashTimer = 0, r.knockVelX = 0, r.knockVelZ = 0, r.chargeVelX = 0, r.chargeVelZ = 0, r.chargeTimer = 0, r.pendingSkill = null, r.castingTimer = 0, r.pendingMelee = false, r.meleeWindupTimer = 0, r.flightState = "ground", r.flightY = 0, r.flightTimer = 5.5, r._aggroPlayerId = null, r._aggroTimer = 0, r._preferredPlayerId = null, r._targetSwitchTimer = 0, r._threatMap && (r._threatMap = {}), r._guestTelegraphTimer = 0, r._guestSwoopTimer = 0, r._guestChargeTimer = 0, r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(1), r.telegraphMesh.visible = false, r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false), r.hpBarGroup.visible = r.isBoss, r.hpFillMesh.scale.x = 1, r.hpFillMesh.position.x = 0, r.poiseFillMesh && (r.poiseFillMesh.scale.x = 1, r.poiseFillMesh.position.x = 0), r.root.position.set(r.homeX, Vt(r.homeX, r.homeZ), r.homeZ), r.root.visible = true, r.isBoss && (Be.playBossEnrage(), xi = 0.28, ka(r.homeX, r.homeZ, 6.8, 16007006), wt(r.homeX, Vt(r.homeX, r.homeZ) + 1.8, r.homeZ, "#f43f5e"), at.current.onBossRespawned());
            }
          }
          return;
        }
        let _preDistSq = _nearestAliveDistSq(r.root.position.x, r.root.position.z);
        let _farStride = _activeProf.aiFarStride || 3;
        let _dormantSq = _activeProf.aiDormantSq || 1681;
        if (!r.isBoss && !r.canFly && _preDistSq > _dormantSq && r.hp >= r.maxHp && r.chargeTimer <= 0 && r.stunTimer <= 0 && !r.pendingSkill && !r.pendingMelee && r.hitFlashTimer <= 0) {
          if (r.hpBarGroup.visible) r.hpBarGroup.visible = false;
          if ((_simTick + _mobIdx) % 12 !== 0) return;
        } else if (!r.isBoss && !r.canFly && _preDistSq > _activeProf.aiLodSq && r.chargeTimer <= 0 && r.stunTimer <= 0 && !r.pendingSkill && !r.pendingMelee && r.hitFlashTimer <= 0) {
          if ((_simTick + _mobIdx) % _farStride !== 0) return;
        }
        r.hpBarGroup.visible && r.hpBarGroup.lookAt(He.position), r.chillTimer = Math.max(0, r.chillTimer - v);
        if ((r.poiseBreakCooldown || 0) > 0) r.poiseBreakCooldown = Math.max(0, r.poiseBreakCooldown - v);
        if ((r.poiseRegenDelay || 0) > 0) r.poiseRegenDelay = Math.max(0, r.poiseRegenDelay - v);
        if ((r.hitFlinchTimer || 0) > 0) r.hitFlinchTimer = Math.max(0, r.hitFlinchTimer - v);
        if ((r.poiseMax || 0) > 0 && r.stunTimer <= 0 && (r.poiseRegenDelay || 0) <= 0 && (r.poise || 0) < r.poiseMax) {
          r.poise = Math.min(r.poiseMax, (r.poise || 0) + r.poiseMax * 0.22 * v);
        }
        if (r.poiseFillMesh && r.poiseFillMat && (r.poiseMax || 0) > 0) {
          let pr = Math.max(0.01, (r.poise || 0) / r.poiseMax);
          r.poiseFillMesh.scale.x = pr;
          r.poiseFillMesh.position.x = -(1 - pr) * 0.53;
          r.poiseFillMat.color.setHex(r.stunTimer > 0 ? 0x38bdf8 : (r.poiseBreakCooldown || 0) > 0 ? 0x64748b : 0xfbbf24);
        }
        let G = r.isBoss && r.enraged ? 1.3 : 1, J = r.isBoss && r.enraged ? 0.65 : 1, Q = (r.chillTimer > 0 ? 0.45 : 1) * G, B = r.archetype === "boss" && r.bossVariant !== "standard", _vs = 0;
        r.hitFlashTimer > 0 ? (r.hitFlashTimer = Math.max(0, r.hitFlashTimer - v), _vs = 1) : r.chillTimer > 0 ? _vs = 2 : r.isBoss && r.enraged && (_vs = 3), r._visState !== _vs && (r._visState = _vs, _vs === 1 ? (r.coreMat.color.copy(YL), r.coreMat.emissive.copy(YL), r.coreMat.emissiveIntensity = 0.7) : _vs === 2 ? (r.coreMat.color.copy(KL), r.coreMat.emissive.copy(KL), r.coreMat.emissiveIntensity = 0.35) : _vs === 3 ? (r.coreMat.color.setHex(r.baseCoreColor), r.coreMat.emissive.setHex(10424889), r.coreMat.emissiveIntensity = 0.55) : (r.coreMat.color.setHex(r.baseCoreColor), r.coreMat.emissive.setHex(0), r.coreMat.emissiveIntensity = 0)), r.attackCooldown = Math.max(0, r.attackCooldown - v), r.skillCooldown = Math.max(0, r.skillCooldown - v * Q);
        let _rMeta = getEnemyArchetypeStats(r.archetype);
        let _rIsTank = _rMeta.role === "tank";
        let _rIsRanged = _rMeta.role === "ranged";
        let ge = r.isBoss ? (r.stunTimer > 0 ? 0.25 : 0.1) : _rIsTank ? 0.38 : 1, D = r.root.position.x + r.knockVelX * ge * v, F = r.root.position.z + r.knockVelZ * ge * v, it = Math.exp(-9 * v);
        if (r.knockVelX *= it, r.knockVelZ *= it, r.stunTimer > 0) {
          r.stunTimer = Math.max(0, r.stunTimer - v), r._staggerRecoil = Math.max(0, (r._staggerRecoil || 0) - v * 2.4), r.pendingSkill = null, r.castingTimer = 0, r.pendingMelee = false, r.meleeWindupTimer = 0, r.chargeTimer = 0, r.telegraphMesh.visible = false, r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
          if (r.stunTimer === 0 && (r.poiseMax || 0) > 0) r.poise = r.poiseMax;
          let stFlicker = Math.sin(oe * 24) > 0;
          r.visorMat.color.setHex(stFlicker ? 0xfef08a : 0x38bdf8), r.visorMat.emissive.setHex(stFlicker ? 0xf59e0b : 0x0284c7), r.visorMat.emissiveIntensity = stFlicker ? 1.15 : 0.45;
          r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(0.74 + Math.sin(oe * 22) * 0.08);
          r.ringGlowMat && (r.ringGlowMat.opacity = 0.22);
          r.pauldronRing && (r.pauldronRing.rotation.y += v * 0.55);
          r.body.position.x = 0;
          r.body.rotation.x = St.damp(r.body.rotation.x, -0.26 - (r._staggerRecoil || 0) * 0.18, 12, v);
          r.body.rotation.z = Math.sin(oe * 26) * (0.12 + (r._staggerRecoil || 0) * 0.1);
          r.body.position.y = B ? 0 : St.damp(r.body.position.y, -0.28, 9, v), r.root.position.set(D, Vt(D, F), F);
          return;
        }
        r.body.position.x = (r.hitFlinchTimer || 0) > 0 ? Math.sin(oe * 72) * 0.06 : 0;
        r.body.rotation.x = St.damp(r.body.rotation.x, 0, 10, v);
        r.body.rotation.z = St.damp(r.body.rotation.z, 0, 10, v);
        if (r.chargeTimer > 0) {
          let Na = r.chargeTimer;
          r.chargeTimer = Math.max(0, r.chargeTimer - v), D += r.chargeVelX * Q * v, F += r.chargeVelZ * Q * v;
          let Sa = Math.hypot(D, F);
          Sa > tt && (D *= tt / Sa, F *= tt / Sa, r.chargeTimer = 0), (_rIsTank || r.isBoss) && Math.floor(Na * 3.5) !== Math.floor(r.chargeTimer * 3.5) && er(D, F, 2.3, 0.72, r.baseVisorColor || 16096779, 1, false, _rMeta.statusEffect === "frost" ? "frost" : _rMeta.statusEffect === "burn" ? "inferno" : "meteor", _rMeta.statusEffect ? 2.2 : 0), r.pauldronRing.rotation.y += v * 11, r.armLeftPivot && r.armRightPivot && (r.armLeftPivot.rotation.x = -1.1, r.armRightPivot.rotation.x = -1.1), r.jawPivot && (r.jawPivot.rotation.x = 0.45);
          let si = Math.hypot(le - D, ce - F);
          if (_e && si < (r.isBoss ? 2.2 : 1.95) && _t < Vt(D, F) + 2 && r.attackCooldown <= 0) {
            r.attackCooldown = 0.95;
            let An = Math.max(0.01, Math.hypot(r.chargeVelX, r.chargeVelZ));
            lc(r.chargeVelX / An, r.chargeVelZ / An, r.isBoss && r.enraged && fe.current >= 4 ? 2 : 1);
          }
          if (_e && Fa > 0 && xe.hp > 0 && r.attackCooldown <= 0 && Math.hypot(xe.root.position.x - D, xe.root.position.z - F) < (r.isBoss ? 2.4 : 2.1)) {
            r.attackCooldown = 0.95;
            let An = Math.max(0.01, Math.hypot(r.chargeVelX, r.chargeVelZ));
            To("golem", r.isBoss && r.enraged && fe.current >= 4 ? 2 : 1, r.chargeVelX / An, r.chargeVelZ / An);
          }
          if (_e && mn > 0 && Le.hp > 0 && r.attackCooldown <= 0 && Math.hypot(Le.root.position.x - D, Le.root.position.z - F) < (r.isBoss ? 2.1 : 1.85)) {
            r.attackCooldown = 0.95;
            let An = Math.max(0.01, Math.hypot(r.chargeVelX, r.chargeVelZ));
            To("tiger", r.isBoss && r.enraged && fe.current >= 4 ? 2 : 1, r.chargeVelX / An, r.chargeVelZ / An);
          }
          if (_e && r.attackCooldown <= 0) for (let An = 0; An < na.length; An++) {
            let co = na[An];
            if (!(!co.active || co.hp <= 0) && Math.hypot(co.root.position.x - D, co.root.position.z - F) < (r.isBoss ? 2.1 : 1.85)) {
              r.attackCooldown = 0.95;
              let xn = Math.max(0.01, Math.hypot(r.chargeVelX, r.chargeVelZ));
              To("undead", r.isBoss && r.enraged && fe.current >= 4 ? 2 : 1, r.chargeVelX / xn, r.chargeVelZ / xn, An);
              break;
            }
          }
          r.root.position.set(D, Vt(D, F), F);
          return;
        }
        let dt = ll(D, F, r), Oe = dt.targetX, Qe = dt.targetY, Ke = dt.targetZ, Rt = dt.targetDist;
        if (r.canFly && r.flightShadowMesh) {
          r.flightShadowMesh.position.y = 0.04 - (r.flightY || 0);
          let fSc = St.clamp(1 - (r.flightY || 0) * 0.075, 0.45, 1.15);
          r.flightShadowMesh.scale.setScalar(fSc);
        }
        if (r.canFly && _aiActive && Rt < Fe.sentinelChaseRange + 16 && !r.pendingSkill && r.chargeTimer <= 0) {
          let isIceDrg = r.bossVariant === "ice_wyrm";
          let drgColor = isIceDrg ? 0x38bdf8 : 0xf97316;
          if (r.flightState === "ground") {
            r.flightTimer -= v;
            if (r.flightTimer <= 0) {
              r.flightState = "takeoff";
              r.flightTimer = 1.15;
              r.pendingMelee = false;
              r.meleeWindupTimer = 0;
              r.telegraphMesh.visible = false;
              Be.playDragonRoar();
              ka(D, F, 5.5, drgColor, 0.45);
              _pushTacticalCue("dragon_takeoff");
              _emitEnemyEvent({ k: "tg", idx: _mobIdx, sk: "dragon_takeoff", dur: 1.15, rad: 5.5, c: drgColor, x: _r2(D), z: _r2(F), tx: _r2(Oe), tz: _r2(Ke), bv: r.bossVariant || "" });
            }
          } else {
            if (r.flightState === "takeoff") {
              r.flightTimer -= v;
              r.flightY = St.damp(r.flightY || 0, 6.2, 4.5, v);
              r.body.rotation.x = St.damp(r.body.rotation.x, -0.22, 6, v);
              if (r.wingLeftPivot && r.wingRightPivot) {
                let wf = Math.sin(oe * 15) * 0.68;
                r.wingLeftPivot.rotation.z = wf, r.wingRightPivot.rotation.z = -wf;
              }
              if (r.flightTimer <= 0) {
                r.flightState = "circling";
                r.flightTimer = r.enraged ? 4.4 : 5.4;
                r.orbitAngle = Math.atan2(D - Oe, F - Ke);
                r._airDropTimer = 1.1;
              }
            } else if (r.flightState === "circling") {
              r.flightTimer -= v;
              r._airDropTimer = (r._airDropTimer || 1.1) - v;
              let orbSpeed = (r.enraged ? 0.95 : 0.72) * Q;
              r.orbitAngle += v * orbSpeed;
              let orbRad = 13.2;
              let tx = St.clamp(Oe + Math.sin(r.orbitAngle) * orbRad, -tt + 3, tt - 3);
              let tz = St.clamp(Ke + Math.cos(r.orbitAngle) * orbRad, -tt + 3, tt - 3);
              let prevX = D, prevZ = F;
              D = St.damp(D, tx, 3.2, v);
              F = St.damp(F, tz, 3.2, v);
              r.flightY = St.damp(r.flightY || 6, 6.0 + Math.sin(oe * 2.4) * 0.65, 5, v);
              r.root.rotation.y = Math.atan2(D - prevX, F - prevZ);
              r.body.rotation.z = St.damp(r.body.rotation.z, -0.32, 6, v);
              r.body.rotation.x = St.damp(r.body.rotation.x, 0.08, 6, v);
              if (r.wingLeftPivot && r.wingRightPivot) {
                let wf = Math.sin(oe * 11.5) * 0.56;
                r.wingLeftPivot.rotation.z = wf, r.wingRightPivot.rotation.z = -wf;
              }
              if (r._airDropTimer <= 0) {
                r._airDropTimer = r.enraged ? 1.2 : 1.5;
                Be.playDragonBreath();
                er(Oe, Ke, 3.1, 0.95, drgColor, r.enraged ? 2 : 1, true, isIceDrg ? "frost" : "inferno", 2.8);
              }
              if (r.flightTimer <= 0) {
                r.flightState = "swoop_telegraph";
                r.flightTimer = 1.25;
                r.swoopStartX = D;
                r.swoopStartZ = F;
                r.swoopTargetX = Oe;
                r.swoopTargetZ = Ke;
                Be.playDragonRoar();
                ka(Oe, Ke, 4.8, isIceDrg ? 0x38bdf8 : 0xf43f5e, 0.55);
                er(Oe, Ke, 4.4, 1.25, isIceDrg ? 0x38bdf8 : 0xf43f5e, r.enraged ? 2 : 1, true, isIceDrg ? "frost" : "inferno", 2.8);
                _pushTacticalCue("dragon_swoop_tg");
                _emitEnemyEvent({ k: "tg", idx: _mobIdx, sk: "dragon_swoop_tg", dur: 1.25, rad: 4.8, c: isIceDrg ? 0x38bdf8 : 0xf43f5e, x: _r2(D), z: _r2(F), tx: _r2(Oe), tz: _r2(Ke), bv: r.bossVariant || "" });
              }
            } else if (r.flightState === "swoop_telegraph") {
              r.flightTimer -= v;
              r.root.rotation.y = Math.atan2(r.swoopTargetX - D, r.swoopTargetZ - F);
              r.body.rotation.z = St.damp(r.body.rotation.z, 0, 8, v);
              r.body.rotation.x = St.damp(r.body.rotation.x, 0.35, 8, v);
              r.jawPivot && (r.jawPivot.rotation.x = 0.58);
              if (r.wingLeftPivot && r.wingRightPivot) {
                let wf = Math.sin(oe * 18) * 0.72;
                r.wingLeftPivot.rotation.z = wf, r.wingRightPivot.rotation.z = -wf;
              }
              if (r.flightTimer <= 0) {
                r.flightState = "swoop";
                r.swoopProgress = 0;
                r._swoopHitDone = false;
                Be.playDragonRoar();
                _emitEnemyEvent({ k: "sk", idx: _mobIdx, sk: "dragon_swoop", x: _r2(D), y: _r2(r.root.position.y), z: _r2(F), tx: _r2(r.swoopTargetX), ty: _r2(Qe), tz: _r2(r.swoopTargetZ), yaw: _r2(r.root.rotation.y), en: r.enraged ? 1 : 0, ib: 1, ar: r.archetype, bv: r.bossVariant || "", lv: fe.current, ph: _r2(oe), c: drgColor, rad: 3.8, dmg: r.enraged ? 2 : 1 });
              }
            } else if (r.flightState === "swoop") {
              r.swoopProgress += v / 0.85;
              let p = Math.min(1, r.swoopProgress);
              let sdx = r.swoopTargetX - r.swoopStartX, sdz = r.swoopTargetZ - r.swoopStartZ;
              let sLen = Math.max(1, Math.hypot(sdx, sdz));
              let endX = St.clamp(r.swoopTargetX + (sdx / sLen) * 6.5, -tt + 2.5, tt - 2.5);
              let endZ = St.clamp(r.swoopTargetZ + (sdz / sLen) * 6.5, -tt + 2.5, tt - 2.5);
              D = r.swoopStartX + (endX - r.swoopStartX) * p;
              F = r.swoopStartZ + (endZ - r.swoopStartZ) * p;
              r.flightY = Math.max(1.1, 6.0 - Math.sin(p * Math.PI) * 4.7);
              r.root.rotation.y = Math.atan2(endX - r.swoopStartX, endZ - r.swoopStartZ);
              r.body.rotation.x = (0.5 - p) * 0.9;
              if (r.wingLeftPivot && r.wingRightPivot) {
                let wf = Math.sin(oe * 14) * 0.42;
                r.wingLeftPivot.rotation.z = wf, r.wingRightPivot.rotation.z = -wf;
              }
              if (_e && !r._swoopHitDone && p > 0.35 && p < 0.75) {
                let pd = Math.hypot(le - D, ce - F);
                if (pd < 3.8 && _t < Vt(D, F) + 3.2) {
                  r._swoopHitDone = true;
                  lc((le - D) / Math.max(0.01, pd), (ce - F) / Math.max(0.01, pd), r.enraged ? 2 : 1);
                  ss(isIceDrg ? "curse" : "burn", 2.8);
                }
              }
              if (p >= 1) {
                r.flightState = "landing";
                r.flightTimer = 0.95;
              }
            } else if (r.flightState === "landing") {
              r.flightTimer -= v;
              r.flightY = St.damp(r.flightY || 0, 0, 5.5, v);
              r.body.rotation.x = St.damp(r.body.rotation.x, 0, 8, v);
              r.body.rotation.z = St.damp(r.body.rotation.z, 0, 8, v);
              if (r.wingLeftPivot && r.wingRightPivot) {
                let wf = Math.sin(oe * 13) * 0.55;
                r.wingLeftPivot.rotation.z = wf, r.wingRightPivot.rotation.z = -wf;
              }
              if (r.flightTimer <= 0) {
                r.flightY = 0;
                r.flightState = "ground";
                r.flightTimer = r.enraged ? 5.2 : 6.8;
                Be.playHammerSlam();
                ka(D, F, 5.4, r.baseVisorColor, 0.44);
                wt(D, Vt(D, F) + 0.8, F, isIceDrg ? "#38bdf8" : "#f97316");
                _spawnBossWave("ring", D, F, r.root.rotation.y, 7.6, 15.5, 0.56, r.baseVisorColor, 1, isIceDrg ? "frost" : "burn", 1.85);
                _emitEnemyEvent({ k: "sk", idx: _mobIdx, sk: "dragon_land", x: _r2(D), y: _r2(Vt(D, F)), z: _r2(F), tx: _r2(Oe), ty: _r2(Qe), tz: _r2(Ke), yaw: _r2(r.root.rotation.y), en: r.enraged ? 1 : 0, ib: 1, ar: r.archetype, bv: r.bossVariant || "", lv: fe.current, ph: _r2(oe), c: r.baseVisorColor, rad: 5.4, dmg: 1 });
              }
            }
            r.tailPivot && (r.tailPivot.rotation.y = Math.sin(oe * 6.2) * 0.38);
            r.root.position.set(D, Vt(D, F) + (r.flightY || 0), F);
            r._sepDirty = false;
            return;
          }
        }
        if (r.pendingSkill && _aiActive) {
          r.castingTimer -= v;
          let Na = 1 - Math.max(0, r.castingTimer) / Math.max(0.1, r.castingDuration);
          let flashPulse = Math.sin(oe * 40) > 0;
          let warnHex = _rIsRanged ? (r.baseVisorColor || 0x67e8f9) : 0xf43f5e;
          r.visorMat.color.setHex(flashPulse ? 0xfffbeb : 0xfef08a);
          r.visorMat.emissive.setHex(flashPulse ? 0xffffff : warnHex);
          r.visorMat.emissiveIntensity = 2.6 + Na * 1.8 + (flashPulse ? 0.9 : 0);
          r.ringGlowMat && (r.ringGlowMat.opacity = 0.72 + Na * 0.25);
          if (r.coreEyeGroup) {
            let coreScale = 1.08 + Na * 0.78 + Math.sin(oe * 36) * 0.14;
            r.coreEyeGroup.scale.setScalar(coreScale);
          }
          r.body.rotation.x = St.damp(r.body.rotation.x, -0.2 * Na, 12, v);
          if (!B) {
            r.body.position.y = St.damp(r.body.position.y, 0.22 + Na * 0.26, 12, v);
          }
          r.pauldronRing.rotation.y += v * (7.5 + Na * 6.5);
          r.orbitRingMesh && (r.orbitRingMesh.rotation.z += v * (5.5 + Na * 5));
          if (r.armLeftPivot && r.armRightPivot) {
            let Sa = -1.75 * Na;
            r.armLeftPivot.rotation.x = Sa, r.armRightPivot.rotation.x = Sa;
          }
          r.jawPivot && (r.jawPivot.rotation.x = 0.15 + Na * 0.45);
          let _tgHex = r.archetype === "ember_imp" || r.archetype === "fighter_fish" || r.archetype === "frost_hunter" || r.archetype === "tempest_hawk" || r.bossVariant === "glacier_deity" || r.bossVariant === "garuda_sakti" ? 0xf43f5e : (r.bossVariant === "kala_raksasa" || r.archetype === "golem_kawah" || r.archetype === "coral_golem" || r.archetype === "glacier_brute" || r.archetype === "sky_seraph" || r.archetype === "cloud_warden") ? 0xf97316 : r.archetype === "frost_crawler" ? 0xf59e0b : (r.archetype === "blizzard_wisp" || r.archetype === "aether_weaver") ? 0xd946ef : r.bossVariant === "baruna" ? 0xfbbf24 : r.archetype === "abyss_jelly" ? 0xf472b6 : (r.isBoss ? 0xf43f5e : r.baseVisorColor);
          if (_DIR_SKILLS.has(r.pendingSkill) && r.dirTelegraphGroup && r.dirTelegraphMat) {
            r.dirTelegraphMat.color.setHex(_tgHex);
            r.dirTelegraphGroup.visible = true;
            r.dirTelegraphGroup.scale.set(r.isBoss ? 1.35 : 0.95, 1, 0.75 + Na * 0.65);
            r.dirTelegraphMat.opacity = Math.min(0.95, 0.5 + Na * 0.45);
            r.telegraphMesh.visible = false;
          } else if (r.pendingSkill === "slam" || r.pendingSkill === "tidal_wave" || r.pendingSkill === "shock_nova" || r.pendingSkill === "blizzard_nova" || r.pendingSkill === "inferno_ring" || r.pendingSkill === "root_quake" || r.pendingSkill === "abyss_vortex") {
            r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
            r.telegraphMat.color.setHex(_tgHex);
            let Sa = r.pendingSkill === "tidal_wave" ? 7.4 : r.pendingSkill === "slam" ? (r.isBoss ? 6.6 : _rIsTank ? 5.4 : 4.2) : (r.isBoss ? 5.8 : 4.4);
            let pulse = Na > 0.7 ? (1 + Math.sin(oe * 42) * 0.06) : 1;
            r.telegraphMesh.visible = true, r.telegraphMesh.scale.setScalar((0.8 + Na * (Sa - 0.8)) * pulse), r.telegraphMat.opacity = Math.min(0.96, 0.48 + Na * 0.48);
          } else {
            r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
            r.telegraphMat.color.setHex(_tgHex);
            r.telegraphMesh.visible = true, r.telegraphMesh.scale.setScalar(1.15 + Math.sin(Na * 16) * 0.32), r.telegraphMat.opacity = 0.84;
          }
          if (r.castingTimer <= 0) {
            let Sa = r.pendingSkill, _preCastX = D, _preCastZ = F;
            let _mobFrost = _rMeta.statusEffect === "frost";
            let _mobPoison = _rMeta.statusEffect === "poison";
            let _mobBurn = _rMeta.statusEffect === "burn";
            let _mobCol = r.baseVisorColor || _rMeta.projectileHex || 16007006;
            r.pendingSkill = null, r.telegraphMesh.visible = false, r.dirTelegraphGroup && (r.dirTelegraphGroup.visible = false);
            r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(1.0);
            ka(D, F, r.isBoss ? 3.8 : 2.6, _mobCol, 0.34);
            _spawnArcaneBurstTrails(D, r.root.position.y + 1.35, F, _mobCol, r.isBoss ? 5 : 3, r.isBoss ? 2.6 : 1.8, 1.1);
            let si = Oe - D, An = Qe + 1.15 - (r.root.position.y + 1.45), co = Ke - F, xn = Math.atan2(si, co), cc = Math.max(0.01, Math.hypot(si, co)), Mu = Math.max(0.01, Math.hypot(si, An, co)), _o = An / Mu, uo = cc / Mu, ta = (pa) => _o > 0.1 ? _o * pa * 0.92 : St.clamp(_o, -0.35, 0.5) * 5.2;
            if (Sa === "orb") Be.playEnemySkillCast(), (fe.current >= 3 ? [-0.14, 0, 0.14] : [-0.1, 0.1]).forEach((Bt) => {
              let Xt = xn + Bt, mt = 16.5;
              Cn(D, r.root.position.y + 1.35, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, _mobCol, 1, 2.2, true, 1.25, _mobFrost);
            });
            else if (Sa === "dash_slash") {
              Be.playEnemyCharge();
              let pa = Oe - D, Bt = Ke - F, Xt = Math.max(0.01, Math.hypot(pa, Bt));
              r.chargeVelX = pa / Xt * 15.8, r.chargeVelZ = Bt / Xt * 15.8, r.chargeTimer = 0.34;
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.1, F + Math.cos(xn) * 1.1, xn, r.isBoss ? 3.2 : 2.2, r.isBoss ? 19.5 : 16.5, 0.72, _mobCol, r.isBoss && r.enraged ? 2 : 1, r.bossVariant === "baruna" ? "frost" : _rMeta.statusEffect || "", 2.0);
              [-0.18, 0.18].forEach((mt) => {
                let xa = xn + mt, va = 15.5;
                Cn(D, r.root.position.y + 1.3, F, Math.sin(xa) * uo * va, _o * va, Math.cos(xa) * uo * va, _mobCol, 1, 1.9, true, 1.2, _mobFrost || _mobPoison);
              });
            } else if (Sa === "fan") Be.playEnemySkillCast(), (r.isBoss && r.enraged ? [-0.52, -0.26, 0, 0.26, 0.52] : fe.current >= 4 ? [-0.4, -0.2, 0, 0.2, 0.4] : [-0.3, 0, 0.3]).forEach((Bt) => {
              let Xt = xn + Bt, mt = 16;
              Cn(D, r.root.position.y + 1.6, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, _mobFrost ? 0x38bdf8 : _mobCol, 1, 2.4, true, 1.35, _mobFrost);
            });
            else if (Sa === "flame_spiral") {
              Be.playEnemySkillCast();
              let pa = r.isBoss ? r.enraged ? 12 : 10 : 8;
              for (let Bt = 0; Bt < pa; Bt++) {
                let Xt = Bt / pa * Math.PI * 2 + oe * 0.7, mt = r.isBoss ? 14.5 : 13, xa = ta(mt), va = Math.sqrt(Math.max(0.15, mt * mt - xa * xa)) / mt;
                Cn(D, r.root.position.y + 1.5, F, Math.sin(Xt) * va * mt, xa, Math.cos(Xt) * va * mt, r.isBoss ? 16007006 : _mobCol, 1, 2.3, true, 1.32);
              }
            } else if (Sa === "slam") {
              Be.playEnemySkillCast();
              let pa = r.isBoss ? 6.8 : _rIsTank ? 5.4 : 4.4, Bt = r.isBoss && r.enraged && fe.current >= 4;
              let isVolcanicSlam = r.bossVariant === "kala_raksasa" || r.archetype === "golem_kawah";
              let slamStatus = r.bossVariant === "forest_giant" ? "root" : (r.bossVariant === "demon_guardian" || isVolcanicSlam || _mobBurn) ? "burn" : (r.bossVariant === "glacier_deity" || r.bossVariant === "ice_yeti" || _mobFrost) ? "frost" : _rMeta.statusEffect || "";
              _spawnBossWave("ring", D, F, xn, pa, r.isBoss ? 14.8 : 12.2, r.isBoss ? 0.62 : 0.5, isVolcanicSlam ? 0xf97316 : _mobCol, Bt ? 2 : 1, slamStatus, r.isBoss ? 2.1 : 1.55);
              if (ka(D, F, pa, isVolcanicSlam ? 0xf97316 : _mobCol), wt(D, r.root.position.y + 0.4, F, _mobFrost ? "#38bdf8" : isVolcanicSlam ? "#fb923c" : "#f43f5e"), _rIsTank || r.isBoss) {
                for (let mt = 0; mt < 4; mt++) {
                  let xa = mt / 4 * Math.PI * 2 + xn, va = 12.5, ri = _o > 0.14 ? _o * va * 0.85 : 0;
                  Cn(D, r.root.position.y + 1.1, F, Math.sin(xa) * va, ri, Math.cos(xa) * va, isVolcanicSlam ? 0xf97316 : _mobCol, 1, 1.9, true, 1.24, _mobFrost);
                }
                if (isVolcanicSlam) {
                  er(D + Math.sin(xn) * 2.4, F + Math.cos(xn) * 2.4, r.isBoss ? 2.65 : 2.15, 0.56, 0xf97316, Bt ? 2 : 1, r.isBoss, "inferno", r.isBoss ? 2.8 : 1.9);
                }
              }
            } else if (Sa === "earth_fissure") {
              Be.playHammerSlam();
              let isVolcanic = r.bossVariant === "kala_raksasa" || r.bossVariant === "crater_colossus" || r.bossVariant === "obsidian_warlord" || r.archetype === "golem_kawah" || _mobBurn;
              let pa = r.isBoss ? (r.enraged ? 5 : 4) : 3, Bt = Math.sin(xn), Xt = Math.cos(xn), mt = r.bossVariant === "forest_giant" || r.bossVariant === "twin_golem", isFr = _mobFrost || r.bossVariant === "ice_yeti" || r.bossVariant === "glacier_deity";
              if (isVolcanic) {
                ka(D, F, r.isBoss ? 5.6 : 4.2, 0xf97316);
                wt(D, r.root.position.y + 0.5, F, "#fb923c");
              }
              for (let xa = 1; xa <= pa; xa++) {
                let va = xa * 3.15;
                er(D + Bt * va, F + Xt * va, isVolcanic ? (r.isBoss ? 2.75 : 2.35) : 2.45, 0.56 + xa * 0.14, isFr ? 0x38bdf8 : mt ? 2278750 : isVolcanic ? 0xf97316 : _mobCol, r.isBoss && r.enraged ? 2 : 1, r.isBoss, isFr ? "frost" : mt ? "root" : isVolcanic ? "inferno" : "meteor", isFr ? 2.4 : mt ? 1.8 : isVolcanic ? (r.isBoss ? 3.2 : 2.2) : 0);
              }
              r.isBoss && mt && (zo("sprout_golem", D + Bt * 4.5 - Xt * 1.8, F + Xt * 4.5 + Bt * 1.8, 9, 1, 15), zo("sprout_golem", D + Bt * 4.5 + Xt * 1.8, F + Xt * 4.5 - Bt * 1.8, 9, 1, 15));
            } else if (Sa === "ember_jet") {
              Be.playFireBurst();
              wt(D, r.root.position.y + 1.4, F, "#fb923c");
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.4, F + Math.cos(xn) * 1.4, xn, 3.5, 19.2, 0.78, 0xf97316, r.enraged ? 2 : 1, "burn", 2.25);
              (r.enraged ? [-0.34, -0.17, 0, 0.17, 0.34] : [-0.24, -0.12, 0, 0.12, 0.24]).forEach((pa) => {
                let Bt = xn + pa, Xt = 18.2;
                Cn(D, r.root.position.y + 1.65, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xf97316, r.enraged ? 2 : 1, 2.35, true, 1.44, false);
              });
              er(Oe, Ke, 2.8, 0.78, 0xf97316, r.enraged ? 2 : 1, true, "inferno", 2.8);
            } else if (Sa === "tidal_wave") {
              Be.playEnemySkillCast();
              ka(D, F, 9.0, 0x22d3ee, 0.52);
              wt(D, r.root.position.y + 1.1, F, "#38bdf8");
              _spawnBossWave("ring", D, F, xn, 9.4, r.enraged ? 16.4 : 14.8, 0.72, 0x22d3ee, r.enraged ? 2 : 1, "frost", 2.25);
              let twCnt = r.enraged ? 10 : 8;
              for (let mt = 0; mt < twCnt; mt++) {
                let xa = mt / twCnt * Math.PI * 2 + xn, va = 15.2, ri = ta(va), uc = Math.sqrt(Math.max(0.15, va * va - ri * ri)) / va;
                Cn(D, r.root.position.y + 1.25, F, Math.sin(xa) * uc * va, ri, Math.cos(xa) * uc * va, mt % 2 === 0 ? 0x22d3ee : 0xfbbf24, 1, 2.25, true, 1.32, true);
              }
            } else if (Sa === "meteor") {
              Be.playEnemySkillCast();
              let pa = r.isBoss ? r.enraged ? 5 : 4 : fe.current >= 4 ? 3 : 2, Bt = r.isBoss && r.enraged && fe.current >= 4, Xt = r.bossVariant === "demon_dragon" || r.bossVariant === "demon_guardian" || r.bossVariant === "kala_raksasa" || r.bossVariant === "crater_colossus" || r.bossVariant === "cinder_wyrm" || r.bossVariant === "obsidian_warlord" || _mobBurn;
              for (let mt = 0; mt < pa; mt++) {
                let xa = mt / pa * Math.PI * 2 + oe, va = mt === 0 ? 0.35 : 3.5;
                er(Oe + Math.cos(xa) * va, Ke + Math.sin(xa) * va, r.isBoss ? 2.85 : 2.45, r.isBoss && r.enraged ? 0.78 : 0.92, Xt ? 16347926 : _mobCol, Bt ? 2 : 1, r.isBoss, Xt ? "inferno" : "meteor", Xt ? 3 : 0);
              }
              if (r.isBoss && (r.bossVariant === "demon_dragon" || r.bossVariant === "cinder_wyrm" || r.bossVariant === "sky_dragon")) zo("drakeling", Oe + 3.2, Ke, 8, 2, 15), zo("drakeling", Oe - 3.2, Ke, 8, 2, 15);
              else if (r.isBoss && fe.current >= 2 && fe.current <= 5) {
                let mt = 6 + Math.floor(fe.current * 0.5);
                zo("imp", Oe + 2.8, Ke, mt, 1, 14), zo("imp", Oe - 2.8, Ke, mt, 1, 14);
              }
            } else if (Sa === "charge") {
              Be.playEnemyCharge();
              let pa = Oe - D, Bt = Ke - F, Xt = Math.max(0.01, Math.hypot(pa, Bt)), mt = r.isBoss ? 20 : 18;
              r.chargeVelX = pa / Xt * mt, r.chargeVelZ = Bt / Xt * mt, r.chargeTimer = r.isBoss ? 0.64 : 0.58, r.root.rotation.y = Math.atan2(pa, Bt), wt(D, r.root.position.y + 0.9, F, "#f59e0b");
            } else if (Sa === "blink") {
              Be.playEnemyBlink(), wt(D, r.root.position.y + 1.2, F, "#22d3ee");
              let pa = xn + Math.PI + (Math.random() - 0.5) * 1.4;
              D = St.clamp(Oe + Math.sin(pa) * 5.2, -tt + 2, tt - 2), F = St.clamp(Ke + Math.cos(pa) * 5.2, -tt + 2, tt - 2);
              let Bt = Vt(D, F);
              r.root.position.set(D, Bt, F), wt(D, Bt + 1.2, F, "#22d3ee");
              let Xt = Oe - D, mt = Qe + 1.15 - (Bt + 1.3), xa = Ke - F, va = Math.atan2(Xt, xa), ri = Math.max(0.01, Math.hypot(Xt, xa)), uc = Math.max(0.01, Math.hypot(Xt, mt, xa)), nw = ri / uc, z3 = mt / uc;
              r.root.rotation.y = va, [-0.2, 0, 0.2].forEach((O3) => {
                let iw = va + O3, O1 = 19;
                Cn(D, Bt + 1.3, F, Math.sin(iw) * nw * O1, z3 * O1, Math.cos(iw) * nw * O1, r.bossVariant === "serpent_demon" || _mobPoison ? 0x4ade80 : _mobCol, 1, 2, true, 1.18, r.bossVariant === "serpent_demon" || _mobPoison || _mobFrost);
              });
            } else if (Sa === "homing_spark") {
              Be.playEnemyBlink();
              let pa = r.isBoss ? 3 : 2;
              for (let Bt = 0; Bt < pa; Bt++) {
                let Xt = xn + (Bt - (pa - 1) / 2) * 0.45, mt = 12.6;
                Cn(D, r.root.position.y + 1.4, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, _mobCol, 1, 2.8, true, 1.3, _mobFrost, false, { homingTarget: "player", homingTimer: 1.45 });
              }
            } else if (Sa === "shock_nova") {
              Be.playEnemyBlink();
              let pa = r.isBoss ? r.enraged ? 12 : 9 : 7, Bt = r.bossVariant === "serpent_demon";
              _spawnBossWave("ring", D, F, xn, r.isBoss ? 7.8 : 5.4, r.isBoss ? 14 : 11.5, 0.62, r.bossVariant === "garuda_sakti" ? 0xfbbf24 : Bt ? 1096065 : _mobCol, 1, Bt ? "poison" : _rMeta.statusEffect || "", 1.9);
              wt(D, r.root.position.y + 1.2, F, Bt ? "#10b981" : "#38bdf8");
              for (let Xt = 0; Xt < pa; Xt++) {
                let mt = Xt / pa * Math.PI * 2 + oe * 0.5, xa = 14, va = ta(xa), ri = Math.sqrt(Math.max(0.15, xa * xa - va * va)) / xa;
                Cn(D, r.root.position.y + 1.3, F, Math.sin(mt) * ri * xa, va, Math.cos(mt) * ri * xa, Bt ? 1096065 : _mobCol, 1, 2.2, true, 1.25, Bt || _mobFrost);
              }
              fe.current >= 2 && (er(Oe, Ke, Bt ? 2.75 : 2.25, 0.78, Bt ? 1096065 : _mobCol, 1, false, Bt ? "poison" : "meteor", Bt ? 4.2 : 0), r.isBoss && Bt && zo("snake", Oe + 2.2, Ke, 6, 1, 14));
            } else if (Sa === "abyss_vortex") {
              let isSeaBoss = r.bossVariant === "baruna" || r.bossVariant === "reef_leviathan" || r.bossVariant === "tide_warden";
              Be.playDarkCurse(), ka(D, F, 6.4, isSeaBoss ? 0x06b6d4 : 14753096), wt(D, r.root.position.y + 1.5, F, isSeaBoss ? "#06b6d4" : "#e11d48");
              let pa = r.isBoss && (r.enraged || fe.current >= 6) ? 2 : 1;
              _spawnBossWave("vortex", Oe, Ke, xn, isSeaBoss ? 3.6 : 3.2, 0, r.enraged ? 3.4 : 2.8, isSeaBoss ? 0x06b6d4 : 14753096, pa, isSeaBoss ? "frost" : "curse", 3.6);
              er(Oe, Ke, 3.45, 0.85, isSeaBoss ? 0x06b6d4 : 14753096, pa, true, "abyss", 2.6);
              let Bt = r.enraged ? 10 : 8;
              for (let Xt = 0; Xt < Bt; Xt++) {
                let mt = Xt / Bt * Math.PI * 2 + xn, xa = 15.5, va = ta(xa), ri = Math.sqrt(Math.max(0.15, xa * xa - va * va)) / xa;
                Cn(D, r.root.position.y + 1.4, F, Math.sin(mt) * ri * xa, va, Math.cos(mt) * ri * xa, isSeaBoss ? 0x38bdf8 : 14753096, 1, 2.2, true, 1.3);
              }
              if (r.isBoss && (r.bossVariant === "demon_guardian" || (fe.current >= 4 && fe.current <= 10))) {
                let Xt = 6 + Math.floor(fe.current * 0.5);
                zo("imp", Oe + 2.8, Ke + 1.4, Xt, 1, 14), zo("imp", Oe - 2.8, Ke - 1.4, Xt, 1, 14);
              }
            } else if (Sa === "venom_barrage") {
              Be.playEnemySkillCast();
              let vAngles = r.isBoss ? (r.enraged ? [-0.52, -0.34, -0.17, 0, 0.17, 0.34, 0.52] : [-0.42, -0.21, 0, 0.21, 0.42]) : [-0.26, 0, 0.26];
              vAngles.forEach((Bt) => {
                let Xt = xn + Bt, mt = 16.5;
                Cn(D, r.root.position.y + 1.4, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, _mobPoison ? 0x4ade80 : 1096065, 1, 2.5, true, 1.32, true, false, { homingTarget: "player", homingTimer: r.isBoss ? 1 : 0.7 });
              });
              (r.isBoss ? [-1, 0, 1] : [0]).forEach((Bt) => {
                let Xt = xn + Bt * (Math.PI / 2), mt = Bt === 0 ? 0.3 : 2.6, xa = Oe + Math.sin(Xt) * mt, va = Ke + Math.cos(Xt) * mt;
                er(xa, va, r.isBoss ? 2.65 : 2.15, 0.82, 1096065, 1, false, "poison", r.isBoss ? 4.5 : 3.0), r.isBoss && Bt !== 0 && zo("snake", xa, va, 7, 1, 15);
              });
            } else if (Sa === "inferno_ring") {
              Be.playFireBurst();
              let pa = r.enraged ? 6 : 5, Bt = r.isBoss && (r.enraged || fe.current >= 6) ? 2 : 1;
              _spawnBossWave("ring", D, F, xn, r.isBoss ? 8.8 : 6.0, 15.5, 0.64, 0xf97316, Bt, "burn", 2.0);
              for (let mt = 0; mt < pa; mt++) {
                let xa = mt / pa * Math.PI * 2 + oe * 0.5, va = mt === 0 ? 0.4 : 4;
                er(Oe + Math.cos(xa) * va, Ke + Math.sin(xa) * va, 2.75, 0.84, 16347926, Bt, true, "inferno", 3.5);
              }
              let Xt = r.enraged ? 12 : 8;
              for (let mt = 0; mt < Xt; mt++) {
                let xa = mt / Xt * Math.PI * 2 + xn, va = 15, ri = ta(va), uc = Math.sqrt(Math.max(0.15, va * va - ri * ri)) / va;
                Cn(D, r.root.position.y + 1.6, F, Math.sin(xa) * uc * va, ri, Math.cos(xa) * uc * va, 16347926, 1, 2.2, true, 1.35);
              }
              if (r.isBoss && (r.bossVariant === "demon_dragon" || r.bossVariant === "cinder_wyrm")) zo("drakeling", Oe + 3.2, Ke + 1.2, 8, 2, 15), zo("drakeling", Oe - 3.2, Ke - 1.2, 8, 2, 15);
              else if (r.isBoss && (r.bossVariant === "demon_guardian" || r.bossVariant === "kala_raksasa" || r.bossVariant === "crater_colossus" || r.bossVariant === "obsidian_warlord" || fe.current <= 20)) {
                let mt = 6 + Math.floor(fe.current * 0.5);
                zo("imp", Oe + 2.6, Ke, mt, 1, 14);
              }
            } else if (Sa === "root_quake") {
              let isKala = r.bossVariant === "kala_raksasa" || r.bossVariant === "crater_colossus" || r.bossVariant === "obsidian_warlord";
              Be.playHammerSlam(), ka(D, F, 7.2, isKala ? 0xf97316 : 2278750), wt(D, r.root.position.y + 0.8, F, isKala ? "#fb923c" : "#4ade80");
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.2, F + Math.cos(xn) * 1.2, xn, 3.1, 15.8, 0.78, isKala ? 0xf97316 : 2278750, r.enraged ? 2 : 1, isKala ? "burn" : "root", 1.85);
              let pa = [-0.4, 0, 0.4], Bt = r.enraged ? 4 : 3;
              pa.forEach((Xt) => {
                let mt = xn + Xt, xa = Math.sin(mt), va = Math.cos(mt);
                for (let ri = 1; ri <= Bt; ri++) {
                  let uc = ri * 3.15;
                  er(D + xa * uc, F + va * uc, 2.55, 0.56 + ri * 0.14, isKala ? 0xf97316 : 2278750, r.enraged ? 2 : 1, true, isKala ? "inferno" : "root", 1.9);
                }
              }), r.isBoss && !isKala && [-0.45, 0.45].forEach((Xt) => {
                let mt = xn + Xt;
                zo("sprout_golem", D + Math.sin(mt) * 5.2, F + Math.cos(mt) * 5.2, 9, 1, 15);
              });
            } else if (Sa === "blizzard_nova") {
              Be.playEnemySkillCast(), ka(D, F, r.isBoss ? 7.6 : 5.4, 3718648), wt(D, r.root.position.y + 1.4, F, "#bae6fd");
              _spawnBossWave("ring", D, F, xn, r.isBoss ? 8.6 : 5.8, r.isBoss ? 14.5 : 12.2, 0.65, r.isBoss ? 3718648 : _mobCol, 1, "frost", 2.1);
              let pa = r.isBoss ? (r.enraged ? 12 : 9) : 6;
              for (let Bt = 0; Bt < pa; Bt++) {
                let Xt = Bt / pa * Math.PI * 2 + oe * 0.4, mt = 14.2;
                Cn(D, r.root.position.y + 1.4, F, Math.sin(Xt) * mt, ta(mt), Math.cos(Xt) * mt, r.isBoss ? 3718648 : _mobCol, 1, 2.4, true, 1.3, true);
              }
              (r.isBoss ? [-1, 0, 1] : [0]).forEach((Bt) => {
                er(Oe + Bt * 3, Ke + (Bt === 0 ? 0 : 2.2), r.isBoss ? 2.7 : 2.25, 0.82, 3718648, 1, r.isBoss, "frost", r.isBoss ? 3.8 : 2.6);
              });
            } else if (Sa === "glacial_breath") {
              Be.playDragonBreath();
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.4, F + Math.cos(xn) * 1.4, xn, 3.4, 18.5, 0.72, 8246268, r.enraged ? 2 : 1, "frost", 2.3);
              [-0.36, -0.18, 0, 0.18, 0.36].forEach((pa) => {
                let Bt = xn + pa, Xt = 17.5;
                Cn(D, r.root.position.y + 1.65, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 8246268, r.enraged ? 2 : 1, 2.3, true, 1.42, true);
              }), er(Oe, Ke, 3, 0.8, 8246268, 2, true, "frost", 3.4);
            } else if (Sa === "glacier_spire") {
              Be.playHammerSlam();
              ka(D, F, 6.2, 0x38bdf8, 0.44);
              wt(D, r.root.position.y + 1.2, F, "#38bdf8");
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.4, F + Math.cos(xn) * 1.4, xn, 3.6, 18.8, 0.74, 0x38bdf8, r.enraged ? 2 : 1, "frost", 2.45);
              let spCnt = r.enraged ? 5 : 4, spSin = Math.sin(xn), spCos = Math.cos(xn);
              for (let spIdx = 1; spIdx <= spCnt; spIdx++) {
                let spDist = spIdx * 3.35;
                er(D + spSin * spDist, F + spCos * spDist, 2.55, 0.52 + spIdx * 0.14, 0x38bdf8, r.enraged ? 2 : 1, true, "frost", 2.8);
              }
              [-0.24, 0.24].forEach((pa) => {
                let Bt = xn + pa, Xt = 17.8;
                Cn(D, r.root.position.y + 1.55, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xf43f5e, 1, 2.25, true, 1.32, true);
              });
            } else if (Sa === "garuda_gale") {
              Be.playSkyJudgement();
              ka(D, F, 7.6, 0xfbbf24, 0.46);
              wt(D, r.root.position.y + 1.6, F, "#fbbf24");
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.4, F + Math.cos(xn) * 1.4, xn, 4.2, 21.0, 0.72, 0xfbbf24, r.enraged ? 2 : 1, "", 2.6);
              _spawnBossWave("wind_pillar", Oe, Ke, xn, 3.0, 0, 1.25, 0xf43f5e, r.enraged ? 2 : 1, "curse", 4.8);
              (r.enraged ? [-0.46, -0.23, 0, 0.23, 0.46] : [-0.34, -0.17, 0, 0.17, 0.34]).forEach((pa) => {
                let Bt = xn + pa, Xt = 19.2;
                Cn(D, r.root.position.y + 1.75, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xfbbf24, r.enraged ? 2 : 1, 2.25, true, 1.4, false, false, { isPiercing: true, scaleZ: 2.1 });
              });
            } else if (Sa === "garuda_dive") {
              Be.playDash();
              ka(D, F, 6.4, 0xf43f5e, 0.44);
              wt(D, r.root.position.y + 1.4, F, "#fbbf24");
              let dSin = Math.sin(xn), dCos = Math.cos(xn);
              r.chargeVelX = dSin * 20.5;
              r.chargeVelZ = dCos * 20.5;
              r.chargeTimer = 0.56;
              _spawnBossWave("sweep", D + dSin * 1.3, F + dCos * 1.3, xn, 3.4, 22.0, 0.66, 0xf43f5e, r.enraged ? 2 : 1, "", 2.5);
              for (let dIdx = 1; dIdx <= 3; dIdx++) {
                let dd = dIdx * 3.8;
                er(D + dSin * dd, F + dCos * dd, 2.45, 0.48 + dIdx * 0.14, 0xfbbf24, r.enraged ? 2 : 1, true, "aether", 2.2);
              }
              [-0.26, 0.26].forEach((pa) => {
                let Bt = xn + pa, Xt = 18.6;
                Cn(D, r.root.position.y + 1.65, F, Math.sin(Bt) * uo * Xt, _o * Xt, Math.cos(Bt) * uo * Xt, 0xf43f5e, 1, 2.15, true, 1.34);
              });
            } else if (Sa === "aether_spear") {
              let spHex = r.bossVariant === "baruna" ? 0x22d3ee : r.bossVariant === "garuda_sakti" || r.archetype === "sky_seraph" ? 0xfbbf24 : r.archetype === "reef_lancer" ? 0xfb923c : 15235577;
              Be.playEnemyBlink();
              _spawnBossWave("sweep", D + Math.sin(xn) * 1.2, F + Math.cos(xn) * 1.2, xn, r.isBoss ? 2.8 : 1.8, 22.5, 0.68, spHex, r.isBoss && r.enraged ? 2 : 1, r.bossVariant === "baruna" ? "frost" : "", 2.4);
              (r.isBoss && r.enraged ? [-0.32, -0.16, 0, 0.16, 0.32] : [-0.2, 0, 0.2]).forEach((Bt) => {
                let Xt = xn + Bt, mt = 20.5;
                Cn(D, r.root.position.y + 1.7, F, Math.sin(Xt) * uo * mt, _o * mt, Math.cos(Xt) * uo * mt, spHex, r.isBoss && r.enraged ? 2 : 1, 2.2, true, 1.38, r.bossVariant === "baruna", false, { isPiercing: true, scaleZ: 2.2 });
              });
            } else if (Sa === "sky_beam") {
              let skHex = r.bossVariant === "garuda_sakti" ? 0xfbbf24 : r.archetype === "cloud_warden" ? 0x38bdf8 : 12616956;
              Be.playDarkCurse(), ka(D, F, r.isBoss ? 7.8 : 5.2, skHex);
              _spawnBossWave("wind_pillar", Oe, Ke, xn, r.isBoss ? 3.2 : 2.3, 0, r.isBoss ? 1.35 : 1.0, skHex, r.isBoss && r.enraged ? 2 : 1, "curse", r.isBoss ? 5.2 : 4.0);
              let pa = r.isBoss ? (r.enraged ? 5 : 4) : 2;
              for (let Bt = 0; Bt < pa; Bt++) {
                let Xt = Bt / pa * Math.PI * 2 + oe * 0.5, mt = Bt === 0 ? 0.4 : 4.2;
                er(Oe + Math.cos(Xt) * mt, Ke + Math.sin(Xt) * mt, r.isBoss ? 2.85 : 2.25, 0.84, skHex, r.isBoss && r.enraged ? 2 : 1, r.isBoss, "aether", r.isBoss ? 3.2 : 2.2);
              }
            }
            _emitEnemyEvent({
              k: "sk",
              idx: _mobIdx,
              sk: Sa,
              x: _r2(D),
              y: _r2(r.root.position.y),
              z: _r2(F),
              tx: _r2(Oe),
              ty: _r2(Qe),
              tz: _r2(Ke),
              yaw: _r2(xn),
              en: r.enraged ? 1 : 0,
              ib: r.isBoss ? 1 : 0,
              ar: r.archetype,
              bv: r.bossVariant || "",
              lv: fe.current,
              ph: _r2(oe),
              c: _mobCol,
              rad: Sa === "slam" ? (r.isBoss ? 6.2 : _rIsTank ? 5.2 : 4.2) : 0,
              dmg: r.isBoss && r.enraged && fe.current >= 4 ? 2 : 1,
              ...(Sa === "blink" ? { sx: _r2(_preCastX), sz: _r2(_preCastZ) } : {})
            });
          }
          r.root.position.set(D, Vt(D, F), F);
          return;
        }
        let $t = r.isBoss && r.enraged ? 16007006 : r.baseVisorColor;
        // Hover animation, orbiting stone ring/shards & melee windup core telegraph
        let _meleeProg = r.pendingMelee ? 1 - Math.max(0, r.meleeWindupTimer) / Math.max(0.05, r.meleeWindupDuration || 0.3) : 0;
        if (r.pendingMelee && _aiActive) {
          let mFlash = Math.sin(oe * 44) > 0;
          r.visorMat.color.setHex(mFlash ? 0xfffbeb : 0xfef08a);
          r.visorMat.emissive.setHex(mFlash ? 0xffffff : $t);
          r.visorMat.emissiveIntensity = 2.5 + _meleeProg * 1.9;
          r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(1.12 + _meleeProg * 0.62);
          r.telegraphMesh.visible = true;
          r.telegraphMesh.scale.setScalar(0.85 + _meleeProg * 0.65);
          r.telegraphMat.opacity = 0.45 + _meleeProg * 0.45;
        } else {
          r.visorMat.color.setHex($t);
          r.visorMat.emissive.setHex($t);
          r.visorMat.emissiveIntensity = 1.65 + Math.sin(oe * 3.8 + r.patrolAngle) * 0.28;
          r.ringGlowMat && (r.ringGlowMat.opacity = 0.48 + Math.sin(oe * 3.2 + r.patrolAngle) * 0.12);
          if (r.coreEyeGroup) {
            let sCur = St.damp(r.coreEyeGroup.scale.x, 1.0, 10, v);
            r.coreEyeGroup.scale.setScalar(sCur);
          }
          r.telegraphMesh.visible = false;
        }
        if (r.archetype === "ember_imp" || r.archetype === "frost_hunter") {
          // Agile leaping/bounding stride for Imp Bara & Pemburu Kutub
          r.body.position.y = B ? 0 : Math.abs(Math.sin(oe * 7.4 + r.patrolAngle)) * 0.42;
          r.body.rotation.z = B ? 0 : Math.sin(oe * 4.4 + r.patrolAngle) * 0.09;
        } else if (r.archetype === "tempest_hawk" || r.archetype === "aether_weaver") {
          // Swooping aerial glide for Chapter 5 sky skirmishers & weavers
          r.body.position.y = B ? 0 : 0.42 + Math.sin(oe * 4.6 + r.patrolAngle) * 0.26;
          r.body.rotation.z = B ? 0 : Math.sin(oe * 3.1 + r.patrolAngle) * 0.12;
        } else {
          r.body.position.y = B ? 0 : 0.14 + Math.sin(oe * 2.8 + r.patrolAngle) * 0.18;
          r.body.rotation.z = B ? 0 : Math.sin(oe * 1.65 + r.patrolAngle) * 0.055;
        }
        let _ringSpd = (r.isBoss ? r.enraged ? 4 : 2.6 : r.archetype === "storm_wisp" ? 3.5 : 2.1) * (r.pendingMelee ? 2.6 : 1) * Q;
        r.pauldronRing.rotation.y += v * _ringSpd;
        r.orbitRingMesh && (r.orbitRingMesh.rotation.z -= v * _ringSpd * 0.85);
        if (r.orbitShards && r.orbitShards.length > 0) {
          for (let sIdx = 0; sIdx < r.orbitShards.length; sIdx++) {
            let shard = r.orbitShards[sIdx];
            shard.position.y = shard.userData.baseY + Math.sin(oe * 3.3 + shard.userData.phase) * 0.11;
          }
        }
        if (r.wingLeftPivot && r.wingRightPivot) {
          let Na = Math.sin(oe * (r.enraged ? 7.5 : 5.2) + r.patrolAngle) * 0.28;
          r.wingLeftPivot.rotation.z = Na, r.wingRightPivot.rotation.z = -Na;
        }
        r.tailPivot && (r.tailPivot.rotation.y = Math.sin(oe * 4.4 + r.patrolAngle) * 0.34), r.jawPivot && (r.jawPivot.rotation.x = 0.1 + Math.sin(oe * 4.2 + r.patrolAngle) * 0.08);
        let wa = false;
        if (_aiActive && Rt < (dt.targetKind === "core" ? 85 : Fe.sentinelChaseRange)) {
          let Na = (Oe - D) / Math.max(0.01, Rt), Sa = (Ke - F) / Math.max(0.01, Rt), si = r.isBoss || _rIsRanged || Aa.has(r), An = r.isBoss || !ji && Sh <= 0 && (si || _rIsRanged);
          if (r.skillCooldown <= 0 && Rt < 19.5 && An) {
            if (r.skillCounter += 1, r.isBoss || (activeCasters += 1, ji = activeCasters >= maxCasters, Sh = fe.current >= 7 ? 0.72 : 1.05), r.archetype === "boss") {
              let ta = r.skillCounter % 6;
              r.bossVariant === "kala_raksasa" ? ta === 1 || Rt < 5.6 ? (r.pendingSkill = "slam", r.castingDuration = 0.58, r.castingTimer = 0.58, r.skillCooldown = 2.05 * J) : ta === 2 || ta === 5 ? (r.pendingSkill = "ember_jet", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.0 * J) : ta === 3 ? (r.pendingSkill = "earth_fissure", r.castingDuration = 0.56, r.castingTimer = 0.56, r.skillCooldown = 2.05 * J) : ta === 4 ? (r.pendingSkill = "root_quake", r.castingDuration = 0.56, r.castingTimer = 0.56, r.skillCooldown = 2.05 * J) : (r.pendingSkill = "inferno_ring", r.castingDuration = 0.58, r.castingTimer = 0.58, r.skillCooldown = 2.1 * J)
                : r.bossVariant === "crater_colossus" ? ta === 1 || Rt < 5.6 ? (r.pendingSkill = "slam", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.15 * J) : ta === 2 ? (r.pendingSkill = "earth_fissure", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.15 * J) : ta === 3 ? (r.pendingSkill = "charge", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.1 * J) : ta === 4 ? (r.pendingSkill = "inferno_ring", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.2 * J) : (r.pendingSkill = "meteor", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.15 * J)
                : r.bossVariant === "cinder_wyrm" ? ta === 1 || ta === 4 ? (r.pendingSkill = "ember_jet", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.0 * J) : ta === 2 ? (r.pendingSkill = "flame_spiral", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.0 * J) : ta === 3 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.0 * J) : (r.pendingSkill = "inferno_ring", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.1 * J)
                : r.bossVariant === "obsidian_warlord" ? ta === 1 || Rt < 5.4 ? (r.pendingSkill = "slam", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.1 * J) : ta === 2 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.0 * J) : ta === 3 ? (r.pendingSkill = "earth_fissure", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.1 * J) : ta === 4 ? (r.pendingSkill = "inferno_ring", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.15 * J) : (r.pendingSkill = "charge", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.1 * J)
                : r.bossVariant === "tide_warden" ? ta === 1 ? (r.pendingSkill = "tidal_wave", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.1 * J) : ta === 2 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.0 * J) : ta === 3 || Rt < 5.4 ? (r.pendingSkill = "slam", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.1 * J) : ta === 4 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.0 * J) : (r.pendingSkill = "shock_nova", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.05 * J)
                : r.bossVariant === "reef_leviathan" ? ta === 1 ? (r.pendingSkill = "tidal_wave", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.05 * J) : ta === 2 ? (r.pendingSkill = "blink", r.castingDuration = 0.4, r.castingTimer = 0.4, r.skillCooldown = 2.0 * J) : ta === 3 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.1 * J) : ta === 4 ? (r.pendingSkill = "homing_spark", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.0 * J) : (r.pendingSkill = "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.05 * J)
                : r.bossVariant === "sky_dragon" ? ta === 1 ? (r.pendingSkill = "garuda_gale", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : ta === 2 ? (r.pendingSkill = "sky_beam", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 1.95 * J) : ta === 3 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : ta === 4 ? (r.pendingSkill = "shock_nova", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : (r.pendingSkill = "meteor", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.0 * J)
                : r.bossVariant === "baruna" ? ta === 1 ? (r.pendingSkill = "tidal_wave", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.05 * J) : ta === 2 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.05 * J) : ta === 3 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : ta === 4 ? (r.pendingSkill = Rt < 6.0 ? "slam" : "dash_slash", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.0 * J) : ta === 5 ? (r.pendingSkill = "shock_nova", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.0 * J) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 1.95 * J) : r.bossVariant === "glacier_deity" ? ta === 1 ? (r.pendingSkill = "glacier_spire", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.0 * J) : ta === 2 ? (r.pendingSkill = "blizzard_nova", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.0 * J) : ta === 3 ? (r.pendingSkill = "glacial_breath", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : ta === 4 ? (r.pendingSkill = Rt < 6.4 ? "slam" : "charge", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : ta === 5 ? (r.pendingSkill = "meteor", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.0 * J) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 1.95 * J) : r.bossVariant === "garuda_sakti" ? ta === 1 ? (r.pendingSkill = "garuda_gale", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 1.95 * J) : ta === 2 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 1.9 * J) : ta === 3 ? (r.pendingSkill = "garuda_dive", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : ta === 4 ? (r.pendingSkill = "sky_beam", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : ta === 5 ? (r.pendingSkill = "shock_nova", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 1.9 * J) : (r.pendingSkill = "meteor", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 1.95 * J) : r.bossVariant === "demon_guardian" ? ta === 1 || Rt < 5.6 ? (r.pendingSkill = "slam", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.15 * J) : ta === 2 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.45, r.castingTimer = 0.45, r.skillCooldown = 2.05 * J) : ta === 3 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.2 * J) : ta === 4 ? (r.pendingSkill = "flame_spiral", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.1 * J) : ta === 5 ? (r.pendingSkill = "inferno_ring", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.25 * J) : (r.pendingSkill = "charge", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.15 * J) : r.bossVariant === "twin_golem" || r.bossVariant === "forest_giant" ? ta === 1 || Rt < 5.8 ? (r.pendingSkill = "slam", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.25 * J) : ta === 2 ? (r.pendingSkill = "root_quake", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.2 * J) : ta === 3 ? (r.pendingSkill = "charge", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.25 * J) : ta === 4 ? (r.pendingSkill = "earth_fissure", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.15 * J) : ta === 5 ? (r.pendingSkill = "meteor", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.25 * J) : (r.pendingSkill = "shock_nova", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.15 * J) : r.bossVariant === "serpent_demon" ? ta === 1 ? (r.pendingSkill = "blink", r.castingDuration = 0.38, r.castingTimer = 0.38, r.skillCooldown = 2 * J) : ta === 2 ? (r.pendingSkill = "venom_barrage", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.05 * J) : ta === 3 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2 * J) : ta === 4 ? (r.pendingSkill = "homing_spark", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.1 * J) : ta === 5 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.15 * J) : (r.pendingSkill = "shock_nova", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.05 * J) : r.bossVariant === "demon_dragon" ? ta === 1 ? (r.pendingSkill = "inferno_ring", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : ta === 2 ? (r.pendingSkill = "flame_spiral", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 1.9 * J) : ta === 3 ? (r.pendingSkill = Rt < 6.4 ? "slam" : "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : ta === 4 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2 * J) : ta === 5 ? (r.pendingSkill = "meteor", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2 * J) : (r.pendingSkill = "shock_nova", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 1.95 * J) : r.bossVariant === "ice_yeti" ? ta === 1 || Rt < 5.6 ? (r.pendingSkill = "slam", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.15 * J) : ta === 2 || ta === 5 ? (r.pendingSkill = "blizzard_nova", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.1 * J) : ta === 3 ? (r.pendingSkill = "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.1 * J) : (r.pendingSkill = "earth_fissure", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.15 * J) : r.bossVariant === "frost_queen" ? ta === 1 || ta === 4 ? (r.pendingSkill = "blizzard_nova", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 1.95 * J) : ta === 2 ? (r.pendingSkill = "blink", r.castingDuration = 0.38, r.castingTimer = 0.38, r.skillCooldown = 1.95 * J) : ta === 3 ? (r.pendingSkill = "homing_spark", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2 * J) : (r.pendingSkill = "fan", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2 * J) : r.bossVariant === "ice_wyrm" ? ta === 1 || ta === 4 ? (r.pendingSkill = "glacial_breath", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : ta === 2 ? (r.pendingSkill = "blizzard_nova", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2 * J) : ta === 3 ? (r.pendingSkill = Rt < 6.2 ? "slam" : "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : (r.pendingSkill = "meteor", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.05 * J) : r.bossVariant === "aether_valkyrie" ? ta === 1 || ta === 4 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 1.85 * J) : ta === 2 ? (r.pendingSkill = "blink", r.castingDuration = 0.38, r.castingTimer = 0.38, r.skillCooldown = 1.9 * J) : ta === 3 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 1.9 * J) : (r.pendingSkill = "shock_nova", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 1.95 * J) : r.bossVariant === "sky_architect" ? ta === 1 || ta === 4 ? (r.pendingSkill = "sky_beam", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.85 * J) : ta === 2 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 1.95 * J) : ta === 3 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 1.85 * J) : ta === 5 ? (r.pendingSkill = "homing_spark", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 1.95 * J) : (r.pendingSkill = "shock_nova", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 1.9 * J) : ta === 1 ? (r.pendingSkill = "meteor", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.3 * J) : ta === 2 ? (r.pendingSkill = "flame_spiral", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.15 * J) : ta === 3 ? (r.pendingSkill = Rt < 6 ? "slam" : "charge", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.3 * J) : ta === 4 ? (r.pendingSkill = "abyss_vortex", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.25 * J) : ta === 5 ? (r.pendingSkill = "inferno_ring", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.3 * J) : (r.pendingSkill = r.enraged ? "shock_nova" : "homing_spark", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.15 * J);
            } else if (r.archetype === "pyromancer") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "fan", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.7) : ta === 2 ? (r.pendingSkill = "meteor", r.castingDuration = 0.58, r.castingTimer = 0.58, r.skillCooldown = 3.1) : (r.pendingSkill = "flame_spiral", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.9);
            } else if (r.archetype === "golem_kawah" || r.archetype === "juggernaut" || r.archetype === "coral_golem" || r.archetype === "trench_crab") {
              let ta = r.skillCounter % 3;
              Rt < 5.1 ? (r.pendingSkill = "slam", r.castingDuration = 0.62, r.castingTimer = 0.62, r.skillCooldown = 2.85) : ta === 1 ? (r.pendingSkill = "earth_fissure", r.castingDuration = 0.58, r.castingTimer = 0.58, r.skillCooldown = 2.95) : (r.pendingSkill = "charge", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.85);
            } else if (r.archetype === "magma_beetle") {
              let ta = r.skillCounter % 3;
              Rt < 4.8 ? (r.pendingSkill = "slam", r.castingDuration = 0.58, r.castingTimer = 0.58, r.skillCooldown = 2.85) : ta === 1 ? (r.pendingSkill = "charge", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.7) : (r.pendingSkill = "meteor", r.castingDuration = 0.56, r.castingTimer = 0.56, r.skillCooldown = 3.0);
            } else if (r.archetype === "mist_stalker") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.5) : ta === 2 ? (r.pendingSkill = "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.7) : (r.pendingSkill = "venom_barrage", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.85);
            } else if (r.archetype === "spore_shaman") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "venom_barrage", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75) : ta === 2 ? (r.pendingSkill = "blink", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.65) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.8);
            } else if (r.archetype === "ember_imp" || r.archetype === "cinder_hound") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.4) : ta === 2 ? (r.pendingSkill = "charge", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.55) : (r.pendingSkill = "fan", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.65);
            } else if (r.archetype === "ash_wraith") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "flame_spiral", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.7) : ta === 2 ? (r.pendingSkill = "blink", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.6) : (r.pendingSkill = "meteor", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.9);
            } else if (r.archetype === "fighter_fish") {
              let ta = r.skillCounter % 3;
              ta === 1 || Rt < 6.5 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.55) : ta === 2 ? (r.pendingSkill = "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.65) : (r.pendingSkill = "orb", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.65);
            } else if (r.archetype === "reef_lancer" || r.archetype === "solar_lancer") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.65) : ta === 2 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.55) : (r.pendingSkill = "charge", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75);
            } else if (r.archetype === "abyss_jelly" || r.archetype === "ghost_wraith" || r.archetype === "storm_wisp") {
              let ta = r.skillCounter % 3;
              Rt < 5.0 ? (r.pendingSkill = "shock_nova", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.7) : ta === 1 ? (r.pendingSkill = "blink", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.6) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.8);
            } else if (r.archetype === "ruin_stalker") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.55) : ta === 2 ? (r.pendingSkill = "charge", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75) : (r.pendingSkill = "orb", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.7);
            } else if (r.archetype === "frost_hunter") {
              let ta = r.skillCounter % 3;
              ta === 1 || Rt < 6.2 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.45) : ta === 2 ? (r.pendingSkill = "charge", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.6) : (r.pendingSkill = "orb", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.6);
            } else if (r.archetype === "glacial_archer") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.6) : ta === 2 ? (r.pendingSkill = "fan", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75);
            } else if (r.archetype === "frost_crawler") {
              let ta = r.skillCounter % 3;
              Rt < 4.6 ? (r.pendingSkill = "slam", r.castingDuration = 0.56, r.castingTimer = 0.56, r.skillCooldown = 2.85) : ta === 1 ? (r.pendingSkill = "earth_fissure", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 2.9) : (r.pendingSkill = "fan", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75);
            } else if (r.archetype === "glacier_brute") {
              let ta = r.skillCounter % 3;
              Rt < 5.2 ? (r.pendingSkill = "slam", r.castingDuration = 0.58, r.castingTimer = 0.58, r.skillCooldown = 2.9) : ta === 1 ? (r.pendingSkill = "blizzard_nova", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 3.0) : (r.pendingSkill = "charge", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.85);
            } else if (r.archetype === "blizzard_wisp") {
              let ta = r.skillCounter % 3;
              Rt < 5.4 ? (r.pendingSkill = "blizzard_nova", r.castingDuration = 0.5, r.castingTimer = 0.5, r.skillCooldown = 2.85) : ta === 1 ? (r.pendingSkill = "blink", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.65) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.8);
            } else if (r.archetype === "tempest_hawk") {
              let ta = r.skillCounter % 3;
              ta === 1 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.44, r.castingTimer = 0.44, r.skillCooldown = 2.5) : ta === 2 ? (r.pendingSkill = "charge", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.65) : (r.pendingSkill = "fan", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.7);
            } else if (r.archetype === "sky_seraph") {
              let ta = r.skillCounter % 3;
              Rt < 5.2 ? (r.pendingSkill = "shock_nova", r.castingDuration = 0.46, r.castingTimer = 0.46, r.skillCooldown = 2.7) : ta === 1 ? (r.pendingSkill = "aether_spear", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.65) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.8);
            } else if (r.archetype === "aether_weaver") {
              let ta = r.skillCounter % 3;
              Rt < 5.2 ? (r.pendingSkill = "shock_nova", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.75) : ta === 1 ? (r.pendingSkill = "blink", r.castingDuration = 0.42, r.castingTimer = 0.42, r.skillCooldown = 2.65) : (r.pendingSkill = "homing_spark", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 2.8);
            } else if (r.archetype === "cloud_warden") {
              let ta = r.skillCounter % 3;
              Rt < 5.0 ? (r.pendingSkill = "slam", r.castingDuration = 0.6, r.castingTimer = 0.6, r.skillCooldown = 2.95) : ta === 1 ? (r.pendingSkill = "sky_beam", r.castingDuration = 0.54, r.castingTimer = 0.54, r.skillCooldown = 3.0) : (r.pendingSkill = "charge", r.castingDuration = 0.52, r.castingTimer = 0.52, r.skillCooldown = 2.85);
            } else {
              let ta = r.skillCounter % 3;
              Rt < 4.4 ? (r.pendingSkill = "slam", r.castingDuration = 0.62, r.castingTimer = 0.62, r.skillCooldown = 3.4) : ta === 1 ? (r.pendingSkill = "dash_slash", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 3.1) : (r.pendingSkill = "orb", r.castingDuration = 0.48, r.castingTimer = 0.48, r.skillCooldown = 3.1);
            }
            r.pendingMelee = false, r.meleeWindupTimer = 0, r.root.rotation.y = Math.atan2(Na, Sa), r.root.position.set(D, Vt(D, F), F);
            let _playerDistToMob = Math.hypot(le - D, ce - F);
            if (r.isBoss && _playerDistToMob < 30) {
              _pushTacticalCue(r.pendingSkill);
            } else if (_rIsTank && _playerDistToMob < 10.5 && (r.pendingSkill === "slam" || r.pendingSkill === "earth_fissure" || r.pendingSkill === "charge" || r.pendingSkill === "blizzard_nova" || r.pendingSkill === "sky_beam")) {
              _pushTacticalCue(r.pendingSkill);
            }
            _emitEnemyEvent({
              k: "tg",
              idx: _mobIdx,
              sk: r.pendingSkill,
              dur: _r2(r.castingDuration),
              rad: r.pendingSkill === "slam" ? (r.isBoss ? 6.2 : _rIsTank ? 5.2 : 4.2) : (r.isBoss ? 5.8 : 4.4),
              c: r.baseVisorColor,
              x: _r2(D),
              z: _r2(F),
              tx: _r2(Oe),
              tz: _r2(Ke),
              bv: r.bossVariant || ""
            });
            return;
          }
          let co = _rMeta.speedMult || 1.04, xn = -Sa * r.strafeDir, cc = Na * r.strafeDir;
          wa = true;
          let Mu = Yn.get(r) ?? Math.atan2(D - Oe, F - Ke) + r.strafeDir * 0.4, _o = r.isBoss || Aa.has(r);
          if (_rIsRanged) {
            let Bt = Fe.sentinelSpeed * co * Q;
            if (Rt < 6.8) D += (-Na * 0.78 + xn * 0.62) * Bt * v, F += (-Sa * 0.78 + cc * 0.62) * Bt * v;
            else if (Rt < 9.8) D += xn * 0.85 * Bt * v, F += cc * 0.85 * Bt * v;
            else {
              let Xt = Oe + Math.sin(Mu) * 9.8, mt = Ke + Math.cos(Mu) * 9.8, xa = Xt - D, va = mt - F, ri = Math.max(0.01, Math.hypot(xa, va));
              D += xa / ri * Bt * v, F += va / ri * Bt * v;
            }
          } else if (_o) {
            let ta = r.isBoss ? 3.45 : _rIsTank ? 2.85 : 2.55;
            if (Rt > ta) {
              let isWeaver = r.archetype === "fighter_fish" || r.archetype === "tempest_hawk" || r.archetype === "solar_lancer" || r.archetype === "mist_stalker" || r.archetype === "ember_imp" || r.archetype === "cinder_hound";
              let pa = isWeaver ? 0.5 * Math.sin(oe * 3.8 + r.patrolAngle) : (Rt > 4.6 ? 0.34 : 0.18), Bt = (r.isBoss ? Fe.sentinelSpeed + 0.75 : Fe.sentinelSpeed * co) * Q;
              D += (Na + xn * pa) * Bt * v, F += (Sa + cc * pa) * Bt * v;
            } else {
              let pa = r.isBoss ? 1.85 : 1.2;
              D += xn * pa * v, F += cc * pa * v, Rt < ta - 0.35 && (D -= Na * 2.6 * v, F -= Sa * 2.6 * v);
            }
          } else {
            let ta = _rIsTank ? 6.4 : 5.8, pa = Oe + Math.sin(Mu) * ta, Bt = Ke + Math.cos(Mu) * ta, Xt = pa - D, mt = Bt - F, xa = Math.hypot(Xt, mt), va = Fe.sentinelSpeed * co * 0.92 * Q;
            Rt < ta - 0.7 ? (D += (-Na * 0.75 + xn * 0.65) * va * v, F += (-Sa * 0.75 + cc * 0.65) * va * v) : xa > 0.45 ? (D += Xt / xa * va * v, F += mt / xa * va * v) : (D += xn * 1.4 * v, F += cc * 1.4 * v);
          }
          r.root.rotation.y = Math.atan2(Na, Sa);
          let uo = r.isBoss ? 3.95 : (_rMeta.meleeReach || 2.95);
          if (r.pendingMelee) {
            r.meleeWindupTimer -= v;
            if (r.meleeWindupTimer <= 0) {
              r.pendingMelee = false;
              r.telegraphMesh.visible = false;
              r.coreEyeGroup && r.coreEyeGroup.scale.setScalar(1.0);
              ka(D, F, r.isBoss ? 3.1 : 2.2, r.baseVisorColor, 0.28);
              _emitEnemyEvent({
                k: "sk",
                idx: _mobIdx,
                sk: "melee",
                x: _r2(D),
                y: _r2(r.root.position.y),
                z: _r2(F),
                tx: _r2(Oe),
                ty: _r2(Qe),
                tz: _r2(Ke),
                yaw: _r2(Math.atan2(Na, Sa)),
                en: r.enraged ? 1 : 0,
                ib: r.isBoss ? 1 : 0,
                ar: r.archetype,
                bv: r.bossVariant || "",
                lv: fe.current,
                ph: _r2(oe),
                c: r.baseVisorColor,
                rad: _r2(uo + 0.55),
                dmg: 1
              });
              if (dt.targetKind === "core") {
                if (Rt < uo + 1.45) {
                  let cDmg = r.isBoss ? 22 : 12;
                  let cDmgRes = missionCtrl.applyCoreDamage(cDmg);
                  wt(Oe, Qe + 1.4, Ke, "#f43f5e");
                  il(`-${cDmg} INTI`, Oe, Qe + 2.8, Ke, "#fb7185", false);
                  if (cDmgRes.failed) {
                    Be.playHammerSlam();
                    ka(Oe, Ke, 7.2, 0xf43f5e, 0.55);
                    at.current.onMissionStateUpdate?.(missionCtrl.getSyncPayload(), true);
                    at.current.onMissionFailed?.("Inti Relik hancur!");
                  } else if (cDmgRes.dirtyPeriodic && performance.now() - _missionLastNetSyncAt >= 280) {
                    _missionLastNetSyncAt = performance.now();
                    at.current.onMissionStateUpdate?.(missionCtrl.getSyncPayload(), false);
                  }
                }
              } else if (dt.targetKind === "player") {
                if (_e) {
                  let _hMeleeD = Math.hypot(le - D, ce - F);
                  if (_hMeleeD < uo + 0.55 && _t < Vt(D, F) + 1.85) {
                    lc((le - D) / Math.max(0.01, _hMeleeD), (ce - F) / Math.max(0.01, _hMeleeD), 1);
                  }
                }
              } else if (Rt < uo + 0.55) {
                To(dt.targetKind, 1, Na, Sa, dt.targetIndex);
              }
            }
          } else if (_o && Rt < uo && r.attackCooldown <= 0) {
            r.attackCooldown = 1.2 * J;
            r.pendingMelee = true;
            r.meleeWindupDuration = r.isBoss ? 0.34 : 0.28;
            r.meleeWindupTimer = r.meleeWindupDuration;
            _emitEnemyEvent({
              k: "tg",
              idx: _mobIdx,
              sk: "melee",
              dur: _r2(r.meleeWindupDuration),
              rad: _r2(uo),
              c: r.baseVisorColor,
              x: _r2(D),
              z: _r2(F),
              tx: _r2(Oe),
              tz: _r2(Ke),
              bv: r.bossVariant || ""
            });
          }
        } else {
          r.pendingMelee = false;
          r.meleeWindupTimer = 0;
          r.patrolAngle += v * 0.55 * Q;
          let Na = r.homeX + Math.cos(r.patrolAngle) * 5, Sa = r.homeZ + Math.sin(r.patrolAngle) * 5, si = Na - D, An = Sa - F, co = Math.hypot(si, An);
          if (co > 0.1) {
            wa = true;
            let xn = Math.min(co, 3.2 * Q * v);
            D += si / co * xn, F += An / co * xn, r.root.rotation.y = Math.atan2(si, An);
          }
        }
        let _edSq = (D - le) * (D - le) + (F - ce) * (F - ce);
        if (r.isBoss || _edSq <= _activeProf.aiLodSq || (_simTick & 1) === 0) {
          let _av = _edSq > _activeProf.aiLodSq ? v * 2 : v;
          if (r.legLeftPivot && r.legRightPivot) {
            let Na = wa ? Math.sin(oe * 6.5 * Q + r.patrolAngle) * 0.46 : 0;
            r.legLeftPivot.rotation.x = St.damp(r.legLeftPivot.rotation.x, Na, 10, _av), r.legRightPivot.rotation.x = St.damp(r.legRightPivot.rotation.x, -Na, 10, _av);
          }
          if (r.armLeftPivot && r.armRightPivot) {
            let Na = r.attackCooldown > 0.65 ? -1.1 : wa ? Math.sin(oe * 6.5 * Q + r.patrolAngle) * 0.35 : -0.14;
            r.armLeftPivot.rotation.x = St.damp(r.armLeftPivot.rotation.x, -Na, 10, _av), r.armRightPivot.rotation.x = St.damp(r.armRightPivot.rotation.x, Na, 10, _av);
          }
        }
        let Kn = hS(D, F, r.isBoss ? 1.05 : 0.72, _cachedColliders, Ft);
        D = Kn.x, F = Kn.z, r.root.position.set(D, Vt(D, F) + (r.flightY || 0), F), r._sepDirty = false;
      });
      for (let r = 0; r < 2; r++) for (let G = 0; G < he.length; G++) {
        let J = he[G];
        if (!J.defeated && (J.flightY || 0) <= 2.2) {
          for (let Q = G + 1; Q < he.length; Q++) {
            let B = he[Q];
            if (B.defeated || (B.flightY || 0) > 2.2) continue;
            let ge = B.root.position.x - J.root.position.x, D = B.root.position.z - J.root.position.z, dSq = ge * ge + D * D, it = J.isBoss || B.isBoss ? 4.3 : getEnemyArchetypeStats(J.archetype).role === "tank" || getEnemyArchetypeStats(B.archetype).role === "tank" ? 3.55 : 3.05;
            if (dSq < it * it) {
              let F = Math.sqrt(dSq), dt = F > 0.01 ? ge / F : Math.cos(G * 1.7 + Q), Oe = F > 0.01 ? D / F : Math.sin(G * 1.7 + Q), Qe = (it - F) * 0.55, Ke = J.isBoss ? 0.25 : 0.5, Rt = B.isBoss ? 0.25 : 0.5;
              J.root.position.x = St.clamp(J.root.position.x - dt * Qe * Ke * 2, -tt + 1.5, tt - 1.5), J.root.position.z = St.clamp(J.root.position.z - Oe * Qe * Ke * 2, -tt + 1.5, tt - 1.5), J._sepDirty = true, B.root.position.x = St.clamp(B.root.position.x + dt * Qe * Rt * 2, -tt + 1.5, tt - 1.5), B.root.position.z = St.clamp(B.root.position.z + Oe * Qe * Rt * 2, -tt + 1.5, tt - 1.5), B._sepDirty = true;
            }
          }
          if (_e) {
            let Q = J.root.position.x - le, B = J.root.position.z - ce, dSq = Q * Q + B * B, D = J.isBoss ? 2.55 : getEnemyArchetypeStats(J.archetype).role === "tank" ? 2.05 : 1.85;
            if (dSq < D * D && _t < J.root.position.y + 1.5) {
              let ge = Math.sqrt(dSq), F = ge > 0.01 ? Q / ge : Math.cos(G * 2.1), it = ge > 0.01 ? B / ge : Math.sin(G * 2.1);
              J.root.position.x = St.clamp(le + F * D, -tt + 1.5, tt - 1.5), J.root.position.z = St.clamp(ce + it * D, -tt + 1.5, tt - 1.5), J._sepDirty = true;
            }
          }
        }
      }
      for (let G = 0; G < he.length; G++) {
        let J = he[G];
        !J.defeated && J._sepDirty && (J.root.position.y = Vt(J.root.position.x, J.root.position.z) + (J.flightY || 0), J._sepDirty = false);
      }
      let Qn = _QnPool;
      if (Qn.clear(), _aiActive) {
        let r = _minionSlots;
        r.length = 0;
        for (let mi0 = 0; mi0 < Tt.length; mi0++) {
          let G = Tt[mi0];
          if (!G.active || G.kind !== "snake" && G.kind !== "sprout_golem") continue;
          r.push({ m: G, dist: _nearestAliveDistSq(G.root.position.x, G.root.position.z) });
        }
        r.sort((G, J) => G.dist - J.dist);
        for (let G = 0; G < Math.min(2, r.length); G++) Qn.add(r[G].m);
      }
      Tt.forEach((r) => {
        if (!r.active) return;
        if (r.life = Math.max(0, r.life - v), r.attackCooldown = Math.max(0, r.attackCooldown - v), r.hitFlashTimer = Math.max(0, r.hitFlashTimer - v), r.chillTimer = Math.max(0, r.chillTimer - v), r.hpBarGroup.visible && r.hpBarGroup.lookAt(He.position), r.life <= 0 || r.hp <= 0) {
          r.active = false, r.root.visible = false, r.hpBarGroup.visible = false, wt(r.root.position.x, r.root.position.y + 0.7, r.root.position.z, "#64748b");
          return;
        }
        let G = r.root.position.x, J = r.root.position.z, Q = ll(G, J), B = Q.targetX - G, ge = Q.targetZ - J, D = Q.targetDist, F = B / Math.max(0.01, D), it = ge / Math.max(0.01, D), dt = -it * r.strafeDir, Oe = F * r.strafeDir, Qe = r.chillTimer > 0 ? 0.45 : 1;
        if (_aiActive) if (r.root.rotation.y = Math.atan2(B, ge), r.kind === "snake" || r.kind === "sprout_golem") {
          let $t = r.kind === "snake" ? 5.6 : 4.1, wa = Qn.has(r), Kn = wa ? r.kind === "snake" ? 1.95 : 2.2 : 4.3;
          D > Kn + 0.3 ? (G += (F + dt * 0.28) * $t * Qe * v, J += (it + Oe * 0.28) * $t * Qe * v) : D < Kn - 0.35 ? (G += (-F * 0.7 + dt * 0.65) * $t * Qe * v, J += (-it * 0.7 + Oe * 0.65) * $t * Qe * v) : (G += dt * 1.45 * Qe * v, J += Oe * 1.45 * Qe * v);
          let Na = r.kind === "snake" ? 2.35 : 2.6;
          if (wa && D <= Na && r.attackCooldown <= 0) {
            r.attackCooldown = r.kind === "snake" ? 1.45 : 1.75;
            if (Q.targetKind === "player") {
              if (_e) {
                let _mLocD = Math.hypot(le - G, ce - J);
                if (_mLocD <= Na + 0.25 && _t < Vt(G, J) + 1.8) {
                  lc((le - G) / Math.max(0.01, _mLocD), (ce - J) / Math.max(0.01, _mLocD), r.damage);
                  ss(r.kind === "snake" ? "poison" : "root", r.kind === "snake" ? 2.8 : 1.1);
                }
              }
            } else {
              To(Q.targetKind, r.damage, F, it, Q.targetIndex);
            }
          }
        } else {
          let $t = r.kind === "drakeling" ? 5.4 : 4.9, wa = 6.4, Kn = r.kind === "drakeling" ? 9.2 : 8.4;
          if (D < wa ? (G += (-F * 0.72 + dt * 0.55) * $t * Qe * v, J += (-it * 0.72 + Oe * 0.55) * $t * Qe * v) : D > Kn ? (G += (F + dt * 0.3) * $t * Qe * v, J += (it + Oe * 0.3) * $t * Qe * v) : (G += dt * 1.6 * Qe * v, J += Oe * 1.6 * Qe * v), D <= 2.3 && r.attackCooldown <= 0) {
            r.attackCooldown = 1.6;
            if (Q.targetKind === "player") {
              if (_e) {
                let _mLocD2 = Math.hypot(le - G, ce - J);
                if (_mLocD2 <= 2.55 && _t < Vt(G, J) + 2) {
                  lc((le - G) / Math.max(0.01, _mLocD2), (ce - J) / Math.max(0.01, _mLocD2), r.damage);
                  ss("burn", 2.4);
                }
              }
            } else {
              To(Q.targetKind, r.damage, F, it, Q.targetIndex);
            }
          } else if (D < 16 && r.attackCooldown <= 0) {
            r.attackCooldown = r.kind === "drakeling" ? 2.25 : 2.55;
            let Na = Q.targetY + 1 - (Vt(G, J) + 0.9), Sa = Math.max(0.01, Math.hypot(B, Na, ge)), si = r.kind === "drakeling" ? 15 : 13.5;
            Cn(G, Vt(G, J) + 0.9, J, B / Sa * si, Na / Sa * si, ge / Sa * si, r.kind === "drakeling" ? 15680580 : 16347926, r.damage, 1.8, true, 1.05);
          }
        }
        let Ke = Math.hypot(G, J);
        Ke > tt - 1.4 && (G *= (tt - 1.4) / Ke, J *= (tt - 1.4) / Ke);
        let Rt = r.kind === "imp" || r.kind === "drakeling" ? 0.48 + Math.sin(oe * 6.5 + r.phase) * 0.16 : r.kind === "sprout_golem" ? Math.abs(Math.sin(oe * 5 + r.phase)) * 0.12 : 0;
        if (r.root.position.set(G, Vt(G, J) + Rt, J), r.kind === "snake") r.snakeGroup.rotation.y = Math.sin(oe * 9 + r.phase) * 0.28, r.bodyGroup.position.x = Math.sin(oe * 6.5 + r.phase) * 0.08;
        else if (r.kind === "imp" || r.kind === "drakeling") {
          r.bodyGroup.position.x = 0;
          let $t = Math.sin(oe * 14 + r.phase) * 0.55;
          r.leftWingPivot.rotation.z = $t, r.rightWingPivot.rotation.z = -$t;
        } else r.bodyGroup.position.x = 0;
      });
      for (let r = 0; r < Tt.length; r++) {
        let G = Tt[r];
        if (G.active) {
          for (let J = r + 1; J < Tt.length; J++) {
            let Q = Tt[J];
            if (!Q.active) continue;
            let B = Q.root.position.x - G.root.position.x, ge = Q.root.position.z - G.root.position.z, dSq = B * B + ge * ge;
            if (dSq < 3.8025) {
              let D = Math.sqrt(dSq), F = D > 0.01 ? B / D : Math.cos(r * 1.9 + J), it = D > 0.01 ? ge / D : Math.sin(r * 1.9 + J), dt = (1.95 - D) * 0.5;
              G.root.position.x -= F * dt, G.root.position.z -= it * dt, Q.root.position.x += F * dt, Q.root.position.z += it * dt;
            }
          }
          for (let J = 0; J < he.length; J++) {
            let Q = he[J];
            if (Q.defeated) continue;
            let B = G.root.position.x - Q.root.position.x, ge = G.root.position.z - Q.root.position.z, F = Q.isBoss ? 2.8 : 2.25, dSq = B * B + ge * ge;
            if (dSq < F * F) {
              let D = Math.sqrt(dSq), it = D > 0.01 ? B / D : Math.cos(r + J), dt = D > 0.01 ? ge / D : Math.sin(r + J);
              G.root.position.x = St.clamp(Q.root.position.x + it * F, -tt + 1.4, tt - 1.4), G.root.position.z = St.clamp(Q.root.position.z + dt * F, -tt + 1.4, tt - 1.4);
            }
          }
        }
      }
    };
    let _loopErrLogAt = 0;
    function z1() {
      if (B1) {
        Rd = 0;
        return;
      }
      if (_tabHidden) {
        Rd = 0;
        return;
      }
      let je = performance.now(), gt = $.current, oe = ie.current && gt === "playing";
      if (!Ze) {
        if (gt === "menu" || oe) {
          let minStep = 1e3 / (_activeProf.menuFps || 24);
          if (je - _lastMenuRender < minStep - 1.2) {
            Rd = requestAnimationFrame(z1);
            return;
          }
          _lastMenuRender = je;
          _lastRenderTime = je;
        } else {
          let targetFps = It ? (_activeProf.playFpsMobile || 36) : (_activeProf.playFpsDesktop || 60);
          if (targetFps < 60) {
            let minPlayStep = 1e3 / targetFps;
            if (je - _lastRenderTime < minPlayStep - 1.2) {
              Rd = requestAnimationFrame(z1);
              return;
            }
          }
          _lastRenderTime = je;
        }
      }
      try {
      _frameIdx++;
      let v = Math.min(aw.getDelta(), 0.05), we = aw.getElapsedTime(), _e = gt === "playing" && !oe, pt = cn[fe.current] || cn[1], Fe = pt.biomeId, vt = W.current, ft = pe.current, De = _e && Tn > 0, bt = _e && ii > 0, et = Ue.current;
      _hitstopCd = Math.max(0, _hitstopCd - v);
      if (!oe) if (Jl > 0) Jl = Math.max(0, Jl - v);
      else for (h0 = Math.min(0.1, h0 + v); h0 >= U1; ) U3(U1), h0 -= U1;
      if (rt.current === "online" && _e && fi.isPlaceholderMode()) {
        fi.stepPlaceholderSync(v, (px, pz) => Vt(px, pz, Fe));
      }
      let Me = Wt.current;
      if (rt.current === "online" && Me) {
        syncCoopWorldSnapshot({
          snapshot: Me,
          isHost: isCoopHostRef.current,
          destroyedObstacles: Ft,
          worldController: ne,
          relicPedestals: $e,
          enemies: he,
          arenaSeals,
          dragonEgg,
          getGroundY: (gx, gz) => Vt(gx, gz, Fe),
          onSyncLevel10State: (litCount, eggSp, eggCol) => {
            sealsLit = litCount;
            dragonEggSpawned = eggSp;
            dragonEggCollected = eggCol;
          },
          onRebuildEnemy: (idx0, nextAr, nextMaxHp) => {
            let old = he[idx0];
            if (!old || old.isBoss) return old;
            let px = old.root.position.x, pz = old.root.position.z, pa = old.patrolAngle || 0;
            let hx = old.homeX ?? px, hz = old.homeZ ?? pz, zid = old.zoneId || "", isEl = Boolean(old._isMissionElite);
            r8(old.root), Ve.remove(old.root);
            let rebuilt = NL(px, pz, pa, Ze, false, nextMaxHp || old.maxHp || 20, nextAr, "standard", undefined, Fe);
            rebuilt.homeX = hx;
            rebuilt.homeZ = hz;
            rebuilt.zoneId = zid;
            if (isEl) rebuilt._isMissionElite = true;
            Ve.add(rebuilt.root);
            he[idx0] = rebuilt;
            return rebuilt;
          },
          levelConfig: pt,
          dt: v,
          angleDeltaFn: hh
        });
        if (_isCoopGuest() && Me?.missionObj) {
          missionCtrl.applyRemoteState(Me.missionObj, he);
        }
        syncCoopRemotePlayersToScene({
          scene: I,
          camera: He,
          remoteMeshMap: At,
          seenIdPool: _dnPool,
          snapshot: Me,
          localPlayerId: Qt.current,
          isSoftwareGl: Ze,
          createRemoteMesh: OL,
          disposeTree: r8,
          angleDeltaFn: hh,
          dt: v
        });
        syncCoopRemoteSummonsToScene({
          scene: I,
          pool: _remoteSummonPool,
          snapshot: Me,
          localPlayerId: Qt.current,
          isSoftwareGl: Ze,
          factories: _remoteSummonFactories,
          angleDeltaFn: hh,
          elapsed: we,
          dt: v
        });
        syncCoopReviveCirclesToScene({
          scene: I,
          pool: _reviveCirclePool,
          snapshot: Me,
          localPlayerId: Qt.current,
          localX: le,
          localY: _t,
          localZ: ce,
          getGroundY: Vt,
          elapsed: we,
          dt: v
        });
      } else {
        if (At.size > 0) {
          syncCoopRemotePlayersToScene({
            scene: I,
            camera: He,
            remoteMeshMap: At,
            seenIdPool: _dnPool,
            snapshot: null,
            localPlayerId: Qt.current,
            isSoftwareGl: Ze,
            createRemoteMesh: OL,
            disposeTree: r8,
            angleDeltaFn: hh,
            dt: v
          });
        }
        clearCoopRemoteSummonPool(_remoteSummonPool);
        clearCoopReviveCirclePool(_reviveCirclePool);
      }
      if (rt.current === "online" && gt === "playing" && !oe && je - ew >= 66) {
        ew = je;
        _moveSyncPayload.x = Math.round(le * 100) / 100;
        _moveSyncPayload.y = Math.round(_t * 100) / 100;
        _moveSyncPayload.z = Math.round(ce * 100) / 100;
        _moveSyncPayload.yaw = Math.round(Jt * 100) / 100;
        _moveSyncPayload.vx = Math.round(kS * 100) / 100;
        _moveSyncPayload.vz = Math.round(HS * 100) / 100;
        _moveSyncPayload.shieldActive = oo > 0 && shieldHp > 0;
        _moveSyncPayload.shieldHp = Math.round(shieldHp);
        _moveSyncPayload.shieldMaxHp = Math.round(shieldMaxHp);
        _moveSyncPayload.shieldSec = Math.round(oo * 100) / 100;
        _moveSyncPayload.fortifyActive = fortifyTimer > 0;
        _moveSyncPayload.flying = De || bt;
        _moveSyncPayload.flightKind = De ? "dragon" : bt ? "witch" : "none";
        _moveSyncPayload.dragonPitch = Math.round((dragonAimPitch || 0) * 100) / 100;
        _moveSyncPayload.dragonBreathing = Boolean(De && sl > 0);
        _moveSyncPayload.attacking = rl > 0;
        let _sCount = 0;
        if (Fa > 0 && xe.root.visible && _sCount < _localSummonPool.length) {
          let rec = _localSummonPool[_sCount++];
          rec.k = "g"; rec.x = Math.round(xe.root.position.x * 100) / 100; rec.y = Math.round(xe.root.position.y * 100) / 100; rec.z = Math.round(xe.root.position.z * 100) / 100; rec.yaw = Math.round(xe.root.rotation.y * 100) / 100; rec.s = jn ? 1.3 : 1;
        }
        if (mn > 0 && Le.root.visible && _sCount < _localSummonPool.length) {
          let rec = _localSummonPool[_sCount++];
          rec.k = "t"; rec.x = Math.round(Le.root.position.x * 100) / 100; rec.y = Math.round(Le.root.position.y * 100) / 100; rec.z = Math.round(Le.root.position.z * 100) / 100; rec.yaw = Math.round(Le.root.rotation.y * 100) / 100; rec.s = jo ? 1.42 : 1;
        }
        if (al > 0 && Qo.visible && _sCount < _localSummonPool.length) {
          let rec = _localSummonPool[_sCount++];
          rec.k = "f"; rec.x = Math.round(Qo.position.x * 100) / 100; rec.y = Math.round(Qo.position.y * 100) / 100; rec.z = Math.round(Qo.position.z * 100) / 100; rec.yaw = Math.round(Qo.rotation.y * 100) / 100; rec.s = Math.round((Qo.scale.x || 1) * 100) / 100;
        }
        if (Pt > 0 && j.visible && _sCount < _localSummonPool.length) {
          let rec = _localSummonPool[_sCount++];
          rec.k = "v"; rec.x = Math.round(j.position.x * 100) / 100; rec.y = Math.round(j.position.y * 100) / 100; rec.z = Math.round(j.position.z * 100) / 100; rec.yaw = Math.round(j.rotation.y * 100) / 100; rec.s = Math.round((j.scale.x || 1) * 100) / 100;
        }
        for (let uIdx = 0; uIdx < na.length && _sCount < _localSummonPool.length; uIdx++) {
          let u0 = na[uIdx];
          if (!u0.active || !u0.root.visible) continue;
          let rec = _localSummonPool[_sCount++];
          rec.k = "u"; rec.x = Math.round(u0.root.position.x * 100) / 100; rec.y = Math.round(u0.root.position.y * 100) / 100; rec.z = Math.round(u0.root.position.z * 100) / 100; rec.yaw = Math.round(u0.root.rotation.y * 100) / 100; rec.s = 1;
        }
        let _batSent = 0;
        for (let bIdx = 0; bIdx < Lt.length && _batSent < 4 && _sCount < _localSummonPool.length; bIdx++) {
          let b0 = Lt[bIdx];
          if (!b0.active || !b0.root.visible) continue;
          let rec = _localSummonPool[_sCount++];
          rec.k = "b"; rec.x = Math.round(b0.root.position.x * 100) / 100; rec.y = Math.round(b0.root.position.y * 100) / 100; rec.z = Math.round(b0.root.position.z * 100) / 100; rec.yaw = Math.round(b0.root.rotation.y * 100) / 100; rec.s = 1;
          _batSent += 1;
        }
        _localSummonsOut.length = _sCount;
        for (let si = 0; si < _sCount; si++) _localSummonsOut[si] = _localSummonPool[si];
        _moveSyncPayload.summons = _localSummonsOut;
        at.current.onPlayerMoveSync?.(_moveSyncPayload);
        if (isCoopHostRef.current && coopMatchModeRef.current === "coop3" && !fi.isPlaceholderMode()) {
          _compactEnemyOut.length = he.length;
          for (let idx = 0; idx < he.length; idx++) {
            let e0 = he[idx];
            let rec = _compactEnemyPool[idx];
            if (!rec) {
              rec = { idx, ar: "", x: 0, y: 0, z: 0, yaw: 0, flightY: 0, hp: 0, maxHp: 0, pr: 0, defeated: false, enraged: false, stunned: false };
              _compactEnemyPool[idx] = rec;
            }
            rec.idx = idx;
            rec.ar = e0.archetype || "";
            rec.x = Math.round(e0.root.position.x * 100) / 100;
            rec.y = Math.round(e0.root.position.y * 100) / 100;
            rec.z = Math.round(e0.root.position.z * 100) / 100;
            rec.yaw = Math.round(e0.root.rotation.y * 100) / 100;
            rec.flightY = Math.round((e0.flightY || 0) * 100) / 100;
            rec.hp = Math.round(e0.hp);
            rec.maxHp = Math.round(e0.maxHp);
            rec.pr = (e0.poiseMax || 0) > 0 ? Math.round(((e0.poise || 0) / e0.poiseMax) * 100) / 100 : 0;
            rec.defeated = Boolean(e0.defeated);
            rec.enraged = Boolean(e0.enraged);
            rec.stunned = e0.stunTimer > 0;
            _compactEnemyOut[idx] = rec;
          }
          at.current.onCoopSyncHostWorld?.(_compactEnemyOut);
        }
      }
      if (ne.skyDome.mesh.position.set(le, _t, ce), _activeProf.skyFx > 0 && (ne.skyDome.material.uniforms.uTime.value = we), Nt.shadowMap.enabled) {
        let _st = _activeProf.shadowStride || 1;
        if (_st <= 1 || _frameIdx % _st === 0) {
          let _tx = _activeProf.shadowFrustum * 2 / Math.max(256, _activeProf.shadowSize), _sx = Math.round(le / _tx) * _tx, _sz = Math.round(ce / _tx) * _tx;
          Ae.position.set(_sx + 16, _t + 24, _sz + 14), Ae.target.position.set(_sx, _t, _sz), _st > 1 && (Nt.shadowMap.needsUpdate = true);
        }
      } else Ae.position.set(le + 16, _t + 24, ce + 14), Ae.target.position.set(le, _t, ce);
      let _isMenuView = gt === "menu";
      _camUpdateCfg.x = le;
      _camUpdateCfg.y = _isMenuView ? _t + 0.15 : _t;
      _camUpdateCfg.z = ce;
      _camUpdateCfg.biomeId = Fe;
      _camUpdateCfg.camYaw = _isMenuView ? Jt + Math.PI + Math.sin(we * 0.28) * 0.34 : Ls;
      _camUpdateCfg.camPitch = _isMenuView ? 0.22 : yu;
      _camUpdateCfg.camDist = _isMenuView ? 5.5 : rc;
      _camUpdateCfg.isDragonFlight = De;
      _camUpdateCfg.isTornadoFlight = bt;
      _camUpdateCfg.shake = _isMenuView ? 0 : xi;
      _camUpdateCfg.colliders = _isMenuView ? null : _cachedColliders;
      xi = updatePlayerCamera(He, ou, XL, wn, _camUpdateCfg, v);
      _refreshFireflies(Fe);
      let Ra = wd.count;
      if (Ra > 0 && (_activeProf.fireflyStride <= 1 || _frameIdx % _activeProf.fireflyStride === 0)) {
        let _fm = is ? 1.8 : 0.4, _fc = is ? 1.6 : 0.35, _fa = is ? 2.8 : 1.1;
        for (let dn = 0; dn < Ra; dn++) {
          let Ct = P3[dn], ct = Ct.x + Math.sin(we * _fm + Ct.offset) * _fa, on = Ct.z + Math.cos(we * _fc + Ct.offset) * _fa, Qa = Ct.baseY + Math.sin(we * 1.4 + Ct.offset) * 0.35, yi = 0.6 + 0.4 * Math.sin(we * 2.5 + Ct.offset);
          iu.makeScale(yi, yi, yi), iu.setPosition(ct, Qa, on), wd.setMatrixAt(dn, iu);
        }
        wd.instanceMatrix.needsUpdate = true;
      }
      if (nl.visible) {
        let dn = false, _sl = Math.min(s0, nl.count);
        for (let Ct = 0; Ct < _sl; Ct++) {
          let ct = Th[Ct];
          if (ct.life > 0) {
            dn = true, ct.life = Math.max(0, ct.life - v), ct.pos.addScaledVector(ct.vel, v), ct.vel.y -= 9.5 * v;
            let on = ct.life / ct.maxLife * 1.3;
            iu.makeScale(on, on, on), iu.setPosition(ct.pos), nl.setMatrixAt(Ct, iu);
          } else iu.makeScale(0, 0, 0), nl.setMatrixAt(Ct, iu);
        }
        nl.instanceMatrix.needsUpdate = true, dn || (nl.visible = false);
      }
      let Rn = je;
      if (gt !== "menu" && !oe && Rn - $S > _activeProf.hudMs) {
        $S = Rn;
        let dn = 0, Ct = 0, ct = "Gerbang Suci (Pusat)", on = "#f59e0b", Qa = 1 / 0;
        if (et) Qa = Math.hypot(le, ce);
        else if (fe.current === 10 && dragonEggSpawned && !dragonEggCollected) {
          dn = 0, Ct = 0, Qa = Math.hypot(le, ce), ct = "Telur Naga (Tengah Arena)", on = "#fbbf24";
        } else {
          let mNear = missionCtrl.getNearestObjective(le, ce);
          let Aa = false;
          if (mNear) {
            Aa = true;
            dn = mNear.x, Ct = mNear.z, Qa = Math.hypot(dn - le, Ct - ce), ct = mNear.label, on = mNear.colorHex;
          }
          let _hudSealTarget = pt.sealTarget || 0;
          let _hudIsValve = pt.sealKind === "crater_valve";
          let _hudIsBeacon = pt.sealKind === "tide_beacon";
          let _hudIsCrystal = pt.sealKind === "glacier_crystal";
          let _hudIsTower = pt.sealKind === "wind_tower";
          if (!Aa && _hudSealTarget > 0 && sealsLit < _hudSealTarget) {
            for (let sIdx = 0; sIdx < arenaSeals.length && sIdx < _hudSealTarget; sIdx++) {
              let sl0 = arenaSeals[sIdx];
              if (!sl0 || sl0.lit) continue;
              Aa = true;
              let sd = Math.hypot(sl0.x - le, sl0.z - ce);
              if (sd < Qa) {
                Qa = sd, dn = sl0.x, Ct = sl0.z, ct = _hudIsValve ? `Katup Kawah ${sIdx + 1} (${sealsLit}/${_hudSealTarget})` : _hudIsBeacon ? `Mercusuar Arus ${sIdx + 1} (${sealsLit}/${_hudSealTarget})` : _hudIsCrystal ? `Kristal Gletser ${sIdx + 1} (${sealsLit}/${_hudSealTarget})` : _hudIsTower ? `Menara Angin ${sIdx + 1} (${sealsLit}/${_hudSealTarget})` : `Penyegel Sisi ${sIdx + 1} (${sealsLit}/${_hudSealTarget})`, on = _hudIsValve ? "#fb923c" : _hudIsBeacon ? "#22d3ee" : _hudIsCrystal ? "#fb7185" : _hudIsTower ? "#fbbf24" : "#38bdf8";
              }
            }
          }
          if (!Aa && !pt.missionPlan?.optionalRelics && ($e.forEach((Yn, ji) => {
            if (ji >= pt.relicTarget || Yn.collected) return;
            Aa = true;
            let Qn = Math.hypot(Yn.root.position.x - le, Yn.root.position.z - ce);
            if (Qn < Qa) {
              Qa = Qn, dn = Yn.root.position.x, Ct = Yn.root.position.z;
              let r = lt[ji] ?? Ul[ji];
              ct = r.name, on = r.colorHex;
            }
          }), !Aa)) {
            let Yn = null, ji = 1 / 0;
            if (he.forEach((Qn) => {
              if (!Qn.isBoss || Qn.defeated) return;
              let r = Math.hypot(Qn.root.position.x - le, Qn.root.position.z - ce);
              r < ji && (ji = r, Yn = Qn);
            }), pt.hasBoss && !ee.current && Yn) {
              let Qn = Yn;
              dn = Qn.root.position.x, Ct = Qn.root.position.z, Qa = ji, ct = pt.bossName ?? "Penjaga Elit (Boss)", on = "#f43f5e";
            } else he.forEach((Qn) => {
              if (Qn.defeated) return;
              let r = Math.hypot(Qn.root.position.x - le, Qn.root.position.z - ce);
              r < Qa && (Qa = r, dn = Qn.root.position.x, Ct = Qn.root.position.z, ct = "Kalahkan Penjaga", on = "#ef4444");
            }), Number.isFinite(Qa) || (Qa = Math.hypot(le, ce));
          } else if (!Aa && pt.missionPlan?.optionalRelics) {
            let Yn = null, ji = 1 / 0;
            he.forEach((Qn) => {
              if (!Qn.isBoss || Qn.defeated) return;
              let r = Math.hypot(Qn.root.position.x - le, Qn.root.position.z - ce);
              r < ji && (ji = r, Yn = Qn);
            });
            if (pt.hasBoss && !ee.current && Yn) {
              dn = Yn.root.position.x, Ct = Yn.root.position.z, Qa = ji, ct = pt.bossName ?? "Boss Arena", on = "#f43f5e";
            } else {
              Qa = Math.hypot(le, ce);
            }
          }
        }
        He.getWorldDirection(dh);
        let yi = Math.atan2(dh.x, dh.z), lo = Math.atan2(dn - le, Ct - ce), ar = hh(yi, lo), Ps = St.radToDeg(ar), bu = Ql.length > 0 ? [] : _emptyPopups;
        for (let Aa of Ql) {
          if (wn.set(Aa.x, Aa.y, Aa.z).project(He), wn.z > 1 || wn.z < -1) continue;
          let Yn = (wn.x * 0.5 + 0.5) * 100, ji = (-wn.y * 0.5 + 0.5) * 100;
          if (Yn < -5 || Yn > 105 || ji < -5 || ji > 105) continue;
          let Qn = Math.max(0, Math.min(1, 1 - Aa.life / Math.max(0.01, Aa.maxLife))), r = Aa.colorHex === "#10b981" || Aa.colorHex === "#34d399" || Aa.text.startsWith("+");
          bu.push({ id: Aa.id, xPercent: Yn, yPercent: ji, text: Aa.text, colorHex: Aa.colorHex, isCrit: Aa.isCrit, isHeal: r, progress: Qn });
        }
        let ll = [];
        et && ll.push({ id: "portal", kind: "portal", x: 0, z: 0, colorHex: "#f59e0b" }), !_isDuelOnline() && ne.getCheckpoints().forEach((cp0) => {
          ll.push({ id: `cp_${cp0.id}`, kind: "checkpoint", x: cp0.x, z: cp0.z, colorHex: cp0.activated ? "#34d399" : "#38bdf8" });
        }), ll.push({ id: "rune_switch", kind: "altar", x: runeSwitch.x, z: runeSwitch.z, colorHex: runeSwitch.activated ? "#34d399" : "#38bdf8" }), (pt.sealTarget || 0) > 0 && arenaSeals.slice(0, pt.sealTarget).forEach((sl0, sIdx) => {
          ll.push({ id: `seal_${sIdx}`, kind: "seal", x: sl0.x, z: sl0.z, colorHex: sl0.lit ? "#34d399" : pt.sealKind === "crater_valve" ? "#fb923c" : (pt.sealKind === "tide_beacon" || pt.sealKind === "wind_tower") ? "#fbbf24" : pt.sealKind === "glacier_crystal" ? "#f43f5e" : "#38bdf8" });
        }), missionCtrl.appendMinimapMarkers(ll), fe.current === 10 && dragonEggSpawned && !dragonEggCollected && ll.push({ id: "dragon_egg", kind: "egg", x: 0, z: 0, colorHex: "#fbbf24" }), $e.forEach((Aa, Yn) => {
          if (Yn >= pt.relicTarget || Aa.collected) return;
          let ji = lt[Yn] ?? Ul[Yn];
          ll.push({ id: `relic_${Yn}`, kind: "relic", x: Aa.root.position.x, z: Aa.root.position.z, colorHex: ji.colorHex });
        }), he.forEach((Aa, Yn) => {
          Aa.defeated || ll.push({ id: `enemy_${Yn}`, kind: Aa.isBoss ? "boss" : "enemy", x: Aa.root.position.x, z: Aa.root.position.z, colorHex: Aa.isBoss ? "#f43f5e" : "#fb923c" });
        }), ld[Fe].forEach((Aa) => {
          (Aa.kind === "campfire" || Aa.kind === "aether_altar") && ll.push({ id: Aa.id, kind: Aa.kind === "campfire" ? "campfire" : "altar", x: Aa.x, z: Aa.z, colorHex: Aa.kind === "campfire" ? "#fb923c" : "#c084fc" });
        }), rt.current === "online" && Me && Me.players.forEach((Aa) => {
          Aa.id !== Qt.current && ll.push({ id: `ally_${Aa.id}`, kind: "ally", x: Aa.x, z: Aa.z, colorHex: Aa.downed ? "#f43f5e" : "#38bdf8", label: Aa.name });
        });
        let _objPrompt = null;
        const _swD = Math.hypot(le - runeSwitch.x, ce - runeSwitch.z);
        const _swReach = 4.5 + (vt?.interactRangeBonus || 0);
        const _pSealTgt = pt.sealTarget || 0;
        const _pIsValve = pt.sealKind === "crater_valve";
        const _pIsBeacon = pt.sealKind === "tide_beacon";
        const _pIsCrystal = pt.sealKind === "glacier_crystal";
        const _pIsTower = pt.sealKind === "wind_tower";
        const _mPrompt = missionCtrl.getInteractPrompt(le, ce, _swReach);
        if (fe.current === 10 && dragonEggSpawned && !dragonEggCollected && Math.hypot(le, ce) <= _swReach + 0.8) {
          _objPrompt = { kind: "egg", label: "Ambil Telur Naga", keyHint: "X", clickable: true };
        } else if (_pSealTgt > 0 && arenaSeals.slice(0, _pSealTgt).some((s0) => !s0.lit && Math.hypot(le - s0.x, ce - s0.z) <= _swReach + 0.8)) {
          _objPrompt = { kind: "seal", label: _pIsValve ? `Aktifkan Katup Kawah (${sealsLit}/${_pSealTgt})` : _pIsBeacon ? `Aktifkan Mercusuar Arus (${sealsLit}/${_pSealTgt})` : _pIsCrystal ? `Aktifkan Kristal Gletser (${sealsLit}/${_pSealTgt})` : _pIsTower ? `Aktifkan Menara Angin (${sealsLit}/${_pSealTgt})` : `Nyalakan Penyegel Naga (${sealsLit}/${_pSealTgt})`, keyHint: "X", clickable: true };
        } else if (_mPrompt) {
          _objPrompt = _mPrompt;
        } else if (!runeSwitch.activated && _swD <= _swReach) {
          _objPrompt = { kind: "switch", label: "Aktifkan Sakelar Segel Kuno", keyHint: "X", clickable: true };
        } else if (et && Math.hypot(le, ce) <= 6.5) {
          _objPrompt = { kind: "portal", label: "Masuki Gerbang Suci (Selesaikan Level)", keyHint: "Dekati", clickable: false };
        } else {
          for (let rIdx = 0; rIdx < pt.relicTarget && rIdx < $e.length; rIdx++) {
            const ped = $e[rIdx];
            if (!ped.collected && Math.hypot(le - ped.root.position.x, ce - ped.root.position.z) <= 5.8) {
              const rInfo = lt[rIdx] ?? Ul[rIdx];
              _objPrompt = { kind: "relic", label: `Serap ${rInfo.name}`, keyHint: "Dekati", clickable: false };
              break;
            }
          }
        }
        let _activeUndead = 0;
        for (let uIdx = 0; uIdx < na.length; uIdx++) {
          if (na[uIdx].active) _activeUndead++;
        }
        at.current.onTickHud({ elapsedSeconds: C1, mana: Math.floor(un), maxMana: As, dashCooldownRatio: ol / Math.max(0.5, vt.dashCooldown), weaponSkillCooldownRatio: fu / Math.max(0.5, NS), skillCooldownRatio: hu / Math.max(0.5, BS), shieldCooldownRatio: pu / 16, aegisSecondsLeft: oo, aegisMaxSeconds: shieldMaxDuration, shieldHp: Math.round(shieldHp), shieldMaxHp: Math.round(shieldMaxHp), shieldRatio: shieldMaxHp > 0 ? Math.max(0, Math.min(1, shieldHp / shieldMaxHp)) : 0, petCooldownRatio: ec / Math.max(0.8, ft.cooldown), attackCooldownRatio: ac / Math.max(0.1, T1), attackChainStep: Lh, comboCount: oc, comboTimerRatio: sc / (R1 + ft.comboWindowBonusSec), ultiCharge: ro, ultiCooldownSec: Math.ceil(ultiCooldown), ultiCooldownRatio: ultiCooldown / Math.max(1, ultiCooldownMax), sealsLit, sealTarget: pt.sealTarget || 0, dragonEggSpawned, dragonEggCollected, missionObj: missionCtrl.getSyncPayload(), checkpointTotal: _isDuelOnline() ? 0 : ne.getCheckpoints().length, speedBoostActive: ts > 0, aegisShieldActive: oo > 0 && shieldHp > 0, dragonFlightActive: Tn > 0, witchFlightActive: ii > 0, vaelUltiMode: Pe.current, undeadCount: _activeUndead, poisoned: as > 0, rooted: so > 0, burned: Bo > 0, cursed: ns > 0, chilled: Qs > 0, onIce: mu, nearCampfire: Td, inBlizzard: is, inSkyAltar: tc, runeSwitchActivated: runeSwitch.activated, objectivePrompt: _objPrompt, minimap: { playerX: le, playerZ: ce, playerYaw: yi, radius: tt, portalAwakened: et, markers: ll }, floatingPopups: bu, nearestTarget: { label: ct, distanceMeters: Math.round(Number.isFinite(Qa) ? Qa : 0), bearingDeg: Ps, colorHex: on } });
      }
      Nt.render(I, He);
      } catch (loopErr) {
        if (je - _loopErrLogAt > 2500) {
          _loopErrLogAt = je;
          console.error("[GameLoop] Recovered from frame error:", loopErr);
        }
      }
      if (!B1 && !_tabHidden) {
        Ze ? B3(z1) : Rd = requestAnimationFrame(z1);
      }
    }
    return z1(), () => {
      B1 = true;
      cancelAnimationFrame(Rd);
      clearTimeout(Rd);
      _playerInputRig.dispose();
      document.removeEventListener("visibilitychange", _onVis);
      window.removeEventListener("pagehide", _suspendLoop);
      window.removeEventListener("pageshow", _resumeLoop);
      ne.disposeRunMap();
      missionCtrl.dispose();
      disposeCoopRemoteSummonPool(_remoteSummonPool, I, r8);
      disposeCoopReviveCirclePool(_reviveCirclePool, I, r8);
      r8(I, true);
      _groundTexCache.forEach((tx) => tx.dispose());
      _groundTexCache.clear();
      resetRelicSharedResources();
      resetArrowSharedResources();
      xt.dispose();
      Nt.dispose();
      Be.dispose();
      if (Nt.domElement.parentElement === ze) ze.removeChild(Nt.domElement);
    };
  }, []), (0, jL.jsx)("div", { ref: O, className: "fixed inset-0 w-full h-full z-0", "aria-label": "Dunia petualangan 3D interaktif" });
}
function SS() {
  let t = React.useRef(null), e = React.useRef(null), [a, n] = React.useState(() => ES()), [i, o] = React.useState(false), [s, l] = React.useState(() => d3()), c = React.useRef(s);
  c.current = s;
  let [armory, setArmory] = React.useState(() => loadArmoryState()), armoryRef = React.useRef(armory);
  armoryRef.current = armory;
  let [showEquipment, setShowEquipment] = React.useState(false), [showShop, setShowShop] = React.useState(false), [shopInitialTab, setShopInitialTab] = React.useState("character"), [shopFeedback, setShopFeedback] = React.useState(null), shopFeedbackTimerRef = React.useRef(null);
  let [showMissionsModal, setShowMissionsModal] = React.useState(false), [showBackupModal, setShowBackupModal] = React.useState(false);
  let [dailyMissions, setDailyMissions] = React.useState(() => loadDailyMissions()), dailyMissionsRef = React.useRef(dailyMissions);
  dailyMissionsRef.current = dailyMissions;
  let [playerRecords, setPlayerRecords] = React.useState(() => loadPlayerRecords()), playerRecordsRef = React.useRef(playerRecords);
  playerRecordsRef.current = playerRecords;
  let [quickGuideDismissed, setQuickGuideDismissed] = React.useState(() => loadQuickGuideDismissed());
  let [storyProgress, setStoryProgress] = React.useState(() => loadStoryProgress()), storyProgressRef = React.useRef(storyProgress);
  storyProgressRef.current = storyProgress;
  let storyBeatTimerRef = React.useRef(null), quickTipTimerRef = React.useRef(null), tacticalCueTimerRef = React.useRef(null), checkpointsReachedRef = React.useRef([]);
  let sealStatesRef = React.useRef([false, false, false, false]), coopMatchSettledRef = React.useRef(false);
  let [profileReady, setProfileReady] = React.useState(() => hasSavedPlayerProfile()), [selectedMode, setSelectedMode] = React.useState("solo"), [coopMatchMode, setCoopMatchMode] = React.useState("coop3");
  let [u, h] = React.useState(() => wU()), [camSens, setCamSens] = React.useState(() => loadCameraSensitivity()), [p, f] = React.useState(false), [m, M] = React.useState(false), [w, x] = React.useState(false), [d, g] = React.useState(() => vU()), [S, E] = React.useState("disconnected"), [coopStatusDetail, setCoopStatusDetail] = React.useState(""), [C, A] = React.useState(null), [b, _] = React.useState(null), [N, k] = React.useState(null), [V, te] = React.useState(null), [q, H] = React.useState(null), [se, O] = React.useState(() => ES() ? "joystick" : "desktopDock"), Z = React.useRef({ widgetId: null, startX: 0, startY: 0, origOffsetX: 0, origOffsetY: 0 }), [z, Y] = React.useState(() => {
    let y = EU(), re = d3(), initArm = loadArmoryState(), initMods = getEquipmentModifiers(initArm.equipped, initArm.passives);
    let initCharId = initArm.selectedCharacter || STARTER_CHARACTER_ID;
    let initPetId = initArm.selectedPet || STARTER_PET_ID;
    let initWeaponId = initArm.equippedWeapon || STARTER_WEAPON_ID;
    let initLevelId = Ky(y.selectedLevel || 1, y.completedLevels) && cn[y.selectedLevel] ? y.selectedLevel : 1;
    let xe = bo(initCharId, re.characters[initCharId]), Le = cn[initLevelId] || cn[1], initMaxHp = xe.maxHealth + initMods.maxHealthBonus;
    return { status: "menu", selectedCharacter: initCharId, selectedPet: initPetId, selectedLevel: initLevelId, charLevel: re.characters[initCharId].level, petLevel: initPetId === "none" ? 0 : (re.pets[initPetId]?.level || 1), aetherCrystals: re.aetherCrystals, relicShards: initArm.relicShards, earnedXpThisRun: 0, earnedCrystalsThisRun: 0, earnedShardsThisRun: 0, isNewRecordThisRun: false, health: initMaxHp, maxHealth: initMaxHp, mana: 100, maxMana: 100, relicsCollected: 0, totalRelics: Le.relicTarget, collectedIds: [], defeatedCount: 0, bossDefeatedCount: 0, bossDefeated: false, sealsLit: 0, sealTarget: 0, dragonEggSpawned: false, dragonEggCollected: false, missionObj: createDefaultMissionSnapshot(initLevelId, Le), missionFailReason: null, checkpointsReached: [], checkpointTotal: 3, questPhase: QUEST_PHASES.ENTER_ZONE, storyBeat: null, quickTip: null, tacticalCue: null, equippedWeapon: initWeaponId, attackCooldownRatio: 0, attackChainStep: 0, portalAwakened: false, elapsedSeconds: 0, bestTimesByLevel: y.bestTimesByLevel, completedLevels: y.completedLevels, dashCooldownRatio: 0, weaponSkillCooldownRatio: 0, skillCooldownRatio: 0, shieldCooldownRatio: 0, aegisSecondsLeft: 0, aegisMaxSeconds: 0, shieldHp: 0, shieldMaxHp: 0, shieldRatio: 0, petCooldownRatio: 0, comboCount: 0, comboTimerRatio: 0, ultiCharge: 0, ultiCooldownSec: 0, ultiCooldownRatio: 0, speedBoostActive: false, aegisShieldActive: false, dragonFlightActive: false, witchFlightActive: false, vaelUltiMode: bU(), undeadCount: 0, poisoned: false, rooted: false, burned: false, cursed: false, chilled: false, onIce: false, nearCampfire: false, inBlizzard: false, inSkyAltar: false, runeSwitchActivated: false, objectivePrompt: null, graphicsQuality: xU(), coopMode: "offline", coopMatchMode: "coop3", coopRoomCode: null, coopPlayers: [], duelResult: null, duelRound: 1, duelScores: {}, downed: false, bleedoutSec: 0, reviveProgress: 0, revivingCount: 0, nearbyDownedAlly: null, minimap: null, floatingPopups: [], nearestTarget: { label: Ul[0].name, distanceMeters: 34, bearingDeg: 0, colorHex: Ul[0].colorHex }, eventBanner: null, muted: false, webglLost: false, webglUnsupported: false };
  }), $ = React.useRef(z);
  $.current = z;
  let equipMods = React.useMemo(() => getEquipmentModifiers(armory.equipped, armory.passives), [armory.equipped, armory.passives]);
  let equipModsRef = React.useRef(equipMods);
  equipModsRef.current = equipMods;
  let ie = React.useMemo(() => {
    let base = bo(z.selectedCharacter, s.characters[z.selectedCharacter]);
    let inCoop3 = z.coopMode === "online" && z.coopMatchMode !== "duel1v1";
    let role = getHeroCoopRole(z.selectedCharacter);
    let moveMult = equipMods.moveSpeedMult * (inCoop3 ? role.moveSpeedMult : 1);
    let radiusMult = equipMods.skillRadiusMult * (inCoop3 ? role.skillRadiusMult : 1);
    return {
      ...base,
      maxHealth: base.maxHealth + equipMods.maxHealthBonus,
      shieldHpBonus: equipMods.shieldHpBonus || 0,
      shieldDurMult: inCoop3 ? role.shieldDurMult : 1,
      coopManaRegenBonus: inCoop3 ? role.manaRegenBonus : 0,
      coopRoleId: role.id,
      moveSpeed: Number((base.moveSpeed * moveMult).toFixed(2)),
      weaponDamageBonus: base.weaponDamageBonus + equipMods.weaponDamageBonus,
      attackCooldownMult: Math.max(0.62, Number((base.attackCooldownMult * (equipMods.attackCooldownMult || 1)).toFixed(3))),
      dashCooldown: Math.max(0.85, Number((base.dashCooldown * equipMods.dashCooldownMult).toFixed(2))),
      skillCooldown: Math.max(4.5, Number((base.skillCooldown * equipMods.skillCooldownMult).toFixed(2))),
      skillDamageMult: Number((base.skillDamageMult + equipMods.skillDamageBonus).toFixed(3)),
      orbMagnetRadius: Number((base.orbMagnetRadius + equipMods.orbMagnetBonus).toFixed(2)),
      skillRadiusMult: Number(radiusMult.toFixed(3)),
      interactRangeBonus: equipMods.interactRangeBonus
    };
  }, [z.selectedCharacter, z.coopMode, z.coopMatchMode, s.characters, equipMods]), de = React.useMemo(() => {
    let base = cd(z.selectedPet, z.selectedPet === "none" ? null : s.pets[z.selectedPet]);
    return {
      ...base,
      ultiChargeMult: Number((base.ultiChargeMult * equipMods.ultiChargeMult).toFixed(3))
    };
  }, [z.selectedPet, s.pets, equipMods]);
  React.useEffect(() => {
    SU(s);
  }, [s]), React.useEffect(() => {
    saveArmoryState(armory);
  }, [armory]), React.useEffect(() => {
    TU(u);
  }, [u]);
  let achievementBadges = React.useMemo(() => evaluateAchievementBadges(playerRecords, armory), [playerRecords, armory]);
  let unclaimedMissionsCount = React.useMemo(() => (dailyMissions?.missions || []).filter((it) => it.progress >= it.target && !it.claimed).length, [dailyMissions]);
  let Se = React.useCallback((y, durationMs = 2600) => {
    e.current && window.clearTimeout(e.current);
    storyBeatTimerRef.current && window.clearTimeout(storyBeatTimerRef.current);
    quickTipTimerRef.current && window.clearTimeout(quickTipTimerRef.current);
    Y((re) => ({ ...re, eventBanner: y, storyBeat: null, quickTip: null }));
    e.current = window.setTimeout(() => {
      Y((re) => ({ ...re, eventBanner: null }));
    }, durationMs);
  }, []);
  let showQuickTip = React.useCallback((tipText, durationMs = 2500) => {
    if (!tipText) return;
    e.current && window.clearTimeout(e.current);
    storyBeatTimerRef.current && window.clearTimeout(storyBeatTimerRef.current);
    quickTipTimerRef.current && window.clearTimeout(quickTipTimerRef.current);
    tacticalCueTimerRef.current && window.clearTimeout(tacticalCueTimerRef.current);
    Y((prev) => ({ ...prev, quickTip: tipText, eventBanner: null, storyBeat: null, tacticalCue: null }));
    quickTipTimerRef.current = window.setTimeout(() => {
      Y((prev) => (prev.quickTip === tipText ? { ...prev, quickTip: null } : prev));
    }, durationMs);
  }, []);
  let showBossTacticalCue = React.useCallback((cue, durationMs = 2100) => {
    if (!cue || !cue.text) return;
    tacticalCueTimerRef.current && window.clearTimeout(tacticalCueTimerRef.current);
    let stamped = { ...cue, ts: Date.now() };
    Y((prev) => ({ ...prev, tacticalCue: stamped }));
    tacticalCueTimerRef.current = window.setTimeout(() => {
      Y((prev) => (prev.tacticalCue && prev.tacticalCue.ts === stamped.ts ? { ...prev, tacticalCue: null } : prev));
    }, durationMs);
  }, []);
  let flashShopFeedback = React.useCallback((text, tone = "success") => {
    shopFeedbackTimerRef.current && window.clearTimeout(shopFeedbackTimerRef.current);
    setShopFeedback({ text, tone, ts: Date.now() });
    shopFeedbackTimerRef.current = window.setTimeout(() => {
      setShopFeedback(null);
    }, 3200);
  }, []);
  let openShopAt = React.useCallback((tab = "character") => {
    setShowEquipment(false);
    M(false);
    setShopInitialTab(tab);
    setShowShop(true);
  }, []);
  let commitArmory = React.useCallback((nextRaw) => {
    let safe = sanitizeArmoryState(nextRaw);
    armoryRef.current = safe;
    setArmory(safe);
    saveArmoryState(safe);
    return safe;
  }, []);
  let getCoopDiamondMult = React.useCallback((playersOverride = null) => {
    let cur = $.current;
    if (cur.coopMode !== "online" || cur.coopMatchMode !== "coop3" || fi.isPlaceholderMode()) return 1;
    let rw = getLevelShardRewards(cur.selectedLevel);
    let list = Array.isArray(playersOverride) ? playersOverride : cur.coopPlayers;
    let activeCount = Array.isArray(list) ? list.filter((p0) => p0 && p0.connected !== false).length : 2;
    if (activeCount >= 3) return rw.coopFullSquadBonusMult || 1.85;
    return activeCount >= 2 ? (rw.coopTeamBonusMult || 1.55) : 1;
  }, []);
  let awardRelicShards = React.useCallback((baseAmount, opts = null) => {
    let mult = equipModsRef.current?.shardBonusMult || 1;
    let coopMult = opts?.applyCoopBonus ? getCoopDiamondMult(opts?.playersOverride) : 1;
    let gained = Math.max(1, Math.round(baseAmount * mult * coopMult));
    let cur = armoryRef.current;
    let next = commitArmory({ ...cur, relicShards: cur.relicShards + gained });
    Y((prev) => ({ ...prev, relicShards: next.relicShards, earnedShardsThisRun: prev.earnedShardsThisRun + gained }));
    return gained;
  }, [commitArmory, getCoopDiamondMult]);
  let recordDailyEvent = React.useCallback((eventType, amount = 1) => {
    let res = advanceDailyMissions(dailyMissionsRef.current, eventType, amount);
    if (!res.changed) return;
    dailyMissionsRef.current = res.state;
    setDailyMissions(res.state);
    saveDailyMissions(res.state);
    if (res.newlyCompleted.length > 0) {
      Se(`Misi Harian selesai: ${res.newlyCompleted[0].title}! Klaim Diamond di menu Misi.`);
    }
  }, [Se]);
  let updatePlayerRecords = React.useCallback((mutator) => {
    let cur = playerRecordsRef.current;
    let next = typeof mutator === "function" ? mutator(cur) : cur;
    if (!next) return cur;
    playerRecordsRef.current = next;
    setPlayerRecords(next);
    savePlayerRecords(next);
    return next;
  }, []);
  let handleClaimDailyMission = React.useCallback((missionId) => {
    let res = claimDailyMissionReward(dailyMissionsRef.current, missionId);
    if (!res.ok) return;
    dailyMissionsRef.current = res.state;
    setDailyMissions(res.state);
    saveDailyMissions(res.state);
    let rwShards = Math.max(0, Number(res.rewardShards) || 0);
    let rwCrystals = Math.max(0, Number(res.rewardCrystals) || 0);
    let curArm = armoryRef.current;
    let nextArm = commitArmory({ ...curArm, relicShards: curArm.relicShards + rwShards });
    let curProg = c.current;
    let nextProg = { ...curProg, aetherCrystals: curProg.aetherCrystals + rwCrystals };
    c.current = nextProg;
    l(nextProg);
    Y((prev) => ({ ...prev, relicShards: nextArm.relicShards, aetherCrystals: nextProg.aetherCrystals }));
    t.current?.triggerUpgradeSound?.();
    Se(`Hadiah Misi diklaim: +${formatShards(rwShards)} Diamond & +${rwCrystals} Aether!`);
  }, [commitArmory, Se]);
  let triggerStoryBeat = React.useCallback((beatId, opts = {}) => {
    if (!beatId) return;
    let cur = $.current;
    let lvId = opts.levelId || cur.selectedLevel || 1;
    let beat = getStoryBeatText(beatId, { levelId: lvId, ...opts });
    let nextStory = recordStoryBeatSeen(storyProgressRef.current, beatId, { levelId: lvId, ...opts });
    storyProgressRef.current = nextStory;
    setStoryProgress(nextStory);
    if (opts.silent) return;
    e.current && window.clearTimeout(e.current);
    quickTipTimerRef.current && window.clearTimeout(quickTipTimerRef.current);
    if (storyBeatTimerRef.current) window.clearTimeout(storyBeatTimerRef.current);
    Y((prev) => ({ ...prev, storyBeat: beat, eventBanner: null, quickTip: null }));
    storyBeatTimerRef.current = window.setTimeout(() => {
      Y((prev) => (prev.storyBeat && prev.storyBeat.id === beat.id ? { ...prev, storyBeat: null } : prev));
    }, opts.durationMs || 2800);
  }, []);
  let handleDismissQuickGuide = React.useCallback(() => {
    setQuickGuideDismissed(true);
    saveQuickGuideDismissed(true);
  }, []);
  let handleExportSaveCode = React.useCallback(() => {
    return encodeSaveBackupCode({
      playerName: d,
      progress: { completedLevels: $.current.completedLevels, bestTimesByLevel: $.current.bestTimesByLevel },
      progression: c.current,
      armory: armoryRef.current,
      uiLayout: u,
      vaelUltiMode: $.current.vaelUltiMode,
      graphicsQuality: $.current.graphicsQuality,
      cameraSensitivity: camSens,
      dailyMissions: dailyMissionsRef.current,
      records: playerRecordsRef.current,
      storyProgress: storyProgressRef.current
    });
  }, [d, u, camSens]);
  let handleImportSaveCode = React.useCallback((rawCode) => {
    let decoded = decodeSaveBackupCode(rawCode);
    if (!decoded.ok) return { ok: false, error: decoded.error };
    let applied = applyImportedSaveBundle(decoded.bundle || decoded.data);
    c.current = applied.progression;
    l(applied.progression);
    armoryRef.current = applied.armory;
    setArmory(applied.armory);
    h(applied.uiLayout);
    g(applied.playerName);
    setProfileReady(Boolean(applied.playerName));
    setCamSens(applied.cameraSensitivity);
    dailyMissionsRef.current = applied.dailyMissions;
    setDailyMissions(applied.dailyMissions);
    playerRecordsRef.current = applied.records;
    setPlayerRecords(applied.records);
    if (applied.storyProgress) {
      storyProgressRef.current = applied.storyProgress;
      setStoryProgress(applied.storyProgress);
    }
    let mods = getEquipmentModifiers(applied.armory.equipped, applied.armory.passives);
    let chId = applied.armory.selectedCharacter || STARTER_CHARACTER_ID;
    let ptId = applied.armory.selectedPet || STARTER_PET_ID;
    let wpId = applied.armory.equippedWeapon || STARTER_WEAPON_ID;
    let chStats = bo(chId, applied.progression.characters[chId]);
    let maxHp = chStats.maxHealth + mods.maxHealthBonus;
    Y((prev) => ({
      ...prev,
      selectedCharacter: chId,
      selectedPet: ptId,
      equippedWeapon: wpId,
      charLevel: applied.progression.characters[chId].level,
      petLevel: applied.progression.pets[ptId].level,
      aetherCrystals: applied.progression.aetherCrystals,
      relicShards: applied.armory.relicShards,
      completedLevels: applied.progress.completedLevels,
      bestTimesByLevel: applied.progress.bestTimesByLevel,
      vaelUltiMode: applied.vaelUltiMode,
      graphicsQuality: applied.graphicsQuality,
      maxHealth: maxHp,
      health: maxHp
    }));
    t.current?.triggerLevelUpCelebration?.();
    Se("Backup berhasil dipulihkan! Semua progres & item telah dimuat.");
    return { ok: true };
  }, [Se]);
  let handleSafeResetSave = React.useCallback(() => {
    let fresh = resetAllSavedDataSafe();
    c.current = fresh.progression;
    l(fresh.progression);
    armoryRef.current = fresh.armory;
    setArmory(fresh.armory);
    h(fresh.uiLayout);
    g(fresh.playerName);
    setProfileReady(false);
    setCamSens(fresh.cameraSensitivity);
    dailyMissionsRef.current = fresh.dailyMissions;
    setDailyMissions(fresh.dailyMissions);
    playerRecordsRef.current = fresh.records;
    setPlayerRecords(fresh.records);
    if (fresh.storyProgress) {
      storyProgressRef.current = fresh.storyProgress;
      setStoryProgress(fresh.storyProgress);
    }
    setQuickGuideDismissed(false);
    let mods = getEquipmentModifiers(fresh.armory.equipped, fresh.armory.passives);
    let chStats = bo(STARTER_CHARACTER_ID, fresh.progression.characters[STARTER_CHARACTER_ID]);
    let maxHp = chStats.maxHealth + mods.maxHealthBonus;
    Y((prev) => ({
      ...prev,
      status: "menu",
      selectedCharacter: STARTER_CHARACTER_ID,
      selectedPet: STARTER_PET_ID,
      equippedWeapon: STARTER_WEAPON_ID,
      selectedLevel: 1,
      charLevel: 1,
      petLevel: 1,
      aetherCrystals: fresh.progression.aetherCrystals,
      relicShards: fresh.armory.relicShards,
      completedLevels: [],
      bestTimesByLevel: {},
      vaelUltiMode: fresh.vaelUltiMode,
      graphicsQuality: fresh.graphicsQuality,
      maxHealth: maxHp,
      health: maxHp,
      isNewRecordThisRun: false
    }));
    setShowBackupModal(false);
    Se("Data simpanan telah direset bersih ke awal.");
  }, [Se]);
  let handleEquipItem = React.useCallback((slot, itemId) => {
    let item = EQUIPMENT_ITEMS[itemId];
    if (!item || item.slot !== slot) return;
    let cur = armoryRef.current;
    if (!cur.ownedItems.includes(itemId)) {
      let msg = `${item.name} masih terkunci! Beli di Toko Relik (${formatShards(item.cost)} Diamond).`;
      Se(msg);
      flashShopFeedback(msg, "warn");
      return;
    }
    let next = commitArmory({ ...cur, equipped: { ...cur.equipped, [slot]: itemId } });
    let nextMods = getEquipmentModifiers(next.equipped, next.passives);
    let baseChar = bo($.current.selectedCharacter, c.current.characters[$.current.selectedCharacter]);
    let nextMaxHp = baseChar.maxHealth + nextMods.maxHealthBonus;
    Y((prev) => ({
      ...prev,
      maxHealth: nextMaxHp,
      health: prev.status === "playing" ? Math.min(nextMaxHp, prev.health) : nextMaxHp
    }));
    t.current?.triggerUpgradeSound?.();
    recordDailyEvent("gear_action", 1);
    let msg = `Perlengkapan dipasang: ${item.name}`;
    Se(msg);
    flashShopFeedback(msg, "success");
  }, [Se, flashShopFeedback, commitArmory, recordDailyEvent]);
  let handleBuyEquipmentItem = React.useCallback((itemId) => {
    let item = EQUIPMENT_ITEMS[itemId];
    if (!item) return;
    let cur = armoryRef.current;
    if (cur.ownedItems.includes(itemId)) {
      handleEquipItem(item.slot, itemId);
      return;
    }
    if (cur.relicShards < item.cost) {
      let msg = `Diamond tidak cukup! Butuh ${formatShards(item.cost)} Diamond (dimiliki: ${formatShards(cur.relicShards)}).`;
      Se(msg);
      flashShopFeedback(msg, "warn");
      return;
    }
    let next = commitArmory({
      ...cur,
      relicShards: cur.relicShards - item.cost,
      ownedItems: [...cur.ownedItems, itemId],
      equipped: { ...cur.equipped, [item.slot]: itemId }
    });
    let nextMods = getEquipmentModifiers(next.equipped, next.passives);
    let baseChar = bo($.current.selectedCharacter, c.current.characters[$.current.selectedCharacter]);
    let nextMaxHp = baseChar.maxHealth + nextMods.maxHealthBonus;
    Y((prev) => ({
      ...prev,
      relicShards: next.relicShards,
      maxHealth: nextMaxHp,
      health: prev.status === "playing" ? Math.min(nextMaxHp, prev.health) : nextMaxHp
    }));
    t.current?.triggerUpgradeSound?.();
    recordDailyEvent("gear_action", 1);
    let msg = `Berhasil membeli & memasang ${item.name}!`;
    Se(msg);
    flashShopFeedback(msg, "success");
  }, [handleEquipItem, Se, flashShopFeedback, commitArmory, recordDailyEvent]);
  let handleBuyPassiveUpgrade = React.useCallback((passiveId) => {
    let passive = SHOP_PASSIVES.find((it) => it.id === passiveId);
    if (!passive) return;
    let cur = armoryRef.current;
    let lv = cur.passives[passiveId] || 0;
    if (lv >= passive.maxLevel) return;
    let cost = getShopPassiveCost(passiveId, lv);
    if (cost === null || cur.relicShards < cost) {
      let msg = `Diamond tidak cukup! Butuh ${formatShards(cost ?? 0)} Diamond.`;
      Se(msg);
      flashShopFeedback(msg, "warn");
      return;
    }
    let next = commitArmory({
      ...cur,
      relicShards: cur.relicShards - cost,
      passives: { ...cur.passives, [passiveId]: lv + 1 }
    });
    Y((prev) => ({ ...prev, relicShards: next.relicShards }));
    t.current?.triggerUpgradeSound?.();
    recordDailyEvent("gear_action", 1);
    let msg = `${passive.name} meningkat ke Lv.${lv + 1}!`;
    Se(msg);
    flashShopFeedback(msg, "success");
  }, [Se, flashShopFeedback, commitArmory, recordDailyEvent]);
  let handleBuyUnlock = React.useCallback((kind, id) => {
    let cur = armoryRef.current;
    if (kind === "character") {
      let ch = Sn[id];
      if (!ch) return;
      if (cur.ownedCharacters.includes(id)) {
        commitArmory({ ...cur, selectedCharacter: id });
        let re = c.current.characters[id], ve = bo(id, re), maxHp = ve.maxHealth + (equipModsRef.current?.maxHealthBonus || 0);
        Y((prev) => ({ ...prev, selectedCharacter: id, charLevel: re.level, health: prev.status === "playing" ? Math.min(maxHp, prev.health) : maxHp, maxHealth: maxHp }));
        t.current?.triggerUpgradeSound?.();
        let msg = `Karakter dipilih: ${ch.name}`;
        Se(msg);
        flashShopFeedback(msg, "success");
        return;
      }
      let cost = CHARACTER_SHOP_COSTS[id] ?? 0;
      if (cur.relicShards < cost) {
        let msg = `Diamond tidak cukup! Butuh ${formatShards(cost)} Diamond untuk membuka ${ch.name}.`;
        Se(msg);
        flashShopFeedback(msg, "warn");
        return;
      }
      let next = commitArmory({ ...cur, relicShards: cur.relicShards - cost, ownedCharacters: [...cur.ownedCharacters, id], selectedCharacter: id });
      let re = c.current.characters[id], ve = bo(id, re), maxHp = ve.maxHealth + (equipModsRef.current?.maxHealthBonus || 0);
      Y((prev) => ({ ...prev, relicShards: next.relicShards, selectedCharacter: id, charLevel: re.level, health: prev.status === "playing" ? Math.min(maxHp, prev.health) : maxHp, maxHealth: maxHp }));
      t.current?.triggerUpgradeSound?.();
      recordDailyEvent("gear_action", 1);
      let msg = `Karakter ${ch.name} berhasil dibuka & dipakai!`;
      Se(msg);
      flashShopFeedback(msg, "success");
      return;
    }
    if (kind === "pet") {
      if (id === "none") {
        commitArmory({ ...cur, selectedPet: "none" });
        Y((prev) => ({ ...prev, selectedPet: "none", petLevel: 0 }));
        let msg = "Pet pendamping dilepas.";
        Se(msg);
        flashShopFeedback(msg, "success");
        return;
      }
      let pet = di[id];
      if (!pet) return;
      if (cur.ownedPets.includes(id)) {
        commitArmory({ ...cur, selectedPet: id });
        let re = c.current.pets[id] || { level: 1, xp: 0, points: 0, upgrades: { potency: 0, haste: 0, aura: 0 } };
        Y((prev) => ({ ...prev, selectedPet: id, petLevel: re.level }));
        t.current?.triggerUpgradeSound?.();
        let msg = `Pet pendamping dipasang: ${pet.name}`;
        Se(msg);
        flashShopFeedback(msg, "success");
        return;
      }
      if (pet.unlockSource === "dragon_egg") {
        let msg = cur.dragonEggState === "egg" ? "Tetaskan Telur Naga di panel Pet untuk membuka Naga Kecil!" : "Naga Kecil hanya didapat dengan menyegel Naga Iblis Lv.10 & menetaskan Telur Naga!";
        Se(msg);
        flashShopFeedback(msg, "warn");
        return;
      }
      let cost = PET_SHOP_COSTS[id] ?? 0;
      if (cur.relicShards < cost) {
        let msg = `Diamond tidak cukup! Butuh ${formatShards(cost)} Diamond untuk membuka ${pet.name}.`;
        Se(msg);
        flashShopFeedback(msg, "warn");
        return;
      }
      let next = commitArmory({ ...cur, relicShards: cur.relicShards - cost, ownedPets: [...cur.ownedPets, id], selectedPet: id });
      let re = c.current.pets[id] || { level: 1, xp: 0, points: 0, upgrades: { potency: 0, haste: 0, aura: 0 } };
      Y((prev) => ({ ...prev, relicShards: next.relicShards, selectedPet: id, petLevel: re.level }));
      t.current?.triggerUpgradeSound?.();
      recordDailyEvent("gear_action", 1);
      let msg = `Pet ${pet.name} berhasil dibuka & dipasang!`;
      Se(msg);
      flashShopFeedback(msg, "success");
      return;
    }
    if (kind === "weapon") {
      let wp = Vi[id];
      if (!wp) return;
      if (cur.ownedWeapons.includes(id)) {
        commitArmory({ ...cur, equippedWeapon: id });
        Y((prev) => ({ ...prev, equippedWeapon: id }));
        t.current?.triggerUpgradeSound?.();
        let msg = `Senjata dipasang: ${wp.name}`;
        Se(msg);
        flashShopFeedback(msg, "success");
        return;
      }
      let cost = WEAPON_SHOP_COSTS[id] ?? 0;
      if (cur.relicShards < cost) {
        let msg = `Diamond tidak cukup! Butuh ${formatShards(cost)} Diamond untuk membuka ${wp.name}.`;
        Se(msg);
        flashShopFeedback(msg, "warn");
        return;
      }
      let next = commitArmory({ ...cur, relicShards: cur.relicShards - cost, ownedWeapons: [...cur.ownedWeapons, id], equippedWeapon: id });
      Y((prev) => ({ ...prev, relicShards: next.relicShards, equippedWeapon: id }));
      t.current?.triggerUpgradeSound?.();
      recordDailyEvent("gear_action", 1);
      let msg = `Senjata ${wp.name} berhasil dibuka & dipasang!`;
      Se(msg);
      flashShopFeedback(msg, "success");
    }
  }, [Se, flashShopFeedback, commitArmory, recordDailyEvent]);
  let handleHatchDragonEgg = React.useCallback(() => {
    let cur = armoryRef.current;
    if (cur.dragonEggState !== "egg") {
      let msg = cur.dragonEggState === "hatched" ? "Telur Naga sudah ditetaskan menjadi Naga Kecil!" : "Dapatkan Telur Naga dulu dengan menyegel Naga Iblis di Level 10!";
      Se(msg);
      flashShopFeedback(msg, "warn");
      return;
    }
    let nextOwnedPets = cur.ownedPets.includes("baby_dragon") ? cur.ownedPets : [...cur.ownedPets, "baby_dragon"];
    commitArmory({ ...cur, dragonEggState: "hatched", ownedPets: nextOwnedPets, selectedPet: "baby_dragon" });
    let petProg = c.current.pets.baby_dragon || { level: 1 };
    Y((prev) => ({ ...prev, selectedPet: "baby_dragon", petLevel: petProg.level }));
    t.current?.triggerLevelUpCelebration?.();
    recordDailyEvent("gear_action", 1);
    updatePlayerRecords((r0) => ({ ...r0, babyDragonHatched: true }));
    triggerStoryBeat("baby_dragon_hatched", { babyDragonHatched: true });
    let msg = "Selamat! Telur Naga menetas menjadi Pet Naga Kecil & langsung dipasang!";
    Se(msg);
    flashShopFeedback(msg, "success");
  }, [Se, flashShopFeedback, commitArmory, recordDailyEvent, updatePlayerRecords, triggerStoryBeat]);
  React.useEffect(() => {
    let y = null, re = null, ve = () => {
      let Lt = window.visualViewport?.height ?? window.innerHeight;
      Lt > 0 && document.documentElement.style.setProperty("--app-height", `${Math.round(Lt)}px`);
      let na = typeof navigator < "u" && navigator.maxTouchPoints > 0;
      (window.innerWidth < 920 || window.innerHeight < 560 || na && window.innerWidth < 1024) && n(true);
    }, xe = () => {
      ve(), y !== null && window.clearTimeout(y), re !== null && window.clearTimeout(re), y = window.setTimeout(ve, 90), re = window.setTimeout(ve, 280);
    }, Le = () => {
      let Lt = document;
      o(!!(Lt.fullscreenElement || Lt.webkitFullscreenElement || Lt.mozFullScreenElement || Lt.msFullscreenElement)), xe();
    };
    return ve(), Le(), window.addEventListener("resize", ve), window.addEventListener("orientationchange", xe), window.visualViewport?.addEventListener("resize", ve), document.addEventListener("fullscreenchange", Le), document.addEventListener("webkitfullscreenchange", Le), document.addEventListener("mozfullscreenchange", Le), document.addEventListener("MSFullscreenChange", Le), () => {
      window.removeEventListener("resize", ve), window.removeEventListener("orientationchange", xe), window.visualViewport?.removeEventListener("resize", ve), document.removeEventListener("fullscreenchange", Le), document.removeEventListener("webkitfullscreenchange", Le), document.removeEventListener("mozfullscreenchange", Le), document.removeEventListener("MSFullscreenChange", Le), y !== null && window.clearTimeout(y), re !== null && window.clearTimeout(re), e.current && window.clearTimeout(e.current), shopFeedbackTimerRef.current && window.clearTimeout(shopFeedbackTimerRef.current), storyBeatTimerRef.current && window.clearTimeout(storyBeatTimerRef.current), quickTipTimerRef.current && window.clearTimeout(quickTipTimerRef.current);
    };
  }, []);
  let W = React.useCallback((y, re, ve, xe) => {
    let Le = c.current, Lt = Le.characters[y], na = Lt.level, Tt = Lt.xp + ve, Fa = Lt.points, Ua = null;
    for (; na < Ti && Tt >= nu(na); ) Tt -= nu(na), na += 1, Fa += 1, Ua = na;
    na >= Ti && (Tt = 0);
    let hasPet = re && re !== "none" && Boolean(Le.pets[re]);
    let pn = hasPet ? Le.pets[re] : null, jn = pn ? pn.level : 0, mn = pn ? pn.xp + ve : 0, hi = pn ? pn.points : 0, pi = null;
    if (pn) {
      for (; jn < Ti && mn >= nu(jn); ) mn -= nu(jn), jn += 1, hi += 1, pi = jn;
      jn >= Ti && (mn = 0);
    }
    let jo = { ...Lt, level: na, xp: Tt, points: Fa }, _s = bo(y, jo).maxHealth + (equipModsRef.current?.maxHealthBonus || 0), nextPets = hasPet ? { ...Le.pets, [re]: { ...pn, level: jn, xp: mn, points: hi } } : Le.pets, Jn = { ...Le, aetherCrystals: Le.aetherCrystals + xe, characters: { ...Le.characters, [y]: jo }, pets: nextPets };
    if (c.current = Jn, l(Jn), Y((mi) => ({ ...mi, charLevel: Ua ?? mi.charLevel, petLevel: pi ?? mi.petLevel, aetherCrystals: Jn.aetherCrystals, earnedXpThisRun: mi.earnedXpThisRun + ve, earnedCrystalsThisRun: mi.earnedCrystalsThisRun + xe, maxHealth: _s, health: Ua !== null ? Math.min(_s, mi.health + 110) : mi.health })), Ua !== null || pi !== null) {
      t.current?.triggerLevelUpCelebration?.();
      let mi = [];
      Ua !== null && mi.push(`${Sn[y].name} Lv.${Ua}`), pi !== null && di[re] && mi.push(`${di[re].name} Lv.${pi}`), Se(`NAIK LEVEL! ${mi.join(" & ")} (+1 Poin Upgrade)`);
    }
  }, [Se]), pe = React.useCallback((y) => {
    let cur = armoryRef.current;
    if (!cur.ownedCharacters.includes(y)) {
      let cost = CHARACTER_SHOP_COSTS[y] ?? 0;
      Se(`${Sn[y]?.name || y} terkunci! Buka di Toko Relik (${formatShards(cost)} Diamond).`);
      return;
    }
    commitArmory({ ...cur, selectedCharacter: y });
    let re = c.current.characters[y], ve = bo(y, re), maxHp = ve.maxHealth + (equipModsRef.current?.maxHealthBonus || 0);
    Y((xe) => ({ ...xe, selectedCharacter: y, charLevel: re.level, health: xe.status === "playing" ? Math.min(maxHp, xe.health) : maxHp, maxHealth: maxHp }));
  }, [Se, commitArmory]), fe = React.useCallback((y) => {
    let cur = armoryRef.current;
    if (y === "none") {
      commitArmory({ ...cur, selectedPet: "none" });
      Y((ve) => ({ ...ve, selectedPet: "none", petLevel: 0 }));
      Se("Pet pendamping dilepas.");
      return;
    }
    if (!cur.ownedPets.includes(y)) {
      let cost = PET_SHOP_COSTS[y] ?? 0;
      Se(`${di[y]?.name || y} terkunci! Buka di Toko Relik (${formatShards(cost)} Diamond).`);
      return;
    }
    commitArmory({ ...cur, selectedPet: y });
    let re = c.current.pets[y] || { level: 1, xp: 0, points: 0, upgrades: { potency: 0, haste: 0, aura: 0 } };
    Y((ve) => ({ ...ve, selectedPet: y, petLevel: re.level }));
  }, [Se, commitArmory]), Re = React.useCallback((y) => {
    if (!Ky(y, $.current.completedLevels)) return;
    let re = cn[y];
    if (!re) return;
    u3({ completedLevels: $.current.completedLevels, bestTimesByLevel: $.current.bestTimesByLevel, selectedLevel: y, selectedChapter: getChapterByLevel(y).id });
    Y((ve) => ({ ...ve, selectedLevel: y, totalRelics: re.relicTarget }));
  }, []), K = React.useCallback((y) => {
    let re = c.current, ve = re.characters[y], xe = uh(ve.level);
    if (ve.level >= Ti || re.aetherCrystals < xe) return;
    let Le = { ...ve, level: ve.level + 1, xp: 0, points: ve.points + 1 }, Lt = bo(y, Le), na = { ...re, aetherCrystals: re.aetherCrystals - xe, characters: { ...re.characters, [y]: Le } };
    c.current = na, l(na), Y((Tt) => Tt.selectedCharacter === y ? { ...Tt, charLevel: Le.level, aetherCrystals: na.aetherCrystals, maxHealth: Lt.maxHealth, health: Math.min(Lt.maxHealth, Tt.health + 110) } : { ...Tt, aetherCrystals: na.aetherCrystals }), t.current?.triggerLevelUpCelebration?.();
  }, []), Pe = React.useCallback((y, re) => {
    let ve = c.current, xe = ve.characters[y];
    if (xe.points <= 0 || xe.upgrades[re] >= Wi) return;
    let Le = { ...xe, points: xe.points - 1, upgrades: { ...xe.upgrades, [re]: xe.upgrades[re] + 1 } }, Lt = bo(y, Le), na = { ...ve, characters: { ...ve.characters, [y]: Le } };
    c.current = na, l(na), Y((Tt) => Tt.selectedCharacter === y ? { ...Tt, maxHealth: Lt.maxHealth, health: Lt.maxHealth > Tt.maxHealth ? Tt.health + (Lt.maxHealth - Tt.maxHealth) : Math.min(Tt.health, Lt.maxHealth) } : Tt), t.current?.triggerUpgradeSound?.();
  }, []), Ue = React.useCallback((y) => {
    let re = c.current, ve = re.characters[y], xe = ve.upgrades.skillPower + ve.upgrades.vitality + ve.upgrades.swiftness;
    if (xe === 0) return;
    let Le = { ...ve, points: ve.points + xe, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, Lt = bo(y, Le), na = { ...re, characters: { ...re.characters, [y]: Le } };
    c.current = na, l(na), Y((Tt) => Tt.selectedCharacter === y ? { ...Tt, maxHealth: Lt.maxHealth, health: Math.min(Tt.health, Lt.maxHealth) } : Tt), t.current?.triggerUpgradeSound?.();
  }, []), ee = React.useCallback((y) => {
    let re = c.current, ve = re.pets[y];
    if (!ve) return;
    let xe = uh(ve.level);
    if (ve.level >= Ti || re.aetherCrystals < xe) return;
    let Le = { ...ve, level: ve.level + 1, xp: 0, points: ve.points + 1 }, Lt = { ...re, aetherCrystals: re.aetherCrystals - xe, pets: { ...re.pets, [y]: Le } };
    c.current = Lt, l(Lt), Y((na) => na.selectedPet === y ? { ...na, petLevel: Le.level, aetherCrystals: Lt.aetherCrystals } : { ...na, aetherCrystals: Lt.aetherCrystals }), t.current?.triggerLevelUpCelebration?.();
  }, []), Ge = React.useCallback((y, re) => {
    let ve = c.current, xe = ve.pets[y];
    if (!xe || xe.points <= 0 || xe.upgrades[re] >= Wi) return;
    let Le = { ...xe, points: xe.points - 1, upgrades: { ...xe.upgrades, [re]: xe.upgrades[re] + 1 } }, Lt = { ...ve, pets: { ...ve.pets, [y]: Le } };
    c.current = Lt, l(Lt), t.current?.triggerUpgradeSound?.();
  }, []), nt = React.useCallback((y) => {
    let re = c.current, ve = re.pets[y];
    if (!ve) return;
    let xe = ve.upgrades.potency + ve.upgrades.haste + ve.upgrades.aura;
    if (xe === 0) return;
    let Le = { ...ve, points: ve.points + xe, upgrades: { potency: 0, haste: 0, aura: 0 } }, Lt = { ...re, pets: { ...re.pets, [y]: Le } };
    c.current = Lt, l(Lt), t.current?.triggerUpgradeSound?.();
  }, []), rt = React.useCallback((y, re) => {
    re.preventDefault(), re.stopPropagation(), O(y);
    let ve = u[y] ?? zl[y] ?? { offsetX: 0, offsetY: 0 };
    Z.current = { widgetId: y, startX: re.clientX, startY: re.clientY, origOffsetX: ve.offsetX, origOffsetY: ve.offsetY };
  }, [u]), Wt = React.useCallback((y, re) => {
    h((ve) => ({ ...ve, [y]: { ...(ve[y] ?? zl[y]), ...re } }));
  }, []), Qt = React.useCallback((y) => {
    if (y === "default") {
      h(() => Object.fromEntries(Object.entries(zl).map(([k, v]) => [k, { ...v }])));
      return;
    }
    let re = y === "compact" ? 0.85 : 1.18, ve = y === "compact" ? 0.88 : 1;
    h(() => Object.fromEntries(Object.keys(zl).map((k) => [k, { offsetX: 0, offsetY: 0, scale: re, opacity: ve, visible: true }])));
  }, []), closeAllBlockingModals = React.useCallback(() => {
    setShowEquipment(false);
    setShowShop(false);
    setShowMissionsModal(false);
    setShowBackupModal(false);
    M(false);
    x(false);
    f(false);
  }, []), broadcastHostMissionState = React.useCallback((overrides = {}) => {
    if ($.current.coopMode !== "online" || !fi.getIsHost() || fi.isPlaceholderMode()) return;
    let cur = $.current;
    let lvCfg = cn[cur.selectedLevel] || cn[1];
    let mergedSeals = Array.isArray(overrides.sealStates) ? overrides.sealStates : sealStatesRef.current;
    let mergedSealsLit = typeof overrides.sealsLit === "number" ? overrides.sealsLit : cur.sealsLit;
    let mergedCheckpoints = Array.isArray(overrides.checkpointsReached) ? overrides.checkpointsReached : checkpointsReachedRef.current;
    let mergedRelics = Array.isArray(overrides.collectedRelics) ? overrides.collectedRelics : cur.collectedIds;
    let mergedDefeated = typeof overrides.defeatedCount === "number" ? overrides.defeatedCount : cur.defeatedCount;
    let mergedBossDef = typeof overrides.bossDefeatedCount === "number" ? overrides.bossDefeatedCount : cur.bossDefeatedCount;
    let mergedEggCol = typeof overrides.dragonEggCollected === "boolean" ? overrides.dragonEggCollected : Boolean(cur.dragonEggCollected);
    let mergedMissionObj = overrides.missionObj !== undefined ? sanitizeMissionSyncPayload(overrides.missionObj) : cur.missionObj;
    let mergedPortal = typeof overrides.portalAwakened === "boolean" ? overrides.portalAwakened : Boolean(cur.portalAwakened);
    let mergedStatus = overrides.status || (cur.status === "victory" || cur.status === "gameover" ? cur.status : "playing");
    let qm = computeQuestMachineState({
      status: mergedStatus,
      coopMode: cur.coopMode,
      matchMode: cur.coopMatchMode,
      levelId: cur.selectedLevel,
      relicsCollected: mergedRelics.length,
      defeatedCount: mergedDefeated,
      bossDefeatedCount: mergedBossDef,
      sealsLit: mergedSealsLit,
      dragonEggCollected: mergedEggCol,
      missionObj: mergedMissionObj,
      checkpointsReachedCount: mergedCheckpoints.length,
      checkpointTotal: cur.checkpointTotal || 3,
      runeSwitchActivated: cur.runeSwitchActivated,
      portalAwakened: mergedPortal
    });
    fi.syncMissionState({
      collectedRelics: mergedRelics,
      sealStates: mergedSeals,
      sealsLit: mergedSealsLit,
      checkpointsReached: mergedCheckpoints,
      questPhase: overrides.questPhase || qm.phase,
      dragonSealed: typeof overrides.dragonSealed === "boolean" ? overrides.dragonSealed : Boolean(cur.bossDefeated && cur.selectedLevel === 10),
      dragonEggSpawned: typeof overrides.dragonEggSpawned === "boolean" ? overrides.dragonEggSpawned : Boolean(cur.dragonEggSpawned),
      dragonEggCollected: mergedEggCol,
      defeatedCount: mergedDefeated,
      bossDefeatedCount: mergedBossDef,
      bossTarget: lvCfg?.bossTarget || 0,
      portalAwakened: mergedPortal,
      missionObj: mergedMissionObj,
      status: mergedStatus
    }, overrides.immediate !== false);
  }, []), settleCoopMatchOutcome = React.useCallback((nextStatus, payload = null) => {
    if (nextStatus !== "victory" && nextStatus !== "gameover") return false;
    if (coopMatchSettledRef.current) return false;
    let na = $.current;
    if (na.status !== "playing") return false;
    coopMatchSettledRef.current = true;
    closeAllBlockingModals();
    if (nextStatus === "victory") {
      let Lt = (payload && typeof payload.levelId === "number" ? payload.levelId : na.selectedLevel) || na.selectedLevel;
      let Tt = na.bestTimesByLevel[Lt], isNewRecord = Tt === void 0 || na.elapsedSeconds < Tt, Fa = Tt === void 0 ? na.elapsedSeconds : Math.min(Tt, na.elapsedSeconds), Ua = { ...na.bestTimesByLevel, [Lt]: Fa }, isFirstClear = !na.completedLevels.includes(Lt), pn = isFirstClear ? [...na.completedLevels, Lt] : na.completedLevels;
      let rw = getLevelShardRewards(Lt);
      let coopMult = getCoopDiamondMult(payload?.players);
      let relCount = Array.isArray(payload?.collectedRelics) ? payload.collectedRelics.length : na.relicsCollected;
      let defCount = typeof payload?.defeatedCount === "number" ? payload.defeatedCount : na.defeatedCount;
      let bossCount = typeof payload?.bossDefeatedCount === "number" ? payload.bossDefeatedCount : na.bossDefeatedCount;
      let sealsCount = typeof payload?.sealsLit === "number" ? payload.sealsLit : na.sealsLit;
      let clearBase = rw.victoryBase + (isFirstClear ? rw.firstClearBonus : (bossCount > 0 ? (rw.replayBossBonus || 0) : 0));
      let guestShare = !fi.getIsHost()
        ? Math.min(8, relCount) * rw.relic + Math.min(20, defCount) * rw.mob + Math.min(2, bossCount) * rw.boss + (Lt === 10 ? Math.min(4, sealsCount) * rw.seal : 0) + ((Lt === 10 && (payload?.dragonEggCollected || na.dragonEggCollected)) ? rw.dragonEgg : 0)
        : 0;
      let gainedCoopShards = awardRelicShards(clearBase + guestShare, { applyCoopBonus: true, playersOverride: payload?.players });
      if (Lt === 10 && (payload?.dragonEggCollected || na.dragonEggCollected) && armoryRef.current.dragonEggState !== "hatched") {
        commitArmory({ ...armoryRef.current, dragonEggState: "egg" });
      }
      $.current = { ...na, status: "victory", isNewRecordThisRun: isNewRecord, completedLevels: pn, bestTimesByLevel: Ua };
      u3({ completedLevels: pn, bestTimesByLevel: Ua, selectedLevel: Lt, selectedChapter: getChapterByLevel(Lt).id });
      if (Lt % 10 === 0) {
        let nextSp = recordStoryBeatSeen(storyProgressRef.current, `chapter_${getChapterByLevel(Lt).id}_clear`, { levelId: Lt, chapterCleared: getChapterByLevel(Lt).id });
        storyProgressRef.current = nextSp;
        setStoryProgress(nextSp);
      }
      let progMult = coopMult >= 1.8 ? 1.25 : coopMult > 1 ? 1.12 : 1;
      W(na.selectedCharacter, na.selectedPet, Math.round((125 + Lt * 50) * progMult), Math.round((60 + Lt * 28) * progMult));
      recordDailyEvent("level_clear", 1);
      recordDailyEvent("coop_clear", 1);
      updatePlayerRecords((r0) => {
        let faster = na.elapsedSeconds > 1 && (r0.fastestClearSec === null || na.elapsedSeconds < r0.fastestClearSec);
        return {
          ...r0,
          coopClears: r0.coopClears + 1,
          fastestClearSec: faster ? Number(na.elapsedSeconds.toFixed(1)) : r0.fastestClearSec,
          fastestClearLevel: faster ? Lt : r0.fastestClearLevel
        };
      });
      let bonusPct = Math.round((coopMult - 1) * 100);
      Y((jn) => ({ ...jn, status: "victory", questPhase: QUEST_PHASES.VICTORY, isNewRecordThisRun: isNewRecord, completedLevels: pn, bestTimesByLevel: Ua, coopPlayers: Array.isArray(payload?.players) ? payload.players : jn.coopPlayers, nearbyDownedAlly: null, eventBanner: `Co-op Selesai! +${formatShards(gainedCoopShards)} Diamond${bonusPct > 0 ? ` (Bonus Mabar +${bonusPct}%)` : ""}` }));
      return true;
    }
    let isCoreFail = payload?.missionObj?.state === MISSION_STATES.FAILED && payload?.missionObj?.type === MISSION_TYPES.DEFEND_CORE;
    let nextMissionObj = payload?.missionObj ? sanitizeMissionSyncPayload(payload.missionObj, na.selectedLevel) : na.missionObj;
    $.current = { ...na, status: "gameover", missionObj: nextMissionObj, missionFailReason: isCoreFail ? "core_destroyed" : na.missionFailReason };
    Y((Lt) => ({ ...Lt, status: "gameover", questPhase: QUEST_PHASES.GAMEOVER, missionObj: nextMissionObj, missionFailReason: isCoreFail ? "core_destroyed" : Lt.missionFailReason, coopPlayers: Array.isArray(payload?.players) ? payload.players : Lt.coopPlayers, nearbyDownedAlly: null, eventBanner: isCoreFail ? "Inti Relik hancur! Pertarungan selesai." : "Seluruh tim tumbang! Pertarungan selesai." }));
    return true;
  }, [W, awardRelicShards, getCoopDiamondMult, commitArmory, closeAllBlockingModals, recordDailyEvent, updatePlayerRecords]), qt = React.useCallback((y, re) => {
    closeAllBlockingModals();
    sealStatesRef.current = [false, false, false, false];
    checkpointsReachedRef.current = [];
    coopMatchSettledRef.current = false;
    let ve = s.characters[y], xe = z.selectedPet === "none" ? null : s.pets[z.selectedPet], Le = bo(y, ve), Lt = cn[re], eqHp = Le.maxHealth + (equipModsRef.current?.maxHealthBonus || 0);
    Y((na) => ({ ...na, status: "briefing", isNewRecordThisRun: false, selectedCharacter: y, selectedLevel: re, charLevel: ve.level, petLevel: xe?.level || 0, earnedXpThisRun: 0, earnedCrystalsThisRun: 0, earnedShardsThisRun: 0, health: eqHp, maxHealth: eqHp, mana: 100, maxMana: 100, relicsCollected: 0, totalRelics: Lt.relicTarget, collectedIds: [], defeatedCount: 0, bossDefeatedCount: 0, bossDefeated: false, sealsLit: 0, sealTarget: Lt.sealTarget || 0, dragonEggSpawned: false, dragonEggCollected: false, missionObj: createDefaultMissionSnapshot(re, Lt), missionFailReason: null, checkpointsReached: [], checkpointTotal: 3, questPhase: QUEST_PHASES.ENTER_ZONE, storyBeat: null, quickTip: null, portalAwakened: false, elapsedSeconds: 0, dashCooldownRatio: 0, weaponSkillCooldownRatio: 0, skillCooldownRatio: 0, shieldCooldownRatio: 0, aegisSecondsLeft: 0, petCooldownRatio: 0, comboCount: 0, comboTimerRatio: 0, ultiCharge: 0, ultiCooldownSec: 0, ultiCooldownRatio: 0, attackCooldownRatio: 0, attackChainStep: 0, speedBoostActive: false, aegisShieldActive: false, dragonFlightActive: false, witchFlightActive: false, undeadCount: 0, poisoned: false, rooted: false, burned: false, cursed: false, chilled: false, onIce: false, nearCampfire: false, inBlizzard: false, inSkyAltar: false, downed: false, bleedoutSec: 0, nearbyDownedAlly: null, floatingPopups: [], eventBanner: null }));
  }, [s.characters, s.pets, z.selectedPet, closeAllBlockingModals]), jt = React.useCallback(() => {
    closeAllBlockingModals();
    sealStatesRef.current = [false, false, false, false];
    checkpointsReachedRef.current = [];
    coopMatchSettledRef.current = false;
    let lvNow = $.current.selectedLevel || 1;
    Y((y) => ({ ...y, status: "playing", checkpointsReached: [], questPhase: QUEST_PHASES.ENTER_ZONE, eventBanner: null, storyBeat: null }));
    triggerStoryBeat(`enter_lv_${lvNow}`, { levelId: lvNow, silent: true });
    showQuickTip(getQuickStartTip(lvNow, false), 2500);
    if (!quickGuideDismissed) {
      setQuickGuideDismissed(true);
      saveQuickGuideDismissed(true);
    }
    window.requestAnimationFrame(() => {
      t.current?.restart();
    });
  }, [closeAllBlockingModals, triggerStoryBeat, showQuickTip, quickGuideDismissed]), fa = React.useCallback(() => {
    closeAllBlockingModals();
    Y((y) => ({ ...y, coopMode: "offline", coopRoomCode: null, coopPlayers: [], downed: false, bleedoutSec: 0, nearbyDownedAlly: null })), qt(z.selectedCharacter, z.selectedLevel);
  }, [z.selectedCharacter, z.selectedLevel, qt, closeAllBlockingModals]), at = React.useCallback(() => {
    if ($.current.coopMode === "online") {
      if ($.current.coopMatchMode !== "duel1v1") {
        fi.advanceNextLevel();
      }
      return;
    }
    let y = getNextLevelId(z.selectedLevel);
    if (!y) return;
    u3({ completedLevels: $.current.completedLevels, bestTimesByLevel: $.current.bestTimesByLevel, selectedLevel: y, selectedChapter: getChapterByLevel(y).id });
    qt(z.selectedCharacter, y);
  }, [z.selectedCharacter, z.selectedLevel, qt]), ze = React.useCallback(() => {
    closeAllBlockingModals();
    sealStatesRef.current = [false, false, false, false];
    checkpointsReachedRef.current = [];
    coopMatchSettledRef.current = false;
    $.current.coopMode === "online" && (fi.leaveRoom(), _(null), k(null)), t.current?.resetCompanionState?.(), Y((y) => ({ ...y, status: "menu", coopMode: "offline", coopRoomCode: null, coopPlayers: [], checkpointsReached: [], storyBeat: null, quickTip: null, downed: false, bleedoutSec: 0, nearbyDownedAlly: null, floatingPopups: [], eventBanner: null }));
  }, [closeAllBlockingModals]), handleCheckpointReached = React.useCallback((cp, reachedIds = []) => {
    let cleanIds = Array.isArray(reachedIds) ? reachedIds.slice(0, 6) : checkpointsReachedRef.current;
    checkpointsReachedRef.current = cleanIds;
    let cur = $.current;
    $.current = { ...cur, checkpointsReached: cleanIds };
    Y((prev) => ({ ...prev, checkpointsReached: cleanIds }));
    let beatId = cp?.kind === "sanctum" || cleanIds.length >= 3 ? "checkpoint_sanctum" : cleanIds.length >= 2 ? "checkpoint_2" : "checkpoint_1";
    triggerStoryBeat(beatId, { levelId: cur.selectedLevel, checkpointDelta: 1 });
    if (cur.coopMode === "online" && fi.getIsHost()) {
      broadcastHostMissionState({ checkpointsReached: cleanIds });
    }
  }, [triggerStoryBeat, broadcastHostMissionState]), Be = React.useCallback((y, re) => {
    let ve = $.current;
    if (ve.collectedIds.includes(y)) return;
    let rw = getLevelShardRewards(ve.selectedLevel);
    let gainedShards = awardRelicShards(rw.relic, { applyCoopBonus: true });
    let xe = [...ve.collectedIds, y], Le = cn[ve.selectedLevel], Lt = MS(ve.selectedLevel, xe.length, ve.defeatedCount, ve.bossDefeatedCount, ve.sealsLit, ve.dragonEggCollected, ve.missionObj), na = `${re} (+${gainedShards} Diamond · ${xe.length}/${Le.relicTarget})`;
    $.current = { ...ve, collectedIds: xe, relicsCollected: xe.length, portalAwakened: Lt }, Y((Tt) => Tt.collectedIds.includes(y) ? Tt : { ...Tt, collectedIds: xe, relicsCollected: xe.length, portalAwakened: Lt }), W(ve.selectedCharacter, ve.selectedPet, 35, 15);
    if (Lt && !ve.portalAwakened) triggerStoryBeat("portal_awakened", { levelId: ve.selectedLevel });
    else Se(na, 2400);
    if (ve.coopMode === "online") {
      if (fi.getIsHost()) broadcastHostMissionState({ collectedRelics: xe, portalAwakened: Lt });
      else fi.send({ type: "coop:collect_relic", relicId: y });
    }
    recordDailyEvent("relic_collected", 1);
    updatePlayerRecords((r0) => ({ ...r0, totalRelicsCollected: r0.totalRelicsCollected + 1 }));
  }, [W, Se, awardRelicShards, broadcastHostMissionState, recordDailyEvent, updatePlayerRecords, triggerStoryBeat]), ha = React.useCallback((y) => {
    let re = $.current, ve = cn[re.selectedLevel], rw = getLevelShardRewards(re.selectedLevel), gainedShards = awardRelicShards(y ? rw.boss : rw.mob, { applyCoopBonus: true }), xe = re.defeatedCount + 1, Le = re.bossDefeatedCount + (y ? 1 : 0), Lt = ve.hasBoss ? Le >= ve.bossTarget : false, na = MS(re.selectedLevel, re.relicsCollected, xe, Le, re.sealsLit, re.dragonEggCollected, re.missionObj), Tt = ve.bossName ?? "Boss Kuil", Fa = y ? `${Tt} tumbang! +${gainedShards} Diamond` : `Penjaga tumbang · +${gainedShards} Diamond`;
    let isLv10DragonSeal = y && re.selectedLevel === 10;
    $.current = { ...re, defeatedCount: xe, bossDefeatedCount: Le, bossDefeated: Lt, dragonEggSpawned: isLv10DragonSeal ? true : re.dragonEggSpawned, portalAwakened: na }, Y((Ua) => {
      let pn = Ua.bossDefeatedCount + (y ? 1 : 0), jn = cn[Ua.selectedLevel], mn = jn.hasBoss ? pn >= jn.bossTarget : false;
      return { ...Ua, defeatedCount: Ua.defeatedCount + 1, bossDefeatedCount: pn, bossDefeated: mn, dragonEggSpawned: isLv10DragonSeal ? true : Ua.dragonEggSpawned, portalAwakened: MS(Ua.selectedLevel, Ua.relicsCollected, Ua.defeatedCount + 1, pn, Ua.sealsLit, Ua.dragonEggCollected, Ua.missionObj) };
    }), W(re.selectedCharacter, re.selectedPet, y ? 100 : 28, y ? 50 : 12);
    if (isLv10DragonSeal) {
      triggerStoryBeat("lv10_dragon_sealed", { levelId: 10, lv10DragonSealed: true });
    } else if (y && Lt && re.selectedLevel === 20) {
      triggerStoryBeat("lv20_kala_down", { levelId: 20 });
    } else if (y && Lt && re.selectedLevel === 30) {
      triggerStoryBeat("lv30_baruna_down", { levelId: 30 });
    } else if (y && Lt && re.selectedLevel === 40) {
      triggerStoryBeat("lv40_glacier_down", { levelId: 40 });
    } else if (y && Lt && re.selectedLevel === 50) {
      triggerStoryBeat("lv50_garuda_down", { levelId: 50 });
    } else if (y && Lt) {
      triggerStoryBeat("boss_down", { levelId: re.selectedLevel });
    } else if (na && !re.portalAwakened) {
      triggerStoryBeat("portal_awakened", { levelId: re.selectedLevel });
    } else {
      Se(Fa, 2200);
    }
    if (y) {
      recordDailyEvent("boss_defeated", 1);
      updatePlayerRecords((r0) => ({ ...r0, bossesDefeated: r0.bossesDefeated + 1 }));
    }
    if (re.coopMode === "online" && fi.getIsHost()) {
      broadcastHostMissionState({ defeatedCount: xe, bossDefeatedCount: Le, dragonSealed: isLv10DragonSeal || Boolean(Lt && re.selectedLevel === 10), dragonEggSpawned: isLv10DragonSeal ? true : re.dragonEggSpawned, portalAwakened: na });
    }
  }, [W, Se, awardRelicShards, broadcastHostMissionState, recordDailyEvent, updatePlayerRecords, triggerStoryBeat]), handleArenaSealLit = React.useCallback((count, sealStates = null) => {
    let cur = $.current;
    if (Array.isArray(sealStates) && sealStates.length === 4) {
      sealStatesRef.current = sealStates.map((b0) => Boolean(b0));
    }
    let deltaSeals = Math.max(0, count - (cur.sealsLit || 0));
    if (deltaSeals > 0) {
      awardRelicShards(getLevelShardRewards(cur.selectedLevel).seal * deltaSeals, { applyCoopBonus: true });
      if (cur.selectedLevel === 20) {
        triggerStoryBeat(`lv20_valve_${Math.min(3, Math.max(1, count))}`, { levelId: 20 });
      } else if (cur.selectedLevel === 30) {
        triggerStoryBeat(`lv30_beacon_${Math.min(3, Math.max(1, count))}`, { levelId: 30 });
      } else if (cur.selectedLevel === 40) {
        triggerStoryBeat(`lv40_crystal_${Math.min(3, Math.max(1, count))}`, { levelId: 40 });
      } else if (cur.selectedLevel === 50) {
        triggerStoryBeat(`lv50_tower_${Math.min(3, Math.max(1, count))}`, { levelId: 50 });
      } else {
        triggerStoryBeat(`lv10_seal_${Math.min(4, Math.max(1, count))}`, { levelId: 10 });
      }
    }
    let awakened = MS(cur.selectedLevel, cur.relicsCollected, cur.defeatedCount, cur.bossDefeatedCount, count, cur.dragonEggCollected, cur.missionObj);
    $.current = { ...cur, sealsLit: count, portalAwakened: awakened };
    Y((prev) => ({ ...prev, sealsLit: count, portalAwakened: MS(prev.selectedLevel, prev.relicsCollected, prev.defeatedCount, prev.bossDefeatedCount, count, prev.dragonEggCollected, prev.missionObj) }));
    if (cur.coopMode === "online" && fi.getIsHost()) {
      broadcastHostMissionState({ sealStates: sealStatesRef.current, sealsLit: count, portalAwakened: awakened });
    }
  }, [awardRelicShards, broadcastHostMissionState, triggerStoryBeat]), handleDragonEggSpawned = React.useCallback(() => {
    let cur = $.current;
    $.current = { ...cur, dragonEggSpawned: true };
    Y((prev) => ({ ...prev, dragonEggSpawned: true }));
    if (cur.coopMode === "online" && fi.getIsHost()) {
      broadcastHostMissionState({ dragonSealed: true, dragonEggSpawned: true });
    }
  }, [broadcastHostMissionState]), handleDragonEggCollected = React.useCallback(() => {
    let cur = $.current;
    if (cur.dragonEggCollected) return;
    awardRelicShards(getLevelShardRewards(cur.selectedLevel).dragonEgg, { applyCoopBonus: true });
    let curArm = armoryRef.current;
    if (curArm.dragonEggState !== "hatched") {
      commitArmory({ ...curArm, dragonEggState: "egg" });
    }
    let awakened = MS(cur.selectedLevel, cur.relicsCollected, cur.defeatedCount, cur.bossDefeatedCount, cur.sealsLit, true, cur.missionObj);
    $.current = { ...cur, dragonEggSpawned: true, dragonEggCollected: true, portalAwakened: awakened };
    Y((prev) => ({ ...prev, dragonEggSpawned: true, dragonEggCollected: true, portalAwakened: MS(prev.selectedLevel, prev.relicsCollected, prev.defeatedCount, prev.bossDefeatedCount, prev.sealsLit, true, prev.missionObj) }));
    triggerStoryBeat("dragon_egg_claimed", { levelId: cur.selectedLevel, lv10DragonSealed: true });
    if (cur.coopMode === "online" && fi.getIsHost()) {
      broadcastHostMissionState({ dragonSealed: true, dragonEggSpawned: true, dragonEggCollected: true, portalAwakened: awakened });
    }
  }, [awardRelicShards, commitArmory, broadcastHostMissionState, triggerStoryBeat]), handleMissionStateUpdate = React.useCallback((rawSnap, immediate = false) => {
    let clean = sanitizeMissionSyncPayload(rawSnap);
    if (!clean) return;
    let cur = $.current;
    let awakened = MS(cur.selectedLevel, cur.relicsCollected, cur.defeatedCount, cur.bossDefeatedCount, cur.sealsLit, cur.dragonEggCollected, clean);
    $.current = { ...cur, missionObj: clean, portalAwakened: awakened };
    Y((prev) => ({
      ...prev,
      missionObj: clean,
      portalAwakened: MS(prev.selectedLevel, prev.relicsCollected, prev.defeatedCount, prev.bossDefeatedCount, prev.sealsLit, prev.dragonEggCollected, clean)
    }));
    if (awakened && !cur.portalAwakened && cur.status === "playing") {
      triggerStoryBeat("portal_awakened", { levelId: cur.selectedLevel });
    }
    if (cur.coopMode === "online" && fi.getIsHost() && !fi.isPlaceholderMode()) {
      broadcastHostMissionState({ missionObj: clean, portalAwakened: awakened, immediate });
    }
  }, [broadcastHostMissionState, triggerStoryBeat]), handleMissionFailed = React.useCallback((reason = "Inti Relik hancur!") => {
    let cur = $.current;
    if (cur.status !== "playing") return;
    if (cur.coopMode === "online") {
      if (fi.getIsHost() && !fi.isPlaceholderMode()) {
        let failedObj = cur.missionObj ? { ...cur.missionObj, state: MISSION_STATES.FAILED, coreHp: 0 } : null;
        $.current = { ...cur, missionObj: failedObj, missionFailReason: reason };
        Y((prev) => ({ ...prev, missionObj: failedObj, missionFailReason: reason }));
        broadcastHostMissionState({ missionObj: failedObj, status: "gameover", immediate: true });
      }
      return;
    }
    let failedObj = cur.missionObj ? { ...cur.missionObj, state: MISSION_STATES.FAILED, coreHp: 0 } : null;
    $.current = { ...cur, status: "gameover", missionObj: failedObj, missionFailReason: reason };
    Y((prev) => ({ ...prev, status: "gameover", missionObj: failedObj, missionFailReason: reason, eventBanner: reason }));
  }, [broadcastHostMissionState]), ae = React.useCallback(() => {
    let y = $.current;
    if (y.status !== "playing" || y.portalAwakened) return;
    let re = cn[y.selectedLevel], ve = re.bossName ?? "Boss Level", xe = Math.max(0, y.bossDefeatedCount - 1), Le = re.hasBoss ? xe >= re.bossTarget : false;
    $.current = { ...y, bossDefeatedCount: xe, bossDefeated: Le, portalAwakened: false }, e.current && window.clearTimeout(e.current), e.current = window.setTimeout(() => {
      Y((Lt) => ({ ...Lt, eventBanner: null }));
    }, 3400), Y((Lt) => {
      if (Lt.status !== "playing" || Lt.portalAwakened) return Lt;
      let na = Math.max(0, Lt.bossDefeatedCount - 1), Tt = cn[Lt.selectedLevel];
      return { ...Lt, bossDefeatedCount: na, bossDefeated: Tt.hasBoss ? na >= Tt.bossTarget : false, portalAwakened: false, eventBanner: `AWAS! ${ve} pulih kembali dengan HP penuh \u2014 selesaikan semua misi!` };
    });
    if (y.coopMode === "online" && fi.getIsHost()) {
      broadcastHostMissionState({ bossDefeatedCount: xe, portalAwakened: false });
    }
  }, [broadcastHostMissionState]), Ca = React.useCallback((y = 1) => {
    Se(`HP pulih +${y}!`), Y((re) => ({ ...re, health: Math.min(re.maxHealth, re.health + y) }));
  }, [Se]), ga = React.useCallback((y = 1) => {
    let re = $.current, ve = Math.max(1, Math.round(y));
    if (re.downed) return;
    re.coopMode === "online" && fi.send({ type: "coop:player_damaged", damage: ve }), Se(ve >= 140 ? `Serangan berat Penjaga! -${ve} HP` : `Terkena serangan! -${ve} HP`), Y((xe) => {
      if (xe.downed) return xe;
      let Le = Math.max(0, xe.health - ve), Lt = xe.coopMode === "online";
      return { ...xe, health: Le, downed: Lt && Le === 0 ? true : xe.downed, bleedoutSec: Lt && Le === 0 ? BLEEDOUT_DURATION_SEC : xe.bleedoutSec, reviveProgress: Lt && Le === 0 ? 0 : xe.reviveProgress, revivingCount: Lt && Le === 0 ? 0 : xe.revivingCount, status: !Lt && Le === 0 ? "gameover" : xe.status };
    });
  }, [Se]), ra = React.useCallback(() => {
    let y = $.current;
    if (y.status !== "playing") return;
    if (y.coopMode === "online") {
      if (fi.getIsHost() && !fi.isPlaceholderMode()) {
        broadcastHostMissionState({ portalAwakened: true, status: "victory" });
      } else {
        fi.send({ type: "coop:enter_portal" });
      }
      return;
    }
    let re = y.selectedLevel, ve = y.bestTimesByLevel[re], isNewRecord = ve === void 0 || y.elapsedSeconds < ve, xe = ve === void 0 ? y.elapsedSeconds : Math.min(ve, y.elapsedSeconds), Le = { ...y.bestTimesByLevel, [re]: xe }, isFirstClear = !y.completedLevels.includes(re), Lt = isFirstClear ? [...y.completedLevels, re] : y.completedLevels;
    let rw = getLevelShardRewards(re);
    let soloClearExtra = isFirstClear ? rw.firstClearBonus : (y.bossDefeatedCount > 0 ? (rw.replayBossBonus || 0) : 0);
    let roundShards = awardRelicShards(rw.victoryBase + soloClearExtra);
    $.current = { ...y, status: "victory", isNewRecordThisRun: isNewRecord, completedLevels: Lt, bestTimesByLevel: Le }, u3({ completedLevels: Lt, bestTimesByLevel: Le, selectedLevel: re, selectedChapter: getChapterByLevel(re).id }), Y((Fa) => Fa.status !== "playing" ? Fa : { ...Fa, status: "victory", isNewRecordThisRun: isNewRecord, completedLevels: Lt, bestTimesByLevel: Le, eventBanner: `${cn[re].chapterLabel} selesai! +${formatShards(roundShards)} Diamond${isFirstClear ? " (Bonus Pertama!)" : y.bossDefeatedCount > 0 ? " (Bonus Replay Boss!)" : ""}` });
    if (re % 10 === 0) {
      let nextSp = recordStoryBeatSeen(storyProgressRef.current, `chapter_${getChapterByLevel(re).id}_clear`, { levelId: re, chapterCleared: getChapterByLevel(re).id });
      storyProgressRef.current = nextSp;
      setStoryProgress(nextSp);
    }
    let na = 90 + re * 45, Tt = 45 + re * 25;
    W(y.selectedCharacter, y.selectedPet, na, Tt);
    recordDailyEvent("level_clear", 1);
    updatePlayerRecords((r0) => {
      let faster = y.elapsedSeconds > 1 && (r0.fastestClearSec === null || y.elapsedSeconds < r0.fastestClearSec);
      return {
        ...r0,
        soloClears: r0.soloClears + 1,
        fastestClearSec: faster ? Number(y.elapsedSeconds.toFixed(1)) : r0.fastestClearSec,
        fastestClearLevel: faster ? re : r0.fastestClearLevel
      };
    });
  }, [W, awardRelicShards, broadcastHostMissionState, recordDailyEvent, updatePlayerRecords]), Ze = React.useCallback((y) => {
    Y((re) => ({ ...re, elapsedSeconds: y.elapsedSeconds, mana: y.mana, maxMana: y.maxMana, dashCooldownRatio: y.dashCooldownRatio, weaponSkillCooldownRatio: y.weaponSkillCooldownRatio, skillCooldownRatio: y.skillCooldownRatio, shieldCooldownRatio: y.shieldCooldownRatio, aegisSecondsLeft: y.aegisSecondsLeft, aegisMaxSeconds: y.aegisMaxSeconds, shieldHp: y.shieldHp, shieldMaxHp: y.shieldMaxHp, shieldRatio: y.shieldRatio, petCooldownRatio: y.petCooldownRatio, attackCooldownRatio: y.attackCooldownRatio, attackChainStep: y.attackChainStep, comboCount: y.comboCount, comboTimerRatio: y.comboTimerRatio, ultiCharge: y.ultiCharge, ultiCooldownSec: y.ultiCooldownSec, ultiCooldownRatio: y.ultiCooldownRatio, sealsLit: y.sealsLit, sealTarget: y.sealTarget, dragonEggSpawned: y.dragonEggSpawned, dragonEggCollected: y.dragonEggCollected, missionObj: y.missionObj || re.missionObj, checkpointTotal: typeof y.checkpointTotal === "number" ? y.checkpointTotal : re.checkpointTotal, speedBoostActive: y.speedBoostActive, aegisShieldActive: y.aegisShieldActive, dragonFlightActive: y.dragonFlightActive, witchFlightActive: y.witchFlightActive, vaelUltiMode: y.vaelUltiMode, undeadCount: y.undeadCount, poisoned: y.poisoned, rooted: y.rooted, burned: y.burned, cursed: y.cursed, chilled: y.chilled, onIce: y.onIce, nearCampfire: y.nearCampfire, inBlizzard: y.inBlizzard, inSkyAltar: y.inSkyAltar, runeSwitchActivated: y.runeSwitchActivated, objectivePrompt: y.objectivePrompt, minimap: y.minimap, floatingPopups: y.floatingPopups, nearestTarget: y.nearestTarget }));
  }, []), onChangeCamSens = React.useCallback((val) => {
    let clamped = Math.max(0.5, Math.min(1.8, Math.round((Number(val) || 1) * 20) / 20));
    setCamSens(clamped);
    saveCameraSensitivity(clamped);
  }, []), Nt = React.useCallback((y, re) => {
    Y((ve) => ({ ...ve, webglLost: y, webglUnsupported: re }));
  }, []), It = React.useCallback((y) => {
    let cur = armoryRef.current;
    if (!cur.ownedWeapons.includes(y)) {
      let cost = WEAPON_SHOP_COSTS[y] ?? 0;
      Se(`${Vi[y]?.name || y} terkunci! Buka di Toko Relik (${formatShards(cost)} Diamond).`);
      return;
    }
    commitArmory({ ...cur, equippedWeapon: y });
    Y((re) => re.equippedWeapon === y ? re : { ...re, equippedWeapon: y }), Se(`Senjata terpasang: ${Vi[y].name}`);
  }, [Se, commitArmory]), zt = React.useCallback((y) => {
    MU(y), Y((re) => ({ ...re, vaelUltiMode: y })), Se(y === "dragon" ? "Ulti Vael: Mode Naga (Sembur Api) aktif!" : "Ulti Vael: Mode Tornado Api (Tanpa Naga) aktif!");
  }, [Se]), I = React.useCallback((y) => {
    yU(y), Y((re) => ({ ...re, graphicsQuality: y })), Se(`Kualitas Grafis: ${y === "low" ? "Hemat (Ringan)" : y === "medium" ? "Normal" : "Tinggi"}`);
  }, [Se]), R = React.useCallback((y) => {
    let re = String(y ?? "").slice(0, 18);
    g(re);
    try {
      localStorage.setItem(x3, re);
    } catch {
    }
  }, []), handleSavePlayerName = React.useCallback((raw) => {
    let clean = savePlayerName(raw);
    g(clean);
    setProfileReady(true);
    Se(`Profil aktif: ${clean}`);
  }, [Se]), me = React.useCallback(() => {
    closeAllBlockingModals();
    sealStatesRef.current = [false, false, false, false];
    checkpointsReachedRef.current = [];
    coopMatchSettledRef.current = false;
    if ($.current.coopMode === "online") {
      fi.restartLevel();
      return;
    }
    let y = s.characters[z.selectedCharacter], re = z.selectedPet === "none" ? null : s.pets[z.selectedPet], ve = bo(z.selectedCharacter, y), xe = cn[z.selectedLevel], eqHp = ve.maxHealth + (equipModsRef.current?.maxHealthBonus || 0);
    Y((Le) => ({ ...Le, status: "playing", charLevel: y.level, petLevel: re?.level || 0, earnedXpThisRun: 0, earnedCrystalsThisRun: 0, earnedShardsThisRun: 0, health: eqHp, maxHealth: eqHp, mana: 100, maxMana: 100, relicsCollected: 0, totalRelics: xe.relicTarget, collectedIds: [], defeatedCount: 0, bossDefeatedCount: 0, bossDefeated: false, sealsLit: 0, sealTarget: xe.sealTarget || 0, dragonEggSpawned: false, dragonEggCollected: false, missionObj: createDefaultMissionSnapshot(z.selectedLevel, xe), missionFailReason: null, checkpointsReached: [], checkpointTotal: 3, questPhase: QUEST_PHASES.ENTER_ZONE, portalAwakened: false, elapsedSeconds: 0, dashCooldownRatio: 0, weaponSkillCooldownRatio: 0, skillCooldownRatio: 0, shieldCooldownRatio: 0, aegisSecondsLeft: 0, aegisMaxSeconds: 0, shieldHp: 0, shieldMaxHp: 0, shieldRatio: 0, petCooldownRatio: 0, comboCount: 0, comboTimerRatio: 0, ultiCharge: 0, ultiCooldownSec: 0, ultiCooldownRatio: 0, attackCooldownRatio: 0, attackChainStep: 0, speedBoostActive: false, aegisShieldActive: false, dragonFlightActive: false, witchFlightActive: false, undeadCount: 0, poisoned: false, rooted: false, burned: false, cursed: false, chilled: false, onIce: false, nearCampfire: false, inBlizzard: false, inSkyAltar: false, downed: false, bleedoutSec: 0, nearbyDownedAlly: null, floatingPopups: [], eventBanner: null, storyBeat: null }));
    triggerStoryBeat(`enter_lv_${z.selectedLevel}`, { levelId: z.selectedLevel, silent: true });
    showQuickTip(getQuickStartTip(z.selectedLevel, false), 2400);
    window.requestAnimationFrame(() => {
      t.current?.restart();
    });
  }, [z.selectedCharacter, z.selectedPet, z.selectedLevel, s.characters, s.pets, closeAllBlockingModals, triggerStoryBeat, showQuickTip]), handleStartFromEquipment = React.useCallback(() => {
    setShowEquipment(false);
    setShowShop(false);
    let st = $.current.status;
    if (st === "menu") {
      fa();
    } else if (st === "briefing") {
      jt();
    } else if (st === "gameover" || st === "victory") {
      me();
    }
  }, [fa, jt, me]), ot = React.useCallback(() => {
    t.current?.resetCamera();
  }, []), He = React.useCallback(() => {
    t.current?.triggerAttack();
  }, []), ht = React.useCallback(() => {
    t.current?.triggerJump();
  }, []), xt = React.useCallback(() => {
    t.current?.triggerDash();
  }, []), ke = React.useCallback(() => {
    t.current?.triggerWeaponSkill();
  }, []), Ae = React.useCallback(() => {
    t.current?.triggerSkill();
  }, []), yt = React.useCallback(() => {
    t.current?.triggerShield();
  }, []), X = React.useCallback(() => {
    t.current?.triggerUlti();
  }, []), ne = React.useCallback(() => {
    Y((y) => ({ ...y, muted: !y.muted }));
  }, []), ue = React.useCallback(() => {
    n((y) => {
      let re = !y;
      return re || t.current?.setMoveInput(0, 0), O(re ? "joystick" : "desktopDock"), re;
    });
  }, []), $e = React.useCallback((y, re) => {
    t.current?.setMoveInput(y, re);
  }, []), Ve = React.useCallback(async () => {
    let y = document, re = document.documentElement;
    let isFs = !!(y.fullscreenElement || y.webkitFullscreenElement || y.mozFullScreenElement || y.msFullscreenElement);
    try {
      if (isFs) {
        if (y.exitFullscreen) await y.exitFullscreen();
        else if (y.webkitExitFullscreen) await y.webkitExitFullscreen();
        else if (y.mozCancelFullScreen) await y.mozCancelFullScreen();
        else if (y.msExitFullscreen) await y.msExitFullscreen();
        o(!!(y.fullscreenElement || y.webkitFullscreenElement || y.mozFullScreenElement || y.msFullscreenElement));
        return;
      }
      if (re.requestFullscreen) {
        try {
          await re.requestFullscreen({ navigationUI: "hide" });
        } catch (optErr) {
          if (optErr && optErr.name === "TypeError") await re.requestFullscreen();
          else throw optErr;
        }
        window.scrollTo(0, 1);
      } else if (re.webkitRequestFullscreen) {
        await re.webkitRequestFullscreen();
        window.scrollTo(0, 1);
      } else if (re.mozRequestFullScreen) {
        await re.mozRequestFullScreen();
        window.scrollTo(0, 1);
      } else if (re.msRequestFullscreen) {
        await re.msRequestFullscreen();
        window.scrollTo(0, 1);
      } else {
        Se("Browser ini tidak mendukung Full Screen otomatis \u2014 gunakan Tambah ke Layar Utama.");
      }
      o(!!(y.fullscreenElement || y.webkitFullscreenElement || y.mozFullScreenElement || y.msFullscreenElement));
    } catch {
      o(!!(y.fullscreenElement || y.webkitFullscreenElement || y.mozFullScreenElement || y.msFullscreenElement));
      Se("Mode Full Screen dibatasi oleh browser/perangkat ini.");
    }
  }, [Se]), he = React.useCallback(() => {
    let y = $.current.nearbyDownedAlly;
    !y || $.current.downed || fi.send({ type: "coop:revive_tick", targetPlayerId: y.id, dt: 0.25 });
  }, []);
  React.useEffect(() => {
    let y = (re) => {
      re.code === "KeyV" && $.current.coopMode === "online" && he();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [he]), React.useEffect(() => {
    fi.setEvents({
      onConnectionChange: (y) => E(y),
      onConnectionDetail: (detail) => setCoopStatusDetail(typeof detail === "string" ? detail : ""),
      onWelcome: (y) => te(y),
      onLatency: (y) => A(y),
      onError: (y) => H(y),
      onBanner: (y) => Se(y),
      onRoomState: (y) => {
        H(null), _(y);
        if (y?.matchMode) setCoopMatchMode(y.matchMode);
        if (y && (y.status === "lobby" || y.status === "duel_result" || $.current.status === "duel_result")) {
          Y((prev) => ({
            ...prev,
            selectedLevel: typeof y.levelId === "number" && y.levelId >= 1 && y.levelId <= MAX_LEVEL_ID ? y.levelId : prev.selectedLevel,
            coopPlayers: Array.isArray(y.players) ? y.players : prev.coopPlayers,
            duelRound: y.duelRound || prev.duelRound,
            duelScores: y.duelScores || prev.duelScores
          }));
        }
      },
      onRemoteAction: (pid, intent) => {
        t.current?.playRemoteAction?.(pid, intent);
      },
      onEnemyEvent: (evt) => {
        t.current?.applySyncedEnemyEvent?.(evt);
      },
      onHostEnemyHit: (hit) => {
        t.current?.applyHostEnemyHit?.(hit);
      },
      onHostRelicCollected: (rid) => {
        let rInfo = Ul.find((u0) => u0.id === rid);
        Be(rid, rInfo?.name || "Relik Kuno");
      },
      onHostSealLit: (sealId) => {
        t.current?.applyHostSealLit?.(sealId);
      },
      onHostDragonEggCollected: () => {
        t.current?.applyHostDragonEggCollected?.();
      },
      onHostCheckpointReached: (cpId) => {
        t.current?.applyHostCheckpointReached?.(cpId);
      },
      onHostMissionAction: (act) => {
        t.current?.applyHostMissionAction?.(act);
      },
      onHostPortalEnter: () => {
        let cur = $.current;
        if (cur.status !== "playing") return;
        let awakened = cur.portalAwakened || MS(cur.selectedLevel, cur.relicsCollected, cur.defeatedCount, cur.bossDefeatedCount, cur.sealsLit, cur.dragonEggCollected, cur.missionObj);
        if (awakened) {
          broadcastHostMissionState({ portalAwakened: true, status: "victory" });
        }
      },
      onMissionState: (ms) => {
        if (!ms || typeof ms !== "object") return;
        if (typeof ms.levelId === "number" && ms.levelId !== $.current.selectedLevel && $.current.coopMatchMode !== "duel1v1") return;
        if (Array.isArray(ms.sealStates) && ms.sealStates.length === 4) {
          sealStatesRef.current = ms.sealStates.map((b0) => Boolean(b0));
        }
        let isHostNow = fi.getIsHost();
        if (!isHostNow) {
          let prevCur = $.current;
          if (ms.missionObj) {
            t.current?.applyRemoteMissionState?.(ms.missionObj);
          }
          if (ms.dragonEggCollected && !prevCur.dragonEggCollected && armoryRef.current.dragonEggState !== "hatched") {
            commitArmory({ ...armoryRef.current, dragonEggState: "egg" });
          }
          let nextCps = Array.isArray(ms.checkpointsReached) ? ms.checkpointsReached.slice(0, 6) : prevCur.checkpointsReached;
          if (nextCps.length > (prevCur.checkpointsReached?.length || 0)) {
            checkpointsReachedRef.current = nextCps;
            let cpBeat = nextCps.length >= 3 ? "checkpoint_sanctum" : nextCps.length >= 2 ? "checkpoint_2" : "checkpoint_1";
            triggerStoryBeat(cpBeat, { levelId: prevCur.selectedLevel, checkpointDelta: 1 });
          }
          let nextSealsLit = typeof ms.sealsLit === "number" ? ms.sealsLit : prevCur.sealsLit;
          let nextEggSpawned = Boolean(ms.dragonEggSpawned || ms.dragonEggCollected);
          let nextEggCollected = Boolean(ms.dragonEggCollected);
          if (nextSealsLit > prevCur.sealsLit) {
            if (prevCur.selectedLevel === 20) {
              Se(nextSealsLit >= 3 ? "3 Katup aktif! Panas Kala Raksasa reda, serang habis!" : `Katup Kawah terbuka (${nextSealsLit}/3)!`);
              triggerStoryBeat(`lv20_valve_${Math.min(3, nextSealsLit)}`, { levelId: 20 });
            } else if (prevCur.selectedLevel === 30) {
              Se(nextSealsLit >= 3 ? "3 Mercusuar aktif! Tameng badai Baruna pecah, serang habis!" : `Mercusuar Arus menyala (${nextSealsLit}/3)!`);
              triggerStoryBeat(`lv30_beacon_${Math.min(3, nextSealsLit)}`, { levelId: 30 });
            } else if (prevCur.selectedLevel === 40) {
              Se(nextSealsLit >= 3 ? "3 Kristal aktif! Zirah es Sang Hyang Gletser pecah, serang habis!" : `Kristal Gletser aktif (${nextSealsLit}/3)!`);
              triggerStoryBeat(`lv40_crystal_${Math.min(3, nextSealsLit)}`, { levelId: 40 });
            } else if (prevCur.selectedLevel === 50) {
              Se(nextSealsLit >= 3 ? "3 Menara aktif! Arus angin Garuda Sakti reda, serang habis!" : `Menara Angin aktif (${nextSealsLit}/3)!`);
              triggerStoryBeat(`lv50_tower_${Math.min(3, nextSealsLit)}`, { levelId: 50 });
            } else {
              Se(nextSealsLit >= 4 ? "4 PENYEGEL AKTIF! Perisai Naga Iblis runtuh — kalahkan & segel sekarang!" : `Penyegel Sisi Arena menyala (${nextSealsLit}/4)!`);
              triggerStoryBeat(`lv10_seal_${Math.min(4, nextSealsLit)}`, { levelId: 10 });
            }
          } else if (nextEggSpawned && !prevCur.dragonEggSpawned) {
            Se("NAGA IBLIS TERSEGEL! Telur Naga terjatuh di tengah arena — segera ambil!");
            triggerStoryBeat("lv10_dragon_sealed", { levelId: 10, lv10DragonSealed: true });
          } else if (nextEggCollected && !prevCur.dragonEggCollected) {
            Se("Telur Naga berhasil diambil tim! Masuki Gerbang Suci untuk menyelesaikan Level 10!");
            triggerStoryBeat("dragon_egg_claimed", { levelId: 10, lv10DragonSealed: true });
          } else if (prevCur.selectedLevel === 20 && (ms.bossDefeatedCount || 0) > (prevCur.bossDefeatedCount || 0)) {
            triggerStoryBeat("lv20_kala_down", { levelId: 20 });
          } else if (prevCur.selectedLevel === 30 && (ms.bossDefeatedCount || 0) > (prevCur.bossDefeatedCount || 0)) {
            triggerStoryBeat("lv30_baruna_down", { levelId: 30 });
          } else if (prevCur.selectedLevel === 40 && (ms.bossDefeatedCount || 0) > (prevCur.bossDefeatedCount || 0)) {
            triggerStoryBeat("lv40_glacier_down", { levelId: 40 });
          } else if (prevCur.selectedLevel === 50 && (ms.bossDefeatedCount || 0) > (prevCur.bossDefeatedCount || 0)) {
            triggerStoryBeat("lv50_garuda_down", { levelId: 50 });
          } else if (ms.portalAwakened && !prevCur.portalAwakened) {
            triggerStoryBeat("portal_awakened", { levelId: prevCur.selectedLevel });
          }
          Y((Lt) => ({
            ...Lt,
            collectedIds: Array.isArray(ms.collectedRelics) ? ms.collectedRelics : Lt.collectedIds,
            relicsCollected: Array.isArray(ms.collectedRelics) ? ms.collectedRelics.length : Lt.relicsCollected,
            checkpointsReached: nextCps,
            questPhase: typeof ms.questPhase === "string" ? ms.questPhase : Lt.questPhase,
            sealsLit: nextSealsLit,
            dragonEggSpawned: nextEggSpawned,
            dragonEggCollected: nextEggCollected,
            missionObj: ms.missionObj || Lt.missionObj,
            defeatedCount: typeof ms.defeatedCount === "number" ? ms.defeatedCount : Lt.defeatedCount,
            bossDefeatedCount: typeof ms.bossDefeatedCount === "number" ? ms.bossDefeatedCount : Lt.bossDefeatedCount,
            bossDefeated: (ms.bossTarget || 0) > 0 ? (ms.bossDefeatedCount || 0) >= ms.bossTarget : Boolean(ms.dragonSealed || Lt.bossDefeated),
            portalAwakened: Boolean(ms.portalAwakened)
          }));
        }
        if (ms.status === "victory" || ms.status === "gameover") {
          settleCoopMatchOutcome(ms.status, ms);
        }
      },
      onPvpDamage: (evt) => {
        t.current?.applyPvpHitEffect?.(evt);
        if (evt.targetId === fi.getPlayerId() && !evt.blocked) {
          Y((prev) => ({ ...prev, health: Math.max(0, evt.targetHp) }));
        }
      },
      onDuelResult: (res) => {
        closeAllBlockingModals();
        let myId = fi.getPlayerId();
        let iWon = res.winnerId === myId;
        let dr = iWon ? DUEL_REWARDS.win : DUEL_REWARDS.lose;
        let nextStreak = iWon ? (playerRecordsRef.current?.duelStreak || 0) + 1 : 0;
        let streakExtra = iWon && nextStreak >= 2 ? Math.min(dr.maxStreakBonus || 240, (nextStreak - 1) * (dr.streakBonus || 60)) : 0;
        let gainedDuelShards = awardRelicShards(dr.shards + streakExtra);
        W($.current.selectedCharacter, $.current.selectedPet, dr.xp, dr.crystals);
        recordDailyEvent("duel_played", 1);
        updatePlayerRecords((r0) => {
          let calcStreak = iWon ? r0.duelStreak + 1 : 0;
          return {
            ...r0,
            duelPlayed: r0.duelPlayed + 1,
            duelWins: r0.duelWins + (iWon ? 1 : 0),
            duelStreak: calcStreak,
            bestDuelStreak: Math.max(r0.bestDuelStreak, calcStreak)
          };
        });
        let latestRoom = fi.getRoom();
        Y((prev) => ({
          ...prev,
          status: "duel_result",
          duelResult: res,
          duelRound: res.round || prev.duelRound,
          duelScores: res.scores || prev.duelScores,
          coopPlayers: Array.isArray(latestRoom?.players) ? latestRoom.players : prev.coopPlayers,
          eventBanner: iWon
            ? `MENANG DUEL! +${formatShards(gainedDuelShards)} Diamond${streakExtra > 0 ? ` (Streak ${nextStreak}x!)` : ""}`
            : `DUEL SELESAI · +${formatShards(gainedDuelShards)} Diamond · ${res.winnerName} menang!`
        }));
      },
      onGameStarted: (y, re, meta = null) => {
        closeAllBlockingModals();
        sealStatesRef.current = [false, false, false, false];
        checkpointsReachedRef.current = [];
        coopMatchSettledRef.current = false;
        H(null), _(y), k(re), x(false);
        let mMode = y.matchMode || "coop3";
        setCoopMatchMode(mMode);
        let ve = Math.max(1, Math.min(MAX_LEVEL_ID, Number(y.levelId) || 1)), xe = cn[ve] || cn[1], Le = $.current.selectedCharacter, Lt = $.current.selectedPet, na = c.current.characters[Le], Tt = Lt === "none" ? null : c.current.pets[Lt], Fa = bo(Le, na);
        let fullMaxHp = Fa.maxHealth + (equipModsRef.current?.maxHealthBonus || 0);
        let nextPatch = {
          status: "playing",
          selectedLevel: ve,
          charLevel: na.level,
          petLevel: Tt?.level || 0,
          earnedXpThisRun: 0,
          earnedCrystalsThisRun: 0,
          earnedShardsThisRun: 0,
          isNewRecordThisRun: false,
          health: fullMaxHp,
          maxHealth: fullMaxHp,
          mana: 100,
          maxMana: 100,
          aegisShieldActive: false,
          aegisSecondsLeft: 0,
          aegisMaxSeconds: 0,
          shieldHp: 0,
          shieldMaxHp: 0,
          shieldRatio: 0,
          attackCooldownRatio: 0,
          attackChainStep: 0,
          dashCooldownRatio: 0,
          weaponSkillCooldownRatio: 0,
          skillCooldownRatio: 0,
          shieldCooldownRatio: 0,
          petCooldownRatio: 0,
          comboCount: 0,
          comboTimerRatio: 0,
          ultiCharge: 0,
          ultiCooldownSec: 0,
          ultiCooldownRatio: 0,
          speedBoostActive: false,
          dragonFlightActive: false,
          witchFlightActive: false,
          undeadCount: 0,
          poisoned: false,
          rooted: false,
          burned: false,
          cursed: false,
          chilled: false,
          onIce: false,
          nearCampfire: false,
          inBlizzard: false,
          inSkyAltar: false,
          runeSwitchActivated: false,
          objectivePrompt: null,
          floatingPopups: [],
          relicsCollected: 0,
          totalRelics: mMode === "duel1v1" ? 0 : xe.relicTarget,
          collectedIds: [],
          defeatedCount: 0,
          bossDefeatedCount: 0,
          bossDefeated: false,
          sealsLit: 0,
          sealTarget: mMode === "duel1v1" ? 0 : (xe.sealTarget || 0),
          dragonEggSpawned: false,
          dragonEggCollected: false,
          missionObj: mMode === "duel1v1" ? null : (re?.missionObj || createDefaultMissionSnapshot(ve, xe)),
          missionFailReason: null,
          checkpointsReached: [],
          checkpointTotal: mMode === "duel1v1" ? 0 : 3,
          questPhase: mMode === "duel1v1" ? QUEST_PHASES.DUEL : QUEST_PHASES.ENTER_ZONE,
          storyBeat: null,
          quickTip: null,
          portalAwakened: false,
          elapsedSeconds: 0,
          coopMode: "online",
          coopMatchMode: mMode,
          coopRoomCode: y.code,
          coopPlayers: re.players,
          duelResult: null,
          duelRound: y.duelRound || 1,
          duelScores: y.duelScores || {},
          downed: false,
          bleedoutSec: 0,
          reviveProgress: 0,
          revivingCount: 0,
          nearbyDownedAlly: null,
          eventBanner: null
        };
        $.current = { ...$.current, ...nextPatch };
        Y((Ua) => ({ ...Ua, ...nextPatch }));
        if (mMode !== "duel1v1") {
          triggerStoryBeat(`enter_lv_${ve}`, { levelId: ve, silent: true });
        }
        showQuickTip(getQuickStartTip(ve, mMode === "duel1v1"), 2500);
        window.requestAnimationFrame(() => {
          t.current?.restart(ve);
        });
      },
      onPlayerRevived: (evt) => {
        if (!evt) return;
        let isLocal = evt.targetId === fi.getPlayerId();
        t.current?.playReviveBurst?.(evt.x, evt.y, evt.z, isLocal);
        if (isLocal) {
          Y((prev) => ({
            ...prev,
            downed: false,
            bleedoutSec: 0,
            reviveProgress: 0,
            revivingCount: 0,
            health: typeof evt.hp === "number" ? Math.max(1, Math.min(prev.maxHealth, Math.round(evt.hp))) : Math.max(150, Math.round(prev.maxHealth * 0.8))
          }));
        }
      },
      onSnapshot: (y) => {
        if (y && typeof y.levelId === "number" && y.levelId !== $.current.selectedLevel) {
          return;
        }
        k(y);
        let re = fi.getPlayerId(), ve = y.players.find((Lt) => Lt.id === re) ?? null, xe = ve && !ve.downed && y.matchMode !== "duel1v1" ? y.players.find((Lt) => Lt.id !== re && Lt.connected && Lt.downed && Math.hypot(Lt.x - ve.x, Lt.z - ve.z) <= REVIVE_CIRCLE_RADIUS + 0.4) ?? null : null, Le = $.current.status;
        if (y.matchMode === "duel1v1") {
          if (Le === "duel_result") return;
          Y((Lt) => ({
            ...Lt,
            coopPlayers: y.players,
            duelRound: y.duelRound || Lt.duelRound,
            duelScores: y.duelScores || Lt.duelScores,
            health: ve ? ve.hp : Lt.health
          }));
          return;
        }
        if ((y.status === "victory" || y.status === "gameover") && Le === "playing") {
          settleCoopMatchOutcome(y.status, y);
          return;
        }
        if (y.mode === "placeholder") {
          Y((Lt) => ({ ...Lt, coopPlayers: y.players }));
          return;
        }
        let isHostNow = fi.getIsHost();
        if (isHostNow) {
          let wasDownedLocal = Boolean($.current.downed);
          let nowDownedLocal = ve ? Boolean(ve.downed) : wasDownedLocal;
          if (wasDownedLocal && !nowDownedLocal && ve) {
            t.current?.playReviveBurst?.(ve.x, ve.y, ve.z, true);
          }
          Y((Lt) => ({
            ...Lt,
            coopPlayers: y.players,
            nearbyDownedAlly: xe,
            downed: ve ? Boolean(ve.downed) : Lt.downed,
            bleedoutSec: ve ? (ve.bleedoutSec || 0) : Lt.bleedoutSec,
            reviveProgress: ve ? (ve.reviveProgress || 0) : Lt.reviveProgress,
            revivingCount: ve ? (ve.revivingCount || 0) : Lt.revivingCount,
            health: ve && (ve.downed || wasDownedLocal) ? ve.hp : Lt.health
          }));
        } else {
          if (y.dragonEggCollected && !$.current.dragonEggCollected && armoryRef.current.dragonEggState !== "hatched") {
            commitArmory({ ...armoryRef.current, dragonEggState: "egg" });
          }
          let snapSealsLit = typeof y.sealsLit === "number" ? y.sealsLit : $.current.sealsLit;
          let snapEggSpawned = Boolean(y.dragonEggSpawned || y.dragonEggCollected);
          let snapEggCollected = Boolean(y.dragonEggCollected);
          let snapCheckpoints = Array.isArray(y.checkpointsReached) ? y.checkpointsReached.slice(0, 6) : $.current.checkpointsReached;
          checkpointsReachedRef.current = snapCheckpoints;
          let wasDownedGuest = Boolean($.current.downed);
          let nowDownedGuest = ve ? Boolean(ve.downed) : wasDownedGuest;
          if (wasDownedGuest && !nowDownedGuest && ve) {
            t.current?.playReviveBurst?.(ve.x, ve.y, ve.z, true);
          }
          Y((Lt) => ({
            ...Lt,
            collectedIds: y.collectedRelics,
            relicsCollected: y.collectedRelics.length,
            checkpointsReached: snapCheckpoints,
            questPhase: typeof y.questPhase === "string" ? y.questPhase : Lt.questPhase,
            sealsLit: snapSealsLit,
            dragonEggSpawned: snapEggSpawned,
            dragonEggCollected: snapEggCollected,
            defeatedCount: y.defeatedCount,
            bossDefeatedCount: y.bossDefeatedCount,
            bossDefeated: y.bossTarget > 0 ? y.bossDefeatedCount >= y.bossTarget : Boolean(y.dragonSealed),
            portalAwakened: y.portalAwakened,
            coopPlayers: y.players,
            health: ve ? ve.hp : Lt.health,
            downed: ve ? Boolean(ve.downed) : Lt.downed,
            bleedoutSec: ve ? (ve.bleedoutSec || 0) : Lt.bleedoutSec,
            reviveProgress: ve ? (ve.reviveProgress || 0) : Lt.reviveProgress,
            revivingCount: ve ? (ve.revivingCount || 0) : Lt.revivingCount,
            nearbyDownedAlly: xe
          }));
        }
      }
    });
  }, [W, Se, awardRelicShards, Be, commitArmory, closeAllBlockingModals, broadcastHostMissionState, settleCoopMatchOutcome, recordDailyEvent, updatePlayerRecords, triggerStoryBeat, showQuickTip]);
  // Auto-join room if opened via invite link (?room=KODE&mode=coop3|duel1v1)
  React.useEffect(() => {
    let invite = parseRoomInviteFromUrl();
    if (!invite) return;
    setProfileReady(true);
    setSelectedMode("mabar");
    setCoopMatchMode(invite.mode);
    H(null);
    x(true);
    let cur = $.current;
    let initName = vU() || "Petualang";
    g(initName);
    fi.joinRoom({
      code: invite.roomCode,
      matchMode: invite.mode,
      playerName: initName,
      characterId: cur.selectedCharacter,
      weaponId: cur.equippedWeapon,
      petId: cur.selectedPet,
      equipped: armoryRef.current.equipped,
      charLevel: cur.charLevel,
      maxHp: cur.maxHealth
    });
    clearRoomInviteFromUrl();
  }, []);
  let lastSyncedLoadoutKeyRef = React.useRef("");
  React.useEffect(() => {
    if (!b?.code) {
      lastSyncedLoadoutKeyRef.current = "";
      return;
    }
    let totalMaxHp = ie.maxHealth;
    let eq = armory.equipped || {};
    let key = `${b.code}|${z.selectedCharacter}|${z.equippedWeapon}|${z.selectedPet}|${eq.weapon || ""}|${eq.cloak || ""}|${eq.artifact || ""}|${z.charLevel}|${totalMaxHp}`;
    if (lastSyncedLoadoutKeyRef.current === key) return;
    lastSyncedLoadoutKeyRef.current = key;
    fi.selectLoadout({
      characterId: z.selectedCharacter,
      weaponId: z.equippedWeapon,
      petId: z.selectedPet,
      equipped: eq,
      charLevel: z.charLevel,
      maxHp: totalMaxHp
    });
  }, [b?.code, z.selectedCharacter, z.equippedWeapon, z.selectedPet, z.charLevel, ie.maxHealth, armory.equipped?.weapon, armory.equipped?.cloak, armory.equipped?.artifact]);
  let At = React.useCallback((y) => {
    $.current.coopMode === "online" && fi.updateLocalPlayerTransform({ ...y, hp: $.current.health, maxHp: $.current.maxHealth, mana: $.current.mana });
  }, []), Ft = React.useCallback((y) => {
    $.current.coopMode === "online" && fi.send({ type: "coop:action", intent: y });
  }, []), lt = React.useCallback((y, re, dirX = 0, dirZ = 0, knockback = 5) => {
    $.current.coopMode === "online" && fi.send({ type: "coop:hit_enemy", enemyIdx: y, damage: re, dirX, dirZ, knockback });
  }, []), aa = React.useCallback((y) => {
    $.current.coopMode === "online" && fi.send({ type: "coop:destroy_obstacle", obstacleId: y });
  }, []), handleCoopPvpHit = React.useCallback((hit) => {
    $.current.coopMode === "online" && $.current.coopMatchMode === "duel1v1" && fi.sendPvpHit(hit);
  }, []), handleCoopSealLit = React.useCallback((sealId) => {
    $.current.coopMode === "online" && fi.send({ type: "coop:seal_lit", sealId });
  }, []), handleCoopCollectDragonEgg = React.useCallback(() => {
    $.current.coopMode === "online" && fi.send({ type: "coop:collect_dragon_egg" });
  }, []), handleCoopCheckpointReached = React.useCallback((cpId) => {
    $.current.coopMode === "online" && fi.send({ type: "coop:checkpoint_reached", checkpointId: cpId });
  }, []), handleCoopMissionAction = React.useCallback((act) => {
    $.current.coopMode === "online" && fi.sendMissionAction(act);
  }, []), handleCoopSyncHostWorld = React.useCallback((compactEnemies) => {
    if ($.current.coopMode !== "online" || !fi.getIsHost()) return;
    let cur = $.current;
    let lvCfg = cn[cur.selectedLevel];
    let qm = computeQuestMachineState({
      status: cur.status === "victory" || cur.status === "gameover" ? cur.status : "playing",
      coopMode: cur.coopMode,
      matchMode: cur.coopMatchMode,
      levelId: cur.selectedLevel,
      relicsCollected: cur.relicsCollected,
      defeatedCount: cur.defeatedCount,
      bossDefeatedCount: cur.bossDefeatedCount,
      sealsLit: cur.sealsLit,
      dragonEggCollected: cur.dragonEggCollected,
      missionObj: cur.missionObj,
      checkpointsReachedCount: checkpointsReachedRef.current.length,
      checkpointTotal: cur.checkpointTotal || 3,
      runeSwitchActivated: cur.runeSwitchActivated,
      portalAwakened: cur.portalAwakened
    });
    fi.updateHostWorldState({
      enemies: compactEnemies,
      collectedRelics: cur.collectedIds,
      sealStates: sealStatesRef.current,
      sealsLit: cur.sealsLit,
      checkpointsReached: checkpointsReachedRef.current,
      questPhase: qm.phase,
      dragonSealed: Boolean(cur.bossDefeated && cur.selectedLevel === 10),
      dragonEggSpawned: Boolean(cur.dragonEggSpawned),
      dragonEggCollected: Boolean(cur.dragonEggCollected),
      defeatedCount: cur.defeatedCount,
      bossDefeatedCount: cur.bossDefeatedCount,
      bossTarget: lvCfg?.bossTarget || 0,
      portalAwakened: cur.portalAwakened,
      missionObj: cur.missionObj,
      status: cur.status === "victory" || cur.status === "gameover" ? cur.status : "playing"
    });
  }, []), handleCoopEnemyEvent = React.useCallback((evt) => {
    $.current.coopMode === "online" && fi.getIsHost() && fi.sendEnemyEvent(evt);
  }, []), handleRematch = React.useCallback(() => {
    if ($.current.coopMode === "online") {
      fi.requestRematch();
    }
  }, []), questMachine = React.useMemo(() => computeQuestMachineState({
    status: z.status,
    coopMode: z.coopMode,
    matchMode: z.coopMatchMode,
    levelId: z.selectedLevel,
    relicsCollected: z.relicsCollected,
    defeatedCount: z.defeatedCount,
    bossDefeatedCount: z.bossDefeatedCount,
    sealsLit: z.sealsLit,
    dragonEggCollected: z.dragonEggCollected,
    missionObj: z.missionObj,
    checkpointsReachedCount: Array.isArray(z.checkpointsReached) ? z.checkpointsReached.length : 0,
    checkpointTotal: z.checkpointTotal || 0,
    runeSwitchActivated: z.runeSwitchActivated,
    portalAwakened: z.portalAwakened
  }), [z.status, z.coopMode, z.coopMatchMode, z.selectedLevel, z.relicsCollected, z.defeatedCount, z.bossDefeatedCount, z.sealsLit, z.dragonEggCollected, z.missionObj, z.checkpointsReached, z.checkpointTotal, z.runeSwitchActivated, z.portalAwakened]), Yt = questMachine.steps;
  return (0, $r.jsxs)("main", { className: "relative w-full h-full overflow-hidden bg-[#0b0e14]", children: [(0, $r.jsx)(ZL, { status: z.status, paused: p || m || w || showEquipment || showShop || showMissionsModal || showBackupModal, selectedCharacter: z.selectedCharacter, selectedPet: z.selectedPet, selectedLevel: z.selectedLevel, equippedWeapon: z.equippedWeapon, equipmentVisuals: equipMods.visuals, vaelUltiMode: z.vaelUltiMode, charStats: ie, petStats: de, portalAwakened: z.portalAwakened, bossDefeated: z.bossDefeated, needsHeal: z.health < z.maxHealth, muted: z.muted, graphicsQuality: z.graphicsQuality, cameraSensitivity: camSens, coopMode: z.coopMode, coopMatchMode: z.coopMatchMode, isCoopHost: fi.getIsHost(), coopSnapshot: N, localCoopPlayerId: V, downed: z.downed, onRelicCollected: Be, onEnemyDefeated: ha, onBossRespawned: ae, onHealPickup: Ca, onDamageTaken: ga, onPortalReached: ra, onEventMessage: Se, onBossTacticalCue: showBossTacticalCue, onTickHud: Ze, onWebglStateChange: Nt, onPlayerMoveSync: At, onCoopActionIntent: Ft, onCoopHitEnemy: lt, onCoopDestroyObstacle: aa, onCoopPvpHit: handleCoopPvpHit, onCoopSyncHostWorld: handleCoopSyncHostWorld, onCoopEnemyEvent: handleCoopEnemyEvent, onCoopSealLit: handleCoopSealLit, onCoopCollectDragonEgg: handleCoopCollectDragonEgg, onCoopCheckpointReached: handleCoopCheckpointReached, onCheckpointReached: handleCheckpointReached, onArenaSealLit: handleArenaSealLit, onDragonEggSpawned: handleDragonEggSpawned, onDragonEggCollected: handleDragonEggCollected, onMissionStateUpdate: handleMissionStateUpdate, onMissionFailed: handleMissionFailed, onCoopMissionAction: handleCoopMissionAction, controlsRef: t }), z.status === "menu" && !p && (0, $r.jsx)(o3, { playerName: d, profileReady, selectedMode, selectedCharacter: z.selectedCharacter, selectedPet: z.selectedPet, selectedLevel: z.selectedLevel, equippedWeapon: z.equippedWeapon, vaelUltiMode: z.vaelUltiMode, completedLevels: z.completedLevels, bestTimesByLevel: z.bestTimesByLevel, progression: s, armory, equipMods, graphicsQuality: z.graphicsQuality, cameraSensitivity: camSens, muted: z.muted, isFullscreen: i, eventBanner: z.eventBanner, unclaimedMissionsCount, achievementBadges, onSavePlayerName: handleSavePlayerName, onSelectMode: setSelectedMode, onSelectCharacter: pe, onSelectPet: fe, onSelectLevel: Re, onSelectWeapon: It, onSelectVaelUltiMode: zt, onChangeGraphicsQuality: I, onChangeCameraSensitivity: onChangeCamSens, onOpenCoopLobby: () => {
    H(null), x(true), fi.connect();
  }, onStartGame: fa, onOpenEquipmentModal: () => {
    setShowShop(false), setShowEquipment(true);
  }, onOpenShopModal: (tab) => openShopAt(typeof tab === "string" ? tab : "character"), onOpenUpgradeModal: () => M(true), onOpenMissionsModal: () => setShowMissionsModal(true), onOpenBackupModal: () => setShowBackupModal(true), onOpenUiEditor: () => f(true), onToggleMute: ne, onToggleFullscreen: Ve }), a && (0, $r.jsx)(n3, { hud: z, uiLayout: u, isEditingUi: p, selectedWidget: se, onWidgetDragStart: rt, onMoveInput: $e, onAttack: He, onJump: ht, onDash: xt, onWeaponSkill: ke, onSkill: Ae, onShield: yt, onUlti: X }), (0, $r.jsx)(t3, { hud: z, quests: Yt, questMachine, touchMode: a, isFullscreen: i, uiLayout: u, isEditingUi: p, selectedWidget: se, localCoopPlayerId: V, isCoopHost: fi.getIsHost(), coopConnectionStatus: S, cameraSensitivity: camSens, quickGuideDismissed, onDismissQuickGuide: handleDismissQuickGuide, playerName: d, onChangeCameraSensitivity: onChangeCamSens, onWidgetDragStart: rt, onOpenUiEditor: () => f(true), onOpenUpgradeModal: () => M(true), onOpenEquipmentModal: () => {
    setShowShop(false), setShowEquipment(true);
  }, onOpenShopModal: () => openShopAt("character"), onToggleTouchMode: ue, onToggleFullscreen: Ve, onSelectVaelUltiMode: zt, onChangeGraphicsQuality: I, onReviveAlly: he, onInteract: () => t.current?.triggerInteract?.(), onBeginFromBriefing: jt, onRestart: me, onRematch: handleRematch, onReturnToMenu: ze, onNextLevel: at, onResetCamera: ot, onAttack: He, onJump: ht, onDash: xt, onWeaponSkill: ke, onSkill: Ae, onShield: yt, onUlti: X, onToggleMute: ne }), p && (0, $r.jsx)(s3, { layout: u, touchMode: a, selectedWidget: se, onSelectWidget: O, onChangeWidget: Wt, onApplyPreset: Qt, onResetAll: () => h(() => Object.fromEntries(Object.entries(zl).map(([k, v]) => [k, { ...v }]))), onToggleTouchPreview: ue, onClose: () => f(false), dragStateRef: Z }), m && (0, $r.jsx)(l3, { progression: s, armory, selectedCharacter: z.selectedCharacter, selectedPet: z.selectedPet, onSelectCharacter: pe, onSelectPet: fe, onOpenShopTab: openShopAt, onTrainCharacter: K, onUpgradeCharacter: Pe, onResetCharacterUpgrades: Ue, onTrainPet: ee, onUpgradePet: Ge, onResetPetUpgrades: nt, onClose: () => M(false) }), showEquipment && (0, $r.jsx)(EquipmentModal, { armory, equipMods, selectedCharacter: z.selectedCharacter, equippedWeapon: z.equippedWeapon, selectedPet: z.selectedPet, vaelUltiMode: z.vaelUltiMode, graphicsQuality: z.graphicsQuality, gameStatus: z.status, onSelectCharacter: pe, onSelectPet: fe, onSelectWeapon: It, onSelectVaelUltiMode: zt, onEquipItem: handleEquipItem, onBuyItem: handleBuyEquipmentItem, onHatchDragonEgg: handleHatchDragonEgg, onOpenShop: (tab) => openShopAt(typeof tab === "string" ? tab : "equipment"), onStartExpedition: handleStartFromEquipment, onClose: () => setShowEquipment(false) }), showShop && (0, $r.jsx)(ShopModal, { armory, initialTab: shopInitialTab, selectedCharacter: z.selectedCharacter, selectedPet: z.selectedPet, equippedWeapon: z.equippedWeapon, feedback: shopFeedback, onSelectPet: fe, onBuyUnlock: handleBuyUnlock, onBuyItem: handleBuyEquipmentItem, onEquipItem: handleEquipItem, onBuyPassive: handleBuyPassiveUpgrade, onHatchDragonEgg: handleHatchDragonEgg, onOpenEquipment: () => {
    setShowShop(false), setShowEquipment(true);
  }, onClose: () => setShowShop(false) }), showMissionsModal && (0, $r.jsx)(MissionsRecordsModal, { dailyMissions, playerRecords, badges: achievementBadges, onClaimMission: handleClaimDailyMission, onClose: () => setShowMissionsModal(false) }), showBackupModal && (0, $r.jsx)(SaveBackupModal, { onExportCode: handleExportSaveCode, onImportCode: handleImportSaveCode, onSafeReset: handleSafeResetSave, onClose: () => setShowBackupModal(false) }), (0, $r.jsx)(a3, { open: w, playerName: d, onChangePlayerName: R, selectedCharacter: z.selectedCharacter, selectedWeapon: z.equippedWeapon, selectedPet: z.selectedPet, selectedLevel: z.selectedLevel, completedLevels: z.completedLevels, armory, equipMods, progression: s, onSelectCharacter: pe, onSelectWeapon: It, onSelectPet: fe, onEquipItem: handleEquipItem, matchMode: coopMatchMode, onChangeMatchMode: (nextMode) => {
    setCoopMatchMode(nextMode);
    if (b && fi.getIsHost()) fi.setRoomMode(nextMode);
  }, connectionStatus: S, connectionDetail: coopStatusDetail, latencyMs: C, room: b, localPlayerId: V, errorMessage: q, onCreateRoom: (modeArg) => {
    let m0 = typeof modeArg === "string" ? modeArg : coopMatchMode;
    setCoopMatchMode(m0);
    let totalMaxHp = ie.maxHealth + (equipMods?.maxHealthBonus || 0);
    H(null), fi.createRoom({ matchMode: m0, playerName: d, characterId: z.selectedCharacter, weaponId: z.equippedWeapon, petId: z.selectedPet, equipped: armory.equipped, charLevel: z.charLevel, maxHp: totalMaxHp, levelId: z.selectedLevel });
  }, onCreatePlaceholderRoom: () => {
    let totalMaxHp = ie.maxHealth + (equipMods?.maxHealthBonus || 0);
    H(null), fi.createPlaceholderRoom({ name: d, characterId: z.selectedCharacter, weaponId: z.equippedWeapon, petId: z.selectedPet, equipped: armory.equipped, level: z.charLevel, maxHp: totalMaxHp, levelId: z.selectedLevel });
  }, onJoinRoom: (y) => {
    let totalMaxHp = ie.maxHealth + (equipMods?.maxHealthBonus || 0);
    H(null), fi.joinRoom({ code: y, matchMode: coopMatchMode, playerName: d, characterId: z.selectedCharacter, weaponId: z.equippedWeapon, petId: z.selectedPet, equipped: armory.equipped, charLevel: z.charLevel, maxHp: totalMaxHp });
  }, onCancelConnection: () => {
    fi.cancelConnection(), H(null), setCoopStatusDetail(""), _(null), k(null);
  }, onToggleReady: (y) => fi.setReady(y), onChangeRoomLevel: (y) => {
    let totalMaxHp = ie.maxHealth + (equipMods?.maxHealthBonus || 0);
    fi.selectLoadout({ characterId: z.selectedCharacter, weaponId: z.equippedWeapon, petId: z.selectedPet, equipped: armory.equipped, charLevel: z.charLevel, maxHp: totalMaxHp, levelId: y });
  }, onStartMatch: () => fi.startGame(), onLeaveRoom: () => {
    fi.leaveRoom(), H(null), setCoopStatusDetail(""), _(null), k(null);
  }, onClose: () => {
    if (fi.getStatus() === "connecting" || fi.getStatus() === "reconnecting") {
      fi.cancelConnection();
    }
    H(null), setCoopStatusDetail(""), x(false);
  } })] });
}
var v3 = jsxRuntime;
createRoot(document.getElementById("root")).render((0, v3.jsx)(SS, {}));
