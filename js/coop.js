import * as PeerMod from "peerjs";
import { COOP_COLOR_PRESETS, animatePlayerCharacter, syncWeaponAugmentPlacement } from "./player.js";
import { applyHeroSkin, applyPetSkin, PL as createDragonMount, createReviveHealCircle } from "./entities.js";
import { EQUIPMENT_ITEMS, getEquipmentModifiers, sanitizeMissionSyncPayload } from "./data.js";

const DEFAULT_PEER_PREFIX = "ekspedisi-relik-3d-v1-";
const SNAPSHOT_INTERVAL_MS = 66; // ~15 Hz mobile-friendly throttled WebRTC sync
const HEARTBEAT_INTERVAL_MS = 3000;
const REVIVE_CIRCLE_RADIUS = 3.6;
const BLEEDOUT_DURATION_SEC = 25;
const SUMMON_KINDS_LIST = ["g", "t", "u", "f", "v", "b"];
const ALLOWED_ACTION_SLOTS = new Set(["attack", "weapon_skill", "skill", "shield", "ulti", "pet", "dash"]);
const PLAYER_SLOT_COLORS = [
  COOP_COLOR_PRESETS.player1,
  COOP_COLOR_PRESETS.player2,
  {
    accentHex: "#fbbf24",
    cloakHex: "#92400e",
    crystalHex: "#fde047",
    armorTintHex: "#27272a"
  }
];
const DUEL_ENEMY_COLOR = {
  accentHex: "#f43f5e",
  cloakHex: "#881337",
  crystalHex: "#fb7185",
  armorTintHex: "#1f1722"
};

const HOST_CREATE_TIMEOUT_MS = 14000;
const JOIN_TIMEOUT_MS = 14000;
const RECONNECT_TIMEOUT_MS = 9000;
const JOIN_P2P_RETRY_MS = 6200;
const JOIN_HANDSHAKE_INTERVAL_MS = 1200;

const PEER_ICE_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" },
    { urls: "stun:stun3.l.google.com:19302" },
    { urls: "stun:stun4.l.google.com:19302" },
    { urls: "stun:stun.cloudflare.com:3478" },
    { urls: "stun:global.stun.twilio.com:3478" }
  ],
  iceCandidatePoolSize: 4
};

function buildPeerOptions() {
  return {
    host: "0.peerjs.com",
    port: 443,
    path: "/",
    secure: true,
    pingInterval: 5000,
    config: PEER_ICE_CONFIG,
    debug: 0
  };
}

let _peerCtorOverride = null;

function resolvePeerConstructor() {
  if (_peerCtorOverride) return _peerCtorOverride;
  return (
    PeerMod?.Peer ||
    PeerMod?.default?.Peer ||
    (typeof PeerMod?.default === "function" ? PeerMod.default : null) ||
    (typeof globalThis !== "undefined" && typeof globalThis.Peer === "function" ? globalThis.Peer : null)
  );
}

function setPeerCtorForTest(ctor) {
  _peerCtorOverride = ctor || null;
}

function round2(n) {
  const v = Number(n);
  return Number.isFinite(v) ? Math.round(v * 100) / 100 : 0;
}

function sanitizePlayerName(raw) {
  const clean = String(raw ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, 18);
  return clean || "Petualang";
}

function sanitizeRoomCode(raw) {
  const str = String(raw ?? "").trim();
  if (!str) return "";
  const urlMatch = str.match(/[?&]room=([A-Za-z0-9_-]+)/i);
  const candidate = urlMatch && urlMatch[1] ? urlMatch[1] : str;
  return candidate
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 8);
}

function isValidRoomCode(code) {
  return /^[A-Z0-9]{4,8}$/.test(String(code || ""));
}

function normalizeMatchMode(raw) {
  return raw === "duel1v1" ? "duel1v1" : "coop3";
}

function generateRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "RL";
  for (let i = 0; i < 4; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

function makeRoomPeerId(code) {
  const clean = sanitizeRoomCode(code);
  return `${DEFAULT_PEER_PREFIX}${clean}`;
}

const PUBLIC_APP_BASE_URL = "https://syxptraa.github.io/ekspedisi-relik-3d/";

function buildRoomInviteUrl(code, mode = "coop3") {
  const cleanCode = sanitizeRoomCode(code);
  const cleanMode = normalizeMatchMode(mode);
  if (!cleanCode) return "";
  return `${PUBLIC_APP_BASE_URL}?room=${encodeURIComponent(cleanCode)}&mode=${encodeURIComponent(cleanMode)}`;
}

function parseRoomInviteFromUrl(searchStr) {
  try {
    const rawSearch = typeof searchStr === "string"
      ? searchStr
      : (typeof window !== "undefined" && window.location ? window.location.search : "");
    if (!rawSearch) return null;
    const params = new URLSearchParams(rawSearch);
    const roomCode = sanitizeRoomCode(params.get("room") || "");
    if (roomCode.length < 4) return null;
    const mode = normalizeMatchMode(params.get("mode") || "coop3");
    return { roomCode, mode };
  } catch {
    return null;
  }
}

function clearRoomInviteFromUrl() {
  try {
    if (typeof window === "undefined" || !window.history || !window.location) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.has("room") && !url.searchParams.has("mode")) return;
    url.searchParams.delete("room");
    url.searchParams.delete("mode");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  } catch {
    // Ignore history restrictions in sandboxed iframes
  }
}

const ALLOWED_ACTION_KINDS = new Set([
  "attack",
  "dash",
  "weapon_skill",
  "skill",
  "shield",
  "shield_break",
  "ulti",
  "pet_attack"
]);
const ALLOWED_ENEMY_EVENT_KINDS = new Set(["hz", "mn", "tg", "sk", "wv", "st"]);
const ALLOWED_HAZARD_KINDS = new Set(["meteor", "inferno", "frost", "root", "poison", "abyss", "aether", "vortex", "tidal", "wind"]);
const ALLOWED_WAVE_KINDS = new Set(["ring", "sweep", "vortex", "wind_pillar"]);
const ALLOWED_MINION_KINDS = new Set(["snake", "imp", "sprout_golem", "drakeling"]);
const ALLOWED_FLIGHT_KINDS = new Set(["none", "dragon", "witch"]);
const ALLOWED_SUMMON_KINDS = new Set(SUMMON_KINDS_LIST);
const _collectedRelicSetPool = new Set();

function generateSessionId(code) {
  return `${sanitizeRoomCode(code) || "RL"}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function sanitizeSummons(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return [];
  const out = [];
  for (let i = 0; i < raw.length && out.length < 10; i++) {
    const s = raw[i];
    if (!s || typeof s !== "object" || typeof s.k !== "string" || !ALLOWED_SUMMON_KINDS.has(s.k)) continue;
    out.push({
      k: s.k,
      x: round2(clampNum(s.x, -120, 120, 0)),
      y: round2(clampNum(s.y, -20, 60, 0)),
      z: round2(clampNum(s.z, -120, 120, 0)),
      yaw: round2(clampNum(s.yaw, -12.6, 12.6, 0)),
      s: round2(clampNum(s.s, 0.4, 2.5, 1))
    });
  }
  return out;
}

function isFiniteNum(v) {
  return typeof v === "number" && Number.isFinite(v);
}

function clampNum(v, min, max, fallback = 0) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function sanitizeSealStates(raw) {
  const out = [false, false, false, false];
  if (!Array.isArray(raw)) return out;
  for (let i = 0; i < 4; i++) {
    out[i] = Boolean(raw[i]);
  }
  return out;
}

function sanitizeActionIntent(rawIntent, fallbackPlayer, senderId) {
  const src = rawIntent && typeof rawIntent === "object" ? rawIntent : {};
  const kind = typeof src.kind === "string" && ALLOWED_ACTION_KINDS.has(src.kind) ? src.kind : "attack";
  const fx = fallbackPlayer ? fallbackPlayer.x : 0;
  const fy = fallbackPlayer ? fallbackPlayer.y : 0;
  const fz = fallbackPlayer ? fallbackPlayer.z : 0;
  const fyaw = fallbackPlayer ? fallbackPlayer.yaw : 0;
  const rawWeapon = typeof src.weapon === "string" ? src.weapon : (typeof src.weaponId === "string" ? src.weaponId : "");
  const derivedSlot = kind === "weapon_skill"
    ? "weapon_skill"
    : kind === "skill"
      ? "skill"
      : (kind === "shield" || kind === "shield_break")
        ? "shield"
        : kind === "ulti"
          ? "ulti"
          : kind === "pet_attack"
            ? "pet"
            : kind === "dash"
              ? "dash"
              : "attack";
  const clean = {
    kind,
    slot: typeof src.slot === "string" && ALLOWED_ACTION_SLOTS.has(src.slot) ? src.slot : derivedSlot,
    senderId,
    characterId: typeof src.characterId === "string" && src.characterId.length <= 24
      ? src.characterId
      : (fallbackPlayer?.characterId || "ranger"),
    weapon: rawWeapon && rawWeapon.length <= 24
      ? rawWeapon
      : (fallbackPlayer?.weaponId || "sword"),
    x: round2(clampNum(src.x, -120, 120, fx)),
    y: round2(clampNum(src.y, -20, 60, fy)),
    z: round2(clampNum(src.z, -120, 120, fz)),
    yaw: round2(clampNum(src.yaw, -12.6, 12.6, fyaw)),
    dirX: round2(clampNum(src.dirX, -1.5, 1.5, Math.sin(fyaw))),
    dirZ: round2(clampNum(src.dirZ, -1.5, 1.5, Math.cos(fyaw)))
  };
  if (isFiniteNum(src.dirY)) clean.dirY = round2(clampNum(src.dirY, -1.5, 1.5, 0));
  if (isFiniteNum(src.seq) && src.seq >= 0) clean.seq = Math.floor(src.seq);
  if (typeof src.isCombo === "boolean") clean.isCombo = src.isCombo;
  if (isFiniteNum(src.comboStep)) clean.comboStep = Math.max(0, Math.min(4, Math.floor(src.comboStep)));
  if (isFiniteNum(src.radiusMult)) clean.radiusMult = round2(clampNum(src.radiusMult, 0.6, 2.0, 1));
  if (typeof src.sub === "string" && src.sub.length <= 24) clean.sub = src.sub;
  if (typeof src.vaelUltiMode === "string" && (src.vaelUltiMode === "dragon" || src.vaelUltiMode === "tornado")) {
    clean.vaelUltiMode = src.vaelUltiMode;
  }
  if (isFiniteNum(src.duration)) clean.duration = round2(clampNum(src.duration, 0, 16, 0));
  if (isFiniteNum(src.targetX)) clean.targetX = round2(clampNum(src.targetX, -120, 120, clean.x));
  if (isFiniteNum(src.targetY)) clean.targetY = round2(clampNum(src.targetY, -20, 60, clean.y));
  if (isFiniteNum(src.targetZ)) clean.targetZ = round2(clampNum(src.targetZ, -120, 120, clean.z));
  if (typeof src.reason === "string" && (src.reason === "broken" || src.reason === "expired")) {
    clean.reason = src.reason;
  }
  if (isFiniteNum(src.shieldHp)) clean.shieldHp = Math.round(clampNum(src.shieldHp, 0, 420, 180));
  if (isFiniteNum(src.shieldMaxHp)) clean.shieldMaxHp = Math.round(clampNum(src.shieldMaxHp, 0, 420, 180));
  if (isFiniteNum(src.shieldDuration)) clean.shieldDuration = round2(clampNum(src.shieldDuration, 0, 8, 5.5));
  if (typeof src.petId === "string" && src.petId.length <= 24) clean.petId = src.petId;
  if (typeof src.phase === "string" && (src.phase === "telegraph" || src.phase === "lunge" || src.phase === "cast")) clean.phase = src.phase;
  if (isFiniteNum(src.dragonPitch)) clean.dragonPitch = round2(clampNum(src.dragonPitch, -1.2, 1.2, 0));
  if (isFiniteNum(src.boltCount)) clean.boltCount = Math.max(1, Math.min(4, Math.floor(src.boltCount)));
  if (typeof src.isHeal === "boolean") clean.isHeal = src.isHeal;
  if (isFiniteNum(src.aoeRadius)) clean.aoeRadius = round2(clampNum(src.aoeRadius, 0, 6, 0));
  if (isFiniteNum(src.colorHex)) clean.colorHex = Math.max(0, Math.min(0xffffff, Math.floor(src.colorHex)));
  return clean;
}

function sanitizeEnemyEvent(raw) {
  if (!raw || typeof raw !== "object" || typeof raw.k !== "string" || !ALLOWED_ENEMY_EVENT_KINDS.has(raw.k)) {
    return null;
  }
  const k = raw.k;
  if (k === "hz") {
    return {
      k: "hz",
      x: round2(clampNum(raw.x, -120, 120, 0)),
      z: round2(clampNum(raw.z, -120, 120, 0)),
      rad: round2(clampNum(raw.rad, 0.8, 12, 2.5)),
      d: round2(clampNum(raw.d, 0.15, 4.5, 0.85)),
      c: Math.max(0, Math.min(0xffffff, Math.floor(clampNum(raw.c, 0, 0xffffff, 16007006)))),
      dmg: Math.max(1, Math.min(6, Math.round(clampNum(raw.dmg, 1, 6, 1)))),
      b: raw.b ? 1 : 0,
      t: typeof raw.t === "string" && ALLOWED_HAZARD_KINDS.has(raw.t) ? raw.t : "meteor",
      dur: round2(clampNum(raw.dur, 0, 8, 0))
    };
  }
  if (k === "mn") {
    return {
      k: "mn",
      mk: typeof raw.mk === "string" && ALLOWED_MINION_KINDS.has(raw.mk) ? raw.mk : "imp",
      x: round2(clampNum(raw.x, -120, 120, 0)),
      z: round2(clampNum(raw.z, -120, 120, 0)),
      hp: Math.max(1, Math.min(60, Math.round(clampNum(raw.hp, 1, 60, 8)))),
      dmg: Math.max(1, Math.min(6, Math.round(clampNum(raw.dmg, 1, 6, 1)))),
      life: round2(clampNum(raw.life, 2, 30, 14))
    };
  }
  if (k === "tg") {
    return {
      k: "tg",
      idx: Math.max(0, Math.min(128, Math.floor(clampNum(raw.idx, 0, 128, 0)))),
      sk: typeof raw.sk === "string" ? raw.sk.slice(0, 24) : "melee",
      dur: round2(clampNum(raw.dur, 0.12, 3.5, 0.45)),
      rad: round2(clampNum(raw.rad, 0.6, 12, 2.5)),
      c: Math.max(0, Math.min(0xffffff, Math.floor(clampNum(raw.c, 0, 0xffffff, 0xf43f5e)))),
      x: round2(clampNum(raw.x, -120, 120, 0)),
      z: round2(clampNum(raw.z, -120, 120, 0)),
      tx: round2(clampNum(raw.tx, -120, 120, 0)),
      tz: round2(clampNum(raw.tz, -120, 120, 0)),
      bv: typeof raw.bv === "string" ? raw.bv.slice(0, 24) : ""
    };
  }
  if (k === "wv") {
    return {
      k: "wv",
      wk: typeof raw.wk === "string" && ALLOWED_WAVE_KINDS.has(raw.wk) ? raw.wk : "ring",
      x: round2(clampNum(raw.x, -120, 120, 0)),
      z: round2(clampNum(raw.z, -120, 120, 0)),
      yaw: round2(clampNum(raw.yaw, -12.6, 12.6, 0)),
      rad: round2(clampNum(raw.rad, 1.5, 16, 6.5)),
      spd: round2(clampNum(raw.spd, 2, 28, 12)),
      dur: round2(clampNum(raw.dur, 0.25, 5.5, 0.7)),
      c: Math.max(0, Math.min(0xffffff, Math.floor(clampNum(raw.c, 0, 0xffffff, 0xf43f5e)))),
      dmg: Math.max(1, Math.min(6, Math.round(clampNum(raw.dmg, 1, 6, 1)))),
      st: typeof raw.st === "string" ? raw.st.slice(0, 16) : "",
      h: round2(clampNum(raw.h, 0.8, 6.5, 1.85))
    };
  }
  if (k === "st") {
    return {
      k: "st",
      idx: Math.max(0, Math.min(128, Math.floor(clampNum(raw.idx, 0, 128, 0)))),
      dur: round2(clampNum(raw.dur, 0.2, 6, 2.4)),
      x: round2(clampNum(raw.x, -120, 120, 0)),
      z: round2(clampNum(raw.z, -120, 120, 0)),
      brk: raw.brk ? 1 : 0
    };
  }
  // k === "sk" (authoritative skill / attack execution)
  const out = {
    k: "sk",
    idx: Math.max(0, Math.min(128, Math.floor(clampNum(raw.idx, 0, 128, 0)))),
    sk: typeof raw.sk === "string" ? raw.sk.slice(0, 24) : "orb",
    x: round2(clampNum(raw.x, -120, 120, 0)),
    y: round2(clampNum(raw.y, -20, 60, 0)),
    z: round2(clampNum(raw.z, -120, 120, 0)),
    tx: round2(clampNum(raw.tx, -120, 120, 0)),
    ty: round2(clampNum(raw.ty, -20, 60, 0)),
    tz: round2(clampNum(raw.tz, -120, 120, 0)),
    yaw: round2(clampNum(raw.yaw, -12.6, 12.6, 0)),
    en: raw.en ? 1 : 0,
    ib: raw.ib ? 1 : 0,
    ar: typeof raw.ar === "string" ? raw.ar.slice(0, 24) : "",
    bv: typeof raw.bv === "string" ? raw.bv.slice(0, 24) : "",
    lv: Math.max(1, Math.min(50, Math.round(clampNum(raw.lv, 1, 50, 1)))),
    ph: round2(clampNum(raw.ph, 0, 100000, 0)),
    c: Math.max(0, Math.min(0xffffff, Math.floor(clampNum(raw.c, 0, 0xffffff, 16007006)))),
    rad: round2(clampNum(raw.rad, 0, 14, 0)),
    dmg: Math.max(1, Math.min(6, Math.round(clampNum(raw.dmg, 1, 6, 1))))
  };
  if (isFiniteNum(raw.sx)) out.sx = round2(clampNum(raw.sx, -120, 120, out.x));
  if (isFiniteNum(raw.sz)) out.sz = round2(clampNum(raw.sz, -120, 120, out.z));
  return out;
}

function getConnectionStatusLabel(status, latencyMs = null, statusDetail = "") {
  const detail = typeof statusDetail === "string" ? statusDetail.trim() : "";
  switch (status) {
    case "waiting":
      return detail || "Menunggu pemain";
    case "connected":
      return latencyMs !== null && Number.isFinite(latencyMs)
        ? `Terhubung · ${latencyMs} ms`
        : "Terhubung";
    case "full":
      return "Room penuh";
    case "connecting":
      return detail || "Menghubungkan...";
    case "reconnecting":
      return detail || "Menghubungkan ulang...";
    case "disconnected":
    default:
      return detail || "Koneksi terputus";
  }
}

function sanitizeEquipped(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const weapon = typeof src.weapon === "string" && EQUIPMENT_ITEMS[src.weapon]?.slot === "weapon"
    ? src.weapon
    : "tool_relic_blade";
  const cloak = typeof src.cloak === "string" && EQUIPMENT_ITEMS[src.cloak]?.slot === "cloak"
    ? src.cloak
    : "cloak_slate_wanderer";
  const artifact = typeof src.artifact === "string" && EQUIPMENT_ITEMS[src.artifact]?.slot === "artifact"
    ? src.artifact
    : "core_amber_prism";
  return { weapon, cloak, artifact };
}

const VALID_QUEST_PHASES = new Set([
  "enter_zone",
  "explore_relics",
  "activate_seals",
  "defeat_boss",
  "claim_egg",
  "enter_portal",
  "victory",
  "gameover",
  "duel"
]);

function sanitizeQuestPhase(phase) {
  return typeof phase === "string" && VALID_QUEST_PHASES.has(phase) ? phase : "enter_zone";
}

function sanitizeCheckpoints(list) {
  if (!Array.isArray(list)) return [];
  const uniq = new Set();
  const out = [];
  for (let i = 0; i < list.length && out.length < 8; i++) {
    const id = list[i];
    if (typeof id === "string" && id.length > 0 && id.length <= 32 && !uniq.has(id)) {
      uniq.add(id);
      out.push(id);
    }
  }
  return out;
}

function getEquippedVisualKey(raw) {
  const eq = sanitizeEquipped(raw);
  return `${eq.weapon}|${eq.cloak}|${eq.artifact}`;
}

function createPlayerRecord(overrides = {}) {
  const maxHp = Math.max(100, Math.round(Number(overrides.maxHp) || 400));
  return {
    id: overrides.id || `p_${Math.random().toString(36).slice(2, 8)}`,
    name: sanitizePlayerName(overrides.name),
    characterId: overrides.characterId || "ranger",
    weaponId: overrides.weaponId || "sword",
    petId: overrides.petId || "ember_fox",
    equipped: sanitizeEquipped(overrides.equipped),
    level: Math.max(1, Math.round(Number(overrides.level) || 1)),
    slot: overrides.slot ?? 0,
    ready: Boolean(overrides.ready),
    connected: overrides.connected !== false,
    x: round2(overrides.x ?? 0),
    y: round2(overrides.y ?? 0),
    z: round2(overrides.z ?? 5.5),
    yaw: round2(overrides.yaw ?? Math.PI),
    vx: 0,
    vz: 0,
    hp: Math.max(0, Math.min(maxHp, Math.round(Number(overrides.hp ?? maxHp)))),
    maxHp,
    mana: Math.round(Number(overrides.mana ?? 100)),
    downed: Boolean(overrides.downed),
    bleedoutSec: round2(overrides.bleedoutSec ?? 0),
    reviveProgress: round2(overrides.reviveProgress ?? 0),
    revivingCount: Math.max(0, Math.round(Number(overrides.revivingCount) || 0)),
    reviveGraceSec: round2(overrides.reviveGraceSec ?? 0),
    lastReviveBoostAt: 0,
    shieldActive: Boolean(overrides.shieldActive),
    shieldHp: Math.max(0, Math.round(Number(overrides.shieldHp) || 0)),
    shieldMaxHp: Math.max(0, Math.round(Number(overrides.shieldMaxHp) || 0)),
    shieldSec: round2(overrides.shieldSec ?? 0),
    fortifyActive: Boolean(overrides.fortifyActive),
    flying: Boolean(overrides.flying),
    flightKind: overrides.flightKind || "none",
    dragonPitch: round2(overrides.dragonPitch ?? 0),
    dragonBreathing: Boolean(overrides.dragonBreathing),
    attacking: Boolean(overrides.attacking),
    summons: sanitizeSummons(overrides.summons),
    lastHurtAt: 0
  };
}

function getSpawnForSlot(slot, mode) {
  if (mode === "duel1v1") {
    if (slot === 0) return { x: -13, z: 0, yaw: Math.PI / 2 };
    return { x: 13, z: 0, yaw: -Math.PI / 2 };
  }
  const presets = [
    { x: 0, z: 5.5, yaw: Math.PI },
    { x: -3.2, z: 7.4, yaw: Math.PI },
    { x: 3.2, z: 7.4, yaw: Math.PI }
  ];
  return presets[slot % presets.length];
}

class CoopSessionManager {
  constructor() {
    this.peer = null;
    this.hostConn = null;
    this.guestConns = new Map(); // playerId -> DataConnection (Host only)
    this.status = "disconnected"; // disconnected | connecting | waiting | connected | full
    this.statusDetail = "";
    this.playerId = null;
    this.isHost = false;
    this.room = null;
    this.snapshot = null;
    this.latencyMs = null;
    this.events = {};

    this.mode = "idle"; // idle | peerjs | placeholder
    this.matchMode = "coop3"; // coop3 | duel1v1
    this.sessionId = null;
    this.roundId = 0;
    this.duelScores = {}; // playerId -> wins
    this.duelRound = 1;
    this.duelResult = null;

    this.localPlayer = createPlayerRecord({ id: "local", slot: 0, ready: true });
    this.remotePlayers = new Map(); // id -> player state
    this.hostWorldState = {
      enemies: [],
      collectedRelics: [],
      destroyedObstacles: [],
      checkpointsReached: [],
      questPhase: "enter_zone",
      sealStates: [false, false, false, false],
      sealsLit: 0,
      dragonSealed: false,
      dragonEggSpawned: false,
      dragonEggCollected: false,
      defeatedCount: 0,
      bossDefeatedCount: 0,
      bossTarget: 1,
      portalAwakened: false,
      missionObj: null,
      status: "playing"
    };

    this._snapshotTimer = null;
    this._heartbeatTimer = null;
    this._createTimeout = null;
    this._joinTimeout = null;
    this._joinRetryTimer = null;
    this._joinHandshakeTimer = null;
    this._reconnectTimer = null;
    this._boundVisibilityHandler = null;
    this._boundOnlineHandler = null;
    this._lastLocalSendAt = 0;
    this._lastHostMessageAt = 0;
    this._manualLeave = false;
    this._lastJoinPayload = null;
    this._reconnectAttempts = 0;
    this._hostSignalReconnects = 0;
    this._placeholderTime = 0;
    this._placeholderAiState = { orbitAngle: 0.7, attackTimer: 0, hpPulse: 0 };
  }

  setEvents(events) {
    this.events = events || {};
  }

  getStatus() {
    return this.status;
  }

  getStatusDetail() {
    return this.statusDetail;
  }

  getPlayerId() {
    return this.playerId;
  }

  getIsHost() {
    return this.isHost;
  }

  getRoom() {
    return this.room;
  }

  getSessionId() {
    return this.sessionId;
  }

  getRoundId() {
    return this.roundId;
  }

  getMatchMode() {
    return this.room?.matchMode || this.matchMode || "coop3";
  }

  isPlaceholderMode() {
    return this.mode === "placeholder";
  }

  _tagGameplayPacket(payload) {
    return {
      ...payload,
      sessionId: this.sessionId,
      roundId: this.roundId
    };
  }

  _isValidSessionPacket(msg, requireExactRound = true) {
    if (!msg || typeof msg !== "object") return false;
    if (this.sessionId && typeof msg.sessionId === "string" && msg.sessionId !== this.sessionId) {
      return false;
    }
    if (requireExactRound) {
      if (this.roundId <= 0) return false;
      const pktRound = isFiniteNum(msg.roundId) ? msg.roundId : (isFiniteNum(msg.snapshot?.roundId) ? msg.snapshot.roundId : (isFiniteNum(msg.state?.roundId) ? msg.state.roundId : null));
      if (pktRound === null || pktRound !== this.roundId) return false;
    }
    return true;
  }

  isOnlinePeerMode() {
    return this.mode === "peerjs";
  }

  isHostAuthoritative() {
    return this.mode === "peerjs" && this.isHost;
  }

  _setStatus(nextStatus, detail = "") {
    const nextDetail = typeof detail === "string" ? detail : "";
    const statusChanged = this.status !== nextStatus;
    const detailChanged = this.statusDetail !== nextDetail;
    this.status = nextStatus;
    this.statusDetail = nextDetail;
    if (detailChanged) {
      this.events.onConnectionDetail?.(nextDetail);
    }
    if (statusChanged) {
      this.events.onConnectionChange?.(nextStatus);
    }
  }

  _setStatusDetail(detail = "") {
    const nextDetail = typeof detail === "string" ? detail : "";
    if (this.statusDetail === nextDetail) return;
    this.statusDetail = nextDetail;
    this.events.onConnectionDetail?.(nextDetail);
  }

  _clearTimers() {
    if (this._snapshotTimer !== null) {
      clearInterval(this._snapshotTimer);
      this._snapshotTimer = null;
    }
    if (this._heartbeatTimer !== null) {
      clearInterval(this._heartbeatTimer);
      this._heartbeatTimer = null;
    }
    if (this._createTimeout !== null) {
      clearTimeout(this._createTimeout);
      this._createTimeout = null;
    }
    if (this._joinTimeout !== null) {
      clearTimeout(this._joinTimeout);
      this._joinTimeout = null;
    }
    if (this._joinRetryTimer !== null) {
      clearTimeout(this._joinRetryTimer);
      this._joinRetryTimer = null;
    }
    if (this._joinHandshakeTimer !== null) {
      clearInterval(this._joinHandshakeTimer);
      this._joinHandshakeTimer = null;
    }
    if (this._reconnectTimer !== null) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
    }
  }

  _detachNetworkListeners() {
    if (typeof document !== "undefined" && this._boundVisibilityHandler) {
      try { document.removeEventListener("visibilitychange", this._boundVisibilityHandler); } catch {}
      this._boundVisibilityHandler = null;
    }
    if (typeof window !== "undefined" && this._boundOnlineHandler) {
      try { window.removeEventListener("online", this._boundOnlineHandler); } catch {}
      this._boundOnlineHandler = null;
    }
  }

  _attachHostNetworkListeners(peer) {
    this._detachNetworkListeners();
    const tryReconnectSignal = () => {
      if (this.peer !== peer || !this.isHost || this._manualLeave || !peer || peer.destroyed) return;
      if (peer.disconnected && typeof peer.reconnect === "function") {
        this._hostSignalReconnects = 0;
        if (this.guestConns.size === 0) {
          this._setStatus("reconnecting", "Menyambung ulang sinyal Host...");
        }
        try { peer.reconnect(); } catch {}
      }
    };
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      this._boundVisibilityHandler = () => {
        if (!document.hidden) tryReconnectSignal();
      };
      document.addEventListener("visibilitychange", this._boundVisibilityHandler);
    }
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      this._boundOnlineHandler = () => tryReconnectSignal();
      window.addEventListener("online", this._boundOnlineHandler);
    }
  }

  _destroyPeer() {
    this._clearTimers();
    this._detachNetworkListeners();
    this._lastHostMessageAt = 0;
    if (this.hostConn) {
      const oldHostConn = this.hostConn;
      this.hostConn = null;
      try { oldHostConn.close(); } catch {}
    }
    for (const conn of this.guestConns.values()) {
      try { conn.close(); } catch {}
    }
    this.guestConns.clear();
    if (this.peer) {
      const oldPeer = this.peer;
      this.peer = null;
      try { oldPeer.destroy(); } catch {}
    }
  }

  connect() {
    // PeerJS creates a Peer lazily on createRoom/joinRoom to avoid idle broker connections.
    if (this.room) {
      this._setStatus(this.room.players.length > 1 ? "connected" : "waiting");
    } else if (this.status === "full") {
      this._setStatus("disconnected");
    }
  }

  cancelConnection() {
    if (this.status === "connecting" || this.status === "reconnecting") {
      this.leaveRoom();
    }
  }

  disconnect() {
    this.leaveRoom();
  }

  _buildRoomState() {
    if (!this.room) return null;
    const allPlayers = [this.localPlayer, ...Array.from(this.remotePlayers.values())]
      .sort((a, b) => a.slot - b.slot)
      .map((p) => ({ ...p, summons: sanitizeSummons(p.summons) }));
    this.room.players = allPlayers;
    this.room.maxPlayers = this.room.matchMode === "duel1v1" ? 2 : 3;
    this.room.scalingMult = this.room.matchMode === "duel1v1"
      ? 1
      : Number((1 + Math.max(0, allPlayers.length - 1) * 0.35).toFixed(2));
    this.room.inviteUrl = buildRoomInviteUrl(this.room.code, this.room.matchMode);
    this.room.sessionId = this.sessionId;
    this.room.roundId = this.roundId;
    this.room.duelScores = { ...this.duelScores };
    this.room.duelRound = this.duelRound;
    return { ...this.room, players: allPlayers };
  }

  _broadcastToGuests(payload, excludePlayerId = null) {
    if (!this.isHost) return;
    for (const [pid, conn] of this.guestConns.entries()) {
      if (excludePlayerId && pid === excludePlayerId) continue;
      if (conn && conn.open) {
        try {
          conn.send(payload);
        } catch {
          // Ignore transient send error; close handler will clean up
        }
      }
    }
  }

  _emitRoomState() {
    const state = this._buildRoomState();
    if (!state) return;
    this.events.onRoomState?.(state);
    if (this.isHost && this.mode === "peerjs") {
      this._broadcastToGuests({ type: "coop:room_state", sessionId: this.sessionId, roundId: this.roundId, room: state });
      const connectedCount = state.players.filter((p) => p.connected).length;
      if (state.status === "lobby") {
        this._setStatus(connectedCount > 1 ? "connected" : "waiting");
      }
    }
  }

  createRoom(payload = {}, attempt = 0) {
    const PeerCtor = resolvePeerConstructor();
    if (!PeerCtor) {
      this._setStatus("disconnected", "Modul PeerJS gagal dimuat");
      this.events.onError?.("Modul PeerJS belum termuat. Periksa koneksi internet Anda lalu muat ulang.");
      return;
    }

    this._destroyPeer();
    this._manualLeave = false;
    this._hostSignalReconnects = 0;
    this.mode = "peerjs";
    this.isHost = true;
    this.room = null;
    this.snapshot = null;
    this.remotePlayers.clear();
    this.duelScores = {};
    this.duelRound = 1;
    this.duelResult = null;
    this.roundId = 0;
    this.latencyMs = 0;

    const matchMode = normalizeMatchMode(payload.matchMode || payload.mode || "coop3");
    this.matchMode = matchMode;
    const roomCode = sanitizeRoomCode(generateRoomCode());
    if (!isValidRoomCode(roomCode)) {
      this._setStatus("disconnected", "Kode room tidak valid");
      this.events.onError?.("Gagal membuat kode room yang valid. Coba lagi.");
      return;
    }
    this.sessionId = generateSessionId(roomCode);
    const peerId = makeRoomPeerId(roomCode);

    this.localPlayer = createPlayerRecord({
      id: peerId,
      name: payload.playerName || payload.name || "Petualang",
      characterId: payload.characterId || "ranger",
      weaponId: payload.weaponId || "sword",
      petId: payload.petId || "ember_fox",
      equipped: sanitizeEquipped(payload.equipped),
      level: payload.charLevel || payload.level || 1,
      maxHp: payload.maxHp || 400,
      slot: 0,
      ready: true,
      connected: true
    });
    this.playerId = peerId;
    this._setStatus("connecting", attempt > 0 ? "Membuat kode room baru..." : "Menghubungkan ke server sinyal...");

    let peer;
    try {
      peer = new PeerCtor(peerId, buildPeerOptions());
    } catch {
      this._setStatus("disconnected", "WebRTC tidak tersedia");
      this.events.onError?.("Gagal membuka koneksi WebRTC PeerJS di browser ini.");
      return;
    }
    this.peer = peer;

    this._createTimeout = setTimeout(() => {
      if (this.peer === peer && !this.room && this.status === "connecting") {
        this._destroyPeer();
        this.mode = "idle";
        this.isHost = false;
        this._setStatus("disconnected", "Waktu tunggu habis");
        this.events.onError?.("Waktu tunggu habis saat menghubungi server sinyal PeerJS. Periksa internet lalu coba lagi.");
      }
    }, HOST_CREATE_TIMEOUT_MS);

    peer.on("open", (openedId) => {
      if (this.peer !== peer) return;
      if (this._createTimeout !== null) {
        clearTimeout(this._createTimeout);
        this._createTimeout = null;
      }
      this._hostSignalReconnects = 0;
      const validOpenedId = typeof openedId === "string" && openedId.length > 0 ? openedId : peerId;
      this.playerId = validOpenedId;
      this.localPlayer.id = validOpenedId;
      this._attachHostNetworkListeners(peer);

      if (this.room && this.room.code === roomCode) {
        const connectedCount = 1 + this.remotePlayers.size;
        this._setStatus(connectedCount > 1 ? "connected" : "waiting", connectedCount > 1 ? "" : "Menunggu pemain masuk...");
        return;
      }
      const levelId = Math.max(1, Math.min(50, Number(payload.levelId) || 1));
      this.room = {
        code: roomCode,
        sessionId: this.sessionId,
        roundId: this.roundId,
        hostId: validOpenedId,
        matchMode,
        mode: "peerjs",
        levelId,
        chapterId: Math.floor((levelId - 1) / 10) + 1,
        maxPlayers: matchMode === "duel1v1" ? 2 : 3,
        scalingMult: 1,
        status: "lobby",
        inviteUrl: buildRoomInviteUrl(roomCode, matchMode),
        players: [{ ...this.localPlayer }],
        duelScores: { [validOpenedId]: 0 },
        duelRound: 1
      };
      this.duelScores = { [validOpenedId]: 0 };
      this.events.onWelcome?.(validOpenedId);
      this._setStatus("waiting", "Menunggu pemain masuk...");
      this._emitRoomState();
      this._startHostLoops();
      this.events.onBanner?.(
        matchMode === "duel1v1"
          ? `Room Duel 1v1 ${roomCode} siap! Bagikan kode atau link undangan.`
          : `Room Co-op ${roomCode} siap (maks 3 pemain)! Bagikan kode atau link.`
      );
    });

    peer.on("connection", (conn) => {
      if (this.peer !== peer) return;
      this._attachHostGuestConnection(conn);
    });

    peer.on("error", (err) => {
      if (this.peer !== peer) return;
      const errType = err?.type || "";
      if (errType === "unavailable-id" && attempt < 3) {
        this.createRoom(payload, attempt + 1);
        return;
      }
      if (this._createTimeout !== null && !this.room) {
        clearTimeout(this._createTimeout);
        this._createTimeout = null;
      }
      if (errType === "network" || errType === "server-error" || errType === "socket-error" || errType === "socket-closed") {
        if (!this.room) {
          this._destroyPeer();
          this.mode = "idle";
          this.isHost = false;
          this._setStatus("disconnected", "Server sinyal terputus");
          this.events.onError?.("Gagal terhubung ke server sinyal PeerJS. Periksa internet lalu coba lagi.");
        } else if (this.guestConns.size === 0) {
          this._setStatus("reconnecting", "Menyambung ulang sinyal Host...");
          if (typeof peer.reconnect === "function" && !peer.destroyed && this._hostSignalReconnects < 5) {
            this._hostSignalReconnects += 1;
            this._reconnectTimer = setTimeout(() => {
              if (this.peer === peer && !peer.destroyed && !this._manualLeave) {
                try { peer.reconnect(); } catch {}
              }
            }, 1400 * this._hostSignalReconnects);
          } else {
            this._setStatus("disconnected", "Sinyal Host terputus");
            this.events.onError?.("Koneksi terputus dari server sinyal PeerJS. Coba buat room ulang.");
          }
        } else {
          this.events.onBanner?.("Sinyal PeerJS terganggu — koneksi langsung antar pemain tetap aktif.");
        }
        return;
      }
      if (!this.room) {
        this._destroyPeer();
        this.mode = "idle";
        this.isHost = false;
        this._setStatus("disconnected", "Gagal membuat room");
      }
      this.events.onError?.(`Gangguan koneksi room (${errType || "webrtc"}). Coba ulangi.`);
    });

    peer.on("disconnected", () => {
      if (this.peer !== peer || this._manualLeave) return;
      if (typeof peer.reconnect === "function" && this._hostSignalReconnects < 5 && !peer.destroyed) {
        this._hostSignalReconnects += 1;
        if (this.guestConns.size === 0) {
          this._setStatus("reconnecting", `Menyambung ulang sinyal (${this._hostSignalReconnects}/5)...`);
        }
        if (this._reconnectTimer !== null) clearTimeout(this._reconnectTimer);
        this._reconnectTimer = setTimeout(() => {
          if (this.peer === peer && !peer.destroyed && !this._manualLeave) {
            try { peer.reconnect(); } catch {}
          }
        }, 1200 * this._hostSignalReconnects);
        return;
      }
      if (this.guestConns.size === 0) {
        this._setStatus("disconnected", "Sinyal Host terputus");
        this.events.onError?.("Koneksi sinyal Host terputus. Buat room ulang agar teman bisa bergabung.");
      }
    });

    peer.on("close", () => {
      if (this.peer !== peer || this._manualLeave) return;
      this._clearTimers();
      this._detachNetworkListeners();
      this.peer = null;
      if (this.guestConns.size === 0) {
        this._setStatus("disconnected", "Room ditutup");
        this.events.onError?.("Sesi room PeerJS ditutup. Silakan buat room baru.");
      }
    });
  }

  _attachHostGuestConnection(conn) {
    let assignedPlayerId = null;

    const sendHostReady = () => {
      if (!this.room || !conn || !conn.open) return;
      try {
        conn.send({
          type: "coop:host_ready",
          roomCode: this.room.code,
          sessionId: this.sessionId
        });
      } catch {}
    };

    conn.on("data", (msg) => {
      if (!msg || typeof msg !== "object") return;
      if (msg.type === "coop:join") {
        if (!this.room) {
          try { conn.send({ type: "coop:error", code: "no_room", message: "Room tidak aktif." }); } catch {}
          setTimeout(() => { try { conn.close(); } catch {} }, 80);
          return;
        }
        const peerKey = typeof conn.peer === "string" && conn.peer.length > 0 ? conn.peer : assignedPlayerId;
        const existingGuest = peerKey ? this.remotePlayers.get(peerKey) : null;

        if (existingGuest) {
          const prevConn = this.guestConns.get(peerKey);
          if (prevConn && prevConn !== conn) {
            try { prevConn.close(); } catch {}
          }
          assignedPlayerId = peerKey;
          existingGuest.connected = true;
          existingGuest.name = sanitizePlayerName(msg.playerName || msg.name || existingGuest.name);
          if (typeof msg.characterId === "string") existingGuest.characterId = msg.characterId.slice(0, 24);
          if (typeof msg.weaponId === "string") existingGuest.weaponId = msg.weaponId.slice(0, 24);
          if (typeof msg.petId === "string") existingGuest.petId = msg.petId.slice(0, 24);
          if (msg.equipped) existingGuest.equipped = sanitizeEquipped(msg.equipped);
          this.guestConns.set(assignedPlayerId, conn);
          const builtRoom = this._buildRoomState();
          try {
            conn.send({ type: "coop:welcome", sessionId: this.sessionId, roundId: this.roundId, playerId: assignedPlayerId, room: builtRoom });
            if (this.room.status === "playing") {
              const rejoinSnap = this._composeHostSnapshot();
              conn.send(this._tagGameplayPacket({ type: "coop:game_started", levelId: this.room.levelId, room: builtRoom, snapshot: rejoinSnap }));
              conn.send(this._tagGameplayPacket({ type: "coop:mission_state", state: this._buildMissionStatePayload() }));
            }
          } catch {}
          this._setStatus("connected");
          this._emitRoomState();
          return;
        }

        const currentCount = 1 + this.remotePlayers.size;
        const maxPlayers = this.room.matchMode === "duel1v1" ? 2 : 3;
        if (currentCount >= maxPlayers) {
          try { conn.send({ type: "coop:error", code: "room_full", message: "Room penuh" }); } catch {}
          setTimeout(() => { try { conn.close(); } catch {} }, 80);
          return;
        }
        if (this.room.status === "playing") {
          const allowRejoin = Boolean(msg.isReconnect) && this.room.matchMode === "coop3" && currentCount < maxPlayers;
          if (!allowRejoin) {
            try { conn.send({ type: "coop:error", code: "in_progress", message: "Pertandingan sedang berjalan. Tunggu ronde selesai." }); } catch {}
            setTimeout(() => { try { conn.close(); } catch {} }, 80);
            return;
          }
        }

        const usedSlots = new Set([this.localPlayer.slot, ...Array.from(this.remotePlayers.values()).map((p) => p.slot)]);
        let freeSlot = 1;
        while (usedSlots.has(freeSlot)) freeSlot++;

        assignedPlayerId = peerKey || `guest_${Date.now()}_${freeSlot}`;
        const spawn = getSpawnForSlot(freeSlot, this.room.matchMode);
        const guest = createPlayerRecord({
          id: assignedPlayerId,
          name: msg.playerName || msg.name || `Pemain ${freeSlot + 1}`,
          characterId: typeof msg.characterId === "string" ? msg.characterId.slice(0, 24) : "ranger",
          weaponId: typeof msg.weaponId === "string" ? msg.weaponId.slice(0, 24) : "sword",
          petId: typeof msg.petId === "string" ? msg.petId.slice(0, 24) : "ember_fox",
          equipped: sanitizeEquipped(msg.equipped),
          level: clampNum(msg.charLevel ?? msg.level, 1, 99, 1),
          maxHp: clampNum(msg.maxHp, 100, 9999, 400),
          slot: freeSlot,
          x: spawn.x,
          z: spawn.z,
          yaw: spawn.yaw,
          ready: true,
          connected: true
        });
        this.remotePlayers.set(assignedPlayerId, guest);
        this.guestConns.set(assignedPlayerId, conn);
        if (this.duelScores[assignedPlayerId] === undefined) {
          this.duelScores[assignedPlayerId] = 0;
        }

        const builtRoom = this._buildRoomState();
        try {
          conn.send({ type: "coop:welcome", sessionId: this.sessionId, roundId: this.roundId, playerId: assignedPlayerId, room: builtRoom });
          if (this.room.status === "playing") {
            const rejoinSnap = this._composeHostSnapshot();
            conn.send(this._tagGameplayPacket({ type: "coop:game_started", levelId: this.room.levelId, room: builtRoom, snapshot: rejoinSnap }));
            conn.send(this._tagGameplayPacket({ type: "coop:mission_state", state: this._buildMissionStatePayload() }));
          }
        } catch {}
        this._setStatus("connected");
        this._emitRoomState();
        this.events.onBanner?.(`${guest.name} bergabung ke room ${this.room.code}!`);
        return;
      }

      if (!assignedPlayerId) return;
      try {
        this._handleHostMessageFromGuest(assignedPlayerId, conn, msg);
      } catch (err) {
        console.warn("[coop] Ignored malformed guest packet:", err?.message || err);
      }
    });

    conn.on("open", sendHostReady);
    if (conn.open) {
      sendHostReady();
    }

    const handleDisconnect = () => {
      if (!assignedPlayerId) return;
      if (this.guestConns.get(assignedPlayerId) !== conn) return;
      const leaving = this.remotePlayers.get(assignedPlayerId);
      this.remotePlayers.delete(assignedPlayerId);
      this.guestConns.delete(assignedPlayerId);
      if (leaving && this.room) {
        this.events.onBanner?.(`${leaving.name} keluar / terputus dari room.`);
        if (this.room.status === "playing" && this.room.matchMode === "duel1v1" && !this.duelResult) {
          this._finishDuelMatch(this.localPlayer.id, leaving.id, "disconnect");
        } else if (this.room.status === "playing" && this.room.matchMode === "coop3") {
          this._checkCoopSquadWipe();
        }
        this._emitRoomState();
        if (this.room.status === "playing" || this.room.status === "gameover") {
          this._broadcastHostSnapshotNow();
        }
      }
      assignedPlayerId = null;
    };

    conn.on("close", handleDisconnect);
    conn.on("error", handleDisconnect);
  }

  _handleHostMessageFromGuest(senderId, conn, msg) {
    if (!msg || typeof msg !== "object" || typeof msg.type !== "string") return;
    const player = this.remotePlayers.get(senderId);
    if (!player || !this.room) return;

    switch (msg.type) {
      case "coop:ping": {
        if (isFiniteNum(msg.t)) {
          try { conn.send({ type: "coop:pong", t: msg.t }); } catch {}
        }
        break;
      }
      case "coop:ready": {
        if (!this._isValidSessionPacket(msg, false)) return;
        player.ready = Boolean(msg.ready);
        this._emitRoomState();
        if (this.room.status === "duel_result" && player.ready) {
          this.events.onBanner?.(`${player.name} siap untuk ronde berikutnya!`);
        }
        break;
      }
      case "coop:loadout": {
        if (!this._isValidSessionPacket(msg, false)) return;
        if (typeof msg.characterId === "string" && msg.characterId.length <= 24) player.characterId = msg.characterId;
        if (typeof msg.weaponId === "string" && msg.weaponId.length <= 24) player.weaponId = msg.weaponId;
        if (typeof msg.petId === "string" && msg.petId.length <= 24) player.petId = msg.petId;
        if (msg.equipped && typeof msg.equipped === "object") player.equipped = sanitizeEquipped(msg.equipped);
        if (isFiniteNum(msg.charLevel)) player.level = Math.max(1, Math.min(99, Math.round(msg.charLevel)));
        if (isFiniteNum(msg.maxHp)) {
          player.maxHp = Math.round(clampNum(msg.maxHp, 100, 9999, 400));
          if (this.room.status === "lobby" || this.room.status === "duel_result") {
            player.hp = player.maxHp;
          }
        }
        this._emitRoomState();
        break;
      }
      case "coop:player_state": {
        if (this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        if (isFiniteNum(msg.x)) player.x = round2(clampNum(msg.x, -120, 120, player.x));
        if (isFiniteNum(msg.y)) player.y = round2(clampNum(msg.y, -20, 60, player.y));
        if (isFiniteNum(msg.z)) player.z = round2(clampNum(msg.z, -120, 120, player.z));
        if (isFiniteNum(msg.yaw)) player.yaw = round2(clampNum(msg.yaw, -12.6, 12.6, player.yaw));
        if (isFiniteNum(msg.vx)) player.vx = round2(clampNum(msg.vx, -60, 60, 0));
        if (isFiniteNum(msg.vz)) player.vz = round2(clampNum(msg.vz, -60, 60, 0));
        if (isFiniteNum(msg.mana)) player.mana = Math.round(clampNum(msg.mana, 0, 500, player.mana));
        if (this.room.matchMode !== "duel1v1") {
          if (typeof msg.shieldActive === "boolean") player.shieldActive = msg.shieldActive;
          if (isFiniteNum(msg.shieldHp)) player.shieldHp = Math.round(clampNum(msg.shieldHp, 0, 600, 0));
          if (isFiniteNum(msg.shieldMaxHp)) player.shieldMaxHp = Math.round(clampNum(msg.shieldMaxHp, 0, 600, 0));
          if (isFiniteNum(msg.shieldSec)) player.shieldSec = round2(clampNum(msg.shieldSec, 0, 12, 0));
        } else if (msg.shieldActive === false && player.shieldActive) {
          player.shieldActive = false;
          player.shieldHp = 0;
          player.shieldSec = 0;
        }
        if (typeof msg.fortifyActive === "boolean") player.fortifyActive = msg.fortifyActive;
        if (typeof msg.flying === "boolean") player.flying = msg.flying;
        if (typeof msg.flightKind === "string" && ALLOWED_FLIGHT_KINDS.has(msg.flightKind)) {
          player.flightKind = msg.flightKind;
        }
        if (isFiniteNum(msg.dragonPitch)) player.dragonPitch = round2(clampNum(msg.dragonPitch, -1.2, 1.2, 0));
        if (typeof msg.dragonBreathing === "boolean") player.dragonBreathing = msg.dragonBreathing;
        if (typeof msg.attacking === "boolean") player.attacking = msg.attacking;
        if (Array.isArray(msg.summons)) {
          player.summons = sanitizeSummons(msg.summons);
        }
        if (this.room.matchMode === "coop3" && isFiniteNum(msg.hp)) {
          // While a player is downed, Host authoritatively owns HP & revive progress inside the heal circle
          if (!player.downed) {
            player.hp = Math.round(clampNum(msg.hp, 0, player.maxHp, player.hp));
            if (player.hp <= 0) {
              player.downed = true;
              player.bleedoutSec = BLEEDOUT_DURATION_SEC;
              player.reviveProgress = 0;
              player.revivingCount = 0;
              player.reviveGraceSec = 0;
              this._checkCoopSquadWipe();
            }
          }
        }
        break;
      }
      case "coop:action": {
        if (this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const intent = sanitizeActionIntent(msg.intent, player, senderId);
        player.x = intent.x;
        player.y = intent.y;
        player.z = intent.z;
        player.yaw = intent.yaw;
        if (intent.kind === "shield") {
          const shHp = Math.min(420, Math.max(60, Math.round(Number(intent.shieldHp) || 180)));
          const shMax = Math.max(shHp, Math.min(420, Math.round(Number(intent.shieldMaxHp) || shHp)));
          const shDur = Math.min(7, Math.max(1, round2(Number(intent.shieldDuration) || 5.5)));
          player.shieldActive = true;
          player.shieldHp = shHp;
          player.shieldMaxHp = shMax;
          player.shieldSec = shDur;
          intent.shieldHp = shHp;
          intent.shieldMaxHp = shMax;
          intent.shieldDuration = shDur;
          this._broadcastHostSnapshotNow();
        } else if (intent.kind === "shield_break") {
          player.shieldActive = false;
          player.shieldHp = 0;
          player.shieldSec = 0;
          this._broadcastHostSnapshotNow();
        }
        const relay = this._tagGameplayPacket({
          type: "coop:remote_action",
          playerId: senderId,
          intent
        });
        this.events.onRemoteAction?.(senderId, relay.intent);
        this._broadcastToGuests(relay, senderId);
        break;
      }
      case "coop:hit_enemy": {
        if (this.room.matchMode !== "coop3" || this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const enemyIdx = Number(msg.enemyIdx);
        if (!Number.isInteger(enemyIdx) || enemyIdx < 0 || enemyIdx > 128) return;
        this.events.onHostEnemyHit?.({
          playerId: senderId,
          attackerId: senderId,
          enemyIdx,
          damage: Math.round(clampNum(msg.damage, 1, 999, 1)),
          dirX: round2(clampNum(msg.dirX, -1.5, 1.5, 0)),
          dirZ: round2(clampNum(msg.dirZ, -1.5, 1.5, 0)),
          knockback: round2(clampNum(msg.knockback, 0, 28, 5)),
          stunSec: round2(clampNum(msg.stunSec, 0, 6, 0))
        });
        break;
      }
      case "coop:collect_relic": {
        if (this.room.matchMode !== "coop3" || this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const rid = typeof msg.relicId === "string" ? msg.relicId.slice(0, 48) : "";
        if (rid && !this.hostWorldState.collectedRelics.includes(rid)) {
          this.hostWorldState.collectedRelics.push(rid);
          this.events.onHostRelicCollected?.(rid, senderId);
          this.syncMissionState({ collectedRelics: this.hostWorldState.collectedRelics }, true);
        }
        break;
      }
      case "coop:destroy_obstacle": {
        if (this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const oid = typeof msg.obstacleId === "string" ? msg.obstacleId.slice(0, 48) : "";
        if (oid && !this.hostWorldState.destroyedObstacles.includes(oid)) {
          this.hostWorldState.destroyedObstacles.push(oid);
          this._broadcastHostSnapshotNow();
        }
        break;
      }
      case "coop:seal_lit": {
        if (this.room.matchMode !== "coop3" || this.hostWorldState.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const sealId = Number(msg.sealId);
        if (!Number.isInteger(sealId) || sealId < 0 || sealId > 3) return;
        this.events.onHostSealLit?.(sealId, senderId);
        break;
      }
      case "coop:mission_action": {
        if (this.room.matchMode !== "coop3" || this.hostWorldState.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const act = typeof msg.action === "string" ? msg.action.slice(0, 24) : "";
        if (act !== "touch_pillar" && act !== "hit_crystal" && act !== "step_dual_pillar") return;
        const idx = Math.max(0, Math.min(4, Math.round(Number(msg.index) || 0)));
        const dmg = Math.max(1, Math.min(999, Math.round(Number(msg.damage) || 5)));
        this.events.onHostMissionAction?.({ action: act, index: idx, damage: dmg, playerId: senderId }, senderId);
        break;
      }
      case "coop:collect_dragon_egg": {
        if (this.room.matchMode !== "coop3" || this.hostWorldState.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        this.events.onHostDragonEggCollected?.(senderId);
        break;
      }
      case "coop:checkpoint_reached": {
        if (this.room.matchMode !== "coop3" || this.hostWorldState.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        const cpId = typeof msg.checkpointId === "string" ? msg.checkpointId.slice(0, 32) : "";
        if (cpId && !this.hostWorldState.checkpointsReached.includes(cpId)) {
          this.hostWorldState.checkpointsReached = sanitizeCheckpoints([...this.hostWorldState.checkpointsReached, cpId]);
          this.events.onHostCheckpointReached?.(cpId, senderId);
          this.syncMissionState({ checkpointsReached: this.hostWorldState.checkpointsReached }, true);
        }
        break;
      }
      case "coop:enter_portal": {
        if (this.room.matchMode !== "coop3" || this.hostWorldState.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        if (typeof this.events.onHostPortalEnter === "function") {
          this.events.onHostPortalEnter(senderId);
        } else if (this.hostWorldState.portalAwakened) {
          this.syncMissionState({ portalAwakened: true, status: "victory" }, true);
        }
        break;
      }
      case "coop:player_damaged": {
        if (this.room.matchMode !== "coop3" || this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        if (player.downed) return;
        const dmg = Math.round(clampNum(msg.damage, 1, 999, 1));
        player.hp = Math.max(0, player.hp - dmg);
        if (player.hp <= 0 && !player.downed) {
          player.downed = true;
          player.bleedoutSec = BLEEDOUT_DURATION_SEC;
          player.reviveProgress = 0;
          player.revivingCount = 0;
          player.reviveGraceSec = 0;
        }
        this._checkCoopSquadWipe();
        this._broadcastHostSnapshotNow();
        break;
      }
      case "coop:revive_tick": {
        if (this.room.matchMode !== "coop3" || this.room.status !== "playing" || !this._isValidSessionPacket(msg, true)) return;
        if (typeof msg.targetPlayerId !== "string") return;
        const target = this._getPlayerById(msg.targetPlayerId);
        this._applyCoopReviveBoost(player, target);
        break;
      }
      case "coop:pvp_hit": {
        if (this.room.matchMode !== "duel1v1" || this.room.status !== "playing" || this.duelResult || !this._isValidSessionPacket(msg, true)) return;
        this._applyAuthoritativePvpHit(senderId, msg);
        break;
      }
      case "coop:rematch": {
        if (!this._isValidSessionPacket(msg, false)) return;
        if (this.room.matchMode === "duel1v1" && this.room.status === "duel_result") {
          player.ready = true;
          this._emitRoomState();
          this.events.onBanner?.(`${player.name} siap untuk Ronde ${this.duelRound + 1}!`);
        }
        break;
      }
      case "coop:leave": {
        try { conn.close(); } catch {}
        break;
      }
    }
  }

  _getPlayerById(id) {
    if (this.localPlayer.id === id) return this.localPlayer;
    return this.remotePlayers.get(id) || null;
  }

  _applyAuthoritativePvpHit(attackerId, hit) {
    if (!this.isHost || !this.room || this.room.matchMode !== "duel1v1" || this.duelResult) return;
    const targetId = hit.targetId;
    const attacker = this._getPlayerById(attackerId);
    const target = this._getPlayerById(targetId);
    if (!attacker || !target || attacker.id === target.id || target.hp <= 0) return;

    const now = Date.now();
    // Short per-hit rate limiter (140ms) to avoid duplicate multi-frame spam
    if (now - (target.lastHurtAt || 0) < 120) return;

    let rawDmg = Math.max(8, Math.min(260, Math.round(Number(hit.damage) || 24)));
    let blocked = false;
    let shieldBroken = false;
    let shieldAbsorbed = 0;
    if (target.shieldActive && target.shieldHp > 0) {
      const prevSh = target.shieldHp;
      const effDmg = target.fortifyActive ? Math.max(4, Math.round(rawDmg * 0.7)) : rawDmg;
      shieldAbsorbed = Math.min(prevSh, effDmg);
      target.shieldHp = Math.max(0, prevSh - effDmg);
      target.lastHurtAt = now;
      if (target.shieldHp <= 0) {
        shieldBroken = true;
        target.shieldActive = false;
        target.shieldHp = 0;
        target.shieldSec = 0;
        const overflow = Math.max(0, effDmg - prevSh);
        rawDmg = overflow >= 12 ? Math.round(overflow * 0.4) : 0;
        blocked = rawDmg === 0;
      } else {
        blocked = true;
        rawDmg = 0;
      }
    } else {
      if (target.shieldActive) {
        target.shieldActive = false;
        target.shieldHp = 0;
        target.shieldSec = 0;
      }
      if (target.fortifyActive) {
        rawDmg = Math.max(4, Math.round(rawDmg * 0.55));
      }
    }

    if (rawDmg > 0) {
      target.lastHurtAt = now;
      target.hp = Math.max(0, target.hp - rawDmg);
    }

    const evt = this._tagGameplayPacket({
      type: "coop:pvp_damage",
      attackerId: attacker.id,
      attackerName: attacker.name,
      targetId: target.id,
      targetName: target.name,
      damage: rawDmg,
      blocked,
      shieldBroken,
      shieldAbsorbed,
      targetShieldHp: target.shieldHp,
      targetShieldMaxHp: target.shieldMaxHp,
      targetHp: target.hp,
      targetMaxHp: target.maxHp,
      sourceSkill: String(hit.sourceSkill || "attack"),
      dirX: round2(hit.dirX || 0),
      dirZ: round2(hit.dirZ || 0),
      stunSec: round2(hit.stunSec || 0)
    });

    this.events.onPvpDamage?.(evt);
    this._broadcastToGuests(evt);
    this._broadcastHostSnapshotNow();

    if (target.hp <= 0) {
      this._finishDuelMatch(attacker.id, target.id, "ko");
    }
  }

  _finishDuelMatch(winnerId, loserId, reason = "ko") {
    if (!this.room || this.duelResult) return;
    const winner = this._getPlayerById(winnerId);
    const loser = this._getPlayerById(loserId);
    this.duelScores[winnerId] = (this.duelScores[winnerId] || 0) + 1;
    this.room.status = "duel_result";
    // Reset transient combat state & guest ready flags so players can switch Hero cleanly before next round
    this.localPlayer.ready = true;
    this.localPlayer.summons = [];
    this.localPlayer.shieldActive = false;
    this.localPlayer.shieldHp = 0;
    this.localPlayer.shieldSec = 0;
    this.localPlayer.flying = false;
    this.localPlayer.flightKind = "none";
    this.localPlayer.dragonPitch = 0;
    this.localPlayer.dragonBreathing = false;
    this.localPlayer.reviveProgress = 0;
    this.localPlayer.revivingCount = 0;
    this.localPlayer.reviveGraceSec = 0;
    for (const p of this.remotePlayers.values()) {
      p.ready = false;
      p.summons = [];
      p.shieldActive = false;
      p.shieldHp = 0;
      p.shieldSec = 0;
      p.flying = false;
      p.flightKind = "none";
      p.dragonPitch = 0;
      p.dragonBreathing = false;
      p.reviveProgress = 0;
      p.revivingCount = 0;
      p.reviveGraceSec = 0;
    }
    const result = {
      winnerId,
      winnerName: winner?.name || "Pemenang",
      loserId,
      loserName: loser?.name || "Lawan",
      reason,
      round: this.duelRound,
      roundId: this.roundId,
      scores: { ...this.duelScores }
    };
    this.duelResult = result;
    this.hostWorldState.status = "duel_result";
    const builtRoom = this._buildRoomState();
    const msg = this._tagGameplayPacket({ type: "coop:duel_result", result, room: builtRoom });
    this._broadcastToGuests(msg);
    this.events.onRoomState?.(builtRoom);
    this.events.onDuelResult?.(result);
    this._broadcastHostSnapshotNow();
  }

  _applyCoopReviveBoost(rescuer, target) {
    if (!this.isHost || !this.room || this.room.matchMode !== "coop3" || this.room.status !== "playing") return;
    if (!rescuer || !target || rescuer.id === target.id || !target.downed || rescuer.downed || rescuer.hp <= 0) return;
    const dist = Math.hypot((rescuer.x || 0) - (target.x || 0), (rescuer.z || 0) - (target.z || 0));
    if (dist > REVIVE_CIRCLE_RADIUS + 0.5) return;
    const now = Date.now();
    if (now - (target.lastReviveBoostAt || 0) < 350) return;
    target.lastReviveBoostAt = now;
    target.reviveGraceSec = 1.6;
    target.reviveProgress = round2(Math.min(1, (target.reviveProgress || 0) + 0.06));
    target.hp = Math.max(1, Math.round(target.maxHp * 0.8 * target.reviveProgress));
    if (target.reviveProgress >= 1) {
      this._completeCoopRevive(target, rescuer);
    } else {
      this._broadcastHostSnapshotNow();
    }
  }

  _completeCoopRevive(target, primaryRescuer = null) {
    if (!this.isHost || !this.room || !target) return;
    target.downed = false;
    target.bleedoutSec = 0;
    target.reviveProgress = 0;
    target.revivingCount = 0;
    target.reviveGraceSec = 0;
    target.hp = Math.max(1, Math.min(target.maxHp, Math.round(target.maxHp * 0.8)));
    const rescuerName = primaryRescuer?.name || "Rekan";
    const bannerText = `${rescuerName} memulihkan ${target.name} di lingkaran heal!`;
    const evt = this._tagGameplayPacket({
      type: "coop:revive_complete",
      targetId: target.id,
      targetName: target.name,
      rescuerId: primaryRescuer?.id || null,
      rescuerName,
      hp: target.hp,
      maxHp: target.maxHp,
      x: round2(target.x),
      y: round2(target.y),
      z: round2(target.z)
    });
    this._broadcastToGuests(evt);
    this._broadcastToGuests({ type: "coop:banner", sessionId: this.sessionId, text: bannerText });
    this.events.onPlayerRevived?.(evt);
    this.events.onBanner?.(bannerText);
    this._broadcastHostSnapshotNow();
  }

  _checkCoopSquadWipe() {
    if (!this.isHost || !this.room || this.room.matchMode !== "coop3") return;
    if (this.hostWorldState.status !== "playing") return;
    const all = [this.localPlayer, ...Array.from(this.remotePlayers.values())].filter((p) => p.connected);
    if (all.length > 0 && all.every((p) => p.downed || p.hp <= 0)) {
      this.syncMissionState({ status: "gameover" }, true);
    }
  }

  joinRoom(payload = {}, isReconnect = false) {
    const PeerCtor = resolvePeerConstructor();
    if (!PeerCtor) {
      this._setStatus("disconnected", "Modul PeerJS gagal dimuat");
      this.events.onError?.("Modul PeerJS belum termuat. Periksa koneksi internet Anda lalu muat ulang.");
      return;
    }

    const code = sanitizeRoomCode(payload.code ?? payload.roomCode ?? "");
    if (!isValidRoomCode(code)) {
      this._setStatus("disconnected", "Kode room tidak valid");
      this.events.onError?.("Masukkan kode room yang valid (4–8 huruf/angka, contoh: RL4K9M).");
      return;
    }

    if (!isReconnect) {
      this._reconnectAttempts = 0;
    }
    this._manualLeave = false;
    this._lastJoinPayload = { ...payload, code };
    this._destroyPeer();
    this.mode = "peerjs";
    this.isHost = false;
    if (!isReconnect) {
      this.room = null;
      this.snapshot = null;
      this.sessionId = null;
      this.roundId = 0;
      this.remotePlayers.clear();
      this.duelResult = null;
    }
    this.latencyMs = null;
    this.matchMode = normalizeMatchMode(payload.matchMode || payload.mode || "coop3");
    this._setStatus(
      isReconnect ? "reconnecting" : "connecting",
      isReconnect ? `Menyambung ulang ke room ${code}...` : "Menghubungkan ke server sinyal..."
    );

    const hostPeerId = makeRoomPeerId(code);
    let peer;
    try {
      peer = new PeerCtor(undefined, buildPeerOptions());
    } catch {
      this.mode = "idle";
      this._setStatus("disconnected", "WebRTC tidak tersedia");
      this.events.onError?.("Gagal membuka koneksi WebRTC PeerJS di browser ini.");
      return;
    }
    this.peer = peer;

    let signalOpened = false;
    let channelOpened = false;
    let handshakeComplete = false;
    let p2pRetries = 0;

    const clearJoinWatchdogs = () => {
      if (this._joinTimeout !== null) {
        clearTimeout(this._joinTimeout);
        this._joinTimeout = null;
      }
      if (this._joinRetryTimer !== null) {
        clearTimeout(this._joinRetryTimer);
        this._joinRetryTimer = null;
      }
      if (this._joinHandshakeTimer !== null) {
        clearInterval(this._joinHandshakeTimer);
        this._joinHandshakeTimer = null;
      }
    };

    const failJoinAttempt = (detailText, errorText) => {
      if (this.peer !== peer) return;
      clearJoinWatchdogs();
      if (isReconnect && this._reconnectAttempts < 2 && !this._manualLeave) {
        this._scheduleGuestReconnect();
        return;
      }
      this._destroyPeer();
      if (!this.room) this.mode = "idle";
      this._setStatus("disconnected", detailText);
      this.events.onError?.(errorText);
    };

    this._joinTimeout = setTimeout(() => {
      if (this.peer === peer && !handshakeComplete && (this.status === "connecting" || this.status === "reconnecting")) {
        if (!signalOpened) {
          failJoinAttempt(
            "Server sinyal tidak merespons",
            "Gagal terhubung ke server sinyal PeerJS. Periksa koneksi internet lalu coba lagi."
          );
        } else if (!channelOpened) {
          failJoinAttempt(
            "Host tidak terjangkau",
            `Waktu tunggu habis untuk room ${code}. Pastikan kode benar, Host masih di lobi/aktif, atau coba ulangi.`
          );
        } else {
          failJoinAttempt(
            "Host tidak merespons",
            `Host room ${code} belum merespons. Pastikan Host masih aktif lalu coba lagi.`
          );
        }
      }
    }, isReconnect ? RECONNECT_TIMEOUT_MS : JOIN_TIMEOUT_MS);

    const openHostDataChannel = (isShortRetry = false) => {
      if (this.peer !== peer || peer.destroyed || this._manualLeave || handshakeComplete) return;
      if (this._joinRetryTimer !== null) {
        clearTimeout(this._joinRetryTimer);
        this._joinRetryTimer = null;
      }
      if (this._joinHandshakeTimer !== null) {
        clearInterval(this._joinHandshakeTimer);
        this._joinHandshakeTimer = null;
      }
      if (this.hostConn) {
        const prev = this.hostConn;
        this.hostConn = null;
        try { prev.close(); } catch {}
      }

      this._setStatusDetail(
        isShortRetry
          ? `Mencoba ulang koneksi ke room ${code}...`
          : `Mencari Host room ${code}...`
      );

      let conn;
      try {
        conn = peer.connect(hostPeerId, { reliable: true, serialization: "json" });
      } catch {
        failJoinAttempt("Gagal membuka saluran P2P", `Gagal menghubungkan ke room ${code}. Coba lagi.`);
        return;
      }
      this.hostConn = conn;

      const scheduleShortRetry = () => {
        if (this.peer !== peer || peer.destroyed || this._manualLeave || handshakeComplete || channelOpened) return false;
        if (p2pRetries >= 1) return false;
        p2pRetries += 1;
        if (this._joinRetryTimer !== null) {
          clearTimeout(this._joinRetryTimer);
          this._joinRetryTimer = null;
        }
        this._setStatusDetail(`Mencoba ulang koneksi ke room ${code}...`);
        if (this.hostConn === conn) {
          this.hostConn = null;
          try { conn.close(); } catch {}
        }
        this._joinRetryTimer = setTimeout(() => {
          openHostDataChannel(true);
        }, 350);
        return true;
      };

      // Watch WebRTC ICE state when exposed by PeerJS so stalled/failed NAT negotiations retry fast
      const pc = conn?.peerConnection;
      if (pc && typeof pc.addEventListener === "function") {
        pc.addEventListener("iceconnectionstatechange", () => {
          if (this.hostConn !== conn || handshakeComplete) return;
          const iceState = pc.iceConnectionState;
          if (iceState === "checking") {
            this._setStatusDetail("Menegosiasikan koneksi P2P...");
          } else if (iceState === "failed" && !channelOpened) {
            scheduleShortRetry();
          }
        });
      }

      if (!isShortRetry) {
        this._joinRetryTimer = setTimeout(() => {
          if (this.hostConn === conn && !channelOpened && !handshakeComplete) {
            scheduleShortRetry();
          }
        }, JOIN_P2P_RETRY_MS);
      }

      let joinSentCount = 0;
      let lastJoinSentAt = 0;
      const sendJoinHandshake = (force = false) => {
        if (this.hostConn !== conn || !conn.open || handshakeComplete) return;
        const now = Date.now();
        if (!force && lastJoinSentAt > 0 && now - lastJoinSentAt < 600) return;
        lastJoinSentAt = now;
        this._setStatusDetail("Menunggu konfirmasi Host...");
        this._lastHostMessageAt = now;
        joinSentCount += 1;
        try {
          conn.send({
            type: "coop:join",
            roomCode: code,
            isReconnect: Boolean(isReconnect),
            playerName: this.localPlayer.name,
            characterId: this.localPlayer.characterId,
            weaponId: this.localPlayer.weaponId,
            petId: this.localPlayer.petId,
            equipped: this.localPlayer.equipped,
            charLevel: this.localPlayer.level,
            maxHp: this.localPlayer.maxHp
          });
        } catch {}
      };

      const onChannelOpen = () => {
        if (this.hostConn !== conn || channelOpened) return;
        channelOpened = true;
        if (this._joinRetryTimer !== null) {
          clearTimeout(this._joinRetryTimer);
          this._joinRetryTimer = null;
        }
        sendJoinHandshake(true);
        if (this._joinHandshakeTimer !== null) clearInterval(this._joinHandshakeTimer);
        this._joinHandshakeTimer = setInterval(() => {
          if (this.hostConn !== conn || handshakeComplete || !conn.open || joinSentCount >= 4) {
            if (this._joinHandshakeTimer !== null) {
              clearInterval(this._joinHandshakeTimer);
              this._joinHandshakeTimer = null;
            }
            return;
          }
          sendJoinHandshake(true);
        }, JOIN_HANDSHAKE_INTERVAL_MS);
      };

      conn.on("open", onChannelOpen);
      if (conn.open) {
        onChannelOpen();
      }

      conn.on("data", (msg) => {
        if (this.hostConn !== conn || !msg || typeof msg !== "object") return;
        this._lastHostMessageAt = Date.now();
        if (msg.type === "coop:host_ready") {
          if (!handshakeComplete) {
            channelOpened = true;
            sendJoinHandshake(false);
          }
          return;
        }
        if (msg.type === "coop:welcome" || msg.type === "coop:error") {
          if (handshakeComplete && msg.type === "coop:error") return;
          handshakeComplete = true;
          clearJoinWatchdogs();
        }
        try {
          this._handleGuestMessageFromHost(msg);
        } catch (err) {
          console.warn("[coop] Ignored malformed host packet:", err?.message || err);
        }
      });

      const onLostHost = () => {
        if (this.hostConn !== conn) return;
        if (!handshakeComplete && !this._manualLeave) {
          if (scheduleShortRetry()) return;
          failJoinAttempt(
            "Koneksi P2P terputus",
            `Tidak dapat membuka koneksi ke room ${code}. Pastikan Host aktif lalu coba lagi.`
          );
          return;
        }
        this._clearTimers();
        this.hostConn = null;
        if (this._manualLeave || this.status === "full") return;
        if (this.room && this._lastJoinPayload && this._reconnectAttempts < 2) {
          this._scheduleGuestReconnect();
          return;
        }
        this._setStatus("disconnected", "Terputus dari Host");
        this.events.onError?.("Koneksi terputus dari Host.");
        this.events.onBanner?.("Koneksi terputus dari Host. Gunakan tombol Kembali ke Lobi jika perlu.");
      };

      conn.on("close", onLostHost);
      conn.on("error", onLostHost);
    };

    peer.on("open", (myId) => {
      if (this.peer !== peer) return;
      signalOpened = true;
      this.playerId = myId;
      this.localPlayer = createPlayerRecord({
        id: myId,
        name: payload.playerName || payload.name || "Petualang",
        characterId: payload.characterId || "ranger",
        weaponId: payload.weaponId || "sword",
        petId: payload.petId || "ember_fox",
        equipped: sanitizeEquipped(payload.equipped),
        level: payload.charLevel || payload.level || 1,
        maxHp: payload.maxHp || 400,
        slot: 1,
        ready: true,
        connected: true
      });
      this.events.onWelcome?.(myId);
      openHostDataChannel(false);
    });

    peer.on("error", (err) => {
      if (this.peer !== peer) return;
      const errType = err?.type || "";
      if (errType === "peer-unavailable") {
        clearJoinWatchdogs();
        this._destroyPeer();
        if (!this.room) this.mode = "idle";
        this._setStatus("disconnected", "Room tidak ditemukan");
        this.events.onError?.(`Room ${code} tidak ditemukan atau Host sudah keluar.`);
      } else if (this.room && !this._manualLeave && this._reconnectAttempts < 2) {
        clearJoinWatchdogs();
        this._scheduleGuestReconnect();
      } else if (!handshakeComplete) {
        failJoinAttempt(
          "Gangguan sinyal PeerJS",
          `Gagal terhubung ke room ${code} (${errType || "jaringan"}). Periksa internet lalu coba lagi.`
        );
      } else {
        this._setStatus("disconnected", "Koneksi terputus");
        this.events.onError?.("Koneksi terputus. Gagal terhubung ke room.");
      }
    });

    peer.on("disconnected", () => {
      if (this.peer !== peer || this._manualLeave || handshakeComplete) return;
      if (!signalOpened && typeof peer.reconnect === "function" && !peer.destroyed) {
        this._setStatusDetail("Menyambung ulang ke server sinyal...");
        try { peer.reconnect(); } catch {}
      }
    });

    peer.on("close", () => {
      if (this.peer !== peer || this._manualLeave || handshakeComplete) return;
      failJoinAttempt("Sesi ditutup", `Koneksi ke room ${code} ditutup sebelum terhubung. Coba lagi.`);
    });
  }

  _scheduleGuestReconnect() {
    if (this._manualLeave || !this._lastJoinPayload) return;
    this._reconnectAttempts += 1;
    this._clearTimers();
    this._setStatus("reconnecting", `Menghubungkan ulang (${this._reconnectAttempts}/2)...`);
    this.events.onBanner?.(`Koneksi terganggu — mencoba hubungkan ulang (${this._reconnectAttempts}/2)...`);
    this._reconnectTimer = setTimeout(() => {
      if (this._manualLeave || !this._lastJoinPayload) return;
      this.joinRoom(this._lastJoinPayload, true);
    }, 1200);
  }

  _handleGuestMessageFromHost(msg) {
    if (!msg || typeof msg !== "object" || typeof msg.type !== "string") return;
    switch (msg.type) {
      case "coop:error": {
        if (this._joinTimeout !== null) {
          clearTimeout(this._joinTimeout);
          this._joinTimeout = null;
        }
        if (this._joinRetryTimer !== null) {
          clearTimeout(this._joinRetryTimer);
          this._joinRetryTimer = null;
        }
        if (this._joinHandshakeTimer !== null) {
          clearInterval(this._joinHandshakeTimer);
          this._joinHandshakeTimer = null;
        }
        this._reconnectAttempts = 99;
        if (msg.code === "room_full") {
          this._setStatus("full", "Room penuh");
        } else {
          this._setStatus("disconnected", "Ditolak Host");
        }
        this.events.onError?.(typeof msg.message === "string" ? msg.message : "Gagal masuk room.");
        break;
      }
      case "coop:welcome": {
        if (this._joinTimeout !== null) {
          clearTimeout(this._joinTimeout);
          this._joinTimeout = null;
        }
        if (this._joinRetryTimer !== null) {
          clearTimeout(this._joinRetryTimer);
          this._joinRetryTimer = null;
        }
        if (this._joinHandshakeTimer !== null) {
          clearInterval(this._joinHandshakeTimer);
          this._joinHandshakeTimer = null;
        }
        this._reconnectAttempts = 0;
        this._lastHostMessageAt = Date.now();
        this.playerId = typeof msg.playerId === "string" ? msg.playerId : this.playerId;
        this.localPlayer.id = this.playerId;
        this.room = msg.room && typeof msg.room === "object" ? msg.room : null;
        this.sessionId = typeof msg.sessionId === "string" ? msg.sessionId : (typeof this.room?.sessionId === "string" ? this.room.sessionId : null);
        this.roundId = isFiniteNum(msg.roundId) ? msg.roundId : (isFiniteNum(this.room?.roundId) ? this.room.roundId : 0);
        if (this.room?.matchMode) this.matchMode = normalizeMatchMode(this.room.matchMode);
        this._setStatus("connected", "");
        this._startGuestHeartbeat();
        this.events.onWelcome?.(this.playerId);
        if (this.room) {
          this._syncRemoteMapFromPlayers(Array.isArray(this.room.players) ? this.room.players : []);
          this.events.onRoomState?.(this.room);
          this.events.onBanner?.(`Terhubung ke room ${this.room.code}!`);
        }
        break;
      }
      case "coop:room_state": {
        if (!msg.room || typeof msg.room !== "object") return;
        if (!this._isValidSessionPacket(msg, false)) return;
        if (!this.sessionId && typeof msg.room.sessionId === "string") this.sessionId = msg.room.sessionId;
        this.room = msg.room;
        this.matchMode = normalizeMatchMode(msg.room.matchMode);
        this._syncRemoteMapFromPlayers(Array.isArray(msg.room.players) ? msg.room.players : []);
        this.events.onRoomState?.(msg.room);
        break;
      }
      case "coop:next_level":
      case "coop:game_started": {
        if (!this._isValidSessionPacket(msg, false)) return;
        const incomingRound = isFiniteNum(msg.roundId) ? msg.roundId : (isFiniteNum(msg.snapshot?.roundId) ? msg.snapshot.roundId : (this.roundId + 1));
        if (incomingRound < this.roundId) return;
        this.roundId = incomingRound;
        if (typeof msg.sessionId === "string") this.sessionId = msg.sessionId;
        const isNextLevel = msg.type === "coop:next_level" || Boolean(msg.isNextLevel);
        this.duelResult = null;
        this.localPlayer.summons = [];
        if (msg.room && typeof msg.room === "object") {
          this.room = msg.room;
          this.matchMode = normalizeMatchMode(msg.room.matchMode);
        }
        if (this.room && isFiniteNum(msg.levelId)) {
          const cleanIncomingLv = Math.max(1, Math.min(50, Math.round(msg.levelId)));
          this.room.levelId = cleanIncomingLv;
          this.room.chapterId = Math.floor((cleanIncomingLv - 1) / 10) + 1;
        }
        if (msg.snapshot && typeof msg.snapshot === "object") {
          this.snapshot = msg.snapshot;
          this._syncRemoteMapFromPlayers(Array.isArray(msg.snapshot.players) ? msg.snapshot.players : []);
        }
        this.events.onGameStarted?.(this.room, this.snapshot, { isNextLevel, roundId: this.roundId });
        break;
      }
      case "coop:mission_state": {
        if (!this._isValidSessionPacket(msg, true)) return;
        const st = msg.state;
        if (!st || typeof st !== "object") return;
        const cleanState = {
          sessionId: this.sessionId,
          roundId: this.roundId,
          levelId: Math.max(1, Math.min(50, Number(st.levelId) || this.room?.levelId || 1)),
          sealStates: sanitizeSealStates(st.sealStates),
          sealsLit: Math.max(0, Math.min(4, Math.round(Number(st.sealsLit) || 0))),
          dragonSealed: Boolean(st.dragonSealed),
          dragonEggSpawned: Boolean(st.dragonEggSpawned),
          dragonEggCollected: Boolean(st.dragonEggCollected),
          collectedRelics: Array.isArray(st.collectedRelics) ? st.collectedRelics.filter((r) => typeof r === "string") : [],
          checkpointsReached: sanitizeCheckpoints(st.checkpointsReached),
          questPhase: sanitizeQuestPhase(st.questPhase),
          defeatedCount: Math.max(0, Math.round(Number(st.defeatedCount) || 0)),
          bossDefeatedCount: Math.max(0, Math.round(Number(st.bossDefeatedCount) || 0)),
          bossTarget: Math.max(0, Math.round(Number(st.bossTarget) || 0)),
          portalAwakened: Boolean(st.portalAwakened),
          missionObj: sanitizeMissionSyncPayload(st.missionObj),
          status: st.status === "victory" || st.status === "gameover" || st.status === "duel_result" ? st.status : "playing"
        };
        if (this.room && (cleanState.status === "victory" || cleanState.status === "gameover")) {
          this.room.status = cleanState.status;
        }
        if (this.snapshot && typeof this.snapshot === "object") {
          this.snapshot = {
            ...this.snapshot,
            sealStates: cleanState.sealStates,
            sealsLit: cleanState.sealsLit,
            dragonSealed: cleanState.dragonSealed,
            dragonEggSpawned: cleanState.dragonEggSpawned,
            dragonEggCollected: cleanState.dragonEggCollected,
            collectedRelics: cleanState.collectedRelics,
            checkpointsReached: cleanState.checkpointsReached,
            questPhase: cleanState.questPhase,
            defeatedCount: cleanState.defeatedCount,
            bossDefeatedCount: cleanState.bossDefeatedCount,
            bossTarget: cleanState.bossTarget,
            portalAwakened: cleanState.portalAwakened,
            missionObj: cleanState.missionObj,
            status: cleanState.status
          };
        }
        this.events.onMissionState?.(cleanState);
        if (this.snapshot) {
          this.events.onSnapshot?.(this.snapshot);
        }
        break;
      }
      case "coop:snapshot": {
        if (!msg.snapshot || typeof msg.snapshot !== "object" || !Array.isArray(msg.snapshot.players)) return;
        if (!this._isValidSessionPacket(msg, true)) return;
        this.snapshot = msg.snapshot;
        this._syncRemoteMapFromPlayers(msg.snapshot.players);
        this.events.onSnapshot?.(msg.snapshot);
        break;
      }
      case "coop:remote_action": {
        if (!this._isValidSessionPacket(msg, true)) return;
        if (typeof msg.playerId === "string" && msg.playerId !== this.playerId && msg.intent && typeof msg.intent === "object") {
          const remoteP = this.remotePlayers.get(msg.playerId) || null;
          this.events.onRemoteAction?.(msg.playerId, sanitizeActionIntent(msg.intent, remoteP, msg.playerId));
        }
        break;
      }
      case "coop:enemy_event": {
        if (!this._isValidSessionPacket(msg, true)) return;
        const cleanEvt = sanitizeEnemyEvent(msg.evt);
        if (cleanEvt) {
          this.events.onEnemyEvent?.(cleanEvt);
        }
        break;
      }
      case "coop:pvp_damage": {
        if (!this._isValidSessionPacket(msg, true)) return;
        if (typeof msg.targetId === "string") {
          this.events.onPvpDamage?.(msg);
        }
        break;
      }
      case "coop:duel_result": {
        if (!this._isValidSessionPacket(msg, true)) return;
        this.duelResult = msg.result && typeof msg.result === "object" ? msg.result : null;
        this.localPlayer.summons = [];
        if (msg.room && typeof msg.room === "object") {
          this.room = msg.room;
          this._syncRemoteMapFromPlayers(Array.isArray(msg.room.players) ? msg.room.players : []);
          this.events.onRoomState?.(msg.room);
        }
        if (this.duelResult) this.events.onDuelResult?.(this.duelResult);
        break;
      }
      case "coop:revive_complete": {
        if (!this._isValidSessionPacket(msg, true)) return;
        if (msg.targetId === this.playerId) {
          this.localPlayer.downed = false;
          this.localPlayer.bleedoutSec = 0;
          this.localPlayer.reviveProgress = 0;
          this.localPlayer.revivingCount = 0;
          this.localPlayer.reviveGraceSec = 0;
          this.localPlayer.hp = isFiniteNum(msg.hp)
            ? Math.max(1, Math.min(this.localPlayer.maxHp, Math.round(msg.hp)))
            : Math.max(1, Math.min(this.localPlayer.maxHp, Math.round(this.localPlayer.maxHp * 0.8)));
        }
        this.events.onPlayerRevived?.(msg);
        break;
      }
      case "coop:banner": {
        if (!this._isValidSessionPacket(msg, false)) return;
        if (typeof msg.text === "string" && msg.text.length > 0) this.events.onBanner?.(msg.text.slice(0, 180));
        break;
      }
      case "coop:pong": {
        if (isFiniteNum(msg.t)) {
          this.latencyMs = Math.max(1, Math.min(999, Math.round(Date.now() - msg.t)));
          this.events.onLatency?.(this.latencyMs);
        }
        break;
      }
    }
  }

  _syncRemoteMapFromPlayers(players) {
    if (!Array.isArray(players)) return;
    const seen = new Set();
    for (const p of players) {
      if (!p || typeof p !== "object" || typeof p.id !== "string") continue;
      if (p.id === this.playerId) {
        this.localPlayer.slot = p.slot;
        this.localPlayer.ready = p.ready;
        if (!this.isHost && this.getMatchMode() === "coop3") {
          const wasDowned = Boolean(this.localPlayer.downed);
          this.localPlayer.downed = Boolean(p.downed);
          this.localPlayer.bleedoutSec = round2(p.bleedoutSec ?? 0);
          this.localPlayer.reviveProgress = round2(p.reviveProgress ?? 0);
          this.localPlayer.revivingCount = Math.max(0, Math.round(Number(p.revivingCount) || 0));
          if ((p.downed || wasDowned) && isFiniteNum(p.hp)) {
            this.localPlayer.hp = Math.max(0, Math.min(this.localPlayer.maxHp, Math.round(p.hp)));
          }
        }
        continue;
      }
      seen.add(p.id);
      this.remotePlayers.set(p.id, { ...p });
    }
    for (const id of Array.from(this.remotePlayers.keys())) {
      if (!seen.has(id)) this.remotePlayers.delete(id);
    }
  }

  _startHostLoops() {
    this._clearTimers();
    const stepSec = SNAPSHOT_INTERVAL_MS / 1000;
    this._snapshotTimer = setInterval(() => {
      if (!this.isHost || !this.room || this.room.status !== "playing") return;
      const all = [this.localPlayer, ...this.remotePlayers.values()];
      let anyDowned = false;
      for (let i = 0; i < all.length; i++) {
        const p = all[i];
        if (p.shieldActive) {
          p.shieldSec = Math.max(0, round2((p.shieldSec || 0) - stepSec));
          if (p.shieldSec <= 0 || p.shieldHp <= 0) {
            const breakReason = p.shieldHp <= 0 ? "broken" : "expired";
            p.shieldActive = false;
            p.shieldHp = 0;
            p.shieldSec = 0;
            const expiryIntent = {
              kind: "shield_break",
              slot: "shield",
              reason: breakReason,
              senderId: p.id,
              x: round2(p.x),
              y: round2(p.y),
              z: round2(p.z),
              yaw: round2(p.yaw)
            };
            this._broadcastToGuests(this._tagGameplayPacket({ type: "coop:remote_action", playerId: p.id, intent: expiryIntent }), p.id);
            if (p.id !== this.playerId) {
              this.events.onRemoteAction?.(p.id, expiryIntent);
            }
          }
        }

        // Co-op 3D Revive Heal Circle authoritative simulation
        if (this.room.matchMode === "coop3" && p.connected && p.downed) {
          anyDowned = true;
          let healersCount = 0;
          let firstHealer = null;
          for (let j = 0; j < all.length; j++) {
            const q = all[j];
            if (!q || q.id === p.id || !q.connected || q.downed || q.hp <= 0) continue;
            const dist = Math.hypot((q.x || 0) - (p.x || 0), (q.z || 0) - (p.z || 0));
            if (dist <= REVIVE_CIRCLE_RADIUS) {
              healersCount += 1;
              if (!firstHealer) firstHealer = q;
            }
          }
          p.revivingCount = healersCount;
          if (healersCount > 0) {
            // Pause bleedout while teammate(s) stand inside the 3D revive circle
            p.reviveGraceSec = 1.6;
            const rate = (p.bleedoutSec || 0) <= 0
              ? (healersCount > 1 ? 0.30 : 0.20)
              : (healersCount > 1 ? 0.44 : 0.28);
            p.reviveProgress = round2(Math.min(1, (p.reviveProgress || 0) + rate * stepSec));
            p.hp = Math.max(1, Math.round(p.maxHp * 0.8 * p.reviveProgress));
            if (p.reviveProgress >= 1) {
              this._completeCoopRevive(p, firstHealer);
            }
          } else {
            if ((p.reviveGraceSec || 0) > 0) {
              p.reviveGraceSec = Math.max(0, round2(p.reviveGraceSec - stepSec));
            } else if ((p.reviveProgress || 0) > 0) {
              p.reviveProgress = Math.max(0, round2(p.reviveProgress - 0.08 * stepSec));
              p.hp = Math.round(p.maxHp * 0.8 * p.reviveProgress);
            }
            p.bleedoutSec = Math.max(0, round2((p.bleedoutSec || 0) - stepSec));
            if (p.bleedoutSec <= 0 && (p.reviveProgress || 0) > 0) {
              p.reviveProgress = 0;
              p.hp = 0;
            }
          }
        } else if (p.revivingCount || p.reviveProgress) {
          p.revivingCount = 0;
          p.reviveProgress = 0;
          p.reviveGraceSec = 0;
        }
      }
      if (anyDowned) {
        this._checkCoopSquadWipe();
      }
      if (this.room && this.room.status === "playing") {
        this._broadcastHostSnapshotNow();
      }
    }, SNAPSHOT_INTERVAL_MS);
  }

  _startGuestHeartbeat() {
    if (this._heartbeatTimer !== null) clearInterval(this._heartbeatTimer);
    this._lastHostMessageAt = Date.now();
    this._heartbeatTimer = setInterval(() => {
      if (this._manualLeave) return;
      if (this.hostConn && this.hostConn.open) {
        const elapsed = Date.now() - (this._lastHostMessageAt || Date.now());
        if (elapsed > 10500 && this.status === "connected") {
          try { this.hostConn.close(); } catch {}
          return;
        }
        try {
          this.hostConn.send({ type: "coop:ping", t: Date.now() });
        } catch {}
      }
    }, HEARTBEAT_INTERVAL_MS);
  }

  setRoomMode(nextMode) {
    const cleanMode = normalizeMatchMode(nextMode);
    this.matchMode = cleanMode;
    if (!this.room || !this.isHost || this.room.status !== "lobby") return;
    if (cleanMode === "duel1v1" && this.room.players.length > 2) {
      this.events.onError?.("Mode Duel 1v1 maksimal 2 pemain. Keluarkan pemain ke-3 dahulu.");
      return;
    }
    this.room.matchMode = cleanMode;
    this.room.maxPlayers = cleanMode === "duel1v1" ? 2 : 3;
    this._emitRoomState();
  }

  setReady(ready) {
    this.localPlayer.ready = Boolean(ready);
    if (this.mode === "placeholder") {
      this._emitRoomState();
      return;
    }
    if (this.isHost) {
      this._emitRoomState();
    } else if (this.hostConn && this.hostConn.open) {
      this.hostConn.send({ type: "coop:ready", sessionId: this.sessionId, ready: this.localPlayer.ready });
    }
  }

  setRoomLevel(levelId) {
    if (!this.isHost || !this.room) return;
    if (this.room.status !== "lobby" && this.room.status !== "duel_result") return;
    const cleanLv = Math.max(1, Math.min(50, Math.round(Number(levelId) || 1)));
    this.room.levelId = cleanLv;
    this.room.chapterId = Math.floor((cleanLv - 1) / 10) + 1;
    this._emitRoomState();
  }

  selectLoadout(loadout = {}) {
    if (loadout.characterId) this.localPlayer.characterId = loadout.characterId;
    if (loadout.weaponId) this.localPlayer.weaponId = loadout.weaponId;
    if (loadout.petId) this.localPlayer.petId = loadout.petId;
    if (loadout.equipped && typeof loadout.equipped === "object") {
      this.localPlayer.equipped = sanitizeEquipped(loadout.equipped);
    }
    if (loadout.charLevel) this.localPlayer.level = Math.max(1, Number(loadout.charLevel) || 1);
    if (loadout.maxHp) {
      this.localPlayer.maxHp = Math.max(100, Math.round(Number(loadout.maxHp) || 400));
      if (this.room?.status === "lobby" || this.room?.status === "duel_result") {
        this.localPlayer.hp = this.localPlayer.maxHp;
      }
    }
    if (this._lastJoinPayload) {
      this._lastJoinPayload = {
        ...this._lastJoinPayload,
        characterId: this.localPlayer.characterId,
        weaponId: this.localPlayer.weaponId,
        petId: this.localPlayer.petId,
        equipped: this.localPlayer.equipped,
        charLevel: this.localPlayer.level,
        maxHp: this.localPlayer.maxHp
      };
    }
    if (this.isHost && this.room && typeof loadout.levelId === "number") {
      const cleanLoadoutLv = Math.max(1, Math.min(50, Math.round(loadout.levelId)));
      this.room.levelId = cleanLoadoutLv;
      this.room.chapterId = Math.floor((cleanLoadoutLv - 1) / 10) + 1;
    }
    if (this.mode === "placeholder" || this.isHost) {
      this._emitRoomState();
    } else if (this.hostConn && this.hostConn.open) {
      this.hostConn.send({
        type: "coop:loadout",
        sessionId: this.sessionId,
        characterId: this.localPlayer.characterId,
        weaponId: this.localPlayer.weaponId,
        petId: this.localPlayer.petId,
        equipped: this.localPlayer.equipped,
        charLevel: this.localPlayer.level,
        maxHp: this.localPlayer.maxHp
      });
    }
  }

  _startAuthoritativeLevel({ isNextLevel = false } = {}) {
    if (!this.room || !this.isHost) return false;
    this.roundId += 1;
    this.duelResult = null;
    this.room.status = "playing";
    const allPlayers = [this.localPlayer, ...Array.from(this.remotePlayers.values())].sort((a, b) => a.slot - b.slot);
    allPlayers.forEach((p, idx) => {
      const sp = getSpawnForSlot(idx, this.room.matchMode);
      p.slot = idx;
      p.x = sp.x;
      p.y = 0;
      p.z = sp.z;
      p.yaw = sp.yaw;
      p.vx = 0;
      p.vz = 0;
      p.hp = p.maxHp;
      p.mana = 100;
      p.downed = false;
      p.bleedoutSec = 0;
      p.reviveProgress = 0;
      p.revivingCount = 0;
      p.reviveGraceSec = 0;
      p.lastReviveBoostAt = 0;
      p.shieldActive = false;
      p.shieldHp = 0;
      p.shieldMaxHp = 0;
      p.shieldSec = 0;
      p.fortifyActive = false;
      p.flying = false;
      p.flightKind = "none";
      p.dragonPitch = 0;
      p.dragonBreathing = false;
      p.attacking = false;
      p.summons = [];
      p.lastHurtAt = 0;
    });

    this.hostWorldState = {
      enemies: [],
      collectedRelics: [],
      destroyedObstacles: [],
      checkpointsReached: [],
      questPhase: this.room.matchMode === "duel1v1" ? "duel" : "enter_zone",
      sealStates: [false, false, false, false],
      sealsLit: 0,
      dragonSealed: false,
      dragonEggSpawned: false,
      dragonEggCollected: false,
      defeatedCount: 0,
      bossDefeatedCount: 0,
      bossTarget: 1,
      portalAwakened: false,
      missionObj: null,
      status: "playing"
    };

    const roomState = this._buildRoomState();
    const initialSnap = this._composeHostSnapshot();
    this.snapshot = initialSnap;

    this._broadcastToGuests(this._tagGameplayPacket({
      type: isNextLevel ? "coop:next_level" : "coop:game_started",
      isNextLevel: Boolean(isNextLevel),
      levelId: this.room.levelId,
      room: roomState,
      snapshot: initialSnap
    }));
    this.events.onGameStarted?.(roomState, initialSnap, { isNextLevel: Boolean(isNextLevel), roundId: this.roundId });
    return true;
  }

  startGame() {
    if (!this.room) return;
    if (this.mode === "placeholder") {
      this._startPlaceholderMatch(false);
      return;
    }
    if (!this.isHost) return;
    if (this.room.matchMode === "duel1v1" && this.remotePlayers.size < 1) {
      this.events.onError?.("Duel 1 vs 1 membutuhkan 2 pemain di dalam room.");
      return;
    }
    this._startAuthoritativeLevel({ isNextLevel: false });
  }

  advanceNextLevel() {
    if (!this.room) return false;
    if (this.room.matchMode === "duel1v1") return false;
    const currentLevel = Math.max(1, Math.min(50, Number(this.room.levelId) || 1));
    if (currentLevel >= 50) {
      this.events.onBanner?.("Semua 5 Chapter (50 Level) Ekspedisi Relik telah diselesaikan!");
      return false;
    }
    const nextLevel = Math.min(50, currentLevel + 1);
    const nextChapter = Math.floor((nextLevel - 1) / 10) + 1;
    if (this.mode === "placeholder") {
      this.room.levelId = nextLevel;
      this.room.chapterId = nextChapter;
      this._startPlaceholderMatch(true);
      return true;
    }
    if (!this.isHost) {
      this.events.onBanner?.("Hanya Host yang dapat melanjutkan ke level berikutnya.");
      return false;
    }
    this.room.levelId = nextLevel;
    this.room.chapterId = nextChapter;
    return this._startAuthoritativeLevel({ isNextLevel: true });
  }

  restartLevel() {
    if (this.mode === "placeholder") {
      this._startPlaceholderMatch(false);
      return;
    }
    if (this.room?.matchMode === "duel1v1") {
      this.requestRematch();
      return;
    }
    if (this.isHost) {
      this._startAuthoritativeLevel({ isNextLevel: false });
    } else {
      this.events.onBanner?.("Hanya Host yang dapat mengulang level.");
    }
  }

  requestRematch() {
    if (!this.room) return;
    if (this.isHost) {
      if (this.room.matchMode === "duel1v1" && this.remotePlayers.size < 1) {
        this.events.onError?.("Lawan sudah keluar dari room.");
        return;
      }
      this.duelRound += 1;
      this.startGame();
    } else if (this.hostConn && this.hostConn.open) {
      this.localPlayer.ready = true;
      this.hostConn.send({ type: "coop:rematch", sessionId: this.sessionId });
      this.events.onBanner?.("Status Siap tanding ulang terkirim — menunggu Host mulai!");
    }
  }

  leaveRoom() {
    this._manualLeave = true;
    this._lastJoinPayload = null;
    this._reconnectAttempts = 0;
    if (this.hostConn && this.hostConn.open) {
      try { this.hostConn.send({ type: "coop:leave", sessionId: this.sessionId }); } catch {}
    }
    this._destroyPeer();
    this.mode = "idle";
    this.isHost = false;
    this.sessionId = null;
    this.roundId = 0;
    this.room = null;
    this.snapshot = null;
    this.duelScores = {};
    this.duelRound = 1;
    this.duelResult = null;
    this.localPlayer.summons = [];
    this.remotePlayers.clear();
    this.latencyMs = null;
    this._setStatus("disconnected");
  }

  updateLocalPlayerTransform(state = {}) {
    if (typeof state.x === "number") this.localPlayer.x = round2(state.x);
    if (typeof state.y === "number") this.localPlayer.y = round2(state.y);
    if (typeof state.z === "number") this.localPlayer.z = round2(state.z);
    if (typeof state.yaw === "number") this.localPlayer.yaw = round2(state.yaw);
    if (typeof state.vx === "number") this.localPlayer.vx = round2(state.vx);
    if (typeof state.vz === "number") this.localPlayer.vz = round2(state.vz);
    if (typeof state.mana === "number") this.localPlayer.mana = Math.round(state.mana);
    if (this.getMatchMode() !== "duel1v1" || !this.isHost) {
      if (typeof state.shieldActive === "boolean") this.localPlayer.shieldActive = state.shieldActive;
      if (typeof state.shieldHp === "number") this.localPlayer.shieldHp = Math.max(0, Math.round(state.shieldHp));
      if (typeof state.shieldMaxHp === "number") this.localPlayer.shieldMaxHp = Math.max(0, Math.round(state.shieldMaxHp));
      if (typeof state.shieldSec === "number") this.localPlayer.shieldSec = Math.max(0, round2(state.shieldSec));
    } else if (state.shieldActive === false && this.localPlayer.shieldActive) {
      this.localPlayer.shieldActive = false;
      this.localPlayer.shieldHp = 0;
      this.localPlayer.shieldSec = 0;
    }
    if (typeof state.fortifyActive === "boolean") this.localPlayer.fortifyActive = state.fortifyActive;
    if (typeof state.flying === "boolean") this.localPlayer.flying = state.flying;
    if (typeof state.flightKind === "string") this.localPlayer.flightKind = state.flightKind;
    if (typeof state.dragonPitch === "number") this.localPlayer.dragonPitch = round2(clampNum(state.dragonPitch, -1.2, 1.2, 0));
    if (typeof state.dragonBreathing === "boolean") this.localPlayer.dragonBreathing = state.dragonBreathing;
    if (typeof state.attacking === "boolean") this.localPlayer.attacking = state.attacking;
    if (Array.isArray(state.summons)) {
      this.localPlayer.summons = sanitizeSummons(state.summons);
    }

    // In Co-op 3P, local HP mirrors gameplay HP unless downed (while downed, Host authoritatively drives revive circle HP); in Duel 1v1, Host controls HP authoritatively
    if (this.getMatchMode() !== "duel1v1" && typeof state.hp === "number") {
      if (!this.localPlayer.downed) {
        this.localPlayer.hp = Math.max(0, Math.min(this.localPlayer.maxHp, Math.round(state.hp)));
        if (this.localPlayer.hp <= 0) {
          this.localPlayer.downed = true;
          this.localPlayer.bleedoutSec = BLEEDOUT_DURATION_SEC;
          this.localPlayer.reviveProgress = 0;
          this.localPlayer.revivingCount = 0;
          this.localPlayer.reviveGraceSec = 0;
          if (this.isHost) this._checkCoopSquadWipe();
        }
      }
    }
    if (typeof state.maxHp === "number" && state.maxHp > 0) {
      this.localPlayer.maxHp = Math.round(state.maxHp);
    }

    if (this.mode === "peerjs" && !this.isHost && this.hostConn && this.hostConn.open && this.roundId > 0) {
      const now = Date.now();
      if (now - this._lastLocalSendAt >= SNAPSHOT_INTERVAL_MS) {
        this._lastLocalSendAt = now;
        try {
          this.hostConn.send(this._tagGameplayPacket({
            type: "coop:player_state",
            x: this.localPlayer.x,
            y: this.localPlayer.y,
            z: this.localPlayer.z,
            yaw: this.localPlayer.yaw,
            vx: this.localPlayer.vx,
            vz: this.localPlayer.vz,
            hp: this.localPlayer.hp,
            mana: this.localPlayer.mana,
            shieldActive: this.localPlayer.shieldActive,
            shieldHp: this.localPlayer.shieldHp,
            shieldMaxHp: this.localPlayer.shieldMaxHp,
            shieldSec: this.localPlayer.shieldSec,
            fortifyActive: this.localPlayer.fortifyActive,
            flying: this.localPlayer.flying,
            flightKind: this.localPlayer.flightKind,
            dragonPitch: this.localPlayer.dragonPitch,
            dragonBreathing: this.localPlayer.dragonBreathing,
            attacking: this.localPlayer.attacking,
            summons: this.localPlayer.summons
          }));
        } catch {}
      }
    }
  }

  updateHostWorldState(partial = {}) {
    if (!this.isHost || this.mode !== "peerjs") return;
    if (Array.isArray(partial.enemies)) this.hostWorldState.enemies = partial.enemies;
    if (Array.isArray(partial.collectedRelics)) this.hostWorldState.collectedRelics = partial.collectedRelics;
    if (Array.isArray(partial.destroyedObstacles)) this.hostWorldState.destroyedObstacles = partial.destroyedObstacles;
    if (Array.isArray(partial.checkpointsReached)) {
      this.hostWorldState.checkpointsReached = sanitizeCheckpoints(partial.checkpointsReached);
    }
    if (typeof partial.questPhase === "string") {
      this.hostWorldState.questPhase = sanitizeQuestPhase(partial.questPhase);
    }
    if (Array.isArray(partial.sealStates)) {
      this.hostWorldState.sealStates = sanitizeSealStates(partial.sealStates);
      this.hostWorldState.sealsLit = this.hostWorldState.sealStates.filter(Boolean).length;
    } else if (isFiniteNum(partial.sealsLit)) {
      this.hostWorldState.sealsLit = Math.max(0, Math.min(4, Math.round(partial.sealsLit)));
    }
    if (typeof partial.dragonSealed === "boolean") this.hostWorldState.dragonSealed = partial.dragonSealed;
    if (typeof partial.dragonEggSpawned === "boolean") this.hostWorldState.dragonEggSpawned = partial.dragonEggSpawned;
    if (typeof partial.dragonEggCollected === "boolean") this.hostWorldState.dragonEggCollected = partial.dragonEggCollected;
    if (isFiniteNum(partial.defeatedCount)) this.hostWorldState.defeatedCount = Math.max(0, Math.round(partial.defeatedCount));
    if (isFiniteNum(partial.bossDefeatedCount)) this.hostWorldState.bossDefeatedCount = Math.max(0, Math.round(partial.bossDefeatedCount));
    if (isFiniteNum(partial.bossTarget)) this.hostWorldState.bossTarget = Math.max(0, Math.round(partial.bossTarget));
    if (typeof partial.portalAwakened === "boolean") this.hostWorldState.portalAwakened = partial.portalAwakened;
    if (partial.missionObj !== undefined) {
      this.hostWorldState.missionObj = sanitizeMissionSyncPayload(partial.missionObj);
    }
    if (typeof partial.status === "string" && (partial.status === "playing" || partial.status === "victory" || partial.status === "gameover" || partial.status === "duel_result")) {
      this.hostWorldState.status = partial.status;
      if (this.room && (partial.status === "victory" || partial.status === "gameover")) {
        this.room.status = partial.status;
      }
    }
  }

  _buildMissionStatePayload() {
    return {
      sessionId: this.sessionId,
      roundId: this.roundId,
      levelId: this.room?.levelId || 1,
      sealStates: sanitizeSealStates(this.hostWorldState.sealStates),
      sealsLit: this.hostWorldState.sealsLit || 0,
      dragonSealed: Boolean(this.hostWorldState.dragonSealed),
      dragonEggSpawned: Boolean(this.hostWorldState.dragonEggSpawned),
      dragonEggCollected: Boolean(this.hostWorldState.dragonEggCollected),
      collectedRelics: Array.isArray(this.hostWorldState.collectedRelics) ? [...this.hostWorldState.collectedRelics] : [],
      checkpointsReached: sanitizeCheckpoints(this.hostWorldState.checkpointsReached),
      questPhase: sanitizeQuestPhase(this.hostWorldState.questPhase),
      defeatedCount: this.hostWorldState.defeatedCount || 0,
      bossDefeatedCount: this.hostWorldState.bossDefeatedCount || 0,
      bossTarget: this.hostWorldState.bossTarget || 0,
      portalAwakened: Boolean(this.hostWorldState.portalAwakened),
      missionObj: sanitizeMissionSyncPayload(this.hostWorldState.missionObj),
      status: this.hostWorldState.status || "playing"
    };
  }

  syncMissionState(partial = {}, immediate = true) {
    if (!this.isHost || this.mode !== "peerjs" || !this.room) return;
    this.updateHostWorldState(partial);
    const payload = this._buildMissionStatePayload();
    if (immediate) {
      this._broadcastToGuests(this._tagGameplayPacket({ type: "coop:mission_state", state: payload }));
      this.events.onMissionState?.(payload);
      this._broadcastHostSnapshotNow();
    }
  }

  _composeHostSnapshot() {
    const players = [this.localPlayer, ...Array.from(this.remotePlayers.values())]
      .sort((a, b) => a.slot - b.slot)
      .map((p) => ({
        id: p.id,
        name: p.name,
        characterId: p.characterId,
        weaponId: p.weaponId,
        petId: p.petId,
        equipped: sanitizeEquipped(p.equipped),
        level: p.level,
        slot: p.slot,
        ready: Boolean(p.ready),
        connected: p.connected,
        x: round2(p.x),
        y: round2(p.y),
        z: round2(p.z),
        yaw: round2(p.yaw),
        vx: round2(p.vx),
        vz: round2(p.vz),
        hp: Math.round(p.hp),
        maxHp: Math.round(p.maxHp),
        mana: Math.round(p.mana),
        downed: Boolean(p.downed),
        bleedoutSec: round2(p.bleedoutSec),
        reviveProgress: round2(p.reviveProgress || 0),
        revivingCount: Math.max(0, Math.round(p.revivingCount || 0)),
        shieldActive: Boolean(p.shieldActive && (p.shieldHp === undefined || p.shieldHp > 0)),
        shieldHp: Math.max(0, Math.round(p.shieldHp || 0)),
        shieldMaxHp: Math.max(0, Math.round(p.shieldMaxHp || 0)),
        shieldSec: round2(p.shieldSec || 0),
        fortifyActive: Boolean(p.fortifyActive),
        flying: Boolean(p.flying),
        flightKind: p.flightKind || "none",
        dragonPitch: round2(p.dragonPitch || 0),
        dragonBreathing: Boolean(p.dragonBreathing),
        attacking: Boolean(p.attacking),
        summons: sanitizeSummons(p.summons)
      }));

    return {
      mode: this.mode,
      sessionId: this.sessionId,
      roundId: this.roundId,
      matchMode: this.room?.matchMode || "coop3",
      hostId: this.room?.hostId || this.playerId,
      levelId: this.room?.levelId || 1,
      status: this.hostWorldState.status || "playing",
      duelRound: this.duelRound,
      duelScores: { ...this.duelScores },
      duelResult: this.duelResult,
      players,
      enemies: this.room?.matchMode === "duel1v1" ? [] : this.hostWorldState.enemies,
      collectedRelics: this.hostWorldState.collectedRelics,
      destroyedObstacles: this.hostWorldState.destroyedObstacles,
      checkpointsReached: sanitizeCheckpoints(this.hostWorldState.checkpointsReached),
      questPhase: sanitizeQuestPhase(this.hostWorldState.questPhase),
      sealStates: sanitizeSealStates(this.hostWorldState.sealStates),
      sealsLit: this.hostWorldState.sealsLit,
      dragonSealed: Boolean(this.hostWorldState.dragonSealed),
      dragonEggSpawned: Boolean(this.hostWorldState.dragonEggSpawned),
      dragonEggCollected: Boolean(this.hostWorldState.dragonEggCollected),
      defeatedCount: this.hostWorldState.defeatedCount,
      bossDefeatedCount: this.hostWorldState.bossDefeatedCount,
      bossTarget: this.hostWorldState.bossTarget,
      portalAwakened: this.hostWorldState.portalAwakened,
      missionObj: sanitizeMissionSyncPayload(this.hostWorldState.missionObj)
    };
  }

  _broadcastHostSnapshotNow() {
    if (!this.isHost || !this.room || this.mode !== "peerjs") return;
    const snap = this._composeHostSnapshot();
    this.snapshot = snap;
    this._broadcastToGuests(this._tagGameplayPacket({ type: "coop:snapshot", snapshot: snap }));
    this.events.onSnapshot?.(snap);
  }

  sendPvpHit(hit = {}) {
    if (this.mode !== "peerjs" || this.getMatchMode() !== "duel1v1" || this.roundId <= 0) return;
    if (this.isHost) {
      this._applyAuthoritativePvpHit(this.playerId, hit);
    } else if (this.hostConn && this.hostConn.open) {
      try {
        this.hostConn.send(this._tagGameplayPacket({ type: "coop:pvp_hit", ...hit }));
      } catch {}
    }
  }

  sendEnemyEvent(evt) {
    if (!this.isHost || this.mode !== "peerjs" || !this.room || this.room.status !== "playing") return;
    if (this.room.matchMode !== "coop3" || this.roundId <= 0) return;
    const cleanEvt = sanitizeEnemyEvent(evt);
    if (!cleanEvt) return;
    this._broadcastToGuests(this._tagGameplayPacket({ type: "coop:enemy_event", evt: cleanEvt }));
  }

  sendMissionAction(payload = {}) {
    if (this.mode !== "peerjs" || this.getMatchMode() !== "coop3" || this.roundId <= 0) return;
    if (this.isHost) {
      this.events.onHostMissionAction?.(payload, this.playerId);
    } else if (this.hostConn && this.hostConn.open) {
      try {
        this.hostConn.send(this._tagGameplayPacket({
          type: "coop:mission_action",
          action: typeof payload.action === "string" ? payload.action.slice(0, 24) : "",
          index: Math.max(0, Math.min(4, Math.round(Number(payload.index) || 0))),
          damage: Math.max(1, Math.min(999, Math.round(Number(payload.damage) || 5)))
        }));
      } catch {}
    }
  }

  send(msg) {
    if (!msg || typeof msg !== "object") return;
    if (this.mode === "placeholder") {
      if (msg.type === "coop:action" && msg.intent) {
        const bot = this.remotePlayers.get("placeholder_p2");
        if (bot) bot.attacking = true;
      }
      return;
    }
    if (this.mode !== "peerjs") return;

    if (this.isHost) {
      if (msg.type === "coop:action") {
        if (this.room?.status !== "playing" || this.roundId <= 0) return;
        const intent = sanitizeActionIntent(msg.intent, this.localPlayer, this.playerId);
        if (intent.kind === "shield") {
          const shHp = Math.min(420, Math.max(60, Math.round(Number(intent.shieldHp) || 180)));
          const shMax = Math.max(shHp, Math.min(420, Math.round(Number(intent.shieldMaxHp) || shHp)));
          const shDur = Math.min(7, Math.max(1, round2(Number(intent.shieldDuration) || 5.5)));
          this.localPlayer.shieldActive = true;
          this.localPlayer.shieldHp = shHp;
          this.localPlayer.shieldMaxHp = shMax;
          this.localPlayer.shieldSec = shDur;
          intent.shieldHp = shHp;
          intent.shieldMaxHp = shMax;
          intent.shieldDuration = shDur;
          this._broadcastHostSnapshotNow();
        } else if (intent.kind === "shield_break") {
          this.localPlayer.shieldActive = false;
          this.localPlayer.shieldHp = 0;
          this.localPlayer.shieldSec = 0;
          this._broadcastHostSnapshotNow();
        }
        this._broadcastToGuests(this._tagGameplayPacket({
          type: "coop:remote_action",
          playerId: this.playerId,
          intent
        }));
      } else if (msg.type === "coop:collect_relic" && msg.relicId) {
        if (!this.hostWorldState.collectedRelics.includes(msg.relicId)) {
          this.hostWorldState.collectedRelics.push(msg.relicId);
          this.syncMissionState({ collectedRelics: this.hostWorldState.collectedRelics }, true);
        }
      } else if (msg.type === "coop:destroy_obstacle" && msg.obstacleId) {
        if (!this.hostWorldState.destroyedObstacles.includes(msg.obstacleId)) {
          this.hostWorldState.destroyedObstacles.push(msg.obstacleId);
          this._broadcastHostSnapshotNow();
        }
      } else if (msg.type === "coop:enter_portal") {
        if (this.hostWorldState.status === "playing") {
          this.syncMissionState({ portalAwakened: true, status: "victory" }, true);
        }
      } else if (msg.type === "coop:player_damaged") {
        if (this.getMatchMode() === "coop3" && !this.localPlayer.downed) {
          const dmg = Math.round(clampNum(msg.damage, 1, 999, 1));
          this.localPlayer.hp = Math.max(0, this.localPlayer.hp - dmg);
          if (this.localPlayer.hp <= 0) {
            this.localPlayer.downed = true;
            this.localPlayer.bleedoutSec = BLEEDOUT_DURATION_SEC;
            this.localPlayer.reviveProgress = 0;
            this.localPlayer.revivingCount = 0;
            this.localPlayer.reviveGraceSec = 0;
          }
          this._checkCoopSquadWipe();
          this._broadcastHostSnapshotNow();
        }
      } else if (msg.type === "coop:revive_tick" && msg.targetPlayerId) {
        const target = this._getPlayerById(msg.targetPlayerId);
        this._applyCoopReviveBoost(this.localPlayer, target);
      }
      return;
    }

    // Guest sends to Host (tagged with current sessionId & roundId)
    if (this.hostConn && this.hostConn.open) {
      try {
        this.hostConn.send(this._tagGameplayPacket(msg));
      } catch {}
    }
  }

  // Optional local placeholder simulation (offline test without PeerJS peer)
  createPlaceholderRoom(localInfo = {}) {
    this._destroyPeer();
    this.mode = "placeholder";
    this.isHost = true;
    this.matchMode = "coop3";
    const roomCode = `UJI${Math.floor(100 + Math.random() * 899)}`;
    const localId = "placeholder_p1";
    this.playerId = localId;

    this.localPlayer = createPlayerRecord({
      id: localId,
      name: localInfo.name || "Petualang",
      characterId: localInfo.characterId || "ranger",
      weaponId: localInfo.weaponId || "sword",
      petId: localInfo.petId || "ember_fox",
      equipped: sanitizeEquipped(localInfo.equipped),
      level: localInfo.level || 1,
      maxHp: localInfo.maxHp || 460,
      slot: 0,
      ready: true
    });

    const p2Char = this.localPlayer.characterId === "mage" ? "paladin" : "mage";
    const p2Weapon = p2Char === "paladin" ? "hammer" : "staff";
    this.remotePlayers.clear();
    this.remotePlayers.set("placeholder_p2", createPlayerRecord({
      id: "placeholder_p2",
      name: "Ksatria Uji (Bot)",
      characterId: p2Char,
      weaponId: p2Weapon,
      petId: "frost_owl",
      level: Math.max(1, this.localPlayer.level),
      maxHp: 460,
      slot: 1,
      x: 2.8,
      z: 6.2,
      ready: true
    }));

    this.room = {
      code: roomCode,
      hostId: localId,
      matchMode: "coop3",
      mode: "placeholder",
      levelId: Number(localInfo.levelId) || 1,
      maxPlayers: 3,
      scalingMult: 1.35,
      status: "lobby",
      inviteUrl: "",
      players: [this.localPlayer, this.remotePlayers.get("placeholder_p2")]
    };
    this.latencyMs = 1;
    this.events.onWelcome?.(localId);
    this._setStatus("connected");
    this._emitRoomState();
    this.events.onBanner?.(`Room Uji Lokal ${roomCode} aktif (Bot pendamping).`);
  }

  _startPlaceholderMatch(isNextLevel = false) {
    if (!this.room) return;
    this.room.status = "playing";
    const allPlayers = [this.localPlayer, ...Array.from(this.remotePlayers.values())];
    allPlayers.forEach((p, idx) => {
      const sp = getSpawnForSlot(idx, "coop3");
      p.x = sp.x;
      p.y = 0;
      p.z = sp.z;
      p.yaw = sp.yaw;
      p.hp = p.maxHp;
      p.mana = 100;
      p.downed = false;
      p.bleedoutSec = 0;
      p.shieldActive = false;
      p.shieldHp = 0;
      p.shieldSec = 0;
    });
    const snap = {
      mode: "placeholder",
      matchMode: "coop3",
      hostId: this.playerId,
      levelId: this.room.levelId,
      status: "playing",
      players: allPlayers.map((p) => ({ ...p, equipped: sanitizeEquipped(p.equipped) })),
      enemies: [],
      collectedRelics: [],
      destroyedObstacles: [],
      sealStates: [false, false, false, false],
      sealsLit: 0,
      dragonSealed: false,
      dragonEggSpawned: false,
      dragonEggCollected: false,
      defeatedCount: 0,
      bossDefeatedCount: 0,
      bossTarget: 1,
      portalAwakened: false
    };
    this.snapshot = snap;
    this.events.onGameStarted?.(this._buildRoomState(), snap, { isNextLevel: Boolean(isNextLevel) });
  }

  stepPlaceholderSync(dt, getTerrainY) {
    if (this.mode !== "placeholder" || !this.room || this.room.status !== "playing") return;
    this._placeholderTime += dt;
    const p2 = this.remotePlayers.get("placeholder_p2");
    if (!p2) return;
    this._placeholderAiState.orbitAngle += dt * 0.55;
    const targetX = this.localPlayer.x + Math.cos(this._placeholderAiState.orbitAngle) * 3.4;
    const targetZ = this.localPlayer.z + Math.sin(this._placeholderAiState.orbitAngle) * 3.4;
    const dx = targetX - p2.x;
    const dz = targetZ - p2.z;
    const dist = Math.hypot(dx, dz);
    const speed = dist > 0.35 ? Math.min(7.5, dist * 2.4) : 0;
    if (dist > 0.1) {
      p2.vx = (dx / dist) * speed;
      p2.vz = (dz / dist) * speed;
      p2.x = round2(p2.x + p2.vx * dt);
      p2.z = round2(p2.z + p2.vz * dt);
      p2.yaw = round2(Math.atan2(dx, dz));
    } else {
      p2.vx = 0;
      p2.vz = 0;
    }
    p2.y = round2(typeof getTerrainY === "function" ? getTerrainY(p2.x, p2.z) : 0);
    p2.attacking = Math.sin(this._placeholderTime * 2.2) > 0.72;

    const snap = {
      mode: "placeholder",
      matchMode: "coop3",
      hostId: this.playerId,
      levelId: this.room.levelId,
      status: "playing",
      players: [{ ...this.localPlayer }, { ...p2 }],
      enemies: [],
      collectedRelics: [],
      destroyedObstacles: [],
      defeatedCount: 0,
      bossDefeatedCount: 0,
      bossTarget: 1,
      portalAwakened: false
    };
    this.snapshot = snap;
    this.events.onSnapshot?.(snap);
  }
}

function syncCoopWorldSnapshot({
  snapshot,
  isHost = false,
  destroyedObstacles,
  worldController,
  relicPedestals,
  enemies,
  arenaSeals = null,
  dragonEgg = null,
  getGroundY = null,
  onSyncLevel10State = null,
  onRebuildEnemy = null,
  levelConfig,
  dt = 0.016,
  angleDeltaFn
}) {
  if (!snapshot) return;
  if (snapshot.mode === "placeholder") return;

  if (Array.isArray(snapshot.destroyedObstacles)) {
    for (let i = 0; i < snapshot.destroyedObstacles.length; i++) {
      const oid = snapshot.destroyedObstacles[i];
      if (typeof oid === "string" && !destroyedObstacles.has(oid)) {
        destroyedObstacles.add(oid);
        worldController.setIcePillarBroken(oid, true);
      }
    }
  }

  if (snapshot.matchMode === "duel1v1") return;

  if (Array.isArray(snapshot.collectedRelics)) {
    _collectedRelicSetPool.clear();
    for (let i = 0; i < snapshot.collectedRelics.length; i++) {
      _collectedRelicSetPool.add(snapshot.collectedRelics[i]);
    }
    const target = levelConfig?.relicTarget || 0;
    for (let idx = 0; idx < relicPedestals.length && idx < target; idx++) {
      const ped = relicPedestals[idx];
      if (_collectedRelicSetPool.has(ped.id) && !ped.collected) {
        ped.collected = true;
        ped.crystal.visible = false;
        ped.runeRing.visible = false;
        ped.beam.visible = false;
      }
    }
  }

  // Non-host clients mirror Host's authoritative checkpoints, Level 10 seals, dragon egg, and enemy state!
  if (!isHost) {
    if (Array.isArray(snapshot.checkpointsReached) && typeof worldController?.syncCheckpoints === "function") {
      worldController.syncCheckpoints(snapshot.checkpointsReached);
    }
    const sealTargetCount = levelConfig?.sealTarget || (snapshot.levelId === 10 ? 4 : (snapshot.levelId === 20 || snapshot.levelId === 30 || snapshot.levelId === 40 || snapshot.levelId === 50) ? 3 : 0);
    if (sealTargetCount > 0 && Array.isArray(arenaSeals)) {
      const sealStates = Array.isArray(snapshot.sealStates) ? snapshot.sealStates : null;
      let litCount = 0;
      for (let i = 0; i < arenaSeals.length && i < sealTargetCount; i++) {
        const seal = arenaSeals[i];
        if (!seal) continue;
        const shouldBeLit = sealStates ? Boolean(sealStates[i]) : i < (snapshot.sealsLit || 0);
        if (shouldBeLit !== Boolean(seal.lit)) {
          seal.setLit(shouldBeLit);
          seal.chargeProgress = shouldBeLit ? 1 : 0;
        }
        if (shouldBeLit) litCount += 1;
        if ((snapshot.dragonSealed || ((snapshot.levelId === 20 || snapshot.levelId === 30 || snapshot.levelId === 40 || snapshot.levelId === 50) && snapshot.bossDefeatedCount >= 1)) && seal.tetherMesh) {
          seal.tetherMesh.visible = false;
        }
      }
      const eggSpawned = snapshot.levelId === 10 && Boolean(snapshot.dragonEggSpawned);
      const eggCollected = snapshot.levelId === 10 && Boolean(snapshot.dragonEggCollected);
      if (snapshot.levelId === 10 && dragonEgg && dragonEgg.root) {
        dragonEgg.spawned = eggSpawned;
        dragonEgg.collected = eggCollected;
        if (eggSpawned && !eggCollected) {
          const gy = typeof getGroundY === "function" ? getGroundY(0, 0) : 0;
          dragonEgg.root.position.set(0, gy, 0);
          dragonEgg.root.visible = true;
        } else {
          dragonEgg.root.visible = false;
        }
      }
      if (typeof onSyncLevel10State === "function") {
        onSyncLevel10State(litCount, eggSpawned, eggCollected);
      }
    }

    if (Array.isArray(snapshot.enemies)) {
      const smooth = 1 - Math.exp(-12 * Math.min(0.08, Math.max(0.004, dt)));
      for (let i = 0; i < snapshot.enemies.length; i++) {
        const se = snapshot.enemies[i];
        if (!se || !Number.isInteger(se.idx)) continue;
        let e = enemies[se.idx];
        if (!e) continue;
        if (typeof se.ar === "string" && se.ar.length > 0 && !e.isBoss && e.archetype !== se.ar && typeof onRebuildEnemy === "function") {
          const rebuilt = onRebuildEnemy(se.idx, se.ar, isFiniteNum(se.maxHp) && se.maxHp > 0 ? se.maxHp : e.maxHp);
          if (rebuilt) e = rebuilt;
        }
        if (isFiniteNum(se.maxHp) && se.maxHp > 0) e.maxHp = se.maxHp;
        if (isFiniteNum(se.hp)) e.hp = Math.max(0, Math.min(e.maxHp, se.hp));
        e.defeated = Boolean(se.defeated);
        if (typeof se.enraged === "boolean") e.enraged = se.enraged;
        if (typeof se.stunned === "boolean") e.stunTimer = se.stunned ? Math.max(e.stunTimer, 0.3) : 0;
        if (typeof se.phased === "boolean") e.phaseTimer = se.phased ? Math.max(e.phaseTimer || 0, 0.25) : 0;

        if (e.defeated) {
          e.root.visible = false;
          e.hpBarGroup.visible = false;
          if (e.telegraphMesh) e.telegraphMesh.visible = false;
          if (e.dirTelegraphGroup) e.dirTelegraphGroup.visible = false;
        } else {
          e.root.visible = true;
          if (isFiniteNum(se.x) && isFiniteNum(se.z)) {
            const targetY = isFiniteNum(se.y) ? se.y : e.root.position.y;
            const jumpDist = Math.hypot(se.x - e.root.position.x, se.z - e.root.position.z);
            if (jumpDist > 12) {
              e.root.position.set(se.x, targetY, se.z);
            } else {
              e.root.position.x += (se.x - e.root.position.x) * smooth;
              e.root.position.y += (targetY - e.root.position.y) * smooth;
              e.root.position.z += (se.z - e.root.position.z) * smooth;
            }
          }
          if (isFiniteNum(se.yaw)) {
            const delta = typeof angleDeltaFn === "function"
              ? angleDeltaFn(e.root.rotation.y, se.yaw)
              : (se.yaw - e.root.rotation.y);
            e.root.rotation.y += delta * smooth;
          }
          if (isFiniteNum(se.flightY)) {
            e.flightY = se.flightY;
          }
          const ratio = e.hp / Math.max(1, e.maxHp);
          e.hpBarGroup.visible = e.isBoss || e.hp < e.maxHp;
          e.hpFillMesh.scale.x = Math.max(0.01, ratio);
          e.hpFillMesh.position.x = -(1 - ratio) * 0.53;
          if (e.poiseFillMesh && e.poiseFillMat && isFiniteNum(se.pr)) {
            const pr = Math.max(0.01, Math.min(1, se.pr));
            e.poiseFillMesh.scale.x = pr;
            e.poiseFillMesh.position.x = -(1 - pr) * 0.53;
            e.poiseFillMat.color.setHex(e.stunTimer > 0 ? 0x38bdf8 : 0xfbbf24);
          }
        }
      }
    }
  }
}

const _remoteAnimCfg = {
  elapsed: 0,
  speed: 0,
  grounded: true,
  velY: 0,
  groundOffset: 0,
  isDragonFlight: false,
  isTornadoFlight: false,
  isAttacking: false,
  isCasting: false,
  activeWeapon: "sword",
  skillCooldownRatio: 0,
  skillReady: true
};

function syncCoopRemotePlayersToScene({
  scene,
  camera,
  remoteMeshMap,
  seenIdPool,
  snapshot,
  localPlayerId,
  isSoftwareGl,
  createRemoteMesh,
  disposeTree,
  angleDeltaFn,
  dt
}) {
  if (!snapshot) {
    if (remoteMeshMap.size > 0) {
      for (const [, rp] of remoteMeshMap.entries()) {
        scene.remove(rp.root);
        disposeTree(rp.root, false);
      }
      remoteMeshMap.clear();
    }
    return;
  }

  const isDuel = snapshot.matchMode === "duel1v1";
  const seen = seenIdPool || new Set();
  seen.clear();

  for (const player of snapshot.players || []) {
    if (player.id === localPlayerId || !player.connected) continue;
    seen.add(player.id);
    let rp = remoteMeshMap.get(player.id);
    const slotColor = isDuel
      ? DUEL_ENEMY_COLOR
      : PLAYER_SLOT_COLORS[(player.slot ?? 1) % PLAYER_SLOT_COLORS.length];

    const px = isFiniteNum(player.x) ? player.x : 0;
    const py = isFiniteNum(player.y) ? player.y : 0;
    const pz = isFiniteNum(player.z) ? player.z : 0;
    const pyaw = isFiniteNum(player.yaw) ? player.yaw : 0;

    const nextEqKey = getEquippedVisualKey(player.equipped);
    if (!rp) {
      rp = createRemoteMesh(
        player.id,
        isSoftwareGl,
        player.characterId || "ranger",
        player.weaponId || "sword",
        slotColor,
        player.petId || "ember_fox"
      );
      rp.isDuelEnemy = isDuel;
      rp.equippedKey = nextEqKey;
      const initEqVis = getEquipmentModifiers(sanitizeEquipped(player.equipped), null).visuals;
      applyHeroSkin(rp.hero, rp.characterId, slotColor, initEqVis);
      syncWeaponAugmentPlacement(rp.hero, rp.weaponId);
      rp.root.position.set(px, py, pz);
      rp.root.rotation.y = pyaw;
      rp.targetX = px;
      rp.targetY = py;
      rp.targetZ = pz;
      rp.targetYaw = pyaw;
      scene.add(rp.root);
      remoteMeshMap.set(player.id, rp);
    }

    // Sync character/weapon/pet/equipment changes dynamically (zero per-frame allocations)
    if (rp.characterId !== player.characterId || rp.isDuelEnemy !== isDuel || rp.equippedKey !== nextEqKey) {
      rp.characterId = player.characterId || "ranger";
      rp.isDuelEnemy = isDuel;
      rp.equippedKey = nextEqKey;
      const eqVis = getEquipmentModifiers(sanitizeEquipped(player.equipped), null).visuals;
      applyHeroSkin(rp.hero, rp.characterId, slotColor, eqVis);
      syncWeaponAugmentPlacement(rp.hero, rp.weaponId);
      if (rp.characterId !== "dragon_tamer") {
        rp.remoteDragonFlightTimer = 0;
        rp.remoteDragonBreathTimer = 0;
        if (rp.dragon?.root) rp.dragon.root.visible = false;
      }
    }
    if (rp.weaponId !== player.weaponId) {
      rp.weaponId = player.weaponId || "sword";
      Object.keys(rp.hero.weaponMeshes).forEach((wk) => {
        rp.hero.weaponMeshes[wk].visible = wk === rp.weaponId;
      });
      syncWeaponAugmentPlacement(rp.hero, rp.weaponId);
    }
    if (rp.pet && rp.petId !== (player.petId || "ember_fox")) {
      rp.petId = player.petId || "ember_fox";
      rp.sharkTelegraphTimer = 0;
      rp.sharkLungeTimer = 0;
      rp.petTelegraphTimer = 0;
      rp.petCastTimer = 0;
      applyPetSkin(rp.pet, rp.petId);
    }

    rp.targetX = px;
    rp.targetY = py;
    rp.targetZ = pz;
    rp.targetYaw = pyaw;

    const blend = 1 - Math.exp(-13 * Math.min(0.08, Math.max(0.004, dt)));
    const distJump = Math.hypot(rp.targetX - rp.root.position.x, rp.targetZ - rp.root.position.z);
    if (distJump > 12) {
      rp.root.position.set(rp.targetX, rp.targetY, rp.targetZ);
    } else {
      rp.root.position.x += (rp.targetX - rp.root.position.x) * blend;
      rp.root.position.y += (rp.targetY - rp.root.position.y) * blend;
      rp.root.position.z += (rp.targetZ - rp.root.position.z) * blend;
    }
    const yawDiff = typeof angleDeltaFn === "function"
      ? angleDeltaFn(rp.root.rotation.y, rp.targetYaw)
      : (rp.targetYaw - rp.root.rotation.y);
    rp.root.rotation.y += yawDiff * blend;

    rp.animTime += dt;
    rp.hitFlashTimer = Math.max(0, (rp.hitFlashTimer || 0) - dt);
    rp.remoteActionTimer = Math.max(0, (rp.remoteActionTimer || 0) - dt);
    rp.remoteShieldFlash = Math.max(0, (rp.remoteShieldFlash || 0) - dt);
    rp.remoteWitchFlightTimer = Math.max(0, (rp.remoteWitchFlightTimer || 0) - dt);
    rp.remoteDragonFlightTimer = Math.max(0, (rp.remoteDragonFlightTimer || 0) - dt);
    rp.remoteDragonBreathTimer = Math.max(0, (rp.remoteDragonBreathTimer || 0) - dt);
    if (rp.remoteShieldOverrideTimer > 0) {
      rp.remoteShieldOverrideTimer = Math.max(0, rp.remoteShieldOverrideTimer - dt);
      if (rp.remoteShieldOverrideTimer === 0) rp.remoteShieldOverride = null;
    }

    const isWitchFlying = Boolean((player.flying && (player.flightKind === "witch" || rp.characterId === "mage")) || rp.remoteWitchFlightTimer > 0);
    const isDragonFlying = Boolean((player.flying && (player.flightKind === "dragon" || rp.characterId === "dragon_tamer")) || rp.remoteDragonFlightTimer > 0);
    const speed = Math.hypot(player.vx || 0, player.vz || 0);
    _remoteAnimCfg.elapsed = rp.animTime;
    _remoteAnimCfg.speed = speed;
    _remoteAnimCfg.grounded = !(player.flying || isWitchFlying || isDragonFlying);
    _remoteAnimCfg.velY = 0;
    _remoteAnimCfg.groundOffset = player.flying || isWitchFlying || isDragonFlying ? 1.5 : 0;
    _remoteAnimCfg.isDragonFlight = isDragonFlying;
    _remoteAnimCfg.isTornadoFlight = isWitchFlying;
    _remoteAnimCfg.isAttacking = Boolean(player.attacking || rp.remoteActionTimer > 0);
    _remoteAnimCfg.isCasting = rp.remoteActionTimer > 0.14;
    _remoteAnimCfg.downed = Boolean(player.downed);
    _remoteAnimCfg.activeWeapon = rp.weaponId;
    animatePlayerCharacter(rp.hero, _remoteAnimCfg, dt);

    // Witch wings visibility synced with remote Ultimate flight
    if (rp.hero.witchWingsGroup) {
      rp.hero.witchWingsGroup.visible = isWitchFlying;
    }

    // Remote Vael 3D Fire Dragon mount (dibangun lazy 1x lalu dipakai ulang agar ringan di HP)
    if (isDragonFlying) {
      if (!rp.dragon) {
        rp.dragon = createDragonMount(isSoftwareGl);
        rp.dragon.root.position.set(0, -0.46, 0);
        rp.root.add(rp.dragon.root);
      }
      rp.dragon.root.visible = true;
      const dr = rp.dragon;
      const drFlap = Math.sin(rp.animTime * 8.4);
      dr.leftWingPivot.rotation.z = 0.22 + drFlap * 0.56;
      dr.rightWingPivot.rotation.z = -0.22 - drFlap * 0.56;
      dr.tailGroup.rotation.y = Math.sin(rp.animTime * 6.2) * 0.24;
      if (isFiniteNum(player.dragonPitch)) {
        rp.remoteDragonPitch = (rp.remoteDragonPitch || 0) + (player.dragonPitch - (rp.remoteDragonPitch || 0)) * blend;
      }
      const breathing = rp.remoteDragonBreathTimer > 0 || Boolean(player.dragonBreathing);
      const targetPitch = rp.remoteDragonPitch || 0;
      dr.neckGroup.rotation.x = -0.04 + Math.sin(rp.animTime * 3.8) * 0.05 + targetPitch * 0.42;
      dr.headGroup.rotation.x = targetPitch * 0.58;
      dr.jawPivot.rotation.x = breathing ? 0.54 : 0.08 + Math.abs(drFlap) * 0.06;
      if (dr.jawEmberMesh) {
        dr.jawEmberMesh.visible = breathing;
        if (breathing) {
          const jScale = 0.9 + Math.sin(rp.animTime * 28) * 0.2;
          dr.jawEmberMesh.scale.setScalar(jScale);
        }
      }
      dr.breathConeMesh.visible = breathing;
      if (breathing && dr.breathConeMat) {
        dr.breathConeMat.opacity = 0.42 + Math.sin(rp.animTime * 30) * 0.22;
      }
    } else if (rp.dragon?.root && rp.dragon.root.visible) {
      rp.dragon.root.visible = false;
      rp.dragon.breathConeMesh.visible = false;
      if (rp.dragon.jawEmberMesh) rp.dragon.jawEmberMesh.visible = false;
    }

    // Remote Acrobat Blade Tempest spin
    if (rp.remoteBladeTempestTimer > 0) {
      rp.hero.bodyGroup.rotation.y += dt * 16;
    } else if (rp.hero.bodyGroup.rotation.y !== 0) {
      rp.hero.bodyGroup.rotation.y = 0;
    }

    // Remote weapon slash arc animation (reuses hero's prebuilt slashArcMesh)
    if (rp.slashTimer > 0 && rp.hero.slashArcMesh && rp.hero.slashArcMaterial) {
      rp.slashTimer = Math.max(0, rp.slashTimer - dt);
      const maxD = Math.max(0.05, rp.slashMaxDur || 0.24);
      const progress = 1 - rp.slashTimer / maxD;
      rp.hero.slashArcMaterial.opacity = (rp.slashTimer / maxD) * 0.88;
      rp.hero.slashArcMesh.rotation.z = (rp.slashStartAngle || -Math.PI * 0.85) + progress * (rp.slashSweep || 1.65);
      rp.hero.slashArcMesh.visible = rp.slashTimer > 0;
    } else if (rp.hero.slashArcMesh && rp.hero.slashArcMesh.visible) {
      rp.hero.slashArcMesh.visible = false;
    }

    // Remote skill/ulti/shield pulse ring animation (reuses hero's prebuilt pulseRing)
    if (rp.pulseTimer > 0 && rp.hero.pulseRing && rp.hero.pulseMaterial) {
      rp.pulseTimer = Math.max(0, rp.pulseTimer - dt);
      const maxP = Math.max(0.08, rp.pulseMaxDur || 0.48);
      const prog = 1 - rp.pulseTimer / maxP;
      rp.hero.pulseRing.scale.setScalar((rp.pulseBaseScale || 1) * (1 + prog * 9.5));
      rp.hero.pulseMaterial.opacity = (1 - prog) * 0.85;
      rp.hero.pulseRing.visible = rp.pulseTimer > 0;
    } else if (rp.hero.pulseRing && rp.hero.pulseRing.visible) {
      rp.hero.pulseRing.visible = false;
    }

    // Hit flash feedback on PvP hit
    rp.hero.bodyGroup.visible = rp.hitFlashTimer > 0 ? Math.floor(rp.hitFlashTimer * 24) % 2 === 0 : true;

    // Remote shield dome & downed ring (reuses single dome mesh/material, instant event override + snapshot sync)
    if (rp.hero.shieldDomeMesh) {
      const snapShieldActive = Boolean(player.shieldActive) && (player.shieldMaxHp ? (player.shieldHp || 0) > 0 : true);
      let shActive = snapShieldActive;
      if (rp.remoteShieldOverride === "active") {
        shActive = true;
      } else if (rp.remoteShieldOverride === "broken") {
        shActive = false;
      }
      if (snapShieldActive && rp.remoteShieldOverride !== "broken") {
        rp.remoteShieldHp = player.shieldHp || rp.remoteShieldHp;
        rp.remoteShieldMaxHp = Math.max(rp.remoteShieldMaxHp || 0, player.shieldMaxHp || 0);
        if (typeof player.shieldSec === "number" && player.shieldSec > 0) {
          rp.remoteShieldTimer = player.shieldSec;
        }
      } else if (shActive && rp.remoteShieldTimer > 0) {
        rp.remoteShieldTimer = Math.max(0, rp.remoteShieldTimer - dt);
        if (rp.remoteShieldTimer <= 0) shActive = false;
      } else if (!shActive) {
        rp.remoteShieldTimer = 0;
        rp.remoteShieldHp = 0;
      }

      rp.hero.shieldDomeMesh.visible = shActive;
      if (shActive) {
        const curShHp = rp.remoteShieldOverride === "active" && !snapShieldActive ? (rp.remoteShieldHp || 180) : (player.shieldHp || rp.remoteShieldHp || 180);
        const curShMax = Math.max(1, player.shieldMaxHp || rp.remoteShieldMaxHp || curShHp);
        const curShSec = player.shieldSec > 0 ? player.shieldSec : (rp.remoteShieldTimer || 0);
        const shRatio = Math.max(0, Math.min(1, curShHp / curShMax));
        const lowSh = shRatio <= 0.3 || (curShSec > 0 && curShSec <= 1.2);
        const flashing = rp.remoteShieldFlash > 0;
        rp.hero.shieldDomeMesh.rotation.y += dt * (lowSh ? 3.2 : 1.5);
        const sPulse = flashing ? 1.07 : lowSh ? 0.96 + Math.sin(rp.animTime * 20) * 0.045 : 1.0 + Math.sin(rp.animTime * 7) * 0.02;
        rp.hero.shieldDomeMesh.scale.setScalar(sPulse);
        if (rp.hero.shieldDomeMaterial) {
          rp.hero.shieldDomeMaterial.color.setHex(flashing ? 0xfffbeb : shRatio <= 0.3 ? 0xf43f5e : shRatio <= 0.6 ? 0xf97316 : 0xfbbf24);
          rp.hero.shieldDomeMaterial.opacity = flashing
            ? 0.56
            : lowSh
              ? 0.16 + Math.abs(Math.sin(rp.animTime * 18)) * 0.28
              : 0.2 + shRatio * 0.14 + Math.sin(rp.animTime * 8) * 0.05;
        }
      }
    }
    // Dedicated pooled 3D Revive Heal Circle replaces legacy downedRing in Co-op
    rp.downedRing.visible = false;

    // Companion pet hover & attack lunge animation
    if (rp.pet) {
      if (rp.petId === "none") {
        rp.pet.root.visible = false;
      } else {
        rp.pet.root.visible = true;
        if (rp._petBaseX === undefined) rp._petBaseX = rp.pet.root.position.x;
        if (rp._petBaseZ === undefined) rp._petBaseZ = rp.pet.root.position.z;
        rp.petCastTimer = Math.max(0, (rp.petCastTimer || 0) - dt);
        if (rp.petId === "tiger_shark") {
          rp.sharkTelegraphTimer = Math.max(0, (rp.sharkTelegraphTimer || 0) - dt);
          rp.sharkLungeTimer = Math.max(0, (rp.sharkLungeTimer || 0) - dt);
          const isTg = rp.sharkTelegraphTimer > 0;
          const isLg = rp.sharkLungeTimer > 0;
          const baseY = 1.48 + Math.sin(rp.animTime * 3.1) * 0.12;
          let offX = rp._petBaseX;
          let offY = baseY;
          let offZ = rp._petBaseZ;
          let localYaw = 0;
          if (isLg || isTg) {
            const dxW = (rp.sharkTargetX ?? rp.root.position.x) - rp.root.position.x;
            const dyW = (rp.sharkTargetY ?? (rp.root.position.y + 1.25)) - rp.root.position.y;
            const dzW = (rp.sharkTargetZ ?? rp.root.position.z) - rp.root.position.z;
            const cosY = Math.cos(-rp.root.rotation.y);
            const sinY = Math.sin(-rp.root.rotation.y);
            const locX = dxW * cosY - dzW * sinY;
            const locZ = dxW * sinY + dzW * cosY;
            const distL = Math.hypot(locX, locZ);
            const clampScale = distL > 14 ? (14 / distL) : 1;
            const tLocX = locX * clampScale;
            const tLocZ = locZ * clampScale;
            localYaw = Math.atan2(tLocX - rp._petBaseX, tLocZ - rp._petBaseZ);
            if (isLg) {
              const dur = Math.max(0.1, rp.sharkLungeDur || 0.36);
              const prog = 1 - rp.sharkLungeTimer / dur;
              const arch = Math.sin(prog * Math.PI);
              offX = rp._petBaseX + (tLocX - rp._petBaseX) * arch;
              offY = baseY + (Math.max(0.75, Math.min(3.5, dyW)) - baseY) * arch;
              offZ = rp._petBaseZ + (tLocZ - rp._petBaseZ) * arch;
            } else {
              const recoil = Math.sin((1 - rp.sharkTelegraphTimer / 0.34) * Math.PI) * 0.32;
              offX = rp._petBaseX - Math.sin(localYaw) * recoil;
              offZ = rp._petBaseZ - Math.cos(localYaw) * recoil;
              offY = baseY + 0.12;
            }
          }
          rp.pet.root.position.set(offX, offY, offZ);
          rp.pet.root.rotation.y = localYaw;
          if (rp.pet.bodyGroup) {
            rp.pet.bodyGroup.rotation.x = isLg ? 0.24 : isTg ? -0.12 : Math.sin(rp.animTime * 3.1) * 0.05;
            rp.pet.bodyGroup.rotation.z = Math.sin(rp.animTime * (isLg ? 16 : 6.2)) * (isLg ? 0.14 : 0.06);
          }
          const swish = Math.sin(rp.animTime * (isLg ? 24 : isTg ? 18 : 7.5)) * (isLg ? 0.56 : isTg ? 0.38 : 0.28);
          if (rp.pet.sharkTailPivot) rp.pet.sharkTailPivot.rotation.y = swish;
          const finGlide = Math.sin(rp.animTime * (isLg ? 14 : 5.2)) * 0.14;
          if (rp.pet.sharkLeftFinPivot) rp.pet.sharkLeftFinPivot.rotation.z = finGlide;
          if (rp.pet.sharkRightFinPivot) rp.pet.sharkRightFinPivot.rotation.z = -finGlide;
          if (rp.pet.sharkJawPivot) rp.pet.sharkJawPivot.rotation.x = isTg ? 0.44 : isLg ? 0.26 : 0.05;
          if (rp.pet.sharkTelegraphRing) {
            rp.pet.sharkTelegraphRing.visible = isTg;
            if (isTg) {
              const tp = 1 + Math.sin(rp.animTime * 22) * 0.14;
              rp.pet.sharkTelegraphRing.scale.setScalar(tp);
              rp.pet.sharkTelegraphRing.rotation.z += dt * 5.2;
            }
          }
        } else {
          rp.petTelegraphTimer = Math.max(0, (rp.petTelegraphTimer || 0) - dt);
          const pTg = rp.petTelegraphTimer > 0;
          const pCast = rp.petCastTimer > 0;
          const recoilZ = pTg ? -0.22 * Math.sin((1 - rp.petTelegraphTimer / 0.3) * Math.PI) : 0;
          const lungeZ = pCast ? Math.sin((rp.petCastTimer / 0.42) * Math.PI) * 0.72 : recoilZ;
          rp.pet.root.position.set(rp._petBaseX, 1.55 + Math.sin(rp.animTime * 3.6) * 0.16 + (pCast ? 0.22 : pTg ? 0.14 : 0), rp._petBaseZ + lungeZ);
          rp.pet.root.rotation.y = 0;
          if (rp.pet.bodyGroup) {
            rp.pet.bodyGroup.rotation.x = pCast ? 0.34 : pTg ? -0.16 : 0;
            rp.pet.bodyGroup.rotation.z = 0;
          }
          if (rp.pet.petTelegraphRing) {
            rp.pet.petTelegraphRing.visible = pTg;
            if (pTg) {
              const tp = 0.92 + Math.sin(rp.animTime * 24) * 0.14;
              rp.pet.petTelegraphRing.scale.setScalar(tp);
              rp.pet.petTelegraphRing.rotation.z += dt * 5.2;
            }
          }
          const wFlap = Math.sin(rp.animTime * (pCast ? 18 : pTg ? 15 : 11)) * (pCast ? 0.64 : 0.42);
          if (rp.pet.leftWingPivot) rp.pet.leftWingPivot.rotation.z = wFlap;
          if (rp.pet.rightWingPivot) rp.pet.rightWingPivot.rotation.z = -wFlap;
          if (rp.pet.batLeftWingPivot) rp.pet.batLeftWingPivot.rotation.z = wFlap * 1.2;
          if (rp.pet.batRightWingPivot) rp.pet.batRightWingPivot.rotation.z = -wFlap * 1.2;
          if (rp.pet.dragonLeftWingPivot) rp.pet.dragonLeftWingPivot.rotation.z = wFlap * 1.15;
          if (rp.pet.dragonRightWingPivot) rp.pet.dragonRightWingPivot.rotation.z = -wFlap * 1.15;
          if (rp.pet.haloRing) rp.pet.haloRing.rotation.z += dt * (pCast ? 5.6 : pTg ? 4.2 : 2.2);
        }
      }
    }

    // HP bar billboard
    const hpRatio = Math.max(0, Math.min(1, (player.hp ?? 1) / Math.max(1, player.maxHp || 400)));
    rp.hpBarGroup.lookAt(camera.position);
    rp.hpFillMesh.scale.x = Math.max(0.01, hpRatio);
    rp.hpFillMesh.position.x = -(1 - hpRatio) * 0.5;
    rp.hpFillMat.color.setHex(
      isDuel
        ? 0xf43f5e
        : player.downed
          ? 0xf43f5e
          : hpRatio < 0.35
            ? 0xf59e0b
            : 0x38bdf8
    );
  }

  for (const [id, rp] of remoteMeshMap.entries()) {
    if (!seen.has(id)) {
      scene.remove(rp.root);
      disposeTree(rp.root, false);
      remoteMeshMap.delete(id);
    }
  }
}

function clearCoopRemoteSummonPool(pool) {
  if (!pool) return;
  for (let ki = 0; ki < SUMMON_KINDS_LIST.length; ki++) {
    const arr = pool[SUMMON_KINDS_LIST[ki]];
    if (!Array.isArray(arr)) continue;
    for (let i = 0; i < arr.length; i++) {
      const entry = arr[i];
      if (entry && entry.mesh?.root) {
        entry.mesh.root.visible = false;
        entry.inUse = false;
      }
    }
  }
}

function disposeCoopRemoteSummonPool(pool, scene, disposeTree) {
  if (!pool) return;
  for (let ki = 0; ki < SUMMON_KINDS_LIST.length; ki++) {
    const arr = pool[SUMMON_KINDS_LIST[ki]];
    if (!Array.isArray(arr)) continue;
    for (let i = 0; i < arr.length; i++) {
      const entry = arr[i];
      if (entry && entry.mesh?.root) {
        scene?.remove(entry.mesh.root);
        disposeTree?.(entry.mesh.root, false);
      }
    }
    arr.length = 0;
  }
}

const _SUMMON_CAPS = { g: 2, t: 2, u: 6, f: 2, v: 2, b: 6 };
const _summonUsedScratch = { g: 0, t: 0, u: 0, f: 0, v: 0, b: 0 };

function syncCoopRemoteSummonsToScene({
  scene,
  pool,
  snapshot,
  localPlayerId,
  isSoftwareGl,
  factories,
  angleDeltaFn,
  elapsed = 0,
  dt = 0.016
}) {
  if (!pool) return;
  if (!snapshot || snapshot.status !== "playing") {
    clearCoopRemoteSummonPool(pool);
    return;
  }
  _summonUsedScratch.g = 0;
  _summonUsedScratch.t = 0;
  _summonUsedScratch.u = 0;
  _summonUsedScratch.f = 0;
  _summonUsedScratch.v = 0;
  _summonUsedScratch.b = 0;
  const blend = 1 - Math.exp(-13 * Math.min(0.08, Math.max(0.004, dt)));

  const players = Array.isArray(snapshot.players) ? snapshot.players : [];
  for (let pi = 0; pi < players.length; pi++) {
    const p = players[pi];
    if (!p || p.id === localPlayerId || !p.connected || !Array.isArray(p.summons)) continue;
    for (let si = 0; si < p.summons.length; si++) {
      const s = p.summons[si];
      if (!s || !ALLOWED_SUMMON_KINDS.has(s.k)) continue;
      const idx = _summonUsedScratch[s.k];
      if (idx >= _SUMMON_CAPS[s.k]) continue;
      _summonUsedScratch[s.k] = idx + 1;

      if (!pool[s.k]) pool[s.k] = [];
      let entry = pool[s.k][idx];
      if (!entry) {
        const creator = factories?.[s.k];
        if (typeof creator !== "function") continue;
        const mesh = creator(isSoftwareGl);
        if (!mesh || !mesh.root) continue;
        if (mesh.hpBarGroup) mesh.hpBarGroup.visible = false;
        mesh.root.visible = false;
        scene.add(mesh.root);
        entry = { mesh, inUse: false };
        pool[s.k][idx] = entry;
      }

      const root = entry.mesh.root;
      const sx = isFiniteNum(s.x) ? s.x : 0;
      const sy = isFiniteNum(s.y) ? s.y : 0;
      const sz = isFiniteNum(s.z) ? s.z : 0;
      const syaw = isFiniteNum(s.yaw) ? s.yaw : 0;
      const sScale = isFiniteNum(s.s) ? s.s : 1;

      if (!entry.inUse || !root.visible || Math.hypot(sx - root.position.x, sz - root.position.z) > 10) {
        root.position.set(sx, sy, sz);
        root.rotation.y = syaw;
      } else {
        root.position.x += (sx - root.position.x) * blend;
        root.position.y += (sy - root.position.y) * blend;
        root.position.z += (sz - root.position.z) * blend;
        const dYaw = typeof angleDeltaFn === "function" ? angleDeltaFn(root.rotation.y, syaw) : (syaw - root.rotation.y);
        root.rotation.y += dYaw * blend;
      }
      root.scale.setScalar(sScale);
      root.visible = true;
      entry.inUse = true;

      // Lightweight per-kind animation (zero per-frame allocations)
      const phase = elapsed * 10 + idx * 1.3;
      if (s.k === "f") {
        if (entry.mesh.core) entry.mesh.core.rotation.y += dt * 7.5;
        if (entry.mesh.outer) entry.mesh.outer.rotation.y -= dt * 5.2;
        if (entry.mesh.baseRing) entry.mesh.baseRing.rotation.z += dt * 3.8;
        if (Array.isArray(entry.mesh.rings)) {
          for (let ri = 0; ri < entry.mesh.rings.length; ri++) {
            const rg = entry.mesh.rings[ri];
            if (rg) rg.rotation.z += dt * (4.5 + ri * 1.6) * (ri % 2 === 0 ? 1 : -1);
          }
        }
      } else if (s.k === "v") {
        if (entry.mesh.core) {
          entry.mesh.core.rotation.y += dt * 3.4;
          const vPulse = 0.92 + Math.sin(elapsed * 8 + idx) * 0.14;
          entry.mesh.core.scale.setScalar(vPulse);
        }
        if (entry.mesh.ringA) entry.mesh.ringA.rotation.z += dt * 4.2;
        if (entry.mesh.ringB) entry.mesh.ringB.rotation.z -= dt * 3.6;
        if (entry.mesh.groundRing) entry.mesh.groundRing.rotation.z += dt * 2.4;
      } else if (s.k === "b") {
        const bFlap = Math.sin(elapsed * 18 + idx * 1.7) * 0.72;
        if (entry.mesh.leftWingPivot) entry.mesh.leftWingPivot.rotation.z = bFlap;
        if (entry.mesh.rightWingPivot) entry.mesh.rightWingPivot.rotation.z = -bFlap;
      } else if (s.k === "t" && entry.mesh.frontLeftLeg) {
        const stride = Math.sin(phase * 1.4) * 0.52;
        entry.mesh.frontLeftLeg.rotation.x = stride;
        entry.mesh.frontRightLeg.rotation.x = stride;
        entry.mesh.backLeftLeg.rotation.x = -stride;
        entry.mesh.backRightLeg.rotation.x = -stride;
        if (entry.mesh.tailPivot) entry.mesh.tailPivot.rotation.y = Math.sin(phase) * 0.4;
      } else if (entry.mesh.leftLegPivot) {
        const stride = Math.sin(phase) * 0.42;
        entry.mesh.leftLegPivot.rotation.x = stride;
        entry.mesh.rightLegPivot.rotation.x = -stride;
        if (entry.mesh.leftArmPivot) entry.mesh.leftArmPivot.rotation.x = -stride * 0.6;
        if (entry.mesh.rightArmPivot) entry.mesh.rightArmPivot.rotation.x = stride * 0.6;
      }
    }
  }

  // Hide unused pool entries
  for (let ki = 0; ki < SUMMON_KINDS_LIST.length; ki++) {
    const kind = SUMMON_KINDS_LIST[ki];
    const arr = pool[kind];
    if (!Array.isArray(arr)) continue;
    for (let i = _summonUsedScratch[kind]; i < arr.length; i++) {
      const entry = arr[i];
      if (entry && entry.mesh?.root) {
        entry.mesh.root.visible = false;
        entry.inUse = false;
      }
    }
  }
}

function clearCoopReviveCirclePool(pool) {
  if (!Array.isArray(pool)) return;
  for (let i = 0; i < pool.length; i++) {
    const entry = pool[i];
    if (entry && entry.mesh?.root) {
      entry.mesh.root.visible = false;
      entry.inUse = false;
    }
  }
}

function disposeCoopReviveCirclePool(pool, scene, disposeTree) {
  if (!Array.isArray(pool)) return;
  for (let i = 0; i < pool.length; i++) {
    const entry = pool[i];
    if (entry && entry.mesh?.root) {
      scene?.remove(entry.mesh.root);
      disposeTree?.(entry.mesh.root, false);
    }
  }
  pool.length = 0;
}

function syncCoopReviveCirclesToScene({
  scene,
  pool,
  snapshot,
  localPlayerId,
  localX = 0,
  localY = 0,
  localZ = 0,
  getGroundY = null,
  elapsed = 0,
  dt = 0.016
}) {
  if (!Array.isArray(pool)) return;
  if (!snapshot || snapshot.status !== "playing" || snapshot.matchMode === "duel1v1") {
    clearCoopReviveCirclePool(pool);
    return;
  }

  const players = Array.isArray(snapshot.players) ? snapshot.players : [];
  let used = 0;
  for (let i = 0; i < players.length; i++) {
    const p = players[i];
    if (!p || !p.connected || !p.downed) continue;
    const idx = used++;
    if (idx >= 3) break;

    let entry = pool[idx];
    if (!entry) {
      const mesh = createReviveHealCircle();
      mesh.root.visible = false;
      scene.add(mesh.root);
      entry = { mesh, inUse: false };
      pool[idx] = entry;
    }

    const m = entry.mesh;
    const isLocal = p.id === localPlayerId;
    const px = isLocal && isFiniteNum(localX) ? localX : (isFiniteNum(p.x) ? p.x : 0);
    const pz = isLocal && isFiniteNum(localZ) ? localZ : (isFiniteNum(p.z) ? p.z : 0);
    const groundY = typeof getGroundY === "function" ? getGroundY(px, pz) : (isLocal ? localY : (isFiniteNum(p.y) ? p.y : 0));

    m.root.position.set(px, groundY, pz);
    m.root.visible = true;
    entry.inUse = true;

    const prog = Math.max(0, Math.min(1, Number(p.reviveProgress) || 0));
    const healing = (p.revivingCount || 0) > 0;
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * (healing ? 7.5 : 4.2) + idx * 1.4);

    // Color feedback: bright emerald when teammate is healing inside, warm rose/amber when awaiting rescue
    const ringHex = healing ? 0x34d399 : ((p.bleedoutSec || 0) <= 6 ? 0xfb7185 : 0x2dd4bf);
    const auraHex = healing ? 0x10b981 : 0xf43f5e;
    if (m.outerMat) {
      m.outerMat.color.setHex(ringHex);
      m.outerMat.opacity = healing ? (0.76 + pulse * 0.22) : (0.58 + pulse * 0.22);
    }
    if (m.outerRing) {
      const sOuter = healing ? (1.0 + pulse * 0.04) : (0.98 + pulse * 0.03);
      m.outerRing.scale.setScalar(sOuter);
      m.outerRing.rotation.z += dt * (healing ? 1.6 : 0.7);
    }
    if (m.auraMat) {
      m.auraMat.color.setHex(auraHex);
      m.auraMat.opacity = healing ? (0.16 + pulse * 0.1) : (0.11 + pulse * 0.06);
    }
    if (m.fillDisc && m.fillMat) {
      const fillScale = Math.max(0.05, prog);
      m.fillDisc.visible = prog > 0.01;
      m.fillDisc.scale.setScalar(fillScale);
      m.fillMat.opacity = healing ? (0.32 + prog * 0.26) : (0.18 + prog * 0.16);
    }
    if (m.progressRing && m.progRingMat) {
      const pScale = Math.max(0.12, prog);
      m.progressRing.visible = prog > 0.01 || healing;
      m.progressRing.scale.setScalar(pScale);
      m.progressRing.rotation.z -= dt * (healing ? 2.6 : 0.9);
      m.progRingMat.opacity = healing ? 0.95 : 0.55;
    }
    if (m.beacon && m.beaconMat) {
      m.beaconMat.color.setHex(healing ? 0x6ee7b7 : 0xfda4af);
      m.beaconMat.opacity = healing ? (0.28 + pulse * 0.18) : (0.12 + pulse * 0.1);
      m.beacon.rotation.y += dt * (healing ? 2.2 : 0.9);
    }
    if (m.crossGroup && m.crossMat) {
      m.crossGroup.position.y = 2.05 + Math.sin(elapsed * 3.4 + idx) * 0.18;
      m.crossGroup.rotation.y += dt * (healing ? 3.2 : 1.4);
      m.crossMat.color.setHex(healing ? 0xa7f3d0 : 0xfecdd3);
      m.crossMat.opacity = healing ? 0.96 : (0.68 + pulse * 0.24);
    }
  }

  for (let i = used; i < pool.length; i++) {
    const entry = pool[i];
    if (entry && entry.mesh?.root) {
      entry.mesh.root.visible = false;
      entry.inUse = false;
    }
  }
}

const coopClient = new CoopSessionManager();

export {
  CoopSessionManager,
  CoopSessionManager as CoopClient,
  coopClient,
  REVIVE_CIRCLE_RADIUS,
  BLEEDOUT_DURATION_SEC,
  HOST_CREATE_TIMEOUT_MS,
  JOIN_TIMEOUT_MS,
  PEER_ICE_CONFIG,
  sanitizeRoomCode,
  isValidRoomCode,
  sanitizeActionIntent,
  sanitizeSummons,
  buildRoomInviteUrl,
  parseRoomInviteFromUrl,
  clearRoomInviteFromUrl,
  getConnectionStatusLabel,
  setPeerCtorForTest,
  syncCoopWorldSnapshot,
  syncCoopRemotePlayersToScene,
  syncCoopRemoteSummonsToScene,
  clearCoopRemoteSummonPool,
  disposeCoopRemoteSummonPool,
  syncCoopReviveCirclesToScene,
  clearCoopReviveCirclePool,
  disposeCoopReviveCirclePool
};
