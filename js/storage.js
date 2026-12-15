import {
  createDefaultProgression as AL,
  createDefaultArmory,
  CHARACTERS,
  PETS,
  WEAPONS,
  STARTER_CHARACTER_ID,
  STARTER_PET_ID,
  STARTER_WEAPON_ID,
  EQUIPMENT_ITEMS,
  EQUIPMENT_SLOTS,
  SHOP_PASSIVES,
  UI_PRESET_COMPACT as Ti,
  UI_PRESET_WIDE as Wi,
  DEFAULT_UI_LAYOUT as zl,
  LEVELS as cn,
  TOTAL_CHAPTERS,
  LEVELS_PER_CHAPTER,
  MAX_LEVEL_ID,
  DAILY_MISSION_TEMPLATES,
  ACHIEVEMENT_BADGES
} from "./data.js";
import { CoopClient as bS, coopClient as fi } from "./coop.js";
var f3 = "ekspedisi_relik_progress_v2", h3 = "ekspedisi_relik_progression_v1", p3 = "ekspedisi_relik_ui_layout_v1", m3 = "ekspedisi_relik_vael_mode_v1", g3 = "ekspedisi_relik_gfx_v1", x3 = "ekspedisi_relik_name_v1", c3 = "ekspedisi_relik_cam_sens_v1", ARMORY_STORAGE_KEY = "ekspedisi_relik_armory_v1", PROFILE_READY_KEY = "ekspedisi_relik_profile_ready_v1", DAILY_MISSIONS_KEY = "ekspedisi_relik_daily_v1", PLAYER_RECORDS_KEY = "ekspedisi_relik_records_v1", QUICK_GUIDE_KEY = "ekspedisi_relik_quick_guide_v1", STORY_PROGRESS_KEY = "ekspedisi_relik_story_v1";
function _isPlainObj(v) {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}
function sanitizeArmoryState(parsed) {
  let def = createDefaultArmory();
  if (!_isPlainObj(parsed)) return def;

  let ownedChars = new Set(def.ownedCharacters);
  if (Array.isArray(parsed.ownedCharacters)) {
    parsed.ownedCharacters.forEach((id) => {
      if (typeof id === "string" && CHARACTERS[id]) ownedChars.add(id);
    });
  }
  let ownedPets = new Set(def.ownedPets);
  if (Array.isArray(parsed.ownedPets)) {
    parsed.ownedPets.forEach((id) => {
      if (typeof id === "string" && PETS[id]) ownedPets.add(id);
    });
  }
  let ownedWeapons = new Set(def.ownedWeapons);
  if (Array.isArray(parsed.ownedWeapons)) {
    parsed.ownedWeapons.forEach((id) => {
      if (typeof id === "string" && WEAPONS[id]) ownedWeapons.add(id);
    });
  }
  let selectedCharacter = typeof parsed.selectedCharacter === "string" && ownedChars.has(parsed.selectedCharacter)
    ? parsed.selectedCharacter
    : STARTER_CHARACTER_ID;
  let selectedPet = parsed.selectedPet === "none"
    ? "none"
    : typeof parsed.selectedPet === "string" && ownedPets.has(parsed.selectedPet)
      ? parsed.selectedPet
      : STARTER_PET_ID;
  let equippedWeapon = typeof parsed.equippedWeapon === "string" && ownedWeapons.has(parsed.equippedWeapon)
    ? parsed.equippedWeapon
    : STARTER_WEAPON_ID;

  let ownedSet = new Set(def.ownedItems);
  if (Array.isArray(parsed.ownedItems)) {
    parsed.ownedItems.forEach((id) => {
      if (typeof id === "string" && EQUIPMENT_ITEMS[id]) ownedSet.add(id);
    });
  }
  let equipped = { ...def.equipped };
  let parsedEq = _isPlainObj(parsed.equipped) ? parsed.equipped : {};
  EQUIPMENT_SLOTS.forEach((slotObj) => {
    let cand = parsedEq[slotObj.id];
    if (typeof cand === "string" && EQUIPMENT_ITEMS[cand] && EQUIPMENT_ITEMS[cand].slot === slotObj.id && ownedSet.has(cand)) {
      equipped[slotObj.id] = cand;
    }
  });
  let passives = { ...def.passives };
  let parsedPassives = _isPlainObj(parsed.passives) ? parsed.passives : {};
  SHOP_PASSIVES.forEach((p) => {
    let num = Number(parsedPassives[p.id]);
    let lv = Number.isFinite(num) ? Math.floor(num) : 0;
    passives[p.id] = Math.max(0, Math.min(p.maxLevel, lv));
  });
  let rawShards = Number(parsed.relicShards);
  let shards = Number.isFinite(rawShards) ? Math.min(9999999, Math.max(0, Math.floor(rawShards))) : 0;
  let eggState = parsed.dragonEggState === "egg" || parsed.dragonEggState === "hatched" ? parsed.dragonEggState : "none";
  if (eggState === "hatched") {
    ownedPets.add("baby_dragon");
  } else if (ownedPets.has("baby_dragon")) {
    eggState = "hatched";
  }
  return {
    relicShards: shards,
    dragonEggState: eggState,
    ownedCharacters: Array.from(ownedChars),
    ownedPets: Array.from(ownedPets),
    ownedWeapons: Array.from(ownedWeapons),
    selectedCharacter,
    selectedPet,
    equippedWeapon,
    ownedItems: Array.from(ownedSet),
    equipped,
    passives
  };
}
function loadArmoryState() {
  let def = createDefaultArmory();
  try {
    let raw = localStorage.getItem(ARMORY_STORAGE_KEY);
    if (!raw) return def;
    let parsed = JSON.parse(raw);
    return sanitizeArmoryState(parsed);
  } catch {
    return def;
  }
}
function saveArmoryState(armory) {
  try {
    if (!_isPlainObj(armory)) return;
    let safe = sanitizeArmoryState(armory);
    localStorage.setItem(ARMORY_STORAGE_KEY, JSON.stringify(safe));
  } catch {
  }
}
function loadCameraSensitivity() {
  try {
    let t = Number(localStorage.getItem(c3));
    if (Number.isFinite(t) && t >= 0.5 && t <= 1.8) return Math.round(t * 20) / 20;
  } catch {
  }
  return 1;
}
function saveCameraSensitivity(t) {
  try {
    let e = Math.max(0.5, Math.min(1.8, Number(t) || 1));
    localStorage.setItem(c3, String(Math.round(e * 20) / 20));
  } catch {
  }
}
function xU() {
  try {
    let t = localStorage.getItem(g3);
    if (t === "low" || t === "medium" || t === "high") return t;
  } catch {
  }
  return ES() ? "low" : "medium";
}
function yU(t) {
  try {
    localStorage.setItem(g3, t);
  } catch {
  }
}
function sanitizePlayerName(raw) {
  let clean = typeof raw === "string" ? raw.replace(/\s+/g, " ").trim().slice(0, 18) : "";
  return clean || "Petualang";
}
function vU() {
  try {
    let t = localStorage.getItem(x3);
    if (t && t.trim()) return sanitizePlayerName(t);
  } catch {
  }
  return "Petualang";
}
function savePlayerName(name) {
  let clean = sanitizePlayerName(name);
  try {
    localStorage.setItem(x3, clean);
    localStorage.setItem(PROFILE_READY_KEY, "1");
  } catch {
  }
  return clean;
}
function hasSavedPlayerProfile() {
  try {
    if (localStorage.getItem(PROFILE_READY_KEY) === "1") return true;
    let raw = localStorage.getItem(x3);
    return Boolean(raw && raw.trim().length > 0);
  } catch {
    return false;
  }
}
function bU() {
  try {
    return localStorage.getItem(m3) === "tornado" ? "tornado" : "dragon";
  } catch {
    return "dragon";
  }
}
function MU(t) {
  try {
    localStorage.setItem(m3, t);
  } catch {
  }
}
function computeChapterProgressMap(completedLevels = []) {
  let doneSet = new Set(Array.isArray(completedLevels) ? completedLevels : []);
  let map = {};
  for (let ch = 1; ch <= TOTAL_CHAPTERS; ch++) {
    let startId = (ch - 1) * LEVELS_PER_CHAPTER + 1;
    let endId = ch * LEVELS_PER_CHAPTER;
    let completedCount = 0;
    let highestLevel = 0;
    for (let lv = startId; lv <= endId; lv++) {
      if (doneSet.has(lv)) {
        completedCount += 1;
        highestLevel = lv - startId + 1;
      }
    }
    let bossDefeated = doneSet.has(endId);
    map[ch] = {
      chapterId: ch,
      completedCount,
      totalLevels: LEVELS_PER_CHAPTER,
      highestLevel,
      bossDefeated,
      cleared: completedCount >= LEVELS_PER_CHAPTER || bossDefeated
    };
  }
  return map;
}
function createDefaultProgressState() {
  return {
    completedLevels: [],
    bestTimesByLevel: {},
    chapterProgress: computeChapterProgressMap([]),
    selectedChapter: 1,
    selectedLevel: 1
  };
}
function sanitizeProgressState(e) {
  if (!_isPlainObj(e)) return createDefaultProgressState();
  let safeTimes = {};
  if (_isPlainObj(e.bestTimesByLevel)) {
    Object.keys(e.bestTimesByLevel).forEach((k) => {
      let lvNum = Number(k);
      let v = Number(e.bestTimesByLevel[k]);
      if (Number.isInteger(lvNum) && lvNum >= 1 && lvNum <= MAX_LEVEL_ID && Number.isFinite(v) && v >= 0) {
        safeTimes[lvNum] = Math.round(v * 10) / 10;
      }
    });
  }
  let lvSet = new Set();
  if (Array.isArray(e.completedLevels)) {
    e.completedLevels.forEach((a) => {
      let num = Number(a);
      if (Number.isInteger(num) && num >= 1 && num <= MAX_LEVEL_ID) lvSet.add(num);
    });
  }
  let completedLevels = Array.from(lvSet).sort((a, b) => a - b);
  let rawSelLv = Number(e.selectedLevel);
  let selectedLevel = Number.isInteger(rawSelLv) && rawSelLv >= 1 && rawSelLv <= MAX_LEVEL_ID ? rawSelLv : 1;
  let rawSelCh = Number(e.selectedChapter);
  let derivedCh = Math.floor((selectedLevel - 1) / LEVELS_PER_CHAPTER) + 1;
  let selectedChapter = Number.isInteger(rawSelCh) && rawSelCh >= 1 && rawSelCh <= TOTAL_CHAPTERS ? rawSelCh : derivedCh;
  return {
    completedLevels,
    bestTimesByLevel: safeTimes,
    chapterProgress: computeChapterProgressMap(completedLevels),
    selectedChapter,
    selectedLevel
  };
}
function EU() {
  try {
    let t = localStorage.getItem(f3);
    if (!t) return createDefaultProgressState();
    return sanitizeProgressState(JSON.parse(t));
  } catch {
    return createDefaultProgressState();
  }
}
function u3(t) {
  try {
    localStorage.setItem(f3, JSON.stringify(sanitizeProgressState(t)));
  } catch {
  }
}
function sanitizeProgressionState(a) {
  let t = AL();
  if (!_isPlainObj(a)) return t;
  let n = { ...t.characters };
  Object.keys(t.characters).forEach((o) => {
    let s = _isPlainObj(a.characters) ? a.characters[o] : null;
    _isPlainObj(s) && (n[o] = {
      level: Math.max(1, Math.min(Ti, Number.isFinite(Number(s.level)) ? Math.floor(Number(s.level)) : 1)),
      xp: Math.max(0, Number.isFinite(Number(s.xp)) ? Math.floor(Number(s.xp)) : 0),
      points: Math.max(0, Number.isFinite(Number(s.points)) ? Math.floor(Number(s.points)) : 0),
      upgrades: {
        skillPower: Math.max(0, Math.min(Wi, Number.isFinite(Number(s.upgrades?.skillPower)) ? Math.floor(Number(s.upgrades?.skillPower)) : 0)),
        vitality: Math.max(0, Math.min(Wi, Number.isFinite(Number(s.upgrades?.vitality)) ? Math.floor(Number(s.upgrades?.vitality)) : 0)),
        swiftness: Math.max(0, Math.min(Wi, Number.isFinite(Number(s.upgrades?.swiftness)) ? Math.floor(Number(s.upgrades?.swiftness)) : 0))
      }
    });
  });
  let i = { ...t.pets };
  Object.keys(t.pets).forEach((o) => {
    let s = _isPlainObj(a.pets) ? a.pets[o] : null;
    _isPlainObj(s) && (i[o] = {
      level: Math.max(1, Math.min(Ti, Number.isFinite(Number(s.level)) ? Math.floor(Number(s.level)) : 1)),
      xp: Math.max(0, Number.isFinite(Number(s.xp)) ? Math.floor(Number(s.xp)) : 0),
      points: Math.max(0, Number.isFinite(Number(s.points)) ? Math.floor(Number(s.points)) : 0),
      upgrades: {
        potency: Math.max(0, Math.min(Wi, Number.isFinite(Number(s.upgrades?.potency)) ? Math.floor(Number(s.upgrades?.potency)) : 0)),
        haste: Math.max(0, Math.min(Wi, Number.isFinite(Number(s.upgrades?.haste)) ? Math.floor(Number(s.upgrades?.haste)) : 0)),
        aura: Math.max(0, Math.min(Wi, Number.isFinite(Number(s.upgrades?.aura)) ? Math.floor(Number(s.upgrades?.aura)) : 0))
      }
    });
  });
  return {
    aetherCrystals: Math.min(9999999, Math.max(0, Number.isFinite(Number(a.aetherCrystals)) ? Math.floor(Number(a.aetherCrystals)) : t.aetherCrystals)),
    characters: n,
    pets: i
  };
}
function d3() {
  let t = AL();
  try {
    let e = localStorage.getItem(h3);
    if (!e) return t;
    return sanitizeProgressionState(JSON.parse(e));
  } catch {
    return t;
  }
}
function SU(t) {
  try {
    if (!_isPlainObj(t)) return;
    localStorage.setItem(h3, JSON.stringify(sanitizeProgressionState(t)));
  } catch {
  }
}
function _cloneDefaultUiLayout() {
  let copy = {};
  Object.keys(zl).forEach((k) => {
    copy[k] = { ...zl[k] };
  });
  return copy;
}
function sanitizeUiLayout(e) {
  let fallback = _cloneDefaultUiLayout();
  if (!_isPlainObj(e)) return fallback;
  Object.keys(zl).forEach((n) => {
    let i = e[n];
    if (_isPlainObj(i)) {
      let ox = Number(i.offsetX);
      let oy = Number(i.offsetY);
      let sc = Number(i.scale);
      let op = Number(i.opacity);
      fallback[n] = {
        offsetX: Number.isFinite(ox) ? Math.max(-600, Math.min(600, Math.round(ox))) : 0,
        offsetY: Number.isFinite(oy) ? Math.max(-600, Math.min(600, Math.round(oy))) : 0,
        scale: Math.max(0.7, Math.min(1.4, Number.isFinite(sc) ? Math.round(sc * 20) / 20 : 1)),
        opacity: Math.max(0.35, Math.min(1, Number.isFinite(op) ? Math.round(op * 20) / 20 : 1)),
        visible: n === "joystick" || n === "btnAttack" ? true : typeof i.visible == "boolean" ? i.visible : true
      };
    }
  });
  return fallback;
}
function wU() {
  try {
    let t = localStorage.getItem(p3);
    if (!t) return _cloneDefaultUiLayout();
    return sanitizeUiLayout(JSON.parse(t));
  } catch {
    return _cloneDefaultUiLayout();
  }
}
function TU(t) {
  try {
    if (!_isPlainObj(t)) return;
    localStorage.setItem(p3, JSON.stringify(sanitizeUiLayout(t)));
  } catch {
  }
}
function getTodayDateKey(now = new Date()) {
  let y = now.getFullYear();
  let m = String(now.getMonth() + 1).padStart(2, "0");
  let d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function createDailyMissionsState(dateKey = getTodayDateKey()) {
  return {
    dateKey,
    missions: DAILY_MISSION_TEMPLATES.map((tpl) => ({
      id: tpl.id,
      progress: 0,
      claimed: false
    }))
  };
}
function sanitizeDailyMissionsState(raw, fallbackDateKey = getTodayDateKey()) {
  let targetDate = typeof fallbackDateKey === "string" && /^\d{4}-\d{2}-\d{2}$/.test(fallbackDateKey) ? fallbackDateKey : getTodayDateKey();
  if (!_isPlainObj(raw) || raw.dateKey !== targetDate || !Array.isArray(raw.missions)) {
    return createDailyMissionsState(targetDate);
  }
  let byId = new Map();
  raw.missions.forEach((m) => {
    if (_isPlainObj(m) && typeof m.id === "string") byId.set(m.id, m);
  });
  return {
    dateKey: targetDate,
    missions: DAILY_MISSION_TEMPLATES.map((tpl) => {
      let cur = byId.get(tpl.id);
      let num = Number(cur?.progress);
      let progress = Number.isFinite(num) ? Math.max(0, Math.min(tpl.target, Math.floor(num))) : 0;
      return {
        id: tpl.id,
        progress,
        claimed: Boolean(cur?.claimed && progress >= tpl.target)
      };
    })
  };
}
function loadDailyMissions(dateKey = getTodayDateKey()) {
  try {
    let raw = localStorage.getItem(DAILY_MISSIONS_KEY);
    if (!raw) return createDailyMissionsState(dateKey);
    return sanitizeDailyMissionsState(JSON.parse(raw), dateKey);
  } catch {
    return createDailyMissionsState(dateKey);
  }
}
function saveDailyMissions(state) {
  try {
    if (!_isPlainObj(state)) return;
    let safe = sanitizeDailyMissionsState(state, state.dateKey || getTodayDateKey());
    localStorage.setItem(DAILY_MISSIONS_KEY, JSON.stringify(safe));
  } catch {
  }
}
function advanceDailyMissions(state, eventType, amount = 1, dateKey = getTodayDateKey()) {
  let base = sanitizeDailyMissionsState(state, dateKey);
  let inc = Math.max(1, Math.floor(Number(amount) || 1));
  let changed = false;
  let newlyCompleted = [];
  let nextMissions = base.missions.map((m) => {
    let tpl = DAILY_MISSION_TEMPLATES.find((it) => it.id === m.id);
    if (!tpl || !tpl.events.includes(eventType) || m.claimed || m.progress >= tpl.target) return m;
    let nextProg = Math.min(tpl.target, m.progress + inc);
    if (nextProg !== m.progress) {
      changed = true;
      if (nextProg >= tpl.target && m.progress < tpl.target) {
        newlyCompleted.push(tpl);
      }
      return { ...m, progress: nextProg };
    }
    return m;
  });
  return {
    state: changed ? { dateKey: base.dateKey, missions: nextMissions } : base,
    changed,
    newlyCompleted
  };
}
function claimDailyMissionReward(state, missionId, dateKey = getTodayDateKey()) {
  let base = sanitizeDailyMissionsState(state, dateKey);
  let tpl = DAILY_MISSION_TEMPLATES.find((it) => it.id === missionId);
  if (!tpl) return { ok: false, state: base, rewardShards: 0, rewardCrystals: 0 };
  let targetItem = base.missions.find((m) => m.id === missionId);
  if (!targetItem || targetItem.claimed || targetItem.progress < tpl.target) {
    return { ok: false, state: base, rewardShards: 0, rewardCrystals: 0 };
  }
  let nextState = {
    dateKey: base.dateKey,
    missions: base.missions.map((m) => (m.id === missionId ? { ...m, claimed: true } : m))
  };
  return {
    ok: true,
    state: nextState,
    rewardShards: tpl.rewardShards,
    rewardCrystals: tpl.rewardCrystals,
    template: tpl
  };
}
function createDefaultPlayerRecords() {
  return {
    bossesDefeated: 0,
    duelWins: 0,
    duelPlayed: 0,
    duelStreak: 0,
    bestDuelStreak: 0,
    coopClears: 0,
    soloClears: 0,
    totalRelicsCollected: 0,
    fastestClearSec: null,
    fastestClearLevel: null
  };
}
function sanitizePlayerRecords(raw) {
  let def = createDefaultPlayerRecords();
  if (!_isPlainObj(raw)) return def;
  let numInt = (val) => {
    let n = Number(val);
    return Number.isFinite(n) ? Math.max(0, Math.min(999999, Math.floor(n))) : 0;
  };
  let fastSec = Number(raw.fastestClearSec);
  let fastLv = Number(raw.fastestClearLevel);
  return {
    bossesDefeated: numInt(raw.bossesDefeated),
    duelWins: numInt(raw.duelWins),
    duelPlayed: numInt(raw.duelPlayed),
    duelStreak: numInt(raw.duelStreak),
    bestDuelStreak: numInt(raw.bestDuelStreak),
    coopClears: numInt(raw.coopClears),
    soloClears: numInt(raw.soloClears),
    totalRelicsCollected: numInt(raw.totalRelicsCollected),
    fastestClearSec: Number.isFinite(fastSec) && fastSec > 0 ? Math.round(fastSec * 10) / 10 : null,
    fastestClearLevel: Number.isInteger(fastLv) && fastLv >= 1 && fastLv <= MAX_LEVEL_ID ? fastLv : null
  };
}
function loadPlayerRecords() {
  try {
    let raw = localStorage.getItem(PLAYER_RECORDS_KEY);
    if (!raw) return createDefaultPlayerRecords();
    return sanitizePlayerRecords(JSON.parse(raw));
  } catch {
    return createDefaultPlayerRecords();
  }
}
function savePlayerRecords(records) {
  try {
    if (!_isPlainObj(records)) return;
    localStorage.setItem(PLAYER_RECORDS_KEY, JSON.stringify(sanitizePlayerRecords(records)));
  } catch {
  }
}
function evaluateAchievementBadges(records, armory, completedLevels = [], bestTimesByLevel = {}) {
  let rec = sanitizePlayerRecords(records);
  let ownedPetsCount = Array.isArray(armory?.ownedPets) ? armory.ownedPets.length : 1;
  let hasDragonPet = Boolean(armory?.dragonEggState === "hatched" || (Array.isArray(armory?.ownedPets) && armory.ownedPets.includes("baby_dragon")));
  let minBestTime = rec.fastestClearSec;
  if (_isPlainObj(bestTimesByLevel)) {
    Object.values(bestTimesByLevel).forEach((sec) => {
      let n = Number(sec);
      if (Number.isFinite(n) && n > 0 && (minBestTime === null || n < minBestTime)) {
        minBestTime = n;
      }
    });
  }
  let doneList = Array.isArray(completedLevels) ? completedLevels : [];
  let hasAnyChapterBoss = [10, 20, 30, 40, 50].some((id) => doneList.includes(id));
  let hasFinalChapter = doneList.includes(MAX_LEVEL_ID);
  let unlockedMap = {
    speed_runner: minBestTime !== null && minBestTime <= 150,
    boss_slayer: rec.bossesDefeated >= 3,
    duel_champ: rec.duelWins >= 1,
    coop_ally: rec.coopClears >= 1,
    dragon_tamer_badge: hasDragonPet,
    relic_collector: doneList.length >= 4 || ownedPetsCount >= 3,
    chapter_conqueror: hasAnyChapterBoss,
    sky_legend: hasFinalChapter
  };
  return ACHIEVEMENT_BADGES.map((b) => ({
    ...b,
    unlocked: Boolean(unlockedMap[b.id])
  }));
}
function loadQuickGuideDismissed() {
  try {
    return localStorage.getItem(QUICK_GUIDE_KEY) === "1";
  } catch {
    return false;
  }
}
function saveQuickGuideDismissed(val) {
  try {
    localStorage.setItem(QUICK_GUIDE_KEY, val ? "1" : "0");
  } catch {
  }
}
function _fnv1aHex(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
function _utf8ToBase64Url(str) {
  let bytes;
  if (typeof TextEncoder !== "undefined") {
    bytes = new TextEncoder().encode(str);
  } else {
    let esc = unescape(encodeURIComponent(str));
    bytes = new Uint8Array(esc.length);
    for (let i = 0; i < esc.length; i++) bytes[i] = esc.charCodeAt(i);
  }
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  let b64 = typeof btoa === "function" ? btoa(bin) : Buffer.from(bytes).toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function _base64UrlToUtf8(b64Url) {
  let b64 = String(b64Url || "").replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4 !== 0) b64 += "=";
  let bytes;
  if (typeof atob === "function") {
    let bin = atob(b64);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  } else {
    bytes = new Uint8Array(Buffer.from(b64, "base64"));
  }
  if (typeof TextDecoder !== "undefined") {
    return new TextDecoder().decode(bytes);
  }
  let binStr = "";
  for (let i = 0; i < bytes.length; i++) binStr += String.fromCharCode(bytes[i]);
  return decodeURIComponent(escape(binStr));
}
function createDefaultStoryProgress() {
  return {
    seenBeats: [],
    highestChapterReached: 1,
    highestLevelEntered: 1,
    chaptersCleared: [],
    checkpointsActivatedTotal: 0,
    lv10DragonSealed: false,
    babyDragonHatched: false,
    lastBeatId: ""
  };
}
function sanitizeStoryProgress(raw) {
  let def = createDefaultStoryProgress();
  if (!_isPlainObj(raw)) return def;
  let seen = [];
  if (Array.isArray(raw.seenBeats)) {
    let uniq = new Set();
    for (let i = 0; i < raw.seenBeats.length && seen.length < 96; i++) {
      let b = raw.seenBeats[i];
      if (typeof b === "string" && b.length > 0 && b.length <= 48 && !uniq.has(b)) {
        uniq.add(b);
        seen.push(b);
      }
    }
  }
  let clearedSet = new Set();
  if (Array.isArray(raw.chaptersCleared)) {
    raw.chaptersCleared.forEach((c) => {
      let n = Number(c);
      if (Number.isInteger(n) && n >= 1 && n <= TOTAL_CHAPTERS) clearedSet.add(n);
    });
  }
  return {
    seenBeats: seen,
    highestChapterReached: Math.max(1, Math.min(TOTAL_CHAPTERS, Math.floor(Number(raw.highestChapterReached) || 1))),
    highestLevelEntered: Math.max(1, Math.min(MAX_LEVEL_ID, Math.floor(Number(raw.highestLevelEntered) || 1))),
    chaptersCleared: Array.from(clearedSet).sort((a, b) => a - b),
    checkpointsActivatedTotal: Math.max(0, Math.min(9999, Math.floor(Number(raw.checkpointsActivatedTotal) || 0))),
    lv10DragonSealed: Boolean(raw.lv10DragonSealed),
    babyDragonHatched: Boolean(raw.babyDragonHatched),
    lastBeatId: typeof raw.lastBeatId === "string" ? raw.lastBeatId.slice(0, 48) : ""
  };
}
function loadStoryProgress() {
  try {
    let raw = localStorage.getItem(STORY_PROGRESS_KEY);
    if (!raw) return createDefaultStoryProgress();
    return sanitizeStoryProgress(JSON.parse(raw));
  } catch {
    return createDefaultStoryProgress();
  }
}
function saveStoryProgress(state) {
  let safe = sanitizeStoryProgress(state);
  try {
    localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(safe));
  } catch {
  }
  return safe;
}
function recordStoryBeatSeen(state, beatId, opts = {}) {
  let cur = sanitizeStoryProgress(state);
  let cleanId = typeof beatId === "string" ? beatId.slice(0, 48) : "";
  let nextSeen = cleanId && !cur.seenBeats.includes(cleanId)
    ? [...cur.seenBeats, cleanId].slice(-96)
    : cur.seenBeats;
  let lv = Number(opts.levelId) || 0;
  let ch = lv > 0 ? Math.floor((Math.max(1, Math.min(MAX_LEVEL_ID, lv)) - 1) / LEVELS_PER_CHAPTER) + 1 : Number(opts.chapterId) || 0;
  let nextCleared = new Set(cur.chaptersCleared || []);
  let clearedCh = Number(opts.chapterCleared) || 0;
  if (Number.isInteger(clearedCh) && clearedCh >= 1 && clearedCh <= TOTAL_CHAPTERS) {
    nextCleared.add(clearedCh);
  }
  let next = {
    seenBeats: nextSeen,
    highestChapterReached: ch > 0 ? Math.max(cur.highestChapterReached, Math.min(TOTAL_CHAPTERS, ch)) : cur.highestChapterReached,
    highestLevelEntered: lv > 0 ? Math.max(cur.highestLevelEntered, Math.min(MAX_LEVEL_ID, lv)) : cur.highestLevelEntered,
    chaptersCleared: Array.from(nextCleared).sort((a, b) => a - b),
    checkpointsActivatedTotal: cur.checkpointsActivatedTotal + (opts.checkpointDelta ? Math.max(0, Math.floor(opts.checkpointDelta)) : 0),
    lv10DragonSealed: cur.lv10DragonSealed || Boolean(opts.lv10DragonSealed),
    babyDragonHatched: cur.babyDragonHatched || Boolean(opts.babyDragonHatched),
    lastBeatId: cleanId || cur.lastBeatId
  };
  return saveStoryProgress(next);
}
function encodeSaveBackupCode(bundle) {
  let payload = {
    v: 1,
    n: sanitizePlayerName(bundle?.playerName),
    p: sanitizeProgressState(bundle?.progress),
    pr: sanitizeProgressionState(bundle?.progression),
    a: sanitizeArmoryState(bundle?.armory),
    r: sanitizePlayerRecords(bundle?.records),
    d: sanitizeDailyMissionsState(bundle?.dailyMissions, bundle?.dailyMissions?.dateKey || getTodayDateKey()),
    sp: sanitizeStoryProgress(bundle?.storyProgress),
    vm: bundle?.vaelUltiMode === "tornado" ? "tornado" : "dragon",
    gq: bundle?.graphicsQuality === "low" || bundle?.graphicsQuality === "high" ? bundle.graphicsQuality : "medium",
    cs: Math.max(0.5, Math.min(1.8, Math.round((Number(bundle?.cameraSensitivity) || 1) * 20) / 20)),
    ui: sanitizeUiLayout(bundle?.uiLayout)
  };
  let json = JSON.stringify(payload);
  let body = _utf8ToBase64Url(json);
  let sig = _fnv1aHex(body);
  return `ER3D1-${sig}-${body}`;
}
function decodeSaveBackupCode(rawCode) {
  let clean = String(rawCode || "").replace(/\s+/g, "").trim();
  if (!clean) return { ok: false, error: "Tempel kode backup terlebih dahulu." };
  let match = clean.match(/^ER3D1-([0-9a-f]{8})-(.+)$/i);
  if (!match) {
    return { ok: false, error: "Format kode backup tidak dikenali (harus diawali ER3D1-)." };
  }
  let sigPart = match[1].toLowerCase();
  let bodyPart = match[2];
  let expectedSig = _fnv1aHex(bodyPart);
  if (expectedSig !== sigPart) {
    return { ok: false, error: "Kode backup rusak atau tidak lengkap (checksum tidak cocok)." };
  }
  try {
    let json = _base64UrlToUtf8(bodyPart);
    let parsed = JSON.parse(json);
    if (!_isPlainObj(parsed) || parsed.v !== 1) {
      return { ok: false, error: "Versi data backup tidak didukung." };
    }
    return {
      ok: true,
      bundle: {
        playerName: sanitizePlayerName(parsed.n),
        progress: sanitizeProgressState(parsed.p),
        progression: sanitizeProgressionState(parsed.pr),
        armory: sanitizeArmoryState(parsed.a),
        records: sanitizePlayerRecords(parsed.r),
        dailyMissions: sanitizeDailyMissionsState(parsed.d, parsed.d?.dateKey || getTodayDateKey()),
        storyProgress: sanitizeStoryProgress(parsed.sp),
        vaelUltiMode: parsed.vm === "tornado" ? "tornado" : "dragon",
        graphicsQuality: parsed.gq === "low" || parsed.gq === "high" ? parsed.gq : "medium",
        cameraSensitivity: Math.max(0.5, Math.min(1.8, Math.round((Number(parsed.cs) || 1) * 20) / 20)),
        uiLayout: sanitizeUiLayout(parsed.ui)
      }
    };
  } catch {
    return { ok: false, error: "Gagal membaca kode backup. Pastikan seluruh teks tersalin." };
  }
}
function applyImportedSaveBundle(bundle) {
  if (!_isPlainObj(bundle)) return null;
  let safe = {
    playerName: savePlayerName(bundle.playerName),
    progress: sanitizeProgressState(bundle.progress),
    progression: sanitizeProgressionState(bundle.progression),
    armory: sanitizeArmoryState(bundle.armory),
    records: sanitizePlayerRecords(bundle.records),
    dailyMissions: sanitizeDailyMissionsState(bundle.dailyMissions, getTodayDateKey()),
    storyProgress: sanitizeStoryProgress(bundle.storyProgress),
    vaelUltiMode: bundle.vaelUltiMode === "tornado" ? "tornado" : "dragon",
    graphicsQuality: bundle.graphicsQuality === "low" || bundle.graphicsQuality === "high" ? bundle.graphicsQuality : xU(),
    cameraSensitivity: Math.max(0.5, Math.min(1.8, Math.round((Number(bundle.cameraSensitivity) || 1) * 20) / 20)),
    uiLayout: sanitizeUiLayout(bundle.uiLayout)
  };
  u3(safe.progress);
  SU(safe.progression);
  saveArmoryState(safe.armory);
  savePlayerRecords(safe.records);
  saveDailyMissions(safe.dailyMissions);
  saveStoryProgress(safe.storyProgress);
  MU(safe.vaelUltiMode);
  yU(safe.graphicsQuality);
  saveCameraSensitivity(safe.cameraSensitivity);
  TU(safe.uiLayout);
  return safe;
}
function resetAllSavedDataSafe() {
  let keys = [f3, h3, p3, m3, ARMORY_STORAGE_KEY, DAILY_MISSIONS_KEY, PLAYER_RECORDS_KEY, QUICK_GUIDE_KEY, STORY_PROGRESS_KEY];
  try {
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {
  }
  let fresh = {
    progress: createDefaultProgressState(),
    progression: AL(),
    armory: createDefaultArmory(),
    records: createDefaultPlayerRecords(),
    dailyMissions: createDailyMissionsState(getTodayDateKey()),
    storyProgress: createDefaultStoryProgress(),
    vaelUltiMode: "dragon",
    uiLayout: _cloneDefaultUiLayout(),
    quickGuideDismissed: false
  };
  u3(fresh.progress);
  SU(fresh.progression);
  saveArmoryState(fresh.armory);
  savePlayerRecords(fresh.records);
  saveDailyMissions(fresh.dailyMissions);
  saveStoryProgress(fresh.storyProgress);
  MU(fresh.vaelUltiMode);
  TU(fresh.uiLayout);
  return fresh;
}
function MS(t, e, a, n, sealsLit, eggCollected, missionObj = null) {
  let i = cn[t];
  if (!i) return false;
  let mType = i.missionType || "relic_hunt";
  if (mType !== "relic_hunt" && mType !== "chapter_boss") {
    let mDone = Boolean(missionObj && missionObj.state === "completed");
    if (!mDone) return false;
    let reqBoss = Boolean(i.missionPlan?.requiresBossAfter);
    return !reqBoss || !i.hasBoss || n >= i.bossTarget;
  }
  let sealsOk = !i.sealTarget || (sealsLit == null ? true : sealsLit >= i.sealTarget);
  let eggOk = !i.hasDragonEgg || (eggCollected == null ? true : Boolean(eggCollected));
  return e >= i.relicTarget && a >= i.defeatTarget && (!i.hasBoss || n >= i.bossTarget) && sealsOk && eggOk;
}
function ES() {
  if (typeof window > "u") return false;
  let t = typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches, e = typeof navigator < "u" && navigator.maxTouchPoints > 0;
  return t || e || window.innerWidth < 920 || window.innerHeight < 560;
}
export {
  bS as CoopClient,
  ES,
  EU,
  MS,
  MU,
  x3 as PLAYER_NAME_STORAGE_KEY,
  SU,
  TU,
  advanceDailyMissions,
  applyImportedSaveBundle,
  bU,
  claimDailyMissionReward,
  computeChapterProgressMap,
  fi as coopClient,
  createDailyMissionsState,
  createDefaultPlayerRecords,
  createDefaultProgressState,
  createDefaultStoryProgress,
  d3,
  decodeSaveBackupCode,
  ES as detectTouchDevice,
  encodeSaveBackupCode,
  evaluateAchievementBadges,
  fi,
  getTodayDateKey,
  hasSavedPlayerProfile,
  MS as isLevelObjectiveComplete,
  loadArmoryState,
  loadCameraSensitivity,
  loadDailyMissions,
  xU as loadGraphicsQuality,
  vU as loadPlayerName,
  loadPlayerRecords,
  EU as loadProgress,
  d3 as loadProgression,
  loadQuickGuideDismissed,
  loadStoryProgress,
  wU as loadUiLayout,
  bU as loadVaelUltiMode,
  recordStoryBeatSeen,
  resetAllSavedDataSafe,
  sanitizeArmoryState,
  sanitizePlayerName,
  sanitizeStoryProgress,
  saveArmoryState,
  saveCameraSensitivity,
  saveDailyMissions,
  yU as saveGraphicsQuality,
  savePlayerName,
  savePlayerRecords,
  u3 as saveProgress,
  SU as saveProgression,
  saveQuickGuideDismissed,
  saveStoryProgress,
  TU as saveUiLayout,
  MU as saveVaelUltiMode,
  u3,
  vU,
  wU,
  x3,
  xU,
  yU
};
