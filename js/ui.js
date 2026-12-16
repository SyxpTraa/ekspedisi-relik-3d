import React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import * as THREE from "three";
import { RoomEnvironment as lh } from "three/examples/jsm/environments/RoomEnvironment.js";
const {
  PCFSoftShadowMap: Qf,
  ACESFilmicToneMapping: nd,
  SRGBColorSpace: ci,
  Group: Ne,
  Scene: Pl,
  Mesh: T,
  MeshBasicMaterial: sa,
  InstancedMesh: ui,
  BoxGeometry: We,
  CylinderGeometry: kt,
  ConeGeometry: Ut,
  CircleGeometry: Es,
  IcosahedronGeometry: sm,
  OctahedronGeometry: Ma,
  TorusGeometry: ln,
  MeshStandardMaterial: qe,
  MeshPhysicalMaterial: Ho,
  PerspectiveCamera: Gi,
  HemisphereLight: ed,
  DirectionalLight: qr,
  PMREMGenerator: au,
  WebGLRenderer: oh
} = THREE;
import {
  WEAPONS as Vi,
  CHARACTERS as Sn,
  PETS as di,
  LEVELS as cn,
  CHAPTERS as Yy,
  getCharacterCombatStats as bo,
  getPetCombatStats as cd,
  isLevelUnlocked as Ky,
  DEFAULT_UI_LAYOUT as zl,
  getCharacterXpRequired as nu,
  getPetXpRequired as uh,
  UI_PRESET_COMPACT as Ti,
  UI_PRESET_WIDE as Wi,
  EQUIPMENT_SLOTS,
  EQUIPMENT_ITEMS,
  EQUIPMENT_ITEMS_BY_SLOT,
  SHOP_PASSIVES,
  getShopPassiveCost,
  STARTER_CHARACTER_ID,
  STARTER_PET_ID,
  STARTER_WEAPON_ID,
  CHARACTER_SHOP_COSTS,
  PET_SHOP_COSTS,
  WEAPON_SHOP_COSTS,
  DUEL_REWARDS,
  formatShards,
  getHeroCoopRole,
  buildMatchSummaryShareText,
  MAX_LEVEL_ID,
  getChapterByLevel,
  getChapterLevelNumber,
  getNextLevelId,
  formatLevelShortLabel,
  MISSION_TYPES,
  MISSION_STATES,
  formatMissionHudBadge
} from "./data.js";
import {
  createHeroModel as Am,
  applyHeroSkin as Lm,
  createPetModel as Zy,
  applyPetSkin as jy
} from "./entities.js";
import { syncWeaponAugmentPlacement } from "./player.js";
import {
  buildRoomInviteUrl,
  getConnectionStatusLabel,
  sanitizeRoomCode,
  isValidRoomCode
} from "./coop.js";
var Qm = React, t1 = React, JL = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), f8 = (t) => t.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, a, n) => n ? n.toUpperCase() : a.toLowerCase()), xS = (t) => {
  let e = f8(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
}, e1 = (...t) => t.filter((e, a, n) => !!e && e.trim() !== "" && n.indexOf(e) === a).join(" ").trim(), QL = (t) => {
  for (let e in t) if (e.startsWith("aria-") || e === "role" || e === "title") return true;
}, Pm = React, $L = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, e3 = (0, Pm.forwardRef)(({ color: t = "currentColor", size: e = 24, strokeWidth: a = 2, absoluteStrokeWidth: n, className: i = "", children: o, iconNode: s, ...l }, c) => (0, Pm.createElement)("svg", { ref: c, ...$L, width: e, height: e, stroke: t, strokeWidth: n ? Number(a) * 24 / Number(e) : a, className: e1("lucide", i), ...!o && !QL(l) && { "aria-hidden": "true" }, ...l }, [...s.map(([u, h]) => (0, Pm.createElement)(u, h)), ...Array.isArray(o) ? o : [o]])), Mt = (t, e) => {
  let a = (0, t1.forwardRef)(({ className: n, ...i }, o) => (0, t1.createElement)(e3, { ref: o, iconNode: e, className: e1(`lucide-${JL(xS(t))}`, `lucide-${t}`, n), ...i }));
  return a.displayName = xS(t), a;
}, h8 = [["path", { d: "m12 19-7-7 7-7", key: "1l729n" }], ["path", { d: "M19 12H5", key: "x3x0zl" }]], km = Mt("arrow-left", h8), p8 = [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]], Hm = Mt("arrow-right", p8), m8 = [["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }], ["path", { d: "M12 19V5", key: "x0mq9r" }]], Fl = Mt("arrow-up", m8), g8 = [["path", { d: "M12 7v14", key: "1akyts" }], ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z", key: "ruj8y" }]], ud = Mt("book-open", g8), x8 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], dd = Mt("check", x8), y8 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Dm = Mt("chevron-down", y8), v8 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Nm = Mt("chevron-up", v8), b8 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "m16 12-4-4-4 4", key: "177agl" }], ["path", { d: "M12 16V8", key: "1sbj14" }]], Zo = Mt("circle-arrow-up", b8), M8 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]], gr = Mt("circle-check", M8), E8 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], ph = Mt("circle", E8), S8 = [["path", { d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z", key: "9ktpf1" }], ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], su = Mt("compass", S8), w8 = [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]], Bm = Mt("copy", w8), T8 = [["path", { d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z", key: "1vdc57" }], ["path", { d: "M5 21h14", key: "11awu3" }]], Um = Mt("crown", T8), _8 = [["path", { d: "M12 15V3", key: "m9g1x1" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }], ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]], zm = Mt("download", _8), C8 = [["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49", key: "ct8e1f" }], ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }], ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143", key: "13bj9a" }], ["path", { d: "m2 2 20 20", key: "1ooewy" }]], mh = Mt("eye-off", C8), R8 = [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0", key: "1nclc0" }], ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]], Om = Mt("eye", R8), A8 = [["path", { d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4", key: "1slcih" }]], gh = Mt("flame", A8), L8 = [["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }], ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }], ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }], ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }], ["path", { d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z", key: "mfqc10" }]], fd = Mt("gamepad-2", L8), I8 = [["path", { d: "M10.5 3 8 9l4 13 4-13-2.5-6", key: "b3dvk1" }], ["path", { d: "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z", key: "7w4byz" }], ["path", { d: "M2 9h20", key: "16fsjt" }]], Vl = Mt("gem", I8), P8 = [["path", { d: "m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9", key: "1hayfq" }], ["path", { d: "m18 15 4-4", key: "16gjal" }], ["path", { d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5", key: "15ts47" }]], Jr = Mt("hammer", P8), k8 = [["path", { d: "M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762", key: "17lmqv" }]], Gm = Mt("heart-handshake", k8), H8 = [["path", { d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5", key: "mvr1a0" }]], xh = Mt("heart", H8), D8 = [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", key: "r6nss1" }]], Wl = Mt("house", D8), N8 = [["path", { d: "M13 5h8", key: "a7qcls" }], ["path", { d: "M13 12h8", key: "h98zly" }], ["path", { d: "M13 19h8", key: "c3s6r1" }], ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }], ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }]], Fm = Mt("list-checks", N8), B8 = [["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }], ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]], hd = Mt("lock", B8), U8 = [["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }], ["path", { d: "M15 12H3", key: "6jk70r" }], ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]], Vm = Mt("log-in", U8), z8 = [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "m21 3-7 7", key: "1l2asr" }], ["path", { d: "m3 21 7-7", key: "tjx5ai" }], ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]], ql = Mt("maximize-2", z8), O8 = [["path", { d: "m14 10 7-7", key: "oa77jy" }], ["path", { d: "M20 10h-6V4", key: "mjg0md" }], ["path", { d: "m3 21 7-7", key: "tjx5ai" }], ["path", { d: "M4 14h6v6", key: "rmj7iw" }]], Xl = Mt("minimize-2", O8), G8 = [["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }], ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }], ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]], pd = Mt("monitor", G8), F8 = [["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401", key: "kfwtm" }]], Wm = Mt("moon", F8), V8 = [["path", { d: "M12 2v20", key: "t6zp3m" }], ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }], ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }], ["path", { d: "M2 12h20", key: "9i4pu4" }], ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }], ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]], qm = Mt("move", V8), W8 = [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z", key: "10ikf1" }]], Yl = Mt("play", W8), q8 = [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "M12 5v14", key: "s699le" }]], Xm = Mt("plus", q8), X8 = [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }], ["path", { d: "M3 3v5h5", key: "1xhq8a" }]], Qr = Mt("rotate-ccw", X8), Y8 = [["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }], ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]], Ym = Mt("search", Y8), K8 = [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", key: "oel41y" }]], Ts = Mt("shield", K8), Z8 = [["path", { d: "m12.5 17-.5-1-.5 1h1z", key: "3me087" }], ["path", { d: "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z", key: "1o5pge" }], ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }], ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }]], Km = Mt("skull", Z8), j8 = [["path", { d: "M10 5H3", key: "1qgfaw" }], ["path", { d: "M12 19H3", key: "yhmn1j" }], ["path", { d: "M14 3v4", key: "1sua03" }], ["path", { d: "M16 17v4", key: "1q0r14" }], ["path", { d: "M21 12h-9", key: "1o4lsq" }], ["path", { d: "M21 19h-5", key: "1rlt1p" }], ["path", { d: "M21 5h-7", key: "1oszz2" }], ["path", { d: "M8 10v4", key: "tgpxqk" }], ["path", { d: "M8 12H3", key: "a7s4jb" }]], md = Mt("sliders-horizontal", j8), J8 = [["path", { d: "m10 20-1.25-2.5L6 18", key: "18frcb" }], ["path", { d: "M10 4 8.75 6.5 6 6", key: "7mghy3" }], ["path", { d: "m14 20 1.25-2.5L18 18", key: "1chtki" }], ["path", { d: "m14 4 1.25 2.5L18 6", key: "1b4wsy" }], ["path", { d: "m17 21-3-6h-4", key: "15hhxa" }], ["path", { d: "m17 3-3 6 1.5 3", key: "11697g" }], ["path", { d: "M2 12h6.5L10 9", key: "kv9z4n" }], ["path", { d: "m20 10-1.5 2 1.5 2", key: "1swlpi" }], ["path", { d: "M22 12h-6.5L14 15", key: "1mxi28" }], ["path", { d: "m4 10 1.5 2L4 14", key: "k9enpj" }], ["path", { d: "m7 21 3-6-1.5-3", key: "j8hb9u" }], ["path", { d: "m7 3 3 6h4", key: "1otusx" }]], Zm = Mt("snowflake", J8), Q8 = [["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z", key: "1s2grr" }], ["path", { d: "M20 2v4", key: "1rf3ol" }], ["path", { d: "M22 4h-4", key: "gwowj6" }], ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]], qi = Mt("sparkles", Q8), $8 = [["path", { d: "m11 19-6-6", key: "s7kpr" }], ["path", { d: "m5 21-2-2", key: "1kw20b" }], ["path", { d: "m8 16-4 4", key: "1oqv8h" }], ["path", { d: "M9.5 17.5 21 6V3h-3L6.5 14.5", key: "pkxemp" }]], Xi = Mt("sword", $8), eU = [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }], ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]], gd = Mt("users", eU), tU = [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z", key: "uqj9uw" }], ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }], ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]], ru = Mt("volume-2", tU), aU = [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z", key: "uqj9uw" }], ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }], ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]], lu = Mt("volume-x", aU), nU = [["path", { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72", key: "ul74o6" }], ["path", { d: "m14 7 3 3", key: "1r5n42" }], ["path", { d: "M5 6v4", key: "ilb8ba" }], ["path", { d: "M19 14v4", key: "blhpug" }], ["path", { d: "M10 2v2", key: "7u0qdc" }], ["path", { d: "M7 8H3", key: "zfb6yr" }], ["path", { d: "M21 16h-4", key: "1cnmox" }], ["path", { d: "M11 3H9", key: "1obp7u" }]], Do = Mt("wand-sparkles", nU), iU = [["path", { d: "M12 20h.01", key: "zekei9" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }], ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }], ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }], ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }], ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }], ["path", { d: "m2 2 20 20", key: "1ooewy" }]], jm = Mt("wifi-off", iU), oU = [["path", { d: "M12 20h.01", key: "zekei9" }], ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }], ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]], Jm = Mt("wifi", oU), sU = [["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }], ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }], ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]], Kl = Mt("wind", sU), rU = [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]], xd = Mt("x", rU), lU = [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z", key: "1xq2db" }]], Mo = Mt("zap", lU), Hi = jsxRuntime;
function yS({ minimap: t, compact: e = false }) {
  if (!t) return null;
  let a = e ? 92 : 120, n = a / 2, i = Math.max(38, t.radius * 0.92), o = (n - 9) / i, s = Math.cos(t.playerYaw), l = Math.sin(t.playerYaw), c = (u, h) => {
    let p = u - t.playerX, f = h - t.playerZ, m = p * l + f * s, w = (-p * s + f * l) * o, x = -m * o, d = Math.hypot(w, x), g = n - 7, S = d > g;
    return S && d > 0.01 && (w = w / d * g, x = x / d * g), { cx: n + w, cy: n + x, clamped: S };
  };
  return (0, Hi.jsxs)("div", { className: "relative rounded-full ruins-hud shadow-lg select-none overflow-hidden", style: { width: a, height: a }, "aria-label": "Minimap Radar", children: [(0, Hi.jsxs)("svg", { width: a, height: a, viewBox: `0 0 ${a} ${a}`, className: "block", children: [(0, Hi.jsx)("circle", { cx: n, cy: n, r: n - 3, fill: "none", stroke: "rgba(245,190,86,0.28)", strokeWidth: 1 }), (0, Hi.jsx)("circle", { cx: n, cy: n, r: (n - 3) * 0.55, fill: "none", stroke: "rgba(148,163,184,0.16)", strokeWidth: 1 }), (0, Hi.jsx)("line", { x1: n, y1: 4, x2: n, y2: a - 4, stroke: "rgba(148,163,184,0.12)", strokeWidth: 1 }), (0, Hi.jsx)("line", { x1: 4, y1: n, x2: a - 4, y2: n, stroke: "rgba(148,163,184,0.12)", strokeWidth: 1 }), (0, Hi.jsx)("polygon", { points: `${n},${n} ${n - 16},10 ${n + 16},10`, fill: "rgba(251,191,36,0.12)" }), t.markers.map((u) => {
    let { cx: h, cy: p, clamped: f } = c(u.x, u.z);
    return u.kind === "portal" ? (0, Hi.jsxs)("g", { children: [(0, Hi.jsx)("circle", { cx: h, cy: p, r: 5.2, fill: "none", stroke: "#f59e0b", strokeWidth: 1.6 }), (0, Hi.jsx)("circle", { cx: h, cy: p, r: 2.3, fill: "#fde68a" })] }, u.id) : u.kind === "egg" ? (0, Hi.jsxs)("g", { children: [(0, Hi.jsx)("circle", { cx: h, cy: p, r: 4.8, fill: "none", stroke: "#fde047", strokeWidth: 1.4 }), (0, Hi.jsx)("circle", { cx: h, cy: p, r: 2.5, fill: "#f59e0b", stroke: "#fef9c3", strokeWidth: 0.7 })] }, u.id) : u.kind === "seal" ? (0, Hi.jsx)("rect", { x: h - 3.1, y: p - 3.1, width: 6.2, height: 6.2, transform: `rotate(45 ${h} ${p})`, fill: u.colorHex, stroke: "#f8fafc", strokeWidth: 0.9 }, u.id) : u.kind === "checkpoint" ? (0, Hi.jsx)("rect", { x: h - 2.3, y: p - 2.3, width: 4.6, height: 4.6, fill: u.colorHex, stroke: "#0f172a", strokeWidth: 0.75, opacity: 0.95 }, u.id) : u.kind === "boss" ? (0, Hi.jsx)("polygon", { points: `${h},${p - 4.6} ${h + 4.4},${p} ${h},${p + 4.6} ${h - 4.4},${p}`, fill: u.colorHex, stroke: "#fff1f2", strokeWidth: 0.9 }, u.id) : u.kind === "relic" ? (0, Hi.jsx)("rect", { x: h - 2.6, y: p - 2.6, width: 5.2, height: 5.2, transform: `rotate(45 ${h} ${p})`, fill: u.colorHex, stroke: "#0f172a", strokeWidth: 0.7, opacity: f ? 0.9 : 1 }, u.id) : u.kind === "ally" ? (0, Hi.jsx)("circle", { cx: h, cy: p, r: 3.2, fill: u.colorHex, stroke: "#ffffff", strokeWidth: 0.9 }, u.id) : u.kind === "campfire" || u.kind === "altar" ? (0, Hi.jsx)("circle", { cx: h, cy: p, r: 2.5, fill: u.colorHex, opacity: 0.85 }, u.id) : (0, Hi.jsx)("circle", { cx: h, cy: p, r: 2, fill: u.colorHex, opacity: f ? 0.65 : 0.92 }, u.id);
  }), (0, Hi.jsx)("polygon", { points: `${n},${n - 5} ${n + 3.8},${n + 4} ${n},${n + 1.8} ${n - 3.8},${n + 4}`, fill: "#fef3c7", stroke: "#0f172a", strokeWidth: 0.8 })] }), (0, Hi.jsx)("div", { className: "pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-bold tracking-wider uppercase text-amber-200/90", children: t.portalAwakened ? "Gerbang" : "Radar" })] });
}
var Ce = jsxRuntime;
function a1({ id: t, className: e = "w-11 h-11" }) {
  return t === "ranger" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "kael-bg", cx: "50%", cy: "40%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#10b981", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#064e3b", stopOpacity: "0.92" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#kael-bg)" }), (0, Ce.jsx)("path", { d: "M16 56 C18 42 24 38 32 38 C40 38 46 42 48 56 Z", fill: "#065f46", stroke: "#34d399", strokeWidth: "1.6" }), (0, Ce.jsx)("path", { d: "M22 39 L32 47 L42 39", stroke: "#fbbf24", strokeWidth: "2.2", strokeLinecap: "round" }), (0, Ce.jsx)("circle", { cx: "32", cy: "27", r: "10.5", fill: "#e6b89c" }), (0, Ce.jsx)("path", { d: "M19 25 C20 14 27 10 35 12 C42 13 46 19 45 25 L19 25 Z", fill: "#047857", stroke: "#6ee7b7", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M40 15 C46 11 51 12 52 17 C48 18 44 19 41 18 Z", fill: "#fbbf24" }), (0, Ce.jsx)("circle", { cx: "28", cy: "27", r: "1.4", fill: "#0f172a" }), (0, Ce.jsx)("circle", { cx: "36", cy: "27", r: "1.4", fill: "#0f172a" }), (0, Ce.jsx)("path", { d: "M12 18 C15 24 15 36 12 42", stroke: "#34d399", strokeWidth: "2.2", strokeLinecap: "round" })] }) : t === "paladin" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "raka-bg", cx: "50%", cy: "40%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#f59e0b", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#451a03", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#raka-bg)" }), (0, Ce.jsx)("path", { d: "M14 56 C16 41 23 37 32 37 C41 37 48 41 50 56 Z", fill: "#991b1b", stroke: "#fbbf24", strokeWidth: "1.8" }), (0, Ce.jsx)("path", { d: "M23 38 L32 48 L41 38", fill: "#cbd5e1", stroke: "#fbbf24", strokeWidth: "1.4" }), (0, Ce.jsx)("rect", { x: "21", y: "16", width: "22", height: "20", rx: "8", fill: "#cbd5e1", stroke: "#fbbf24", strokeWidth: "1.8" }), (0, Ce.jsx)("path", { d: "M29 9 L35 9 L34 17 L30 17 Z", fill: "#f59e0b" }), (0, Ce.jsx)("rect", { x: "24", y: "24", width: "16", height: "4.5", rx: "2", fill: "#0f172a" }), (0, Ce.jsx)("rect", { x: "27", y: "25.2", width: "3.5", height: "2", rx: "1", fill: "#fbbf24" }), (0, Ce.jsx)("rect", { x: "33.5", y: "25.2", width: "3.5", height: "2", rx: "1", fill: "#fbbf24" }), (0, Ce.jsx)("path", { d: "M32 42 L32 52 M28 46 L36 46", stroke: "#fbbf24", strokeWidth: "2.4", strokeLinecap: "round" })] }) : t === "mage" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "lyra-bg", cx: "50%", cy: "40%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#e11d48", stopOpacity: "0.48" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#3b0764", stopOpacity: "0.95" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#lyra-bg)" }), (0, Ce.jsx)("path", { d: "M15 56 C18 42 24 38 32 38 C40 38 46 42 49 56 Z", fill: "#4c1d95", stroke: "#fb7185", strokeWidth: "1.6" }), (0, Ce.jsx)("circle", { cx: "32", cy: "29", r: "9.5", fill: "#e6b89c" }), (0, Ce.jsx)("ellipse", { cx: "32", cy: "22", rx: "18", ry: "4.2", fill: "#3b0764", stroke: "#f43f5e", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M22 21 L32 6 L42 21 Z", fill: "#4c1d95", stroke: "#f43f5e", strokeWidth: "1.5" }), (0, Ce.jsx)("circle", { cx: "32", cy: "17", r: "2.6", fill: "#fb7185" }), (0, Ce.jsx)("circle", { cx: "28.5", cy: "29.5", r: "1.5", fill: "#e11d48" }), (0, Ce.jsx)("circle", { cx: "35.5", cy: "29.5", r: "1.5", fill: "#e11d48" }), (0, Ce.jsx)("circle", { cx: "50", cy: "40", r: "5", fill: "#e11d48", fillOpacity: "0.7", stroke: "#fda4af", strokeWidth: "1.4" })] }) : t === "bulwark" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "bram-bg", cx: "50%", cy: "40%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#d97706", stopOpacity: "0.5" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#1e293b", stopOpacity: "0.96" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#bram-bg)" }), (0, Ce.jsx)("path", { d: "M9 56 C11 39 19 35 32 35 C45 35 53 39 55 56 Z", fill: "#334155", stroke: "#f59e0b", strokeWidth: "2" }), (0, Ce.jsx)("path", { d: "M12 41 L21 37 L24 47 L11 50 Z", fill: "#475569", stroke: "#fbbf24", strokeWidth: "1.4" }), (0, Ce.jsx)("path", { d: "M52 41 L43 37 L40 47 L53 50 Z", fill: "#475569", stroke: "#fbbf24", strokeWidth: "1.4" }), (0, Ce.jsx)("rect", { x: "19", y: "15", width: "26", height: "22", rx: "6", fill: "#475569", stroke: "#f59e0b", strokeWidth: "2" }), (0, Ce.jsx)("path", { d: "M20 20 L12 13 L19 25 Z", fill: "#fbbf24" }), (0, Ce.jsx)("path", { d: "M44 20 L52 13 L45 25 Z", fill: "#fbbf24" }), (0, Ce.jsx)("rect", { x: "23", y: "23", width: "18", height: "5", rx: "2", fill: "#0f172a" }), (0, Ce.jsx)("rect", { x: "25", y: "24.5", width: "14", height: "2", rx: "1", fill: "#f59e0b" }), (0, Ce.jsx)("path", { d: "M27 42 L32 51 L37 42 Z", fill: "#f59e0b" })] }) : t === "acrobat" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "tara-bg", cx: "50%", cy: "40%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#06b6d4", stopOpacity: "0.48" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#0f172a", stopOpacity: "0.96" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#tara-bg)" }), (0, Ce.jsx)("path", { d: "M19 56 C21 43 25 39 32 39 C39 39 43 43 45 56 Z", fill: "#1e293b", stroke: "#22d3ee", strokeWidth: "1.6" }), (0, Ce.jsx)("path", { d: "M38 39 C47 37 53 33 56 26 C52 35 48 43 40 44 Z", fill: "#06b6d4" }), (0, Ce.jsx)("circle", { cx: "32", cy: "27", r: "9.5", fill: "#e6b89c" }), (0, Ce.jsx)("path", { d: "M21 26 C21 15 26 11 32 11 C38 11 43 15 43 26 L38 22 L32 24 L26 22 Z", fill: "#0f172a", stroke: "#22d3ee", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M23 29 C27 33 37 33 41 29 L39 37 L25 37 Z", fill: "#164e63", stroke: "#67e8f9", strokeWidth: "1.3" }), (0, Ce.jsx)("path", { d: "M26 26 L30 27.5 M38 26 L34 27.5", stroke: "#22d3ee", strokeWidth: "2.2", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M11 45 L22 33", stroke: "#67e8f9", strokeWidth: "2.4", strokeLinecap: "round" })] }) : t === "aquos" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "aquos-bg", cx: "50%", cy: "38%", r: "66%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#22d3ee", stopOpacity: "0.52" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#082f49", stopOpacity: "0.96" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#aquos-bg)" }), (0, Ce.jsx)("path", { d: "M14 56 C16 42 23 38 32 38 C41 38 48 42 50 56 Z", fill: "#0369a1", stroke: "#38bdf8", strokeWidth: "1.7" }), (0, Ce.jsx)("path", { d: "M19 41 L32 49 L45 41", stroke: "#fbbf24", strokeWidth: "2.2", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M19 25 L10 18 L17 31 Z", fill: "#22d3ee", stroke: "#bae6fd", strokeWidth: "1.1" }), (0, Ce.jsx)("path", { d: "M45 25 L54 18 L47 31 Z", fill: "#22d3ee", stroke: "#bae6fd", strokeWidth: "1.1" }), (0, Ce.jsx)("circle", { cx: "32", cy: "28", r: "10", fill: "#e6c3ab" }), (0, Ce.jsx)("path", { d: "M20 24 L23 14 L28 19 L32 9 L36 19 L41 14 L44 24 Z", fill: "#fbbf24", stroke: "#fef08a", strokeWidth: "1.3", strokeLinejoin: "round" }), (0, Ce.jsx)("path", { d: "M32 14 L34.8 18.5 L32 22.5 L29.2 18.5 Z", fill: "#67e8f9" }), (0, Ce.jsx)("circle", { cx: "28.3", cy: "28.2", r: "1.5", fill: "#0891b2" }), (0, Ce.jsx)("circle", { cx: "35.7", cy: "28.2", r: "1.5", fill: "#0891b2" }), (0, Ce.jsx)("path", { d: "M13 51 C22 45 42 45 51 51", stroke: "#67e8f9", strokeWidth: "2.2", strokeLinecap: "round" })] }) : (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "vael-bg", cx: "50%", cy: "40%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#f97316", stopOpacity: "0.48" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#450a0a", stopOpacity: "0.95" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#vael-bg)" }), (0, Ce.jsx)("path", { d: "M15 56 C17 42 23 38 32 38 C41 38 47 42 49 56 Z", fill: "#7f1d1d", stroke: "#fb923c", strokeWidth: "1.7" }), (0, Ce.jsx)("circle", { cx: "32", cy: "28", r: "10", fill: "#e6b89c" }), (0, Ce.jsx)("path", { d: "M21 25 C22 15 26 12 32 12 C38 12 42 15 43 25 L38 22 L32 25 L26 22 Z", fill: "#991b1b", stroke: "#fbbf24", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M22 17 L14 8 L25 14 Z", fill: "#fbbf24", stroke: "#fef08a", strokeWidth: "1" }), (0, Ce.jsx)("path", { d: "M42 17 L50 8 L39 14 Z", fill: "#fbbf24", stroke: "#fef08a", strokeWidth: "1" }), (0, Ce.jsx)("circle", { cx: "28.5", cy: "28", r: "1.4", fill: "#0f172a" }), (0, Ce.jsx)("circle", { cx: "35.5", cy: "28", r: "1.4", fill: "#0f172a" }), (0, Ce.jsx)("path", { d: "M15 49 C24 41 40 41 49 49", stroke: "#fef08a", strokeWidth: "2.4", strokeLinecap: "round" })] });
}
function yd({ className: t = "w-4 h-4", style: e }) {
  return (0, Ce.jsxs)("svg", { viewBox: "0 0 24 24", className: t, style: e, fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [(0, Ce.jsx)("path", { d: "M5 19c2-7 7-12 14-14" }), (0, Ce.jsx)("path", { d: "M5 19 19 5", strokeOpacity: "0.6" }), (0, Ce.jsx)("path", { d: "M4 20 20 4" }), (0, Ce.jsx)("path", { d: "M15 4h5v5" }), (0, Ce.jsx)("path", { d: "m4 20 3-1-2-2-1 3Z" })] });
}
function TridentIcon({ className: t = "w-4 h-4", style: e }) {
  return (0, Ce.jsxs)("svg", { viewBox: "0 0 24 24", className: t, style: e, fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [(0, Ce.jsx)("path", { d: "M4 20 19 5" }), (0, Ce.jsx)("path", { d: "M14 5h5v5" }), (0, Ce.jsx)("path", { d: "m11 6 1.5 5.5 5.5 1.5" }), (0, Ce.jsx)("path", { d: "m9 10 5 5" })] });
}
function n1({ id: t, className: e = "w-11 h-11" }) {
  return t === "sword" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "sword-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#38bdf8", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#0c4a6e", stopOpacity: "0.92" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#sword-bg)" }), (0, Ce.jsx)("path", { d: "M49 12 L52 15 L29 40 L24 35 Z", fill: "#e0f2fe", stroke: "#38bdf8", strokeWidth: "1.8", strokeLinejoin: "round" }), (0, Ce.jsx)("path", { d: "M47 16 L28 36", stroke: "#7dd3fc", strokeWidth: "1.6" }), (0, Ce.jsx)("path", { d: "M19 31 L33 45", stroke: "#fbbf24", strokeWidth: "4.2", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M23 41 L14 50", stroke: "#78350f", strokeWidth: "4.5", strokeLinecap: "round" }), (0, Ce.jsx)("circle", { cx: "13", cy: "51", r: "2.8", fill: "#fbbf24" })] }) : t === "hammer" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "hammer-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#f59e0b", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#451a03", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#hammer-bg)" }), (0, Ce.jsx)("path", { d: "M16 50 L38 28", stroke: "#92400e", strokeWidth: "5", strokeLinecap: "round" }), (0, Ce.jsxs)("g", { transform: "rotate(45 41 23)", children: [(0, Ce.jsx)("rect", { x: "27", y: "14", width: "28", height: "18", rx: "3.5", fill: "#475569", stroke: "#cbd5e1", strokeWidth: "1.6" }), (0, Ce.jsx)("rect", { x: "33", y: "12", width: "16", height: "22", rx: "2", fill: "#f59e0b", stroke: "#fef08a", strokeWidth: "1.4" })] }), (0, Ce.jsx)("circle", { cx: "15", cy: "51", r: "2.8", fill: "#fbbf24" })] }) : t === "bow" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "bow-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#10b981", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#022c22", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#bow-bg)" }), (0, Ce.jsx)("path", { d: "M17 15 C36 16, 48 28, 49 47", stroke: "#b45309", strokeWidth: "4.6", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M17 15 L49 47", stroke: "#e2e8f0", strokeWidth: "1.6", strokeOpacity: "0.85" }), (0, Ce.jsx)("circle", { cx: "17", cy: "15", r: "2.6", fill: "#fbbf24" }), (0, Ce.jsx)("circle", { cx: "49", cy: "47", r: "2.6", fill: "#fbbf24" }), (0, Ce.jsx)("path", { d: "M14 50 L49 15", stroke: "#fde68a", strokeWidth: "2.8", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M42 15 L50 14 L49 22 Z", fill: "#34d399", stroke: "#d1fae5", strokeWidth: "1.2", strokeLinejoin: "round" }), (0, Ce.jsx)("path", { d: "M13 51 L19 49 L15 45 Z", fill: "#10b981" })] }) : t === "trident" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "trident-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#22d3ee", stopOpacity: "0.5" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#082f49", stopOpacity: "0.95" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#trident-bg)" }), (0, Ce.jsx)("path", { d: "M13 51 L38 26", stroke: "#0284c7", strokeWidth: "4.2", strokeLinecap: "round" }), (0, Ce.jsx)("circle", { cx: "13", cy: "51", r: "2.8", fill: "#fbbf24" }), (0, Ce.jsx)("path", { d: "M29 17 L47 35", stroke: "#fbbf24", strokeWidth: "3.8", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M37 27 L52 12", stroke: "#67e8f9", strokeWidth: "3.4", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M47 11 L54 10 L53 17 Z", fill: "#e0f2fe", stroke: "#22d3ee", strokeWidth: "1.1", strokeLinejoin: "round" }), (0, Ce.jsx)("path", { d: "M32 20 C33 14 37 11 42 10", stroke: "#67e8f9", strokeWidth: "2.8", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M44 32 C50 31 53 27 54 22", stroke: "#67e8f9", strokeWidth: "2.8", strokeLinecap: "round" }), (0, Ce.jsx)("circle", { cx: "38", cy: "26", r: "3.1", fill: "#67e8f9", stroke: "#fbbf24", strokeWidth: "1.3" })] }) : (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "staff-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#c084fc", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#3b0764", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#staff-bg)" }), (0, Ce.jsx)("path", { d: "M14 52 L39 27", stroke: "#78350f", strokeWidth: "4.2", strokeLinecap: "round" }), (0, Ce.jsx)("circle", { cx: "44", cy: "21", r: "9.5", stroke: "#fbbf24", strokeWidth: "3", fill: "none" }), (0, Ce.jsx)("path", { d: "M44 14 L50 21 L44 28 L38 21 Z", fill: "#e9d5ff", stroke: "#a855f7", strokeWidth: "1.5" }), (0, Ce.jsx)("circle", { cx: "44", cy: "21", r: "2.2", fill: "#ffffff" })] });
}
function i1({ id: t, className: e = "w-11 h-11" }) {
  return t === "none" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "#0f172a" }), (0, Ce.jsx)("circle", { cx: "32", cy: "32", r: "16", stroke: "#64748b", strokeWidth: "2.4", strokeDasharray: "5 4" }), (0, Ce.jsx)("path", { d: "M22 42 L42 22", stroke: "#94a3b8", strokeWidth: "2.6", strokeLinecap: "round" })] }) : t === "tiger_shark" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "shark-bg", cx: "50%", cy: "40%", r: "66%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#14b8a6", stopOpacity: "0.52" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#0c2233", stopOpacity: "0.96" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#shark-bg)" }), (0, Ce.jsx)("path", { d: "M29 12 L38 25 L25 25 Z", fill: "#1e4b5b", stroke: "#5eead4", strokeWidth: "1.3", strokeLinejoin: "round" }), (0, Ce.jsx)("path", { d: "M9 36 C16 25 28 22 43 24 C50 25 55 29 56 33 C53 38 47 41 37 42 C25 43 16 41 9 36 Z", fill: "#3c7486", stroke: "#99f6e4", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M12 37 C20 42 36 43 52 36 C46 42 32 45 18 42 Z", fill: "#e0f2fe" }), (0, Ce.jsx)("path", { d: "M23 25 L20 35 M29 24 L26 36 M35 24 L33 35 M41 25 L39 34", stroke: "#0b222d", strokeWidth: "2.6", strokeLinecap: "round" }), (0, Ce.jsx)("path", { d: "M12 36 L5 26 L10 37 L6 45 L14 39 Z", fill: "#245464", stroke: "#5eead4", strokeWidth: "1.1", strokeLinejoin: "round" }), (0, Ce.jsx)("path", { d: "M34 40 L26 51 L39 42 Z", fill: "#245464", stroke: "#5eead4", strokeWidth: "1.2", strokeLinejoin: "round" }), (0, Ce.jsx)("circle", { cx: "46.5", cy: "30.5", r: "2.4", fill: "#fbbf24" }), (0, Ce.jsx)("circle", { cx: "47.2", cy: "30.5", r: "1.1", fill: "#0f172a" }), (0, Ce.jsx)("path", { d: "M42 38 L45 36 L47 38 L50 36 L52 38", stroke: "#ffffff", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" })] }) : t === "ember_fox" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "fox-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#fb923c", stopOpacity: "0.48" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#7c2d12", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#fox-bg)" }), (0, Ce.jsx)("ellipse", { cx: "32", cy: "35", rx: "18", ry: "7", stroke: "#fbbf24", strokeWidth: "1.8", strokeDasharray: "4 3" }), (0, Ce.jsx)("path", { d: "M18 28 L16 12 L27 22 Z", fill: "#c2410c", stroke: "#fdba74", strokeWidth: "1.4" }), (0, Ce.jsx)("path", { d: "M46 28 L48 12 L37 22 Z", fill: "#c2410c", stroke: "#fdba74", strokeWidth: "1.4" }), (0, Ce.jsx)("path", { d: "M18 32 C18 23 24 19 32 19 C40 19 46 23 46 32 C46 41 38 47 32 47 C26 47 18 41 18 32 Z", fill: "#ea580c", stroke: "#fed7aa", strokeWidth: "1.6" }), (0, Ce.jsx)("path", { d: "M32 25 L36 31 L32 37 L28 31 Z", fill: "#fef08a" }), (0, Ce.jsx)("circle", { cx: "25.5", cy: "31", r: "2", fill: "#fff7ed" }), (0, Ce.jsx)("circle", { cx: "38.5", cy: "31", r: "2", fill: "#fff7ed" })] }) : t === "frost_owl" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "owl-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#38bdf8", stopOpacity: "0.48" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#082f49", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#owl-bg)" }), (0, Ce.jsx)("path", { d: "M12 31 L20 26 L20 39 Z", fill: "#7dd3fc", stroke: "#e0f2fe", strokeWidth: "1.2" }), (0, Ce.jsx)("path", { d: "M52 31 L44 26 L44 39 Z", fill: "#7dd3fc", stroke: "#e0f2fe", strokeWidth: "1.2" }), (0, Ce.jsx)("circle", { cx: "32", cy: "33", r: "14", fill: "#0284c7", stroke: "#bae6fd", strokeWidth: "1.7" }), (0, Ce.jsx)("path", { d: "M20 23 L29 27 M44 23 L35 27", stroke: "#e0f2fe", strokeWidth: "2.8", strokeLinecap: "round" }), (0, Ce.jsx)("circle", { cx: "26.5", cy: "32", r: "2.8", fill: "#e0f2fe" }), (0, Ce.jsx)("circle", { cx: "37.5", cy: "32", r: "2.8", fill: "#e0f2fe" }), (0, Ce.jsx)("path", { d: "M29 36 L35 36 L32 42 Z", fill: "#fbbf24" })] }) : t === "shadow_bat" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "bat-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#f43f5e", stopOpacity: "0.45" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#1e1b2e", stopOpacity: "0.96" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#bat-bg)" }), (0, Ce.jsx)("circle", { cx: "32", cy: "32", r: "21", stroke: "#fb7185", strokeWidth: "1.4", strokeDasharray: "4 3", opacity: "0.7" }), (0, Ce.jsx)("path", { d: "M7 24 C13 20 20 23 24 31 C19 34 15 38 11 40 C11 33 9 28 7 24 Z", fill: "#3b0764", stroke: "#f43f5e", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M57 24 C51 20 44 23 40 31 C45 34 49 38 53 40 C53 33 55 28 57 24 Z", fill: "#3b0764", stroke: "#f43f5e", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M23 26 L21 12 L29 21 Z", fill: "#1e1b2e", stroke: "#fda4af", strokeWidth: "1.3" }), (0, Ce.jsx)("path", { d: "M41 26 L43 12 L35 21 Z", fill: "#1e1b2e", stroke: "#fda4af", strokeWidth: "1.3" }), (0, Ce.jsx)("circle", { cx: "32", cy: "33", r: "11.5", fill: "#1e1b2e", stroke: "#fb7185", strokeWidth: "1.6" }), (0, Ce.jsx)("circle", { cx: "27.5", cy: "31", r: "2.2", fill: "#f43f5e" }), (0, Ce.jsx)("circle", { cx: "36.5", cy: "31", r: "2.2", fill: "#f43f5e" }), (0, Ce.jsx)("path", { d: "M27 38 L29 44 L31 38 Z", fill: "#fff1f2" }), (0, Ce.jsx)("path", { d: "M33 38 L35 44 L37 38 Z", fill: "#fff1f2" })] }) : t === "baby_dragon" ? (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "bdrg-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#f59e0b", stopOpacity: "0.52" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#450a0a", stopOpacity: "0.96" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#bdrg-bg)" }), (0, Ce.jsx)("path", { d: "M6 25 C13 19 20 22 24 31 C19 35 14 38 9 39 C10 33 8 29 6 25 Z", fill: "#991b1b", stroke: "#fbbf24", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M58 25 C51 19 44 22 40 31 C45 35 50 38 55 39 C54 33 56 29 58 25 Z", fill: "#991b1b", stroke: "#fbbf24", strokeWidth: "1.5" }), (0, Ce.jsx)("path", { d: "M23 23 L17 10 L28 19 Z", fill: "#fbbf24", stroke: "#fef08a", strokeWidth: "1" }), (0, Ce.jsx)("path", { d: "M41 23 L47 10 L36 19 Z", fill: "#fbbf24", stroke: "#fef08a", strokeWidth: "1" }), (0, Ce.jsx)("path", { d: "M20 34 C20 24 25 20 32 20 C39 20 44 24 44 34 C44 43 38 49 32 49 C26 49 20 43 20 34 Z", fill: "#b91c1c", stroke: "#fdba74", strokeWidth: "1.6" }), (0, Ce.jsx)("path", { d: "M32 37 L37 43 L32 48 L27 43 Z", fill: "#fbbf24" }), (0, Ce.jsx)("circle", { cx: "27", cy: "31", r: "2.3", fill: "#fef08a" }), (0, Ce.jsx)("circle", { cx: "37", cy: "31", r: "2.3", fill: "#fef08a" }), (0, Ce.jsx)("circle", { cx: "27", cy: "31", r: "1", fill: "#7f1d1d" }), (0, Ce.jsx)("circle", { cx: "37", cy: "31", r: "1", fill: "#7f1d1d" })] }) : (0, Ce.jsxs)("svg", { viewBox: "0 0 64 64", className: e, fill: "none", "aria-hidden": "true", children: [(0, Ce.jsx)("defs", { children: (0, Ce.jsxs)("radialGradient", { id: "wisp-bg", cx: "50%", cy: "45%", r: "65%", children: [(0, Ce.jsx)("stop", { offset: "0%", stopColor: "#34d399", stopOpacity: "0.48" }), (0, Ce.jsx)("stop", { offset: "100%", stopColor: "#022c22", stopOpacity: "0.94" })] }) }), (0, Ce.jsx)("rect", { width: "64", height: "64", rx: "14", fill: "url(#wisp-bg)" }), (0, Ce.jsx)("circle", { cx: "32", cy: "32", r: "19", stroke: "#fbbf24", strokeWidth: "1.8", strokeDasharray: "5 3" }), (0, Ce.jsx)("path", { d: "M32 10 L35 16 L29 16 Z", fill: "#6ee7b7" }), (0, Ce.jsx)("path", { d: "M13 43 L19 41 L16 47 Z", fill: "#6ee7b7" }), (0, Ce.jsx)("path", { d: "M51 43 L48 47 L45 41 Z", fill: "#6ee7b7" }), (0, Ce.jsx)("circle", { cx: "32", cy: "32", r: "11.5", fill: "#059669", stroke: "#a7f3d0", strokeWidth: "1.8" }), (0, Ce.jsx)("path", { d: "M32 23 L37 32 L32 41 L27 32 Z", fill: "#d1fae5" })] });
}
var P = jsxRuntime;
function o1(t) {
  let e = Math.max(0, Math.floor(t)), a = Math.floor(e / 60), n = e % 60;
  return `${String(a).padStart(2, "0")}:${String(n).padStart(2, "0")}`;
}
function t3({ hud: t, quests: e, questMachine = null, touchMode: a, isFullscreen: n, uiLayout: i, isEditingUi: o, selectedWidget: s, localCoopPlayerId: l = null, isCoopHost = false, coopConnectionStatus = "disconnected", coopRoom = null, armory = null, progression = null, cameraSensitivity: camSens = 1, quickGuideDismissed = true, onDismissQuickGuide, playerName = "Petualang", onChangeCameraSensitivity: onCamSens, onWidgetDragStart: c, onOpenUiEditor: u, onOpenUpgradeModal: h, onOpenEquipmentModal: onOpenEq, onOpenShopModal: onOpenSh, onToggleTouchMode: p, onToggleFullscreen: f, onSelectVaelUltiMode: m, onChangeGraphicsQuality: M, onSelectCharacter, onSelectWeapon, onSelectPet, onEquipItem, onChangeRoomLevel, onToggleRematchReady, onReviveAlly: w, onInteract: onInteractObj, onBeginFromBriefing: x, onRestart: d, onRematch: onRematchDuel, onReturnToMenu: g, onNextLevel: S, onResetCamera: E, onAttack: C, onJump: A, onDash: b, onWeaponSkill: _, onSkill: N, onShield: k, onUlti: V, onToggleMute: te }) {
  let [q, H] = (0, Qm.useState)(false), [se, O] = (0, Qm.useState)(false), [missionsOpen, setMissionsOpen] = (0, Qm.useState)(true), [quickCfgOpen, setQuickCfgOpen] = (0, Qm.useState)(false), [summaryCopied, setSummaryCopied] = (0, Qm.useState)(false), [duelLoadoutOpen, setDuelLoadoutOpen] = (0, Qm.useState)(false), [duelLoadoutTab, setDuelLoadoutTab] = (0, Qm.useState)("hero");
  (0, Qm.useEffect)(() => {
    if (t.status !== "duel_result") setDuelLoadoutOpen(false);
  }, [t.status]);
  if ((0, Qm.useEffect)(() => {
    let ze = (Be) => {
      if (!(t.status === "menu" || o)) {
        if (t.status === "briefing") {
          (Be.key === "Enter" || Be.key === " ") && (Be.preventDefault(), x());
          return;
        }
        (Be.key === "h" || Be.key === "H") && H((ha) => !ha);
      }
    };
    return window.addEventListener("keydown", ze), () => window.removeEventListener("keydown", ze);
  }, [t.status, o, x]), t.status === "menu" && !o) return null;
  let isDuelMode = t.coopMode === "online" && t.coopMatchMode === "duel1v1";
  let isCoopOnline = t.coopMode === "online" && !isDuelMode;
  let missionBadge = !isDuelMode ? formatMissionHudBadge(t.missionObj) : null;
  let isCoreFailed = !isDuelMode && ((t.missionObj?.state === MISSION_STATES.FAILED && t.missionObj?.type === MISSION_TYPES.DEFEND_CORE) || t.missionFailReason === "core_destroyed");
  let Z = -t.nearestTarget.bearingDeg, z = Vi[t.equippedWeapon] || Vi.sword, Y = Sn[t.selectedCharacter] || Sn.ranger, $ = t.selectedPet === "none" ? { id: "none", name: "Tanpa Pet", role: "Dilepas", accentHex: "#94a3b8" } : (di[t.selectedPet] || di.ember_fox), ie = cn[t.selectedLevel] || cn[1], de = t.bestTimesByLevel[t.selectedLevel] ?? null, nextLevelId = getNextLevelId(t.selectedLevel), nextChObj = nextLevelId ? getChapterByLevel(nextLevelId) : null, nextLvNum = nextLevelId ? getChapterLevelNumber(nextLevelId) : null, isNextNewChapter = Boolean(nextLevelId && nextLvNum === 1), nextBtnLabel = !nextLevelId ? "" : isNextNewChapter ? `Lanjut Ch.${nextChObj.id} · Lv.1` : `Lanjut Lv.${nextLvNum}`, Se = Boolean(nextLevelId) && !isDuelMode && (t.coopMode !== "online" || isCoopHost), waitingHostNext = isCoopOnline && !isCoopHost && Boolean(nextLevelId), isFinalChapterClear = !nextLevelId && !isDuelMode, W = t.comboCount >= 3, pe = t.mana >= 25, fe = t.mana >= 40, Re = W && t.mana >= 60, K = Re ? 60 : 40, Pe = Math.max(1, t.maxMana), Ue = Math.max(0, Math.min(1, t.mana / Pe)), ultiCd = Math.ceil(t.ultiCooldownSec || 0), ee = t.ultiCharge >= 100 && ultiCd <= 0, Ge = e.filter((ze) => ze.done).length, nt = Math.max(1, t.maxHealth), rt = Math.max(0, Math.min(1, t.health / nt)), Wt = rt > 0.55 ? "bg-emerald-400" : rt > 0.3 ? "bg-amber-400" : "bg-rose-500", Qt = rt > 0.55 ? "text-emerald-400 fill-emerald-400/30" : rt > 0.3 ? "text-amber-400 fill-amber-400/30" : "text-rose-400 fill-rose-400/30", qt = i.statusBar, jt = i.topActions, fa = i.desktopHeader, at = i.desktopDock, camSensVal = typeof camSens == "number" && Number.isFinite(camSens) ? camSens : 1;
  let duelPlayersList = (coopRoom?.players && coopRoom.players.length > 0) ? coopRoom.players : (t.coopPlayers || []);
  let duelLocal = isDuelMode ? duelPlayersList.find((ze) => ze.id === l) || null : null;
  let duelOpponent = isDuelMode ? duelPlayersList.find((ze) => ze.id !== l && ze.connected) || duelPlayersList.find((ze) => ze.id !== l) || null : null;
  let duelResult = t.duelResult || null;
  let duelIWon = !!(duelResult && l && duelResult.winnerId === l);
  let duelScores = (duelResult && duelResult.scores) || coopRoom?.duelScores || t.duelScores || {};
  let duelLocalScore = duelLocal ? (duelScores[duelLocal.id] || 0) : (l ? (duelScores[l] || 0) : 0);
  let duelOppScore = duelOpponent ? (duelScores[duelOpponent.id] || 0) : 0;
  let duelOppHpPct = duelOpponent ? Math.max(0, Math.min(100, (duelOpponent.hp / Math.max(1, duelOpponent.maxHp)) * 100)) : 0;
  let duelOppConnected = Boolean(duelOpponent && duelOpponent.connected && duelResult?.reason !== "disconnect");
  let duelLocalReady = Boolean(duelLocal?.ready);
  let duelOppReady = Boolean(duelOpponent?.ready);
  let duelActiveMapId = Math.max(1, Math.min(MAX_LEVEL_ID, Number(coopRoom?.levelId || t.selectedLevel || 1)));
  let duelOwnedChars = Array.isArray(armory?.ownedCharacters) && armory.ownedCharacters.length > 0 ? armory.ownedCharacters : [t.selectedCharacter];
  let duelOwnedWeapons = Array.isArray(armory?.ownedWeapons) && armory.ownedWeapons.length > 0 ? armory.ownedWeapons : [t.equippedWeapon];
  let duelOwnedPets = Array.isArray(armory?.ownedPets) && armory.ownedPets.length > 0 ? armory.ownedPets : (t.selectedPet !== "none" ? [t.selectedPet] : [STARTER_PET_ID]);
  let duelOwnedItems = Array.isArray(armory?.ownedItems) ? armory.ownedItems : [];
  let duelEquippedMap = armory?.equipped || {};
  let duelOppHero = Sn[duelOpponent?.characterId] || Sn.ranger;
  let duelOppWeapon = Vi[duelOpponent?.weaponId] || Vi.sword;
  let heroRole = getHeroCoopRole(t.selectedCharacter);
  let handleCopyMatchSummary = async (summaryMode) => {
    let text = buildMatchSummaryShareText({
      mode: summaryMode,
      playerName: playerName || "Petualang",
      heroName: Y.name,
      roleLabel: heroRole.shortLabel,
      levelId: t.selectedLevel,
      levelName: ie?.name || "",
      elapsedSeconds: t.elapsedSeconds,
      defeatedCount: t.defeatedCount,
      bossDefeatedCount: t.bossDefeatedCount,
      earnedShards: t.earnedShardsThisRun || 0,
      isNewRecord: Boolean(t.isNewRecordThisRun),
      duelWon: duelIWon,
      duelWinnerName: duelResult?.winnerName || "",
      duelLoserName: duelResult?.loserName || "",
      duelRound: duelResult?.round || t.duelRound || 1,
      duelLocalScore,
      duelOppScore
    });
    let ok = await copyTextSafe(text);
    if (ok) {
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2000);
    }
  };
  let activeTopNotice = t.status === "playing" && !o ? (t.tacticalCue ? { kind: "tactic", tag: t.tacticalCue.tag || "TAKTIK", text: t.tacticalCue.text, accentHex: t.tacticalCue.accentHex || "#fbbf24" } : t.eventBanner ? { kind: "event", tag: null, text: t.eventBanner, accentHex: "#fbbf24" } : t.storyBeat ? { kind: "story", tag: t.storyBeat.tag, text: t.storyBeat.text, accentHex: t.storyBeat.accentHex || "#38bdf8" } : t.quickTip ? { kind: "tip", tag: null, text: t.quickTip, accentHex: "#34d399" } : null) : null;
  return (0, P.jsxs)("div", { className: "fixed inset-0 z-10 pointer-events-none", children: [t.status === "playing" && t.floatingPopups.length > 0 && (0, P.jsx)("div", { className: "fixed inset-0 pointer-events-none overflow-hidden z-10", children: t.floatingPopups.map((ze) => {
    let Be = Math.max(0, Math.min(1, 1 - Math.pow(ze.progress, 2.1))), ha = ze.isCrit ? 1.15 - ze.progress * 0.15 : ze.isHeal ? 1.02 : 0.94;
    return (0, P.jsx)("div", { className: "absolute -translate-x-1/2 -translate-y-1/2 font-display font-extrabold whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]", style: { left: `${ze.xPercent}%`, top: `${ze.yPercent}%`, color: ze.colorHex, opacity: Be, fontSize: ze.isCrit ? "17px" : "13px", transform: `translate(-50%, -50%) scale(${ha})` }, children: ze.text }, ze.id);
  }) }), t.status === "briefing" && (0, P.jsx)("div", { className: "fixed inset-0 z-30 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto", children: (0, P.jsx)("div", { className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner", style: { paddingTop: "max(10px, env(safe-area-inset-top))", paddingBottom: "max(10px, env(safe-area-inset-bottom))", paddingLeft: "max(10px, env(safe-area-inset-left))", paddingRight: "max(10px, env(safe-area-inset-right))" }, children: (0, P.jsxs)("div", { className: "w-full max-w-lg rounded-2xl ruins-panel p-4 sm:p-6 menu-scroll-panel", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, P.jsxs)("div", { className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300", children: [(0, P.jsx)(ud, { className: "w-4 h-4 text-amber-400" }), (0, P.jsxs)("span", { children: [ie.chapterLabel, ie.missionPlan?.shortTag ? ` · ${ie.missionPlan.shortTag}` : " · Cerita Berlanjut"] })] }), (0, P.jsx)("button", { type: "button", onClick: f, "aria-label": n ? "Keluar layar penuh" : "Mode layar penuh", className: "min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer", children: n ? (0, P.jsx)(Xl, { className: "w-4 h-4 text-amber-300" }) : (0, P.jsx)(ql, { className: "w-4 h-4 text-cyan-300" }) })] }), (0, P.jsx)("h2", { className: "mt-1.5 font-ruins ruins-title-gold text-xl sm:text-2xl font-bold", children: ie.name }), (0, P.jsx)("p", { className: "mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed", children: ie.storyIntro }), (0, P.jsxs)("div", { className: "mt-3 pt-2.5 border-t border-slate-800/80", children: [(0, P.jsx)("div", { className: "text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1.5", children: "Misi Level Ini" }), (0, P.jsx)("ul", { className: "space-y-1 text-xs text-slate-200", children: ie.quests.map((ze) => (0, P.jsxs)("li", { className: "flex items-center gap-2", children: [(0, P.jsx)(Xi, { className: "w-3.5 h-3.5 shrink-0", style: { color: ie.accentHex } }), (0, P.jsx)("span", { children: ze })] }, ze)) })] }), t.selectedCharacter === "dragon_tamer" && (0, P.jsxs)("div", { className: "mt-3 pt-2.5 border-t border-slate-800/80 space-y-1.5", children: [(0, P.jsx)("div", { className: "text-[11px] font-bold uppercase tracking-wider text-orange-300", children: "Mode Ulti Vael" }), (0, P.jsxs)("div", { className: "grid grid-cols-2 gap-2", children: [(0, P.jsxs)("button", { type: "button", onClick: () => m("dragon"), className: `rounded-lg px-2.5 py-2 border text-left transition-colors cursor-pointer ${t.vaelUltiMode === "dragon" ? "bg-orange-500/20 border-orange-400 text-orange-200" : "bg-slate-900/80 border-slate-700 text-slate-300 hover:border-slate-500"}`, children: [(0, P.jsx)("div", { className: "text-xs font-bold", children: "Naga (Sembur Api)" }), (0, P.jsx)("div", { className: "text-[10px] text-slate-400", children: "Terbang menunggangi naga" })] }), (0, P.jsxs)("button", { type: "button", onClick: () => m("tornado"), className: `rounded-lg px-2.5 py-2 border text-left transition-colors cursor-pointer ${t.vaelUltiMode === "tornado" ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-slate-900/80 border-slate-700 text-slate-300 hover:border-slate-500"}`, children: [(0, P.jsx)("div", { className: "text-xs font-bold", children: "Tornado Api" }), (0, P.jsx)("div", { className: "text-[10px] text-slate-400", children: "Pusaran api tanpa naga" })] })] })] }), (0, P.jsxs)("div", { className: "mt-4 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2", children: [(0, P.jsxs)("div", { className: "flex items-center gap-2", children: [(0, P.jsx)("button", { type: "button", onClick: g, className: "flex-1 sm:flex-initial min-h-[42px] px-3.5 py-2 text-xs font-semibold rounded-xl ruins-btn-ghost cursor-pointer", children: "Menu" }), onOpenEq && (0, P.jsxs)("button", { type: "button", onClick: onOpenEq, className: "flex-1 sm:flex-initial min-h-[42px] px-3.5 py-2 text-xs font-semibold rounded-xl ruins-btn-ghost text-amber-200 flex items-center justify-center gap-1.5 cursor-pointer", children: [(0, P.jsx)(Ts, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: "Equipment" })] })] }), (0, P.jsxs)("button", { type: "button", onClick: x, className: "min-h-[44px] flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl ruins-btn-gold cursor-pointer", children: [(0, P.jsx)(Yl, { className: "w-4 h-4 fill-slate-950" }), (0, P.jsx)("span", { children: "Mulai Pertarungan" })] })] })] }) }) }), (t.status !== "briefing" || o) && a && (0, P.jsxs)(P.Fragment, { children: [(qt.visible || o) && (0, P.jsxs)("div", { className: `fixed z-20 pointer-events-auto flex flex-col gap-1 max-w-[54vw] ${o ? `p-1 rounded-xl border-2 border-dashed ${s === "statusBar" ? "border-amber-400 bg-amber-500/10" : "border-cyan-400/70 bg-cyan-500/5"} cursor-grab active:cursor-grabbing` : ""}`, style: { top: "max(6px, env(safe-area-inset-top))", left: "max(8px, env(safe-area-inset-left))", transformOrigin: "top left", transform: `translate3d(${qt.offsetX}px, ${qt.offsetY}px, 0) scale(${qt.scale})`, opacity: qt.visible ? qt.opacity : o ? 0.35 : 0 }, onPointerDown: (ze) => {
    o ? c("statusBar", ze) : ze.stopPropagation();
  }, children: [o && (0, P.jsxs)("span", { className: "px-1.5 py-0.5 rounded bg-slate-950/90 text-[10px] font-bold text-cyan-300 w-fit pointer-events-none", children: ["Geser: Status", qt.visible ? "" : " (Tersembunyi)"] }), (0, P.jsxs)("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-lg ruins-hud", children: [(0, P.jsxs)("div", { className: "flex flex-col gap-0.5 shrink-0", children: [(0, P.jsxs)("div", { className: "flex items-center gap-1", "aria-label": `Health ${t.health} dari ${t.maxHealth}`, children: [(0, P.jsx)(xh, { className: `w-3.5 h-3.5 shrink-0 ${Qt}` }), (0, P.jsx)("div", { className: "w-16 sm:w-20 h-2.5 rounded-full bg-slate-900/95 border border-slate-600/60 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full rounded-full transition-all duration-200 ${Wt}`, style: { width: `${rt * 100}%` } }) }), (0, P.jsxs)("span", { className: "text-[10px] font-bold text-slate-100 tabular-nums", children: [t.health, "/", t.maxHealth] })] }), (0, P.jsxs)("div", { className: "flex items-center gap-1", "aria-label": `Mana ${t.mana} dari ${t.maxMana}`, children: [(0, P.jsx)(Mo, { className: "w-3.5 h-3.5 shrink-0 text-sky-400 fill-sky-400/30" }), (0, P.jsx)("div", { className: "w-16 sm:w-20 h-2 rounded-full bg-slate-900/95 border border-slate-600/60 overflow-hidden", children: (0, P.jsx)("div", { className: "h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-150", style: { width: `${Ue * 100}%` } }) }), (0, P.jsx)("span", { className: "text-[10px] font-bold text-sky-300 tabular-nums", children: t.mana })] })] }), (0, P.jsxs)("span", { className: "font-display text-[11px] font-bold text-amber-200", children: ["L", t.selectedLevel] }), (0, P.jsxs)("span", { className: "text-[10px] font-bold text-amber-300 tabular-nums", children: ["Lv.", t.charLevel] }), (0, P.jsx)("span", { className: "text-[11px] text-slate-300 tabular-nums", children: o1(t.elapsedSeconds) }), t.comboCount > 0 && (0, P.jsxs)("span", { className: `font-display text-[11px] font-bold tabular-nums ${W ? "text-emerald-300" : "text-amber-300"}`, children: ["x", t.comboCount] }), t.aegisShieldActive && (0, P.jsxs)("span", { className: "inline-flex items-center gap-1 font-display text-[10px] font-bold text-amber-300 tabular-nums", children: [(0, P.jsx)("span", { className: "w-10 h-1.5 rounded-full bg-slate-900 border border-amber-400/50 overflow-hidden inline-block", children: (0, P.jsx)("span", { className: `block h-full origin-left ${(t.shieldRatio || 0) <= 0.3 ? "bg-rose-400" : (t.shieldRatio || 0) <= 0.6 ? "bg-orange-400" : "bg-amber-400"}`, style: { width: `${Math.round((t.shieldRatio || 0) * 100)}%` } }) }), `${t.shieldHp || 0}·${Math.ceil(t.aegisSecondsLeft)}d`] }), t.rooted && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-emerald-300", children: "Akar!" }), t.poisoned && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-lime-300", children: "Racun" }), t.burned && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-orange-300", children: "Bakar" }), t.cursed && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-purple-300", children: "Kutuk" }), t.dragonFlightActive && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-rose-300", children: "Naga" }), t.witchFlightActive && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-rose-300", children: "Sayap" }), t.undeadCount > 0 && (0, P.jsxs)("span", { className: "font-display text-[11px] font-bold text-emerald-300 tabular-nums", children: ["Mayat x", t.undeadCount] }), t.chilled && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-cyan-300", children: "Beku" }), t.onIce && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-sky-200", children: "Es Licin" }), t.nearCampfire && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-orange-300", children: "Hangat" }), t.inBlizzard && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-indigo-300", children: "Badai" }), t.inSkyAltar && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-purple-300", children: "Altar Aether" }), (t.sealTarget || 0) > 0 && (0, P.jsxs)("span", { className: `font-display text-[11px] font-bold tabular-nums ${t.selectedLevel === 20 && (t.sealsLit || 0) < t.sealTarget ? "text-orange-300" : (t.selectedLevel === 30 || t.selectedLevel === 50) && (t.sealsLit || 0) < t.sealTarget ? "text-amber-300" : t.selectedLevel === 40 && (t.sealsLit || 0) < t.sealTarget ? "text-rose-300" : "text-cyan-300"}`, children: [t.selectedLevel === 20 ? "Katup " : t.selectedLevel === 30 ? "Mercusuar " : t.selectedLevel === 40 ? "Kristal " : t.selectedLevel === 50 ? "Menara " : "Segel ", t.sealsLit || 0, "/", t.sealTarget] }), missionBadge && (0, P.jsx)("span", { className: `font-display text-[11px] font-bold tabular-nums whitespace-nowrap ${missionBadge.urgent ? "animate-pulse" : ""}`, style: { color: missionBadge.accentHex }, children: missionBadge.label }), t.dragonEggSpawned && !t.dragonEggCollected && (0, P.jsx)("span", { className: "font-display text-[11px] font-bold text-amber-300", children: "Telur Naga!" })] }), ((t.status === "playing" && !isDuelMode) || o) && (0, P.jsxs)("div", { className: "flex items-center gap-1.5 px-2 py-0.5 rounded-lg ruins-hud-subtle w-fit max-w-full", children: [(0, P.jsx)(Fl, { className: "w-3 h-3 shrink-0 transition-transform duration-75", style: { color: t.nearestTarget.colorHex, transform: `rotate(${Z}deg)` } }), (0, P.jsx)("span", { className: "text-[11px] font-medium text-slate-100 truncate", children: t.portalAwakened ? "Gerbang Suci!" : t.nearestTarget.label }), (0, P.jsxs)("span", { className: "text-[10px] text-amber-300 tabular-nums shrink-0", children: [t.nearestTarget.distanceMeters, "m"] })] }), isCoopOnline && t.status === "playing" && t.coopPlayers.some((ze) => ze.downed && ze.id !== l && ze.connected) && (0, P.jsx)("div", { className: "flex flex-col gap-0.5 w-fit max-w-full", children: t.coopPlayers.filter((ze) => ze.downed && ze.id !== l && ze.connected).map((ze) => {
    let revPct = Math.round(Math.max(0, Math.min(1, ze.reviveProgress || 0)) * 100);
    let healing = (ze.revivingCount || 0) > 0 || revPct > 0;
    return (0, P.jsxs)("div", { className: `flex items-center gap-1.5 px-2 py-0.5 rounded-lg ruins-hud text-[10px] font-bold tabular-nums ${healing ? "border border-emerald-400/60 text-emerald-300" : "border border-rose-500/60 text-rose-300"}`, children: [(0, P.jsx)("span", { className: "truncate max-w-[96px]", children: ze.name }), (0, P.jsx)("span", { children: healing ? `Heal ${revPct}%` : ze.bleedoutSec > 0 ? `Tumbang ${Math.ceil(ze.bleedoutSec)}d` : "Kritis · Heal" })] }, ze.id);
  }) })] }), (jt.visible || o) && (0, P.jsxs)("div", { className: `fixed z-20 pointer-events-auto flex flex-col items-end gap-1.5 ${o ? `p-1 rounded-xl border-2 border-dashed ${s === "topActions" ? "border-amber-400 bg-amber-500/10" : "border-cyan-400/70 bg-cyan-500/5"} cursor-grab active:cursor-grabbing` : ""}`, style: { top: "max(6px, env(safe-area-inset-top))", right: "max(8px, env(safe-area-inset-right))", transformOrigin: "top right", transform: `translate3d(${jt.offsetX}px, ${jt.offsetY}px, 0) scale(${jt.scale})`, opacity: jt.visible ? jt.opacity : o ? 0.35 : 0 }, onPointerDown: (ze) => {
    o ? c("topActions", ze) : ze.stopPropagation();
  }, children: [o && (0, P.jsxs)("span", { className: "px-1.5 py-0.5 rounded bg-slate-950/90 text-[10px] font-bold text-cyan-300 pointer-events-none", children: ["Geser: Tombol Atas", jt.visible ? "" : " (Tersembunyi)"] }), (0, P.jsxs)("div", { className: `flex items-center gap-1 ${o ? "pointer-events-none" : ""}`, children: [(0, P.jsxs)("button", { type: "button", onClick: () => O((ze) => !ze), "aria-expanded": se, "aria-label": "Lihat daftar misi & opsi", className: `h-[34px] px-2 rounded-lg text-[11px] font-semibold flex items-center gap-1 tabular-nums cursor-pointer ${se ? "ruins-btn-gold" : "ruins-hud-subtle text-slate-200"}`, children: [(0, P.jsx)(Fm, { className: "w-3.5 h-3.5" }), (0, P.jsxs)("span", { children: [Ge, "/", e.length] })] }), (0, P.jsx)("button", { type: "button", onClick: E, "aria-label": "Reset kamera", className: "w-[34px] h-[34px] flex items-center justify-center rounded-lg ruins-hud-subtle text-slate-200 cursor-pointer", children: (0, P.jsx)(su, { className: "w-3.5 h-3.5" }) }), (0, P.jsx)("button", { type: "button", onClick: f, "aria-label": n ? "Keluar layar penuh" : "Mode layar penuh", className: "w-[34px] h-[34px] flex items-center justify-center rounded-lg ruins-hud-subtle text-slate-200 cursor-pointer", children: n ? (0, P.jsx)(Xl, { className: "w-3.5 h-3.5 text-amber-300" }) : (0, P.jsx)(ql, { className: "w-3.5 h-3.5 text-cyan-300" }) }), (0, P.jsx)("button", { type: "button", onClick: te, "aria-label": t.muted ? "Aktifkan suara" : "Bisukan suara", className: "w-[34px] h-[34px] flex items-center justify-center rounded-lg ruins-hud-subtle text-slate-200 cursor-pointer", children: t.muted ? (0, P.jsx)(lu, { className: "w-3.5 h-3.5 text-slate-400" }) : (0, P.jsx)(ru, { className: "w-3.5 h-3.5 text-amber-300" }) }), (0, P.jsx)("button", { type: "button", onClick: g, "aria-label": "Kembali ke menu", className: "w-[34px] h-[34px] flex items-center justify-center rounded-lg ruins-hud-subtle text-slate-200 cursor-pointer", children: (0, P.jsx)(Wl, { className: "w-3.5 h-3.5" }) })] }), se && (0, P.jsxs)("div", { className: "w-[240px] hud-top-dropdown overflow-y-auto scroll-touch rounded-xl ruins-hud p-2.5 space-y-2 shadow-xl", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-1.5 text-[11px]", children: [(0, P.jsxs)("span", { className: "font-display font-bold text-amber-200 truncate", children: [ie.chapterLabel, ": ", ie.name] }), questMachine?.phaseLabel && (0, P.jsx)("span", { className: "text-[9px] font-bold uppercase tracking-wider shrink-0", style: { color: questMachine.accentHex || "#38bdf8" }, children: questMachine.phaseLabel })] }), (0, P.jsx)("ul", { className: "space-y-1", children: e.map((ze) => (0, P.jsxs)("li", { className: `flex items-center justify-between gap-2 text-[11px] tabular-nums ${ze.done ? "text-emerald-300" : ze.status === "active" ? "text-amber-200 font-semibold" : "text-slate-200"}`, children: [(0, P.jsxs)("span", { className: "flex items-center gap-1 truncate", children: [ze.done ? (0, P.jsx)(gr, { className: "w-3 h-3 text-emerald-400 shrink-0" }) : (0, P.jsx)(ph, { className: `w-3 h-3 shrink-0 ${ze.status === "active" ? "text-amber-400" : "text-slate-500"}` }), (0, P.jsx)("span", { className: ze.done ? "line-through opacity-80" : "", children: ze.label })] }), (0, P.jsxs)("span", { className: "text-slate-400 shrink-0", children: [ze.current, "/", ze.target] })] }, ze.id)) }), (0, P.jsxs)("div", { className: "pt-1.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-1.5", children: [(0, P.jsx)("button", { type: "button", onClick: p, className: "px-2 py-1 rounded-md ruins-btn-ghost text-[11px] font-medium cursor-pointer", children: "Mode PC" }), (0, P.jsx)("button", { type: "button", onClick: () => {
    O(false), u();
  }, className: "px-2 py-1 rounded-md ruins-btn-ghost text-cyan-300 text-[11px] font-semibold cursor-pointer", children: "Edit UI" }), (0, P.jsx)("button", { type: "button", onClick: () => {
    O(false), d();
  }, className: "px-2.5 py-1 rounded-md ruins-btn-ghost text-amber-300 text-[11px] font-semibold cursor-pointer", children: "Ulangi" })] }), M && (0, P.jsxs)("div", { className: "pt-1.5 border-t border-slate-800/80 flex items-center justify-between gap-1 text-[10px]", children: [(0, P.jsx)("span", { className: "text-slate-400", children: "Grafis:" }), (0, P.jsx)("div", { className: "flex items-center gap-1", children: ["low", "medium", "high"].map((ze) => (0, P.jsx)("button", { type: "button", onClick: () => M(ze), className: `px-1.5 py-0.5 rounded font-bold cursor-pointer ${t.graphicsQuality === ze ? "bg-amber-400 text-slate-950" : "bg-slate-800/90 text-slate-300"}`, children: ze === "low" ? "H" : ze === "medium" ? "N" : "T" }, ze)) })] }), onCamSens && (0, P.jsxs)("div", { className: "pt-1.5 border-t border-slate-800/80 space-y-1 text-[10px]", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between", children: [(0, P.jsx)("span", { className: "text-slate-400", children: "Sensitivitas Kamera" }), (0, P.jsxs)("span", { className: "font-bold text-amber-300 tabular-nums", children: [camSensVal.toFixed(2), "x"] })] }), (0, P.jsx)("input", { type: "range", min: 0.5, max: 1.8, step: 0.05, value: camSensVal, "aria-label": "Sensitivitas kamera", onChange: (ze) => onCamSens(Number(ze.target.value)), className: "w-full ruins-slider" })] })] }), t.status === "playing" && !se && !o && (0, P.jsx)(yS, { minimap: t.minimap, compact: true })] })] }), (t.status !== "briefing" || o) && !a && (fa.visible || o) && (0, P.jsxs)("header", { className: `fixed top-5 left-6 pointer-events-auto max-w-xs ${o ? `p-2 rounded-xl border-2 border-dashed ${s === "desktopHeader" ? "border-amber-400 bg-amber-500/10" : "border-cyan-400/70 bg-cyan-500/5"} cursor-grab active:cursor-grabbing` : ""}`, style: { transformOrigin: "top left", transform: `translate3d(${fa.offsetX}px, ${fa.offsetY}px, 0) scale(${fa.scale})`, opacity: fa.visible ? fa.opacity : o ? 0.35 : 0 }, onPointerDown: (ze) => {
    o && c("desktopHeader", ze);
  }, children: [o && (0, P.jsxs)("span", { className: "mb-1 inline-block px-1.5 py-0.5 rounded bg-slate-950/90 text-[10px] font-bold text-cyan-300 pointer-events-none", children: ["Geser: Panel Status & Misi", fa.visible ? "" : " (Tersembunyi)"] }), (0, P.jsxs)("div", { className: "rounded-xl ruins-hud px-3 py-2 space-y-1.5", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, P.jsxs)("h1", { className: "font-ruins text-sm font-bold tracking-tight text-amber-200 truncate", children: [ie.chapterLabel, " \xB7 ", ie.name] }), (0, P.jsx)("span", { className: "text-[11px] font-semibold text-slate-300 tabular-nums shrink-0", children: o1(t.elapsedSeconds) })] }), (0, P.jsxs)("div", { className: "space-y-1", children: [(0, P.jsxs)("div", { className: "flex items-center gap-2", "aria-label": `Health ${t.health} dari ${t.maxHealth}`, children: [(0, P.jsx)(xh, { className: `w-3.5 h-3.5 shrink-0 ${Qt}` }), (0, P.jsx)("div", { className: "flex-1 h-2.5 rounded-full bg-slate-900/95 border border-slate-700/70 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full rounded-full transition-all duration-200 ${Wt}`, style: { width: `${rt * 100}%` } }) }), (0, P.jsxs)("span", { className: "font-display text-[11px] font-bold text-slate-100 tabular-nums whitespace-nowrap", children: [t.health, "/", t.maxHealth] })] }), (0, P.jsxs)("div", { className: "flex items-center gap-2", "aria-label": `Mana ${t.mana} dari ${t.maxMana}`, children: [(0, P.jsx)(Mo, { className: "w-3.5 h-3.5 shrink-0 text-sky-400 fill-sky-400/30" }), (0, P.jsx)("div", { className: "flex-1 h-2 rounded-full bg-slate-900/95 border border-slate-700/70 overflow-hidden", children: (0, P.jsx)("div", { className: "h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-150", style: { width: `${Ue * 100}%` } }) }), (0, P.jsxs)("span", { className: "font-display text-[11px] font-bold text-sky-300 tabular-nums whitespace-nowrap", children: [t.mana, "/", t.maxMana] })] }), t.aegisShieldActive && (0, P.jsxs)("div", { className: "flex items-center gap-2", "aria-label": `Perisai ${t.shieldHp || 0} dari ${t.shieldMaxHp || 0}`, children: [(0, P.jsx)(Ts, { className: `w-3.5 h-3.5 shrink-0 ${(t.shieldRatio || 0) <= 0.3 ? "text-rose-400" : "text-amber-400"}` }), (0, P.jsx)("div", { className: "flex-1 h-1.5 rounded-full bg-slate-900/95 border border-amber-500/45 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full rounded-full transition-all duration-100 ${(t.shieldRatio || 0) <= 0.3 ? "bg-rose-400" : (t.shieldRatio || 0) <= 0.6 ? "bg-orange-400" : "bg-amber-400"}`, style: { width: `${Math.round((t.shieldRatio || 0) * 100)}%` } }) }), (0, P.jsxs)("span", { className: "font-display text-[10px] font-bold text-amber-300 tabular-nums whitespace-nowrap", children: [t.shieldHp || 0, "/", t.shieldMaxHp || 0, " · ", Math.ceil(t.aegisSecondsLeft), "d"] })] })] }), (0, P.jsxs)("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-300 tabular-nums", children: [(0, P.jsxs)("span", { className: "font-semibold", style: { color: Y.accentHex }, children: [Y.name, " Lv.", t.charLevel] }), (0, P.jsx)("span", { className: "text-slate-600", "aria-hidden": "true", children: "\xB7" }), (0, P.jsx)("span", { className: "font-medium", style: { color: z.colorHex }, children: z.name }), (0, P.jsx)("span", { className: "text-slate-600", "aria-hidden": "true", children: "\xB7" }), (0, P.jsxs)("span", { className: "font-medium", style: { color: $.accentHex }, children: [$.name, " Lv.", t.petLevel] }), de !== null && (0, P.jsxs)(P.Fragment, { children: [(0, P.jsx)("span", { className: "text-slate-600", "aria-hidden": "true", children: "\xB7" }), (0, P.jsxs)("span", { className: "text-amber-300", children: ["Rekor ", o1(de)] })] }), t.aegisShieldActive && (0, P.jsxs)("span", { className: "text-amber-300 font-semibold tabular-nums", children: ["Perisai ", Math.ceil(t.aegisSecondsLeft), "d"] }), t.rooted && (0, P.jsx)("span", { className: "text-emerald-300 font-semibold", children: "Akar!" }), t.poisoned && (0, P.jsx)("span", { className: "text-lime-300 font-semibold", children: "Racun" }), t.burned && (0, P.jsx)("span", { className: "text-orange-300 font-semibold", children: "Terbakar" }), t.cursed && (0, P.jsx)("span", { className: "text-purple-300 font-semibold", children: "Terkutuk" }), t.speedBoostActive && (0, P.jsx)("span", { className: "text-emerald-300 font-semibold", children: "Lari Cepat" }), t.dragonFlightActive && (0, P.jsx)("span", { className: "text-rose-300 font-semibold", children: "Terbang Naga" }), t.witchFlightActive && (0, P.jsx)("span", { className: "text-rose-300 font-semibold", children: "Terbang Penyihir" }), t.undeadCount > 0 && (0, P.jsxs)("span", { className: "text-emerald-300 font-semibold tabular-nums", children: ["Mayat x", t.undeadCount] }), t.chilled && (0, P.jsx)("span", { className: "text-cyan-300 font-semibold", children: "Beku" }), t.onIce && (0, P.jsx)("span", { className: "text-sky-200 font-semibold", children: "Es Licin" }), t.nearCampfire && (0, P.jsx)("span", { className: "text-orange-300 font-semibold", children: "Hangat" }), t.inBlizzard && (0, P.jsx)("span", { className: "text-indigo-300 font-semibold", children: "Badai Salju" }), t.inSkyAltar && (0, P.jsx)("span", { className: "text-purple-300 font-semibold", children: "Altar Aether" }), (t.sealTarget || 0) > 0 && (0, P.jsxs)("span", { className: `font-semibold tabular-nums ${t.selectedLevel === 20 && (t.sealsLit || 0) < t.sealTarget ? "text-orange-300" : (t.selectedLevel === 30 || t.selectedLevel === 50) && (t.sealsLit || 0) < t.sealTarget ? "text-amber-300" : t.selectedLevel === 40 && (t.sealsLit || 0) < t.sealTarget ? "text-rose-300" : "text-cyan-300"}`, children: [t.selectedLevel === 20 ? "Katup " : t.selectedLevel === 30 ? "Mercusuar " : t.selectedLevel === 40 ? "Kristal " : t.selectedLevel === 50 ? "Menara " : "Segel ", t.sealsLit || 0, "/", t.sealTarget] }), missionBadge && (0, P.jsx)("span", { className: `font-semibold tabular-nums whitespace-nowrap ${missionBadge.urgent ? "animate-pulse" : ""}`, style: { color: missionBadge.accentHex }, children: missionBadge.label }), t.dragonEggSpawned && !t.dragonEggCollected && (0, P.jsx)("span", { className: "text-amber-300 font-semibold", children: "Telur Naga!" })] })] }), (0, P.jsxs)("div", { className: "mt-1.5", children: [(0, P.jsxs)("button", { type: "button", onClick: () => setMissionsOpen((ze) => !ze), "aria-expanded": missionsOpen, className: "w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg ruins-hud-subtle text-[11px] font-semibold text-slate-200 hover:text-amber-200 transition-colors cursor-pointer", children: [(0, P.jsxs)("span", { className: "flex items-center gap-1.5 truncate", children: [(0, P.jsx)(Fm, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }), (0, P.jsxs)("span", { className: "tabular-nums shrink-0", children: ["Misi (", Ge, "/", e.length, ")"] }), questMachine?.phaseLabel && (0, P.jsx)("span", { className: "text-[10px] font-bold truncate", style: { color: questMachine.accentHex || "#38bdf8" }, children: `· ${questMachine.phaseLabel}` })] }), missionsOpen ? (0, P.jsx)(Nm, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" }) : (0, P.jsx)(Dm, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })] }), missionsOpen && (0, P.jsx)("ul", { className: "mt-1 space-y-1 ruins-hud rounded-lg px-2.5 py-2", children: e.map((ze) => (0, P.jsxs)("li", { className: `flex items-center justify-between gap-3 text-xs tabular-nums ${ze.done ? "text-emerald-300" : ze.status === "active" ? "text-amber-200 font-semibold" : "text-slate-200"}`, children: [(0, P.jsxs)("span", { className: "flex items-center gap-1.5 truncate", children: [ze.done ? (0, P.jsx)(gr, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }) : (0, P.jsx)(ph, { className: `w-3.5 h-3.5 shrink-0 ${ze.status === "active" ? "text-amber-400" : "text-slate-500"}` }), (0, P.jsx)("span", { className: ze.done ? "line-through opacity-80" : "", children: ze.label })] }), (0, P.jsxs)("span", { className: "text-slate-400 shrink-0", children: [ze.current, "/", ze.target] })] }, ze.id)) })] }), t.comboCount > 0 && (0, P.jsxs)("div", { className: "mt-1.5 ruins-hud border-amber-500/45 rounded-lg px-3 py-1.5", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-2 text-xs", children: [(0, P.jsxs)("span", { className: "font-display font-bold text-amber-300 tabular-nums", children: ["Combo x", t.comboCount] }), (0, P.jsx)("span", { className: Re ? "text-emerald-300 font-semibold" : W ? "text-sky-300 font-medium" : "text-slate-400", children: Re ? "Combo Skill (E \xB7 60M) Siap!" : W ? "Butuh 60 Mana" : "Serang lagi (3+)" })] }), (0, P.jsx)("div", { className: "mt-1 h-1 w-full bg-slate-800 rounded-sm overflow-hidden", children: (0, P.jsx)("div", { className: "h-full bg-amber-400 origin-left", style: { transform: `scaleX(${Math.max(0, Math.min(1, t.comboTimerRatio))})` } }) })] }), t.coopMode === "online" && !isDuelMode && t.coopPlayers.length > 0 && (0, P.jsxs)("div", { className: "mt-1.5 ruins-hud border-cyan-500/40 rounded-lg px-3 py-2 space-y-1.5", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between text-[11px] font-bold text-cyan-300", children: [(0, P.jsx)("span", { children: "Skuad Co-op (3P)" }), t.coopRoomCode && (0, P.jsx)("span", { className: "tracking-wider text-amber-300", children: t.coopRoomCode })] }), (0, P.jsx)("div", { className: "space-y-1", children: t.coopPlayers.map((ze) => {
    let Be = Math.max(0, Math.min(100, ze.hp / Math.max(1, ze.maxHp) * 100));
    let mateRevPct = Math.round(Math.max(0, Math.min(1, ze.reviveProgress || 0)) * 100);
    let mateHealing = ze.downed && ((ze.revivingCount || 0) > 0 || mateRevPct > 0);
    let mateBarPct = ze.downed ? (mateHealing ? mateRevPct : Math.max(4, Math.round(Math.max(0, Math.min(1, (ze.bleedoutSec || 0) / 25)) * 100))) : Be;
    let mateRole = getHeroCoopRole(ze.characterId);
    return (0, P.jsxs)("div", { className: "flex items-center justify-between gap-2 text-[11px] tabular-nums", children: [(0, P.jsxs)("span", { className: `truncate font-semibold ${mateHealing ? "text-emerald-300" : ze.downed ? "text-rose-400" : ze.id === l ? "text-amber-200" : "text-slate-200"}`, children: [ze.name, " ", (0, P.jsx)("span", { className: "text-[9px] font-bold opacity-85", style: { color: mateRole.accentHex }, children: `· ${mateRole.shortLabel}` })] }), (0, P.jsxs)("div", { className: "flex items-center gap-1.5 shrink-0", children: [(0, P.jsx)("div", { className: "w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full transition-all duration-100 ${mateHealing ? "bg-emerald-400" : ze.downed ? "bg-rose-500" : "bg-cyan-400"}`, style: { width: `${mateBarPct}%` } }) }), (0, P.jsx)("span", { className: `text-[10px] w-11 text-right ${mateHealing ? "text-emerald-300 font-bold" : ze.downed ? "text-rose-300" : "text-slate-400"}`, children: ze.downed ? (mateHealing ? `${mateRevPct}%` : ze.bleedoutSec > 0 ? `${Math.ceil(ze.bleedoutSec)}d` : "Kritis") : `${ze.hp}` })] })] }, ze.id);
  }) })] })] }), t.status === "playing" && !a && !o && (0, P.jsxs)("div", { className: "fixed top-5 right-6 z-20 pointer-events-auto flex flex-col items-end gap-1.5", children: [(0, P.jsx)(yS, { minimap: t.minimap }), (M || onCamSens) && (0, P.jsxs)(P.Fragment, { children: [(0, P.jsxs)("button", { type: "button", onClick: () => setQuickCfgOpen((ze) => !ze), "aria-expanded": quickCfgOpen, className: `flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${quickCfgOpen ? "ruins-btn-gold" : "ruins-hud-subtle text-slate-200 hover:text-amber-200"}`, children: [(0, P.jsx)(md, { className: "w-3.5 h-3.5" }), (0, P.jsx)("span", { children: "Pengaturan" })] }), quickCfgOpen && (0, P.jsxs)("div", { className: "w-[240px] hud-top-dropdown overflow-y-auto scroll-touch rounded-xl ruins-hud p-2.5 space-y-2.5", children: [M && (0, P.jsxs)("div", { className: "space-y-1", children: [(0, P.jsx)("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-slate-400", children: "Kualitas Grafis" }), (0, P.jsx)("div", { className: "grid grid-cols-3 gap-1", children: ["low", "medium", "high"].map((ze) => (0, P.jsx)("button", { type: "button", onClick: () => M(ze), className: `py-1 rounded-md text-[10px] font-bold cursor-pointer ${t.graphicsQuality === ze ? "bg-amber-400 text-slate-950" : "ruins-btn-ghost"}`, children: ze === "low" ? "Hemat" : ze === "medium" ? "Normal" : "Tinggi" }, ze)) })] }), onCamSens && (0, P.jsxs)("div", { className: "space-y-1", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between text-[10px]", children: [(0, P.jsx)("span", { className: "font-semibold uppercase tracking-wider text-slate-400", children: "Kamera" }), (0, P.jsxs)("span", { className: "font-bold text-amber-300 tabular-nums", children: [camSensVal.toFixed(2), "x"] })] }), (0, P.jsx)("input", { type: "range", min: 0.5, max: 1.8, step: 0.05, value: camSensVal, "aria-label": "Sensitivitas kamera", onChange: (ze) => onCamSens(Number(ze.target.value)), className: "w-full ruins-slider" })] })] })] })] }), t.status === "playing" && t.coopMode === "online" && !o && (a ? !jt.visible : !at.visible) && (0, P.jsx)("div", { className: "fixed z-30 pointer-events-auto", style: { top: "max(8px, env(safe-area-inset-top))", right: "max(8px, env(safe-area-inset-right))" }, children: (0, P.jsxs)("button", { type: "button", onClick: g, "aria-label": "Kembali ke lobi", className: "min-h-[34px] px-2.5 py-1 rounded-lg ruins-hud border border-amber-400/50 text-amber-200 text-[11px] font-bold flex items-center gap-1 shadow-lg cursor-pointer", children: [(0, P.jsx)(Wl, { className: "w-3.5 h-3.5" }), (0, P.jsx)("span", { children: "Lobi" })] }) }), t.status === "playing" && t.downed && (() => {
    let revPct = Math.round(Math.max(0, Math.min(1, t.reviveProgress || 0)) * 100);
    let beingHealed = (t.revivingCount || 0) > 0;
    return (0, P.jsxs)("div", { className: `fixed top-24 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4 py-2.5 rounded-xl border text-center shadow-xl min-w-[240px] max-w-[90vw] ${beingHealed ? "bg-emerald-950/92 border-emerald-400/80" : "bg-rose-950/92 border-rose-500/70"}`, children: [(0, P.jsx)("div", { className: `font-display text-sm font-bold ${beingHealed ? "text-emerald-200" : "text-rose-200"}`, children: beingHealed ? `SEDANG DIPULIHKAN (${revPct}%)` : "KAMU TUMBANG!" }), (0, P.jsx)("div", { className: `text-xs tabular-nums mt-0.5 ${beingHealed ? "text-emerald-300" : "text-rose-300"}`, children: beingHealed ? "Rekan di lingkaran heal · timer terjeda!" : t.bleedoutSec > 0 ? `Menunggu rekan masuk lingkaran heal (${Math.ceil(t.bleedoutSec)}d)...` : "Kritis — rekan masih bertarung! Tunggu masuk lingkaran heal." }), (0, P.jsx)("div", { className: "mt-1.5 h-1.5 w-full rounded-full bg-slate-900/80 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full transition-all duration-100 ${beingHealed || revPct > 0 ? "bg-emerald-400" : "bg-rose-500"}`, style: { width: `${revPct > 0 ? revPct : Math.max(3, Math.round(Math.max(0, Math.min(1, (t.bleedoutSec || 0) / 25)) * 100))}%` } }) })] });
  })(), t.status === "playing" && !t.downed && t.nearbyDownedAlly && w && (0, P.jsx)("div", { className: "fixed bottom-32 sm:bottom-28 left-1/2 -translate-x-1/2 z-30 pointer-events-auto", children: (0, P.jsxs)("button", { type: "button", onClick: w, className: "px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display text-xs sm:text-sm font-bold shadow-lg flex flex-col items-center gap-0.5 cursor-pointer", children: [(0, P.jsxs)("span", { children: ["Memulihkan ", t.nearbyDownedAlly.name, " · ", Math.round(Math.max(0, Math.min(1, t.nearbyDownedAlly.reviveProgress || 0)) * 100), "%"] }), (0, P.jsx)("span", { className: "text-[10px] font-semibold text-emerald-950/90", children: "Tetap di lingkaran heal · V / Ketuk +cepat" }), (0, P.jsx)("div", { className: "mt-0.5 w-40 h-1.5 rounded-full bg-slate-900/40 overflow-hidden", children: (0, P.jsx)("div", { className: "h-full bg-white transition-all duration-75", style: { width: `${Math.round(Math.max(0, Math.min(1, t.nearbyDownedAlly.reviveProgress || 0)) * 100)}%` } }) })] }) }), t.status !== "briefing" && (0, P.jsxs)("div", { className: "fixed left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center gap-1.5 max-w-xl w-[92vw]", style: { top: t.status === "playing" ? a ? "max(46px, env(safe-area-inset-top))" : "max(18px, env(safe-area-inset-top))" : "max(14px, env(safe-area-inset-top))" }, children: [t.status === "playing" && t.coopMode === "online" && !o && (coopConnectionStatus === "reconnecting" || coopConnectionStatus === "disconnected") && (0, P.jsxs)("div", { className: `pointer-events-auto flex flex-wrap items-center justify-center gap-2 px-3 py-1.5 rounded-xl ruins-hud shadow-xl text-xs font-semibold ${coopConnectionStatus === "reconnecting" ? "border-amber-400/70 text-amber-200" : "border-rose-500/75 text-rose-200"}`, children: [(0, P.jsx)(jm, { className: "w-3.5 h-3.5 shrink-0" }), (0, P.jsx)("span", { children: coopConnectionStatus === "reconnecting" ? "Menghubungkan ulang ke room..." : "Koneksi mabar terputus" }), (0, P.jsxs)("button", { type: "button", onClick: g, className: "px-2.5 py-1 rounded-lg ruins-btn-gold text-[11px] font-bold flex items-center gap-1 cursor-pointer", children: [(0, P.jsx)(Wl, { className: "w-3 h-3" }), (0, P.jsx)("span", { children: "Kembali ke Lobi" })] })] }), t.status === "playing" && isDuelMode && !o && (0, P.jsxs)("div", { className: "pointer-events-auto w-full max-w-md rounded-xl ruins-hud border-rose-500/45 px-3 py-2 shadow-xl", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold mb-1", children: [(0, P.jsxs)("span", { className: "text-emerald-300 truncate max-w-[36%]", children: [duelLocal?.name || "Kamu", " ", (0, P.jsxs)("span", { className: "text-slate-300 tabular-nums", children: ["(", t.health, ")"] })] }), (0, P.jsxs)("span", { className: "px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 tabular-nums shrink-0", children: ["R", t.duelRound || 1, " · ", duelLocalScore, " - ", duelOppScore] }), (0, P.jsxs)("span", { className: "text-rose-300 truncate max-w-[36%] text-right", children: [duelOpponent?.name || "Lawan", " ", (0, P.jsxs)("span", { className: "text-slate-300 tabular-nums", children: ["(", duelOpponent ? Math.max(0, Math.round(duelOpponent.hp)) : 0, ")"] })] })] }), (0, P.jsxs)("div", { className: "grid grid-cols-2 gap-2 items-center", children: [(0, P.jsxs)("div", { className: "space-y-0.5", children: [(0, P.jsx)("div", { className: "h-2.5 rounded-full bg-slate-900/95 border border-emerald-500/40 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full rounded-full transition-all duration-150 ${Wt}`, style: { width: `${rt * 100}%` } }) }), t.aegisShieldActive && (0, P.jsx)("div", { className: "h-1 rounded-full bg-slate-900/95 overflow-hidden", children: (0, P.jsx)("div", { className: `h-full rounded-full transition-all duration-100 ${(t.shieldRatio || 0) <= 0.3 ? "bg-rose-400" : "bg-amber-400"}`, style: { width: `${Math.round((t.shieldRatio || 0) * 100)}%` } }) })] }), (0, P.jsxs)("div", { className: "space-y-0.5", children: [(0, P.jsx)("div", { className: "h-2.5 rounded-full bg-slate-900/95 border border-rose-500/40 overflow-hidden flex justify-end", children: (0, P.jsx)("div", { className: "h-full rounded-full bg-gradient-to-l from-rose-500 to-orange-400 transition-all duration-150", style: { width: `${duelOppHpPct}%` } }) }), duelOpponent && duelOpponent.shieldActive && (duelOpponent.shieldHp || 0) > 0 && (0, P.jsx)("div", { className: "h-1 rounded-full bg-slate-900/95 overflow-hidden flex justify-end", children: (0, P.jsx)("div", { className: `h-full rounded-full transition-all duration-100 ${(duelOpponent.shieldHp / Math.max(1, duelOpponent.shieldMaxHp || 180)) <= 0.3 ? "bg-rose-400" : "bg-amber-400"}`, style: { width: `${Math.max(0, Math.min(100, Math.round(duelOpponent.shieldHp / Math.max(1, duelOpponent.shieldMaxHp || 180) * 100)))}%` } }) })] })] })] }), t.status === "playing" && !a && !isDuelMode && (0, P.jsxs)("div", { className: "pointer-events-auto flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl ruins-hud", children: [(0, P.jsx)("div", { className: "w-5 h-5 rounded-full bg-slate-900/90 border border-amber-500/40 flex items-center justify-center shrink-0", "aria-hidden": "true", children: (0, P.jsx)(Fl, { className: "w-3 h-3 transition-transform duration-75", style: { color: t.nearestTarget.colorHex, transform: `rotate(${Z}deg)` } }) }), (0, P.jsxs)("div", { className: "flex items-center gap-2 whitespace-nowrap", children: [(0, P.jsx)("span", { className: "w-2 h-2 rounded-full shrink-0", style: { backgroundColor: t.nearestTarget.colorHex }, "aria-hidden": "true" }), (0, P.jsx)("span", { className: "font-display text-xs font-semibold text-slate-100", children: t.portalAwakened ? "Masuki Gerbang Suci!" : t.nearestTarget.label }), (0, P.jsxs)("span", { className: "text-[11px] font-bold text-amber-300 tabular-nums", children: [t.nearestTarget.distanceMeters, "m"] })] })] }), t.status === "duel_result" && duelResult && !o && (0, P.jsxs)("div", { className: `pointer-events-auto w-full max-w-md max-h-[calc(var(--app-height,100dvh)-20px)] overflow-y-auto scroll-touch rounded-2xl ruins-panel p-3.5 sm:p-5 text-center space-y-2.5 shadow-2xl ${duelIWon ? "border-amber-400/75" : "border-rose-500/65"}`, style: { touchAction: "pan-y" }, children: [(0, P.jsxs)("div", { className: "flex items-center justify-center gap-2", children: [duelIWon ? (0, P.jsx)(Um, { className: "w-5 h-5 text-amber-400" }) : (0, P.jsx)(Km, { className: "w-5 h-5 text-rose-400" }), (0, P.jsx)("h2", { className: `font-ruins text-lg sm:text-2xl font-bold tracking-wide ${duelIWon ? "ruins-title-gold" : "text-rose-300"}`, children: duelIWon ? "MENANG DUEL!" : "KALAH DUEL" })] }), (0, P.jsx)("p", { className: "text-xs text-slate-200 font-semibold", children: duelResult.reason === "disconnect" ? `${duelResult.loserName || "Lawan"} terputus · ${duelResult.winnerName} menang!` : `${duelResult.winnerName} mengalahkan ${duelResult.loserName} · ${o1(t.elapsedSeconds)}` }), (0, P.jsxs)("div", { className: "rounded-xl ruins-surface-inset px-3 py-1.5 flex items-center justify-between text-xs tabular-nums", children: [(0, P.jsxs)("span", { className: "font-bold text-emerald-300 truncate max-w-[40%]", children: [duelLocal?.name || "Kamu", ": ", duelLocalScore] }), (0, P.jsxs)("span", { className: "text-[11px] font-bold text-amber-300 uppercase tracking-wider shrink-0", children: ["Ronde ", duelResult.round || t.duelRound || 1] }), (0, P.jsxs)("span", { className: "font-bold text-rose-300 truncate max-w-[40%] text-right", children: [duelOpponent?.name || "Lawan", ": ", duelOppScore] })] }), (0, P.jsx)("div", { className: "text-[11px] font-semibold text-amber-300 tabular-nums", children: duelIWon ? `Hadiah Menang: +${formatShards(t.earnedShardsThisRun || DUEL_REWARDS.win.shards)} Diamond · +${DUEL_REWARDS.win.xp} XP · +${DUEL_REWARDS.win.crystals} Kristal` : `Hadiah Duel: +${formatShards(t.earnedShardsThisRun || DUEL_REWARDS.lose.shards)} Diamond · +${DUEL_REWARDS.lose.xp} XP · +${DUEL_REWARDS.lose.crystals} Kristal` }), (0, P.jsxs)("div", { className: "grid grid-cols-2 gap-1.5 text-left", children: [(0, P.jsxs)("div", { className: "rounded-xl ruins-surface-inset border-cyan-400/45 p-2 flex items-center gap-2 min-w-0", children: [(0, P.jsx)(a1, { id: t.selectedCharacter, className: "w-7 h-7 shrink-0" }), (0, P.jsxs)("div", { className: "min-w-0 flex-1", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-1", children: [(0, P.jsx)("span", { className: "text-[10px] font-bold text-emerald-300 truncate", children: duelLocal?.name || "Kamu" }), (0, P.jsx)("span", { className: `px-1.5 py-0.2 rounded text-[9px] font-bold shrink-0 ${isCoopHost ? "bg-amber-500/20 text-amber-300" : duelLocalReady ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`, children: isCoopHost ? "Host" : duelLocalReady ? "Siap" : "Pilih" })] }), (0, P.jsx)("div", { className: "text-[11px] font-bold truncate", style: { color: Y.accentHex }, children: Y.name }), (0, P.jsx)("div", { className: "text-[9px] text-slate-400 truncate", children: `${z.name} · ${$.name}` })] })] }), (0, P.jsxs)("div", { className: "rounded-xl ruins-surface-inset border-rose-500/40 p-2 flex items-center gap-2 min-w-0", children: [(0, P.jsx)(a1, { id: duelOpponent?.characterId || "ranger", className: "w-7 h-7 shrink-0" }), (0, P.jsxs)("div", { className: "min-w-0 flex-1", children: [(0, P.jsxs)("div", { className: "flex items-center justify-between gap-1", children: [(0, P.jsx)("span", { className: "text-[10px] font-bold text-rose-300 truncate", children: duelOpponent?.name || "Lawan" }), (0, P.jsx)("span", { className: `px-1.5 py-0.2 rounded text-[9px] font-bold shrink-0 ${!duelOppConnected ? "bg-rose-500/20 text-rose-300" : !isCoopHost ? "bg-amber-500/20 text-amber-300" : duelOppReady ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400"}`, children: !duelOppConnected ? "Keluar" : !isCoopHost ? "Host" : duelOppReady ? "Siap!" : "Pilih..." })] }), (0, P.jsx)("div", { className: "text-[11px] font-bold truncate", style: { color: duelOppHero.accentHex }, children: duelOppHero.name }), (0, P.jsx)("div", { className: "text-[9px] text-slate-400 truncate", children: duelOppWeapon.name })] })] })] }), duelOppConnected && (0, P.jsxs)("div", { className: "rounded-xl ruins-surface-inset border-rose-500/35 px-2.5 py-2 flex items-center justify-between gap-2 text-left", children: [(0, P.jsxs)("div", { className: "min-w-0", children: [(0, P.jsx)("div", { className: "text-[9px] uppercase tracking-wider font-bold text-rose-300", children: "Arena Ronde Berikutnya" }), (0, P.jsxs)("div", { className: "text-[11px] font-bold text-slate-100 truncate", children: [formatLevelShortLabel(duelActiveMapId), " · ", cn[duelActiveMapId]?.name || "Reruntuhan"] })] }), isCoopHost && onChangeRoomLevel ? (0, P.jsx)("select", { value: duelActiveMapId, onChange: (ze) => onChangeRoomLevel(Number(ze.target.value)), "aria-label": "Pilih arena duel ronde berikutnya", className: "rounded-lg bg-slate-900 border border-rose-400/50 px-2 py-1 text-[11px] font-bold text-slate-100 max-w-[165px]", children: Yy.map((ch) => (0, P.jsx)("optgroup", { label: `Ch.${ch.id} · ${ch.shortTitle}`, children: ch.levelIds.map((ze) => (0, P.jsxs)("option", { value: ze, children: ["Lv.", cn[ze].chapterLevel, " · ", cn[ze].name] }, ze)) }, ch.id)) }) : (0, P.jsxs)("span", { className: "text-[10px] font-semibold text-slate-400 shrink-0", children: ["Host · ", formatLevelShortLabel(duelActiveMapId)] })] }), duelOppConnected && (onSelectCharacter || onSelectWeapon || onSelectPet || onEquipItem) && (0, P.jsxs)("div", { className: "rounded-xl ruins-surface-inset border-amber-500/35 p-2 space-y-2 text-left", children: [(0, P.jsxs)("button", { type: "button", onClick: () => setDuelLoadoutOpen((ze) => !ze), "aria-expanded": duelLoadoutOpen, className: "w-full flex items-center justify-between gap-2 text-xs font-bold text-amber-200 cursor-pointer", children: [(0, P.jsxs)("span", { className: "flex items-center gap-1.5", children: [(0, P.jsx)(Ts, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: duelLoadoutOpen ? "Tutup Pilihan Hero & Loadout" : "Ganti Hero / Loadout (Room Sama)" })] }), duelLoadoutOpen ? (0, P.jsx)(Nm, { className: "w-4 h-4 text-slate-400 shrink-0" }) : (0, P.jsx)(Dm, { className: "w-4 h-4 text-slate-400 shrink-0" })] }), duelLoadoutOpen && (0, P.jsxs)("div", { className: "space-y-2 pt-1.5 border-t border-slate-800/80", children: [(0, P.jsx)("div", { className: "grid grid-cols-4 gap-1", children: [{ id: "hero", label: "Hero" }, { id: "weapon", label: "Senjata" }, { id: "pet", label: "Pet" }, { id: "equipment", label: "Equip" }].map((tb) => (0, P.jsx)("button", { type: "button", onClick: () => setDuelLoadoutTab(tb.id), className: `min-h-[30px] rounded-lg text-[10px] font-bold border cursor-pointer ${duelLoadoutTab === tb.id ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-slate-900/70 border-slate-700/70 text-slate-400"}`, children: tb.label }, tb.id)) }), duelLoadoutTab === "hero" && (0, P.jsx)("div", { className: "grid grid-cols-2 gap-1.5 max-h-[156px] overflow-y-auto scroll-touch pr-0.5", style: { touchAction: "pan-y" }, children: duelOwnedChars.map((cid) => {
    let ch = Sn[cid];
    if (!ch) return null;
    let active = cid === t.selectedCharacter;
    let lv = progression?.characters?.[cid]?.level || 1;
    return (0, P.jsxs)("button", { type: "button", onClick: () => onSelectCharacter?.(cid), className: `min-h-[38px] px-2 py-1 rounded-lg border flex items-center gap-1.5 text-left cursor-pointer ${active ? "bg-amber-500/20 border-amber-400 text-amber-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300"}`, children: [(0, P.jsx)(a1, { id: cid, className: "w-5 h-5 shrink-0" }), (0, P.jsxs)("div", { className: "min-w-0 flex-1", children: [(0, P.jsx)("div", { className: "text-[10px] font-bold truncate", style: { color: ch.accentHex }, children: ch.name }), (0, P.jsxs)("div", { className: "text-[9px] text-slate-400 truncate", children: ["Lv.", lv] })] }), active && (0, P.jsx)(dd, { className: "w-3 h-3 text-amber-300 shrink-0" })] }, cid);
  }) }), duelLoadoutTab === "weapon" && (0, P.jsx)("div", { className: "grid grid-cols-2 gap-1.5 max-h-[156px] overflow-y-auto scroll-touch pr-0.5", style: { touchAction: "pan-y" }, children: duelOwnedWeapons.map((wid) => {
    let wp = Vi[wid];
    if (!wp) return null;
    let active = wid === t.equippedWeapon;
    return (0, P.jsxs)("button", { type: "button", onClick: () => onSelectWeapon?.(wid), className: `min-h-[38px] px-2 py-1 rounded-lg border flex items-center gap-1.5 text-left cursor-pointer ${active ? "bg-cyan-500/20 border-cyan-400 text-cyan-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300"}`, children: [(0, P.jsx)(n1, { id: wid, className: "w-5 h-5 shrink-0" }), (0, P.jsx)("div", { className: "min-w-0 flex-1 text-[10px] font-bold truncate", style: { color: wp.colorHex }, children: wp.name }), active && (0, P.jsx)(dd, { className: "w-3 h-3 text-cyan-300 shrink-0" })] }, wid);
  }) }), duelLoadoutTab === "pet" && (0, P.jsx)("div", { className: "grid grid-cols-2 gap-1.5 max-h-[156px] overflow-y-auto scroll-touch pr-0.5", style: { touchAction: "pan-y" }, children: duelOwnedPets.map((pid) => {
    let pt = di[pid];
    if (!pt) return null;
    let active = pid === t.selectedPet;
    return (0, P.jsxs)("button", { type: "button", onClick: () => onSelectPet?.(active ? "none" : pid), className: `min-h-[38px] px-2 py-1 rounded-lg border flex items-center gap-1.5 text-left cursor-pointer ${active ? "bg-emerald-500/20 border-emerald-400 text-emerald-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300"}`, children: [(0, P.jsx)(i1, { id: pid, className: "w-5 h-5 shrink-0" }), (0, P.jsx)("div", { className: "min-w-0 flex-1 text-[10px] font-bold truncate", style: { color: pt.accentHex }, children: pt.name }), active && (0, P.jsx)("span", { className: "text-[9px] font-bold text-rose-300 shrink-0", children: "Lepas" })] }, pid);
  }) }), duelLoadoutTab === "equipment" && (0, P.jsx)("div", { className: "space-y-1.5 max-h-[156px] overflow-y-auto scroll-touch pr-0.5", style: { touchAction: "pan-y" }, children: EQUIPMENT_SLOTS.map((slotCfg) => {
    let slotOwned = (EQUIPMENT_ITEMS_BY_SLOT[slotCfg.id] || []).map((itemId) => EQUIPMENT_ITEMS[itemId]).filter((it) => it && (duelOwnedItems.includes(it.id) || it.starter));
    let curEqId = duelEquippedMap[slotCfg.id] || slotCfg.starterId;
    return (0, P.jsxs)("div", { className: "space-y-1", children: [(0, P.jsx)("div", { className: "text-[9px] font-bold uppercase tracking-wider text-slate-400", children: slotCfg.label }), (0, P.jsx)("div", { className: "flex flex-wrap gap-1", children: slotOwned.map((it) => {
      let active = curEqId === it.id;
      return (0, P.jsxs)("button", { type: "button", onClick: () => onEquipItem?.(slotCfg.id, it.id), className: `min-h-[28px] px-2 py-0.5 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${active ? "bg-amber-500/20 border-amber-400 text-amber-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300"}`, children: [(0, P.jsx)("span", { style: { color: it.accentHex }, children: it.name }), active && (0, P.jsx)(dd, { className: "w-2.5 h-2.5 text-amber-300 shrink-0" })] }, it.id);
    }) })] }, slotCfg.id);
  }) })] })] }), !duelOppConnected && (0, P.jsx)("div", { className: "text-[11px] text-rose-300/90 font-medium", children: "Lawan sudah keluar dari room. Kembali ke lobi untuk membuat room baru." }), (0, P.jsxs)("div", { className: "flex flex-wrap items-center justify-center gap-2 pt-1", children: [duelOppConnected && isCoopHost && onRematchDuel && (0, P.jsxs)("button", { type: "button", onClick: onRematchDuel, className: "min-h-[40px] px-4 py-2 rounded-xl ruins-btn-gold font-display text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer", children: [(0, P.jsx)(Qr, { className: "w-4 h-4" }), (0, P.jsx)("span", { children: duelOppReady ? "Mulai Ronde Berikutnya (Siap!)" : "Mulai Ronde Berikutnya" })] }), duelOppConnected && !isCoopHost && (onToggleRematchReady || onRematchDuel) && (0, P.jsxs)("button", { type: "button", onClick: () => onToggleRematchReady ? onToggleRematchReady(!duelLocalReady) : onRematchDuel?.(), className: `min-h-[40px] px-4 py-2 rounded-xl font-display text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer ${duelLocalReady ? "bg-emerald-500/20 border border-emerald-400 text-emerald-200" : "ruins-btn-gold"}`, children: [(0, P.jsx)(Ts, { className: "w-4 h-4" }), (0, P.jsx)("span", { children: duelLocalReady ? "Siap! (Tunggu Host)" : "Siap Tanding Ulang" })] }), (0, P.jsxs)("button", { type: "button", onClick: () => handleCopyMatchSummary("duel1v1"), className: "min-h-[40px] px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 font-display text-xs font-bold flex items-center gap-1.5 cursor-pointer", children: [summaryCopied ? (0, P.jsx)(dd, { className: "w-3.5 h-3.5 text-emerald-400" }) : (0, P.jsx)(Bm, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: summaryCopied ? "Tersalin!" : "Salin Skor" })] }), (0, P.jsxs)("button", { type: "button", onClick: g, className: "min-h-[40px] px-3.5 py-2 rounded-xl ruins-btn-ghost font-display text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer", children: [(0, P.jsx)(Wl, { className: "w-4 h-4" }), (0, P.jsx)("span", { children: "Kembali ke Lobi" })] })] })] }), t.status === "victory" && !o && (0, P.jsxs)("div", { className: "pointer-events-auto w-full rounded-2xl ruins-panel p-4 max-h-[calc(var(--app-height,100dvh)-24px)] overflow-y-auto scroll-touch space-y-2.5", children: [(0, P.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [(0, P.jsxs)("div", { className: "space-y-0.5", children: [(0, P.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, P.jsxs)("span", { className: "font-ruins text-sm sm:text-base font-bold text-amber-300 tabular-nums", children: [ie.chapterLabel, " Selesai · ", o1(t.elapsedSeconds)] }), t.isNewRecordThisRun && (0, P.jsx)("span", { className: "text-[10px] font-bold uppercase tracking-wider text-emerald-300", children: "★ Rekor Baru" })] }), (0, P.jsxs)("div", { className: "text-[11px] text-slate-300 tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5", children: [(0, P.jsx)("span", { style: { color: Y.accentHex }, className: "font-semibold", children: `${Y.name} (${heroRole.shortLabel})` }), (0, P.jsx)("span", { className: "text-slate-600", children: "·" }), (0, P.jsxs)("span", { children: [t.defeatedCount, " Penjaga"] }), t.bossDefeatedCount > 0 && (0, P.jsxs)(P.Fragment, { children: [(0, P.jsx)("span", { className: "text-slate-600", children: "·" }), (0, P.jsxs)("span", { className: "text-rose-300 font-semibold", children: [t.bossDefeatedCount, " Boss"] })] }), isCoopOnline && (0, P.jsxs)(P.Fragment, { children: [(0, P.jsx)("span", { className: "text-slate-600", children: "·" }), (0, P.jsx)("span", { className: "text-cyan-300 font-semibold", children: "Co-op 3P" })] })] })] }), (0, P.jsxs)("div", { className: "flex flex-wrap items-center gap-1.5", children: [Se && (0, P.jsxs)("button", { type: "button", onClick: S, className: "min-h-[38px] flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-lg ruins-btn-gold whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)("span", { children: nextBtnLabel }), (0, P.jsx)(Hm, { className: "w-3.5 h-3.5" })] }), waitingHostNext && (0, P.jsxs)("span", { className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 whitespace-nowrap shrink-0", children: [(0, P.jsx)(gd, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, P.jsxs)("span", { children: ["Menunggu Host · ", nextBtnLabel, "..."] })] }), isFinalChapterClear && (0, P.jsxs)("span", { className: "min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg bg-amber-500/15 border border-amber-400/50 text-amber-200 whitespace-nowrap shrink-0", children: [(0, P.jsx)(Um, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: "Final Chapter 5 Tuntas!" })] }), (0, P.jsxs)("button", { type: "button", onClick: () => handleCopyMatchSummary(isCoopOnline ? "coop3" : "solo"), className: "min-h-[38px] flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 whitespace-nowrap shrink-0 cursor-pointer", children: [summaryCopied ? (0, P.jsx)(dd, { className: "w-3.5 h-3.5 text-emerald-400" }) : (0, P.jsx)(Bm, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: summaryCopied ? "Tersalin!" : "Salin Ringkasan" })] }), (0, P.jsxs)("button", { type: "button", onClick: h, className: "min-h-[38px] flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-cyan-500/20 border border-cyan-500/50 text-cyan-200 hover:bg-cyan-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Zo, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, P.jsx)("span", { children: "Upgrade" })] }), onOpenEq && (0, P.jsxs)("button", { type: "button", onClick: onOpenEq, className: "min-h-[38px] flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost text-amber-200 whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Ts, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: "Equipment" })] }), onOpenSh && (0, P.jsxs)("button", { type: "button", onClick: onOpenSh, className: "min-h-[38px] flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost text-amber-200 whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: "Shop" })] }), (t.coopMode !== "online" || isCoopHost) && (0, P.jsx)("button", { type: "button", onClick: d, className: "min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost whitespace-nowrap shrink-0 cursor-pointer", children: "Ulangi" }), (0, P.jsx)("button", { type: "button", onClick: g, className: "min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost whitespace-nowrap shrink-0 cursor-pointer", children: isCoopOnline ? "Kembali ke Lobi" : "Menu" })] })] }), (0, P.jsxs)("div", { className: "flex flex-wrap items-center gap-3 text-xs font-semibold tabular-nums", children: [(0, P.jsxs)("span", { className: "text-emerald-300", children: ["+", t.earnedXpThisRun, " XP Karakter & Pet"] }), (0, P.jsxs)("span", { className: "flex items-center gap-1 text-cyan-300", children: [(0, P.jsx)(qi, { className: "w-3.5 h-3.5" }), "+", t.earnedCrystalsThisRun, " Kristal Aether"] }), (0, P.jsxs)("span", { className: "flex items-center gap-1 text-amber-300", children: [(0, P.jsx)(Vl, { className: "w-3.5 h-3.5" }), "+", formatShards(t.earnedShardsThisRun || 0), " Diamond"] })] }), (0, P.jsx)("p", { className: "text-xs text-slate-300 leading-relaxed", children: ie.storyOutro })] }), t.status === "gameover" && !o && (0, P.jsxs)("div", { className: "pointer-events-auto max-h-[calc(var(--app-height,100dvh)-24px)] overflow-y-auto scroll-touch flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 px-4 py-3 rounded-2xl ruins-panel border-rose-500/50", children: [(0, P.jsxs)("div", { className: "flex flex-col items-center sm:items-start", children: [(0, P.jsxs)("span", { className: "font-ruins text-sm font-bold text-rose-300 tabular-nums whitespace-nowrap", children: [isCoreFailed ? "Inti Relik Hancur" : "HP Habis", " · ", isCoreFailed ? (ie.missionPlan?.shortTag || "Jaga Inti") : missionBadge ? missionBadge.label : `${t.relicsCollected}/${t.totalRelics} Relik`] }), (0, P.jsxs)("span", { className: "text-[11px] text-cyan-300 tabular-nums", children: ["Tersimpan: +", t.earnedXpThisRun, " XP \xB7 +", t.earnedCrystalsThisRun, " Kristal \xB7 +", formatShards(t.earnedShardsThisRun || 0), " Diamond"] })] }), (0, P.jsxs)("div", { className: "flex flex-wrap items-center justify-center gap-1.5", children: [onOpenEq && (0, P.jsxs)("button", { type: "button", onClick: onOpenEq, className: "min-h-[38px] flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost text-amber-200 whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Ts, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: "Equipment" })] }), onOpenSh && (0, P.jsxs)("button", { type: "button", onClick: onOpenSh, className: "min-h-[38px] flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost text-amber-200 whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-300" }), (0, P.jsx)("span", { children: "Shop" })] }), (0, P.jsxs)("button", { type: "button", onClick: h, className: "min-h-[38px] flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-cyan-500/20 border border-cyan-500/50 text-cyan-200 hover:bg-cyan-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Zo, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, P.jsx)("span", { children: "Upgrade" })] }), (0, P.jsx)("button", { type: "button", onClick: d, className: "min-h-[38px] px-3.5 py-1.5 text-xs font-bold rounded-lg ruins-btn-gold whitespace-nowrap shrink-0 cursor-pointer", children: "Coba Lagi" }), (0, P.jsx)("button", { type: "button", onClick: g, className: "min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg ruins-btn-ghost whitespace-nowrap shrink-0 cursor-pointer", children: "Menu" })] })] }), t.status !== "playing" && t.eventBanner && (0, P.jsx)("div", { className: "text-[11px] sm:text-xs font-semibold text-amber-200 ruins-hud-subtle px-3 py-1 rounded-lg text-center max-w-[82vw] truncate", children: t.eventBanner })] }), activeTopNotice && (0, P.jsx)("div", { className: `hud-notice-slot ${a ? "hud-notice-mobile" : "hud-notice-desktop"} ${isDuelMode ? "hud-notice-duel" : ""}`, "aria-live": "polite", children: (0, P.jsxs)("div", { className: `hud-notice-pill ${activeTopNotice.kind === "tactic" ? "ruins-hud border-l-2 border-amber-400/70" : activeTopNotice.kind === "tip" ? "ruins-hud border-emerald-400/55" : activeTopNotice.kind === "story" ? "ruins-hud border-l-2" : "ruins-hud-subtle border-amber-400/45"} shadow-lg`, style: activeTopNotice.kind === "story" || activeTopNotice.kind === "tactic" ? { borderLeftColor: activeTopNotice.accentHex } : void 0, children: [activeTopNotice.kind === "tip" && (0, P.jsx)("span", { className: "w-1.5 h-1.5 rounded-full shrink-0 bg-emerald-400", "aria-hidden": "true" }), activeTopNotice.tag && (0, P.jsxs)(P.Fragment, { children: [(0, P.jsx)("span", { className: "text-[10px] font-extrabold uppercase tracking-wider shrink-0", style: { color: activeTopNotice.accentHex }, children: activeTopNotice.tag }), (0, P.jsx)("span", { className: "text-slate-500 text-[10px] shrink-0", children: "·" })] }), (0, P.jsx)("span", { className: `min-w-0 truncate ${activeTopNotice.kind === "tactic" ? "font-display text-[11px] sm:text-xs font-extrabold tracking-wide text-slate-50" : activeTopNotice.kind === "tip" ? "font-display text-[11px] sm:text-xs font-bold tracking-wide text-emerald-200" : activeTopNotice.kind === "event" ? "text-[11px] sm:text-xs font-semibold text-amber-200" : "text-[11px] sm:text-xs font-medium text-slate-100"}`, children: activeTopNotice.text })] }) }), t.status === "playing" && t.objectivePrompt && !o && (0, P.jsx)("div", { className: "fixed left-1/2 -translate-x-1/2 z-20 pointer-events-none", style: { bottom: a ? "154px" : "106px" }, children: (0, P.jsxs)("button", { type: "button", onClick: () => t.objectivePrompt.clickable && onInteractObj?.(), className: `pointer-events-auto inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold px-3.5 py-1.5 rounded-xl ruins-hud shadow-xl ${t.objectivePrompt.kind === "switch" ? "border-emerald-400/80 text-emerald-200 cursor-pointer" : t.objectivePrompt.kind === "portal" ? "border-amber-400/85 text-amber-200" : "border-cyan-400/80 text-cyan-200"}`, children: [(0, P.jsx)("span", { className: "px-1.5 py-0.5 rounded bg-slate-950/90 border border-white/15 text-amber-300 text-[10px] font-bold", children: t.objectivePrompt.keyHint }), (0, P.jsx)("span", { children: t.objectivePrompt.label })] }) }), (t.webglLost || t.webglUnsupported) && (0, P.jsx)("div", { className: "fixed inset-0 flex items-center justify-center bg-[#0b0e14]/95 z-30 pointer-events-auto p-6", children: (0, P.jsxs)("div", { className: "max-w-md rounded-2xl ruins-panel p-6 text-center", children: [(0, P.jsx)("h2", { className: "font-ruins text-lg font-bold text-amber-200", children: t.webglUnsupported ? "WebGL Tidak Tersedia" : "Konteks WebGL Terputus" }), (0, P.jsx)("p", { className: "mt-2 text-sm text-slate-300", children: t.webglUnsupported ? "Peramban Anda belum mendukung WebGL2 untuk merender dunia petualangan 3D." : "Koneksi GPU sedang dipulihkan. Muat ulang halaman jika tampilan tidak kembali." })] }) }), (t.status !== "briefing" || o) && !a && (at.visible || o) && (0, P.jsxs)("div", { className: `fixed bottom-5 left-1/2 z-20 flex flex-col items-center pointer-events-auto transition-transform duration-200 ease-out ${o ? `p-1.5 rounded-2xl border-2 border-dashed ${s === "desktopDock" ? "border-amber-400 bg-amber-500/10" : "border-cyan-400/70 bg-cyan-500/5"} cursor-grab active:cursor-grabbing` : ""}`, style: { width: "min(1120px, 96vw)", transformOrigin: "bottom center", transform: q && !o ? `translate(calc(-50% + ${at.offsetX}px), calc(100% - 14px + ${at.offsetY}px)) scale(${at.scale})` : `translate(calc(-50% + ${at.offsetX}px), ${at.offsetY}px) scale(${at.scale})`, opacity: at.visible ? at.opacity : o ? 0.35 : 0 }, onPointerDown: (ze) => {
    o && c("desktopDock", ze);
  }, children: [o && (0, P.jsxs)("span", { className: "mb-1 px-2 py-0.5 rounded bg-slate-950/90 text-[10px] font-bold text-cyan-300 pointer-events-none", children: ["Geser: Dock Kontrol Bawah", at.visible ? "" : " (Tersembunyi)"] }), (0, P.jsx)("button", { type: "button", onClick: () => H((ze) => !ze), "aria-expanded": !q, title: "Tekan H untuk sembunyikan/tampilkan kontrol", className: "flex items-center gap-1.5 px-3.5 py-1 rounded-t-lg ruins-hud-subtle border-b-0 text-[11px] font-medium text-slate-300 hover:text-amber-200 transition-colors whitespace-nowrap cursor-pointer", children: q ? (0, P.jsxs)(P.Fragment, { children: [(0, P.jsx)(Nm, { className: "w-3.5 h-3.5" }), (0, P.jsx)("span", { children: "Tampilkan Kontrol" })] }) : (0, P.jsxs)(P.Fragment, { children: [(0, P.jsx)(Dm, { className: "w-3.5 h-3.5" }), (0, P.jsx)("span", { children: "Sembunyikan Kontrol" })] }) }), (0, P.jsxs)("div", { className: "w-full rounded-xl ruins-hud px-3 py-2 flex flex-wrap items-center justify-between gap-2", children: [(0, P.jsxs)("div", { className: "flex items-center gap-2 px-2.5 py-1.5 rounded-lg ruins-surface-inset whitespace-nowrap shrink-0", children: [t.equippedWeapon === "sword" && (0, P.jsx)(Xi, { className: "w-4 h-4", style: { color: z.colorHex } }), t.equippedWeapon === "hammer" && (0, P.jsx)(Jr, { className: "w-4 h-4", style: { color: z.colorHex } }), t.equippedWeapon === "staff" && (0, P.jsx)(Do, { className: "w-4 h-4", style: { color: z.colorHex } }), t.equippedWeapon === "bow" && (0, P.jsx)(yd, { className: "w-4 h-4", style: { color: z.colorHex } }), t.equippedWeapon === "trident" && (0, P.jsx)(TridentIcon, { className: "w-4 h-4", style: { color: z.colorHex } }), (0, P.jsx)("span", { className: "text-xs font-semibold text-slate-100", children: z.name }), (0, P.jsxs)("span", { className: `text-[11px] font-bold tabular-nums ${t.attackChainStep === 2 ? "text-cyan-300" : "text-slate-400"}`, children: ["\xB7 ", t.attackChainStep === 2 ? "Finisher!" : `${t.attackChainStep + 1}/3`] })] }), (0, P.jsxs)("div", { className: "flex flex-wrap items-end gap-1.5", children: [(0, P.jsxs)("div", { className: "flex flex-col items-stretch gap-1 shrink-0", children: [(0, P.jsxs)("button", { type: "button", onClick: k, disabled: t.shieldCooldownRatio > 0.02 || t.aegisShieldActive || t.mana < 40, title: "Aegis Burst & Perisai 5.5d (G \xB7 40 Mana): Perisai berketahanan HP yang menahan serangan hingga durasi atau ketahanannya habis", className: `relative overflow-hidden flex items-center justify-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${t.aegisShieldActive ? (t.shieldRatio || 0) <= 0.3 ? "bg-rose-500 text-slate-950 border-rose-300" : "bg-amber-500 text-slate-950 border-amber-300" : t.mana < 40 ? "bg-slate-900 text-slate-400 border-rose-500/45 opacity-60" : "bg-slate-800/90 text-amber-200 border-amber-400/70 hover:bg-slate-700 disabled:opacity-60"}`, children: [t.aegisShieldActive && (0, P.jsx)("span", { className: "absolute inset-x-0 bottom-0 h-1 bg-slate-950/35 pointer-events-none", "aria-hidden": "true", children: (0, P.jsx)("span", { className: "block h-full bg-white/85 origin-left", style: { transform: `scaleX(${Math.max(0, Math.min(1, t.shieldRatio || 0))})` } }) }), t.shieldCooldownRatio > 0.02 && !t.aegisShieldActive && (0, P.jsx)("span", { className: "absolute inset-0 bg-amber-500/20 origin-left", style: { transform: `scaleX(${1 - t.shieldCooldownRatio})` }, "aria-hidden": "true" }), (0, P.jsx)(Ts, { className: `w-3 h-3 relative z-10 ${t.aegisShieldActive ? "text-slate-950" : "text-amber-300"}` }), (0, P.jsx)("span", { className: "relative z-10 tabular-nums", children: t.aegisShieldActive ? `Perisai ${Math.ceil(t.aegisSecondsLeft)}d · ${t.shieldHp || 0}` : "Aegis Burst (G) \xB7 40M" })] }), (0, P.jsxs)("button", { type: "button", onClick: C, disabled: t.attackCooldownRatio > 0.02, title: `Serang dengan ${z.name} (F atau Klik)`, className: `relative overflow-hidden flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800/90 text-slate-100 border hover:bg-slate-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${!t.dragonFlightActive && t.attackChainStep === 2 ? "border-cyan-400/80" : "border-slate-700"}`, children: [t.attackCooldownRatio > 0.02 && (0, P.jsx)("span", { className: "absolute inset-0 bg-amber-500/20 origin-left", style: { transform: `scaleX(${1 - t.attackCooldownRatio})` }, "aria-hidden": "true" }), t.dragonFlightActive ? (0, P.jsx)(Xi, { className: "w-3.5 h-3.5 relative z-10 text-rose-400" }) : t.equippedWeapon === "hammer" ? (0, P.jsx)(Jr, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : t.equippedWeapon === "staff" ? (0, P.jsx)(Do, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : t.equippedWeapon === "bow" ? (0, P.jsx)(yd, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : t.equippedWeapon === "trident" ? (0, P.jsx)(TridentIcon, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : (0, P.jsx)(Xi, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }), (0, P.jsx)("span", { className: "relative z-10", children: t.dragonFlightActive ? "Sembur Api (F)" : t.attackChainStep === 2 ? "Finisher (F)" : "Serang (F)" })] })] }), (0, P.jsxs)("button", { type: "button", onClick: A, className: "flex items-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg ruins-btn-ghost whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Fl, { className: "w-3.5 h-3.5 text-emerald-400" }), (0, P.jsx)("span", { children: t.dragonFlightActive || t.witchFlightActive ? "Naik" : "Lompat" })] }), (0, P.jsxs)("button", { type: "button", onClick: b, disabled: t.dashCooldownRatio > 0.02, title: "Ruin Dash (Shift): Melesat cepat & hindari serangan musuh", className: "relative overflow-hidden flex items-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg ruins-btn-ghost disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer", children: [t.dashCooldownRatio > 0.02 && (0, P.jsx)("span", { className: "absolute inset-0 bg-cyan-500/20 origin-left", style: { transform: `scaleX(${1 - t.dashCooldownRatio})` }, "aria-hidden": "true" }), (0, P.jsx)(Kl, { className: "w-3.5 h-3.5 text-cyan-400 relative z-10" }), (0, P.jsx)("span", { className: "relative z-10", children: "Ruin Dash" })] }), (0, P.jsxs)("button", { type: "button", onClick: _, disabled: t.weaponSkillCooldownRatio > 0.02, title: `Relic Pulse \u2014 ${z.weaponSkillName} (Q \xB7 25 Mana): Resonansi sakelar/relik, counter Sentinel & ${z.weaponSkillSummary}`, className: `relative overflow-hidden flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800/90 text-slate-100 border hover:bg-slate-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${pe ? "border-slate-700" : "border-rose-500/40 opacity-60"}`, children: [t.weaponSkillCooldownRatio > 0.02 && (0, P.jsx)("span", { className: "absolute inset-0 origin-left opacity-25", style: { backgroundColor: z.colorHex, transform: `scaleX(${1 - t.weaponSkillCooldownRatio})` }, "aria-hidden": "true" }), t.equippedWeapon === "hammer" ? (0, P.jsx)(Jr, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : t.equippedWeapon === "staff" ? (0, P.jsx)(Do, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : t.equippedWeapon === "bow" ? (0, P.jsx)(yd, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : t.equippedWeapon === "trident" ? (0, P.jsx)(TridentIcon, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }) : (0, P.jsx)(Xi, { className: "w-3.5 h-3.5 relative z-10", style: { color: z.colorHex } }), (0, P.jsx)("span", { className: "relative z-10", children: "Relic Pulse (Q)" }), (0, P.jsxs)("span", { className: `relative z-10 text-[10px] font-bold tabular-nums ${pe ? "text-sky-300" : "text-rose-300"}`, children: ["\xB7 ", 25, "M"] })] }), (0, P.jsxs)("button", { type: "button", onClick: N, disabled: t.skillCooldownRatio > 0.02, title: `Skill Karakter \u2014 ${Y.skillName} (E \xB7 ${K} Mana): ${Y.skillSummary}`, className: `relative overflow-hidden flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800/90 text-slate-100 border hover:bg-slate-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${Re && t.skillCooldownRatio <= 0.02 ? "border-emerald-400/80" : fe ? "border-slate-700" : "border-rose-500/40 opacity-60"}`, children: [t.skillCooldownRatio > 0.02 && (0, P.jsx)("span", { className: "absolute inset-0 origin-left opacity-25", style: { backgroundColor: Y.accentHex, transform: `scaleX(${1 - t.skillCooldownRatio})` }, "aria-hidden": "true" }), (0, P.jsx)(qi, { className: "w-3.5 h-3.5 relative z-10", style: { color: Y.accentHex } }), (0, P.jsxs)("span", { className: "relative z-10", children: [Re ? `Combo ${Y.skillName}` : Y.skillName, " (E)"] }), (0, P.jsxs)("span", { className: `relative z-10 text-[10px] font-bold tabular-nums ${fe ? Re ? "text-emerald-300" : "text-sky-300" : "text-rose-300"}`, children: ["\xB7 ", K, "M"] })] }), (0, P.jsxs)("button", { type: "button", onClick: V, disabled: !ee, title: `Ulti ${Y.ultiName} (R) \u2014 Terisi dari relik, sakelar, serangan & counter stagger: ${Y.ultiSummary}`, className: `relative overflow-hidden flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${ee ? "ruins-btn-gold" : ultiCd > 0 ? "bg-slate-900/90 text-slate-400 border border-slate-700/80 opacity-80 cursor-not-allowed" : "bg-slate-900/90 text-slate-300 border border-slate-700 opacity-85 cursor-not-allowed"}`, children: [!ee && (0, P.jsx)("span", { className: `absolute inset-0 origin-left ${ultiCd > 0 ? "bg-sky-500/20" : "bg-amber-500/25"}`, style: { transform: `scaleX(${ultiCd > 0 ? 1 - Math.max(0, Math.min(1, t.ultiCooldownRatio || 0)) : Math.max(0, Math.min(1, t.ultiCharge / 100))})` }, "aria-hidden": "true" }), (0, P.jsx)(Mo, { className: `w-3.5 h-3.5 relative z-10 ${ee ? "text-slate-950 fill-slate-950" : ultiCd > 0 ? "text-slate-400" : "text-amber-400"}` }), (0, P.jsx)("span", { className: "relative z-10 tabular-nums", children: ultiCd > 0 ? `Ulti CD ${ultiCd}d` : ee ? `ULTI ${Y.ultiName} (R)` : `Ulti ${Math.floor(t.ultiCharge)}%` })] })] }), (0, P.jsxs)("div", { className: `flex items-center gap-1.5 ${o ? "pointer-events-none" : ""}`, children: [(0, P.jsx)("button", { type: "button", onClick: u, title: "Edit posisi & ukuran tata letak UI", "aria-label": "Edit tata letak UI", className: "p-2 rounded-lg ruins-btn-ghost text-cyan-300 shrink-0 cursor-pointer", children: (0, P.jsx)(md, { className: "w-4 h-4" }) }), (0, P.jsx)("button", { type: "button", onClick: p, title: "Aktifkan kontrol sentuh (HP/Tablet)", "aria-label": "Aktifkan kontrol sentuh", className: "p-2 rounded-lg ruins-btn-ghost shrink-0 cursor-pointer", children: (0, P.jsx)(fd, { className: "w-4 h-4" }) }), (0, P.jsx)("button", { type: "button", onClick: E, "aria-label": "Reset kamera", className: "p-2 rounded-lg ruins-btn-ghost shrink-0 cursor-pointer", children: (0, P.jsx)(su, { className: "w-4 h-4" }) }), (0, P.jsxs)("button", { type: "button", onClick: g, "aria-label": "Kembali ke menu", className: "flex items-center gap-1 px-2.5 py-2 text-xs font-semibold rounded-lg ruins-btn-ghost whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Wl, { className: "w-3.5 h-3.5" }), (0, P.jsx)("span", { children: "Menu" })] }), (0, P.jsxs)("button", { type: "button", onClick: d, className: "flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded-lg ruins-btn-ghost text-amber-300 whitespace-nowrap shrink-0 cursor-pointer", children: [(0, P.jsx)(Qr, { className: "w-3.5 h-3.5" }), (0, P.jsx)("span", { children: "Ulangi" })] }), (0, P.jsx)("button", { type: "button", onClick: f, "aria-label": n ? "Keluar layar penuh" : "Mode layar penuh", title: n ? "Keluar layar penuh" : "Mode layar penuh", className: "p-2 rounded-lg ruins-btn-ghost shrink-0 cursor-pointer", children: n ? (0, P.jsx)(Xl, { className: "w-4 h-4 text-amber-300" }) : (0, P.jsx)(ql, { className: "w-4 h-4 text-cyan-300" }) }), (0, P.jsx)("button", { type: "button", onClick: te, "aria-label": t.muted ? "Aktifkan suara" : "Bisukan suara", className: "p-2 rounded-lg ruins-btn-ghost shrink-0 cursor-pointer", children: t.muted ? (0, P.jsx)(lu, { className: "w-4 h-4 text-slate-400" }) : (0, P.jsx)(ru, { className: "w-4 h-4 text-amber-300" }) })] })] })] })] });
}
var vS = React, Ht = jsxRuntime, cU = Array.from({ length: MAX_LEVEL_ID }, (_, idx) => idx + 1);
function copyTextSafe(text) {
  if (!text) return Promise.resolve(false);
  if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => {
      try {
        let ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        let ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch {
        return false;
      }
    });
  }
  try {
    let ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return Promise.resolve(ok);
  } catch {
    return Promise.resolve(false);
  }
}
function extractRoomCodeInput(raw) {
  return sanitizeRoomCode(raw);
}
function a3({ open: t, playerName: e, onChangePlayerName: a, selectedCharacter: n, selectedWeapon: i, selectedPet: o, selectedLevel: s, armory = null, equipMods = null, progression = null, onSelectCharacter, onSelectWeapon, onSelectPet, onEquipItem, matchMode = "coop3", onChangeMatchMode, connectionStatus: l, connectionDetail = "", latencyMs: c, room: u, localPlayerId: h, errorMessage: p, onCreateRoom: f, onCreatePlaceholderRoom: onCreatePlaceholder, onJoinRoom: m, onCancelConnection, onToggleReady: w, onChangeRoomLevel: x, onStartMatch: d, onLeaveRoom: g, onClose: S }) {
  let [E, C] = (0, vS.useState)(""), [A, b] = (0, vS.useState)(false), [linkCopied, setLinkCopied] = (0, vS.useState)(false), [loadoutTab, setLoadoutTab] = (0, vS.useState)("hero"), [loadoutOpen, setLoadoutOpen] = (0, vS.useState)(true), [lastAttempt, setLastAttempt] = (0, vS.useState)(null);
  if (!t) return null;
  let _ = typeof window < "u" && window.location.protocol === "file:", N = u?.players.find((O) => O.id === h) ?? null, k = !!(u && h && u.hostId === h), activeMode = u ? (u.matchMode || "coop3") : (matchMode || "coop3"), isDuel = activeMode === "duel1v1", connectedPlayers = u ? u.players.filter((O) => O.connected) : [], V = u ? connectedPlayers.filter((O) => O.id !== u.hostId).every((O) => O.ready) : false, hasDuelOpponent = !isDuel || connectedPlayers.length >= 2, canStartMatch = V && hasDuelOpponent, te = Sn[n] || Sn.ranger, q = Vi[i] || Vi.sword, H = o === "none" ? { id: "none", name: "Tanpa Pet", role: "Dilepas", accentHex: "#94a3b8" } : (di[o] || di.ember_fox);
  let ownedCharacters = Array.isArray(armory?.ownedCharacters) && armory.ownedCharacters.length > 0 ? armory.ownedCharacters.filter((cid) => Boolean(Sn[cid])) : [n];
  let ownedWeapons = Array.isArray(armory?.ownedWeapons) && armory.ownedWeapons.length > 0 ? armory.ownedWeapons.filter((wid) => Boolean(Vi[wid])) : [i];
  let ownedPets = Array.isArray(armory?.ownedPets) && armory.ownedPets.length > 0 ? armory.ownedPets.filter((pid) => Boolean(di[pid])) : (o && di[o] ? [o] : ["ember_fox"]);
  let ownedItems = Array.isArray(armory?.ownedItems) ? armory.ownedItems : [];
  let equippedMap = armory?.equipped || {};
  let eqCloakName = EQUIPMENT_ITEMS[equippedMap.cloak]?.name || "Mantel Dasar";
  let eqArtifactName = EQUIPMENT_ITEMS[equippedMap.artifact]?.name || "Inti Dasar";
  let inviteUrl = u ? buildRoomInviteUrl(u.code, activeMode) : "";
  let inviteQueryPreview = u ? `?room=${u.code}&mode=${activeMode}` : "";
  let isBusyConnecting = l === "connecting" || l === "reconnecting";
  let statusText = getConnectionStatusLabel(l, c, connectionDetail);
  let showDisconnectStatus = l === "disconnected" && (Boolean(p) || Boolean(u));
  let se = async () => {
    if (u?.code) {
      let ok = await copyTextSafe(u.code);
      if (ok) b(true), window.setTimeout(() => b(false), 1800);
    }
  };
  let copyInviteLink = async () => {
    if (inviteUrl) {
      let ok = await copyTextSafe(inviteUrl);
      if (ok) setLinkCopied(true), window.setTimeout(() => setLinkCopied(false), 1800);
    }
  };
  let cleanJoinCode = extractRoomCodeInput(E);
  let isJoinCodeValid = isValidRoomCode(cleanJoinCode);
  let handleCreateClick = (modeToUse) => {
    let targetMode = modeToUse || activeMode;
    setLastAttempt({ kind: "create", mode: targetMode });
    f(targetMode);
  };
  let handleJoinClick = (rawCode) => {
    let normalized = extractRoomCodeInput(rawCode ?? E);
    if (!isValidRoomCode(normalized)) return;
    C(normalized);
    setLastAttempt({ kind: "join", code: normalized, mode: activeMode });
    m(normalized);
  };
  let handleRetryLast = () => {
    if (lastAttempt?.kind === "join" && isValidRoomCode(lastAttempt.code)) {
      handleJoinClick(lastAttempt.code);
    } else if (lastAttempt?.kind === "create") {
      handleCreateClick(lastAttempt.mode || activeMode);
    } else if (isJoinCodeValid) {
      handleJoinClick(cleanJoinCode);
    } else {
      handleCreateClick(activeMode);
    }
  };
  return (0, Ht.jsx)("div", {
    className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto",
    onPointerDown: (ev) => ev.stopPropagation(),
    children: (0, Ht.jsx)("div", {
      className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner",
      style: {
        paddingTop: "max(10px, env(safe-area-inset-top))",
        paddingBottom: "max(10px, env(safe-area-inset-bottom))",
        paddingLeft: "max(10px, env(safe-area-inset-left))",
        paddingRight: "max(10px, env(safe-area-inset-right))"
      },
      children: (0, Ht.jsxs)("div", {
        className: "w-full max-w-xl rounded-2xl ruins-panel p-4 sm:p-5 space-y-3.5 menu-scroll-panel",
        children: [
        (0, Ht.jsxs)("div", {
          className: "flex items-center justify-between gap-3 border-b border-slate-800/85 pb-2.5",
          children: [
            (0, Ht.jsxs)("div", {
              className: "flex items-center gap-2.5",
              children: [
                (0, Ht.jsx)("div", { className: `w-9 h-9 rounded-xl border flex items-center justify-center ${isDuel ? "bg-rose-500/15 border-rose-400/50" : "bg-cyan-500/15 border-cyan-400/45"}`, children: isDuel ? (0, Ht.jsx)(Xi, { className: "w-5 h-5 text-rose-300" }) : (0, Ht.jsx)(gd, { className: "w-5 h-5 text-cyan-300" }) }),
                (0, Ht.jsxs)("div", {
                  children: [
                    (0, Ht.jsx)("h2", { className: "font-ruins ruins-title-gold text-base sm:text-lg font-bold", children: isDuel ? "Lobi Mabar · Duel 1v1" : "Lobi Mabar · Co-op 3P" }),
                    (0, Ht.jsx)("div", {
                      className: "flex items-center gap-1.5 text-[11px]",
                      children: l === "connected"
                        ? (0, Ht.jsxs)("span", { className: "inline-flex items-center gap-1 text-emerald-300 font-semibold", children: [(0, Ht.jsx)(Jm, { className: "w-3 h-3" }), statusText] })
                        : l === "waiting"
                          ? (0, Ht.jsxs)("span", { className: "inline-flex items-center gap-1 text-amber-300 font-semibold", children: [(0, Ht.jsx)(Jm, { className: "w-3 h-3" }), statusText] })
                          : l === "full"
                            ? (0, Ht.jsxs)("span", { className: "inline-flex items-center gap-1 text-rose-300 font-semibold", children: [(0, Ht.jsx)(jm, { className: "w-3 h-3" }), statusText] })
                            : l === "reconnecting"
                              ? (0, Ht.jsxs)("span", { className: "inline-flex items-center gap-1 text-amber-300 font-semibold", children: [(0, Ht.jsx)(Jm, { className: "w-3 h-3" }), statusText] })
                              : l === "connecting"
                                ? (0, Ht.jsx)("span", { className: "text-cyan-300 font-semibold", children: statusText })
                                : showDisconnectStatus
                                  ? (0, Ht.jsxs)("span", { className: "inline-flex items-center gap-1 text-rose-300 font-semibold", children: [(0, Ht.jsx)(jm, { className: "w-3 h-3" }), statusText] })
                                  : (0, Ht.jsxs)("span", { className: "inline-flex items-center gap-1 text-slate-400", children: [(0, Ht.jsx)(jm, { className: "w-3 h-3" }), _ ? "Offline" : "Co-op 3P · Duel 1v1"] })
                    })
                  ]
                })
              ]
            }),
            (0, Ht.jsx)("button", { type: "button", onClick: S, "aria-label": "Tutup lobi Mabar", className: "w-9 h-9 rounded-lg ruins-btn-ghost flex items-center justify-center cursor-pointer", children: (0, Ht.jsx)(xd, { className: "w-4 h-4" }) })
          ]
        }),
        _ && (0, Ht.jsx)("div", { className: "rounded-xl bg-amber-500/15 border border-amber-500/40 px-3 py-2 text-xs text-amber-200", children: "File offline: gunakan Room Uji P2 di bawah atau buka via GitHub Pages / HTTPS." }),
        isBusyConnecting && (0, Ht.jsxs)("div", {
          className: "rounded-xl bg-cyan-500/12 border border-cyan-400/50 px-3 py-2.5 flex items-center justify-between gap-2.5",
          children: [
            (0, Ht.jsxs)("div", {
              className: "flex items-center gap-2 min-w-0",
              children: [
                (0, Ht.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shrink-0", "aria-hidden": "true" }),
                (0, Ht.jsx)("span", { className: "text-xs font-semibold text-cyan-100 truncate", children: statusText })
              ]
            }),
            (0, Ht.jsx)("button", {
              type: "button",
              onClick: () => (onCancelConnection ? onCancelConnection() : g?.()),
              className: "min-h-[32px] px-3 py-1 rounded-lg ruins-btn-ghost border border-slate-600/80 text-[11px] font-bold text-slate-200 shrink-0 cursor-pointer",
              children: "Batalkan"
            })
          ]
        }),
        p && (0, Ht.jsxs)("div", {
          className: "rounded-xl bg-rose-500/15 border border-rose-500/45 px-3 py-2.5 space-y-2",
          children: [
            (0, Ht.jsx)("div", { className: "text-xs text-rose-200 font-semibold leading-snug", children: p }),
            !isBusyConnecting && !u && (0, Ht.jsxs)("div", {
              className: "flex flex-wrap items-center gap-2",
              children: [
                !_ && (0, Ht.jsx)("button", {
                  type: "button",
                  onClick: handleRetryLast,
                  className: "min-h-[34px] px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-display text-[11px] font-bold cursor-pointer",
                  children: "Coba Lagi"
                }),
                (0, Ht.jsx)("button", {
                  type: "button",
                  onClick: S,
                  className: "min-h-[34px] px-3 py-1 rounded-lg ruins-btn-ghost text-[11px] font-bold text-slate-200 cursor-pointer",
                  children: "Kembali ke Menu"
                })
              ]
            })
          ]
        }),
        (0, Ht.jsxs)("div", {
          className: `rounded-xl px-3 py-1.5 border flex items-center justify-between gap-2 text-[11px] font-semibold tabular-nums ${isDuel ? "bg-rose-500/10 border-rose-400/35 text-amber-200" : "bg-amber-500/10 border-amber-400/35 text-amber-200"}`,
          children: [
            (0, Ht.jsxs)("span", {
              className: "flex items-center gap-1.5 truncate",
              children: [
                (0, Ht.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }),
                (0, Ht.jsx)("span", { className: "truncate", children: isDuel ? "Bonus Duel: Menang 480–720 · Kalah 210 Diamond" : "Bonus Mabar: 2P +55% · 3P +85% Diamond" })
              ]
            }),
            (0, Ht.jsx)("span", { className: "text-[10px] font-bold text-cyan-300 shrink-0", children: isDuel ? "Streak +60" : "Cepat Kaya" })
          ]
        }),
        (0, Ht.jsxs)("div", {
          className: "rounded-xl ruins-surface-inset p-2.5 space-y-2",
          children: [
            (0, Ht.jsxs)("div", {
              className: "flex items-center justify-between gap-2 text-xs",
              children: [
                (0, Ht.jsxs)("div", {
                  className: "flex items-center gap-2 min-w-0",
                  children: [
                    (0, Ht.jsx)(a1, { id: n, className: "w-8 h-8 shrink-0 rounded-lg border border-amber-400/40 bg-slate-950/70 p-0.5" }),
                    (0, Ht.jsxs)("div", {
                      className: "min-w-0",
                      children: [
                        (0, Ht.jsxs)("div", {
                          className: "flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-slate-200 truncate",
                          children: [
                            (0, Ht.jsxs)("span", { className: "font-bold", style: { color: te.accentHex }, children: [te.name, " Lv.", progression?.characters?.[n]?.level || 1] }),
                            (0, Ht.jsx)("span", { className: "text-slate-600", children: "·" }),
                            (0, Ht.jsx)("span", { className: "font-semibold", style: { color: getHeroCoopRole(n).accentHex }, children: getHeroCoopRole(n).shortLabel }),
                            (0, Ht.jsx)("span", { className: "text-slate-600", children: "·" }),
                            (0, Ht.jsx)("span", { className: "font-semibold", style: { color: q.colorHex }, children: q.name }),
                            (0, Ht.jsx)("span", { className: "text-slate-600", children: "·" }),
                            (0, Ht.jsx)("span", { className: "font-semibold", style: { color: H.accentHex }, children: H.name })
                          ]
                        }),
                        (0, Ht.jsxs)("div", { className: "text-[10px] text-slate-400 truncate", children: [getHeroCoopRole(n).bonusSummary, " · ", eqCloakName, equipMods?.maxHealthBonus ? ` · +${equipMods.maxHealthBonus} HP` : ""] })
                      ]
                    })
                  ]
                }),
                (0, Ht.jsxs)("button", {
                  type: "button",
                  onClick: () => setLoadoutOpen((prev) => !prev),
                  className: "min-h-[30px] px-2.5 py-1 rounded-lg ruins-btn-ghost text-[11px] font-bold text-amber-200 flex items-center gap-1 shrink-0 cursor-pointer",
                  children: [
                    (0, Ht.jsx)("span", { children: loadoutOpen ? "Tutup" : "Ganti" }),
                    loadoutOpen ? (0, Ht.jsx)(Nm, { className: "w-3.5 h-3.5" }) : (0, Ht.jsx)(Dm, { className: "w-3.5 h-3.5" })
                  ]
                })
              ]
            }),
            loadoutOpen && (0, Ht.jsxs)("div", {
              className: "pt-2 border-t border-slate-800/80 space-y-2",
              children: [
                (0, Ht.jsx)("div", {
                  className: "grid grid-cols-4 gap-1",
                  children: [
                    { id: "hero", label: `Hero (${ownedCharacters.length})` },
                    { id: "weapon", label: `Senjata (${ownedWeapons.length})` },
                    { id: "pet", label: `Pet (${ownedPets.length})` },
                    { id: "equipment", label: "Equipment" }
                  ].map((tb) => (0, Ht.jsx)("button", {
                    type: "button",
                    onClick: () => setLoadoutTab(tb.id),
                    className: `min-h-[32px] px-1.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold border transition-colors truncate cursor-pointer ${loadoutTab === tb.id ? "bg-amber-400/20 border-amber-400 text-amber-200" : "bg-slate-900/75 border-slate-700/70 text-slate-400 hover:text-slate-200"}`,
                    children: tb.label
                  }, tb.id))
                }),
                loadoutTab === "hero" && (0, Ht.jsxs)("div", {
                  className: "space-y-1.5",
                  children: [
                    (0, Ht.jsx)("div", {
                      className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5",
                      children: ownedCharacters.map((cid) => {
                        let ch = Sn[cid];
                        if (!ch) return null;
                        let active = cid === n;
                        let lv = progression?.characters?.[cid]?.level || 1;
                        let role = getHeroCoopRole(cid);
                        return (0, Ht.jsxs)("button", {
                          type: "button",
                          onClick: () => onSelectCharacter?.(cid),
                          className: `min-h-[42px] px-2 py-1.5 rounded-lg border flex items-center gap-1.5 text-left transition-colors cursor-pointer ${active ? "bg-amber-500/20 border-amber-400 text-amber-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300 hover:border-slate-500"}`,
                          children: [
                            (0, Ht.jsx)(a1, { id: cid, className: "w-7 h-7 shrink-0 rounded bg-slate-950/70" }),
                            (0, Ht.jsxs)("div", {
                              className: "min-w-0 flex-1",
                              children: [
                                (0, Ht.jsx)("div", { className: "text-[11px] font-bold truncate", style: { color: active ? "#fde68a" : ch.accentHex }, children: ch.name }),
                                (0, Ht.jsxs)("div", { className: "text-[9px] text-slate-400 truncate", children: ["Lv.", lv, " · ", (0, Ht.jsx)("span", { style: { color: role.accentHex }, children: role.shortLabel })] })
                              ]
                            }),
                            active && (0, Ht.jsx)(dd, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" })
                          ]
                        }, cid);
                      })
                    }),
                    !isDuel && (0, Ht.jsx)("div", { className: "text-[10px] text-cyan-200/85", children: "Peran Co-op 3P: Benteng (Perisai +18% & Segel +30%) · Lincah (Gerak +8%) · Area (Radius +12% & Mana)." }),
                    ownedCharacters.length < Object.keys(Sn).length && (0, Ht.jsx)("div", { className: "text-[10px] text-slate-400", children: "Hanya Hero yang sudah terbuka ditampilkan. Buka Hero lain di Toko Relik." })
                  ]
                }),
                loadoutTab === "weapon" && (0, Ht.jsx)("div", {
                  className: "grid grid-cols-2 gap-1.5",
                  children: ownedWeapons.map((wid) => {
                    let wp = Vi[wid];
                    if (!wp) return null;
                    let active = wid === i;
                    return (0, Ht.jsxs)("button", {
                      type: "button",
                      onClick: () => onSelectWeapon?.(wid),
                      className: `min-h-[40px] px-2 py-1.5 rounded-lg border flex items-center gap-2 text-left transition-colors cursor-pointer ${active ? "bg-cyan-500/20 border-cyan-400 text-cyan-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300 hover:border-slate-500"}`,
                      children: [
                        (0, Ht.jsx)(n1, { id: wid, className: "w-6 h-6 shrink-0" }),
                        (0, Ht.jsxs)("div", {
                          className: "min-w-0 flex-1",
                          children: [
                            (0, Ht.jsx)("div", { className: "text-[11px] font-bold truncate", style: { color: wp.colorHex }, children: wp.name }),
                            (0, Ht.jsx)("div", { className: "text-[9px] text-slate-400 truncate", children: wp.weaponSkillName })
                          ]
                        }),
                        active && (0, Ht.jsx)(dd, { className: "w-3.5 h-3.5 text-cyan-300 shrink-0" })
                      ]
                    }, wid);
                  })
                }),
                loadoutTab === "pet" && (0, Ht.jsx)("div", {
                  className: "grid grid-cols-2 gap-1.5",
                  children: ownedPets.map((pid) => {
                    let pt = di[pid];
                    if (!pt) return null;
                    let active = pid === o;
                    let petLv = progression?.pets?.[pid]?.level || 1;
                    return (0, Ht.jsxs)("button", {
                      type: "button",
                      onClick: () => onSelectPet?.(active ? "none" : pid),
                      className: `min-h-[40px] px-2 py-1.5 rounded-lg border flex items-center gap-2 text-left transition-colors cursor-pointer ${active ? "bg-emerald-500/20 border-emerald-400 text-emerald-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300 hover:border-slate-500"}`,
                      children: [
                        (0, Ht.jsx)(i1, { id: pid, className: "w-6 h-6 shrink-0" }),
                        (0, Ht.jsxs)("div", {
                          className: "min-w-0 flex-1",
                          children: [
                            (0, Ht.jsx)("div", { className: "text-[11px] font-bold truncate", style: { color: pt.accentHex }, children: pt.name }),
                            (0, Ht.jsxs)("div", { className: "text-[9px] text-slate-400 truncate", children: ["Lv.", petLv, " · ", pt.role] })
                          ]
                        }),
                        active && (0, Ht.jsx)("span", { className: "text-[9px] font-bold text-rose-300 shrink-0", children: "Lepas" })
                      ]
                    }, pid);
                  })
                }),
                loadoutTab === "equipment" && (0, Ht.jsx)("div", {
                  className: "space-y-1.5",
                  children: EQUIPMENT_SLOTS.map((slotCfg) => {
                    let slotOwned = (EQUIPMENT_ITEMS_BY_SLOT[slotCfg.id] || [])
                      .map((itemId) => EQUIPMENT_ITEMS[itemId])
                      .filter((it) => it && (ownedItems.includes(it.id) || it.starter));
                    let curEquippedId = equippedMap[slotCfg.id] || slotCfg.starterId;
                    return (0, Ht.jsxs)("div", {
                      className: "space-y-1",
                      children: [
                        (0, Ht.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: slotCfg.label }),
                        (0, Ht.jsx)("div", {
                          className: "flex flex-wrap gap-1",
                          children: slotOwned.map((it) => {
                            let active = curEquippedId === it.id;
                            return (0, Ht.jsxs)("button", {
                              type: "button",
                              onClick: () => onEquipItem?.(slotCfg.id, it.id),
                              className: `min-h-[32px] px-2 py-1 rounded-lg border text-left transition-colors cursor-pointer ${active ? "bg-amber-500/20 border-amber-400 text-amber-100" : "bg-slate-900/75 border-slate-700/75 text-slate-300 hover:border-slate-500"}`,
                              children: [
                                (0, Ht.jsxs)("div", { className: "text-[10px] font-bold flex items-center gap-1", children: [(0, Ht.jsx)("span", { style: { color: it.accentHex }, children: it.name }), active && (0, Ht.jsx)(dd, { className: "w-3 h-3 text-amber-300 shrink-0" })] }),
                                (0, Ht.jsx)("div", { className: "text-[9px] text-slate-400", children: it.effectText })
                              ]
                            }, it.id);
                          })
                        })
                      ]
                    }, slotCfg.id);
                  })
                })
              ]
            })
          ]
        }),
        u ? (0, Ht.jsxs)("div", {
          className: "space-y-3",
          children: [
            (0, Ht.jsxs)("div", {
              className: "rounded-xl ruins-surface-inset border-cyan-400/40 p-3 space-y-2",
              children: [
                (0, Ht.jsxs)("div", {
                  className: "flex items-center justify-between gap-2",
                  children: [
                    (0, Ht.jsxs)("div", {
                      children: [
                        (0, Ht.jsx)("div", { className: "text-[10px] uppercase tracking-wider font-bold text-slate-400", children: "Kode Room & Undangan" }),
                        (0, Ht.jsx)("div", { className: "mt-0.5 font-display text-xl font-bold tracking-widest text-amber-300", children: u.code })
                      ]
                    }),
                    (0, Ht.jsxs)("div", {
                      className: "text-right text-xs tabular-nums",
                      children: [
                        (0, Ht.jsxs)("div", { className: `font-bold ${isDuel ? "text-rose-300" : "text-cyan-300"}`, children: [connectedPlayers.length, "/", u.maxPlayers, " Pemain"] }),
                        (0, Ht.jsx)("div", { className: "text-slate-400", children: isDuel ? "Duel 1 vs 1" : `Co-op · ${u.scalingMult.toFixed(2)}x` })
                      ]
                    })
                  ]
                }),
                (0, Ht.jsxs)("div", {
                  className: "flex flex-wrap items-center gap-1.5",
                  children: [
                    (0, Ht.jsx)("button", {
                      type: "button",
                      onClick: se,
                      className: "min-h-[34px] px-2.5 py-1 rounded-lg ruins-btn-ghost text-xs font-bold flex items-center gap-1 cursor-pointer",
                      children: A
                        ? (0, Ht.jsxs)(Ht.Fragment, { children: [(0, Ht.jsx)(dd, { className: "w-3.5 h-3.5 text-emerald-400" }), (0, Ht.jsx)("span", { children: "Kode Tersalin" })] })
                        : (0, Ht.jsxs)(Ht.Fragment, { children: [(0, Ht.jsx)(Bm, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, Ht.jsx)("span", { children: "Salin Kode" })] })
                    }),
                    (0, Ht.jsx)("button", {
                      type: "button",
                      onClick: copyInviteLink,
                      className: "min-h-[34px] px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 text-xs font-bold flex items-center gap-1 cursor-pointer",
                      children: linkCopied
                        ? (0, Ht.jsxs)(Ht.Fragment, { children: [(0, Ht.jsx)(dd, { className: "w-3.5 h-3.5 text-emerald-400" }), (0, Ht.jsx)("span", { children: "Link Tersalin!" })] })
                        : (0, Ht.jsxs)(Ht.Fragment, { children: [(0, Ht.jsx)(Bm, { className: "w-3.5 h-3.5 text-amber-300" }), (0, Ht.jsx)("span", { children: "Salin Link" })] })
                    }),
                    (0, Ht.jsx)("span", { className: "text-[10px] text-slate-400 truncate max-w-full font-mono", children: inviteQueryPreview })
                  ]
                })
              ]
            }),
            k && onChangeMatchMode && (0, Ht.jsxs)("div", {
              className: "grid grid-cols-2 gap-1.5",
              children: [
                (0, Ht.jsxs)("button", { type: "button", onClick: () => onChangeMatchMode("coop3"), className: `min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${!isDuel ? "bg-cyan-500/20 border-cyan-400 text-cyan-200" : "ruins-surface-inset text-slate-400 border-slate-700/80"}`, children: [(0, Ht.jsx)(gd, { className: "w-3.5 h-3.5" }), (0, Ht.jsx)("span", { children: "Co-op (Maks 3)" })] }),
                (0, Ht.jsxs)("button", { type: "button", disabled: connectedPlayers.length > 2, onClick: () => onChangeMatchMode("duel1v1"), className: `min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-bold border flex items-center justify-center gap-1.5 disabled:opacity-45 cursor-pointer ${isDuel ? "bg-rose-500/20 border-rose-400 text-rose-200" : "ruins-surface-inset text-slate-400 border-slate-700/80"}`, children: [(0, Ht.jsx)(Xi, { className: "w-3.5 h-3.5" }), (0, Ht.jsx)("span", { children: "Duel 1 vs 1" })] })
              ]
            }),
            isDuel
              ? (0, Ht.jsxs)("div", {
                className: "rounded-xl ruins-surface-inset border-rose-500/35 p-2.5 flex items-center justify-between gap-2",
                children: [
                  (0, Ht.jsxs)("div", {
                    className: "min-w-0",
                    children: [
                      (0, Ht.jsx)("div", { className: "text-[10px] uppercase tracking-wider text-rose-300 font-bold", children: "Arena Duel 1 vs 1" }),
                      (0, Ht.jsxs)("div", { className: "text-xs font-bold text-slate-100 truncate", children: [cn[u.levelId]?.chapterLabel, " · ", cn[u.levelId]?.name] })
                    ]
                  }),
                  k
                    ? (0, Ht.jsx)("select", { value: u.levelId, onChange: (O) => x(Number(O.target.value)), "aria-label": "Pilih arena duel 1 vs 1", className: "rounded-lg bg-slate-900 border border-rose-400/50 px-2.5 py-1.5 text-xs font-bold text-slate-100 max-w-[175px]", children: Yy.map((ch) => (0, Ht.jsx)("optgroup", { label: `Ch.${ch.id} · ${ch.shortTitle}`, children: ch.levelIds.map((O) => (0, Ht.jsxs)("option", { value: O, children: ["Lv.", cn[O].chapterLevel, " · ", cn[O].name] }, O)) }, ch.id)) })
                    : (0, Ht.jsxs)("span", { className: "text-xs text-rose-200/90 shrink-0", children: ["Map Host · ", formatLevelShortLabel(u.levelId)] })
                ]
              })
              : (0, Ht.jsxs)("div", {
                className: "rounded-xl ruins-surface-inset p-2.5 flex items-center justify-between gap-2",
                children: [
                  (0, Ht.jsxs)("div", {
                    className: "min-w-0",
                    children: [
                      (0, Ht.jsx)("div", { className: "text-[10px] uppercase tracking-wider text-slate-400 font-bold", children: "Chapter & Level Co-op" }),
                      (0, Ht.jsxs)("div", { className: "text-xs font-bold text-slate-100 truncate", children: [cn[u.levelId]?.chapterLabel, " · ", cn[u.levelId]?.name, cn[u.levelId]?.missionPlan?.shortTag ? ` · ${cn[u.levelId].missionPlan.shortTag}` : ""] })
                    ]
                  }),
                  k
                    ? (0, Ht.jsx)("select", { value: u.levelId, onChange: (O) => x(Number(O.target.value)), "aria-label": "Pilih chapter dan level Co-op", className: "rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs font-bold text-slate-100 max-w-[175px]", children: Yy.map((ch) => (0, Ht.jsx)("optgroup", { label: `Ch.${ch.id} · ${ch.shortTitle}`, children: ch.levelIds.map((O) => (0, Ht.jsxs)("option", { value: O, children: ["Lv.", cn[O].chapterLevel, " · ", cn[O].name] }, O)) }, ch.id)) })
                    : (0, Ht.jsxs)("span", { className: "text-xs text-slate-400 shrink-0", children: ["Host · ", formatLevelShortLabel(u.levelId)] })
                ]
              }),
            (0, Ht.jsx)("div", {
              className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
              children: u.players.map((O) => {
                let Z = Sn[O.characterId] || Sn.ranger, z = Vi[O.weaponId] || Vi.sword, petObj = O.petId === "none" ? { id: "none", name: "Tanpa Pet", role: "Dilepas", accentHex: "#94a3b8" } : (di[O.petId] || di.ember_fox), pRole = getHeroCoopRole(O.characterId), Y = O.id === h, isPlayerHost = O.id === u.hostId || !!O.isHost;
                let pCloak = O.equipped?.cloak && EQUIPMENT_ITEMS[O.equipped.cloak]?.name;
                let pArtifact = O.equipped?.artifact && EQUIPMENT_ITEMS[O.equipped.artifact]?.name;
                let eqLabel = [pCloak, pArtifact].filter(Boolean).join(" · ");
                return (0, Ht.jsxs)("div", {
                  className: `rounded-xl p-2.5 border flex items-center justify-between gap-2 ${Y ? "bg-slate-800/95 border-cyan-400/60" : "ruins-surface-inset"}`,
                  children: [
                    (0, Ht.jsxs)("div", {
                      className: "flex items-center gap-2 min-w-0",
                      children: [
                        (0, Ht.jsx)(a1, { id: O.characterId || "ranger", className: "w-8 h-8 shrink-0 rounded-lg border border-slate-700/80 bg-slate-950/70 p-0.5" }),
                        (0, Ht.jsxs)("div", {
                          className: "min-w-0",
                          children: [
                            (0, Ht.jsxs)("div", {
                              className: "flex items-center gap-1.5",
                              children: [
                                isPlayerHost && (0, Ht.jsx)(Um, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }),
                                (0, Ht.jsxs)("span", { className: "font-display text-sm font-bold text-slate-100 truncate", children: [O.name, Y ? " (Kamu)" : ""] })
                              ]
                            }),
                            (0, Ht.jsxs)("div", { className: "text-[11px] text-slate-300 truncate", children: [(0, Ht.jsxs)("span", { className: "font-semibold", style: { color: Z.accentHex }, children: [Z.name, " Lv.", O.level || 1] }), " · ", (0, Ht.jsx)("span", { className: "font-semibold", style: { color: pRole.accentHex }, children: pRole.shortLabel }), " · ", z.name, " · ", petObj.name] }),
                            eqLabel && (0, Ht.jsx)("div", { className: "text-[10px] text-slate-400 truncate", children: eqLabel })
                          ]
                        })
                      ]
                    }),
                    (0, Ht.jsx)("span", { className: `px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${isPlayerHost ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : O.ready ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-slate-800 text-slate-400 border border-slate-700"}`, children: isPlayerHost ? "Host" : O.ready ? "Siap" : "Tunggu" })
                  ]
                }, O.id);
              })
            }),
            (0, Ht.jsxs)("div", {
              className: "pt-2 border-t border-slate-800/85 flex items-center justify-between gap-2",
              children: [
                (0, Ht.jsx)("button", { type: "button", onClick: g, className: "min-h-[40px] px-3.5 py-2 rounded-xl ruins-btn-ghost text-xs font-bold text-rose-300 cursor-pointer", children: "Keluar" }),
                k
                  ? (0, Ht.jsxs)("button", { type: "button", disabled: !canStartMatch, onClick: d, className: "min-h-[42px] px-5 py-2 rounded-xl ruins-btn-gold disabled:opacity-50 font-display text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer", children: [(0, Ht.jsx)(Yl, { className: "w-4 h-4 fill-slate-950" }), (0, Ht.jsx)("span", { children: isDuel && !hasDuelOpponent ? "Menunggu Lawan (1/2)" : !V ? "Tunggu Siap" : isDuel ? "Mulai Duel 1v1" : "Mulai Mabar" })] })
                  : (0, Ht.jsxs)("button", { type: "button", onClick: () => w(!N?.ready), className: `min-h-[42px] px-5 py-2 rounded-xl font-display text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer ${N?.ready ? "bg-emerald-500/20 border border-emerald-400 text-emerald-200" : "ruins-btn-gold"}`, children: [(0, Ht.jsx)(Ts, { className: "w-4 h-4" }), (0, Ht.jsx)("span", { children: N?.ready ? "Siap! (Batal)" : "Saya Siap" })] })
              ]
            })
          ]
        }) : (0, Ht.jsxs)("div", {
          className: "space-y-3",
          children: [
            (0, Ht.jsxs)("div", {
              children: [
                (0, Ht.jsx)("label", { className: "block text-[11px] font-bold text-slate-300 mb-1", children: "Nama Pemain" }),
                (0, Ht.jsx)("input", { type: "text", maxLength: 18, value: e, onChange: (O) => a(O.target.value), placeholder: "Petualang", className: "ruins-input" })
              ]
            }),
            (0, Ht.jsxs)("div", {
              className: "grid grid-cols-2 gap-2",
              children: [
                (0, Ht.jsxs)("button", { type: "button", onClick: () => onChangeMatchMode?.("coop3"), className: `min-h-[44px] rounded-xl px-3 py-2 border text-left transition-colors cursor-pointer ${!isDuel ? "bg-cyan-500/18 border-cyan-400 text-cyan-100" : "ruins-surface-inset border-slate-700/80 text-slate-300"}`, children: [(0, Ht.jsxs)("div", { className: "flex items-center gap-1.5 font-display text-xs font-bold", children: [(0, Ht.jsx)(gd, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, Ht.jsx)("span", { children: "Bertarung Bersama" })] }), (0, Ht.jsx)("div", { className: "text-[10px] text-slate-400 mt-0.5", children: "Maks 3 Pemain · Lawan Bos" })] }),
                (0, Ht.jsxs)("button", { type: "button", onClick: () => onChangeMatchMode?.("duel1v1"), className: `min-h-[44px] rounded-xl px-3 py-2 border text-left transition-colors cursor-pointer ${isDuel ? "bg-rose-500/18 border-rose-400 text-rose-100" : "ruins-surface-inset border-slate-700/80 text-slate-300"}`, children: [(0, Ht.jsxs)("div", { className: "flex items-center gap-1.5 font-display text-xs font-bold", children: [(0, Ht.jsx)(Xi, { className: "w-3.5 h-3.5 text-rose-300" }), (0, Ht.jsx)("span", { children: "Duel 1 vs 1" })] }), (0, Ht.jsx)("div", { className: "text-[10px] text-slate-400 mt-0.5", children: "2 Pemain · Adu Karakter & Pet" })] })
              ]
            }),
            (0, Ht.jsxs)("button", { type: "button", disabled: _ || isBusyConnecting, onClick: () => handleCreateClick(activeMode), className: "w-full min-h-[44px] rounded-xl ruins-btn-gold disabled:opacity-50 font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 px-3 py-2 cursor-pointer", children: [(0, Ht.jsx)(Xm, { className: "w-4 h-4" }), (0, Ht.jsx)("span", { children: isBusyConnecting ? statusText : isDuel ? "Buat Room Duel 1 vs 1" : "Buat Room Co-op (Maks 3)" })] }),
            (0, Ht.jsxs)("div", {
              className: "pt-2.5 border-t border-slate-800/85 space-y-1.5",
              children: [
                (0, Ht.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    (0, Ht.jsx)("input", {
                      type: "text",
                      value: E,
                      onChange: (O) => C(O.target.value),
                      onBlur: () => { if (cleanJoinCode) C(cleanJoinCode); },
                      onKeyDown: (O) => { if (O.key === "Enter" && !_ && !isBusyConnecting && isJoinCodeValid) handleJoinClick(E); },
                      autoCapitalize: "characters",
                      autoCorrect: "off",
                      spellCheck: false,
                      placeholder: "KODE ROOM / TEMPEL LINK",
                      className: "ruins-input flex-1 font-display tracking-wider uppercase text-xs"
                    }),
                    (0, Ht.jsxs)("button", { type: "button", disabled: _ || isBusyConnecting || !isJoinCodeValid, onClick: () => handleJoinClick(E), className: "min-h-[42px] px-4 py-2 rounded-xl ruins-btn-ghost disabled:opacity-50 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer", children: [(0, Ht.jsx)(Vm, { className: "w-4 h-4 text-emerald-400" }), (0, Ht.jsx)("span", { children: "Gabung" })] })
                  ]
                }),
                E.trim() && E.trim() !== cleanJoinCode && isJoinCodeValid && (0, Ht.jsxs)("div", {
                  className: "text-[10px] text-emerald-300 font-semibold px-1",
                  children: ["Kode terdeteksi: ", (0, Ht.jsx)("span", { className: "font-display tracking-wider", children: cleanJoinCode })]
                })
              ]
            }),
            onCreatePlaceholder && (0, Ht.jsxs)("div", {
              className: "rounded-xl bg-emerald-500/10 border border-emerald-500/35 p-2.5 flex items-center justify-between gap-2.5",
              children: [
                (0, Ht.jsxs)("div", {
                  className: "min-w-0",
                  children: [
                    (0, Ht.jsx)("div", { className: "font-display text-xs font-bold text-emerald-300", children: "Room Uji Lokal (P2)" }),
                    (0, Ht.jsx)("div", { className: "text-[11px] text-slate-300 truncate", children: "Latihan cepat 2 pemain tanpa sinyal" })
                  ]
                }),
                (0, Ht.jsx)("button", { type: "button", onClick: onCreatePlaceholder, className: "min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display text-xs font-bold shrink-0 cursor-pointer", children: "Uji P2" })
              ]
            })
          ]
        })
      ]
    })
    })
  });
}
var No = React, ba = jsxRuntime, s1 = 42;
function n3({ hud: t, uiLayout: e, isEditingUi: a, selectedWidget: n, onWidgetDragStart: i, onMoveInput: o, onAttack: s, onJump: l, onDash: c, onWeaponSkill: u, onSkill: h, onShield: p, onUlti: f }) {
  let m = (0, No.useRef)(null), M = (0, No.useRef)(null), w = (0, No.useRef)({ x: 0, y: 0 }), x = (0, No.useRef)(null), d = (0, No.useRef)(null), g = (0, No.useRef)(s), ptrBtns = (0, No.useRef)(new Map());
  g.current = s;
  let [S, E] = (0, No.useState)({ x: 0, y: 0 }), [C, A] = (0, No.useState)({ x: 0, y: 0 }), [b, _] = (0, No.useState)(false), [activeBtns, setActiveBtns] = (0, No.useState)({});
  let setBtnPressed = (btnId, pressed) => {
    setActiveBtns((prev) => {
      if (!!prev[btnId] === pressed) return prev;
      let next = { ...prev };
      if (pressed) next[btnId] = true;
      else delete next[btnId];
      return next;
    });
  };
  let V = () => {
    if (d.current !== null) ptrBtns.current.delete(d.current);
    d.current = null;
    if (x.current !== null) {
      window.clearInterval(x.current);
      x.current = null;
    }
    setBtnPressed("attack", false);
  };
  if ((0, No.useEffect)(() => () => {
    o(0, 0), V(), ptrBtns.current.clear();
  }, [o]), (0, No.useEffect)(() => {
    if (t.status !== "playing" || a) {
      M.current = null;
      _(false);
      E({ x: 0, y: 0 });
      A({ x: 0, y: 0 });
      o(0, 0);
      V();
      ptrBtns.current.clear();
      setActiveBtns({});
    }
  }, [t.status, a, o]), t.status !== "playing" && !a) return null;
  let te = Sn[t.selectedCharacter] || Sn.ranger, q = Vi[t.equippedWeapon] || Vi.sword, H = t.comboCount >= 3, se = t.mana >= 25, O = t.mana >= 40, Z = H && t.mana >= 60, z = t.mana >= 40, Y = Z ? 60 : 40, ultiCd = Math.ceil(t.ultiCooldownSec || 0), $ = t.ultiCharge >= 100 && ultiCd <= 0;
  let getCfg = (id) => (e && e[id]) || zl[id] || { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true };
  let ie = getCfg("joystick");
  let Se = (ee, Ge) => {
    let nt = ee - w.current.x, rt = Ge - w.current.y, Wt = Math.hypot(nt, rt), Qt = Math.min(Wt, s1), qt = Math.atan2(rt, nt), jt = Math.cos(qt) * Qt, fa = Math.sin(qt) * Qt;
    A({ x: jt, y: fa }), Qt / s1 < 0.08 ? o(0, 0) : o(jt / s1, fa / s1);
  };
  let W = (ee) => {
    if (a) {
      i("joystick", ee);
      return;
    }
    if (ee.preventDefault(), ee.stopPropagation(), M.current !== null) return;
    let Ge = m.current?.getBoundingClientRect();
    if (Ge) {
      let sc = Math.max(0.5, ie.scale);
      let nt = Ge.left + 64 * sc, rt = Ge.bottom - 64 * sc, Wt = Math.max(Ge.left + 44, Math.min(Ge.right - 44, ee.clientX)), Qt = Math.max(Ge.top + 44, Math.min(Ge.bottom - 44, ee.clientY));
      w.current = { x: Wt, y: Qt }, E({ x: (Wt - nt) / sc, y: (Qt - rt) / sc });
    } else w.current = { x: ee.clientX, y: ee.clientY }, E({ x: 0, y: 0 });
    M.current = ee.pointerId, _(true);
    try {
      ee.currentTarget.setPointerCapture(ee.pointerId);
    } catch {
    }
    Se(ee.clientX, ee.clientY);
  };
  let pe = (ee) => {
    a || (ee.stopPropagation(), M.current === ee.pointerId && Se(ee.clientX, ee.clientY));
  };
  let fe = (ee) => {
    if (!a && (ee.stopPropagation(), M.current === ee.pointerId)) {
      M.current = null, _(false), E({ x: 0, y: 0 }), A({ x: 0, y: 0 }), o(0, 0);
      try {
        ee.currentTarget.hasPointerCapture(ee.pointerId) && ee.currentTarget.releasePointerCapture(ee.pointerId);
      } catch {
      }
    }
  };
  let Re = (widgetId, btnKey, actionFn, ev) => {
    if (a) {
      i(widgetId, ev);
      return;
    }
    ev.preventDefault(), ev.stopPropagation();
    ptrBtns.current.set(ev.pointerId, btnKey);
    setBtnPressed(btnKey, true);
    try {
      ev.currentTarget.setPointerCapture(ev.pointerId);
    } catch {
    }
    actionFn();
  };
  let K = (btnKey, ev) => {
    if (a) return;
    ev.stopPropagation();
    if (ptrBtns.current.get(ev.pointerId) === btnKey) ptrBtns.current.delete(ev.pointerId);
    setBtnPressed(btnKey, false);
    try {
      ev.currentTarget.hasPointerCapture(ev.pointerId) && ev.currentTarget.releasePointerCapture(ev.pointerId);
    } catch {
    }
  };
  let Pe = (ee) => {
    if (a) {
      i("btnAttack", ee);
      return;
    }
    ee.preventDefault(), ee.stopPropagation();
    if (d.current !== null && d.current !== ee.pointerId) return;
    d.current = ee.pointerId;
    ptrBtns.current.set(ee.pointerId, "attack");
    setBtnPressed("attack", true);
    try {
      ee.currentTarget.setPointerCapture(ee.pointerId);
    } catch {
    }
    g.current(), x.current !== null && window.clearInterval(x.current), x.current = window.setInterval(() => {
      g.current();
    }, 115);
  };
  let Ue = (ee) => {
    if (a) return;
    if (ee.stopPropagation(), d.current === ee.pointerId) {
      V();
      try {
        ee.currentTarget.hasPointerCapture(ee.pointerId) && ee.currentTarget.releasePointerCapture(ee.pointerId);
      } catch {
      }
    }
  };
  let wrapIcon = (widgetId, anchorClass, labelText, childNode, alwaysVisible = false) => {
    let cfg = getCfg(widgetId);
    if (!cfg.visible && !a && !alwaysVisible) return null;
    let isSel = a && n === widgetId;
    return (0, ba.jsxs)("div", {
      className: `hud-icon-fixed pointer-events-auto ${anchorClass} ${a ? (isSel ? "hud-edit-selected" : "hud-edit-idle") : ""}`,
      style: {
        transformOrigin: "center center",
        transform: `translate3d(${cfg.offsetX}px, ${cfg.offsetY}px, 0) scale(${cfg.scale})`,
        opacity: cfg.visible ? cfg.opacity : a ? 0.35 : 0
      },
      onPointerDown: a ? (ev) => i(widgetId, ev) : void 0,
      children: [
        a && (0, ba.jsx)("span", { className: "hud-edit-tag", children: labelText }),
        childNode
      ]
    }, widgetId);
  };
  return (0, ba.jsxs)("div", {
    className: "fixed inset-0 z-20 pointer-events-none select-none",
    children: [
      (0, ba.jsxs)("div", {
        ref: m,
        className: `hud-icon-fixed hud-anchor-joy touch-joy-zone pointer-events-auto ${a ? (n === "joystick" ? "hud-edit-selected bg-amber-500/10" : "hud-edit-idle bg-cyan-500/5") : ""}`,
        style: { transformOrigin: "bottom left", transform: `translate3d(${ie.offsetX}px, ${ie.offsetY}px, 0) scale(${ie.scale})`, opacity: ie.opacity },
        onPointerDown: W, onPointerMove: pe, onPointerUp: fe, onPointerCancel: fe,
        role: "application", "aria-label": "Joystick arah gerak karakter",
        children: [
          a && (0, ba.jsx)("span", { className: "hud-edit-tag", children: "Joystick" }),
          (0, ba.jsxs)("div", {
            className: `absolute left-[10px] bottom-[10px] touch-joy-ring rounded-full border-2 transition-colors flex items-center justify-center pointer-events-none ${t.rooted ? "bg-emerald-950/75 border-emerald-400/90" : b ? "bg-[#0f131c]/75 border-amber-400/85" : "bg-[#0f131c]/52 border-amber-500/35"}`,
            style: { transform: `translate3d(${S.x}px, ${S.y}px, 0)` },
            children: [
              (0, ba.jsx)("div", { className: "absolute inset-2.5 rounded-full border border-dashed border-amber-300/30 pointer-events-none", "aria-hidden": "true" }),
              (0, ba.jsx)("div", { className: `touch-joy-knob rounded-full border-2 shadow-lg pointer-events-none transition-colors ${b ? "bg-amber-400 border-amber-100" : "bg-slate-200/85 border-white/70"}`, style: { transform: `translate3d(${C.x}px, ${C.y}px, 0)` } })
            ]
          })
        ]
      }),
      wrapIcon("btnAttack", "hud-anchor-atk", "Serang", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: Pe,
        onPointerUp: Ue,
        onPointerCancel: Ue,
        "aria-label": `Serang dengan ${q.name}`,
        className: `relative overflow-hidden touch-btn-atk rounded-full border-2 bg-[#0f131c]/90 text-slate-50 flex flex-col items-center justify-center gap-0.5 font-display text-xs font-bold transition-transform cursor-pointer shadow-lg ${!t.dragonFlightActive && t.attackChainStep === 2 ? "border-cyan-300" : "border-amber-400/90"} ${t.attackCooldownRatio > 0.02 ? "opacity-80" : ""} ${activeBtns.attack ? "touch-btn-pressed border-amber-300" : ""}`,
        children: [
          t.attackCooldownRatio > 0.02 && (0, ba.jsx)("span", { className: "absolute inset-0 bg-amber-500/30 origin-bottom pointer-events-none", style: { transform: `scaleY(${1 - t.attackCooldownRatio})` }, "aria-hidden": "true" }),
          t.dragonFlightActive ? (0, ba.jsx)(Xi, { className: "w-6 h-6 relative z-10 text-rose-400" }) : t.equippedWeapon === "hammer" ? (0, ba.jsx)(Jr, { className: "w-6 h-6 relative z-10", style: { color: q.colorHex } }) : t.equippedWeapon === "staff" ? (0, ba.jsx)(Do, { className: "w-6 h-6 relative z-10", style: { color: q.colorHex } }) : t.equippedWeapon === "bow" ? (0, ba.jsx)(yd, { className: "w-6 h-6 relative z-10", style: { color: q.colorHex } }) : t.equippedWeapon === "trident" ? (0, ba.jsx)(TridentIcon, { className: "w-6 h-6 relative z-10", style: { color: q.colorHex } }) : (0, ba.jsx)(Xi, { className: "w-6 h-6 relative z-10", style: { color: q.colorHex } }),
          (0, ba.jsx)("span", { className: "relative z-10 leading-none text-[11px] whitespace-nowrap", children: t.dragonFlightActive ? "Api" : t.attackChainStep === 2 ? "Finisher" : "Serang" }),
          !t.dragonFlightActive && (0, ba.jsxs)("span", { className: "relative z-10 text-[9px] font-semibold text-slate-300 leading-none tabular-nums", children: [t.attackChainStep + 1, "/3"] })
        ]
      }), true),
      wrapIcon("btnSkill1", "hud-anchor-s1", "Skill 1", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: (ee) => Re("btnSkill1", "weaponSkill", u, ee),
        onPointerUp: (ee) => K("weaponSkill", ee),
        onPointerCancel: (ee) => K("weaponSkill", ee),
        "aria-label": q.weaponSkillName,
        className: `relative overflow-hidden hud-btn-round border-2 bg-[#0f131c]/86 text-slate-100 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-transform cursor-pointer ${se ? "border-slate-500/85" : "border-rose-500/50 opacity-60"} ${t.weaponSkillCooldownRatio > 0.02 ? "opacity-65" : ""} ${activeBtns.weaponSkill ? "touch-btn-pressed" : ""}`,
        children: [
          t.weaponSkillCooldownRatio > 0.02 && (0, ba.jsx)("span", { className: "absolute inset-0 origin-bottom opacity-35 pointer-events-none", style: { backgroundColor: q.colorHex, transform: `scaleY(${1 - t.weaponSkillCooldownRatio})` }, "aria-hidden": "true" }),
          t.equippedWeapon === "hammer" ? (0, ba.jsx)(Jr, { className: "w-4 h-4 relative z-10", style: { color: q.colorHex } }) : t.equippedWeapon === "staff" ? (0, ba.jsx)(Do, { className: "w-4 h-4 relative z-10", style: { color: q.colorHex } }) : t.equippedWeapon === "bow" ? (0, ba.jsx)(yd, { className: "w-4 h-4 relative z-10", style: { color: q.colorHex } }) : t.equippedWeapon === "trident" ? (0, ba.jsx)(TridentIcon, { className: "w-4 h-4 relative z-10", style: { color: q.colorHex } }) : (0, ba.jsx)(Xi, { className: "w-4 h-4 relative z-10", style: { color: q.colorHex } }),
          (0, ba.jsx)("span", { className: "relative z-10 text-[9px] font-bold leading-none", children: "S1" }),
          (0, ba.jsxs)("span", { className: `relative z-10 text-[8px] font-bold leading-none tabular-nums ${se ? "text-sky-300" : "text-rose-300"}`, children: [25, "M"] })
        ]
      })),
      wrapIcon("btnSkill2", "hud-anchor-s2", "Skill 2", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: (ee) => Re("btnSkill2", "skill", h, ee),
        onPointerUp: (ee) => K("skill", ee),
        onPointerCancel: (ee) => K("skill", ee),
        "aria-label": te.skillName,
        className: `relative overflow-hidden hud-btn-round border-2 bg-[#0f131c]/86 text-slate-100 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-transform cursor-pointer ${Z && t.skillCooldownRatio <= 0.02 ? "border-emerald-400" : O ? "border-slate-500/85" : "border-rose-500/50 opacity-60"} ${t.skillCooldownRatio > 0.02 ? "opacity-65" : ""} ${activeBtns.skill ? "touch-btn-pressed" : ""}`,
        children: [
          t.skillCooldownRatio > 0.02 && (0, ba.jsx)("span", { className: "absolute inset-0 origin-bottom opacity-35 pointer-events-none", style: { backgroundColor: te.accentHex, transform: `scaleY(${1 - t.skillCooldownRatio})` }, "aria-hidden": "true" }),
          (0, ba.jsx)(qi, { className: "w-4 h-4 relative z-10", style: { color: te.accentHex } }),
          (0, ba.jsx)("span", { className: "relative z-10 text-[9px] font-bold leading-none", children: Z ? "Combo" : "S2" }),
          (0, ba.jsxs)("span", { className: `relative z-10 text-[8px] font-bold leading-none tabular-nums ${O ? Z ? "text-emerald-300" : "text-sky-300" : "text-rose-300"}`, children: [Y, "M"] })
        ]
      })),
      wrapIcon("btnUlti", "hud-anchor-ulti", "Ulti", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: (ee) => { a ? i("btnUlti", ee) : $ ? Re("btnUlti", "ulti", f, ee) : ee.stopPropagation(); },
        onPointerUp: (ee) => K("ulti", ee),
        onPointerCancel: (ee) => K("ulti", ee),
        "aria-label": `Ulti ${te.ultiName}`,
        className: `relative overflow-hidden hud-btn-ulti border-2 flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-transform cursor-pointer ${$ ? "bg-amber-500 text-slate-950 border-amber-200 shadow-lg" : ultiCd > 0 ? "bg-[#0f131c]/86 text-slate-300 border-slate-500/65 opacity-80" : "bg-[#0f131c]/86 text-slate-200 border-amber-500/45"} ${activeBtns.ulti ? "touch-btn-pressed" : ""}`,
        children: [
          !$ && (0, ba.jsx)("span", { className: `absolute inset-x-0 bottom-0 origin-bottom pointer-events-none ${ultiCd > 0 ? "bg-sky-500/25" : "bg-amber-500/35"}`, style: { height: `${ultiCd > 0 ? Math.max(0, Math.min(100, (1 - (t.ultiCooldownRatio || 0)) * 100)) : Math.max(0, Math.min(100, t.ultiCharge))}%` }, "aria-hidden": "true" }),
          (0, ba.jsx)(Mo, { className: `w-4 h-4 relative z-10 ${$ ? "text-slate-950 fill-slate-950" : ultiCd > 0 ? "text-slate-400" : "text-amber-400"}` }),
          (0, ba.jsx)("span", { className: "relative z-10 tabular-nums leading-none text-[10px]", children: ultiCd > 0 ? `CD ${ultiCd}d` : $ ? "ULTI" : `${Math.floor(t.ultiCharge)}%` })
        ]
      })),
      wrapIcon("btnShield", "hud-anchor-shield", "Perisai", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: (ee) => Re("btnShield", "shield", p, ee),
        onPointerUp: (ee) => K("shield", ee),
        onPointerCancel: (ee) => K("shield", ee),
        "aria-label": "Perisai 5.5 detik berketahanan HP (40 Mana)",
        className: `relative overflow-hidden hud-btn-shield-pill border-2 flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-transform cursor-pointer ${t.aegisShieldActive ? (t.shieldRatio || 0) <= 0.3 ? "bg-rose-500/95 text-slate-950 border-rose-200" : (t.shieldRatio || 0) <= 0.6 ? "bg-orange-400/95 text-slate-950 border-amber-200" : "bg-amber-500/95 text-slate-950 border-amber-200" : z ? t.shieldCooldownRatio > 0.02 ? "bg-[#0f131c]/82 text-slate-300 border-amber-500/45 opacity-75" : "bg-[#0f131c]/90 text-amber-200 border-amber-400/80" : "bg-[#0f131c]/82 text-slate-300 border-rose-500/50 opacity-65"} ${activeBtns.shield ? "touch-btn-pressed" : ""}`,
        children: [
          t.aegisShieldActive && (0, ba.jsx)("span", { className: "absolute inset-x-0 bottom-0 h-1 bg-slate-950/35 pointer-events-none", "aria-hidden": "true", children: (0, ba.jsx)("span", { className: "block h-full bg-white/90 origin-left", style: { transform: `scaleX(${Math.max(0, Math.min(1, t.shieldRatio || 0))})` } }) }),
          t.shieldCooldownRatio > 0.02 && !t.aegisShieldActive && (0, ba.jsx)("span", { className: "absolute inset-0 bg-amber-500/25 origin-bottom pointer-events-none", style: { transform: `scaleY(${1 - t.shieldCooldownRatio})` }, "aria-hidden": "true" }),
          (0, ba.jsxs)("div", { className: "relative z-10 flex items-center gap-1 leading-none", children: [(0, ba.jsx)(Ts, { className: `w-3.5 h-3.5 ${t.aegisShieldActive ? "text-slate-950" : "text-amber-300"}` }), (0, ba.jsx)("span", { className: "tabular-nums whitespace-nowrap text-[10px]", children: t.aegisShieldActive ? `${Math.ceil(t.aegisSecondsLeft)}d` : "Perisai" })] }),
          (0, ba.jsx)("span", { className: `relative z-10 text-[8px] font-bold leading-none tabular-nums ${t.aegisShieldActive ? "text-slate-950" : z ? "text-sky-300" : "text-rose-300"}`, children: t.aegisShieldActive ? `${t.shieldHp || 0} HP` : "40M" })
        ]
      })),
      wrapIcon("btnDash", "hud-anchor-dash", "Dash", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: (ee) => Re("btnDash", "dash", c, ee),
        onPointerUp: (ee) => K("dash", ee),
        onPointerCancel: (ee) => K("dash", ee),
        "aria-label": "Dash",
        className: `relative overflow-hidden hud-btn-round border-2 bg-[#0f131c]/86 text-slate-100 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-transform cursor-pointer ${t.rooted ? "border-emerald-500/75 opacity-60" : "border-slate-500/85"} ${t.dashCooldownRatio > 0.02 ? "opacity-65" : ""} ${activeBtns.dash ? "touch-btn-pressed" : ""}`,
        children: [
          t.dashCooldownRatio > 0.02 && (0, ba.jsx)("span", { className: "absolute inset-0 bg-cyan-500/25 origin-bottom pointer-events-none", style: { transform: `scaleY(${1 - t.dashCooldownRatio})` }, "aria-hidden": "true" }),
          (0, ba.jsx)(Kl, { className: "w-4 h-4 text-cyan-400 relative z-10" }),
          (0, ba.jsx)("span", { className: "relative z-10 text-[9px] font-bold leading-none", children: "Dash" })
        ]
      })),
      wrapIcon("btnJump", "hud-anchor-jump", "Lompat", (0, ba.jsxs)("button", {
        type: "button",
        onPointerDown: (ee) => Re("btnJump", "jump", l, ee),
        onPointerUp: (ee) => K("jump", ee),
        onPointerCancel: (ee) => K("jump", ee),
        "aria-label": "Lompat",
        className: `hud-btn-round border-2 border-slate-500/85 bg-[#0f131c]/86 text-slate-100 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-transform cursor-pointer ${activeBtns.jump ? "touch-btn-pressed" : ""}`,
        children: [
          (0, ba.jsx)(Fl, { className: "w-4 h-4 text-emerald-400" }),
          (0, ba.jsx)("span", { className: "text-[9px] font-bold leading-none", children: t.dragonFlightActive || t.witchFlightActive ? "Naik" : "Lompat" })
        ]
      }))
    ]
  });
}
var l1 = React, Zs = React, xr = jsxRuntime;
function r1({ mode: t, characterId: e, weaponId: a, petId: n, graphicsQuality: gq = "medium", heightClass: i = "h-44 sm:h-48", equipmentVisuals: eqVis = null }) {
  let o = (0, Zs.useRef)(null), [s, l] = (0, Zs.useState)(false), c = (0, Zs.useRef)(t), u = (0, Zs.useRef)(e), h = (0, Zs.useRef)(a), p = (0, Zs.useRef)(n), qRef = (0, Zs.useRef)(gq), eqRef = (0, Zs.useRef)(eqVis);
  c.current = t, u.current = e, h.current = a, p.current = n, qRef.current = gq, eqRef.current = eqVis;
  let f = (0, Zs.useRef)(null), m = () => {
    let w = f.current;
    if (!w) return;
    let x = c.current, d = u.current, g = h.current, S = p.current;
    w.hero.root.visible = x === "character", w.weaponStage.visible = x === "weapon", Lm(w.hero, d, null, eqRef.current), Object.keys(w.hero.weaponMeshes).forEach((C) => {
      w.hero.weaponMeshes[C].visible = C === g;
    }), syncWeaponAugmentPlacement(w.hero, g), Object.keys(w.weaponModels).forEach((C) => {
      w.weaponModels[C].visible = C === g;
    }), jy(w.pet, S), w.pet.root.visible = x === "pet" && S !== "none" && Boolean(di[S]);
    let E = x === "character" ? (Sn[d]?.accentHex || "#10b981") : x === "weapon" ? (Vi[g]?.colorHex || "#38bdf8") : (di[S]?.accentHex || "#64748b");
    w.ringMat.color.set(E), w.rimLight.color.set(E);
  };
  (0, Zs.useEffect)(() => {
    m();
  }, [t, e, a, n, eqVis]), (0, Zs.useEffect)(() => {
    let w = o.current;
    if (!w) return;
    let x, d = false;
    let _isCoarse = typeof window < "u" && (typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches || (typeof navigator < "u" && navigator.maxTouchPoints > 0 && window.innerWidth < 1024));
    try {
      let y = document.createElement("canvas").getContext("webgl2");
      if (y) {
        let re = y.getExtension("WEBGL_debug_renderer_info"), ve = re ? String(y.getParameter(re.UNMASKED_RENDERER_WEBGL)) : "";
        d = /SwiftShader|llvmpipe|Software|Microsoft Basic Render/i.test(ve), y.getExtension("WEBGL_lose_context")?.loseContext();
      }
      x = new oh({ antialias: !d && !_isCoarse && qRef.current !== "low", alpha: true, powerPreference: "low-power" });
    } catch {
      l(true);
      return;
    }
    let _dprCap = d || qRef.current === "low" ? 1.0 : _isCoarse ? 1.25 : 1.5;
    x.setPixelRatio(Math.min(window.devicePixelRatio || 1, _dprCap));
    let _useSh = false, g = Math.max(180, w.clientWidth), S = Math.max(140, w.clientHeight);
    x.setSize(g, S), x.toneMapping = nd, x.toneMappingExposure = 1.08, x.outputColorSpace = ci, x.shadowMap.enabled = _useSh, x.shadowMap.type = Qf, x.domElement.classList.add("preview-canvas-3d"), x.domElement.style.width = "100%", x.domElement.style.height = "100%", x.domElement.style.display = "block", x.domElement.style.touchAction = "pan-y", w.appendChild(x.domElement);
    let E = new Pl(), C = new au(x), _rEnv = new lh(), A = C.fromScene(_rEnv, 0.04).texture;
    _rEnv.dispose(), E.environment = A, E.environmentIntensity = 0.72, C.dispose();
    let b = new Gi(36, g / S, 0.1, 40);
    b.position.set(0, 1.75, 4.15), b.lookAt(0, 0.92, 0);
    let _ = new ed(12248829, 1976635, 0.55);
    E.add(_);
    let N = new qr(16776171, 2.2);
    N.position.set(3.2, 5.2, 4.4), N.castShadow = _useSh, N.shadow.mapSize.set(512, 512), N.shadow.bias = -1e-3, E.add(N);
    let k = new qr(9684477, 0.95);
    k.position.set(-4, 2.6, 2.5), E.add(k);
    let V = new qr(3462041, 1.55);
    V.position.set(0.4, 3.2, -4.5), E.add(V);
    let te = new Ne();
    E.add(te);
    let q = new T(new kt(1.18, 1.36, 0.22, 32), new qe({ color: 1976635, roughness: 0.52, metalness: 0.45 }));
    q.position.y = 0, q.receiveShadow = !d, te.add(q);
    let H = new sa({ color: 3462041, transparent: true, opacity: 0.85 }), se = new T(new ln(1.16, 0.028, 10, 36), H);
    se.rotation.x = Math.PI / 2, se.position.y = 0.115, te.add(se);
    let O = new T(new Es(0.95, 28), new sa({ color: 132631, transparent: true, opacity: 0.45, depthWrite: false }));
    O.rotation.x = -Math.PI / 2, O.position.y = 0.116, te.add(O);
    let Z = new Ne();
    Z.position.y = 0.12, te.add(Z);
    let z = Am(d, u.current);
    z.root.scale.setScalar(1.06), Z.add(z.root);
    let Y = new Ne();
    Y.position.set(0, 0.88, 0), Z.add(Y);
    let $ = new qe({ color: 7028262, roughness: 0.72, metalness: 0.1 }), ie = new qe({ color: 16498468, roughness: 0.22, metalness: 0.88 }), de = new Ne(), Se = new T(new kt(0.05, 0.055, 0.34, 10), $);
    Se.position.y = -0.58;
    let W = new T(new Ma(0.085, 0), ie);
    W.position.y = -0.78;
    let pe = new T(new We(0.46, 0.075, 0.095), ie);
    pe.position.y = -0.38;
    let fe = new T(new We(0.115, 1.28, 0.042), new Ho({ color: 14742270, emissive: 959977, emissiveIntensity: 0.75, metalness: 0.84, roughness: 0.14, clearcoat: 0.9 }));
    fe.position.y = 0.28;
    let Re = new T(new Ut(0.068, 0.22, 4), new Ho({ color: 14742270, emissive: 3718648, emissiveIntensity: 0.85, metalness: 0.85, roughness: 0.15 }));
    Re.position.y = 1.03, Re.rotation.y = Math.PI / 4, de.add(Se, W, pe, fe, Re), de.rotation.z = -0.38, Y.add(de);
    let K = new Ne(), Pe = new T(new kt(0.055, 0.062, 1.48, 10), $);
    Pe.position.y = -0.14;
    let Ue = new T(new kt(0.08, 0.06, 0.12, 10), ie);
    Ue.position.y = -0.88;
    let ee = new T(new We(0.76, 0.44, 0.44), new qe({ color: 4674921, metalness: 0.86, roughness: 0.26 }));
    ee.position.y = 0.56;
    let Ge = new T(new We(0.84, 0.24, 0.26), new qe({ color: 16096779, emissive: 14251782, emissiveIntensity: 0.72, metalness: 0.75, roughness: 0.2 }));
    Ge.position.y = 0.56, K.add(Pe, Ue, ee, Ge), K.rotation.z = -0.34, Y.add(K);
    let nt = new Ne(), rt = new T(new kt(0.048, 0.056, 1.56, 10), $);
    rt.position.y = -0.18;
    let Wt = new T(new ln(0.24, 0.04, 10, 26), ie);
    Wt.position.y = 0.76;
    let Qt = new T(new Ma(0.17, 0), new Ho({ color: 15324671, emissive: 11032055, emissiveIntensity: 1.15, roughness: 0.1, clearcoat: 1 }));
    Qt.position.y = 0.76, nt.add(rt, Wt, Qt), nt.rotation.z = -0.32, Y.add(nt);
    let qt = new Ne(), jt = new qe({ color: 8138002, roughness: 0.5, metalness: 0.14 }), fa = new qe({ color: 1096065, emissive: 366185, emissiveIntensity: 0.65, roughness: 0.22, metalness: 0.45 }), at = new T(new kt(0.055, 0.055, 0.46, 10), $);
    at.position.x = 0.24;
    let ze = new T(new We(0.14, 0.08, 0.14), ie);
    ze.position.set(0.3, 0.06, 0);
    let Be = new kt(0.032, 0.048, 0.62, 8), ha = new T(Be, jt);
    ha.position.set(0.11, 0.46, 0), ha.rotation.z = 0.44;
    let ae = new T(Be, jt);
    ae.position.set(0.11, -0.46, 0), ae.rotation.z = -0.44;
    let Ca = new kt(0.02, 0.032, 0.3, 7), ga = new T(Ca, ie);
    ga.position.set(-0.08, 0.79, 0), ga.rotation.z = 0.88;
    let ra = new T(Ca, ie);
    ra.position.set(-0.08, -0.79, 0), ra.rotation.z = -0.88;
    let Ze = new Ma(0.056, 0), Nt = new T(Ze, fa);
    Nt.position.set(-0.18, 0.89, 0);
    let It = new T(Ze, fa);
    It.position.set(-0.18, -0.89, 0);
    let zt = new T(new kt(0.012, 0.012, 1.78, 6), new qe({ color: 14870768, emissive: 10090212, emissiveIntensity: 0.4 }));
    zt.position.set(-0.18, 0, 0);
    let I = new T(new kt(0.02, 0.02, 1.24, 7), jt);
    I.rotation.z = Math.PI / 2, I.position.set(0.28, 0.04, 0);
    let R = new T(new Ut(0.058, 0.2, 4), new qe({ color: 14870768, emissive: 3462041, emissiveIntensity: 0.75, metalness: 0.88, roughness: 0.16 }));
    R.rotation.z = -Math.PI / 2, R.position.set(0.96, 0.04, 0);
    let me = new T(new We(0.22, 0.11, 0.014), fa);
    me.position.set(-0.24, 0.04, 0), qt.add(at, ze, ha, ae, ga, ra, Nt, It, zt, I, R, me), qt.rotation.z = 0.24, Y.add(qt);
    let trM = new Ne(), trShaftMat = new qe({ color: 678079, roughness: 0.34, metalness: 0.65 }), trProngMat = new Ho({ color: 11269118, emissive: 440020, emissiveIntensity: 0.88, metalness: 0.86, roughness: 0.14, clearcoat: 0.9 });
    let trShaft = new T(new kt(0.042, 0.048, 1.54, 10), trShaftMat);
    trShaft.position.y = -0.18;
    let trPommel = new T(new Ma(0.072, 0), ie);
    trPommel.position.y = -0.96;
    let trGuard = new T(new We(0.56, 0.07, 0.08), ie);
    trGuard.position.y = 0.54;
    let trGem = new T(new Ma(0.088, 0), trProngMat);
    trGem.position.set(0, 0.56, 0.045);
    let trCenter = new T(new Ut(0.064, 0.62, 4), trProngMat);
    trCenter.position.y = 0.88, trCenter.rotation.y = Math.PI / 4;
    let trSideGeo = new Ut(0.048, 0.44, 4);
    let trLeft = new T(trSideGeo, trProngMat);
    trLeft.position.set(-0.26, 0.78, 0), trLeft.rotation.z = 0.2;
    let trRight = new T(trSideGeo, trProngMat);
    trRight.position.set(0.26, 0.78, 0), trRight.rotation.z = -0.2;
    let trRingL = new T(new kt(0.032, 0.038, 0.2, 8), ie);
    trRingL.position.set(-0.24, 0.59, 0), trRingL.rotation.z = 0.28;
    let trRingR = new T(new kt(0.032, 0.038, 0.2, 8), ie);
    trRingR.position.set(0.24, 0.59, 0), trRingR.rotation.z = -0.28;
    trM.add(trShaft, trPommel, trGuard, trGem, trCenter, trLeft, trRight, trRingL, trRingR), trM.rotation.z = -0.34, Y.add(trM);
    let ot = { sword: de, hammer: K, staff: nt, bow: qt, trident: trM }, He = Zy(d, p.current);
    He.root.scale.setScalar(2.05), He.root.position.set(0, 0.92, 0), Z.add(He.root), f.current = { hero: z, pet: He, weaponStage: Y, weaponModels: ot, ringMat: H, rimLight: V }, m();
    let ht = false, xt = 0, ytStart = 0, dragAxis = null, ke = 0.35, Ae = 0, yt = (Yt) => {
      ht = true, xt = Yt.clientX, ytStart = Yt.clientY, dragAxis = null, Ae = 1.6;
    }, X = (Yt) => {
      if (!ht) return;
      let dx = Yt.clientX - xt, dy = Yt.clientY - ytStart;
      if (!dragAxis) {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
          dragAxis = "y", ht = false;
          return;
        }
        if (Math.abs(dx) > 5) dragAxis = "x";
        else return;
      }
      if (dragAxis !== "x") return;
      xt = Yt.clientX, ke += dx * 0.012, Ae = 1.6;
    }, ne = () => {
      ht = false, dragAxis = null;
    };
    x.domElement.addEventListener("pointerdown", yt), x.domElement.addEventListener("pointermove", X), x.domElement.addEventListener("pointerup", ne), x.domElement.addEventListener("pointercancel", ne);
    let ue = () => {
      let Yt = Math.max(180, w.clientWidth), y = Math.max(140, w.clientHeight);
      b.aspect = Yt / y, b.updateProjectionMatrix(), x.setSize(Yt, y);
    }, $e = typeof ResizeObserver < "u" ? new ResizeObserver(ue) : null;
    $e?.observe(w);
    let Ve = false, he = 0, At = performance.now(), Ft = 0, lt = (Yt) => {
      let y = x.getContext(), re = y.fenceSync(37143, 0);
      if (!re) {
        he = window.setTimeout(Yt, 16);
        return;
      }
      let ve = () => {
        if (Ve) return;
        let xe = y.clientWaitSync(re, 0, 0);
        xe === 37146 || xe === 37148 ? (y.deleteSync(re), Yt()) : he = window.setTimeout(ve, 8);
      };
      he = window.setTimeout(ve, 8);
    };
    let _prevLast = 0, _onPrevVis = () => {
      if (Ve) return;
      if (document.hidden) {
        cancelAnimationFrame(he);
        clearTimeout(he);
        he = 0;
      } else if (!he) {
        At = performance.now();
        _prevLast = At;
        aa();
      }
    };
    document.addEventListener("visibilitychange", _onPrevVis);
    let aa = () => {
      if (Ve) {
        he = 0;
        return;
      }
      if (typeof document < "u" && document.hidden) {
        he = 0;
        return;
      }
      let Yt = performance.now();
      if (!d && !ht) {
        let minStep = qRef.current === "low" ? 42 : _isCoarse ? 34 : 24;
        if (Yt - _prevLast < minStep) {
          he = requestAnimationFrame(aa);
          return;
        }
        _prevLast = Yt;
      }
      let y = Math.min(0.05, Math.max(1e-3, (Yt - At) / 1e3));
      At = Yt, Ft += y, ht || (Ae > 0 ? Ae = Math.max(0, Ae - y) : ke += y * 0.65), Z.rotation.y = ke;
      let re = c.current;
      if (re === "character") {
        b.position.set(0, 1.55, 3.85), b.lookAt(0, 0.98, 0), z.bodyGroup.position.y = Math.sin(Ft * 2.3) * 0.025, z.capeMesh.rotation.x = 0.22 + Math.sin(Ft * 2.5) * 0.04;
        if (z.aquosTailGroup && z.aquosTailGroup.visible) {
          z.aquosTailGroup.rotation.x = 0.28 + Math.sin(Ft * 2.8) * 0.07;
          z.aquosTailGroup.rotation.y = Math.sin(Ft * 2.2) * 0.14;
          if (z.aquosTailMidPivot) {
            z.aquosTailMidPivot.rotation.x = 0.18 + Math.sin(Ft * 2.8 - 0.8) * 0.12;
            z.aquosTailMidPivot.rotation.y = Math.sin(Ft * 2.2 - 0.7) * 0.18;
          }
        }
        if (z.artifactSocket && z.artifactSocket.visible) {
          z.artifactSocket.rotation.y = Ft * 1.65;
        }
        if (z.weaponAugmentVariants?.astral_ring?.visible) {
          z.weaponAugmentVariants.astral_ring.rotation.y = Ft * 2.4;
        }
        let ve = h.current === "bow" ? -0.72 : h.current === "trident" ? -0.58 : -0.45;
        z.rightArmPivot.rotation.x = ve + Math.sin(Ft * 2.1) * 0.04, z.leftArmPivot.rotation.x = -0.25 - Math.sin(Ft * 2.1) * 0.04;
      } else if (re === "weapon") b.position.set(0, 1.35, 3.35), b.lookAt(0, 0.92, 0), Y.position.y = 0.92 + Math.sin(Ft * 2.8) * 0.07, Qt.rotation.y += y * 2.2;
      else {
        b.position.set(0, 1.35, 3.35), b.lookAt(0, 0.92, 0), He.root.position.y = 0.92 + Math.sin(Ft * 3.2) * 0.1;
        if (p.current === "tiger_shark") {
          He.bodyGroup.rotation.z = Math.sin(Ft * 3.4) * 0.06;
          if (He.sharkTailPivot) He.sharkTailPivot.rotation.y = Math.sin(Ft * 6.8) * 0.34;
          let sg = Math.sin(Ft * 4.4) * 0.12;
          if (He.sharkLeftFinPivot) He.sharkLeftFinPivot.rotation.z = sg;
          if (He.sharkRightFinPivot) He.sharkRightFinPivot.rotation.z = -sg;
          if (He.sharkJawPivot) He.sharkJawPivot.rotation.x = 0.06 + Math.max(0, Math.sin(Ft * 2.2)) * 0.18;
        } else {
          He.bodyGroup.rotation.z = 0;
          let ve = Math.sin(Ft * 9.5) * 0.42;
          He.leftWingPivot.rotation.z = ve, He.rightWingPivot.rotation.z = -ve;
          let xe = Math.sin(Ft * 12.5) * 0.56;
          He.batLeftWingPivot.rotation.z = xe, He.batRightWingPivot.rotation.z = -xe;
          let dg = Math.sin(Ft * 8.2) * 0.48;
          He.dragonLeftWingPivot && (He.dragonLeftWingPivot.rotation.z = dg), He.dragonRightWingPivot && (He.dragonRightWingPivot.rotation.z = -dg), He.haloRing.rotation.z += y * 2.2;
        }
      }
      x.render(E, b), d ? lt(aa) : he = requestAnimationFrame(aa);
    };
    return aa(), () => {
      Ve = true, cancelAnimationFrame(he), clearTimeout(he), he = 0, document.removeEventListener("visibilitychange", _onPrevVis), $e?.disconnect(), x.domElement.removeEventListener("pointerdown", yt), x.domElement.removeEventListener("pointermove", X), x.domElement.removeEventListener("pointerup", ne), x.domElement.removeEventListener("pointercancel", ne), E.traverse((Yt) => {
        (Yt instanceof T || Yt instanceof ui) && (!Yt.geometry?.userData?.shared && Yt.geometry?.dispose(), (Array.isArray(Yt.material) ? Yt.material : [Yt.material]).forEach((re) => {
          re && !re.userData?.shared && (!re.map?.userData?.shared && re.map?.dispose(), re.dispose());
        }));
      }), A.dispose(), x.dispose(), f.current = null, x.domElement.parentElement === w && w.removeChild(x.domElement);
    };
  }, []);
  let M = t === "character" ? (Sn[e]?.name || "Ksatria") : t === "weapon" ? (Vi[a]?.name || "Pedang") : (n === "none" ? "Tanpa Pet" : (di[n]?.name || "Pet"));
  return s ? (0, xr.jsxs)("div", { className: `relative w-full ${i} rounded-xl border border-white/15 bg-slate-900/90 flex flex-col items-center justify-center gap-2 overflow-hidden`, children: [t === "character" ? (0, xr.jsx)(a1, { id: e, className: "w-24 h-24" }) : t === "weapon" ? (0, xr.jsx)(n1, { id: a, className: "w-24 h-24" }) : (0, xr.jsx)(i1, { id: n, className: "w-24 h-24" }), (0, xr.jsx)("span", { className: "text-xs font-bold text-slate-200", children: M })] }) : (0, xr.jsxs)("div", { className: `relative w-full ${i} rounded-xl border border-white/15 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,0.16),rgba(15,23,42,0.92))] overflow-hidden select-none`, children: [(0, xr.jsx)("div", { ref: o, className: "w-full h-full cursor-grab active:cursor-grabbing", "aria-label": `Pratinjau 3D ${M}` }), (0, xr.jsx)("div", { className: "pointer-events-none absolute top-2 left-2.5 px-2 py-0.5 rounded-md bg-slate-950/75 border border-white/15 text-[10px] font-semibold text-slate-200", children: "Pratinjau 3D" }), (0, xr.jsx)("div", { className: "pointer-events-none absolute bottom-2 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/70 border border-white/10 text-[10px] text-slate-300", children: "Geser untuk putar" })] });
}
var U = jsxRuntime;
function i3(t) {
  let e = Math.max(0, Math.floor(t)), a = Math.floor(e / 60), n = e % 60;
  return `${String(a).padStart(2, "0")}:${String(n).padStart(2, "0")}`;
}
var uU = ["ranger", "paladin", "mage", "dragon_tamer", "bulwark", "acrobat", "aquos"], dU = ["sword", "hammer", "staff", "bow", "trident"], fU = ["ember_fox", "frost_owl", "emerald_wisp", "shadow_bat", "baby_dragon", "tiger_shark"];
function o3({ selectedCharacter: t, selectedPet: e, selectedLevel: a, equippedWeapon: n, vaelUltiMode: i, completedLevels: o, bestTimesByLevel: s, progression: l, armory, equipMods, graphicsQuality: c, cameraSensitivity: camSens = 1, muted: u, isFullscreen: h, eventBanner = null, playerName = "Petualang", profileReady = true, selectedMode = "solo", unclaimedMissionsCount = 0, achievementBadges = [], onSavePlayerName, onSelectMode, onSelectCharacter: p, onSelectPet: f, onSelectLevel: m, onSelectWeapon: M, onSelectVaelUltiMode: w, onChangeGraphicsQuality: x, onChangeCameraSensitivity: onCamSens, onOpenCoopLobby: d, onStartGame: g, onOpenEquipmentModal: onOpenEq, onOpenShopModal: onOpenSh, onOpenUpgradeModal: S, onOpenMissionsModal, onOpenBackupModal, onOpenUiEditor: E, onToggleMute: C, onToggleFullscreen: A }) {
  let [showModePrep, setShowModePrep] = (0, l1.useState)(false);
  let [showProfileModal, setShowProfileModal] = (0, l1.useState)(false);
  let [showSettings, setShowSettings] = (0, l1.useState)(false);
  let [nameDraft, setNameDraft] = (0, l1.useState)(playerName || "");
  let [activeChapterId, setActiveChapterId] = (0, l1.useState)(() => {
    let ch = Yy.find((it) => it.levelIds.includes(a));
    return ch ? ch.id : Yy[0].id;
  });
  let [V, te] = (0, l1.useState)(false);
  (0, l1.useEffect)(() => {
    setNameDraft(playerName || "");
  }, [playerName]);
  (0, l1.useEffect)(() => {
    let ch = getChapterByLevel(a);
    if (ch && ch.id !== activeChapterId) setActiveChapterId(ch.id);
  }, [a]);
  let H = Sn[t] || Sn.ranger, se = l.characters[t] || { level: 1, xp: 0, points: 0 }, Z = Vi[n] || Vi.sword, z = e === "none" ? { id: "none", name: "Tanpa Pet", role: "Dilepas", accentHex: "#94a3b8" } : (di[e] || di.ember_fox), ie = cn[a], de = s[a];
  let W = Object.values(l.characters).reduce((K, Pe) => K + Pe.points, 0) + Object.values(l.pets).reduce((K, Pe) => K + Pe.points, 0);
  let pe = typeof window < "u" && window.location.protocol === "file:";
  let camSensVal = typeof camSens == "number" && Number.isFinite(camSens) ? camSens : 1;
  let shardCount = armory?.relicShards ?? 0;
  let activeChapter = Yy.find((it) => it.id === activeChapterId) ?? Yy[0];
  let submitName = (ev) => {
    ev && ev.preventDefault();
    onSavePlayerName && onSavePlayerName(nameDraft);
    setShowProfileModal(false);
  };
  let triggerPrimaryPlay = () => {
    setShowSettings(false);
    if (selectedMode === "mabar" && !pe) {
      d && d();
      return;
    }
    g && g();
  };
  let fe = () => {
    if (V) return;
    te(true);
    let doc = document, win = window;
    try {
      window.parent && window.parent !== window && window.parent.document && (doc = window.parent.document, win = window.parent);
    } catch {
    }
    try {
      let hc = document.head.cloneNode(true);
      hc.querySelectorAll("script").forEach((s2) => s2.remove());
      let ms = "";
      for (let i2 = 0; i2 < document.scripts.length; i2++) {
        let sc = document.scripts[i2];
        !sc.src && sc.textContent && sc.textContent.length > ms.length && (ms = sc.textContent);
      }
      let out = ms.length >= 5e4 ? '<!doctype html>\n<html lang="id">\n<head>\n' + hc.innerHTML + '\n</head>\n<body>\n<div id="root"></div>\n<script>' + ms + "<\/script>\n</body>\n</html>" : "";
      if (out) {
        let Pe = new win.Blob([out], { type: "text/html;charset=utf-8" }), Ue = win.URL.createObjectURL(Pe), ee = doc.createElement("a");
        ee.href = Ue, ee.download = "ekspedisi-relik-3d.html", ee.rel = "noopener", ee.style.display = "none", doc.body.appendChild(ee), ee.click(), ee.remove(), win.setTimeout(() => win.URL.revokeObjectURL(Ue), 15e3);
      } else {
        let ee = doc.createElement("a");
        ee.href = window.location.href.split("#")[0], ee.download = "ekspedisi-relik-3d.html", ee.rel = "noopener", ee.style.display = "none", doc.body.appendChild(ee), ee.click(), ee.remove();
      }
    } catch {
      try {
        let ee = doc.createElement("a");
        ee.href = window.location.href.split("#")[0], ee.download = "ekspedisi-relik-3d.html", ee.rel = "noopener", ee.style.display = "none", doc.body.appendChild(ee), ee.click(), ee.remove();
      } catch {
      }
    } finally {
      window.setTimeout(() => te(false), 400);
    }
  };
  let isEntryGate = !profileReady || showProfileModal;
  return (0, U.jsxs)("div", {
    className: "lobby-shell",
    children: [
      (0, U.jsx)("div", { className: "lobby-vignette", "aria-hidden": "true" }),
      !isEntryGate && !showModePrep && (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsxs)("div", {
            className: "lobby-tl",
            children: [
              (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  setShowProfileModal(true);
                },
                className: "lobby-card lobby-profile-btn",
                title: "Ubah nama pemain",
                children: [
                  (0, U.jsx)("div", {
                    className: "lobby-avatar",
                    style: { borderColor: H.accentHex },
                    children: (0, U.jsx)(a1, { id: t, className: "w-full h-full" })
                  }),
                  (0, U.jsxs)("div", {
                    className: "min-w-0",
                    children: [
                      (0, U.jsx)("div", { className: "font-display text-xs sm:text-sm font-bold text-slate-50 truncate", children: playerName || "Petualang" }),
                      (0, U.jsxs)("div", { className: "text-[10px] text-amber-200/85 truncate tabular-nums", children: [H.name, " Lv.", se.level, " \xB7 ", getHeroCoopRole(t).shortLabel, " \xB7 ", Z.name.split(" ")[0]] })
                    ]
                  })
                ]
              }),
              (0, U.jsx)("div", {
                className: "hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/65 border border-amber-500/20 text-[10px] font-bold uppercase tracking-wider text-amber-300/90",
                children: (0, U.jsx)("span", { className: "font-ruins", children: "Ekspedisi Relik 3D" })
              })
            ]
          }),
          (0, U.jsxs)("div", {
            className: "lobby-tr",
            children: [
              (0, U.jsxs)("button", {
                type: "button",
                onClick: () => onOpenSh && onOpenSh("character"),
                className: "lobby-card lobby-currency cursor-pointer",
                title: "Diamond",
                children: [
                  (0, U.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }),
                  (0, U.jsx)("span", { className: "text-amber-200", children: formatShards(shardCount) })
                ]
              }),
              (0, U.jsxs)("button", {
                type: "button",
                onClick: S,
                className: "lobby-card lobby-currency cursor-pointer",
                title: "Kristal Aether",
                children: [
                  (0, U.jsx)(qi, { className: "w-3.5 h-3.5 text-cyan-300 shrink-0" }),
                  (0, U.jsx)("span", { className: "text-cyan-200", children: formatShards(l.aetherCrystals) })
                ]
              }),
              (0, U.jsxs)("button", {
                type: "button",
                onClick: A,
                "aria-label": h ? "Keluar dari layar penuh" : "Aktifkan layar penuh",
                "aria-pressed": Boolean(h),
                title: h ? "Keluar Layar Penuh" : "Full Screen",
                className: `lobby-card lobby-fs-btn ${h ? "border-amber-400/75 text-amber-200" : ""}`,
                children: [
                  h ? (0, U.jsx)(Xl, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }) : (0, U.jsx)(ql, { className: "w-3.5 h-3.5 text-cyan-300 shrink-0" }),
                  (0, U.jsx)("span", { className: "lobby-fs-label", children: h ? "Normal" : "Full" })
                ]
              }),
              (0, U.jsx)("button", {
                type: "button",
                onClick: C,
                "aria-label": u ? "Aktifkan suara" : "Bisukan suara",
                className: "lobby-icon-btn",
                children: u ? (0, U.jsx)(lu, { className: "w-4 h-4 text-slate-400" }) : (0, U.jsx)(ru, { className: "w-4 h-4 text-amber-300" })
              }),
              (0, U.jsx)("button", {
                type: "button",
                onClick: E,
                "aria-label": "Atur tata letak HUD",
                title: "Atur HUD",
                className: "lobby-icon-btn",
                children: (0, U.jsx)(qm, { className: "w-4 h-4 text-cyan-300" })
              }),
              (0, U.jsx)("button", {
                type: "button",
                onClick: () => setShowSettings((prev) => !prev),
                "aria-label": "Pengaturan",
                title: "Pengaturan",
                className: `lobby-icon-btn ${showSettings ? "border-amber-400 text-amber-200" : ""}`,
                children: (0, U.jsx)(md, { className: "w-4 h-4" })
              })
            ]
          }),
          showSettings && (0, U.jsxs)("div", {
            className: "lobby-settings-menu scroll-touch z-40 pointer-events-auto w-64 rounded-2xl ruins-panel p-3 space-y-2.5",
            onPointerDown: (ev) => ev.stopPropagation(),
            children: [
              (0, U.jsxs)("div", {
                className: "flex items-center justify-between border-b border-slate-800/80 pb-1.5",
                children: [
                  (0, U.jsx)("span", { className: "font-display text-xs font-bold text-amber-200", children: "Pengaturan" }),
                  (0, U.jsx)("button", { type: "button", onClick: () => setShowSettings(false), className: "w-7 h-7 flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer", children: (0, U.jsx)(xd, { className: "w-3.5 h-3.5 text-slate-300" }) })
                ]
              }),
              onCamSens && (0, U.jsxs)("div", {
                className: "space-y-1",
                children: [
                  (0, U.jsxs)("div", {
                    className: "flex items-center justify-between text-[11px]",
                    children: [
                      (0, U.jsx)("span", { className: "text-slate-300", children: "Kamera" }),
                      (0, U.jsxs)("span", { className: "font-bold text-amber-300 tabular-nums", children: [camSensVal.toFixed(2), "x"] })
                    ]
                  }),
                  (0, U.jsx)("input", { type: "range", min: 0.5, max: 1.8, step: 0.05, value: camSensVal, "aria-label": "Sensitivitas kamera", onChange: (K) => onCamSens(Number(K.target.value)), className: "w-full ruins-slider" })
                ]
              }),
              (0, U.jsxs)("div", {
                className: "space-y-1 text-[11px]",
                children: [
                  (0, U.jsxs)("div", {
                    className: "flex items-center justify-between gap-2",
                    children: [
                      (0, U.jsx)("span", { className: "text-slate-300", children: "Grafis" }),
                      (0, U.jsx)("div", {
                        className: "grid grid-cols-3 gap-1",
                        children: ["low", "medium", "high"].map((K) => (0, U.jsx)("button", {
                          type: "button",
                          onClick: () => x(K),
                          className: `px-2 py-1 rounded-md text-[10px] font-bold cursor-pointer ${c === K ? "bg-amber-400 text-slate-950" : "ruins-btn-ghost"}`,
                          children: K === "low" ? "Hemat" : K === "medium" ? "Normal" : "Tinggi"
                        }, K))
                      })
                    ]
                  }),
                  (0, U.jsx)("div", {
                    className: "text-[10px] text-slate-400 text-right",
                    children: c === "low" ? "Hemat baterai & anti-panas (36 FPS HP)" : c === "medium" ? "Seimbang (maks 60 FPS)" : "Detail penuh & bayangan dinamis"
                  })
                ]
              }),
              (0, U.jsxs)("div", {
                className: "grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-800/80",
                children: [
                  (0, U.jsxs)("button", {
                    type: "button",
                    onClick: A,
                    className: "min-h-[34px] px-2 rounded-lg ruins-btn-ghost text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer",
                    children: [h ? (0, U.jsx)(Xl, { className: "w-3.5 h-3.5 text-amber-300" }) : (0, U.jsx)(ql, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, U.jsx)("span", { children: h ? "Normal" : "Penuh" })]
                  }),
                  (0, U.jsxs)("button", {
                    type: "button",
                    onClick: fe,
                    className: "min-h-[34px] px-2 rounded-lg ruins-btn-ghost text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer",
                    children: [(0, U.jsx)(zm, { className: "w-3.5 h-3.5 text-amber-300" }), (0, U.jsx)("span", { children: "HTML" })]
                  })
                ]
              }),
              onOpenBackupModal && (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  onOpenBackupModal();
                },
                className: "w-full min-h-[34px] px-2.5 rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer",
                children: [(0, U.jsx)(Bm, { className: "w-3.5 h-3.5 text-cyan-300" }), (0, U.jsx)("span", { children: "Backup / Pulihkan Save" })]
              })
            ]
          }),
          (0, U.jsxs)("div", {
            className: "lobby-bl",
            children: [
              onOpenSh && (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  onOpenSh("character");
                },
                className: "lobby-card lobby-nav-btn",
                children: [
                  (0, U.jsx)(Vl, { className: "w-4 h-4 text-amber-400" }),
                  (0, U.jsx)("span", { children: "Shop" })
                ]
              }),
              onOpenEq && (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  onOpenEq();
                },
                className: "lobby-card lobby-nav-btn",
                children: [
                  (0, U.jsx)(Ts, { className: "w-4 h-4 text-amber-300" }),
                  (0, U.jsx)("span", { children: "Equipment" })
                ]
              }),
              (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  S && S();
                },
                className: "lobby-card lobby-nav-btn relative",
                children: [
                  (0, U.jsx)(Zo, { className: "w-4 h-4 text-cyan-300" }),
                  (0, U.jsx)("span", { children: "Upgrade" }),
                  W > 0 && (0, U.jsx)("span", { className: "absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black flex items-center justify-center tabular-nums", children: W })
                ]
              }),
              onOpenMissionsModal && (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  onOpenMissionsModal();
                },
                className: "lobby-card lobby-nav-btn relative",
                children: [
                  (0, U.jsx)(Fm, { className: "w-4 h-4 text-emerald-300" }),
                  (0, U.jsx)("span", { children: "Misi" }),
                  unclaimedMissionsCount > 0 && (0, U.jsx)("span", { className: "absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black flex items-center justify-center tabular-nums", children: unclaimedMissionsCount })
                ]
              })
            ]
          }),
          (0, U.jsxs)("div", {
            className: "lobby-br",
            children: [
              (0, U.jsxs)("button", {
                type: "button",
                onClick: () => {
                  setShowSettings(false);
                  setShowModePrep(true);
                },
                className: "lobby-card lobby-mode-btn",
                children: [
                  (0, U.jsxs)("div", {
                    className: "flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider",
                    children: [
                      (0, U.jsx)("span", { className: selectedMode === "mabar" ? "text-cyan-300" : "text-amber-300", children: selectedMode === "mabar" ? "Mabar \xB7 3P / 1v1" : `Solo \xB7 Lv.${a}` }),
                      (0, U.jsx)("span", { className: "text-slate-400", children: "Ubah \u203A" })
                    ]
                  }),
                  (0, U.jsx)("div", { className: "font-display text-xs font-bold text-slate-100 truncate", children: selectedMode === "mabar" ? `Nama: ${playerName || "Petualang"}` : ie.name })
                ]
              }),
              (0, U.jsxs)("button", {
                type: "button",
                onClick: triggerPrimaryPlay,
                className: "lobby-play-btn ruins-btn-gold",
                children: [
                  (0, U.jsx)(Yl, { className: "w-5 h-5 fill-slate-950 shrink-0" }),
                  (0, U.jsx)("span", { children: selectedMode === "mabar" ? "MABAR" : "MULAI" })
                ]
              })
            ]
          })
        ]
      }),
      isEntryGate && (0, U.jsxs)("div", {
        className: "entry-backdrop scroll-touch pointer-events-auto",
        onPointerDown: (ev) => ev.stopPropagation(),
        children: [
          (0, U.jsxs)("button", {
            type: "button",
            onClick: A,
            "aria-label": h ? "Keluar dari layar penuh" : "Aktifkan layar penuh",
            "aria-pressed": Boolean(h),
            title: h ? "Keluar Layar Penuh" : "Full Screen",
            className: `entry-fullscreen-btn lobby-card ${h ? "border-amber-400/75 text-amber-200" : ""}`,
            children: [
              h ? (0, U.jsx)(Xl, { className: "w-4 h-4 text-amber-300 shrink-0" }) : (0, U.jsx)(ql, { className: "w-4 h-4 text-cyan-300 shrink-0" }),
              (0, U.jsx)("span", { children: h ? "Keluar Full" : "Full Screen" })
            ]
          }),
          (0, U.jsxs)("form", {
            onSubmit: submitName,
            className: "entry-card scroll-touch ruins-panel p-5 space-y-4",
            children: [
              (0, U.jsxs)("div", {
                className: "text-center space-y-1",
                children: [
                  (0, U.jsx)("div", { className: "ruins-divider text-[10px] font-bold uppercase tracking-widest text-amber-300", children: "Reruntuhan Kuno" }),
                  (0, U.jsx)("h1", { className: "font-ruins ruins-title-gold text-2xl font-bold tracking-wider", children: "Ekspedisi Relik 3D" }),
                  (0, U.jsx)("p", { className: "text-xs text-slate-300", children: "Masukkan nama petualang untuk lobi Solo & Mabar." })
                ]
              }),
              (0, U.jsxs)("div", {
                className: "space-y-1.5",
                children: [
                  (0, U.jsx)("label", { htmlFor: "player-name-input", className: "text-[11px] font-bold uppercase tracking-wider text-amber-200/90", children: "Nama Pemain" }),
                  (0, U.jsx)("input", {
                    id: "player-name-input",
                    type: "text",
                    maxLength: 18,
                    value: nameDraft,
                    onChange: (ev) => setNameDraft(ev.target.value),
                    placeholder: "Petualang",
                    className: "ruins-input",
                    autoComplete: "nickname"
                  })
                ]
              }),
              (0, U.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  profileReady && (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => setShowProfileModal(false),
                    className: "min-h-[44px] px-4 rounded-xl ruins-btn-ghost text-xs font-bold cursor-pointer",
                    children: "Batal"
                  }),
                  (0, U.jsxs)("button", {
                    type: "submit",
                    className: "flex-1 min-h-[46px] px-5 rounded-xl ruins-btn-gold font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer",
                    children: [
                      (0, U.jsx)(Yl, { className: "w-4 h-4 fill-slate-950" }),
                      (0, U.jsx)("span", { children: profileReady ? "Simpan Nama" : "Masuk Lobi" })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),
      eventBanner && (0, U.jsx)("div", {
        role: "status",
        className: "menu-event-banner ruins-hud-subtle",
        children: eventBanner
      }),
      !isEntryGate && showModePrep && (0, U.jsx)("div", {
        className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto",
        onPointerDown: (ev) => ev.stopPropagation(),
        children: (0, U.jsx)("div", {
          className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner",
          style: {
            paddingTop: "max(10px, env(safe-area-inset-top))",
            paddingBottom: "max(10px, env(safe-area-inset-bottom))",
            paddingLeft: "max(10px, env(safe-area-inset-left))",
            paddingRight: "max(10px, env(safe-area-inset-right))"
          },
          children: (0, U.jsxs)("div", {
            className: "w-full max-w-2xl rounded-2xl ruins-panel p-3.5 sm:p-5 space-y-3.5 menu-scroll-panel",
            children: [
              (0, U.jsxs)("div", {
                className: "flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800/85",
                children: [
                  (0, U.jsxs)("div", {
                    children: [
                      (0, U.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-widest text-amber-300", children: "Persiapan Ekspedisi" }),
                      (0, U.jsx)("h2", { className: "font-ruins ruins-title-gold text-lg font-bold", children: "Mode & Level" })
                    ]
                  }),
                  (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => setShowModePrep(false),
                    "aria-label": "Tutup pilihan mode",
                    className: "min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer",
                    children: (0, U.jsx)(xd, { className: "w-4 h-4 text-slate-300" })
                  })
                ]
              }),
              (0, U.jsxs)("div", {
                className: "mode-grid",
                children: [
                  (0, U.jsxs)("button", {
                    type: "button",
                    onClick: () => onSelectMode && onSelectMode("solo"),
                    className: `mode-option ${selectedMode === "solo" ? "mode-option-active" : ""}`,
                    children: [
                      (0, U.jsxs)("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          (0, U.jsxs)("span", { className: "font-display text-sm font-bold text-amber-200 flex items-center gap-1.5", children: [(0, U.jsx)(su, { className: "w-4 h-4 text-amber-400" }), "Solo"] }),
                          (0, U.jsxs)("span", { className: "text-[10px] font-bold text-emerald-300 tabular-nums", children: [o.length, "/20"] })
                        ]
                      }),
                      (0, U.jsx)("span", { className: "text-[11px] text-slate-400", children: "Eksplorasi & Boss" })
                    ]
                  }),
                  (0, U.jsxs)("button", {
                    type: "button",
                    disabled: pe,
                    onClick: () => !pe && onSelectMode && onSelectMode("mabar"),
                    className: `mode-option ${selectedMode === "mabar" ? "mode-option-coop-active" : ""} ${pe ? "opacity-50 cursor-not-allowed" : ""}`,
                    children: [
                      (0, U.jsxs)("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          (0, U.jsxs)("span", { className: "font-display text-sm font-bold text-cyan-200 flex items-center gap-1.5", children: [(0, U.jsx)(gd, { className: "w-4 h-4 text-cyan-300" }), "Mabar"] }),
                          (0, U.jsx)("span", { className: "text-[10px] font-bold text-cyan-300", children: pe ? "Offline" : "3P / 1v1" })
                        ]
                      }),
                      (0, U.jsx)("span", { className: "text-[11px] text-slate-400", children: "Buat / Gabung Room" })
                    ]
                  })
                ]
              }),
              selectedMode === "solo" ? (0, U.jsxs)("div", {
                className: "space-y-2.5",
                children: [
                  (0, U.jsxs)("div", {
                    className: "flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-400",
                    children: [
                      (0, U.jsx)("span", { className: "uppercase tracking-wider text-amber-200/90", children: "Pilih Chapter (1–5)" }),
                      (0, U.jsx)("span", { className: "text-cyan-300/90", children: "Geser Ch.1 → Ch.5 (Angkasa) →" })
                    ]
                  }),
                  (0, U.jsx)("div", {
                    className: "level-hscroll",
                    role: "tablist",
                    "aria-label": "Pilih Chapter Dunia",
                    children: Yy.map((ch) => {
                      let doneInCh = ch.levelIds.filter((id0) => o.includes(id0)).length;
                      let chCleared = doneInCh >= ch.levelIds.length || o.includes(ch.levelIds[ch.levelIds.length - 1]);
                      return (0, U.jsxs)("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": activeChapter.id === ch.id,
                        disabled: !ch.unlocked,
                        onClick: () => {
                          if (!ch.unlocked) return;
                          setActiveChapterId(ch.id);
                          ch.levelIds.includes(a) || m(ch.levelIds[0]);
                        },
                        className: `level-chapter-btn ${activeChapter.id === ch.id ? "level-chapter-btn-active" : ""} ${!ch.unlocked ? "opacity-50 cursor-not-allowed" : ""}`,
                        children: [
                          (0, U.jsxs)("div", {
                            className: "flex items-center justify-between gap-1.5 text-[11px] font-display font-bold",
                            children: [
                              (0, U.jsxs)("span", { children: ["Ch.", ch.id, " · ", ch.shortTitle] }),
                              (0, U.jsxs)("span", {
                                className: "inline-flex items-center gap-1 shrink-0",
                                children: [
                                  ch.isFinalChapter && (0, U.jsx)("span", { className: "px-1 py-0.5 rounded bg-amber-500/20 text-[9px] text-amber-300 font-bold", children: "FINAL" }),
                                  (0, U.jsx)("span", { className: `text-[10px] tabular-nums ${chCleared ? "text-emerald-300" : "text-slate-400"}`, children: `${doneInCh}/10` }),
                                  (0, U.jsx)("span", { className: "w-2 h-2 rounded-full shrink-0", style: { backgroundColor: ch.accentHex } })
                                ]
                              })
                            ]
                          }),
                          (0, U.jsx)("span", { className: "text-[10px] text-slate-400 whitespace-nowrap", children: ch.subtitle })
                        ]
                      }, ch.id);
                    })
                  }),
                  (0, U.jsx)("div", {
                    className: "level-cards-hscroll",
                    "aria-label": "Daftar Level Chapter",
                    children: activeChapter.levelIds.map((K) => {
                      let Pe = cn[K], Ue = a === K, ee = Ky(K, o), Ge = o.includes(K), isChapterBoss = Pe.chapterLevel === 10;
                      return (0, U.jsxs)("button", {
                        type: "button",
                        disabled: !ee,
                        onClick: () => ee && m(K),
                        className: `level-card-item min-h-[62px] text-left rounded-xl px-2.5 py-2 border transition-colors flex flex-col justify-between gap-1 ${ee ? Ue ? "bg-slate-800/95 border-amber-400 cursor-pointer" : Ge ? "bg-slate-900/80 border-emerald-500/40 hover:border-emerald-400 cursor-pointer" : isChapterBoss ? "bg-slate-900/85 border-rose-500/45 hover:border-rose-400 cursor-pointer" : "bg-slate-900/80 border-slate-700/80 hover:border-slate-500 cursor-pointer" : "bg-slate-950/75 border-slate-800/70 opacity-55 cursor-not-allowed"}`,
                        children: [
                          (0, U.jsxs)("div", {
                            className: "flex items-center justify-between gap-1",
                            children: [
                              (0, U.jsxs)("span", { className: "font-display text-xs font-bold tabular-nums", style: { color: ee ? Ue ? "#fcd34d" : isChapterBoss ? "#fda4af" : "#f1f5f9" : "#64748b" }, children: ["Lv.", Pe.chapterLevel] }),
                              ee ? Ge ? (0, U.jsx)(gr, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }) : isChapterBoss ? (0, U.jsx)(Um, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }) : Pe.bossName ? (0, U.jsx)(Km, { className: "w-3 h-3 text-rose-400 shrink-0" }) : (0, U.jsx)("span", { className: "w-2 h-2 rounded-full", style: { backgroundColor: Pe.accentHex } }) : (0, U.jsx)(hd, { className: "w-3 h-3 text-slate-500 shrink-0" })
                            ]
                          }),
                          (0, U.jsx)("div", { className: `text-[10px] font-semibold truncate ${ee ? "text-slate-200" : "text-slate-500"}`, children: Pe.name }),
                          Pe.missionPlan?.shortTag && (0, U.jsx)("div", { className: "text-[9px] font-semibold truncate", style: { color: ee ? Pe.missionPlan.accentHex : "#475569" }, children: Pe.missionPlan.shortTag })
                        ]
                      }, K);
                    })
                  }),
                  (0, U.jsxs)("div", {
                    className: "rounded-xl ruins-surface-inset p-3 flex flex-wrap items-center justify-between gap-2 text-xs",
                    children: [
                      (0, U.jsxs)("div", {
                        className: "min-w-0",
                        children: [
                          (0, U.jsxs)("div", { className: "font-display font-bold text-slate-100 truncate", children: [ie.chapterLabel, " · ", ie.name] }),
                          (0, U.jsxs)("div", { className: "text-[11px] text-slate-400 tabular-nums", children: [ie.difficultyLabel, ie.bossName ? ` · Boss: ${ie.bossName}` : "", de !== void 0 ? ` · Rekor ${i3(de)}` : ""] })
                        ]
                      }),
                      (0, U.jsx)("span", { className: "text-[11px] font-semibold tabular-nums", style: { color: ie.missionPlan?.accentHex || "#fcd34d" }, children: ie.missionPlan && ie.missionPlan.type !== MISSION_TYPES.RELIC_HUNT && ie.missionPlan.type !== MISSION_TYPES.CHAPTER_BOSS ? ie.missionPlan.shortTag : `${ie.relicTarget} Relik · ${ie.defeatTarget} Penjaga` })
                    ]
                  })
                ]
              }) : (0, U.jsxs)("div", {
                className: "rounded-xl ruins-surface-inset p-3.5 space-y-2 text-xs",
                children: [
                  (0, U.jsxs)("div", {
                    className: "flex items-center justify-between gap-2",
                    children: [
                      (0, U.jsx)("span", { className: "text-slate-400", children: "Nama di Room" }),
                      (0, U.jsx)("span", { className: "font-display font-bold text-cyan-200", children: playerName || "Petualang" })
                    ]
                  }),
                  (0, U.jsxs)("div", {
                    className: "flex items-center justify-between gap-2",
                    children: [
                      (0, U.jsx)("span", { className: "text-slate-400", children: "Loadout Aktif" }),
                      (0, U.jsxs)("span", { className: "font-semibold text-amber-200", children: [H.name, " · ", Z.name.split(" ")[0], " · ", z.name.split(" ")[0]] })
                    ]
                  })
                ]
              }),
              (0, U.jsxs)("div", {
                className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-800/85",
                children: [
                  (0, U.jsx)("button", {
                    type: "button",
                    onClick: () => setShowModePrep(false),
                    className: "min-h-[42px] px-4 rounded-xl ruins-btn-ghost text-xs font-bold cursor-pointer",
                    children: "Kembali"
                  }),
                  (0, U.jsxs)("button", {
                    type: "button",
                    onClick: () => {
                      setShowModePrep(false);
                      triggerPrimaryPlay();
                    },
                    className: "flex-1 sm:flex-initial min-h-[44px] px-6 rounded-xl ruins-btn-gold font-display text-sm font-bold flex items-center justify-center gap-2 cursor-pointer",
                    children: [
                      (0, U.jsx)(Yl, { className: "w-4 h-4 fill-slate-950" }),
                      (0, U.jsx)("span", { children: selectedMode === "mabar" ? "Buka Lobi Mabar" : `Mulai ${formatLevelShortLabel(a)}` })
                    ]
                  })
                ]
              })
            ]
          })
        })
      })
    ]
  });
}
var u1 = React, ca = jsxRuntime, c1 = {
  joystick: "Joystick",
  btnAttack: "Serang",
  btnSkill1: "Skill 1",
  btnSkill2: "Skill 2",
  btnUlti: "Ulti",
  btnShield: "Perisai",
  btnDash: "Dash",
  btnJump: "Lompat",
  statusBar: "Status",
  topActions: "Menu Atas",
  desktopHeader: "Panel Status",
  desktopDock: "Dock Bawah"
}, hU = ["joystick", "btnAttack", "btnSkill1", "btnSkill2", "btnUlti", "btnShield", "btnDash", "btnJump", "statusBar", "topActions"], pU = ["desktopHeader", "desktopDock"];
function s3({ layout: t, touchMode: e, selectedWidget: a, onSelectWidget: n, onChangeWidget: i, onApplyPreset: o, onResetAll: s, onToggleTouchPreview: l, onClose: c, dragStateRef: u }) {
  let [collapsed, setCollapsed] = (0, u1.useState)(false);
  let h = (0, u1.useRef)(i);
  h.current = i;
  (0, u1.useEffect)(() => {
    let w = (d) => {
      let g = u.current;
      if (!g.widgetId) return;
      let S = d.clientX - g.startX, E = d.clientY - g.startY;
      let C = Math.max(180, Math.round(window.innerWidth * 0.85));
      let A = Math.max(160, Math.round(window.innerHeight * 0.85));
      let b = Math.max(-C, Math.min(C, Math.round(g.origOffsetX + S)));
      let _ = Math.max(-A, Math.min(A, Math.round(g.origOffsetY + E)));
      h.current(g.widgetId, { offsetX: b, offsetY: _ });
    }, x = () => {
      u.current.widgetId = null;
    };
    return window.addEventListener("pointermove", w), window.addEventListener("pointerup", x), window.addEventListener("pointercancel", x), () => {
      window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", x), window.removeEventListener("pointercancel", x);
    };
  }, [u]);
  let p = e ? hU : pU, f = p.includes(a) ? a : p[0], m = t[f] ?? zl[f], M = f === "joystick" || f === "btnAttack";
  return (0, ca.jsx)("div", {
    className: "hud-editor-dock scroll-touch",
    "aria-label": "Editor tata letak HUD",
    children: (0, ca.jsxs)("div", {
      className: "pointer-events-auto rounded-2xl ruins-panel p-2.5 sm:p-3 space-y-2",
      onPointerDown: (w) => w.stopPropagation(),
      children: [
        (0, ca.jsxs)("div", {
          className: "flex items-center justify-between gap-2",
          children: [
            (0, ca.jsxs)("div", {
              className: "flex items-center gap-1.5 min-w-0",
              children: [
                (0, ca.jsx)(qm, { className: "w-4 h-4 text-cyan-400 shrink-0" }),
                (0, ca.jsx)("span", { className: "font-display text-xs sm:text-sm font-bold text-amber-200 truncate", children: "Atur HUD" }),
                (0, ca.jsx)("span", { className: "text-[10px] text-slate-400 hidden sm:inline", children: "\xB7 Geser ikon langsung" })
              ]
            }),
            (0, ca.jsxs)("div", {
              className: "flex items-center gap-1.5 shrink-0",
              children: [
                (0, ca.jsx)("button", {
                  type: "button",
                  onClick: l,
                  className: "h-7 px-2 rounded-lg ruins-btn-ghost text-[10px] font-bold flex items-center gap-1 cursor-pointer",
                  children: e ? [(0, ca.jsx)(fd, { className: "w-3 h-3 text-amber-400" }, "ic"), (0, ca.jsx)("span", { children: "HP" }, "lb")] : [(0, ca.jsx)(pd, { className: "w-3 h-3 text-cyan-400" }, "ic"), (0, ca.jsx)("span", { children: "PC" }, "lb")]
                }),
                (0, ca.jsx)("button", {
                  type: "button",
                  onClick: () => setCollapsed((v) => !v),
                  "aria-label": collapsed ? "Buka panel HUD" : "Kecilkan panel HUD",
                  className: "w-7 h-7 rounded-lg ruins-btn-ghost flex items-center justify-center cursor-pointer",
                  children: collapsed ? (0, ca.jsx)(Dm, { className: "w-3.5 h-3.5" }) : (0, ca.jsx)(Nm, { className: "w-3.5 h-3.5" })
                }),
                (0, ca.jsx)("button", {
                  type: "button",
                  onClick: s,
                  title: "Reset HUD",
                  className: "h-7 px-2 rounded-lg ruins-btn-ghost text-[10px] font-bold text-amber-200 flex items-center gap-1 cursor-pointer",
                  children: [(0, ca.jsx)(Qr, { className: "w-3 h-3 text-amber-300" }, "ic"), (0, ca.jsx)("span", { children: "Reset" }, "lb")]
                }),
                (0, ca.jsx)("button", {
                  type: "button",
                  onClick: c,
                  className: "h-7 px-2.5 rounded-lg ruins-btn-gold text-[10px] font-display font-bold flex items-center gap-1 cursor-pointer",
                  children: [(0, ca.jsx)(dd, { className: "w-3 h-3" }, "ic"), (0, ca.jsx)("span", { children: "Simpan" }, "lb")]
                })
              ]
            })
          ]
        }),
        !collapsed && (0, ca.jsxs)(ca.Fragment, {
          children: [
            (0, ca.jsx)("div", {
              className: "modal-tabs-row",
              children: p.map((w) => {
                let x = f === w, d = t[w] ?? zl[w];
                return (0, ca.jsxs)("button", {
                  type: "button",
                  onClick: () => n(w),
                  className: `modal-tab-btn !min-h-[30px] !px-2.5 !text-[11px] flex items-center gap-1 ${x ? "modal-tab-btn-active" : ""}`,
                  children: [
                    (0, ca.jsx)("span", { children: c1[w] }),
                    !d.visible && (0, ca.jsx)(mh, { className: "w-3 h-3 text-rose-400" })
                  ]
                }, w);
              })
            }),
            (0, ca.jsxs)("div", {
              className: "rounded-xl ruins-surface-inset p-2.5 space-y-2",
              children: [
                (0, ca.jsxs)("div", {
                  className: "flex items-center justify-between gap-2 text-[11px]",
                  children: [
                    (0, ca.jsx)("span", { className: "font-bold text-amber-300", children: c1[f] }),
                    (0, ca.jsxs)("div", {
                      className: "flex items-center gap-1.5 tabular-nums text-slate-400",
                      children: [
                        (0, ca.jsxs)("span", { children: ["(", m.offsetX, ",", m.offsetY, ")"] }),
                        (0, ca.jsx)("button", { type: "button", onClick: () => i(f, { offsetX: 0, offsetY: 0 }), className: "px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer", children: "Pusat" }),
                        !M && (0, ca.jsx)("button", {
                          type: "button",
                          onClick: () => i(f, { visible: !m.visible }),
                          className: `px-2 py-0.5 rounded font-semibold cursor-pointer ${m.visible ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}`,
                          children: m.visible ? "Tampil" : "Sembunyi"
                        })
                      ]
                    })
                  ]
                }),
                (0, ca.jsxs)("div", {
                  className: "grid grid-cols-2 gap-3",
                  children: [
                    (0, ca.jsxs)("div", {
                      className: "space-y-0.5",
                      children: [
                        (0, ca.jsxs)("div", { className: "flex justify-between text-[10px]", children: [(0, ca.jsx)("span", { className: "text-slate-400", children: "Skala" }), (0, ca.jsxs)("span", { className: "font-bold text-slate-200 tabular-nums", children: [Math.round(m.scale * 100), "%"] })] }),
                        (0, ca.jsx)("input", { type: "range", min: 0.7, max: 1.4, step: 0.05, value: m.scale, onChange: (w) => i(f, { scale: Number(w.target.value) }), className: "w-full ruins-slider", "aria-label": `Skala ${c1[f]}` })
                      ]
                    }),
                    (0, ca.jsxs)("div", {
                      className: "space-y-0.5",
                      children: [
                        (0, ca.jsxs)("div", { className: "flex justify-between text-[10px]", children: [(0, ca.jsx)("span", { className: "text-slate-400", children: "Opasitas" }), (0, ca.jsxs)("span", { className: "font-bold text-slate-200 tabular-nums", children: [Math.round(m.opacity * 100), "%"] })] }),
                        (0, ca.jsx)("input", { type: "range", min: 0.35, max: 1, step: 0.05, value: m.opacity, onChange: (w) => i(f, { opacity: Number(w.target.value) }), className: "w-full ruins-slider", "aria-label": `Opasitas ${c1[f]}` })
                      ]
                    })
                  ]
                }),
                (0, ca.jsxs)("div", {
                  className: "flex items-center justify-between gap-1.5 pt-1 border-t border-slate-800/80 text-[10px]",
                  children: [
                    (0, ca.jsx)("span", { className: "font-bold uppercase tracking-wider text-slate-400", children: "Preset" }),
                    (0, ca.jsxs)("div", {
                      className: "flex items-center gap-1",
                      children: [
                        (0, ca.jsx)("button", { type: "button", onClick: () => o("default"), className: "px-2 py-1 rounded-md ruins-btn-ghost font-semibold cursor-pointer", children: "Standar" }),
                        (0, ca.jsx)("button", { type: "button", onClick: () => o("compact"), className: "px-2 py-1 rounded-md ruins-btn-ghost font-semibold cursor-pointer", children: "Ringkas" }),
                        (0, ca.jsx)("button", { type: "button", onClick: () => o("large"), className: "px-2 py-1 rounded-md ruins-btn-ghost font-semibold cursor-pointer", children: "Besar" })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  });
}
var r3 = React, ut = jsxRuntime, mU = ["ranger", "paladin", "mage", "dragon_tamer", "bulwark", "acrobat", "aquos"], gU = ["ember_fox", "frost_owl", "emerald_wisp", "shadow_bat", "baby_dragon", "tiger_shark"];
function l3({ progression: t, armory, selectedCharacter: e, selectedPet: a, onSelectCharacter: n, onSelectPet: i, onOpenShopTab, onTrainCharacter: o, onUpgradeCharacter: s, onResetCharacterUpgrades: l, onTrainPet: c, onUpgradePet: u, onResetPetUpgrades: h, onClose: p }) {
  let activePetId = a && a !== "none" && di[a] ? a : STARTER_PET_ID;
  let [f, m] = (0, r3.useState)("character"), ownedChars = new Set(armory?.ownedCharacters || [STARTER_CHARACTER_ID]), ownedPets = new Set(armory?.ownedPets || [STARTER_PET_ID]), dragonEggState = armory?.dragonEggState || "none", M = Sn[e] || Sn.ranger, w = t.characters[e] || { level: 1, xp: 0, points: 0, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, x = bo(e, w), d = nu(w.level), g = uh(w.level), S = w.upgrades.skillPower + w.upgrades.vitality + w.upgrades.swiftness, E = di[activePetId] || di.ember_fox, C = t.pets[activePetId] || { level: 1, xp: 0, points: 0, upgrades: { potency: 0, haste: 0, aura: 0 } }, A = cd(activePetId, C), b = nu(C.level), _ = uh(C.level), N = C.upgrades.potency + C.upgrades.haste + C.upgrades.aura, k = [{ key: "skillPower", title: `Kekuatan Skill 2 (${M.skillName}) & Ulti`, desc: "+16% damage Skill 2 (E), +18% damage Ulti (R) & -4.2% cooldown Skill 2 per tingkat.", effect: `Daya Skill ${Math.round(x.skillDamageMult * 100)}% \xB7 CD ${x.skillCooldown.toFixed(1)}d`, accent: M.accentHex }, { key: "vitality", title: "Ketahanan & Health Maksimal", desc: "+120 HP Maksimal per tingkat (+110 HP tiap naik level) & jarak tarik aura lebih jauh.", effect: `HP Max ${x.maxHealth} \xB7 Magnet ${x.orbMagnetRadius.toFixed(1)}m`, accent: "#38bdf8" }, { key: "swiftness", title: "Serangan Senjata & Kelincahan", desc: "Tingkatkan damage senjata, kecepatan tebas/tembak, kecepatan lari, & Dash lebih cepat.", effect: `Bonus Dmg +${x.weaponDamageBonus} \xB7 Gerak ${x.moveSpeed} m/d`, accent: "#f59e0b" }], V = activePetId === "ember_fox" ? "Aura Bara: Pengisian Ulti +8% lebih cepat & regen Mana pasif +0.6/dtk per tingkat." : activePetId === "frost_owl" ? "Aura Angin Es: Hero +2.8% lebih cepat, pemulihan Cooldown Skill/Perisai +7.5% lebih cepat & beku +0.55 dtk." : activePetId === "emerald_wisp" ? "Aura Zamrud: Jendela Combo +0.5 dtk lebih lama & tambah +3 Mana saat menyembuhkan/memurnikan." : activePetId === "baby_dragon" ? "Aura Naga Kecil: Pengisian Ulti +8% lebih cepat, gerak Hero +1.8% & regen Mana +0.6/dtk per tingkat." : activePetId === "tiger_shark" ? "Aura Samudra: Gerak Hero +2.5%, pengisian Ulti +6.5%, Mana +1.5/gigitan & perlambatan arus lebih lama." : "Aura Malam: Pulihkan +2 Mana tambahan per taring mengenai lawan & Isi Ulti +5% lebih cepat per tingkat.", te = [{ key: "potency", title: `Daya Skill ${E.name}`, desc: activePetId === "emerald_wisp" ? "Perkuat pemulihan HP (+38 HP/tingkat), pulihkan Mana, bersihkan kutukan & perkuat Orb Stun." : activePetId === "shadow_bat" ? "Tambah damage taring sonik, hisapan HP (+11 HP/tingkat), ledakan gema & gandakan taring (Lv.2 & Lv.4)." : activePetId === "baby_dragon" ? "Perkuat semburan api pelacak Naga Kecil, perluas ledakan bara & gandakan semburan (Lv.2 & Lv.4)." : activePetId === "tiger_shark" ? "Perkuat damage gigitan terjang Hiu Macan & perluas gelombang arus area saat menerkam lawan." : "Tambah damage serangan, radius ledakan/beku & gandakan proyektil Pet (2 di Lv.2, 3 di Lv.4).", effect: activePetId === "emerald_wisp" ? `Pulih +${A.healAmount} HP \xB7 ${A.baseBoltDamage} Dmg` : activePetId === "shadow_bat" ? `${A.multiBoltCount} Taring \xB7 Sedot +${A.vampiricHealPerHit} HP` : activePetId === "baby_dragon" ? `${A.multiBoltCount} Api \xB7 ${A.baseBoltDamage} Dmg` : activePetId === "tiger_shark" ? `Gigit ${A.baseBoltDamage + 1} Dmg \xB7 Area ${A.aoeRadius.toFixed(1)}m` : `${A.multiBoltCount} Peluru \xB7 ${A.baseBoltDamage} Dmg`, accent: E.accentHex }, { key: "haste", title: "Kecepatan Cooldown Pet", desc: "Pet menyerang atau menyembuhkan 8.5% lebih sering setiap tingkat.", effect: `Cooldown ${A.cooldown.toFixed(2)} dtk`, accent: "#22d3ee" }, { key: "aura", title: "Aura Berkah Pendamping", desc: V, effect: activePetId === "ember_fox" ? `Ulti ${Math.round(A.ultiChargeMult * 100)}% \xB7 +${A.manaRegenPerSec.toFixed(1)} Mana/d` : activePetId === "frost_owl" ? `Haste Skill +${Math.round((A.skillHasteMult - 1) * 100)}% \xB7 Gerak +${Math.round((A.heroSpeedBonusMult - 1) * 100)}%` : activePetId === "emerald_wisp" ? `+${A.manaOnCast} Mana \xB7 Combo +${A.comboWindowBonusSec.toFixed(1)}d` : activePetId === "baby_dragon" ? `Ulti ${Math.round(A.ultiChargeMult * 100)}% \xB7 Gerak +${Math.round((A.heroSpeedBonusMult - 1) * 100)}%` : activePetId === "tiger_shark" ? `Gerak +${Math.round((A.heroSpeedBonusMult - 1) * 100)}% \xB7 Ulti ${Math.round(A.ultiChargeMult * 100)}%` : `+${A.manaOnCast} Mana/Hit \xB7 Ulti ${Math.round(A.ultiChargeMult * 100)}%`, accent: "#34d399" }];
  return (0, ut.jsx)("div", { className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay bg-[#0b0e14]/88", onPointerDown: (q) => q.stopPropagation(), children: (0, ut.jsx)("div", { className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner", style: { paddingTop: "max(8px, env(safe-area-inset-top))", paddingBottom: "max(8px, env(safe-area-inset-bottom))", paddingLeft: "max(8px, env(safe-area-inset-left))", paddingRight: "max(8px, env(safe-area-inset-right))" }, children: (0, ut.jsxs)("div", { className: "w-full max-w-3xl rounded-2xl bg-[#0f141f]/98 border border-slate-700/70 p-3.5 sm:p-5 shadow-2xl space-y-3 menu-scroll-panel", children: [(0, ut.jsxs)("div", { className: "sticky top-0 z-10 -mx-3.5 px-3.5 sm:-mx-5 sm:px-5 pt-0.5 pb-2.5 bg-[#0f141f]/98 flex items-center justify-between gap-3 border-b border-slate-800", children: [(0, ut.jsxs)("div", { children: [(0, ut.jsx)("h2", { className: "font-display text-lg sm:text-2xl font-bold text-slate-50", children: "Level & Upgrade Skill" }), (0, ut.jsx)("p", { className: "text-xs text-slate-400", children: "Naikkan level Karakter & Pet lewat pertempuran atau Kristal Aether untuk membuka kekuatan penuh." })] }), (0, ut.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [(0, ut.jsxs)("div", { className: "px-3 py-1.5 rounded-lg bg-cyan-500/12 border border-cyan-500/40 flex items-center gap-1.5 text-xs font-bold text-cyan-200 tabular-nums", children: [(0, ut.jsx)(Vl, { className: "w-4 h-4 text-cyan-400" }), (0, ut.jsxs)("span", { children: [t.aetherCrystals, " Kristal"] })] }), (0, ut.jsx)("button", { type: "button", onClick: p, "aria-label": "Tutup panel upgrade", className: "min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer", children: (0, ut.jsx)(xd, { className: "w-4 h-4" }) })] })] }), (0, ut.jsxs)("div", { className: "grid grid-cols-2 gap-2", children: [(0, ut.jsxs)("button", { type: "button", onClick: () => m("character"), className: `min-h-[42px] rounded-xl border text-xs sm:text-sm font-display font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${f === "character" ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600"}`, children: [(0, ut.jsx)(Xi, { className: "w-4 h-4" }), (0, ut.jsx)("span", { children: "Upgrade Karakter" })] }), (0, ut.jsxs)("button", { type: "button", onClick: () => m("pet"), className: `min-h-[42px] rounded-xl border text-xs sm:text-sm font-display font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${f === "pet" ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-600"}`, children: [(0, ut.jsx)(qi, { className: "w-4 h-4" }), (0, ut.jsx)("span", { children: "Upgrade Pet" })] })] }), f === "character" ? (0, ut.jsxs)("div", { className: "space-y-3.5", children: [(0, ut.jsx)("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: mU.map((q) => {
    let H = Sn[q], se = t.characters[q] || { level: 1, xp: 0, points: 0, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, isOwned = q === STARTER_CHARACTER_ID || ownedChars.has(q), cost = CHARACTER_SHOP_COSTS[q] || 0;
    return (0, ut.jsxs)("button", { type: "button", onClick: () => isOwned ? n(q) : onOpenShopTab ? (p(), onOpenShopTab("character")) : void 0, className: `p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${q === e && isOwned ? "bg-slate-800 border-amber-400" : isOwned ? "bg-slate-900/80 border-slate-800 hover:border-slate-600" : "bg-slate-950/80 border-slate-800/80 hover:border-amber-500/45 opacity-75"}`, children: [(0, ut.jsxs)("div", { className: "flex items-center justify-between gap-1", children: [(0, ut.jsxs)("span", { className: `flex items-center gap-1.5 font-display text-xs font-bold ${isOwned ? "text-slate-100" : "text-slate-400"}`, children: [q === "ranger" && (0, ut.jsx)(Kl, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "paladin" && (0, ut.jsx)(Ts, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "mage" && (0, ut.jsx)(Do, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "dragon_tamer" && (0, ut.jsx)(gh, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "bulwark" && (0, ut.jsx)(Ts, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "acrobat" && (0, ut.jsx)(Kl, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "aquos" && (0, ut.jsx)(TridentIcon, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), (0, ut.jsx)("span", { children: H.name })] }), isOwned ? (0, ut.jsxs)("span", { className: "text-[11px] font-bold text-amber-300 tabular-nums", children: ["Lv.", se.level] }) : (0, ut.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" })] }), isOwned ? se.points > 0 && (0, ut.jsxs)("div", { className: "mt-1 text-[10px] font-semibold text-emerald-300 tabular-nums", children: ["+", se.points, " Poin Tersedia"] }) : (0, ut.jsxs)("div", { className: "mt-1 text-[10px] font-semibold text-amber-300 tabular-nums", children: ["Buka ", formatShards(cost), " Diamond"] })] }, q);
  }) }), (0, ut.jsxs)("div", { className: "rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [(0, ut.jsxs)("div", { className: "space-y-1.5 flex-1", children: [(0, ut.jsxs)("div", { className: "flex items-center gap-2 flex-wrap", children: [(0, ut.jsxs)("span", { className: "font-display text-base font-bold text-slate-50", children: [M.name, " \xB7 ", M.title] }), (0, ut.jsxs)("span", { className: "px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-300 tabular-nums", children: ["Level ", w.level, "/", Ti] }), (0, ut.jsxs)("span", { className: "px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-xs font-bold text-emerald-300 tabular-nums", children: [w.points, " Poin Upgrade"] })] }), (0, ut.jsxs)("div", { className: "space-y-1", children: [(0, ut.jsxs)("div", { className: "flex items-center justify-between text-[11px] text-slate-400 tabular-nums", children: [(0, ut.jsx)("span", { children: "Pengalaman (XP)" }), (0, ut.jsx)("span", { children: w.level >= Ti ? "LEVEL MAKSIMAL" : `${w.xp} / ${d} XP` })] }), (0, ut.jsx)("div", { className: "h-2 w-full rounded bg-slate-800 overflow-hidden", children: (0, ut.jsx)("div", { className: "h-full bg-amber-400 transition-all", style: { width: w.level >= Ti ? "100%" : `${Math.min(100, Math.round(w.xp / d * 100))}%` } }) })] })] }), (0, ut.jsxs)("button", { type: "button", onClick: () => o(e), disabled: w.level >= Ti || t.aetherCrystals < g, className: "min-h-[44px] px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-display text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed tabular-nums", children: [(0, ut.jsx)(Zo, { className: "w-4 h-4" }), (0, ut.jsx)("span", { children: w.level >= Ti ? "Level Maks" : `Latih +1 Lv (${g} Kristal)` })] })] }), (0, ut.jsx)("div", { className: "space-y-2", children: k.map((q) => {
    let H = w.upgrades[q.key], se = w.points > 0 && H < Wi;
    return (0, ut.jsxs)("div", { className: "rounded-xl bg-slate-900/85 border border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5", children: [(0, ut.jsxs)("div", { className: "space-y-1 flex-1 min-w-0", children: [(0, ut.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, ut.jsx)("span", { className: "font-display text-sm font-bold text-slate-100 truncate", children: q.title }), (0, ut.jsxs)("span", { className: "text-xs font-bold tabular-nums shrink-0", style: { color: q.accent }, children: ["Tingkat ", H, "/", Wi] })] }), (0, ut.jsx)("p", { className: "text-xs text-slate-300 leading-snug", children: q.desc }), (0, ut.jsxs)("div", { className: "flex items-center gap-2 pt-0.5", children: [(0, ut.jsx)("div", { className: "flex items-center gap-1", children: Array.from({ length: Wi }).map((O, Z) => (0, ut.jsx)("span", { className: `w-5 h-1.5 rounded-sm ${Z < H ? "" : "bg-slate-800"}`, style: Z < H ? { backgroundColor: q.accent } : void 0 }, Z)) }), (0, ut.jsx)("span", { className: "text-[11px] font-semibold text-amber-300 tabular-nums", children: q.effect })] })] }), (0, ut.jsxs)("button", { type: "button", onClick: () => s(e, q.key), disabled: !se, className: "min-h-[40px] px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer disabled:cursor-not-allowed", children: [(0, ut.jsx)(Mo, { className: "w-3.5 h-3.5" }), (0, ut.jsx)("span", { children: H >= Wi ? "Penuh" : "Upgrade" })] })] }, q.key);
  }) }), S > 0 && (0, ut.jsx)("div", { className: "flex justify-end", children: (0, ut.jsxs)("button", { type: "button", onClick: () => l(e), className: "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer", children: [(0, ut.jsx)(Qr, { className: "w-3.5 h-3.5 text-amber-300" }), (0, ut.jsxs)("span", { children: ["Reset Poin ", M.name] })] }) })] }) : (0, ut.jsxs)("div", { className: "space-y-3.5", children: [(0, ut.jsx)("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: gU.map((q) => {
    let H = di[q], se = t.pets[q] || { level: 1, xp: 0, points: 0, upgrades: { potency: 0, haste: 0, aura: 0 } }, isOwned = q === STARTER_PET_ID || ownedPets.has(q), cost = PET_SHOP_COSTS[q] || 0, isEggPet = H.unlockSource === "dragon_egg";
    return (0, ut.jsxs)("button", { type: "button", onClick: () => isOwned ? i(q) : onOpenShopTab ? (p(), onOpenShopTab("pet")) : void 0, className: `p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${q === activePetId && isOwned ? "bg-slate-800 border-amber-400" : isOwned ? "bg-slate-900/80 border-slate-800 hover:border-slate-600" : "bg-slate-950/80 border-slate-800/80 hover:border-amber-500/45 opacity-75"}`, children: [(0, ut.jsxs)("div", { className: "flex items-center justify-between gap-1", children: [(0, ut.jsxs)("span", { className: `flex items-center gap-1.5 font-display text-xs font-bold ${isOwned ? "text-slate-100" : "text-slate-400"}`, children: [q === "ember_fox" && (0, ut.jsx)(gh, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "frost_owl" && (0, ut.jsx)(Zm, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "emerald_wisp" && (0, ut.jsx)(Gm, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "shadow_bat" && (0, ut.jsx)(Wm, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "baby_dragon" && (0, ut.jsx)(gh, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), q === "tiger_shark" && (0, ut.jsx)(Kl, { className: "w-3.5 h-3.5", style: { color: H.accentHex } }), (0, ut.jsx)("span", { className: "truncate", children: H.name })] }), isOwned ? (0, ut.jsxs)("span", { className: "text-[11px] font-bold text-amber-300 tabular-nums", children: ["Lv.", se.level] }) : (0, ut.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" })] }), isOwned ? se.points > 0 && (0, ut.jsxs)("div", { className: "mt-1 text-[10px] font-semibold text-emerald-300 tabular-nums", children: ["+", se.points, " Poin Tersedia"] }) : (0, ut.jsx)("div", { className: "mt-1 text-[10px] font-semibold text-amber-300 tabular-nums", children: isEggPet ? dragonEggState === "egg" ? "Siap Menetas!" : "Segel Naga Lv.10" : `Buka ${formatShards(cost)} Diamond` })] }, q);
  }) }), (0, ut.jsxs)("div", { className: "rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3", children: [(0, ut.jsxs)("div", { className: "space-y-1.5 flex-1", children: [(0, ut.jsxs)("div", { className: "flex items-center gap-2 flex-wrap", children: [(0, ut.jsxs)("span", { className: "font-display text-base font-bold text-slate-50", children: [E.name, " \xB7 ", E.role] }), (0, ut.jsxs)("span", { className: "px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-300 tabular-nums", children: ["Level ", C.level, "/", Ti] }), (0, ut.jsxs)("span", { className: "px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-xs font-bold text-emerald-300 tabular-nums", children: [C.points, " Poin Upgrade"] })] }), (0, ut.jsxs)("div", { className: "space-y-1", children: [(0, ut.jsxs)("div", { className: "flex items-center justify-between text-[11px] text-slate-400 tabular-nums", children: [(0, ut.jsx)("span", { children: "Pengalaman Pet (XP)" }), (0, ut.jsx)("span", { children: C.level >= Ti ? "LEVEL MAKSIMAL" : `${C.xp} / ${b} XP` })] }), (0, ut.jsx)("div", { className: "h-2 w-full rounded bg-slate-800 overflow-hidden", children: (0, ut.jsx)("div", { className: "h-full bg-emerald-400 transition-all", style: { width: C.level >= Ti ? "100%" : `${Math.min(100, Math.round(C.xp / b * 100))}%` } }) })] })] }), (0, ut.jsxs)("button", { type: "button", onClick: () => c(activePetId), disabled: C.level >= Ti || t.aetherCrystals < _, className: "min-h-[44px] px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-display text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed tabular-nums", children: [(0, ut.jsx)(Zo, { className: "w-4 h-4" }), (0, ut.jsx)("span", { children: C.level >= Ti ? "Level Maks" : `Latih +1 Lv (${_} Kristal)` })] })] }), (0, ut.jsx)("div", { className: "space-y-2", children: te.map((q) => {
    let H = C.upgrades[q.key], se = C.points > 0 && H < Wi;
    return (0, ut.jsxs)("div", { className: "rounded-xl bg-slate-900/85 border border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5", children: [(0, ut.jsxs)("div", { className: "space-y-1 flex-1 min-w-0", children: [(0, ut.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, ut.jsx)("span", { className: "font-display text-sm font-bold text-slate-100 truncate", children: q.title }), (0, ut.jsxs)("span", { className: "text-xs font-bold tabular-nums shrink-0", style: { color: q.accent }, children: ["Tingkat ", H, "/", Wi] })] }), (0, ut.jsx)("p", { className: "text-xs text-slate-300 leading-snug", children: q.desc }), (0, ut.jsxs)("div", { className: "flex items-center gap-2 pt-0.5", children: [(0, ut.jsx)("div", { className: "flex items-center gap-1", children: Array.from({ length: Wi }).map((O, Z) => (0, ut.jsx)("span", { className: `w-5 h-1.5 rounded-sm ${Z < H ? "" : "bg-slate-800"}`, style: Z < H ? { backgroundColor: q.accent } : void 0 }, Z)) }), (0, ut.jsx)("span", { className: "text-[11px] font-semibold text-amber-300 tabular-nums", children: q.effect })] })] }), (0, ut.jsxs)("button", { type: "button", onClick: () => u(activePetId, q.key), disabled: !se, className: "min-h-[40px] px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer disabled:cursor-not-allowed", children: [(0, ut.jsx)(Mo, { className: "w-3.5 h-3.5" }), (0, ut.jsx)("span", { children: H >= Wi ? "Penuh" : "Upgrade" })] })] }, q.key);
  }) }), N > 0 && (0, ut.jsx)("div", { className: "flex justify-end", children: (0, ut.jsxs)("button", { type: "button", onClick: () => h(activePetId), className: "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1.5 cursor-pointer", children: [(0, ut.jsx)(Qr, { className: "w-3.5 h-3.5 text-amber-300" }), (0, ut.jsxs)("span", { children: ["Reset Poin ", E.name] })] }) })] })] }) }) });
}
var eqJsx = jsxRuntime;
function getSlotIcon(slotId, className, style) {
  if (slotId === "weapon") return (0, eqJsx.jsx)(Xi, { className, style });
  if (slotId === "cloak") return (0, eqJsx.jsx)(Ts, { className, style });
  return (0, eqJsx.jsx)(qi, { className, style });
}
function EquipmentModal({ armory, equipMods, selectedCharacter, equippedWeapon, selectedPet, vaelUltiMode = "dragon", graphicsQuality, gameStatus, onSelectCharacter, onSelectWeapon, onSelectPet, onSelectVaelUltiMode, onEquipItem, onBuyItem, onHatchDragonEgg, onOpenShop, onStartExpedition, onClose }) {
  let [tab, setTab] = (0, React.useState)("equipment");
  let shards = armory?.relicShards ?? 0;
  let ownedSet = new Set(armory?.ownedItems || []);
  let ownedChars = new Set(armory?.ownedCharacters || [STARTER_CHARACTER_ID]);
  let ownedWeapons = new Set(armory?.ownedWeapons || [STARTER_WEAPON_ID]);
  let ownedPets = new Set(armory?.ownedPets || [STARTER_PET_ID]);
  let dragonEggState = armory?.dragonEggState || "none";
  let equipped = armory?.equipped || {};
  let movePct = Math.round(((equipMods?.moveSpeedMult || 1) - 1) * 100);
  let atkSpdPct = Math.round((1 - (equipMods?.attackCooldownMult || 1)) * 100);
  let cdPct = Math.round((1 - (equipMods?.skillCooldownMult || 1)) * 100);
  let radPct = Math.round(((equipMods?.skillRadiusMult || 1) - 1) * 100);
  let ultiPct = Math.round(((equipMods?.ultiChargeMult || 1) - 1) * 100);
  let wDmg = equipMods?.weaponDamageBonus || 0;
  let hpBonus = equipMods?.maxHealthBonus || 0;
  let shieldBonus = equipMods?.shieldHpBonus || 0;
  let magnetBonus = Number((equipMods?.orbMagnetBonus || 0).toFixed(1));
  let previewMode = tab === "weapon" ? "weapon" : tab === "pet" ? "pet" : "character";
  let tabs = [
    { id: "equipment", label: "Equipment" },
    { id: "character", label: "Karakter" },
    { id: "weapon", label: "Senjata" },
    { id: "pet", label: "Pet" }
  ];
  let openShopFor = (targetTab) => {
    onOpenShop && onOpenShop(targetTab || (tab === "equipment" ? "equipment" : tab));
  };
  return (0, eqJsx.jsx)("div", {
    className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto",
    onPointerDown: (ev) => ev.stopPropagation(),
    children: (0, eqJsx.jsx)("div", {
      className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner",
      style: {
        paddingTop: "max(10px, env(safe-area-inset-top))",
        paddingBottom: "max(10px, env(safe-area-inset-bottom))",
        paddingLeft: "max(10px, env(safe-area-inset-left))",
        paddingRight: "max(10px, env(safe-area-inset-right))"
      },
      children: (0, eqJsx.jsxs)("div", {
        className: "w-full max-w-4xl rounded-2xl ruins-panel p-3.5 sm:p-5 flex flex-col gap-3 menu-scroll-panel equipment-scroll-panel",
        children: [
          (0, eqJsx.jsxs)("div", {
            className: "flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800/85 shrink-0",
            children: [
              (0, eqJsx.jsxs)("div", {
                className: "min-w-0",
                children: [
                  (0, eqJsx.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-widest text-amber-300", children: "Loadout" }),
                  (0, eqJsx.jsx)("h2", { className: "font-ruins ruins-title-gold text-lg sm:text-xl font-bold tracking-wide", children: "Equipment" })
                ]
              }),
              (0, eqJsx.jsxs)("div", {
                className: "flex items-center gap-2 shrink-0",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    title: "Diamond",
                    className: "flex items-center gap-1.5 text-xs font-bold text-amber-300 tabular-nums px-2.5 py-1.5 rounded-lg ruins-surface-inset",
                    children: [
                      (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-400" }),
                      (0, eqJsx.jsx)("span", { children: formatShards(shards) })
                    ]
                  }),
                  onOpenShop && (0, eqJsx.jsxs)("button", {
                    type: "button",
                    onClick: () => openShopFor(tab),
                    className: "min-h-[36px] px-3 py-1.5 rounded-lg ruins-btn-ghost text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer",
                    children: [
                      (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-400" }),
                      (0, eqJsx.jsx)("span", { children: "Shop" })
                    ]
                  }),
                  (0, eqJsx.jsx)("button", {
                    type: "button",
                    onClick: onClose,
                    "aria-label": "Tutup Equipment",
                    className: "min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer",
                    children: (0, eqJsx.jsx)(xd, { className: "w-4 h-4 text-slate-300" })
                  })
                ]
              })
            ]
          }),
          (0, eqJsx.jsx)("nav", {
            "aria-label": "Kategori Equipment",
            className: "modal-tabs-row shrink-0",
            children: tabs.map((item) => (0, eqJsx.jsx)("button", {
              type: "button",
              onClick: () => setTab(item.id),
              className: `modal-tab-btn ${tab === item.id ? "modal-tab-btn-active" : ""}`,
              children: item.label
            }, item.id))
          }),
          (0, eqJsx.jsxs)("div", {
            className: "grid grid-cols-1 md:grid-cols-12 gap-3 items-start shrink-0",
            children: [
              (0, eqJsx.jsxs)("div", {
                className: "md:col-span-5 rounded-xl ruins-surface-inset p-3 space-y-2.5",
                children: [
                  (0, eqJsx.jsx)(r1, {
                    mode: previewMode,
                    characterId: selectedCharacter,
                    weaponId: equippedWeapon,
                    petId: selectedPet,
                    graphicsQuality,
                    heightClass: "preview-3d-box",
                    equipmentVisuals: equipMods?.visuals || null
                  }),
                  (0, eqJsx.jsxs)("div", {
                    className: "grid grid-cols-2 gap-x-3 gap-y-1 pt-2 border-t border-slate-800/85 text-[11px] tabular-nums text-slate-200",
                    children: [
                      (0, eqJsx.jsxs)("div", { className: "flex justify-between", children: [(0, eqJsx.jsx)("span", { className: "text-slate-400", children: "Serang" }), (0, eqJsx.jsxs)("span", { className: "font-bold text-amber-200", children: ["+", wDmg, " / -", atkSpdPct, "%CD"] })] }),
                      (0, eqJsx.jsxs)("div", { className: "flex justify-between", children: [(0, eqJsx.jsx)("span", { className: "text-slate-400", children: "HP/Perisai" }), (0, eqJsx.jsxs)("span", { className: "font-bold text-emerald-300", children: ["+", hpBonus, "/+", shieldBonus] })] }),
                      (0, eqJsx.jsxs)("div", { className: "flex justify-between", children: [(0, eqJsx.jsx)("span", { className: "text-slate-400", children: "Gerak" }), (0, eqJsx.jsxs)("span", { className: "font-bold text-teal-300", children: ["+", movePct, "%"] })] }),
                      (0, eqJsx.jsxs)("div", { className: "flex justify-between", children: [(0, eqJsx.jsx)("span", { className: "text-slate-400", children: "CD/Radius" }), (0, eqJsx.jsxs)("span", { className: "font-bold text-sky-300", children: ["-", cdPct, "% / +", radPct, "%"] })] }),
                      (0, eqJsx.jsxs)("div", { className: "flex justify-between", children: [(0, eqJsx.jsx)("span", { className: "text-slate-400", children: "Magnet" }), (0, eqJsx.jsxs)("span", { className: "font-bold text-amber-300", children: ["+", magnetBonus, "m"] })] }),
                      (0, eqJsx.jsxs)("div", { className: "flex justify-between", children: [(0, eqJsx.jsx)("span", { className: "text-slate-400", children: "Ulti" }), (0, eqJsx.jsxs)("span", { className: "font-bold text-cyan-300", children: ["+", ultiPct, "%"] })] })
                    ]
                  })
                ]
              }),
              (0, eqJsx.jsxs)("div", {
                className: "md:col-span-7 space-y-2.5",
                children: [
                  tab === "equipment" && EQUIPMENT_SLOTS.map((slot) => {
                    let itemIds = EQUIPMENT_ITEMS_BY_SLOT[slot.id] || [];
                    return (0, eqJsx.jsxs)("section", {
                      className: "rounded-xl ruins-surface-inset p-2.5 space-y-2",
                      children: [
                        (0, eqJsx.jsxs)("div", {
                          className: "flex items-center justify-between gap-2 text-xs font-display font-bold text-amber-200",
                          children: [
                            (0, eqJsx.jsxs)("span", { className: "flex items-center gap-1.5", children: [getSlotIcon(slot.id, "w-3.5 h-3.5 text-amber-400"), (0, eqJsx.jsx)("span", { children: slot.label })] }),
                            (0, eqJsx.jsx)("span", { className: "text-[10px] font-normal text-slate-400", children: "1 peran aktif" })
                          ]
                        }),
                        (0, eqJsx.jsx)("div", {
                          className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
                          children: itemIds.map((itemId) => {
                            let item = EQUIPMENT_ITEMS[itemId];
                            if (!item) return null;
                            let isOwned = item.starter || ownedSet.has(item.id);
                            let isEquipped = equipped[slot.id] === item.id;
                            let canAfford = shards >= item.cost;
                            return (0, eqJsx.jsxs)("div", {
                              style: isEquipped ? { borderColor: item.accentHex, boxShadow: `0 0 0 1px ${item.accentHex}55` } : void 0,
                              className: `rounded-xl p-2 border flex flex-col justify-between gap-2 ${isEquipped ? "bg-slate-800/95" : isOwned ? "bg-slate-900/80 border-slate-700/80" : "bg-slate-950/75 border-slate-800/85"}`,
                              children: [
                                (0, eqJsx.jsxs)("div", {
                                  className: "space-y-1",
                                  children: [
                                    (0, eqJsx.jsxs)("div", {
                                      className: "flex items-center justify-between gap-1",
                                      children: [
                                        (0, eqJsx.jsx)("span", { className: "font-display text-xs font-bold text-slate-100 leading-tight", children: item.name }),
                                        (0, eqJsx.jsx)("span", { className: "w-2 h-2 rounded-full shrink-0", style: { backgroundColor: item.accentHex } })
                                      ]
                                    }),
                                    item.roleLabel && (0, eqJsx.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wider", style: { color: item.accentHex }, children: item.roleLabel }),
                                    (0, eqJsx.jsx)("p", { className: "text-[11px] text-slate-300 leading-snug", children: item.effectText })
                                  ]
                                }),
                                isEquipped ? (0, eqJsx.jsxs)("div", {
                                  className: "min-h-[30px] px-2 py-1 rounded-lg bg-amber-500/18 border border-amber-400/50 text-amber-200 text-[11px] font-bold flex items-center justify-center gap-1",
                                  children: [(0, eqJsx.jsx)(dd, { className: "w-3 h-3 text-amber-300" }), (0, eqJsx.jsx)("span", { children: "Aktif" })]
                                }) : isOwned ? (0, eqJsx.jsx)("button", {
                                  type: "button",
                                  onClick: () => onEquipItem(slot.id, item.id),
                                  className: "min-h-[30px] px-2 py-1 rounded-lg ruins-btn-ghost text-slate-100 text-[11px] font-bold cursor-pointer",
                                  children: "Pasang"
                                }) : (0, eqJsx.jsxs)("button", {
                                  type: "button",
                                  onClick: () => canAfford ? onBuyItem(item.id) : openShopFor("equipment"),
                                  className: `min-h-[30px] px-2 py-1 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-900 border border-slate-700/80 text-slate-400"}`,
                                  children: [
                                    canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3 h-3" }) : (0, eqJsx.jsx)(hd, { className: "w-3 h-3 text-amber-300" }),
                                    (0, eqJsx.jsxs)("span", { children: [canAfford ? "Beli " : "Shop ", formatShards(item.cost)] })
                                  ]
                                })
                              ]
                            }, item.id);
                          })
                        })
                      ]
                    }, slot.id);
                  }),
                  tab === "character" && (0, eqJsx.jsxs)("div", {
                    className: "space-y-2",
                    children: [
                      (0, eqJsx.jsx)("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
                        children: uU.map((id) => {
                          let ch = Sn[id];
                          let isOwned = id === STARTER_CHARACTER_ID || ownedChars.has(id);
                          let isActive = selectedCharacter === id;
                          let cost = CHARACTER_SHOP_COSTS[id] || 0;
                          return (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => isOwned ? onSelectCharacter && onSelectCharacter(id) : openShopFor("character"),
                            style: isActive ? { borderColor: ch.accentHex, boxShadow: `0 0 0 1px ${ch.accentHex}55` } : void 0,
                            className: `text-left rounded-xl p-2.5 border flex items-center justify-between gap-2 cursor-pointer ${isActive ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset hover:border-slate-500" : "bg-slate-950/80 border-slate-800/85 opacity-80"}`,
                            children: [
                              (0, eqJsx.jsxs)("div", {
                                className: "flex items-center gap-2.5 min-w-0",
                                children: [
                                  (0, eqJsx.jsx)("div", { className: "w-11 h-11 rounded-lg overflow-hidden border shrink-0", style: { borderColor: isOwned ? ch.accentHex : "rgba(148,163,184,0.25)" }, children: (0, eqJsx.jsx)(a1, { id, className: "w-full h-full" }) }),
                                  (0, eqJsx.jsxs)("div", {
                                    className: "min-w-0",
                                    children: [
                                      (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-slate-100 truncate", children: ch.name }),
                                      (0, eqJsx.jsxs)("div", { className: "text-[10px] text-slate-400 tabular-nums", children: [ch.maxHealth, " HP \xB7 ", ch.moveSpeed, " m/d"] })
                                    ]
                                  })
                                ]
                              }),
                              isActive ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-amber-300 shrink-0", children: "Aktif" }) : isOwned ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-slate-300 shrink-0", children: "Pilih" }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), formatShards(cost)] })
                            ]
                          }, id);
                        })
                      }),
                      selectedCharacter === "dragon_tamer" && onSelectVaelUltiMode && (0, eqJsx.jsxs)("div", {
                        className: "rounded-xl ruins-surface-inset p-2.5 space-y-1.5",
                        children: [
                          (0, eqJsx.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wider text-orange-300", children: "Mode Ulti Vael" }),
                          (0, eqJsx.jsxs)("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: [
                              (0, eqJsx.jsx)("button", { type: "button", onClick: () => onSelectVaelUltiMode("dragon"), className: `py-1.5 px-2.5 rounded-lg border text-xs font-bold cursor-pointer ${vaelUltiMode === "dragon" ? "bg-orange-500/20 border-orange-400 text-orange-200" : "ruins-btn-ghost"}`, children: "Naga Api" }),
                              (0, eqJsx.jsx)("button", { type: "button", onClick: () => onSelectVaelUltiMode("tornado"), className: `py-1.5 px-2.5 rounded-lg border text-xs font-bold cursor-pointer ${vaelUltiMode === "tornado" ? "bg-amber-500/20 border-amber-400 text-amber-200" : "ruins-btn-ghost"}`, children: "Tornado Api" })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  tab === "weapon" && (0, eqJsx.jsx)("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
                    children: dU.map((id) => {
                      let wp = Vi[id];
                      let isOwned = id === STARTER_WEAPON_ID || ownedWeapons.has(id);
                      let isActive = equippedWeapon === id;
                      let cost = WEAPON_SHOP_COSTS[id] || 0;
                      return (0, eqJsx.jsxs)("button", {
                        type: "button",
                        onClick: () => isOwned ? onSelectWeapon && onSelectWeapon(id) : openShopFor("weapon"),
                        style: isActive ? { borderColor: wp.colorHex, boxShadow: `0 0 0 1px ${wp.colorHex}55` } : void 0,
                        className: `text-left rounded-xl p-2.5 border flex items-center justify-between gap-2 cursor-pointer ${isActive ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset hover:border-slate-500" : "bg-slate-950/80 border-slate-800/85 opacity-80"}`,
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "flex items-center gap-2.5 min-w-0",
                            children: [
                              (0, eqJsx.jsx)("div", { className: "w-11 h-11 rounded-lg overflow-hidden border shrink-0", style: { borderColor: isOwned ? wp.colorHex : "rgba(148,163,184,0.25)" }, children: (0, eqJsx.jsx)(n1, { id, className: "w-full h-full" }) }),
                              (0, eqJsx.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-slate-100 truncate", children: wp.name }),
                                  (0, eqJsx.jsxs)("div", { className: "text-[10px] text-slate-400 tabular-nums", children: [wp.damage, " Dmg \xB7 ", wp.range, "m"] })
                                ]
                              })
                            ]
                          }),
                          isActive ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-amber-300 shrink-0", children: "Aktif" }) : isOwned ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-slate-300 shrink-0", children: "Pasang" }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), formatShards(cost)] })
                        ]
                      }, id);
                    })
                  }),
                  tab === "pet" && (0, eqJsx.jsxs)("div", {
                    className: "space-y-2.5",
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "rounded-xl ruins-surface-inset px-2.5 py-2 flex items-center justify-between gap-2",
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "min-w-0",
                            children: [
                              (0, eqJsx.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400", children: "Status Pet Aktif" }),
                              (0, eqJsx.jsx)("div", { className: "text-xs font-display font-bold text-slate-100 truncate", children: selectedPet === "none" ? "Tanpa Pet (Dilepas)" : (di[selectedPet]?.name || "Rubah Bara") })
                            ]
                          }),
                          selectedPet !== "none" ? (0, eqJsx.jsx)("button", {
                            type: "button",
                            onClick: () => onSelectPet && onSelectPet("none"),
                            className: "min-h-[34px] px-3 py-1 rounded-lg bg-rose-500/18 hover:bg-rose-500/28 border border-rose-400/55 text-rose-200 text-xs font-bold shrink-0 cursor-pointer",
                            children: "Lepas Pet"
                          }) : (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-slate-400 shrink-0", children: "Pilih Pet di bawah" })
                        ]
                      }),
                      dragonEggState === "egg" && (0, eqJsx.jsxs)("div", {
                        className: "dragon-egg-card",
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "flex items-center gap-2.5 min-w-0",
                            children: [
                              (0, eqJsx.jsx)("div", { className: "w-11 h-11 rounded-xl overflow-hidden border border-amber-400/70 shrink-0", children: (0, eqJsx.jsx)(i1, { id: "baby_dragon", className: "w-full h-full" }) }),
                              (0, eqJsx.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-amber-200 truncate", children: "Telur Naga Siap Menetas!" }),
                                  (0, eqJsx.jsx)("div", { className: "text-[11px] text-amber-100/80 leading-snug", children: "Tetaskan menjadi pet Naga Kecil untuk bertarung bersamamu." })
                                ]
                              })
                            ]
                          }),
                          (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => onHatchDragonEgg && onHatchDragonEgg(),
                            className: "dragon-egg-btn",
                            children: [
                              (0, eqJsx.jsx)(qi, { className: "w-3.5 h-3.5" }),
                              (0, eqJsx.jsx)("span", { children: "Tetaskan Telur Naga" })
                            ]
                          })
                        ]
                      }),
                      (0, eqJsx.jsx)("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
                        children: fU.map((id) => {
                          let pt = di[id];
                          let isOwned = id === STARTER_PET_ID || ownedPets.has(id);
                          let isActive = selectedPet === id;
                          let cost = PET_SHOP_COSTS[id] || 0;
                          let isEggPet = pt.unlockSource === "dragon_egg";
                          let canHatch = isEggPet && !isOwned && dragonEggState === "egg";
                          return (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => isOwned ? onSelectPet && onSelectPet(isActive ? "none" : id) : canHatch ? onHatchDragonEgg && onHatchDragonEgg() : openShopFor("pet"),
                            style: isActive ? { borderColor: pt.accentHex, boxShadow: `0 0 0 1px ${pt.accentHex}55` } : void 0,
                            className: `text-left rounded-xl p-2.5 border flex items-center justify-between gap-2 cursor-pointer ${isActive ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset hover:border-slate-500" : canHatch ? "bg-amber-950/35 border-amber-400/65 hover:border-amber-300" : "bg-slate-950/80 border-slate-800/85 opacity-80"}`,
                            children: [
                              (0, eqJsx.jsxs)("div", {
                                className: "flex items-center gap-2.5 min-w-0",
                                children: [
                                  (0, eqJsx.jsx)("div", { className: "w-11 h-11 rounded-lg overflow-hidden border shrink-0", style: { borderColor: isOwned || canHatch ? pt.accentHex : "rgba(148,163,184,0.25)" }, children: (0, eqJsx.jsx)(i1, { id, className: "w-full h-full" }) }),
                                  (0, eqJsx.jsxs)("div", {
                                    className: "min-w-0",
                                    children: [
                                      (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-slate-100 truncate", children: pt.name }),
                                      (0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 truncate", children: pt.role })
                                    ]
                                  })
                                ]
                              }),
                              isActive ? (0, eqJsx.jsx)("span", { className: "px-2 py-0.5 rounded bg-rose-500/20 border border-rose-400/50 text-[10px] font-bold text-rose-200 shrink-0", children: "Lepas" }) : isOwned ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-emerald-300 shrink-0", children: "Pasang" }) : canHatch ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold text-amber-300 shrink-0", children: "Tetaskan" }) : isEggPet ? (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), "Lv.10"] }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), formatShards(cost)] })
                            ]
                          }, id);
                        })
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0, eqJsx.jsxs)("div", {
            className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-800/85",
            children: [
              (0, eqJsx.jsx)("button", {
                type: "button",
                onClick: onClose,
                className: "min-h-[40px] px-4 rounded-xl ruins-btn-ghost text-xs font-bold cursor-pointer",
                children: "Tutup"
              }),
              (0, eqJsx.jsxs)("button", {
                type: "button",
                onClick: onStartExpedition,
                className: "min-h-[42px] px-6 rounded-xl ruins-btn-gold font-display text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  (0, eqJsx.jsx)(Yl, { className: "w-4 h-4 fill-slate-950" }),
                  (0, eqJsx.jsx)("span", { children: gameStatus === "playing" ? "Lanjut" : "Mulai" })
                ]
              })
            ]
          })
        ]
      })
    })
  });
}
function ShopModal({ armory, initialTab = "character", selectedCharacter, selectedPet, equippedWeapon, feedback, onBuyUnlock, onSelectPet, onBuyItem, onEquipItem, onBuyPassive, onHatchDragonEgg, onOpenEquipment, onClose }) {
  let [tab, setTab] = (0, React.useState)(initialTab || "character");
  let [previewItem, setPreviewItem] = (0, React.useState)(null);
  (0, React.useEffect)(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);
  (0, React.useEffect)(() => {
    setPreviewItem(null);
  }, [tab]);
  let shards = armory?.relicShards ?? 0;
  let ownedSet = new Set(armory?.ownedItems || []);
  let ownedChars = new Set(armory?.ownedCharacters || [STARTER_CHARACTER_ID]);
  let ownedPets = new Set(armory?.ownedPets || [STARTER_PET_ID]);
  let ownedWeapons = new Set(armory?.ownedWeapons || [STARTER_WEAPON_ID]);
  let dragonEggState = armory?.dragonEggState || "none";
  let equipped = armory?.equipped || {};
  let passives = armory?.passives || {};
  let tabs = [
    { id: "character", label: "Karakter" },
    { id: "weapon", label: "Senjata" },
    { id: "pet", label: "Pet" },
    { id: "equipment", label: "Equipment" },
    { id: "passives", label: "Pasif" }
  ];

  let getShopTierMeta = (cost) => {
    if (cost >= 13000) return { label: "Langka", color: "#f472b6" };
    if (cost >= 7000) return { label: "Tinggi", color: "#c084fc" };
    if (cost >= 3500) return { label: "Menengah", color: "#38bdf8" };
    return { label: "Awal", color: "#34d399" };
  };

  return (0, eqJsx.jsx)("div", {
    className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto",
    onPointerDown: (ev) => ev.stopPropagation(),
    children: (0, eqJsx.jsx)("div", {
      className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner",
      style: {
        paddingTop: "max(10px, env(safe-area-inset-top))",
        paddingBottom: "max(10px, env(safe-area-inset-bottom))",
        paddingLeft: "max(10px, env(safe-area-inset-left))",
        paddingRight: "max(10px, env(safe-area-inset-right))"
      },
      children: (0, eqJsx.jsxs)("div", {
        className: "w-full max-w-3xl rounded-2xl ruins-panel p-3.5 sm:p-5 flex flex-col gap-3 menu-scroll-panel",
        children: [
          (0, eqJsx.jsxs)("div", {
            className: "flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800/85",
            children: [
              (0, eqJsx.jsxs)("div", {
                children: [
                  (0, eqJsx.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-widest text-amber-300", children: "Toko" }),
                  (0, eqJsx.jsx)("h2", { className: "font-ruins ruins-title-gold text-lg sm:text-xl font-bold tracking-wide", children: "Toko Relik" })
                ]
              }),
              (0, eqJsx.jsxs)("div", {
                className: "flex items-center gap-2 shrink-0",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    title: "Saldo Diamond",
                    className: "flex items-center gap-1.5 text-xs font-bold text-amber-300 tabular-nums px-2.5 py-1.5 rounded-lg ruins-surface-inset",
                    children: [
                      (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5 text-amber-400" }),
                      (0, eqJsx.jsx)("span", { children: formatShards(shards) }),
                      (0, eqJsx.jsx)("span", { className: "hidden sm:inline text-[10px] text-amber-200/80 font-semibold", children: "Diamond" })
                    ]
                  }),
                  onOpenEquipment && (0, eqJsx.jsxs)("button", {
                    type: "button",
                    onClick: onOpenEquipment,
                    className: "min-h-[36px] px-3 py-1.5 rounded-lg ruins-btn-ghost text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer",
                    children: [
                      (0, eqJsx.jsx)(Ts, { className: "w-3.5 h-3.5 text-amber-300" }),
                      (0, eqJsx.jsx)("span", { children: "Equipment" })
                    ]
                  }),
                  (0, eqJsx.jsx)("button", {
                    type: "button",
                    onClick: onClose,
                    "aria-label": "Tutup toko relik",
                    className: "min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer",
                    children: (0, eqJsx.jsx)(xd, { className: "w-4 h-4 text-slate-300" })
                  })
                ]
              })
            ]
          }),
          feedback && feedback.text && (0, eqJsx.jsxs)("div", {
            role: "status",
            className: `shop-toast ${feedback.tone === "warn" ? "shop-toast-warn" : "shop-toast-ok"}`,
            children: [
              feedback.tone === "warn" ? (0, eqJsx.jsx)(hd, { className: "w-4 h-4 shrink-0" }) : (0, eqJsx.jsx)(dd, { className: "w-4 h-4 shrink-0" }),
              (0, eqJsx.jsx)("span", { children: feedback.text })
            ]
          }),
          (0, eqJsx.jsx)("nav", {
            "aria-label": "Kategori Toko Relik",
            className: "modal-tabs-row",
            children: tabs.map((item) => (0, eqJsx.jsx)("button", {
              type: "button",
              onClick: () => setTab(item.id),
              className: `modal-tab-btn ${tab === item.id ? "modal-tab-btn-active" : ""}`,
              children: item.label
            }, item.id))
          }),
          previewItem && (() => {
            let pKind = previewItem.kind, pId = previewItem.id;
            if (pKind === "character" && Sn[pId]) {
              let ch = Sn[pId], role = getHeroCoopRole(pId), cost = CHARACTER_SHOP_COSTS[pId] || 0, canAfford = shards >= cost;
              return (0, eqJsx.jsxs)("div", {
                className: "rounded-xl bg-slate-900/95 border border-amber-400/55 p-3 space-y-2",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-start justify-between gap-2.5",
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                          (0, eqJsx.jsx)("div", { className: "w-12 h-12 rounded-xl overflow-hidden border shrink-0", style: { borderColor: ch.accentHex }, children: (0, eqJsx.jsx)(a1, { id: pId, className: "w-full h-full" }) }),
                          (0, eqJsx.jsxs)("div", {
                            className: "min-w-0",
                            children: [
                              (0, eqJsx.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [(0, eqJsx.jsx)("span", { className: "font-display text-sm font-bold text-slate-50", children: ch.name }), (0, eqJsx.jsx)("span", { className: "text-[11px] font-bold", style: { color: role.accentHex }, children: role.label })] }),
                              (0, eqJsx.jsxs)("div", { className: "text-[11px] text-slate-300 tabular-nums", children: [ch.maxHealth, " HP · ", ch.moveSpeed, " m/d · Co-op: ", role.bonusSummary] })
                            ]
                          })
                        ]
                      }),
                      (0, eqJsx.jsx)("button", { type: "button", onClick: () => setPreviewItem(null), "aria-label": "Tutup pratinjau", className: "w-7 h-7 rounded-lg ruins-btn-ghost flex items-center justify-center shrink-0 cursor-pointer", children: (0, eqJsx.jsx)(xd, { className: "w-3.5 h-3.5 text-slate-300" }) })
                    ]
                  }),
                  (0, eqJsx.jsxs)("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-300",
                    children: [
                      (0, eqJsx.jsxs)("div", { className: "rounded-lg ruins-surface-inset px-2.5 py-1.5", children: [(0, eqJsx.jsxs)("div", { className: "font-bold text-amber-200", children: ["Skill E: ", ch.skillName] }), (0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-300 leading-snug", children: ch.skillSummary })] }),
                      (0, eqJsx.jsxs)("div", { className: "rounded-lg ruins-surface-inset px-2.5 py-1.5", children: [(0, eqJsx.jsxs)("div", { className: "font-bold text-cyan-200", children: ["Ulti R: ", ch.ultiName] }), (0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-300 leading-snug", children: ch.ultiSummary })] })
                    ]
                  }),
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center justify-between gap-2 pt-0.5",
                    children: [
                      (0, eqJsx.jsx)("span", { className: "text-[10px] text-slate-400 truncate", children: role.tacticalTip }),
                      (0, eqJsx.jsxs)("button", { type: "button", onClick: () => { onBuyUnlock && onBuyUnlock("character", pId); if (canAfford) setPreviewItem(null); }, className: `min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-800 border border-slate-700 text-slate-400"}`, children: [canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsxs)("span", { children: ["Beli · ", formatShards(cost)] })] })
                    ]
                  })
                ]
              });
            }
            if (pKind === "weapon" && Vi[pId]) {
              let wp = Vi[pId], cost = WEAPON_SHOP_COSTS[pId] || 0, canAfford = shards >= cost;
              return (0, eqJsx.jsxs)("div", {
                className: "rounded-xl bg-slate-900/95 border border-cyan-400/55 p-3 space-y-2",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-start justify-between gap-2.5",
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                          (0, eqJsx.jsx)("div", { className: "w-12 h-12 rounded-xl overflow-hidden border shrink-0", style: { borderColor: wp.colorHex }, children: (0, eqJsx.jsx)(n1, { id: pId, className: "w-full h-full" }) }),
                          (0, eqJsx.jsxs)("div", {
                            className: "min-w-0",
                            children: [
                              (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-slate-50", children: wp.name }),
                              (0, eqJsx.jsxs)("div", { className: "text-[11px] text-slate-300 tabular-nums", children: ["Damage ", wp.damage, " · Jarak ", wp.range, "m · CD ", wp.cooldown, "d"] })
                            ]
                          })
                        ]
                      }),
                      (0, eqJsx.jsx)("button", { type: "button", onClick: () => setPreviewItem(null), "aria-label": "Tutup pratinjau", className: "w-7 h-7 rounded-lg ruins-btn-ghost flex items-center justify-center shrink-0 cursor-pointer", children: (0, eqJsx.jsx)(xd, { className: "w-3.5 h-3.5 text-slate-300" }) })
                    ]
                  }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-lg ruins-surface-inset px-2.5 py-1.5 text-[11px] text-slate-300", children: [(0, eqJsx.jsxs)("span", { className: "font-bold text-amber-200", children: ["Skill Q (", wp.weaponSkillName, "): "] }), wp.weaponSkillSummary] }),
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center justify-between gap-2",
                    children: [
                      (0, eqJsx.jsx)("span", { className: "text-[10px] text-slate-400 truncate", children: wp.summary }),
                      (0, eqJsx.jsxs)("button", { type: "button", onClick: () => { onBuyUnlock && onBuyUnlock("weapon", pId); if (canAfford) setPreviewItem(null); }, className: `min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-800 border border-slate-700 text-slate-400"}`, children: [canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsxs)("span", { children: ["Beli · ", formatShards(cost)] })] })
                    ]
                  })
                ]
              });
            }
            if (pKind === "pet" && di[pId]) {
              let pt = di[pId], cost = PET_SHOP_COSTS[pId] || 0, canAfford = shards >= cost, isEgg = pt.unlockSource === "dragon_egg";
              return (0, eqJsx.jsxs)("div", {
                className: "rounded-xl bg-slate-900/95 border border-emerald-400/55 p-3 space-y-2",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-start justify-between gap-2.5",
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                          (0, eqJsx.jsx)("div", { className: "w-12 h-12 rounded-xl overflow-hidden border shrink-0", style: { borderColor: pt.accentHex }, children: (0, eqJsx.jsx)(i1, { id: pId, className: "w-full h-full" }) }),
                          (0, eqJsx.jsxs)("div", {
                            className: "min-w-0",
                            children: [
                              (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-slate-50", children: pt.name }),
                              (0, eqJsx.jsxs)("div", { className: "text-[11px] text-slate-300", children: [pt.role, " · CD ", pt.cooldownSec, "d"] })
                            ]
                          })
                        ]
                      }),
                      (0, eqJsx.jsx)("button", { type: "button", onClick: () => setPreviewItem(null), "aria-label": "Tutup pratinjau", className: "w-7 h-7 rounded-lg ruins-btn-ghost flex items-center justify-center shrink-0 cursor-pointer", children: (0, eqJsx.jsx)(xd, { className: "w-3.5 h-3.5 text-slate-300" }) })
                    ]
                  }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-lg ruins-surface-inset px-2.5 py-1.5 text-[11px] text-slate-300 space-y-0.5", children: [(0, eqJsx.jsxs)("div", { children: [(0, eqJsx.jsx)("span", { className: "font-bold text-emerald-300", children: "Aksi: " }), pt.abilitySummary] }), (0, eqJsx.jsxs)("div", { className: "text-[10px] text-slate-400", children: ["Pasif: ", pt.passiveSummary] })] }),
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center justify-between gap-2",
                    children: [
                      (0, eqJsx.jsx)("span", { className: "text-[10px] text-slate-400 truncate", children: isEgg ? "Didapat dari menyegel Naga Iblis Lv.10 & menetaskan Telur Naga." : "Pet aktif membantu otomatis selama pertarungan." }),
                      !isEgg && (0, eqJsx.jsxs)("button", { type: "button", onClick: () => { onBuyUnlock && onBuyUnlock("pet", pId); if (canAfford) setPreviewItem(null); }, className: `min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-800 border border-slate-700 text-slate-400"}`, children: [canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsxs)("span", { children: ["Beli · ", formatShards(cost)] })] })
                    ]
                  })
                ]
              });
            }
            return null;
          })(),
          tab === "character" && (0, eqJsx.jsx)("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
            children: uU.map((id) => {
              let ch = Sn[id];
              if (!ch) return null;
              let role = getHeroCoopRole(id);
              let isOwned = id === STARTER_CHARACTER_ID || ownedChars.has(id);
              let isActive = selectedCharacter === id;
              let cost = CHARACTER_SHOP_COSTS[id] || 0;
              let canAfford = shards >= cost;
              let isPreviewed = previewItem?.kind === "character" && previewItem?.id === id;
              return (0, eqJsx.jsxs)("div", {
                style: isActive ? { borderColor: ch.accentHex, boxShadow: `0 0 0 1px ${ch.accentHex}55` } : void 0,
                className: `rounded-xl p-2.5 border flex flex-col justify-between gap-2 ${isActive ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset" : isPreviewed ? "bg-slate-900/95 border-amber-400/60" : "bg-slate-950/85 border-slate-800/90"}`,
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center gap-2.5",
                    children: [
                      (0, eqJsx.jsx)("div", {
                        className: `w-11 h-11 rounded-xl overflow-hidden border shrink-0 ${isOwned ? "" : "opacity-65"}`,
                        style: { borderColor: isOwned ? ch.accentHex : "rgba(148,163,184,0.25)" },
                        children: (0, eqJsx.jsx)(a1, { id, className: "w-full h-full" })
                      }),
                      (0, eqJsx.jsxs)("div", {
                        className: "min-w-0 flex-1 space-y-0.5",
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "flex items-center justify-between gap-1.5",
                            children: [
                              (0, eqJsx.jsx)("h3", { className: "font-display text-sm font-bold text-slate-50 truncate", children: ch.name }),
                              isOwned ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold uppercase text-emerald-300 shrink-0", children: id === STARTER_CHARACTER_ID ? "Starter" : "Terbuka" }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), (0, eqJsx.jsx)(Vl, { className: "w-3 h-3 text-amber-400" }), formatShards(cost)] })
                            ]
                          }),
                          (0, eqJsx.jsxs)("div", { className: "text-[11px] text-slate-400 tabular-nums truncate", children: [!isOwned && cost > 0 && (0, eqJsx.jsxs)(eqJsx.Fragment, { children: [(0, eqJsx.jsx)("span", { style: { color: getShopTierMeta(cost).color }, className: "font-bold", children: getShopTierMeta(cost).label }), " · "] }), (0, eqJsx.jsx)("span", { style: { color: role.accentHex }, className: "font-semibold", children: role.shortLabel }), " \xB7 ", ch.maxHealth, " HP \xB7 ", ch.skillName] })
                        ]
                      })
                    ]
                  }),
                  isActive ? (0, eqJsx.jsxs)("div", {
                    className: "min-h-[34px] px-3 py-1 rounded-lg bg-amber-500/18 border border-amber-400/50 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
                    children: [(0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsx)("span", { children: "Aktif" })]
                  }) : isOwned ? (0, eqJsx.jsx)("button", {
                    type: "button",
                    onClick: () => onBuyUnlock && onBuyUnlock("character", id),
                    className: "min-h-[34px] px-3 py-1 rounded-lg ruins-btn-ghost text-slate-100 text-xs font-bold cursor-pointer",
                    children: "Pakai"
                  }) : (0, eqJsx.jsxs)("div", {
                    className: "flex items-center gap-1.5",
                    children: [
                      (0, eqJsx.jsxs)("button", {
                        type: "button",
                        onClick: () => setPreviewItem(isPreviewed ? null : { kind: "character", id }),
                        className: `min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer ${isPreviewed ? "bg-amber-400/20 border border-amber-400 text-amber-200" : "ruins-btn-ghost text-slate-200"}`,
                        children: [(0, eqJsx.jsx)(Om, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: "Pratinjau" })]
                      }),
                      (0, eqJsx.jsxs)("button", {
                        type: "button",
                        onClick: () => onBuyUnlock && onBuyUnlock("character", id),
                        className: `flex-1 min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-900 border border-slate-700/80 text-slate-400"}`,
                        children: [
                          canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }),
                          (0, eqJsx.jsxs)("span", { children: ["Beli \xB7 ", formatShards(cost)] })
                        ]
                      })
                    ]
                  })
                ]
              }, id);
            })
          }),
          tab === "weapon" && (0, eqJsx.jsx)("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
            children: dU.map((id) => {
              let wp = Vi[id];
              if (!wp) return null;
              let isOwned = id === STARTER_WEAPON_ID || ownedWeapons.has(id);
              let isActive = equippedWeapon === id;
              let cost = WEAPON_SHOP_COSTS[id] || 0;
              let canAfford = shards >= cost;
              let isPreviewed = previewItem?.kind === "weapon" && previewItem?.id === id;
              return (0, eqJsx.jsxs)("div", {
                style: isActive ? { borderColor: wp.colorHex, boxShadow: `0 0 0 1px ${wp.colorHex}55` } : void 0,
                className: `rounded-xl p-2.5 border flex flex-col justify-between gap-2 ${isActive ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset" : isPreviewed ? "bg-slate-900/95 border-cyan-400/60" : "bg-slate-950/85 border-slate-800/90"}`,
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center gap-2.5",
                    children: [
                      (0, eqJsx.jsx)("div", {
                        className: `w-11 h-11 rounded-xl overflow-hidden border shrink-0 ${isOwned ? "" : "opacity-65"}`,
                        style: { borderColor: isOwned ? wp.colorHex : "rgba(148,163,184,0.25)" },
                        children: (0, eqJsx.jsx)(n1, { id, className: "w-full h-full" })
                      }),
                      (0, eqJsx.jsxs)("div", {
                        className: "min-w-0 flex-1 space-y-0.5",
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "flex items-center justify-between gap-1.5",
                            children: [
                              (0, eqJsx.jsx)("h3", { className: "font-display text-sm font-bold text-slate-50 truncate", children: wp.name }),
                              isOwned ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold uppercase text-emerald-300 shrink-0", children: id === STARTER_WEAPON_ID ? "Starter" : "Terbuka" }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), (0, eqJsx.jsx)(Vl, { className: "w-3 h-3 text-amber-400" }), formatShards(cost)] })
                            ]
                          }),
                          (0, eqJsx.jsxs)("div", { className: "text-[11px] text-slate-400 tabular-nums truncate", children: [!isOwned && cost > 0 && (0, eqJsx.jsxs)(eqJsx.Fragment, { children: [(0, eqJsx.jsx)("span", { style: { color: getShopTierMeta(cost).color }, className: "font-bold", children: getShopTierMeta(cost).label }), " · "] }), wp.damage, " Dmg \xB7 ", wp.range, "m \xB7 ", wp.weaponSkillName] })
                        ]
                      })
                    ]
                  }),
                  isActive ? (0, eqJsx.jsxs)("div", {
                    className: "min-h-[34px] px-3 py-1 rounded-lg bg-amber-500/18 border border-amber-400/50 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
                    children: [(0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsx)("span", { children: "Aktif" })]
                  }) : isOwned ? (0, eqJsx.jsx)("button", {
                    type: "button",
                    onClick: () => onBuyUnlock && onBuyUnlock("weapon", id),
                    className: "min-h-[34px] px-3 py-1 rounded-lg ruins-btn-ghost text-slate-100 text-xs font-bold cursor-pointer",
                    children: "Pasang"
                  }) : (0, eqJsx.jsxs)("div", {
                    className: "flex items-center gap-1.5",
                    children: [
                      (0, eqJsx.jsxs)("button", {
                        type: "button",
                        onClick: () => setPreviewItem(isPreviewed ? null : { kind: "weapon", id }),
                        className: `min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer ${isPreviewed ? "bg-cyan-400/20 border border-cyan-400 text-cyan-200" : "ruins-btn-ghost text-slate-200"}`,
                        children: [(0, eqJsx.jsx)(Om, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: "Pratinjau" })]
                      }),
                      (0, eqJsx.jsxs)("button", {
                        type: "button",
                        onClick: () => onBuyUnlock && onBuyUnlock("weapon", id),
                        className: `flex-1 min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-900 border border-slate-700/80 text-slate-400"}`,
                        children: [
                          canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }),
                          (0, eqJsx.jsxs)("span", { children: ["Beli \xB7 ", formatShards(cost)] })
                        ]
                      })
                    ]
                  })
                ]
              }, id);
            })
          }),
          tab === "pet" && (0, eqJsx.jsxs)("div", {
            className: "space-y-2.5",
            children: [
              dragonEggState === "egg" && (0, eqJsx.jsxs)("div", {
                className: "dragon-egg-card",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center gap-2.5 min-w-0",
                    children: [
                      (0, eqJsx.jsx)("div", { className: "w-11 h-11 rounded-xl overflow-hidden border border-amber-400/70 shrink-0", children: (0, eqJsx.jsx)(i1, { id: "baby_dragon", className: "w-full h-full" }) }),
                      (0, eqJsx.jsxs)("div", {
                        className: "min-w-0",
                        children: [
                          (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-amber-200 truncate", children: "Telur Naga Siap Menetas!" }),
                          (0, eqJsx.jsx)("div", { className: "text-[11px] text-amber-100/80 leading-snug", children: "Hadiah menyegel Naga Iblis Lv.10. Tetaskan untuk membuka Naga Kecil." })
                        ]
                      })
                    ]
                  }),
                  (0, eqJsx.jsxs)("button", {
                    type: "button",
                    onClick: () => onHatchDragonEgg && onHatchDragonEgg(),
                    className: "dragon-egg-btn",
                    children: [
                      (0, eqJsx.jsx)(qi, { className: "w-3.5 h-3.5" }),
                      (0, eqJsx.jsx)("span", { children: "Tetaskan Telur Naga" })
                    ]
                  })
                ]
              }),
              (0, eqJsx.jsx)("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
                children: fU.map((id) => {
                  let pt = di[id];
                  if (!pt) return null;
                  let isOwned = id === STARTER_PET_ID || ownedPets.has(id);
                  let isActive = selectedPet === id;
                  let cost = PET_SHOP_COSTS[id] || 0;
                  let canAfford = shards >= cost;
                  let isEggPet = pt.unlockSource === "dragon_egg";
                  let canHatch = isEggPet && !isOwned && dragonEggState === "egg";
                  let isPreviewed = previewItem?.kind === "pet" && previewItem?.id === id;
                  return (0, eqJsx.jsxs)("div", {
                    style: isActive ? { borderColor: pt.accentHex, boxShadow: `0 0 0 1px ${pt.accentHex}55` } : void 0,
                    className: `rounded-xl p-2.5 border flex flex-col justify-between gap-2 ${isActive ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset" : canHatch ? "bg-amber-950/30 border-amber-400/65" : isPreviewed ? "bg-slate-900/95 border-emerald-400/60" : "bg-slate-950/85 border-slate-800/90"}`,
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          (0, eqJsx.jsx)("div", {
                            className: `w-11 h-11 rounded-xl overflow-hidden border shrink-0 ${isOwned || canHatch ? "" : "opacity-65"}`,
                            style: { borderColor: isOwned || canHatch ? pt.accentHex : "rgba(148,163,184,0.25)" },
                            children: (0, eqJsx.jsx)(i1, { id, className: "w-full h-full" })
                          }),
                          (0, eqJsx.jsxs)("div", {
                            className: "min-w-0 flex-1 space-y-0.5",
                            children: [
                              (0, eqJsx.jsxs)("div", {
                                className: "flex items-center justify-between gap-1.5",
                                children: [
                                  (0, eqJsx.jsx)("h3", { className: "font-display text-sm font-bold text-slate-50 truncate", children: pt.name }),
                                  isOwned ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold uppercase text-emerald-300 shrink-0", children: id === STARTER_PET_ID ? "Starter" : "Terbuka" }) : canHatch ? (0, eqJsx.jsx)("span", { className: "text-[10px] font-bold uppercase text-amber-300 shrink-0", children: "Telur Siap" }) : isEggPet ? (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), "Lv.10"] }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), (0, eqJsx.jsx)(Vl, { className: "w-3 h-3 text-amber-400" }), formatShards(cost)] })
                                ]
                              }),
                              (0, eqJsx.jsxs)("div", { className: "text-[11px] text-slate-400 truncate", children: [!isOwned && !isEggPet && cost > 0 && (0, eqJsx.jsxs)(eqJsx.Fragment, { children: [(0, eqJsx.jsx)("span", { style: { color: getShopTierMeta(cost).color }, className: "font-bold", children: getShopTierMeta(cost).label }), " · "] }), pt.role] })
                            ]
                          })
                        ]
                      }),
                      isActive ? (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "flex-1 min-h-[34px] px-3 py-1 rounded-lg bg-amber-500/18 border border-amber-400/50 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
                            children: [(0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsx)("span", { children: "Aktif" })]
                          }),
                          (0, eqJsx.jsx)("button", {
                            type: "button",
                            onClick: () => onSelectPet ? onSelectPet("none") : onBuyUnlock && onBuyUnlock("pet", "none"),
                            className: "min-h-[34px] px-3 py-1 rounded-lg bg-rose-500/18 hover:bg-rose-500/28 border border-rose-400/55 text-rose-200 text-xs font-bold shrink-0 cursor-pointer",
                            children: "Lepas"
                          })
                        ]
                      }) : isOwned ? (0, eqJsx.jsx)("button", {
                        type: "button",
                        onClick: () => onBuyUnlock && onBuyUnlock("pet", id),
                        className: "min-h-[34px] px-3 py-1 rounded-lg ruins-btn-ghost text-slate-100 text-xs font-bold cursor-pointer",
                        children: "Pasang"
                      }) : canHatch ? (0, eqJsx.jsxs)("button", {
                        type: "button",
                        onClick: () => onHatchDragonEgg && onHatchDragonEgg(),
                        className: "min-h-[34px] px-3 py-1 rounded-lg ruins-btn-gold text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer",
                        children: [
                          (0, eqJsx.jsx)(qi, { className: "w-3.5 h-3.5" }),
                          (0, eqJsx.jsx)("span", { children: "Tetaskan Telur Naga" })
                        ]
                      }) : isEggPet ? (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                          (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => setPreviewItem(isPreviewed ? null : { kind: "pet", id }),
                            className: `min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer ${isPreviewed ? "bg-emerald-400/20 border border-emerald-400 text-emerald-200" : "ruins-btn-ghost text-slate-200"}`,
                            children: [(0, eqJsx.jsx)(Om, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: "Pratinjau" })]
                          }),
                          (0, eqJsx.jsxs)("div", {
                            className: "flex-1 min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold flex items-center justify-center gap-1.5",
                            children: [
                              (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }),
                              (0, eqJsx.jsx)("span", { children: "Segel Naga Lv.10" })
                            ]
                          })
                        ]
                      }) : (0, eqJsx.jsxs)("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                          (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => setPreviewItem(isPreviewed ? null : { kind: "pet", id }),
                            className: `min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer ${isPreviewed ? "bg-emerald-400/20 border border-emerald-400 text-emerald-200" : "ruins-btn-ghost text-slate-200"}`,
                            children: [(0, eqJsx.jsx)(Om, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: "Pratinjau" })]
                          }),
                          (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => onBuyUnlock && onBuyUnlock("pet", id),
                            className: `flex-1 min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-900 border border-slate-700/80 text-slate-400"}`,
                            children: [
                              canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }),
                              (0, eqJsx.jsxs)("span", { children: ["Beli \xB7 ", formatShards(cost)] })
                            ]
                          })
                        ]
                      })
                    ]
                  }, id);
                })
              })
            ]
          }),
          tab === "equipment" && (0, eqJsx.jsx)("div", {
            className: "space-y-2.5",
            children: EQUIPMENT_SLOTS.map((slot) => {
              let items = (EQUIPMENT_ITEMS_BY_SLOT[slot.id] || []).map((id) => EQUIPMENT_ITEMS[id]).filter(Boolean);
              return (0, eqJsx.jsxs)("div", {
                className: "space-y-1.5",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center gap-1.5 text-xs font-display font-bold text-amber-200",
                    children: [
                      getSlotIcon(slot.id, "w-3.5 h-3.5 text-amber-400"),
                      (0, eqJsx.jsx)("span", { children: slot.label })
                    ]
                  }),
                  (0, eqJsx.jsx)("div", {
                    className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
                    children: items.map((item) => {
                      let isOwned = item.starter || ownedSet.has(item.id);
                      let isEquipped = equipped[item.slot] === item.id;
                      let canAfford = shards >= item.cost;
                      return (0, eqJsx.jsxs)("div", {
                        style: isEquipped ? { borderColor: item.accentHex, boxShadow: `0 0 0 1px ${item.accentHex}55` } : void 0,
                        className: `rounded-xl p-2.5 border flex flex-col justify-between gap-2 ${isEquipped ? "bg-slate-800/95" : isOwned ? "ruins-surface-inset" : "bg-slate-950/85 border-slate-800/90"}`,
                        children: [
                          (0, eqJsx.jsxs)("div", {
                            className: "space-y-1",
                            children: [
                              (0, eqJsx.jsxs)("div", {
                                className: "flex items-center justify-between gap-1",
                                children: [
                                  (0, eqJsx.jsx)("span", { className: "font-display text-xs font-bold text-slate-50 leading-snug", children: item.name }),
                                  isOwned ? (0, eqJsx.jsx)("span", { className: "w-2 h-2 rounded-full shrink-0", style: { backgroundColor: item.accentHex } }) : (0, eqJsx.jsxs)("span", { className: "lock-badge shrink-0", children: [(0, eqJsx.jsx)(hd, { className: "w-3 h-3" }), (0, eqJsx.jsx)(Vl, { className: "w-3 h-3 text-amber-400" }), formatShards(item.cost)] })
                                ]
                              }),
                              (0, eqJsx.jsxs)("p", { className: "text-[11px] text-slate-300 leading-snug", children: [!isOwned && item.cost > 0 && (0, eqJsx.jsxs)(eqJsx.Fragment, { children: [(0, eqJsx.jsx)("span", { style: { color: getShopTierMeta(item.cost).color }, className: "font-bold", children: getShopTierMeta(item.cost).label }), " · "] }), item.effectText] })
                            ]
                          }),
                          isEquipped ? (0, eqJsx.jsxs)("div", {
                            className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-amber-500/18 border border-amber-400/50 text-amber-200 text-[11px] font-bold flex items-center justify-center gap-1",
                            children: [(0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5 text-amber-300" }), (0, eqJsx.jsx)("span", { children: "Aktif" })]
                          }) : isOwned ? (0, eqJsx.jsx)("button", {
                            type: "button",
                            onClick: () => onEquipItem(item.slot, item.id),
                            className: "min-h-[32px] px-2.5 py-1 rounded-lg ruins-btn-ghost text-slate-100 text-[11px] font-bold cursor-pointer",
                            children: "Pasang"
                          }) : (0, eqJsx.jsxs)("button", {
                            type: "button",
                            onClick: () => onBuyItem(item.id),
                            className: `min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 tabular-nums cursor-pointer ${canAfford ? "ruins-btn-gold" : "bg-slate-900 border border-slate-700/80 text-slate-400"}`,
                            children: [
                              canAfford ? (0, eqJsx.jsx)(Vl, { className: "w-3 h-3" }) : (0, eqJsx.jsx)(hd, { className: "w-3 h-3 text-amber-300" }),
                              (0, eqJsx.jsxs)("span", { children: ["Beli \xB7 ", formatShards(item.cost)] })
                            ]
                          })
                        ]
                      }, item.id);
                    })
                  })
                ]
              }, slot.id);
            })
          }),
          tab === "passives" && (0, eqJsx.jsx)("div", {
            className: "space-y-2",
            children: SHOP_PASSIVES.map((passive) => {
              let lv = Math.max(0, Math.min(passive.maxLevel, Number(passives[passive.id]) || 0));
              let nextCost = getShopPassiveCost(passive.id, lv);
              let isMax = nextCost === null;
              let canAfford = !isMax && shards >= nextCost;
              return (0, eqJsx.jsxs)("div", {
                className: "rounded-xl ruins-surface-inset p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "space-y-1 flex-1 min-w-0",
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          (0, eqJsx.jsx)("h3", { className: "font-display text-sm font-bold text-slate-100", children: passive.name }),
                          (0, eqJsx.jsxs)("span", { className: "text-xs font-bold tabular-nums", style: { color: passive.accentHex }, children: ["Lv.", lv, "/", passive.maxLevel] })
                        ]
                      }),
                      (0, eqJsx.jsx)("p", { className: "text-xs text-slate-300", children: passive.effectText }),
                      (0, eqJsx.jsx)("div", {
                        className: "flex items-center gap-1 pt-0.5",
                        children: Array.from({ length: passive.maxLevel }).map((_, idx) => (0, eqJsx.jsx)("span", {
                          className: `h-1.5 w-7 rounded-sm ${idx < lv ? "" : "bg-slate-800"}`,
                          style: idx < lv ? { backgroundColor: passive.accentHex } : void 0
                        }, idx))
                      })
                    ]
                  }),
                  (0, eqJsx.jsxs)("button", {
                    type: "button",
                    disabled: isMax,
                    onClick: () => !isMax && onBuyPassive(passive.id),
                    className: `min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 tabular-nums ${isMax ? "bg-slate-900 border border-emerald-500/35 text-emerald-300 cursor-default" : canAfford ? "ruins-btn-gold cursor-pointer" : "bg-slate-900 border border-slate-700/80 text-slate-400 cursor-pointer"}`,
                    children: [
                      isMax ? (0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5" }) : canAfford ? (0, eqJsx.jsx)(Zo, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-amber-300" }),
                      (0, eqJsx.jsx)("span", { children: isMax ? "Maks" : `Upgrade \xB7 ${formatShards(nextCost)}` })
                    ]
                  })
                ]
              }, passive.id);
            })
          }),
          (0, eqJsx.jsxs)("div", {
            className: "flex items-center justify-between gap-2 pt-2 border-t border-slate-800/85",
            children: [
              (0, eqJsx.jsx)("div", { className: "text-[11px] text-amber-200/85 tabular-nums truncate", children: "Diamond: Replay Level & Boss · Co-op +55%–85% · Duel s/d 720" }),
              (0, eqJsx.jsxs)("button", {
                type: "button",
                onClick: onOpenEquipment,
                className: "min-h-[38px] px-4 py-1.5 rounded-xl ruins-btn-gold font-display text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer",
                children: [
                  (0, eqJsx.jsx)(Ts, { className: "w-3.5 h-3.5" }),
                  (0, eqJsx.jsx)("span", { children: "Equipment" })
                ]
              })
            ]
          })
        ]
      })
    })
  });
}
function MissionsRecordsModal({ dailyMissions, playerRecords, badges = [], onClaimMission, onClose }) {
  let [tab, setTab] = (0, React.useState)("missions");
  let missions = dailyMissions?.missions || [];
  let unlockedCount = badges.filter((b) => b.unlocked).length;
  return (0, eqJsx.jsx)("div", {
    className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto",
    onPointerDown: (ev) => ev.stopPropagation(),
    children: (0, eqJsx.jsx)("div", {
      className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner",
      style: {
        paddingTop: "max(10px, env(safe-area-inset-top))",
        paddingBottom: "max(10px, env(safe-area-inset-bottom))",
        paddingLeft: "max(10px, env(safe-area-inset-left))",
        paddingRight: "max(10px, env(safe-area-inset-right))"
      },
      children: (0, eqJsx.jsxs)("div", {
        className: "w-full max-w-2xl rounded-2xl ruins-panel p-4 sm:p-5 flex flex-col gap-3 menu-scroll-panel",
        children: [
          (0, eqJsx.jsxs)("div", {
            className: "flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800/85",
            children: [
              (0, eqJsx.jsxs)("div", {
                children: [
                  (0, eqJsx.jsxs)("div", { className: "text-[10px] font-bold uppercase tracking-widest text-emerald-300", children: ["Tantangan & Prestasi · ", dailyMissions?.dateKey || "Hari Ini"] }),
                  (0, eqJsx.jsx)("h2", { className: "font-ruins ruins-title-gold text-lg sm:text-xl font-bold", children: "Misi Harian & Rekor" })
                ]
              }),
              (0, eqJsx.jsx)("button", { type: "button", onClick: onClose, "aria-label": "Tutup misi dan rekor", className: "min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer", children: (0, eqJsx.jsx)(xd, { className: "w-4 h-4 text-slate-300" }) })
            ]
          }),
          (0, eqJsx.jsxs)("div", {
            className: "grid grid-cols-2 gap-1.5",
            children: [
              (0, eqJsx.jsx)("button", { type: "button", onClick: () => setTab("missions"), className: `min-h-[36px] rounded-xl text-xs font-bold border cursor-pointer ${tab === "missions" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "ruins-surface-inset text-slate-400 border-slate-700/80"}`, children: `Misi Harian (${missions.filter((m) => m.progress >= m.target).length}/${missions.length})` }),
              (0, eqJsx.jsx)("button", { type: "button", onClick: () => setTab("records"), className: `min-h-[36px] rounded-xl text-xs font-bold border cursor-pointer ${tab === "records" ? "bg-amber-500/20 border-amber-400 text-amber-200" : "ruins-surface-inset text-slate-400 border-slate-700/80"}`, children: `Rekor & Badge (${unlockedCount}/${badges.length})` })
            ]
          }),
          tab === "missions" && (0, eqJsx.jsx)("div", {
            className: "space-y-2.5",
            children: missions.map((m) => {
              let pct = Math.max(0, Math.min(100, Math.round((m.progress / Math.max(1, m.target)) * 100)));
              let isDone = m.progress >= m.target;
              let canClaim = isDone && !m.claimed;
              return (0, eqJsx.jsxs)("div", {
                className: `rounded-xl p-3 border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${canClaim ? "bg-amber-500/12 border-amber-400/60" : "ruins-surface-inset"}`,
                children: [
                  (0, eqJsx.jsxs)("div", {
                    className: "flex-1 min-w-0 space-y-1",
                    children: [
                      (0, eqJsx.jsxs)("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          (0, eqJsx.jsx)("h3", { className: "font-display text-sm font-bold text-slate-100", children: m.title }),
                          (0, eqJsx.jsxs)("span", { className: "text-xs font-bold tabular-nums text-amber-300 shrink-0", children: [m.progress, "/", m.target] })
                        ]
                      }),
                      (0, eqJsx.jsx)("p", { className: "text-xs text-slate-300 leading-snug", children: m.desc }),
                      (0, eqJsx.jsx)("div", { className: "h-1.5 w-full rounded-full bg-slate-900 overflow-hidden", children: (0, eqJsx.jsx)("div", { className: `h-full rounded-full ${isDone ? "bg-emerald-400" : "bg-amber-400"}`, style: { width: `${pct}%` } }) }),
                      (0, eqJsx.jsxs)("div", { className: "text-[11px] font-semibold text-amber-300 tabular-nums", children: ["Hadiah: +", formatShards(m.rewardShards), " Diamond · +", m.rewardCrystals, " Kristal Aether"] })
                    ]
                  }),
                  m.claimed ? (0, eqJsx.jsxs)("div", {
                    className: "min-h-[36px] px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-1 shrink-0",
                    children: [(0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: "Terklaim" })]
                  }) : canClaim ? (0, eqJsx.jsxs)("button", {
                    type: "button",
                    onClick: () => onClaimMission && onClaimMission(m.id),
                    className: "min-h-[36px] px-4 py-1.5 rounded-xl ruins-btn-gold text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer",
                    children: [(0, eqJsx.jsx)(Vl, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: "Klaim" })]
                  }) : (0, eqJsx.jsx)("div", {
                    className: "min-h-[36px] px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold flex items-center justify-center shrink-0",
                    children: "Berjalan"
                  })
                ]
              }, m.id);
            })
          }),
          tab === "records" && (0, eqJsx.jsxs)("div", {
            className: "space-y-3",
            children: [
              (0, eqJsx.jsxs)("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs tabular-nums",
                children: [
                  (0, eqJsx.jsxs)("div", { className: "rounded-xl ruins-surface-inset p-2.5", children: [(0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Rekor Tercepat" }), (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-amber-300 mt-0.5", children: playerRecords?.fastestClearSec !== null && playerRecords?.fastestClearSec !== void 0 ? `${o1(playerRecords.fastestClearSec)} (Lv.${playerRecords.fastestClearLevel || 1})` : "--:--" })] }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-xl ruins-surface-inset p-2.5", children: [(0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Total Boss Kalah" }), (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-rose-300 mt-0.5", children: playerRecords?.bossesDefeated || 0 })] }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-xl ruins-surface-inset p-2.5", children: [(0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Menang Duel 1v1" }), (0, eqJsx.jsxs)("div", { className: "font-display text-sm font-bold text-emerald-300 mt-0.5", children: [playerRecords?.duelWins || 0, " (Streak ", playerRecords?.bestDuelStreak || 0, ")"] })] }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-xl ruins-surface-inset p-2.5", children: [(0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Co-op Selesai" }), (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-cyan-300 mt-0.5", children: playerRecords?.coopClears || 0 })] }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-xl ruins-surface-inset p-2.5", children: [(0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Solo Selesai" }), (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-slate-100 mt-0.5", children: playerRecords?.soloClears || 0 })] }),
                  (0, eqJsx.jsxs)("div", { className: "rounded-xl ruins-surface-inset p-2.5", children: [(0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 uppercase font-bold", children: "Relik Terkumpul" }), (0, eqJsx.jsx)("div", { className: "font-display text-sm font-bold text-amber-200 mt-0.5", children: playerRecords?.totalRelicsCollected || 0 })] })
                ]
              }),
              (0, eqJsx.jsxs)("div", {
                className: "space-y-1.5",
                children: [
                  (0, eqJsx.jsx)("div", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-400", children: "Badge Pencapaian" }),
                  (0, eqJsx.jsx)("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
                    children: badges.map((b) => (0, eqJsx.jsxs)("div", {
                      className: `rounded-xl p-2.5 border flex items-center justify-between gap-2 ${b.unlocked ? "bg-slate-800/90 border-amber-400/50" : "bg-slate-950/80 border-slate-800/80 opacity-65"}`,
                      children: [
                        (0, eqJsx.jsxs)("div", {
                          className: "min-w-0",
                          children: [
                            (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold truncate", style: { color: b.unlocked ? b.accentHex : "#94a3b8" }, children: b.name }),
                            (0, eqJsx.jsx)("div", { className: "text-[10px] text-slate-400 leading-snug", children: b.desc })
                          ]
                        }),
                        b.unlocked ? (0, eqJsx.jsx)(Um, { className: "w-4 h-4 shrink-0", style: { color: b.accentHex } }) : (0, eqJsx.jsx)(hd, { className: "w-3.5 h-3.5 text-slate-600 shrink-0" })
                      ]
                    }, b.id))
                  })
                ]
              })
            ]
          })
        ]
      })
    })
  });
}
function SaveBackupModal({ onExportCode, onImportCode, onSafeReset, onClose }) {
  let [exportCode, setExportCode] = (0, React.useState)("");
  let [copied, setCopied] = (0, React.useState)(false);
  let [importDraft, setImportDraft] = (0, React.useState)("");
  let [statusMsg, setStatusMsg] = (0, React.useState)(null);
  let [confirmResetStep, setConfirmResetStep] = (0, React.useState)(false);
  let handleGenerateExport = () => {
    let code = onExportCode ? onExportCode() : "";
    setExportCode(code);
    setStatusMsg(code ? { tone: "ok", text: "Kode backup dibuat. Salin dan simpan di tempat aman." } : { tone: "err", text: "Gagal membuat kode backup." });
  };
  let handleCopyExport = async () => {
    let code = exportCode || (onExportCode ? onExportCode() : "");
    if (!code) return;
    if (!exportCode) setExportCode(code);
    let ok = await copyTextSafe(code);
    if (ok) {
      setCopied(true);
      setStatusMsg({ tone: "ok", text: "Kode backup disalin ke clipboard!" });
      window.setTimeout(() => setCopied(false), 2000);
    }
  };
  let handleSubmitImport = () => {
    if (!importDraft.trim()) {
      setStatusMsg({ tone: "err", text: "Tempel kode backup terlebih dahulu." });
      return;
    }
    let res = onImportCode ? onImportCode(importDraft) : { ok: false, error: "Import tidak tersedia." };
    if (res.ok) {
      setImportDraft("");
      setStatusMsg({ tone: "ok", text: "Data berhasil dipulihkan!" });
    } else {
      setStatusMsg({ tone: "err", text: res.error || "Kode backup tidak valid." });
    }
  };
  return (0, eqJsx.jsx)("div", {
    className: "fixed inset-0 z-40 overflow-y-auto scroll-touch menu-scroll-overlay ruins-backdrop pointer-events-auto",
    onPointerDown: (ev) => ev.stopPropagation(),
    children: (0, eqJsx.jsx)("div", {
      className: "min-h-full w-full flex items-center justify-center p-2.5 sm:p-4 menu-scroll-inner",
      style: {
        paddingTop: "max(10px, env(safe-area-inset-top))",
        paddingBottom: "max(10px, env(safe-area-inset-bottom))",
        paddingLeft: "max(10px, env(safe-area-inset-left))",
        paddingRight: "max(10px, env(safe-area-inset-right))"
      },
      children: (0, eqJsx.jsxs)("div", {
        className: "w-full max-w-lg rounded-2xl ruins-panel p-4 sm:p-5 flex flex-col gap-3 menu-scroll-panel",
        children: [
          (0, eqJsx.jsxs)("div", {
            className: "flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800/85",
            children: [
              (0, eqJsx.jsxs)("div", {
                children: [
                  (0, eqJsx.jsx)("div", { className: "text-[10px] font-bold uppercase tracking-widest text-cyan-300", children: "Penyimpanan Lokal" }),
                  (0, eqJsx.jsx)("h2", { className: "font-ruins ruins-title-gold text-lg font-bold", children: "Backup & Pulihkan Save" })
                ]
              }),
              (0, eqJsx.jsx)("button", { type: "button", onClick: onClose, "aria-label": "Tutup backup save", className: "min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg ruins-btn-ghost cursor-pointer", children: (0, eqJsx.jsx)(xd, { className: "w-4 h-4 text-slate-300" }) })
            ]
          }),
          statusMsg && (0, eqJsx.jsx)("div", { className: `rounded-xl px-3 py-2 text-xs font-semibold border ${statusMsg.tone === "ok" ? "bg-emerald-500/15 border-emerald-400/45 text-emerald-200" : "bg-rose-500/15 border-rose-400/45 text-rose-200"}`, children: statusMsg.text }),
          (0, eqJsx.jsxs)("div", {
            className: "rounded-xl ruins-surface-inset p-3 space-y-2",
            children: [
              (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-amber-200", children: "1. Ekspor Kode Backup" }),
              (0, eqJsx.jsx)("p", { className: "text-[11px] text-slate-300", children: "Simpan progres level, hero, senjata, pet, equipment, rekor, dan HUD agar aman saat pindah browser/HP." }),
              (0, eqJsx.jsxs)("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                  (0, eqJsx.jsx)("button", { type: "button", onClick: handleGenerateExport, className: "min-h-[36px] px-3 py-1.5 rounded-lg ruins-btn-ghost text-xs font-bold text-amber-200 cursor-pointer", children: "Buat Kode" }),
                  (0, eqJsx.jsxs)("button", { type: "button", onClick: handleCopyExport, className: "min-h-[36px] px-3.5 py-1.5 rounded-lg ruins-btn-gold text-xs font-bold flex items-center gap-1.5 cursor-pointer", children: [copied ? (0, eqJsx.jsx)(dd, { className: "w-3.5 h-3.5" }) : (0, eqJsx.jsx)(Bm, { className: "w-3.5 h-3.5" }), (0, eqJsx.jsx)("span", { children: copied ? "Tersalin!" : "Salin Kode Backup" })] })
                ]
              }),
              exportCode && (0, eqJsx.jsx)("textarea", { readOnly: true, rows: 2, value: exportCode, className: "w-full rounded-lg bg-slate-950/90 border border-slate-700/80 p-2 text-[10px] font-mono text-amber-200 select-all" })
            ]
          }),
          (0, eqJsx.jsxs)("div", {
            className: "rounded-xl ruins-surface-inset p-3 space-y-2",
            children: [
              (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-cyan-200", children: "2. Impor / Pulihkan Save" }),
              (0, eqJsx.jsx)("textarea", { rows: 2, value: importDraft, onChange: (ev) => setImportDraft(ev.target.value), placeholder: "Tempel kode backup ER3D1-... di sini", className: "w-full rounded-lg bg-slate-950/90 border border-slate-700/80 p-2 text-[11px] font-mono text-slate-100 placeholder:text-slate-500" }),
              (0, eqJsx.jsx)("button", { type: "button", onClick: handleSubmitImport, className: "min-h-[36px] px-4 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-500/30 text-xs font-bold cursor-pointer", children: "Pulihkan Data" })
            ]
          }),
          (0, eqJsx.jsxs)("div", {
            className: "rounded-xl bg-rose-950/25 border border-rose-500/35 p-3 space-y-2",
            children: [
              (0, eqJsx.jsx)("div", { className: "font-display text-xs font-bold text-rose-300", children: "3. Reset Data Aman" }),
              !confirmResetStep ? (0, eqJsx.jsxs)("div", {
                className: "flex items-center justify-between gap-2",
                children: [
                  (0, eqJsx.jsx)("span", { className: "text-[11px] text-slate-300", children: "Mulai ulang seluruh progres lokal dari awal." }),
                  (0, eqJsx.jsx)("button", { type: "button", onClick: () => setConfirmResetStep(true), className: "min-h-[34px] px-3 py-1 rounded-lg bg-rose-500/20 border border-rose-400/50 text-rose-200 text-xs font-bold shrink-0 cursor-pointer", children: "Reset Data..." })
                ]
              }) : (0, eqJsx.jsxs)("div", {
                className: "space-y-2",
                children: [
                  (0, eqJsx.jsx)("div", { className: "text-[11px] font-semibold text-rose-200", children: "Konfirmasi: Semua progres, koin, item, dan rekor lokal akan dihapus. Pastikan kamu sudah menyalin kode backup!" }),
                  (0, eqJsx.jsxs)("div", {
                    className: "flex items-center justify-end gap-2",
                    children: [
                      (0, eqJsx.jsx)("button", { type: "button", onClick: () => setConfirmResetStep(false), className: "min-h-[34px] px-3 py-1 rounded-lg ruins-btn-ghost text-xs font-bold cursor-pointer", children: "Batal" }),
                      (0, eqJsx.jsx)("button", { type: "button", onClick: () => onSafeReset && onSafeReset(), className: "min-h-[34px] px-3.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-bold cursor-pointer", children: "Ya, Reset Semua" })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    })
  });
}
export {
  a3 as CoopModal,
  EquipmentModal,
  t3 as GameHud,
  o3 as GameMenus,
  yS as Minimap,
  MissionsRecordsModal,
  r1 as Preview3D,
  SaveBackupModal,
  ShopModal,
  n3 as TouchControls,
  s3 as UiLayoutEditor,
  l3 as UpgradeModal,
  a3,
  l3,
  n3,
  o3,
  s3,
  t3
};
