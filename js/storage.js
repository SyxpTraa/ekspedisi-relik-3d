import {
  createDefaultProgression as AL,
  createDefaultArmory,
  EQUIPMENT_ITEMS,
  EQUIPMENT_SLOTS,
  SHOP_PASSIVES,
  UI_PRESET_COMPACT as Ti,
  UI_PRESET_WIDE as Wi,
  DEFAULT_UI_LAYOUT as zl,
  LEVELS as cn
} from "./data.js";
import { CoopClient as bS, coopClient as fi } from "./coop.js";
var f3 = "ekspedisi_relik_progress_v2", h3 = "ekspedisi_relik_progression_v1", p3 = "ekspedisi_relik_ui_layout_v1", m3 = "ekspedisi_relik_vael_mode_v1", g3 = "ekspedisi_relik_gfx_v1", x3 = "ekspedisi_relik_name_v1", c3 = "ekspedisi_relik_cam_sens_v1", ARMORY_STORAGE_KEY = "ekspedisi_relik_armory_v1";
function loadArmoryState() {
  let def = createDefaultArmory();
  try {
    let raw = localStorage.getItem(ARMORY_STORAGE_KEY);
    if (!raw) return def;
    let parsed = JSON.parse(raw);
    let ownedSet = new Set(def.ownedItems);
    if (Array.isArray(parsed.ownedItems)) {
      parsed.ownedItems.forEach((id) => {
        if (typeof id === "string" && EQUIPMENT_ITEMS[id]) ownedSet.add(id);
      });
    }
    let equipped = { ...def.equipped };
    EQUIPMENT_SLOTS.forEach((slotObj) => {
      let cand = parsed.equipped?.[slotObj.id];
      if (typeof cand === "string" && EQUIPMENT_ITEMS[cand] && EQUIPMENT_ITEMS[cand].slot === slotObj.id && ownedSet.has(cand)) {
        equipped[slotObj.id] = cand;
      }
    });
    let passives = { ...def.passives };
    SHOP_PASSIVES.forEach((p) => {
      let lv = Math.floor(Number(parsed.passives?.[p.id]) || 0);
      passives[p.id] = Math.max(0, Math.min(p.maxLevel, lv));
    });
    let shards = Math.max(0, Math.floor(Number(parsed.relicShards) || 0));
    return {
      relicShards: shards,
      ownedItems: Array.from(ownedSet),
      equipped,
      passives
    };
  } catch {
    return def;
  }
}
function saveArmoryState(armory) {
  try {
    localStorage.setItem(ARMORY_STORAGE_KEY, JSON.stringify(armory));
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
  return ES() ? "medium" : "high";
}
function yU(t) {
  try {
    localStorage.setItem(g3, t);
  } catch {
  }
}
function vU() {
  try {
    let t = localStorage.getItem(x3);
    if (t && t.trim()) return t.trim().slice(0, 18);
  } catch {
  }
  return "Petualang";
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
    return { completedLevels: Array.isArray(e.completedLevels) ? e.completedLevels.filter((a) => typeof a == "number" && Number.isInteger(a) && a >= 1 && a <= 20) : [], bestTimesByLevel: e.bestTimesByLevel ?? {} };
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
    let a = JSON.parse(e), n = { ...t.characters };
    Object.keys(t.characters).forEach((o) => {
      let s = a.characters?.[o];
      s && (n[o] = { level: Math.max(1, Math.min(Ti, Number(s.level) || 1)), xp: Math.max(0, Number(s.xp) || 0), points: Math.max(0, Number(s.points) || 0), upgrades: { skillPower: Math.max(0, Math.min(Wi, Number(s.upgrades?.skillPower) || 0)), vitality: Math.max(0, Math.min(Wi, Number(s.upgrades?.vitality) || 0)), swiftness: Math.max(0, Math.min(Wi, Number(s.upgrades?.swiftness) || 0)) } });
    });
    let i = { ...t.pets };
    return Object.keys(t.pets).forEach((o) => {
      let s = a.pets?.[o];
      s && (i[o] = { level: Math.max(1, Math.min(Ti, Number(s.level) || 1)), xp: Math.max(0, Number(s.xp) || 0), points: Math.max(0, Number(s.points) || 0), upgrades: { potency: Math.max(0, Math.min(Wi, Number(s.upgrades?.potency) || 0)), haste: Math.max(0, Math.min(Wi, Number(s.upgrades?.haste) || 0)), aura: Math.max(0, Math.min(Wi, Number(s.upgrades?.aura) || 0)) } });
    }), { aetherCrystals: Math.max(0, typeof a.aetherCrystals == "number" ? a.aetherCrystals : t.aetherCrystals), characters: n, pets: i };
  } catch {
    return t;
  }
}
function SU(t) {
  try {
    localStorage.setItem(h3, JSON.stringify(t));
  } catch {
  }
}
function wU() {
  try {
    let t = localStorage.getItem(p3);
    if (!t) return zl;
    let e = JSON.parse(t), a = { ...zl };
    return Object.keys(zl).forEach((n) => {
      let i = e[n];
      i && (a[n] = { offsetX: Number(i.offsetX) || 0, offsetY: Number(i.offsetY) || 0, scale: Math.max(0.75, Math.min(1.35, Number(i.scale) || 1)), opacity: Math.max(0.4, Math.min(1, Number(i.opacity) || 1)), visible: typeof i.visible == "boolean" ? i.visible : true });
    }), a;
  } catch {
    return zl;
  }
}
function TU(t) {
  try {
    localStorage.setItem(p3, JSON.stringify(t));
  } catch {
  }
}
function MS(t, e, a, n) {
  let i = cn[t];
  return e >= i.relicTarget && a >= i.defeatTarget && (!i.hasBoss || n >= i.bossTarget);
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
  MS as isLevelObjectiveComplete,
  loadArmoryState,
  xU as loadGraphicsQuality,
  loadCameraSensitivity,
  vU as loadPlayerName,
  EU as loadProgress,
  d3 as loadProgression,
  wU as loadUiLayout,
  bU as loadVaelUltiMode,
  saveArmoryState,
  yU as saveGraphicsQuality,
  saveCameraSensitivity,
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
