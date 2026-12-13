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
  LEVELS as cn
} from "./data.js";
import { CoopClient as bS, coopClient as fi } from "./coop.js";
var f3 = "ekspedisi_relik_progress_v2", h3 = "ekspedisi_relik_progression_v1", p3 = "ekspedisi_relik_ui_layout_v1", m3 = "ekspedisi_relik_vael_mode_v1", g3 = "ekspedisi_relik_gfx_v1", x3 = "ekspedisi_relik_name_v1", c3 = "ekspedisi_relik_cam_sens_v1", ARMORY_STORAGE_KEY = "ekspedisi_relik_armory_v1", PROFILE_READY_KEY = "ekspedisi_relik_profile_ready_v1";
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
  let selectedPet = typeof parsed.selectedPet === "string" && ownedPets.has(parsed.selectedPet)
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
function EU() {
  try {
    let t = localStorage.getItem(f3);
    if (!t) return { completedLevels: [], bestTimesByLevel: {} };
    let e = JSON.parse(t);
    if (!_isPlainObj(e)) return { completedLevels: [], bestTimesByLevel: {} };
    let safeTimes = {};
    if (_isPlainObj(e.bestTimesByLevel)) {
      Object.keys(e.bestTimesByLevel).forEach((k) => {
        let v = Number(e.bestTimesByLevel[k]);
        if (Number.isFinite(v) && v >= 0) safeTimes[k] = v;
      });
    }
    return {
      completedLevels: Array.isArray(e.completedLevels) ? e.completedLevels.filter((a) => typeof a == "number" && Number.isInteger(a) && a >= 1 && a <= 20) : [],
      bestTimesByLevel: safeTimes
    };
  } catch {
    return { completedLevels: [], bestTimesByLevel: {} };
  }
}
function u3(t) {
  try {
    localStorage.setItem(f3, JSON.stringify(t));
  } catch {
  }
}
function d3() {
  let t = AL();
  try {
    let e = localStorage.getItem(h3);
    if (!e) return t;
    let a = JSON.parse(e);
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
    return Object.keys(t.pets).forEach((o) => {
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
    }), { aetherCrystals: Math.min(9999999, Math.max(0, Number.isFinite(Number(a.aetherCrystals)) ? Math.floor(Number(a.aetherCrystals)) : t.aetherCrystals)), characters: n, pets: i };
  } catch {
    return t;
  }
}
function SU(t) {
  try {
    if (!_isPlainObj(t)) return;
    localStorage.setItem(h3, JSON.stringify(t));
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
function wU() {
  let fallback = _cloneDefaultUiLayout();
  try {
    let t = localStorage.getItem(p3);
    if (!t) return fallback;
    let e = JSON.parse(t);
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
  } catch {
    return fallback;
  }
}
function TU(t) {
  try {
    if (!_isPlainObj(t)) return;
    localStorage.setItem(p3, JSON.stringify(t));
  } catch {
  }
}
function MS(t, e, a, n, sealsLit, eggCollected) {
  let i = cn[t];
  if (!i) return false;
  let sealsOk = !i.sealTarget || (sealsLit == null ? true : sealsLit >= i.sealTarget);
  let eggOk = !i.hasDragonEgg || (eggCollected == null ? true : Boolean(eggCollected));
  return e >= i.relicTarget && a >= i.defeatTarget && (!i.hasBoss || n >= i.bossTarget) && sealsOk && eggOk;
}
function ES() {
  if (typeof window > "u") return false;
  let t = typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches, e = typeof navigator < "u" && navigator.maxTouchPoints > 0;
  return t || e || window.innerWidth < 1024 || window.innerHeight < 560;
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
  bU,
  fi as coopClient,
  d3,
  ES as detectTouchDevice,
  fi,
  hasSavedPlayerProfile,
  MS as isLevelObjectiveComplete,
  loadArmoryState,
  xU as loadGraphicsQuality,
  loadCameraSensitivity,
  vU as loadPlayerName,
  EU as loadProgress,
  d3 as loadProgression,
  wU as loadUiLayout,
  bU as loadVaelUltiMode,
  sanitizeArmoryState,
  sanitizePlayerName,
  saveArmoryState,
  yU as saveGraphicsQuality,
  saveCameraSensitivity,
  savePlayerName,
  u3 as saveProgress,
  SU as saveProgression,
  TU as saveUiLayout,
  MU as saveVaelUltiMode,
  u3,
  vU,
  wU,
  x3,
  xU,
  yU
};
