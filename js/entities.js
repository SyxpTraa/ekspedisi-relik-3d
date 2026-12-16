import * as THREE from "three";
const {
  DoubleSide: la,
  AdditiveBlending: pm,
  Group: Ne,
  Mesh: T,
  MeshBasicMaterial: sa,
  BoxGeometry: We,
  CylinderGeometry: kt,
  ConeGeometry: Ut,
  DodecahedronGeometry: En,
  IcosahedronGeometry: sm,
  OctahedronGeometry: Ma,
  RingGeometry: ti,
  CircleGeometry: Es,
  PlaneGeometry: wi,
  SphereGeometry: Ss,
  TorusGeometry: ln,
  MeshStandardMaterial: qe,
  MeshPhysicalMaterial: Ho,
  PointLight: $c
} = THREE;
import { CHARACTERS as Sn, PETS as di } from "./data.js";
import {
  getTerrainHeight as Vt,
  markSharedResource as _markShared,
  getCarvedStoneTexture,
  getGoldMetalTexture,
  getDragonScaleTexture,
  getArmorPlateTexture
} from "./world.js";
import {
  createPlayerCharacter as Am,
  applyPlayerCharacterStyle as Lm,
  COOP_COLOR_PRESETS
} from "./player.js";
function LL(t) {
  let e = new Ne(), a = new Ne();
  e.add(a);
  let n = new qe({ color: 5722958, roughness: 0.9, metalness: 0.1 }), i = new qe({ color: 2696484, roughness: 0.72, metalness: 0.28 }), o = new qe({ color: 4153874, roughness: 0.88, metalness: 0.04 }), s = new qe({ color: 16707722, emissive: 16096779, emissiveIntensity: 1.55, roughness: 0.2, metalness: 0.25 }), l = new We(0.36, 0.65, 0.38);
  l.translate(0, -0.32, 0);
  let c = new We(0.42, 0.16, 0.5);
  c.translate(0, -0.64, 0.06);
  let u = new Ne();
  u.position.set(-0.34, 0.72, 0);
  let h = new T(l, i);
  h.castShadow = !t, u.add(h, new T(c, n)), a.add(u);
  let p = new Ne();
  p.position.set(0.34, 0.72, 0);
  let f = new T(l, i);
  f.castShadow = !t, p.add(f, new T(c, n)), a.add(p);
  let m = new T(new En(0.74, 0), n);
  m.position.set(0, 1.38, 0), m.scale.set(1.12, 0.96, 0.88), m.castShadow = !t, a.add(m);
  let M = new T(new We(0.95, 0.65, 0.75), i);
  M.position.set(0, 1.44, 0.12), a.add(M);
  let w = new T(new Ma(0.24, 0), s);
  w.position.set(0, 1.42, 0.52), a.add(w);
  let x = new T(new We(0.76, 0.14, 0.56), o);
  x.position.set(0, 1.88, -0.05), a.add(x);
  let d = new T(new We(0.48, 0.4, 0.44), n);
  d.position.set(0, 2.08, 0.14), d.castShadow = !t, a.add(d);
  let g = new T(new We(0.32, 0.08, 0.1), s);
  g.position.set(0, 2.09, 0.36), a.add(g);
  let S = new We(0.32, 0.65, 0.32);
  S.translate(0, -0.32, 0);
  let E = new En(0.34, 0);
  E.translate(0, -0.82, 0.06);
  let C = new Ne();
  C.position.set(-0.92, 1.72, 0.04);
  let A = new T(new En(0.32, 0), n), b = new T(S, i), _ = new T(E, n);
  _.castShadow = !t, C.add(A, b, _), a.add(C);
  let N = new Ne();
  N.position.set(0.92, 1.72, 0.04);
  let k = new T(new En(0.32, 0), n), V = new T(S, i), te = new T(E, n);
  te.castShadow = !t, N.add(k, V, te), a.add(N);
  let q = new Ne();
  q.position.y = 2.68;
  let H = new T(new wi(1.15, 0.14), new sa({ color: 988970, transparent: true, opacity: 0.84, side: la })), se = new T(new wi(1.06, 0.08), new sa({ color: 3718648, side: la }));
  return se.position.z = 0.01, q.add(H, se), e.add(q), { root: e, bodyGroup: a, leftArmPivot: C, rightArmPivot: N, leftLegPivot: u, rightLegPivot: p, coreMat: s, hpBarGroup: q, hpFillMesh: se, active: false, empowered: false, hp: 8, maxHp: 8, hitFlashTimer: 0, timer: 0, slamCooldown: 0, slamAnimTimer: 0, x: 0, y: 0, z: 0, yaw: 0 };
}
function IL(t) {
  let e = new Ne(), a = new Ne();
  e.add(a);
  let n = new qe({ color: 14251782, emissive: 417606, emissiveIntensity: 0.25, roughness: 0.6, metalness: 0.12 }), i = new qe({ color: 413243, roughness: 0.65, metalness: 0.18 }), o = new qe({ color: 16708551, roughness: 0.72, metalness: 0.05 }), s = new qe({ color: 7268279, emissive: 1096065, emissiveIntensity: 1.55, roughness: 0.18, metalness: 0.15 }), l = new T(new We(0.54, 0.46, 1.18), n);
  l.position.set(0, 0.72, 0), l.castShadow = !t, a.add(l);
  let c = new T(new En(0.36, 0), o);
  c.position.set(0, 0.78, 0.46), a.add(c);
  let u = new We(0.58, 0.08, 0.1);
  for (let O = 0; O < 3; O++) {
    let Z = new T(u, i);
    Z.position.set(0, 0.93, 0.24 - O * 0.28), a.add(Z);
  }
  let h = new Ne();
  h.position.set(0, 0.94, 0.68), a.add(h);
  let p = new T(new We(0.42, 0.36, 0.42), n);
  p.castShadow = !t, h.add(p);
  let f = new T(new We(0.26, 0.16, 0.22), o);
  f.position.set(0, -0.04, 0.24), h.add(f);
  let m = new Ut(0.08, 0.16, 4), M = new T(m, i);
  M.position.set(-0.15, 0.24, -0.02), M.rotation.z = 0.22;
  let w = new T(m, i);
  w.position.set(0.15, 0.24, -0.02), w.rotation.z = -0.22, h.add(M, w);
  let x = new Ma(0.05, 0), d = new T(x, s);
  d.position.set(-0.12, 0.06, 0.21);
  let g = new T(x, s);
  g.position.set(0.12, 0.06, 0.21), h.add(d, g);
  let S = new Ne();
  S.position.set(0, -0.1, 0.12);
  let E = new T(new We(0.22, 0.09, 0.22), o);
  E.position.set(0, -0.02, 0.1), S.add(E), h.add(S);
  let C = (O, Z) => {
    let z = new Ne();
    z.position.set(O, 0.56, Z);
    let Y = new T(new kt(0.085, 0.07, 0.5, 8), n);
    Y.position.y = -0.25, Y.castShadow = !t;
    let $ = new T(new We(0.14, 0.1, 0.18), o);
    return $.position.set(0, -0.51, 0.03), z.add(Y, $), a.add(z), z;
  }, A = C(-0.2, 0.42), b = C(0.2, 0.42), _ = C(-0.2, -0.42), N = C(0.2, -0.42), k = new Ne();
  k.position.set(0, 0.78, -0.58);
  let V = new T(new kt(0.04, 0.065, 0.78, 7), n);
  V.rotation.x = -Math.PI / 2.6, V.position.set(0, 0.14, -0.34);
  let te = new T(new Ma(0.085, 0), s);
  te.position.set(0, 0.28, -0.7), k.add(V, te), a.add(k);
  let q = new Ne();
  q.position.y = 1.62;
  let H = new T(new wi(1, 0.13), new sa({ color: 988970, transparent: true, opacity: 0.84, side: la })), se = new T(new wi(0.92, 0.075), new sa({ color: 3462041, side: la }));
  return se.position.z = 0.01, q.add(H, se), e.add(q), { root: e, bodyGroup: a, headGroup: h, jawPivot: S, frontLeftLeg: A, frontRightLeg: b, backLeftLeg: _, backRightLeg: N, tailPivot: k, auraMat: s, hpBarGroup: q, hpFillMesh: se, active: false, empowered: false, hp: 5, maxHp: 5, hitFlashTimer: 0, timer: 0, pounceCooldown: 0, pounceAnimTimer: 0, x: 0, y: 0, z: 0, yaw: 0 };
}
function PL(t) {
  let e = new Ne(), a = new Ne();
  a.scale.setScalar(0.84);
  e.add(a);
  let n = new qe({ color: 8330525, roughness: 0.44, metalness: 0.32 }), i = new qe({ color: 14251782, roughness: 0.52, metalness: 0.25 }), o = new qe({ color: 1976635, roughness: 0.28, metalness: 0.72 }), s = new qe({ color: 14427686, emissive: 8330525, emissiveIntensity: 0.35, roughness: 0.68, metalness: 0.08, side: la }), l = new qe({ color: 16707722, emissive: 16347926, emissiveIntensity: 1.7, roughness: 0.15, metalness: 0.1 }), c = new qe({ color: 4528643, roughness: 0.78, metalness: 0.1 }), u = new T(new kt(0.46, 0.56, 2.05, 10), n);
  u.rotation.x = Math.PI / 2, u.position.set(0, 0.22, 0), u.castShadow = !t, a.add(u);
  let h = new T(new We(0.58, 0.22, 1.72), i);
  h.position.set(0, -0.14, 0.05), a.add(h);
  let p = new Ut(0.085, 0.28, 5);
  for (let ie = 0; ie < 4; ie++) {
    let de = new T(p, o);
    de.position.set(0, 0.72, 0.6 - ie * 0.44), de.rotation.x = -0.35, a.add(de);
  }
  let f = new T(new We(0.68, 0.14, 0.72), c);
  f.position.set(0, 0.6, 0.05), a.add(f);
  let m = new T(new We(0.72, 0.08, 0.14), i);
  m.position.set(0, 0.66, 0.36), a.add(m);
  let M = new Ne();
  M.position.set(0, 0.4, 0.88), a.add(M);
  let w = new T(new kt(0.24, 0.36, 1.05, 8), n);
  w.position.set(0, 0.36, 0.32), w.rotation.x = 0.62, w.castShadow = !t, M.add(w);
  let x = new Ne();
  x.position.set(0, 0.8, 0.66), M.add(x);
  let d = new T(new We(0.46, 0.34, 0.72), n);
  d.position.set(0, 0.06, 0.22), d.castShadow = !t, x.add(d);
  let g = new T(new We(0.32, 0.22, 0.5), n);
  g.position.set(0, 0.02, 0.64), x.add(g);
  let S = new Ma(0.065, 0), E = new T(S, l);
  E.position.set(-0.21, 0.14, 0.42);
  let C = new T(S, l);
  C.position.set(0.21, 0.14, 0.42), x.add(E, C);
  let A = new Ut(0.085, 0.64, 6), b = new T(A, o);
  b.position.set(-0.2, 0.32, -0.14), b.rotation.x = -0.95, b.rotation.z = 0.25;
  let _ = new T(A, o);
  _.position.set(0.2, 0.32, -0.14), _.rotation.x = -0.95, _.rotation.z = -0.25, x.add(b, _);
  let N = new Ne();
  N.position.set(0, -0.06, 0.15);
  let k = new T(new We(0.28, 0.12, 0.62), i);
  k.position.set(0, -0.05, 0.35);
  let V = new T(new Ma(0.11, 0), l);
  V.position.set(0, 0.04, 0.42), N.add(k, V), x.add(N);
  // Inti bara di mulut naga untuk telegraph singkat sebelum/saat menyembur api
  let jawEmberMat = new sa({ color: 0xfef08a, transparent: true, opacity: 0.9, blending: pm, depthWrite: false });
  let jawEmberMesh = new T(new Ma(0.22, 0), jawEmberMat);
  jawEmberMesh.position.set(0, -0.02, 0.88);
  jawEmberMesh.visible = false;
  x.add(jawEmberMesh);
  let te = (ie) => {
    let de = new Ne();
    de.position.set(ie * 0.42, 0.42, 0.22);
    let Se = new T(new We(1.26, 0.09, 0.13), o);
    Se.position.set(ie * 0.63, 0.08, -0.04), Se.rotation.z = ie * 0.12, Se.castShadow = !t, de.add(Se);
    let W = new T(new We(1.16, 0.075, 0.11), o);
    W.position.set(ie * 1.66, 0.02, -0.28), W.rotation.z = -ie * 0.16, W.rotation.y = ie * 0.36, W.castShadow = !t, de.add(W);
    let pe = new T(new We(1.24, 0.03, 0.98), s);
    pe.position.set(ie * 0.63, 0.03, -0.5), pe.rotation.z = ie * 0.1, de.add(pe);
    let fe = new T(new We(1.14, 0.03, 0.84), s);
    return fe.position.set(ie * 1.62, -0.04, -0.66), fe.rotation.z = -ie * 0.15, fe.rotation.y = ie * 0.36, de.add(fe), de;
  }, q = te(-1), H = te(1);
  a.add(q, H);
  let se = new Ne();
  se.position.set(0, 0.2, -0.96);
  let O = new T(new kt(0.14, 0.34, 1.5, 8), n);
  O.rotation.x = Math.PI / 2, O.position.set(0, -0.04, -0.72), O.castShadow = !t;
  let Z = new T(new Ut(0.22, 0.56, 4), i);
  Z.rotation.x = -Math.PI / 2, Z.position.set(0, -0.04, -1.62), se.add(O, Z), a.add(se);
  let z = new $c(16347926, 2.2, 11, 1.8);
  z.position.set(0, -0.2, 0.6), a.add(z);
  let Y = new sa({ color: 16347926, transparent: true, opacity: 0.72, side: la, depthWrite: false, blending: pm }), $ = new T(new Ut(0.86, 3.6, 10, 1, true), Y);
  return $.rotation.x = -Math.PI / 2, $.position.set(0, -0.02, 2.55), $.visible = false, x.add($), { root: e, bodyGroup: a, neckGroup: M, headGroup: x, jawPivot: N, leftWingPivot: q, rightWingPivot: H, tailGroup: se, emberLight: z, breathConeMesh: $, breathConeMat: Y, jawEmberMesh, jawEmberMat };
}
function kL(t) {
  let e = new Ne(), a = new qe({ color: 1970220, roughness: 0.58, metalness: 0.25 }), n = new qe({ color: 10424889, emissive: 8266446, emissiveIntensity: 0.55, roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.9, side: la }), i = new qe({ color: 16622767, emissive: 14753096, emissiveIntensity: 1.8, roughness: 0.15 }), o = new T(new Ma(0.2, 0), a);
  o.scale.set(0.85, 0.8, 1.35), o.castShadow = !t, e.add(o);
  let s = new Ut(0.055, 0.16, 4), l = new T(s, a);
  l.position.set(-0.08, 0.17, 0.1), l.rotation.z = 0.25;
  let c = new T(s, a);
  c.position.set(0.08, 0.17, 0.1), c.rotation.z = -0.25, e.add(l, c);
  let u = new We(0.05, 0.04, 0.04), h = new T(u, i);
  h.position.set(-0.07, 0.04, 0.21);
  let p = new T(u, i);
  p.position.set(0.07, 0.04, 0.21), e.add(h, p);
  let f = (w) => {
    let x = new Ne();
    x.position.set(w * 0.14, 0.03, 0);
    let d = new T(new We(0.46, 0.02, 0.28), n);
    d.position.set(w * 0.23, 0, -0.02), d.rotation.y = -w * 0.24, x.add(d);
    let g = new T(new Ut(0.09, 0.28, 4), a);
    return g.rotation.z = -w * (Math.PI / 2), g.position.set(w * 0.48, 0, -0.04), x.add(g), x;
  }, m = f(-1), M = f(1);
  return e.add(m, M), e.visible = false, { root: e, leftWingPivot: m, rightWingPivot: M, active: false, life: 0, maxLife: 4.5, damage: 4, vx: 0, vy: 0, vz: 0, orbitPhase: 0 };
}
function HL(t) {
  let e = new Ne(), a = new Ne();
  e.add(a);
  let n = new qe({ color: 14078929, roughness: 0.72, metalness: 0.12 }), i = new qe({ color: 1841451, roughness: 0.85, metalness: 0.1 }), o = new qe({ color: 4674921, roughness: 0.45, metalness: 0.72 }), s = new qe({ color: 3462041, emissive: 1096065, emissiveIntensity: 1.6, roughness: 0.18 }), l = new kt(0.075, 0.06, 0.56, 6);
  l.translate(0, -0.28, 0);
  let c = new Ne();
  c.position.set(-0.14, 0.56, 0), c.add(new T(l, n)), a.add(c);
  let u = new Ne();
  u.position.set(0.14, 0.56, 0), u.add(new T(l, n)), a.add(u);
  let h = new T(new kt(0.22, 0.16, 0.58, 7), i);
  h.position.y = 0.88, h.castShadow = !t, a.add(h);
  let p = new T(new We(0.32, 0.34, 0.24), n);
  p.position.set(0, 0.92, 0.04), a.add(p);
  let f = new T(new Ma(0.08, 0), s);
  f.position.set(0, 0.94, 0.17), a.add(f);
  let m = new T(new We(0.28, 0.28, 0.28), n);
  m.position.set(0, 1.34, 0.02), m.castShadow = !t, a.add(m);
  let M = new T(new Ut(0.22, 0.22, 6), o);
  M.position.set(0, 1.54, 0), a.add(M);
  let w = new T(new We(0.2, 0.06, 0.05), s);
  w.position.set(0, 1.35, 0.15), a.add(w);
  let x = new kt(0.055, 0.048, 0.44, 6);
  x.translate(0, -0.2, 0);
  let d = new Ne();
  d.position.set(-0.27, 1.12, 0), d.add(new T(x, n)), a.add(d);
  let g = new Ne();
  g.position.set(0.27, 1.12, 0), g.add(new T(x, n));
  let S = new T(new We(0.05, 0.04, 0.56), o);
  S.position.set(0, -0.4, 0.26), g.add(S), a.add(g);
  let E = new Ne();
  E.position.set(0, 1.88, 0);
  let C = new T(new wi(0.84, 0.11), new sa({ color: 988970, transparent: true, opacity: 0.85, side: la })), A = new T(new wi(0.78, 0.07), new sa({ color: 3462041, side: la }));
  return A.position.z = 0.01, E.add(C, A), e.add(E), e.visible = false, { root: e, bodyGroup: a, leftArmPivot: d, rightArmPivot: g, leftLegPivot: c, rightLegPivot: u, coreMat: s, hpBarGroup: E, hpFillMesh: A, active: false, hp: 10, maxHp: 10, timer: 0, attackCooldown: 0, swingAnimTimer: 0, hitFlashTimer: 0 };
}
var _tigerSharkTexCache = null;
function getTigerSharkTexture() {
  if (_tigerSharkTexCache) return _tigerSharkTexCache;
  if (typeof document === "undefined") return null;
  let canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  let ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#245464");
  grad.addColorStop(0.42, "#3f798a");
  grad.addColorStop(0.68, "#6a9fb0");
  grad.addColorStop(0.8, "#d4eaef");
  grad.addColorStop(1, "#eef8fb");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  // Crisp high-contrast dark tiger-shark vertical bars along upper flanks
  ctx.fillStyle = "#0b222d";
  for (let i = 0; i < 8; i++) {
    let x = 8 + i * 15;
    let barW = i % 2 === 0 ? 6.5 : 5;
    let barH = 56 + (i % 3) * 12;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + barW, 0);
    ctx.lineTo(x + barW - 3.5, barH);
    ctx.lineTo(x - 1.5, barH - 4);
    ctx.closePath();
    ctx.fill();
  }
  // Subtle dorsal teal sheen & lateral ridge highlight
  ctx.fillStyle = "rgba(45, 212, 191, 0.22)";
  ctx.fillRect(0, 0, 128, 18);
  ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
  ctx.fillRect(0, 82, 128, 5);
  let tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  _tigerSharkTexCache = _markShared(tex);
  return _tigerSharkTexCache;
}
var _tigerSharkShared = null;
function _getTigerSharkShared() {
  if (!_tigerSharkShared) {
    _tigerSharkShared = {
      torso: _markShared(new kt(0.115, 0.145, 0.42, 8)),
      snoutTop: _markShared(new We(0.24, 0.11, 0.2)),
      snoutTip: _markShared(new We(0.21, 0.082, 0.1)),
      belly: _markShared(new We(0.19, 0.075, 0.38)),
      jaw: _markShared(new We(0.18, 0.048, 0.16)),
      teeth: _markShared(new We(0.15, 0.022, 0.05)),
      dorsalMain: _markShared(new We(0.036, 0.22, 0.17)),
      dorsalRear: _markShared(new We(0.028, 0.085, 0.075)),
      pecFin: _markShared(new We(0.24, 0.026, 0.14)),
      pelvicFin: _markShared(new We(0.1, 0.02, 0.08)),
      tailPeduncle: _markShared(new kt(0.042, 0.095, 0.24, 7)),
      tailUpper: _markShared(new We(0.032, 0.26, 0.12)),
      tailLower: _markShared(new We(0.028, 0.15, 0.09)),
      eye: _markShared(new Ss(0.026, 6, 6)),
      pupil: _markShared(new Ss(0.015, 5, 5)),
      gill: _markShared(new We(0.012, 0.065, 0.022)),
      stripeBand: _markShared(new We(0.235, 0.085, 0.036)),
      telegraphRing: _markShared(new ti(0.32, 0.44, 20))
    };
  }
  return _tigerSharkShared;
}
function Zy(t, e = "ember_fox") {
  let a = di[e] || di.ember_fox, n = new Ne(), i = new Ne();
  n.add(i);
  let _scaleTex = getDragonScaleTexture(4);
  let isSharkInit = e === "tiger_shark";
  let o = new qe({ color: a.bodyColor, roughness: 0.45, metalness: 0.35, flatShading: true }), s = new qe({ color: a.coreColor, emissive: a.coreColor, emissiveIntensity: 1.25, roughness: 0.2, metalness: 0.15, flatShading: true }), l = new qe({ color: 16498468, roughness: 0.25, metalness: 0.85, flatShading: true }), c = new qe({ color: 3868516, emissive: 8917815, emissiveIntensity: 0.45, roughness: 0.55, metalness: 0.15, side: la }), u = new qe({ color: 16708338, emissive: 16622767, emissiveIntensity: 0.4, roughness: 0.2 }), h = new T(new En(0.24, 0), o);
  h.castShadow = !t, h.visible = !isSharkInit, i.add(h);
  let p = new T(new Ma(0.11, 0), s);
  p.position.set(0, 0.04, 0.2), p.visible = !isSharkInit, i.add(p);
  let f = new We(0.28, 0.05, 0.17), m = new Ne();
  m.position.set(-0.22, 0.06, 0);
  let M = new T(f, s);
  M.position.x = -0.15, m.add(M), m.visible = e !== "shadow_bat" && e !== "baby_dragon" && !isSharkInit, i.add(m);
  let w = new Ne();
  w.position.set(0.22, 0.06, 0);
  let x = new T(f, s);
  x.position.x = 0.15, w.add(x), w.visible = e !== "shadow_bat" && e !== "baby_dragon" && !isSharkInit, i.add(w);
  let d = new T(new ln(0.36, 0.02, 8, 24), l);
  d.rotation.x = Math.PI / 2, d.visible = !isSharkInit, i.add(d);
  let g = new Ne(), S = new Ut(0.075, 0.22, 5), E = new T(S, o);
  E.position.set(-0.13, 0.27, 0.04), E.rotation.z = 0.25;
  let C = new T(S, o);
  C.position.set(0.13, 0.27, 0.04), C.rotation.z = -0.25;
  let A = new T(new Ut(0.07, 0.16, 5), o);
  A.rotation.x = Math.PI / 2, A.position.set(0, -0.04, 0.25);
  let b = new T(new Ma(0.14, 0), s);
  b.position.set(0, 0.08, -0.35);
  let _ = new T(new Ut(0.08, 0.24, 5), s);
  _.rotation.x = -Math.PI / 2.4, _.position.set(0, 0.17, -0.45), g.add(E, C, A, b, _), g.visible = e === "ember_fox", i.add(g);
  let N = new Ne(), k = new We(0.15, 0.055, 0.085), V = new T(k, s);
  V.position.set(-0.1, 0.18, 0.18), V.rotation.z = -0.32;
  let te = new T(k, s);
  te.position.set(0.1, 0.18, 0.18), te.rotation.z = 0.32;
  let q = new T(new Ma(0.09, 0), s);
  q.position.set(0, 0.31, 0.02);
  let H = new T(new Ut(0.055, 0.15, 4), l);
  H.rotation.x = Math.PI / 2, H.position.set(0, -0.02, 0.27);
  let se = new We(0.09, 0.04, 0.22), O = new T(se, s);
  O.position.set(-0.07, -0.05, -0.28), O.rotation.y = 0.22;
  let Z = new T(se, s);
  Z.position.set(0.07, -0.05, -0.28), Z.rotation.y = -0.22, N.add(V, te, q, H, O, Z), N.visible = e === "frost_owl", i.add(N);
  let z = new Ne(), Y = new Ut(0.065, 0.24, 5);
  for (let fa = 0; fa < 4; fa++) {
    let at = fa / 4 * Math.PI * 2, ze = new T(Y, s);
    ze.position.set(Math.cos(at) * 0.34, 0.16, Math.sin(at) * 0.34), ze.rotation.z = Math.PI, z.add(ze);
  }
  let $ = new T(new ln(0.18, 0.022, 6, 16), s);
  $.rotation.x = Math.PI / 2, $.position.y = 0.31, z.add($), z.visible = e === "emerald_wisp", i.add(z);
  let ie = new Ne(), de = new Ut(0.065, 0.25, 4), Se = new T(de, o);
  Se.position.set(-0.12, 0.29, 0.06), Se.rotation.z = 0.24;
  let W = new T(de, o);
  W.position.set(0.12, 0.29, 0.06), W.rotation.z = -0.24;
  let pe = new Ss(0.036, 8, 8), fe = new T(pe, s);
  fe.position.set(-0.085, 0.08, 0.22);
  let Re = new T(pe, s);
  Re.position.set(0.085, 0.08, 0.22);
  let K = new Ut(0.022, 0.085, 4), Pe = new T(K, u);
  Pe.rotation.x = Math.PI, Pe.position.set(-0.05, -0.09, 0.24);
  let Ue = new T(K, u);
  Ue.rotation.x = Math.PI, Ue.position.set(0.05, -0.09, 0.24);
  let ee = new Ne();
  ee.position.set(-0.19, 0.06, -0.02);
  let Ge = new T(new We(0.38, 0.038, 0.04), o);
  Ge.position.set(-0.19, 0.08, 0), Ge.rotation.z = 0.24;
  let nt = new T(new We(0.46, 0.018, 0.24), c);
  nt.position.set(-0.24, 0.02, -0.05), nt.rotation.z = 0.14;
  let rt = new T(new Ut(0.065, 0.24, 4), s);
  rt.rotation.z = Math.PI / 2.2, rt.position.set(-0.48, 0.12, -0.02), ee.add(Ge, nt, rt);
  let Wt = new Ne();
  Wt.position.set(0.19, 0.06, -0.02);
  let Qt = new T(new We(0.38, 0.038, 0.04), o);
  Qt.position.set(0.19, 0.08, 0), Qt.rotation.z = -0.24;
  let qt = new T(new We(0.46, 0.018, 0.24), c);
  qt.position.set(0.24, 0.02, -0.05), qt.rotation.z = -0.14;
  let jt = new T(new Ut(0.065, 0.24, 4), s);
  jt.rotation.z = -Math.PI / 2.2, jt.position.set(0.48, 0.12, -0.02), Wt.add(Qt, qt, jt), ie.add(Se, W, fe, Re, Pe, Ue, ee, Wt), ie.visible = e === "shadow_bat", i.add(ie);

  // 5) Naga Kecil (Baby Dragon Pet — ditetaskan dari Telur Naga Level 10)
  let dragonPartsGroup = new Ne();
  let drScaleMat = new qe({ color: 0xb91c1c, map: _scaleTex, roughness: 0.42, metalness: 0.34, flatShading: true });
  let drBellyMat = new qe({ color: 0xf59e0b, roughness: 0.5, metalness: 0.24, flatShading: true });
  let drMembraneMat = new qe({ color: 0xea580c, emissive: 0x991b1b, emissiveIntensity: 0.45, roughness: 0.55, side: la });
  let drSnout = new T(new We(0.19, 0.13, 0.26), drScaleMat);
  drSnout.position.set(0, 0.02, 0.25);
  let drBelly = new T(new We(0.2, 0.12, 0.3), drBellyMat);
  drBelly.position.set(0, -0.14, 0.02);
  let drHornGeo = new Ut(0.048, 0.24, 5);
  let drHornL = new T(drHornGeo, l);
  drHornL.position.set(-0.11, 0.26, -0.02);
  drHornL.rotation.set(-0.55, 0, 0.34);
  let drHornR = new T(drHornGeo, l);
  drHornR.position.set(0.11, 0.26, -0.02);
  drHornR.rotation.set(-0.55, 0, -0.34);
  let drEyeGeo = new Ma(0.042, 0);
  let drEyeL = new T(drEyeGeo, s);
  drEyeL.position.set(-0.085, 0.09, 0.23);
  let drEyeR = new T(drEyeGeo, s);
  drEyeR.position.set(0.085, 0.09, 0.23);
  let drSpineGeo = new Ut(0.04, 0.14, 4);
  for (let sp = 0; sp < 3; sp++) {
    let spine = new T(drSpineGeo, l);
    spine.position.set(0, 0.24 - sp * 0.04, -0.06 - sp * 0.12);
    spine.rotation.x = -0.38;
    dragonPartsGroup.add(spine);
  }
  let drTail = new T(new kt(0.038, 0.09, 0.46, 6), drScaleMat);
  drTail.rotation.x = Math.PI / 2.2;
  drTail.position.set(0, -0.02, -0.36);
  let drTailTip = new T(new Ut(0.075, 0.18, 4), s);
  drTailTip.rotation.x = -Math.PI / 2;
  drTailTip.position.set(0, -0.04, -0.62);
  const buildDragonPetWing = (side) => {
    let pivot = new Ne();
    pivot.position.set(side * 0.19, 0.09, -0.02);
    let spar = new T(new We(0.42, 0.038, 0.045), l);
    spar.position.set(side * 0.21, 0.08, 0);
    spar.rotation.z = side * 0.24;
    let mem = new T(new We(0.52, 0.02, 0.3), drMembraneMat);
    mem.position.set(side * 0.26, 0.02, -0.07);
    mem.rotation.z = side * 0.16;
    mem.rotation.y = -side * 0.18;
    let claw = new T(new Ut(0.045, 0.15, 4), l);
    claw.position.set(side * 0.42, 0.14, 0.03);
    claw.rotation.z = -side * 1.1;
    pivot.add(spar, mem, claw);
    return pivot;
  };
  let dragonLeftWingPivot = buildDragonPetWing(-1);
  let dragonRightWingPivot = buildDragonPetWing(1);
  dragonPartsGroup.add(drSnout, drBelly, drHornL, drHornR, drEyeL, drEyeR, drTail, drTailTip, dragonLeftWingPivot, dragonRightWingPivot);
  dragonPartsGroup.visible = e === "baby_dragon";
  i.add(dragonPartsGroup);

  // 6) Hiu Macan (Tiger Shark Pet — moncong lebar, sirip punggung, loreng gelap, ekor berayun)
  let _sh = _getTigerSharkShared();
  let _sharkTex = getTigerSharkTexture();
  let sharkPartsGroup = new Ne();
  let sharkBodyMat = new qe({ color: 0x5c96a8, map: _sharkTex || null, roughness: 0.36, metalness: 0.22, flatShading: true });
  let sharkFinMat = new qe({ color: 0x265464, roughness: 0.4, metalness: 0.25, flatShading: true });
  let sharkStripeMat = new qe({ color: 0x0f2533, roughness: 0.48, metalness: 0.18, flatShading: true });
  let sharkBellyMat = new qe({ color: 0xd9eef2, roughness: 0.55, metalness: 0.08, flatShading: true });
  let sharkEyeMat = new qe({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.9, roughness: 0.2 });
  let sharkTeethMat = new qe({ color: 0xf8fafc, emissive: 0x99f6e4, emissiveIntensity: 0.35, roughness: 0.25 });
  let sharkTelegraphMat = new sa({ color: 0x2dd4bf, transparent: true, opacity: 0.78, side: la, depthWrite: false, blending: pm });

  let shTorso = new T(_sh.torso, sharkBodyMat);
  shTorso.rotation.x = Math.PI / 2;
  shTorso.scale.set(1.06, 1.0, 0.88);
  shTorso.castShadow = !t;
  let shBelly = new T(_sh.belly, sharkBellyMat);
  shBelly.position.set(0, -0.072, 0.02);
  // Moncong lebar khas hiu macan (broad blunt tiger-shark snout)
  let shSnoutTop = new T(_sh.snoutTop, sharkBodyMat);
  shSnoutTop.position.set(0, 0.024, 0.26);
  let shSnoutTip = new T(_sh.snoutTip, sharkBodyMat);
  shSnoutTip.position.set(0, 0.02, 0.38);
  // Loreng gelap kontras di punggung/sisi tubuh
  for (let sb = 0; sb < 4; sb++) {
    let stripe = new T(_sh.stripeBand, sharkStripeMat);
    stripe.position.set(0, 0.048 - sb * 0.004, 0.15 - sb * 0.11);
    stripe.scale.set(1 - sb * 0.09, 1 - sb * 0.06, 1);
    sharkPartsGroup.add(stripe);
  }
  // Rahang bawah berartikulasi + deretan gigi putih untuk telegraph/gigitan
  let sharkJawPivot = new Ne();
  sharkJawPivot.position.set(0, -0.036, 0.18);
  let shJaw = new T(_sh.jaw, sharkBellyMat);
  shJaw.position.set(0, -0.015, 0.08);
  let shTeeth = new T(_sh.teeth, sharkTeethMat);
  shTeeth.position.set(0, 0.014, 0.13);
  sharkJawPivot.add(shJaw, shTeeth);
  // Mata predator amber-emas & celah insang
  let shEyeL = new T(_sh.eye, sharkEyeMat);
  shEyeL.position.set(-0.105, 0.042, 0.285);
  let shEyeR = new T(_sh.eye, sharkEyeMat);
  shEyeR.position.set(0.105, 0.042, 0.285);
  let shPupilL = new T(_sh.pupil, sharkStripeMat);
  shPupilL.position.set(-0.118, 0.042, 0.296);
  let shPupilR = new T(_sh.pupil, sharkStripeMat);
  shPupilR.position.set(0.118, 0.042, 0.296);
  for (let gIdx = 0; gIdx < 3; gIdx++) {
    let gillL = new T(_sh.gill, sharkStripeMat);
    gillL.position.set(-0.128, -0.005, 0.13 - gIdx * 0.032);
    let gillR = new T(_sh.gill, sharkStripeMat);
    gillR.position.set(0.128, -0.005, 0.13 - gIdx * 0.032);
    sharkPartsGroup.add(gillL, gillR);
  }
  // Sirip punggung utama & sirip punggung kecil belakang
  let shDorsal = new T(_sh.dorsalMain, sharkFinMat);
  shDorsal.position.set(0, 0.175, -0.01);
  shDorsal.rotation.x = -0.44;
  let shDorsalRear = new T(_sh.dorsalRear, sharkFinMat);
  shDorsalRear.position.set(0, 0.105, -0.2);
  shDorsalRear.rotation.x = -0.35;
  // Sirip dada kiri & kanan berartikulasi
  let sharkLeftFinPivot = new Ne();
  sharkLeftFinPivot.position.set(-0.115, -0.04, 0.08);
  let shPecL = new T(_sh.pecFin, sharkFinMat);
  shPecL.position.set(-0.12, -0.025, -0.03);
  shPecL.rotation.set(0.08, 0.36, 0.24);
  sharkLeftFinPivot.add(shPecL);
  let sharkRightFinPivot = new Ne();
  sharkRightFinPivot.position.set(0.115, -0.04, 0.08);
  let shPecR = new T(_sh.pecFin, sharkFinMat);
  shPecR.position.set(0.12, -0.025, -0.03);
  shPecR.rotation.set(0.08, -0.36, -0.24);
  sharkRightFinPivot.add(shPecR);
  // Sirip perut kecil
  let shPelvicL = new T(_sh.pelvicFin, sharkFinMat);
  shPelvicL.position.set(-0.08, -0.068, -0.14);
  shPelvicL.rotation.set(0.06, 0.32, 0.22);
  let shPelvicR = new T(_sh.pelvicFin, sharkFinMat);
  shPelvicR.position.set(0.08, -0.068, -0.14);
  shPelvicR.rotation.set(0.06, -0.32, -0.22);
  // Pangkal & sirip ekor bercabang asimetris (berayun halus kiri-kanan)
  let sharkTailPivot = new Ne();
  sharkTailPivot.position.set(0, 0, -0.21);
  let shTailStem = new T(_sh.tailPeduncle, sharkBodyMat);
  shTailStem.rotation.x = Math.PI / 2;
  shTailStem.position.set(0, 0.005, -0.11);
  let shTailUp = new T(_sh.tailUpper, sharkFinMat);
  shTailUp.position.set(0, 0.095, -0.27);
  shTailUp.rotation.x = -0.58;
  let shTailLo = new T(_sh.tailLower, sharkFinMat);
  shTailLo.position.set(0, -0.058, -0.25);
  shTailLo.rotation.x = 0.56;
  sharkTailPivot.add(shTailStem, shTailUp, shTailLo);
  // Cincin telegraph singkat saat ancang-ancang menerjang
  let sharkTelegraphRing = new T(_sh.telegraphRing, sharkTelegraphMat);
  sharkTelegraphRing.rotation.x = -Math.PI / 2;
  sharkTelegraphRing.position.set(0, -0.02, 0.08);
  sharkTelegraphRing.visible = false;

  sharkPartsGroup.add(shTorso, shBelly, shSnoutTop, shSnoutTip, sharkJawPivot, shEyeL, shEyeR, shPupilL, shPupilR, shDorsal, shDorsalRear, sharkLeftFinPivot, sharkRightFinPivot, shPelvicL, shPelvicR, sharkTailPivot, sharkTelegraphRing);
  sharkPartsGroup.scale.setScalar(1.12);
  sharkPartsGroup.visible = isSharkInit;
  i.add(sharkPartsGroup);

  // Cincin telegraph ringan bersama untuk seluruh pet (reusing _sh.telegraphRing shared geometry)
  let petTelegraphMat = new sa({ color: a.coreColor, transparent: true, opacity: 0.82, side: la, depthWrite: false, blending: pm });
  let petTelegraphRing = new T(_sh.telegraphRing, petTelegraphMat);
  petTelegraphRing.rotation.x = -Math.PI / 2;
  petTelegraphRing.position.set(0, -0.08, 0.04);
  petTelegraphRing.visible = false;
  i.add(petTelegraphRing);

  if (e === "none") n.visible = false;

  return { root: n, bodyGroup: i, defaultBodyMesh: h, defaultCoreMesh: p, leftWingPivot: m, rightWingPivot: w, batLeftWingPivot: ee, batRightWingPivot: Wt, dragonLeftWingPivot, dragonRightWingPivot, haloRing: d, bodyMat: o, coreMat: s, foxPartsGroup: g, owlPartsGroup: N, wispPartsGroup: z, batPartsGroup: ie, dragonPartsGroup, sharkPartsGroup, sharkTailPivot, sharkJawPivot, sharkLeftFinPivot, sharkRightFinPivot, sharkTelegraphRing, petTelegraphRing, petTelegraphMat };
}
function jy(t, e) {
  if (!t) return;
  if (e === "none" || !di[e]) {
    t.root.visible = false;
    if (t.sharkTelegraphRing) t.sharkTelegraphRing.visible = false;
    if (t.petTelegraphRing) t.petTelegraphRing.visible = false;
    return;
  }
  t.root.visible = true;
  let a = di[e] || di.ember_fox;
  t.bodyMat.color.setHex(a.bodyColor), t.coreMat.color.setHex(a.coreColor), t.coreMat.emissive.setHex(a.coreColor);
  if (t.petTelegraphMat) t.petTelegraphMat.color.setHex(a.coreColor);
  let n = e === "shadow_bat";
  let isDr = e === "baby_dragon";
  let isSh = e === "tiger_shark";
  if (t.defaultBodyMesh) t.defaultBodyMesh.visible = !isSh;
  if (t.defaultCoreMesh) t.defaultCoreMesh.visible = !isSh;
  if (t.haloRing) t.haloRing.visible = !isSh;
  t.leftWingPivot.visible = !n && !isDr && !isSh, t.rightWingPivot.visible = !n && !isDr && !isSh, t.foxPartsGroup.visible = e === "ember_fox", t.owlPartsGroup.visible = e === "frost_owl", t.wispPartsGroup.visible = e === "emerald_wisp", t.batPartsGroup.visible = n;
  if (t.dragonPartsGroup) t.dragonPartsGroup.visible = isDr;
  if (t.sharkPartsGroup) t.sharkPartsGroup.visible = isSh;
  if (t.sharkTelegraphRing) t.sharkTelegraphRing.visible = false;
  if (t.petTelegraphRing) t.petTelegraphRing.visible = false;
}
var _sentinelShared = null;
function _getSentinelShared() {
  if (!_sentinelShared) {
    _sentinelShared = {
      lowerPlinth: _markShared(new Ut(0.42, 0.72, 6)),
      torsoHex: _markShared(new kt(0.54, 0.36, 0.78, 6)),
      shoulderMantle: _markShared(new We(0.36, 0.28, 0.5)),
      crestSpike: _markShared(new Ut(0.18, 0.44, 4)),
      coreCrystal: _markShared(new Ma(0.24, 0)),
      coreRing: _markShared(new ti(0.22, 0.33, 6)),
      visorBar: _markShared(new We(0.5, 0.11, 0.14)),
      orbitTorus: _markShared(new ln(0.98, 0.042, 5, 6)),
      orbitGlowRing: _markShared(new ti(0.84, 0.94, 6)),
      shardRock: _markShared(new En(0.17, 0)),
      shardRune: _markShared(new We(0.08, 0.28, 0.06)),
      pyroBody: _markShared(new Ut(0.56, 1.38, 6)),
      pyroCrown: _markShared(new kt(0.22, 0.34, 0.48, 6)),
      juggerTorso: _markShared(new kt(0.68, 0.56, 1.02, 6)),
      juggerShoulder: _markShared(new We(0.46, 0.62, 0.52)),
      juggerShield: _markShared(new We(0.32, 0.56, 0.16)),
      wispCore: _markShared(new Ma(0.46, 0)),
      wispPylon: _markShared(new Ut(0.17, 0.92, 4)),
      hpBgGeo: _markShared(new wi(1.15, 0.14)),
      hpBgMat: _markShared(new sa({ color: 988970, transparent: true, opacity: 0.86, side: la })),
      hpFillGeo: _markShared(new wi(1.06, 0.08)),
      baseRingGeo: _markShared(new ti(0.55, 0.72, 18)),
      telegraphInnerGeo: _markShared(new ti(0.24, 0.88, 24)),
      telegraphBorderGeo: _markShared(new ti(0.88, 1.04, 28)),
      telegraphBorderMat: _markShared(new sa({ color: 0xfef08a, transparent: true, opacity: 0.92, side: la, depthWrite: false, blending: pm })),
      contactShadowGeoBoss: _markShared(new THREE.CircleGeometry(1.35, 16)),
      contactShadowGeoMob: _markShared(new THREE.CircleGeometry(0.72, 16)),
      contactShadowMatBoss: _markShared(new sa({ color: 0x050811, transparent: true, opacity: 0.44, depthWrite: false })),
      contactShadowMatMob: _markShared(new sa({ color: 0x050811, transparent: true, opacity: 0.34, depthWrite: false })),
      // Ikan Petarung (fighter_fish) shared geometries
      fishBody: _markShared(new kt(0.28, 0.42, 1.32, 7)),
      fishSnout: _markShared(new Ut(0.28, 0.58, 6)),
      fishDorsal: _markShared(new We(0.08, 0.72, 0.88)),
      fishFin: _markShared(new We(0.72, 0.08, 0.38)),
      fishTail: _markShared(new Ut(0.44, 0.76, 4)),
      fishEye: _markShared(new Ma(0.09, 0)),
      // Hantu (ghost_wraith) shared geometries
      wraithShroud: _markShared(new Ut(0.64, 1.72, 7)),
      wraithSkirt: _markShared(new kt(0.56, 0.32, 0.64, 7, 1, true)),
      wraithSkull: _markShared(new En(0.34, 0)),
      wraithWisp: _markShared(new Ma(0.14, 0)),
      wraithHorn: _markShared(new Ut(0.09, 0.44, 4)),
      // Ruin Stalker (ruin_stalker) shared geometries
      stalkerTorso: _markShared(new We(0.66, 0.44, 1.18)),
      stalkerHead: _markShared(new Ut(0.32, 0.56, 5)),
      stalkerBlade: _markShared(new We(0.1, 0.14, 0.78)),
      stalkerLeg: _markShared(new kt(0.11, 0.08, 0.72, 5)),
      // Magma Beetle (magma_beetle) shared geometries
      beetleShell: _markShared(new En(0.64, 0)),
      beetleMandible: _markShared(new Ut(0.14, 0.62, 4)),
      beetleCore: _markShared(new Ma(0.28, 0)),
      // Frost Crawler (frost_crawler) shared geometries
      crawlerBody: _markShared(new kt(0.52, 0.42, 0.52, 6)),
      crawlerSpire: _markShared(new Ut(0.16, 0.86, 4)),
      crawlerTailSeg: _markShared(new We(0.22, 0.22, 0.52)),
      // Sky Seraph (sky_seraph) shared geometries
      seraphTorso: _markShared(new kt(0.34, 0.18, 1.18, 6)),
      seraphWing: _markShared(new We(0.95, 0.26, 0.08)),
      seraphSpear: _markShared(new kt(0.05, 0.05, 1.85, 5)),
      seraphHalo: _markShared(new ln(0.46, 0.045, 5, 14)),
      // Chapter 2 exclusive shared geometries (mist_stalker, spore_shaman, ember_imp, golem_kawah)
      sporeCapGeo: _markShared(new Ut(0.86, 0.46, 8)),
      sporePodGeo: _markShared(new Ma(0.18, 0)),
      impTailGeo: _markShared(new Ut(0.16, 0.84, 5)),
      impWingGeo: _markShared(new We(0.56, 0.28, 0.06)),
      impCrestGeo: _markShared(new Ut(0.24, 0.56, 5)),
      impHornGeo: _markShared(new Ut(0.11, 0.48, 5)),
      impTorsoGeo: _markShared(new kt(0.32, 0.22, 0.72, 6)),
      impLegGeo: _markShared(new kt(0.11, 0.08, 0.56, 5)),
      golemTorsoGeo: _markShared(new kt(0.86, 0.62, 1.24, 7)),
      golemShoulderGeo: _markShared(new En(0.54, 0)),
      golemFistGeo: _markShared(new En(0.38, 0)),
      golemCrackGeo: _markShared(new We(0.12, 0.74, 0.12)),
      golemHeadGeo: _markShared(new En(0.36, 0)),
      golemLegGeo: _markShared(new kt(0.24, 0.28, 0.78, 6)),
      // Chapter 3 exclusive shared geometries (reef_lancer, abyss_jelly, coral_golem)
      jellyBellGeo: _markShared(new THREE.SphereGeometry(0.68, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.62)),
      jellyTentacleGeo: _markShared(new kt(0.06, 0.025, 1.05, 5)),
      coralPlateGeo: _markShared(new En(0.56, 0)),
      coralSpikeGeo: _markShared(new Ut(0.18, 0.78, 5)),
      // Chapter 4 exclusive shared geometries (frost_hunter, glacier_brute, blizzard_wisp)
      hunterBodyGeo: _markShared(new kt(0.32, 0.24, 1.18, 6)),
      hunterSnoutGeo: _markShared(new Ut(0.2, 0.56, 5)),
      hunterManeGeo: _markShared(new Ut(0.14, 0.68, 4)),
      hunterLegGeo: _markShared(new kt(0.09, 0.06, 0.66, 5)),
      hunterTailGeo: _markShared(new Ut(0.12, 0.88, 5)),
      bruteTorsoGeo: _markShared(new kt(0.76, 0.58, 1.18, 7)),
      bruteClubGeo: _markShared(new kt(0.24, 0.14, 0.96, 6)),
      bruteIceChunkGeo: _markShared(new En(0.46, 0)),
      prismBodyGeo: _markShared(new Ma(0.58, 0)),
      // Chapter 5 exclusive shared geometries (cloud_warden, tempest_hawk, aether_weaver)
      wardenShieldGeo: _markShared(new We(0.42, 1.12, 0.16)),
      hawkBodyGeo: _markShared(new kt(0.24, 0.34, 1.24, 6)),
      hawkWingGeo: _markShared(new We(1.24, 0.14, 0.44)),
      weaverRobeGeo: _markShared(new Ut(0.48, 1.32, 6)),
      weaverFinGeo: _markShared(new We(0.76, 0.16, 0.24)),
      weaverStaffGeo: _markShared(new kt(0.045, 0.045, 1.65, 5)),
      // Poise bar geo
      poiseBgGeo: _markShared(new wi(1.15, 0.075)),
      poiseFillGeo: _markShared(new wi(1.06, 0.048)),
      // Directional lunge/beam ground telegraph strip
      dirArrowShaftGeo: _markShared(new wi(0.95, 4.2)),
      dirArrowTipGeo: _markShared(new Ut(0.72, 1.1, 3)),
      // New mob & mini-boss shared geometries (cinder_hound, ash_wraith, trench_crab, glacial_archer, solar_lancer + Ch.2/3/5 mini-bosses)
      houndTorsoGeo: _markShared(new We(0.56, 0.48, 1.24)),
      houndLegGeo: _markShared(new kt(0.095, 0.065, 0.68, 5)),
      crabShellGeo: _markShared(new kt(0.82, 0.94, 0.44, 8)),
      crabClawGeo: _markShared(new En(0.36, 0)),
      crabPincerGeo: _markShared(new Ut(0.14, 0.54, 4)),
      bowArcGeo: _markShared(new ln(0.62, 0.055, 5, 12, Math.PI * 1.1)),
      lanceBladeGeo: _markShared(new Ut(0.16, 1.12, 4)),
      chimneyGeo: _markShared(new kt(0.24, 0.34, 0.72, 6)),
      greatBladeGeo: _markShared(new We(0.22, 1.85, 0.08)),
      wyrmSegGeo: _markShared(new En(0.54, 0)),
      wyrmWingGeo: _markShared(new We(1.62, 0.24, 0.09)),
    };
  }
  return _sentinelShared;
}
function NL(t, e, a, n, i = false, o = 4, s = i ? "boss" : "ruin_stalker", l = "standard", c, biomeId = "valley_dawn") {
  let sh = _getSentinelShared();
  let u = new Ne(), h = Vt(t, e);
  if (u.position.set(t, h, e), s === "boss") {
    let de = l === "garuda_sakti" ? 2.08 : l === "glacier_deity" ? 2.06 : l === "baruna" ? 2.04 : l === "kala_raksasa" ? 2.02 : l === "sky_architect" ? 1.92 : l === "crater_colossus" ? 1.82 : l === "sky_dragon" ? 1.78 : l === "forest_giant" ? 1.78 : l === "ice_wyrm" ? 1.76 : l === "cinder_wyrm" ? 1.74 : l === "reef_leviathan" ? 1.74 : l === "demon_dragon" ? 1.72 : l === "ice_yeti" ? 1.7 : l === "obsidian_warlord" || l === "tide_warden" ? 1.66 : l === "demon_guardian" ? 1.62 : l === "aether_valkyrie" ? 1.58 : l === "serpent_demon" ? 1.56 : 1.52;
    u.scale.setScalar(de);
  } else {
    let mobScale = s === "golem_kawah" || s === "coral_golem" || s === "glacier_brute" ? 1.28
      : s === "juggernaut" || s === "cloud_warden" || s === "trench_crab" ? 1.24
      : s === "magma_beetle" ? 1.15
      : s === "abyss_jelly" || s === "spore_shaman" || s === "ash_wraith" ? 1.1
      : s === "frost_crawler" || s === "ghost_wraith" || s === "solar_lancer" ? 1.08
      : s === "fighter_fish" || s === "frost_hunter" || s === "sky_seraph" || s === "reef_lancer" || s === "tempest_hawk" || s === "cinder_hound" || s === "glacial_archer" ? 1.06
      : s === "mist_stalker" || s === "ruin_stalker" || s === "blizzard_wisp" || s === "aether_weaver" ? 1.04
      : s === "ember_imp" ? 0.92
      : s === "storm_wisp" ? 0.98
      : 1.0;
    u.scale.setScalar(mobScale);
  }
  let p = new Ne();
  u.add(p);
  // High-contrast Stylized Low-Poly palettes calibrated per biome background
  let PAL = {
    // Ch.1 Ruins & Temple
    sentinel: [0x1e2532, 0x64748b, 0xf43f5e],
    ruin_stalker: [0x1c1917, 0xd97706, 0xf43f5e],
    pyromancer: [0x331d2c, 0xd97706, 0xfb923c],
    juggernaut: [0x262933, 0xb45309, 0xf59e0b],
    storm_wisp: [0x16243b, 0x0284c7, 0x22d3ee],
    ghost_wraith: [0x1e1b4b, 0x5eead4, 0x2dd4bf],
    // Ch.2 Mist Forest & Volcanic Crater (basalt charcoal + blazing volcanic magma/ember contrast)
    mist_stalker: [0x132a1e, 0x22c55e, 0x4ade80],
    spore_shaman: [0x1b2e2b, 0x14b8a6, 0x5eead4],
    ember_imp: [0x2e1010, 0xea580c, 0xfef08a],
    cinder_hound: [0x24120e, 0xf97316, 0xfef08a],
    ash_wraith: [0x2c1412, 0xfbbf24, 0xfef08a],
    golem_kawah: [0x1c1917, 0x44403c, 0xf97316],
    magma_beetle: [0x231410, 0xf97316, 0xfef08a],
    // Ch.3 Coral Reef & Storm Vortex (hot crimson, amber-coral & neon magenta contrast vs teal ocean)
    fighter_fish: [0xbe123c, 0xfbbf24, 0xfef08a],
    reef_lancer: [0x9a3412, 0xfbbf24, 0xfb923c],
    abyss_jelly: [0x86198f, 0xf472b6, 0xfef08a],
    coral_golem: [0x7c2d12, 0xf97316, 0xfde047],
    trench_crab: [0x991b1b, 0xfbbf24, 0xfef08a],
    // Ch.4 Antarctica / Frozen Peaks (deep midnight-slate/navy hulls + icy crystal manes/shoulders + crimson/amber cores vs blue-silver ice)
    frost_hunter: [0x1e293b, 0x38bdf8, 0xf43f5e],
    frost_crawler: [0x172554, 0xf59e0b, 0xf97316],
    glacier_brute: [0x172554, 0x7dd3fc, 0xf97316],
    blizzard_wisp: [0x2e1065, 0xd946ef, 0xfbbf24],
    glacial_archer: [0x1e1b4b, 0xe879f9, 0xf43f5e],
    // Ch.5 Sky Gate & Clouds (rich royal crimson, deep violet & midnight indigo + solar gold/cyan vs luminous sky)
    tempest_hawk: [0x450a0a, 0xf59e0b, 0xf43f5e],
    solar_lancer: [0x7f1d1d, 0xf59e0b, 0xfef08a],
    sky_seraph: [0x7f1d1d, 0xfbbf24, 0xfef08a],
    cloud_warden: [0x1e1b4b, 0xf59e0b, 0x38bdf8],
    aether_weaver: [0x311042, 0xf59e0b, 0xf43f5e]
  };
  let palEntry = PAL[s] || PAL.ruin_stalker;
  let f = palEntry[0], m = palEntry[1], M = palEntry[2];
  s === "boss" && (l === "kala_raksasa" ? (f = 0x1b1513, m = 0xb45309, M = 0xf97316) : l === "crater_colossus" ? (c === "right" ? (f = 0x261410, m = 0xd97706, M = 0xfef08a) : (f = 0x1c1715, m = 0xea580c, M = 0xf97316)) : l === "cinder_wyrm" ? (f = 0x2b1110, m = 0xf97316, M = 0xfef08a) : l === "obsidian_warlord" ? (f = 0x181316, m = 0xb45309, M = 0xfb923c) : l === "baruna" ? (f = 0x0c344d, m = 0xeab308, M = 0x22d3ee) : l === "tide_warden" ? (c === "right" ? (f = 0x7c2d12, m = 0xfbbf24, M = 0x22d3ee) : (f = 0x881337, m = 0xf59e0b, M = 0xfef08a)) : l === "reef_leviathan" ? (f = 0x9f1239, m = 0xfbbf24, M = 0x22d3ee) : l === "glacier_deity" ? (f = 0x0f2544, m = 0x7dd3fc, M = 0x38bdf8) : l === "garuda_sakti" ? (f = 0x5c1916, m = 0xf59e0b, M = 0xfef08a) : l === "sky_dragon" ? (f = 0x1e1b4b, m = 0xf59e0b, M = 0xfef08a) : l === "demon_guardian" ? (f = 2755092, m = 10033947, M = 16007006) : l === "twin_golem" ? c === "right" ? (f = 1977641, m = 1096065, M = 3462041) : (f = 3875353, m = 14251782, M = 16096779) : l === "serpent_demon" ? (f = 1189408, m = 8266446, M = 1096065) : l === "forest_giant" ? (f = 2694420, m = 1467700, M = 4906624) : l === "demon_dragon" ? (f = 2360588, m = 12131356, M = 16498468) : l === "ice_yeti" ? (f = 1981023, m = 9684477, M = 3718648) : l === "frost_queen" ? (f = 1973067, m = 6809849, M = 12248829) : l === "ice_wyrm" ? (f = 805486, m = 3718648, M = 14742270) : l === "aether_valkyrie" ? (f = 3868516, m = 15381256, M = 15235577) : l === "sky_architect" ? (f = 1973067, m = 16498468, M = 12616956) : (f = 0x291d2e, m = 0xd97706, M = 0xfbbf24));
  let _sentStoneTex = getCarvedStoneTexture(4), _sentGoldTex = getGoldMetalTexture(4), _sentArmorTex = getArmorPlateTexture(4), _sentScaleTex = getDragonScaleTexture(4);
  let wraithMat = s === "ghost_wraith" ? new qe({ color: 0x312e81, emissive: 0x0d9488, emissiveIntensity: 0.62, roughness: 0.35, metalness: 0.15, transparent: true, opacity: 0.86, flatShading: true, side: la })
    : s === "abyss_jelly" ? new qe({ color: 0xa21caf, emissive: 0xf472b6, emissiveIntensity: 0.55, roughness: 0.24, metalness: 0.12, transparent: true, opacity: 0.84, flatShading: true, side: la })
    : s === "ash_wraith" ? new qe({ color: 0x451a10, emissive: 0xea580c, emissiveIntensity: 0.66, roughness: 0.36, metalness: 0.14, transparent: true, opacity: 0.86, flatShading: true, side: la })
    : null;
  let w = wraithMat || new qe({ color: f, map: s === "juggernaut" || s === "magma_beetle" || s === "frost_crawler" || s === "coral_golem" || s === "trench_crab" || s === "glacier_brute" || s === "cloud_warden" || l === "kala_raksasa" || l === "obsidian_warlord" || l === "tide_warden" || l === "baruna" || l === "glacier_deity" ? _sentArmorTex : s === "golem_kawah" || l === "crater_colossus" ? _sentStoneTex : s === "fighter_fish" || s === "frost_hunter" || s === "ruin_stalker" || s === "sky_seraph" || s === "mist_stalker" || s === "reef_lancer" || s === "tempest_hawk" || s === "solar_lancer" || s === "aether_weaver" || s === "ember_imp" || s === "cinder_hound" || s === "glacial_archer" || l === "demon_dragon" || l === "cinder_wyrm" || l === "reef_leviathan" || l === "sky_dragon" || l === "serpent_demon" || l === "ice_wyrm" || l === "garuda_sakti" ? _sentScaleTex : _sentStoneTex, roughness: s === "fighter_fish" || s === "frost_hunter" || s === "storm_wisp" || s === "sky_seraph" || s === "blizzard_wisp" || s === "glacial_archer" || s === "tempest_hawk" || s === "solar_lancer" || s === "aether_weaver" || l === "frost_queen" || l === "ice_wyrm" || l === "sky_dragon" || l === "glacier_deity" ? 0.3 : s === "golem_kawah" || l === "crater_colossus" ? 0.82 : s === "juggernaut" || s === "magma_beetle" || s === "frost_crawler" || s === "coral_golem" || s === "trench_crab" || s === "glacier_brute" || s === "cloud_warden" ? 0.42 : 0.64, metalness: s === "juggernaut" || s === "fighter_fish" || s === "frost_hunter" || s === "sky_seraph" || s === "reef_lancer" || s === "trench_crab" || s === "cloud_warden" || s === "tempest_hawk" || s === "solar_lancer" || s === "aether_weaver" || l === "aether_valkyrie" || l === "sky_architect" || l === "obsidian_warlord" || l === "tide_warden" || l === "sky_dragon" || l === "baruna" || l === "glacier_deity" || l === "garuda_sakti" ? 0.66 : s === "golem_kawah" || l === "crater_colossus" ? 0.24 : 0.42, flatShading: true });
  let x = new qe({ color: m, map: s === "juggernaut" || s === "magma_beetle" || s === "coral_golem" || s === "trench_crab" || s === "glacier_brute" ? _sentArmorTex : s === "golem_kawah" || l === "crater_colossus" ? _sentStoneTex : _sentGoldTex, roughness: s === "sentinel" || s === "spore_shaman" || s === "golem_kawah" || l === "crater_colossus" || l === "forest_giant" || l === "twin_golem" ? 0.54 : 0.22, metalness: s === "sentinel" || s === "spore_shaman" || s === "golem_kawah" || l === "crater_colossus" || l === "forest_giant" ? 0.38 : 0.62, flatShading: true });
  let stoneShardMat = new qe({ color: 0x475569, map: _sentStoneTex, roughness: 0.76, metalness: 0.22, flatShading: true });
  let d = new qe({ color: M, emissive: M, emissiveIntensity: 1.75, roughness: 0.16, metalness: 0.18, flatShading: true });
  let ringGlowMat = new sa({ color: M, transparent: true, opacity: 0.52, side: la, depthWrite: false, blending: pm });
  let g = new Ne();
  g.position.y = 1.32;
  let orbitRingMesh = null, orbitShards = [], coreEyeGroup = new Ne();
  const _addOrbitRingAndShards = (ringRadius, shardCount, shardRadius, tiltX, isShieldShard = false) => {
    let ringHolder = new Ne();
    ringHolder.rotation.x = tiltX;
    let torus = new T(sh.orbitTorus, x);
    torus.scale.setScalar(ringRadius / 0.98);
    let glow = new T(sh.orbitGlowRing, ringGlowMat);
    glow.scale.setScalar(ringRadius / 0.94);
    ringHolder.add(torus, glow);
    g.add(ringHolder);
    orbitRingMesh = ringHolder;
    for (let idx = 0; idx < shardCount; idx++) {
      let ang = idx / shardCount * Math.PI * 2;
      let shardPivot = new Ne();
      shardPivot.position.set(Math.cos(ang) * shardRadius, (idx % 2 === 0 ? 0.16 : -0.14), Math.sin(ang) * shardRadius);
      shardPivot.lookAt(0, 0, 0);
      let rock = new T(isShieldShard ? sh.juggerShield : sh.shardRock, isShieldShard ? x : stoneShardMat);
      if (!isShieldShard) {
        rock.scale.set(0.75, 1.55 + (idx % 2) * 0.35, 0.72);
        rock.rotation.set(0.24 * (idx % 2 ? 1 : -1), idx * 0.8, 0.18);
      }
      let rune = new T(sh.shardRune, d);
      rune.position.set(0, 0, isShieldShard ? 0.095 : 0.12);
      shardPivot.add(rock, rune);
      shardPivot.userData.baseY = shardPivot.position.y;
      shardPivot.userData.phase = idx * 1.55;
      g.add(shardPivot);
      orbitShards.push(shardPivot);
    }
  };
  let S, E, C, A, b, _, N, k, V = s === "boss" && l !== "standard", te = s === "pyromancer" ? 1.48 : 1.42, q = 0.44, H = i ? 2.85 : 2.58;
  if (s === "fighter_fish") {
    // Ikan Petarung: sleek crimson-gold armored predator fish with razor dorsal fin, twin pectoral blades, and sweeping tail
    let fishHull = new T(sh.fishBody, w);
    fishHull.rotation.x = Math.PI / 2;
    fishHull.scale.set(0.95, 1.05, 1.24);
    fishHull.position.set(0, 1.18, 0.04);
    fishHull.castShadow = !n;
    p.add(fishHull);
    let snout = new T(sh.fishSnout, x);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, 1.18, 0.92);
    snout.castShadow = !n;
    p.add(snout);
    let dorsal = new T(sh.fishDorsal, x);
    dorsal.position.set(0, 1.76, -0.02);
    dorsal.rotation.x = -0.34;
    p.add(dorsal);
    let dorsalGlow = new T(sh.shardRune, d);
    dorsalGlow.scale.set(1.1, 2.2, 2.4);
    dorsalGlow.position.set(0, 1.88, -0.08);
    dorsalGlow.rotation.x = -0.34;
    p.add(dorsalGlow);
    // Articulated pectoral razor fins (wingLeftPivot / wingRightPivot)
    S = new Ne();
    S.position.set(-0.36, 1.12, 0.22);
    let finL = new T(sh.fishFin, x);
    finL.position.set(-0.32, -0.04, -0.1);
    finL.rotation.set(0.18, 0.35, -0.25);
    S.add(finL);
    E = new Ne();
    E.position.set(0.36, 1.12, 0.22);
    let finR = new T(sh.fishFin, x);
    finR.position.set(0.32, -0.04, -0.1);
    finR.rotation.set(0.18, -0.35, 0.25);
    E.add(finR);
    p.add(S, E);
    // Articulated tail fin (tailPivot)
    C = new Ne();
    C.position.set(0, 1.18, -0.66);
    let tailTop = new T(sh.fishTail, x);
    tailTop.rotation.x = -Math.PI / 2.2;
    tailTop.scale.set(0.28, 1.15, 1.15);
    tailTop.position.set(0, 0.16, -0.44);
    let tailBot = new T(sh.fishTail, w);
    tailBot.rotation.x = -Math.PI / 1.8;
    tailBot.scale.set(0.24, 0.9, 0.9);
    tailBot.position.set(0, -0.18, -0.38);
    C.add(tailTop, tailBot);
    p.add(C);
    // Glowing hunter eyes
    let eyeL = new T(sh.fishEye, d);
    eyeL.position.set(-0.22, 1.28, 0.62);
    let eyeR = new T(sh.fishEye, d);
    eyeR.position.set(0.22, 1.28, 0.62);
    p.add(eyeL, eyeR);
    te = 1.24; q = 0.72; H = 2.38;
  } else if (s === "ghost_wraith") {
    // Hantu: floating translucent spectral shroud with ragged tails, bright skull mask, hood horns, and spirit wisps
    let shroud = new T(sh.wraithShroud, w);
    shroud.position.set(0, 1.46, 0);
    shroud.castShadow = !n;
    p.add(shroud);
    let skirt = new T(sh.wraithSkirt, w);
    skirt.position.set(0, 0.56, 0);
    p.add(skirt);
    let skullMat = new qe({ color: 0xe0f2fe, emissive: 0x2dd4bf, emissiveIntensity: 0.45, roughness: 0.32, metalness: 0.1, flatShading: true });
    let skull = new T(sh.wraithSkull, skullMat);
    skull.scale.set(0.86, 1.08, 0.92);
    skull.position.set(0, 1.98, 0.12);
    p.add(skull);
    let hornL = new T(sh.wraithHorn, x);
    hornL.position.set(-0.26, 2.32, -0.02);
    hornL.rotation.z = 0.42;
    let hornR = new T(sh.wraithHorn, x);
    hornR.position.set(0.26, 2.32, -0.02);
    hornR.rotation.z = -0.42;
    p.add(hornL, hornR);
    // Spectral floating claws (armLeftPivot / armRightPivot)
    A = new Ne();
    A.position.set(-0.52, 1.56, 0.12);
    let clawL = new T(sh.wraithHorn, x);
    clawL.rotation.x = Math.PI / 2.2;
    clawL.scale.set(1.1, 1.25, 1.1);
    A.add(clawL);
    b = new Ne();
    b.position.set(0.52, 1.56, 0.12);
    let clawR = new T(sh.wraithHorn, x);
    clawR.rotation.x = Math.PI / 2.2;
    clawR.scale.set(1.1, 1.25, 1.1);
    b.add(clawR);
    p.add(A, b);
    // Orbiting spirit wisps
    for (let wi0 = 0; wi0 < 3; wi0++) {
      let ang = wi0 / 3 * Math.PI * 2;
      let wp = new Ne();
      wp.position.set(Math.cos(ang) * 0.92, 0.15 + (wi0 % 2) * 0.22, Math.sin(ang) * 0.92);
      wp.add(new T(sh.wraithWisp, d));
      wp.userData.baseY = wp.position.y;
      wp.userData.phase = wi0 * 2.1;
      g.add(wp);
      orbitShards.push(wp);
    }
    te = 1.94; q = 0.36; H = 2.75;
  } else if (s === "ruin_stalker") {
    // Pencakar Reruntuhan: hunched obsidian beast-construct with golden spine spikes, twin rune-fangs, and articulated claw blades
    let torso = new T(sh.stalkerTorso, w);
    torso.position.set(0, 0.88, -0.02);
    torso.rotation.x = 0.18;
    torso.castShadow = !n;
    p.add(torso);
    let head = new T(sh.stalkerHead, x);
    head.rotation.x = Math.PI / 2 + 0.18;
    head.position.set(0, 1.02, 0.72);
    p.add(head);
    for (let sp = 0; sp < 3; sp++) {
      let spk = new T(sh.crestSpike, sp === 1 ? d : x);
      spk.scale.set(0.75, 0.9, 0.75);
      spk.position.set(0, 1.24 - sp * 0.08, 0.22 - sp * 0.34);
      spk.rotation.x = -0.45;
      p.add(spk);
    }
    A = new Ne();
    A.position.set(-0.44, 0.86, 0.34);
    let bladeL = new T(sh.stalkerBlade, d);
    bladeL.position.set(-0.08, -0.18, 0.32);
    bladeL.rotation.x = 0.24;
    A.add(bladeL);
    b = new Ne();
    b.position.set(0.44, 0.86, 0.34);
    let bladeR = new T(sh.stalkerBlade, d);
    bladeR.position.set(0.08, -0.18, 0.32);
    bladeR.rotation.x = 0.24;
    b.add(bladeR);
    _ = new Ne();
    _.position.set(-0.32, 0.56, -0.34);
    let legL = new T(sh.stalkerLeg, x);
    legL.position.y = -0.26;
    _.add(legL);
    N = new Ne();
    N.position.set(0.32, 0.56, -0.34);
    let legR = new T(sh.stalkerLeg, x);
    legR.position.y = -0.26;
    N.add(legR);
    p.add(A, b, _, N);
    let eyeL = new T(sh.fishEye, d);
    eyeL.position.set(-0.16, 1.08, 0.78);
    let eyeR = new T(sh.fishEye, d);
    eyeR.position.set(0.16, 1.08, 0.78);
    p.add(eyeL, eyeR);
    te = 1.08; q = 0.68; H = 2.18;
  } else if (s === "magma_beetle") {
    // Kumbang Magma: heavy armored obsidian carapace with blazing molten core dome, horned mandibles & volcanic legs
    let shell = new T(sh.beetleShell, w);
    shell.scale.set(1.12, 0.78, 1.32);
    shell.position.set(0, 0.82, -0.05);
    shell.castShadow = !n;
    p.add(shell);
    let magmaCore = new T(sh.beetleCore, d);
    magmaCore.scale.set(1.25, 0.85, 1.45);
    magmaCore.position.set(0, 1.18, -0.08);
    p.add(magmaCore);
    let rim = new T(sh.orbitTorus, x);
    rim.rotation.x = Math.PI / 2;
    rim.scale.set(0.76, 0.92, 0.76);
    rim.position.set(0, 0.74, -0.05);
    p.add(rim);
    A = new Ne();
    A.position.set(-0.34, 0.66, 0.66);
    let mandL = new T(sh.beetleMandible, x);
    mandL.rotation.set(Math.PI / 2.2, 0, -0.32);
    mandL.position.set(-0.08, 0, 0.24);
    A.add(mandL);
    b = new Ne();
    b.position.set(0.34, 0.66, 0.66);
    let mandR = new T(sh.beetleMandible, x);
    mandR.rotation.set(Math.PI / 2.2, 0, 0.32);
    mandR.position.set(0.08, 0, 0.24);
    b.add(mandR);
    _ = new Ne();
    _.position.set(-0.56, 0.48, 0.02);
    let bLegL = new T(sh.stalkerLeg, w);
    bLegL.position.set(-0.08, -0.22, 0);
    bLegL.rotation.z = 0.28;
    _.add(bLegL);
    N = new Ne();
    N.position.set(0.56, 0.48, 0.02);
    let bLegR = new T(sh.stalkerLeg, w);
    bLegR.position.set(0.08, -0.22, 0);
    bLegR.rotation.z = -0.28;
    N.add(bLegR);
    p.add(A, b, _, N);
    te = 0.92; q = 0.74; H = 2.15;
  } else if (s === "frost_crawler") {
    // Kala Es Purba: deep-indigo frost scorpion with amber crystal spires, articulated ice pincers & glowing stinger tail
    let body = new T(sh.crawlerBody, w);
    body.scale.set(1.12, 0.92, 1.35);
    body.position.set(0, 0.66, 0);
    body.castShadow = !n;
    p.add(body);
    let spireL = new T(sh.crawlerSpire, x);
    spireL.position.set(-0.26, 1.18, -0.05);
    spireL.rotation.z = 0.28;
    let spireR = new T(sh.crawlerSpire, x);
    spireR.position.set(0.26, 1.18, -0.05);
    spireR.rotation.z = -0.28;
    p.add(spireL, spireR);
    A = new Ne();
    A.position.set(-0.52, 0.72, 0.48);
    let pincL = new T(sh.beetleMandible, x);
    pincL.rotation.set(Math.PI / 2, 0, -0.24);
    pincL.scale.set(1.25, 1.15, 1.25);
    pincL.position.set(-0.1, 0, 0.34);
    A.add(pincL);
    b = new Ne();
    b.position.set(0.52, 0.72, 0.48);
    let pincR = new T(sh.beetleMandible, x);
    pincR.rotation.set(Math.PI / 2, 0, 0.24);
    pincR.scale.set(1.25, 1.15, 1.25);
    pincR.position.set(0.1, 0, 0.34);
    b.add(pincR);
    C = new Ne();
    C.position.set(0, 0.84, -0.54);
    let tSeg = new T(sh.crawlerTailSeg, w);
    tSeg.rotation.x = 0.75;
    tSeg.position.set(0, 0.34, -0.24);
    let sting = new T(sh.crawlerSpire, d);
    sting.rotation.x = Math.PI / 2.2;
    sting.scale.set(0.95, 0.85, 0.95);
    sting.position.set(0, 0.78, -0.05);
    C.add(tSeg, sting);
    p.add(A, b, C);
    let eyeL = new T(sh.fishEye, d);
    eyeL.position.set(-0.18, 0.78, 0.68);
    let eyeR = new T(sh.fishEye, d);
    eyeR.position.set(0.18, 0.78, 0.68);
    p.add(eyeL, eyeR);
    te = 0.88; q = 0.68; H = 2.25;
  } else if (s === "sky_seraph") {
    // Sentinel Sayap Aether: crimson-gold winged celestial guardian with radiant halo and spear lance
    let torso = new T(sh.seraphTorso, w);
    torso.position.set(0, 1.52, 0);
    torso.castShadow = !n;
    p.add(torso);
    let helm = new T(sh.wraithSkull, x);
    helm.scale.set(0.76, 0.95, 0.76);
    helm.position.set(0, 2.28, 0.04);
    let halo = new T(sh.seraphHalo, d);
    halo.position.set(0, 2.52, -0.14);
    halo.rotation.x = 0.35;
    p.add(helm, halo);
    S = new Ne();
    S.position.set(-0.28, 1.78, -0.16);
    let wL1 = new T(sh.seraphWing, x);
    wL1.position.set(-0.56, 0.16, -0.08);
    wL1.rotation.set(0.15, 0.3, 0.32);
    let wL2 = new T(sh.seraphWing, d);
    wL2.scale.set(0.72, 0.7, 0.8);
    wL2.position.set(-0.46, -0.18, -0.1);
    wL2.rotation.set(0.15, 0.25, -0.18);
    S.add(wL1, wL2);
    E = new Ne();
    E.position.set(0.28, 1.78, -0.16);
    let wR1 = new T(sh.seraphWing, x);
    wR1.position.set(0.56, 0.16, -0.08);
    wR1.rotation.set(0.15, -0.3, -0.32);
    let wR2 = new T(sh.seraphWing, d);
    wR2.scale.set(0.72, 0.7, 0.8);
    wR2.position.set(0.46, -0.18, -0.1);
    wR2.rotation.set(0.15, -0.25, 0.18);
    E.add(wR1, wR2);
    b = new Ne();
    b.position.set(0.44, 1.56, 0.18);
    let spear = new T(sh.seraphSpear, d);
    spear.rotation.x = Math.PI / 2;
    spear.position.set(0, 0, 0.56);
    b.add(spear);
    p.add(S, E, b);
    te = 1.88; q = 0.42; H = 2.95;
  } else if (s === "mist_stalker") {
    // Ch.2 Mist Forest: Pengintai Kabut — sleek emerald mantis-beast with twin curved toxic scythes & glowing antler crests
    let torso = new T(sh.stalkerTorso, w);
    torso.scale.set(0.84, 1.02, 1.24);
    torso.position.set(0, 0.96, -0.04);
    torso.rotation.x = 0.24;
    torso.castShadow = !n;
    p.add(torso);
    let head = new T(sh.stalkerHead, x);
    head.rotation.x = Math.PI / 2 + 0.14;
    head.position.set(0, 1.22, 0.72);
    let antL = new T(sh.wraithHorn, d);
    antL.position.set(-0.22, 1.54, 0.54);
    antL.rotation.set(-0.35, 0, 0.36);
    let antR = new T(sh.wraithHorn, d);
    antR.position.set(0.22, 1.54, 0.54);
    antR.rotation.set(-0.35, 0, -0.36);
    p.add(head, antL, antR);
    A = new Ne();
    A.position.set(-0.42, 0.96, 0.34);
    let scyL = new T(sh.stalkerBlade, d);
    scyL.scale.set(1.1, 1.25, 1.22);
    scyL.position.set(-0.1, -0.18, 0.42);
    scyL.rotation.set(0.32, 0.2, 0);
    A.add(scyL);
    b = new Ne();
    b.position.set(0.42, 0.96, 0.34);
    let scyR = new T(sh.stalkerBlade, d);
    scyR.scale.set(1.1, 1.25, 1.22);
    scyR.position.set(0.1, -0.18, 0.42);
    scyR.rotation.set(0.32, -0.2, 0);
    b.add(scyR);
    _ = new Ne();
    _.position.set(-0.34, 0.62, -0.34);
    let mLegL = new T(sh.stalkerLeg, x);
    mLegL.position.y = -0.3;
    _.add(mLegL);
    N = new Ne();
    N.position.set(0.34, 0.62, -0.34);
    let mLegR = new T(sh.stalkerLeg, x);
    mLegR.position.y = -0.3;
    N.add(mLegR);
    p.add(A, b, _, N);
    te = 1.22; q = 0.72; H = 2.3;
  } else if (s === "spore_shaman") {
    // Ch.2 Mist Forest: Dukun Spora — floating misty lantern-shaman with wide bioluminescent spore-cap & orbiting pods
    let robe = new T(sh.pyroBody, w);
    robe.scale.set(0.86, 1.02, 0.86);
    robe.position.set(0, 1.18, 0);
    robe.castShadow = !n;
    p.add(robe);
    let cap = new T(sh.sporeCapGeo, x);
    cap.position.set(0, 2.08, 0);
    cap.castShadow = !n;
    let capGlow = new T(sh.orbitGlowRing, ringGlowMat);
    capGlow.rotation.x = Math.PI / 2;
    capGlow.scale.setScalar(0.84);
    capGlow.position.set(0, 1.88, 0);
    p.add(cap, capGlow);
    b = new Ne();
    b.position.set(0.54, 1.32, 0.24);
    let staff = new T(sh.seraphSpear, x);
    staff.scale.set(1.2, 0.88, 1.2);
    let lantern = new T(sh.sporePodGeo, d);
    lantern.position.set(0, 0.82, 0);
    b.add(staff, lantern);
    p.add(b);
    for (let sp0 = 0; sp0 < 3; sp0++) {
      let ang = sp0 / 3 * Math.PI * 2;
      let spPivot = new Ne();
      spPivot.position.set(Math.cos(ang) * 0.96, 0.18 + (sp0 % 2) * 0.16, Math.sin(ang) * 0.96);
      spPivot.add(new T(sh.sporePodGeo, d));
      spPivot.userData.baseY = spPivot.position.y;
      spPivot.userData.phase = sp0 * 2.05;
      g.add(spPivot);
      orbitShards.push(spPivot);
    }
    te = 1.62; q = 0.42; H = 2.68;
  } else if (s === "ember_imp") {
    // Ch.2 Agile Volcanic Mob: Imp Bara — compact crouching fire-fiend with blazing flame crest, curved ember horns, leaping legs & cinder blades
    let torso = new T(sh.impTorsoGeo, w);
    torso.position.set(0, 0.96, 0.05);
    torso.rotation.x = 0.28;
    torso.castShadow = !n;
    let chestEmber = new T(sh.beetleCore, d);
    chestEmber.scale.set(0.85, 0.95, 0.65);
    chestEmber.position.set(0, 1.0, 0.28);
    let head = new T(sh.golemHeadGeo, w);
    head.scale.set(0.76, 0.72, 0.84);
    head.position.set(0, 1.48, 0.2);
    let flameCrest = new T(sh.impCrestGeo, d);
    flameCrest.position.set(0, 1.88, 0.06);
    flameCrest.rotation.x = -0.35;
    let hornL = new T(sh.impHornGeo, x);
    hornL.position.set(-0.24, 1.76, 0.24);
    hornL.rotation.set(0.28, 0, 0.54);
    let hornR = new T(sh.impHornGeo, x);
    hornR.position.set(0.24, 1.76, 0.24);
    hornR.rotation.set(0.28, 0, -0.54);
    p.add(torso, chestEmber, head, flameCrest, hornL, hornR);
    // Compact ember wing-fins on shoulders
    S = new Ne();
    S.position.set(-0.28, 1.24, -0.14);
    let iWingL = new T(sh.impWingGeo, d);
    iWingL.position.set(-0.28, 0.12, -0.06);
    iWingL.rotation.set(0.24, 0.34, 0.42);
    S.add(iWingL);
    E = new Ne();
    E.position.set(0.28, 1.24, -0.14);
    let iWingR = new T(sh.impWingGeo, d);
    iWingR.position.set(0.28, 0.12, -0.06);
    iWingR.rotation.set(0.24, -0.34, -0.42);
    E.add(iWingR);
    // Spiked volcanic tail
    C = new Ne();
    C.position.set(0, 0.68, -0.22);
    let iTail = new T(sh.impTailGeo, x);
    iTail.rotation.x = Math.PI + 0.55;
    iTail.position.set(0, -0.12, -0.32);
    let tailTip = new T(sh.sporePodGeo, d);
    tailTip.position.set(0, -0.24, -0.66);
    C.add(iTail, tailTip);
    // Clawed cinder daggers
    A = new Ne();
    A.position.set(-0.42, 1.06, 0.24);
    let bladeL = new T(sh.stalkerBlade, d);
    bladeL.scale.set(0.88, 0.85, 0.88);
    A.add(bladeL);
    b = new Ne();
    b.position.set(0.42, 1.06, 0.24);
    let bladeR = new T(sh.stalkerBlade, d);
    bladeR.scale.set(0.88, 0.85, 0.88);
    b.add(bladeR);
    // Articulated springy leaping legs
    _ = new Ne();
    _.position.set(-0.22, 0.62, -0.02);
    let legL = new T(sh.impLegGeo, x);
    legL.position.set(0, -0.26, 0.06);
    legL.rotation.x = -0.24;
    _.add(legL);
    N = new Ne();
    N.position.set(0.22, 0.62, -0.02);
    let legR = new T(sh.impLegGeo, x);
    legR.position.set(0, -0.26, 0.06);
    legR.rotation.x = -0.24;
    N.add(legR);
    p.add(S, E, C, A, b, _, N);
    te = 1.48; q = 0.42; H = 2.38;
  } else if (s === "golem_kawah") {
    // Ch.2 Tank Volcanic Mob: Golem Kawah — broad-shouldered dark basalt giant with glowing orange magma cracks & boulder slam fists
    let torso = new T(sh.golemTorsoGeo, w);
    torso.position.set(0, 1.48, 0);
    torso.castShadow = !n;
    // Glowing orange magma cracks across basalt chest & back
    let chestCrackA = new T(sh.golemCrackGeo, d);
    chestCrackA.position.set(-0.18, 1.56, 0.62);
    chestCrackA.rotation.z = 0.42;
    let chestCrackB = new T(sh.golemCrackGeo, d);
    chestCrackB.position.set(0.18, 1.46, 0.62);
    chestCrackB.rotation.z = -0.38;
    let backCrack = new T(sh.golemCrackGeo, d);
    backCrack.position.set(0, 1.52, -0.62);
    backCrack.rotation.z = 0.18;
    let coreGlow = new T(sh.beetleCore, d);
    coreGlow.scale.set(1.25, 1.15, 0.72);
    coreGlow.position.set(0, 1.52, 0.58);
    // Broad volcanic basalt shoulders with orange fissure crests
    let shL = new T(sh.golemShoulderGeo, w);
    shL.scale.set(1.22, 0.96, 1.06);
    shL.position.set(-0.98, 2.02, 0.02);
    shL.castShadow = !n;
    let shR = new T(sh.golemShoulderGeo, w);
    shR.scale.set(1.22, 0.96, 1.06);
    shR.position.set(0.98, 2.02, 0.02);
    shR.castShadow = !n;
    let shVeinL = new T(sh.impCrestGeo, d);
    shVeinL.scale.set(0.75, 0.85, 0.75);
    shVeinL.position.set(-1.12, 2.34, 0.06);
    shVeinL.rotation.z = 0.45;
    let shVeinR = new T(sh.impCrestGeo, d);
    shVeinR.scale.set(0.75, 0.85, 0.75);
    shVeinR.position.set(1.12, 2.34, 0.06);
    shVeinR.rotation.z = -0.45;
    // Recessed volcanic boulder head
    let head = new T(sh.golemHeadGeo, x);
    head.position.set(0, 2.28, 0.12);
    let brow = new T(sh.golemCrackGeo, w);
    brow.scale.set(2.4, 0.24, 1.4);
    brow.position.set(0, 2.42, 0.34);
    p.add(torso, chestCrackA, chestCrackB, backCrack, coreGlow, shL, shR, shVeinL, shVeinR, head, brow);
    // Massive cracked-magma boulder slam arms
    A = new Ne();
    A.position.set(-1.08, 1.72, 0.08);
    let armL = new T(sh.golemLegGeo, w);
    armL.scale.set(1.18, 1.05, 1.18);
    armL.position.set(-0.08, -0.42, 0.06);
    let fistL = new T(sh.golemFistGeo, w);
    fistL.scale.set(1.16, 1.08, 1.16);
    fistL.position.set(-0.1, -0.96, 0.14);
    let fistGlowL = new T(sh.beetleCore, d);
    fistGlowL.position.set(-0.1, -0.98, 0.32);
    A.add(armL, fistL, fistGlowL);
    b = new Ne();
    b.position.set(1.08, 1.72, 0.08);
    let armR = new T(sh.golemLegGeo, w);
    armR.scale.set(1.18, 1.05, 1.18);
    armR.position.set(0.08, -0.42, 0.06);
    let fistR = new T(sh.golemFistGeo, w);
    fistR.scale.set(1.16, 1.08, 1.16);
    fistR.position.set(0.1, -0.96, 0.14);
    let fistGlowR = new T(sh.beetleCore, d);
    fistGlowR.position.set(0.1, -0.98, 0.32);
    b.add(armR, fistR, fistGlowR);
    // Heavy basalt pillar legs
    _ = new Ne();
    _.position.set(-0.42, 0.82, 0);
    let gLegL = new T(sh.golemLegGeo, x);
    gLegL.position.y = -0.38;
    _.add(gLegL);
    N = new Ne();
    N.position.set(0.42, 0.82, 0);
    let gLegR = new T(sh.golemLegGeo, x);
    gLegR.position.y = -0.38;
    N.add(gLegR);
    p.add(A, b, _, N);
    te = 2.28; q = 0.44; H = 3.05;
  } else if (s === "reef_lancer") {
    // Ch.3 Coral Reef: Tombak Karang — golden-coral armored aquatic warrior with fin crest & blazing hydro-trident
    let torso = new T(sh.seraphTorso, w);
    torso.scale.set(1.15, 1.08, 1.05);
    torso.position.set(0, 1.38, 0);
    torso.castShadow = !n;
    let crest = new T(sh.fishDorsal, x);
    crest.scale.set(1.1, 0.82, 0.72);
    crest.position.set(0, 2.24, -0.04);
    let finShL = new T(sh.fishFin, x);
    finShL.position.set(-0.56, 1.68, 0);
    finShL.rotation.z = 0.48;
    let finShR = new T(sh.fishFin, x);
    finShR.position.set(0.56, 1.68, 0);
    finShR.rotation.z = -0.48;
    p.add(torso, crest, finShL, finShR);
    C = new Ne();
    C.position.set(0, 0.72, -0.28);
    let lTail = new T(sh.fishTail, x);
    lTail.rotation.x = -Math.PI / 1.9;
    lTail.scale.set(0.32, 1.05, 1.05);
    lTail.position.set(0, -0.18, -0.35);
    C.add(lTail);
    b = new Ne();
    b.position.set(0.52, 1.44, 0.22);
    let lance = new T(sh.seraphSpear, d);
    lance.rotation.x = Math.PI / 2;
    lance.position.set(0, 0, 0.62);
    let prongA = new T(sh.wraithHorn, x);
    prongA.rotation.set(Math.PI / 2, 0, 0.32);
    prongA.position.set(-0.18, 0, 1.35);
    let prongB = new T(sh.wraithHorn, x);
    prongB.rotation.set(Math.PI / 2, 0, -0.32);
    prongB.position.set(0.18, 0, 1.35);
    b.add(lance, prongA, prongB);
    p.add(C, b);
    te = 1.72; q = 0.42; H = 2.75;
  } else if (s === "abyss_jelly") {
    // Ch.3 Storm Vortex: Ubur-Ubur Arus — luminous neon-magenta/gold electric jellyfish with articulated swaying tentacles
    let bell = new T(sh.jellyBellGeo, w);
    bell.scale.set(1.08, 1.05, 1.08);
    bell.position.set(0, 1.68, 0);
    bell.castShadow = !n;
    let bellRim = new T(sh.orbitTorus, x);
    bellRim.rotation.x = Math.PI / 2;
    bellRim.scale.setScalar(0.72);
    bellRim.position.set(0, 1.48, 0);
    let bellGlow = new T(sh.orbitGlowRing, ringGlowMat);
    bellGlow.rotation.x = Math.PI / 2;
    bellGlow.scale.setScalar(0.78);
    bellGlow.position.set(0, 1.46, 0);
    let nucleus = new T(sh.beetleCore, d);
    nucleus.scale.setScalar(1.12);
    nucleus.position.set(0, 1.64, 0);
    p.add(bell, bellRim, bellGlow, nucleus);
    C = new Ne();
    C.position.set(0, 1.38, 0);
    for (let tj = 0; tj < 6; tj++) {
      let ang = tj / 6 * Math.PI * 2 + 0.25;
      let rad = tj % 2 === 0 ? 0.36 : 0.22;
      let tent = new T(sh.jellyTentacleGeo, tj % 2 === 0 ? d : x);
      tent.position.set(Math.cos(ang) * rad, -0.46 - (tj % 2) * 0.14, Math.sin(ang) * rad);
      tent.rotation.z = Math.cos(ang) * 0.2;
      tent.rotation.x = Math.sin(ang) * 0.2;
      C.add(tent);
    }
    p.add(C);
    _addOrbitRingAndShards(0.98, 3, 1.06, Math.PI / 2.2);
    te = 1.66; q = 0.56; H = 2.7;
  } else if (s === "coral_golem") {
    // Ch.3 Coral Reef: Penjaga Karang — heavy shelled coral crustacean guardian with broad armored carapace & twin clamping pincers
    let coreHull = new T(sh.juggerTorso, w);
    coreHull.scale.set(1.16, 0.92, 1.14);
    coreHull.position.set(0, 1.16, 0);
    coreHull.castShadow = !n;
    let shellDome = new T(sh.coralPlateGeo, x);
    shellDome.scale.set(1.38, 0.88, 1.24);
    shellDome.position.set(0, 1.62, -0.14);
    shellDome.castShadow = !n;
    let chestCore = new T(sh.beetleCore, d);
    chestCore.scale.set(1.05, 0.9, 0.72);
    chestCore.position.set(0, 1.24, 0.58);
    let spkC = new T(sh.coralSpikeGeo, d);
    spkC.scale.set(1.05, 1.25, 1.05);
    spkC.position.set(0, 2.16, -0.18);
    let spkL = new T(sh.coralSpikeGeo, d);
    spkL.position.set(-0.56, 2.04, -0.1);
    spkL.rotation.z = 0.42;
    let spkR = new T(sh.coralSpikeGeo, d);
    spkR.position.set(0.56, 2.04, -0.1);
    spkR.rotation.z = -0.42;
    p.add(coreHull, shellDome, chestCore, spkC, spkL, spkR);
    A = new Ne();
    A.position.set(-0.84, 1.14, 0.24);
    let clawShL = new T(sh.juggerShoulder, x);
    clawShL.scale.set(1.18, 1.04, 1.32);
    let pincerTopL = new T(sh.coralSpikeGeo, d);
    pincerTopL.scale.set(0.76, 0.95, 0.76);
    pincerTopL.rotation.set(Math.PI / 2 - 0.18, 0, 0.22);
    pincerTopL.position.set(-0.08, 0.08, 0.62);
    let pincerBotL = new T(sh.coralSpikeGeo, x);
    pincerBotL.scale.set(0.68, 0.78, 0.68);
    pincerBotL.rotation.set(Math.PI / 2 + 0.26, 0, -0.12);
    pincerBotL.position.set(0.08, -0.12, 0.56);
    A.add(clawShL, pincerTopL, pincerBotL);
    b = new Ne();
    b.position.set(0.84, 1.14, 0.24);
    let clawShR = new T(sh.juggerShoulder, x);
    clawShR.scale.set(1.18, 1.04, 1.32);
    let pincerTopR = new T(sh.coralSpikeGeo, d);
    pincerTopR.scale.set(0.76, 0.95, 0.76);
    pincerTopR.rotation.set(Math.PI / 2 - 0.18, 0, -0.22);
    pincerTopR.position.set(0.08, 0.08, 0.62);
    let pincerBotR = new T(sh.coralSpikeGeo, x);
    pincerBotR.scale.set(0.68, 0.78, 0.68);
    pincerBotR.rotation.set(Math.PI / 2 + 0.26, 0, 0.12);
    pincerBotR.position.set(-0.08, -0.12, 0.56);
    b.add(clawShR, pincerTopR, pincerBotR);
    _ = new Ne();
    _.position.set(-0.46, 0.56, 0);
    let cLegL = new T(sh.golemLegGeo, w);
    cLegL.scale.set(0.95, 0.85, 0.95);
    cLegL.position.y = -0.22;
    _.add(cLegL);
    N = new Ne();
    N.position.set(0.46, 0.56, 0);
    let cLegR = new T(sh.golemLegGeo, w);
    cLegR.scale.set(0.95, 0.85, 0.95);
    cLegR.position.y = -0.22;
    N.add(cLegR);
    p.add(A, b, _, N);
    te = 1.44; q = 0.66; H = 2.7;
  } else if (s === "frost_hunter") {
    // Ch.4 Antartika: Pemburu Kutub — sleek sharp-bodied ice wolf/hound with jagged crystalline ice mane & crimson predator eyes
    let torso = new T(sh.hunterBodyGeo, w);
    torso.rotation.x = Math.PI / 2 - 0.14;
    torso.scale.set(0.95, 1.08, 0.88);
    torso.position.set(0, 0.84, 0.04);
    torso.castShadow = !n;
    let snout = new T(sh.hunterSnoutGeo, w);
    snout.rotation.x = Math.PI / 2 + 0.12;
    snout.position.set(0, 0.96, 0.82);
    // Jagged ice mane spikes along neck & spine (high-contrast crystalline silhouette)
    let mane1 = new T(sh.hunterManeGeo, x);
    mane1.position.set(0, 1.24, 0.42);
    mane1.rotation.x = -0.35;
    let mane2 = new T(sh.hunterManeGeo, x);
    mane2.scale.set(1.1, 1.15, 1.1);
    mane2.position.set(0, 1.26, 0.08);
    mane2.rotation.x = -0.46;
    let mane3 = new T(sh.hunterManeGeo, x);
    mane3.scale.set(0.88, 0.88, 0.88);
    mane3.position.set(0, 1.16, -0.26);
    mane3.rotation.x = -0.58;
    let earL = new T(sh.hunterManeGeo, x);
    earL.scale.set(0.55, 0.55, 0.55);
    earL.position.set(-0.2, 1.24, 0.62);
    earL.rotation.set(-0.18, 0, 0.25);
    let earR = new T(sh.hunterManeGeo, x);
    earR.scale.set(0.55, 0.55, 0.55);
    earR.position.set(0.2, 1.24, 0.62);
    earR.rotation.set(-0.18, 0, -0.25);
    let eyeL = new T(sh.fishEye, d);
    eyeL.position.set(-0.15, 1.04, 0.78);
    let eyeR = new T(sh.fishEye, d);
    eyeR.position.set(0.15, 1.04, 0.78);
    p.add(torso, snout, mane1, mane2, mane3, earL, earR, eyeL, eyeR);
    A = new Ne();
    A.position.set(-0.3, 0.72, 0.42);
    let fLegL = new T(sh.hunterLegGeo, w);
    fLegL.position.set(0, -0.32, 0.05);
    let clawL = new T(sh.hunterManeGeo, d);
    clawL.scale.set(0.45, 0.42, 0.45);
    clawL.rotation.x = Math.PI / 2;
    clawL.position.set(0, -0.62, 0.16);
    A.add(fLegL, clawL);
    b = new Ne();
    b.position.set(0.3, 0.72, 0.42);
    let fLegR = new T(sh.hunterLegGeo, w);
    fLegR.position.set(0, -0.32, 0.05);
    let clawR = new T(sh.hunterManeGeo, d);
    clawR.scale.set(0.45, 0.42, 0.45);
    clawR.rotation.x = Math.PI / 2;
    clawR.position.set(0, -0.62, 0.16);
    b.add(fLegR, clawR);
    _ = new Ne();
    _.position.set(-0.28, 0.68, -0.4);
    let hLegL = new T(sh.hunterLegGeo, w);
    hLegL.position.y = -0.3;
    _.add(hLegL);
    N = new Ne();
    N.position.set(0.28, 0.68, -0.4);
    let hLegR = new T(sh.hunterLegGeo, w);
    hLegR.position.y = -0.3;
    N.add(hLegR);
    C = new Ne();
    C.position.set(0, 0.86, -0.58);
    let hTail = new T(sh.hunterTailGeo, x);
    hTail.rotation.x = -Math.PI / 2.3;
    hTail.position.set(0, 0.12, -0.38);
    C.add(hTail);
    p.add(A, b, _, N, C);
    te = 1.02; q = 0.66; H = 2.25;
  } else if (s === "glacier_brute") {
    // Ch.4 Antartika: Yeti Gletser — hulking crystal yeti colossus with massive glacier-ice chunks on broad shoulders & cold-wave clubs
    let torso = new T(sh.bruteTorsoGeo, w);
    torso.scale.set(1.12, 1.06, 1.08);
    torso.position.set(0, 1.34, 0);
    torso.castShadow = !n;
    let chestCore = new T(sh.beetleCore, d);
    chestCore.scale.set(1.25, 1.4, 0.9);
    chestCore.position.set(0, 1.45, 0.62);
    let brow = new T(sh.coralPlateGeo, w);
    brow.scale.set(0.95, 0.78, 0.88);
    brow.position.set(0, 2.14, 0.18);
    let eyeL = new T(sh.fishEye, d);
    eyeL.scale.setScalar(1.3);
    eyeL.position.set(-0.18, 2.16, 0.64);
    let eyeR = new T(sh.fishEye, d);
    eyeR.scale.setScalar(1.3);
    eyeR.position.set(0.18, 2.16, 0.64);
    // Massive faceted glacier-ice boulder chunks perched on both shoulders
    let shChunkL = new T(sh.bruteIceChunkGeo, x);
    shChunkL.scale.set(1.22, 1.12, 1.1);
    shChunkL.position.set(-0.9, 1.88, 0.02);
    shChunkL.rotation.set(0.2, 0.35, 0.32);
    let shSpikeL = new T(sh.crawlerSpire, x);
    shSpikeL.scale.set(1.15, 1.05, 1.15);
    shSpikeL.position.set(-1.05, 2.42, -0.06);
    shSpikeL.rotation.z = 0.42;
    let shChunkR = new T(sh.bruteIceChunkGeo, x);
    shChunkR.scale.set(1.22, 1.12, 1.1);
    shChunkR.position.set(0.9, 1.88, 0.02);
    shChunkR.rotation.set(0.2, -0.35, -0.32);
    let shSpikeR = new T(sh.crawlerSpire, x);
    shSpikeR.scale.set(1.15, 1.05, 1.15);
    shSpikeR.position.set(1.05, 2.42, -0.06);
    shSpikeR.rotation.z = -0.42;
    p.add(torso, chestCore, brow, eyeL, eyeR, shChunkL, shSpikeL, shChunkR, shSpikeR);
    A = new Ne();
    A.position.set(-0.9, 1.42, 0.22);
    let clubL = new T(sh.bruteClubGeo, x);
    clubL.scale.set(1.15, 1.12, 1.15);
    clubL.position.set(-0.08, -0.46, 0.26);
    clubL.rotation.x = 0.45;
    let clubCoreL = new T(sh.beetleCore, d);
    clubCoreL.scale.setScalar(0.75);
    clubCoreL.position.set(-0.08, -0.82, 0.46);
    A.add(clubL, clubCoreL);
    b = new Ne();
    b.position.set(0.9, 1.42, 0.22);
    let clubR = new T(sh.bruteClubGeo, x);
    clubR.scale.set(1.15, 1.12, 1.15);
    clubR.position.set(0.08, -0.46, 0.26);
    clubR.rotation.x = 0.45;
    let clubCoreR = new T(sh.beetleCore, d);
    clubCoreR.scale.setScalar(0.75);
    clubCoreR.position.set(0.08, -0.82, 0.46);
    b.add(clubR, clubCoreR);
    _ = new Ne();
    _.position.set(-0.44, 0.64, 0);
    let gLegL = new T(sh.stalkerLeg, w);
    gLegL.scale.set(1.48, 1.12, 1.48);
    gLegL.position.y = -0.28;
    _.add(gLegL);
    N = new Ne();
    N.position.set(0.44, 0.64, 0);
    let gLegR = new T(sh.stalkerLeg, w);
    gLegR.scale.set(1.48, 1.12, 1.48);
    gLegR.position.y = -0.28;
    N.add(gLegR);
    p.add(A, b, _, N);
    te = 1.76; q = 0.56; H = 2.86;
  } else if (s === "blizzard_wisp") {
    // Ch.4 Blizzard Ridge: Roh Badai Salju — dark obsidian-violet diamond prism with blazing magenta-gold aurora blades (high contrast vs snow)
    let prism = new T(sh.prismBodyGeo, w);
    prism.scale.set(0.88, 1.56, 0.88);
    prism.position.set(0, 1.52, 0);
    prism.castShadow = !n;
    let bladeL = new T(sh.crawlerSpire, x);
    bladeL.position.set(-0.68, 1.58, 0);
    bladeL.rotation.z = 0.62;
    let bladeR = new T(sh.crawlerSpire, x);
    bladeR.position.set(0.68, 1.58, 0);
    bladeR.rotation.z = -0.62;
    p.add(prism, bladeL, bladeR);
    _addOrbitRingAndShards(0.98, 4, 1.06, Math.PI / 2.4);
    te = 1.54; q = 0.42; H = 2.68;
  } else if (s === "cloud_warden") {
    // Ch.5 Sky Gate: Penjaga Awan Berat — dark-indigo & gold winged sky-monolith tank with twin tower shields & solar core
    let body = new T(sh.bruteTorsoGeo, w);
    body.scale.set(0.92, 1.12, 0.92);
    body.position.set(0, 1.44, 0);
    body.castShadow = !n;
    let crown = new T(sh.seraphHalo, d);
    crown.position.set(0, 2.34, -0.06);
    crown.rotation.x = 0.25;
    p.add(body, crown);
    A = new Ne();
    A.position.set(-0.74, 1.42, 0.24);
    let tShL = new T(sh.wardenShieldGeo, x);
    tShL.rotation.y = 0.35;
    A.add(tShL);
    b = new Ne();
    b.position.set(0.74, 1.42, 0.24);
    let tShR = new T(sh.wardenShieldGeo, x);
    tShR.rotation.y = -0.35;
    b.add(tShR);
    S = new Ne();
    S.position.set(-0.42, 1.82, -0.22);
    let cwL = new T(sh.seraphWing, x);
    cwL.position.set(-0.56, 0.14, -0.06);
    cwL.rotation.z = 0.34;
    S.add(cwL);
    E = new Ne();
    E.position.set(0.42, 1.82, -0.22);
    let cwR = new T(sh.seraphWing, x);
    cwR.position.set(0.56, 0.14, -0.06);
    cwR.rotation.z = -0.34;
    E.add(cwR);
    p.add(A, b, S, E);
    _addOrbitRingAndShards(1.14, 4, 1.2, Math.PI / 2.2, true);
    te = 1.56; q = 0.56; H = 2.86;
  } else if (s === "tempest_hawk") {
    // Ch.5 Sky Islands: Elang Badai Aether — crimson-obsidian diving celestial raptor with wide swept golden wings & beak
    let hBody = new T(sh.hawkBodyGeo, w);
    hBody.rotation.x = Math.PI / 2 - 0.18;
    hBody.position.set(0, 1.46, 0);
    hBody.castShadow = !n;
    let beak = new T(sh.fishSnout, x);
    beak.rotation.x = Math.PI / 2 + 0.16;
    beak.scale.set(0.68, 0.85, 0.68);
    beak.position.set(0, 1.54, 0.78);
    p.add(hBody, beak);
    S = new Ne();
    S.position.set(-0.28, 1.54, 0.08);
    let hwL = new T(sh.hawkWingGeo, x);
    hwL.position.set(-0.58, 0.08, -0.08);
    hwL.rotation.set(0.14, 0.28, 0.24);
    let hwLGlow = new T(sh.stalkerBlade, d);
    hwLGlow.rotation.y = Math.PI / 2;
    hwLGlow.position.set(-0.72, 0.08, 0.12);
    S.add(hwL, hwLGlow);
    E = new Ne();
    E.position.set(0.28, 1.54, 0.08);
    let hwR = new T(sh.hawkWingGeo, x);
    hwR.position.set(0.58, 0.08, -0.08);
    hwR.rotation.set(0.14, -0.28, -0.24);
    let hwRGlow = new T(sh.stalkerBlade, d);
    hwRGlow.rotation.y = -Math.PI / 2;
    hwRGlow.position.set(0.72, 0.08, 0.12);
    E.add(hwR, hwRGlow);
    C = new Ne();
    C.position.set(0, 1.32, -0.62);
    let hTail = new T(sh.fishTail, x);
    hTail.rotation.x = -Math.PI / 2.2;
    hTail.scale.set(0.95, 0.9, 0.32);
    hTail.position.set(0, 0.04, -0.34);
    C.add(hTail);
    p.add(S, E, C);
    te = 1.56; q = 0.66; H = 2.48;
  } else if (s === "aether_weaver") {
    // Ch.5 Sky Bridges: Penari Arus Awan — deep-violet & solar-gold hovering celestial tempest caster with crescent wind-fins & vortex staff
    let robe = new T(sh.weaverRobeGeo, w);
    robe.rotation.x = Math.PI;
    robe.position.set(0, 1.18, 0);
    robe.castShadow = !n;
    let mantle = new T(sh.prismBodyGeo, x);
    mantle.scale.set(0.86, 0.56, 0.86);
    mantle.position.set(0, 1.88, 0);
    let halo = new T(sh.seraphHalo, d);
    halo.position.set(0, 2.38, -0.14);
    halo.rotation.x = 0.32;
    p.add(robe, mantle, halo);
    S = new Ne();
    S.position.set(-0.46, 1.72, -0.14);
    let wfL = new T(sh.weaverFinGeo, x);
    wfL.position.set(-0.42, 0.22, -0.06);
    wfL.rotation.set(0.18, 0.24, 0.52);
    let wfLGlow = new T(sh.stalkerBlade, d);
    wfLGlow.position.set(-0.56, 0.38, -0.02);
    wfLGlow.rotation.z = 0.68;
    S.add(wfL, wfLGlow);
    E = new Ne();
    E.position.set(0.46, 1.72, -0.14);
    let wfR = new T(sh.weaverFinGeo, x);
    wfR.position.set(0.42, 0.22, -0.06);
    wfR.rotation.set(0.18, -0.24, -0.52);
    let wfRGlow = new T(sh.stalkerBlade, d);
    wfRGlow.position.set(0.56, 0.38, -0.02);
    wfRGlow.rotation.z = -0.68;
    E.add(wfR, wfRGlow);
    b = new Ne();
    b.position.set(0.58, 1.48, 0.26);
    let wStaff = new T(sh.weaverStaffGeo, x);
    wStaff.rotation.x = 0.24;
    let wOrb = new T(sh.coreCrystal, d);
    wOrb.position.set(0, 0.86, 0.18);
    b.add(wStaff, wOrb);
    p.add(S, E, b);
    _addOrbitRingAndShards(1.02, 4, 1.1, Math.PI / 2.3);
    te = 1.92; q = 0.44; H = 2.74;
  } else if (s === "cinder_hound") {
    // Ch.2 Agile Volcanic Quadruped: Anjing Bara Kawah — hunched basalt lava-hound with glowing ember dorsal spikes & blazing snout
    let hBody = new T(sh.houndTorsoGeo, w);
    hBody.position.set(0, 0.86, 0.02);
    hBody.rotation.x = 0.08;
    hBody.castShadow = !n;
    let hChest = new T(sh.beetleCore, d);
    hChest.scale.set(0.82, 0.88, 1.12);
    hChest.position.set(0, 0.9, 0.38);
    let hHead = new T(sh.hunterSnoutGeo, x);
    hHead.rotation.x = Math.PI / 2 + 0.12;
    hHead.scale.set(1.18, 1.12, 1.05);
    hHead.position.set(0, 1.14, 0.86);
    let earL = new T(sh.impHornGeo, x);
    earL.position.set(-0.2, 1.44, 0.66);
    earL.rotation.set(-0.25, 0, 0.36);
    let earR = new T(sh.impHornGeo, x);
    earR.position.set(0.2, 1.44, 0.66);
    earR.rotation.set(-0.25, 0, -0.36);
    p.add(hBody, hChest, hHead, earL, earR);
    for (let sp = 0; sp < 3; sp++) {
      let spine = new T(sh.impCrestGeo, d);
      spine.scale.set(0.58, 0.72 - sp * 0.08, 0.62);
      spine.position.set(0, 1.24 - sp * 0.04, 0.32 - sp * 0.34);
      spine.rotation.x = -0.45;
      p.add(spine);
    }
    A = new Ne(); A.position.set(-0.28, 0.68, 0.42);
    let fLegL = new T(sh.houndLegGeo, x); fLegL.position.y = -0.32; A.add(fLegL);
    b = new Ne(); b.position.set(0.28, 0.68, 0.42);
    let fLegR = new T(sh.houndLegGeo, x); fLegR.position.y = -0.32; b.add(fLegR);
    _ = new Ne(); _.position.set(-0.28, 0.66, -0.46);
    let bLegL = new T(sh.houndLegGeo, x); bLegL.position.y = -0.32; _.add(bLegL);
    N = new Ne(); N.position.set(0.28, 0.66, -0.46);
    let bLegR = new T(sh.houndLegGeo, x); bLegR.position.y = -0.32; N.add(bLegR);
    C = new Ne(); C.position.set(0, 0.94, -0.6);
    let hTail = new T(sh.impTailGeo, d);
    hTail.rotation.x = -Math.PI * 0.62;
    hTail.position.set(0, 0.14, -0.34);
    C.add(hTail);
    p.add(A, b, _, N, C);
    te = 1.16; q = 0.88; H = 2.16;
  } else if (s === "ash_wraith") {
    // Ch.2 Floating Volcanic Ranged Mob: Roh Abu Kawah — floating ember shroud wraith with horned cinder mask & twin floating ember braziers
    let shroud = new T(sh.wraithShroud, w);
    shroud.position.set(0, 1.36, 0);
    shroud.castShadow = !n;
    let skirt = new T(sh.wraithSkirt, w);
    skirt.position.set(0, 0.62, 0);
    let mask = new T(sh.wraithSkull, x);
    mask.position.set(0, 1.98, 0.12);
    let hornL = new T(sh.impHornGeo, d);
    hornL.position.set(-0.28, 2.34, 0.06); hornL.rotation.z = 0.46;
    let hornR = new T(sh.impHornGeo, d);
    hornR.position.set(0.28, 2.34, 0.06); hornR.rotation.z = -0.46;
    p.add(shroud, skirt, mask, hornL, hornR);
    A = new Ne(); A.position.set(-0.68, 1.56, 0.22);
    let brL = new T(sh.sporePodGeo, d); brL.scale.setScalar(1.32); A.add(brL);
    b = new Ne(); b.position.set(0.68, 1.56, 0.22);
    let brR = new T(sh.sporePodGeo, d); brR.scale.setScalar(1.32); b.add(brR);
    p.add(A, b);
    _addOrbitRingAndShards(0.98, 3, 1.06, Math.PI / 2.4);
    te = 1.96; q = 0.42; H = 2.74;
  } else if (s === "trench_crab") {
    // Ch.3 Armored Sea-Tank: Kepiting Palung — wide crimson carapace with golden coral spikes & twin giant snapping claws
    let shell = new T(sh.crabShellGeo, w);
    shell.position.set(0, 0.84, -0.06);
    shell.castShadow = !n;
    let crest = new T(sh.coralPlateGeo, x);
    crest.scale.set(1.15, 0.55, 0.92);
    crest.position.set(0, 1.18, -0.1);
    let spL = new T(sh.coralSpikeGeo, d); spL.position.set(-0.48, 1.32, -0.2); spL.rotation.z = 0.42;
    let spR = new T(sh.coralSpikeGeo, d); spR.position.set(0.48, 1.32, -0.2); spR.rotation.z = -0.42;
    p.add(shell, crest, spL, spR);
    A = new Ne(); A.position.set(-0.78, 0.86, 0.34);
    let cL = new T(sh.crabClawGeo, x); cL.scale.set(1.18, 0.85, 1.36); cL.position.set(-0.18, 0.04, 0.38);
    let pL = new T(sh.crabPincerGeo, d); pL.rotation.x = Math.PI / 2; pL.position.set(-0.08, 0.04, 0.86);
    A.add(cL, pL);
    b = new Ne(); b.position.set(0.78, 0.86, 0.34);
    let cR = new T(sh.crabClawGeo, x); cR.scale.set(1.18, 0.85, 1.36); cR.position.set(0.18, 0.04, 0.38);
    let pR = new T(sh.crabPincerGeo, d); pR.rotation.x = Math.PI / 2; pR.position.set(0.08, 0.04, 0.86);
    b.add(cR, pR);
    _ = new Ne(); _.position.set(-0.62, 0.58, -0.1);
    let legL1 = new T(sh.houndLegGeo, x); legL1.position.set(-0.18, -0.24, 0.16); legL1.rotation.z = 0.42;
    let legL2 = new T(sh.houndLegGeo, x); legL2.position.set(-0.18, -0.24, -0.22); legL2.rotation.z = 0.42;
    _.add(legL1, legL2);
    N = new Ne(); N.position.set(0.62, 0.58, -0.1);
    let legR1 = new T(sh.houndLegGeo, x); legR1.position.set(0.18, -0.24, 0.16); legR1.rotation.z = -0.42;
    let legR2 = new T(sh.houndLegGeo, x); legR2.position.set(0.18, -0.24, -0.22); legR2.rotation.z = -0.42;
    N.add(legR1, legR2);
    p.add(A, b, _, N);
    te = 1.06; q = 0.72; H = 2.18;
  } else if (s === "glacial_archer") {
    // Ch.4 Ranged Aurora Marksman: Pemanah Kristal Kutub — dark-indigo hooded crystal archer with glowing aurora longbow & icicle quiver
    let torso = new T(sh.weaverRobeGeo, w);
    torso.position.set(0, 1.12, 0);
    torso.castShadow = !n;
    let mantle = new T(sh.prismBodyGeo, x);
    mantle.scale.set(0.84, 0.52, 0.78);
    mantle.position.set(0, 1.72, 0);
    let hood = new T(sh.stalkerHead, w);
    hood.position.set(0, 2.08, 0.02);
    let quiver = new T(sh.coralSpikeGeo, d);
    quiver.position.set(-0.24, 1.66, -0.34); quiver.rotation.set(-0.34, 0, 0.25);
    p.add(torso, mantle, hood, quiver);
    b = new Ne(); b.position.set(0.46, 1.54, 0.34);
    let bow = new T(sh.bowArcGeo, x);
    bow.rotation.y = Math.PI / 2;
    let arrow = new T(sh.seraphSpear, d);
    arrow.scale.set(0.9, 0.55, 0.9);
    arrow.rotation.x = Math.PI / 2;
    arrow.position.set(0, 0, 0.28);
    b.add(bow, arrow);
    p.add(b);
    _addOrbitRingAndShards(0.92, 3, 1.0, Math.PI / 2.4);
    te = 1.98; q = 0.36; H = 2.66;
  } else if (s === "solar_lancer") {
    // Ch.5 Agile Sky Lancer: Tombak Surya Angkasa — crimson-gold winged lancer with sweeping solar lance & sun-buckler
    let torso = new T(sh.seraphTorso, w);
    torso.position.set(0, 1.46, 0);
    torso.castShadow = !n;
    let helm = new T(sh.stalkerHead, x);
    helm.position.set(0, 2.18, 0.06);
    let crest = new T(sh.impCrestGeo, d);
    crest.position.set(0, 2.48, -0.04); crest.rotation.x = -0.35;
    p.add(torso, helm, crest);
    S = new Ne(); S.position.set(-0.32, 1.76, -0.14);
    let swL = new T(sh.hawkWingGeo, x); swL.scale.set(0.84, 1, 0.82); swL.position.set(-0.52, 0.14, -0.06); swL.rotation.z = 0.38;
    S.add(swL);
    E = new Ne(); E.position.set(0.32, 1.76, -0.14);
    let swR = new T(sh.hawkWingGeo, x); swR.scale.set(0.84, 1, 0.82); swR.position.set(0.52, 0.14, -0.06); swR.rotation.z = -0.38;
    E.add(swR);
    A = new Ne(); A.position.set(-0.46, 1.44, 0.26);
    let buckler = new T(sh.wardenShieldGeo, x); buckler.scale.set(0.85, 0.56, 1.1);
    A.add(buckler);
    b = new Ne(); b.position.set(0.46, 1.48, 0.24);
    let shaft = new T(sh.seraphSpear, x); shaft.rotation.x = Math.PI / 2; shaft.position.set(0, 0, 0.42);
    let tip = new T(sh.lanceBladeGeo, d); tip.rotation.x = Math.PI / 2; tip.position.set(0, 0, 1.38);
    b.add(shaft, tip);
    p.add(S, E, A, b);
    te = 2.12; q = 0.36; H = 2.86;
  } else if (s === "pyromancer") {
    let lowerPlinth = new T(sh.lowerPlinth, stoneShardMat);
    lowerPlinth.rotation.x = Math.PI;
    lowerPlinth.scale.set(0.82, 0.85, 0.82);
    lowerPlinth.position.y = 0.56;
    p.add(lowerPlinth);
    let de = new T(sh.pyroBody, w);
    de.position.y = 1.24, de.castShadow = !n, p.add(de);
    // Layered bronze rune collar & horned arcane hood
    let collar = new T(sh.pyroCrown, x);
    collar.position.y = 1.88;
    collar.rotation.x = -0.14;
    p.add(collar);
    let crestL = new T(sh.crestSpike, x);
    crestL.position.set(-0.34, 2.08, -0.05);
    crestL.rotation.z = 0.45;
    let crestR = new T(sh.crestSpike, x);
    crestR.position.set(0.34, 2.08, -0.05);
    crestR.rotation.z = -0.45;
    p.add(crestL, crestR);
    _addOrbitRingAndShards(0.96, 4, 1.02, Math.PI / 2.25);
    te = 1.52, q = 0.36;
  } else if (s === "juggernaut") {
    let lowerPlinth = new T(sh.lowerPlinth, stoneShardMat);
    lowerPlinth.rotation.x = Math.PI;
    lowerPlinth.scale.set(1.15, 0.72, 1.05);
    lowerPlinth.position.y = 0.58;
    p.add(lowerPlinth);
    let de = new T(sh.juggerTorso, w);
    de.position.y = 1.32, de.castShadow = !n, p.add(de);
    let Se = new T(sh.crestSpike, x);
    Se.scale.set(1.25, 1.15, 1.25);
    Se.position.set(0, 2.04, 0.04), p.add(Se);
    let pe = new T(sh.juggerShoulder, x);
    pe.position.set(-0.76, 1.44, 0.12), pe.rotation.z = 0.22, pe.castShadow = !n;
    let fe = new T(sh.juggerShoulder, x);
    fe.position.set(0.76, 1.44, 0.12), fe.rotation.z = -0.22, fe.castShadow = !n, p.add(pe, fe);
    _addOrbitRingAndShards(1.12, 4, 1.16, Math.PI / 2.15, true);
    te = 1.38, q = 0.56;
  } else if (s === "storm_wisp") {
    let de = new T(sh.wispCore, w);
    de.scale.set(0.95, 1.42, 0.95);
    de.position.y = 1.38, de.castShadow = !n, p.add(de);
    let W = new T(sh.wispPylon, x);
    W.position.set(-0.62, 1.48, -0.06), W.rotation.z = 0.85;
    let pe = new T(sh.wispPylon, x);
    pe.position.set(0.62, 1.48, -0.06), pe.rotation.z = -0.85, p.add(W, pe);
    _addOrbitRingAndShards(0.92, 4, 0.98, Math.PI / 2.6);
    let extraRing = new T(sh.orbitGlowRing, ringGlowMat);
    extraRing.rotation.set(Math.PI / 3.2, Math.PI / 3, 0);
    extraRing.scale.setScalar(0.84);
    g.add(extraRing);
    te = 1.42, q = 0.34;
  } else if (s === "boss" && l === "demon_guardian") {
    H = 3.28;
    let de = new qe({ color: 8330525, roughness: 0.52, metalness: 0.22 }), Se = new qe({ color: 10033947, emissive: 4524554, emissiveIntensity: 0.45, roughness: 0.65, side: la }), W = new qe({ color: 988970, roughness: 0.3, metalness: 0.72 }), pe = new kt(0.17, 0.14, 0.62, 7);
    pe.translate(0, -0.31, 0);
    let fe = new We(0.24, 0.22, 0.34);
    fe.translate(0, -0.7, 0.05), _ = new Ne(), _.position.set(-0.26, 0.82, 0);
    let Re = new T(pe, de);
    Re.castShadow = !n, _.add(Re, new T(fe, W)), p.add(_), N = new Ne(), N.position.set(0.26, 0.82, 0);
    let K = new T(pe, de);
    K.castShadow = !n, N.add(K, new T(fe, W)), p.add(N);
    let Pe = new T(new kt(0.36, 0.28, 0.48, 8), de);
    Pe.position.set(0, 1.02, 0), p.add(Pe);
    let Ue = new T(new We(0.92, 0.66, 0.6), w);
    Ue.position.set(0, 1.5, 0.02), Ue.castShadow = !n, p.add(Ue);
    let ee = new T(new Ma(0.22, 0), d);
    ee.position.set(0, 1.5, 0.34), p.add(ee);
    let Ge = new Ne();
    Ge.position.set(0, 2.08, 0.08), p.add(Ge);
    let nt = new T(new We(0.46, 0.42, 0.48), de);
    nt.castShadow = !n, Ge.add(nt);
    let rt = new T(new We(0.5, 0.1, 0.24), W);
    rt.position.set(0, 0.12, 0.18), Ge.add(rt);
    let Wt = new Ma(0.065, 0), Qt = new T(Wt, d);
    Qt.position.set(-0.13, 0.04, 0.25);
    let qt = new T(Wt, d);
    qt.position.set(0.13, 0.04, 0.25), Ge.add(Qt, qt), k = new Ne(), k.position.set(0, -0.14, 0.08);
    let jt = new T(new We(0.32, 0.12, 0.34), W);
    jt.position.set(0, -0.04, 0.1);
    let fa = new Ut(0.035, 0.12, 4), at = new T(fa, d);
    at.position.set(-0.09, 0.04, 0.23);
    let ze = new T(fa, d);
    ze.position.set(0.09, 0.04, 0.23), k.add(jt, at, ze), Ge.add(k);
    let Be = new Ut(0.11, 0.56, 6), ha = new Ut(0.07, 0.42, 6), ae = new T(Be, W);
    ae.position.set(-0.26, 0.32, -0.02), ae.rotation.z = 0.55;
    let Ca = new T(ha, d);
    Ca.position.set(-0.46, 0.58, 0.08), Ca.rotation.z = 0.15, Ca.rotation.x = 0.45;
    let ga = new T(Be, W);
    ga.position.set(0.26, 0.32, -0.02), ga.rotation.z = -0.55;
    let ra = new T(ha, d);
    ra.position.set(0.46, 0.58, 0.08), ra.rotation.z = -0.15, ra.rotation.x = 0.45, Ge.add(ae, Ca, ga, ra);
    let Ze = new We(0.26, 0.68, 0.26);
    Ze.translate(0, -0.3, 0);
    let Nt = new En(0.28, 0);
    A = new Ne(), A.position.set(-0.62, 1.72, 0.04);
    let It = new T(Nt, x), zt = new T(new Ut(0.09, 0.36, 5), W);
    zt.position.set(-0.14, 0.24, 0), zt.rotation.z = 0.45;
    let I = new T(Ze, de), R = new T(new Ut(0.11, 0.32, 4), W);
    R.position.set(0, -0.74, 0.12), R.rotation.x = Math.PI / 2, A.add(It, zt, I, R), p.add(A), b = new Ne(), b.position.set(0.62, 1.72, 0.04);
    let me = new T(Nt, x), ot = new T(new Ut(0.09, 0.36, 5), W);
    ot.position.set(0.14, 0.24, 0), ot.rotation.z = -0.45;
    let He = new T(Ze, de), ht = new T(new We(0.46, 0.08, 0.1), W);
    ht.position.set(0, -0.66, 0.24);
    let xt = new T(new We(0.14, 0.08, 1.38), d);
    xt.position.set(0, -0.66, 0.96), b.add(me, ot, He, ht, xt), p.add(b);
    let ke = (X) => {
      let ne = new Ne();
      ne.position.set(X * 0.34, 1.66, -0.26);
      let ue = new T(new We(1.18, 0.09, 0.09), W);
      ue.position.set(X * 0.58, 0.24, -0.06), ue.rotation.z = X * 0.34;
      let $e = new T(new We(1.12, 0.78, 0.05), Se);
      $e.position.set(X * 0.56, -0.08, -0.08), $e.rotation.z = X * 0.26;
      let Ve = new T(new Ut(0.08, 0.42, 4), W);
      return Ve.position.set(X * 1.12, 0.44, -0.06), Ve.rotation.z = -X * 0.55, ne.add(ue, $e, Ve), ne;
    };
    S = ke(-1), E = ke(1), p.add(S, E), C = new Ne(), C.position.set(0, 0.9, -0.26);
    let Ae = new T(new kt(0.05, 0.09, 1.1, 6), de);
    Ae.rotation.x = Math.PI / 2.6, Ae.position.set(0, -0.1, -0.5);
    let yt = new T(new Ut(0.14, 0.32, 4), d);
    yt.rotation.x = -Math.PI / 2, yt.position.set(0, -0.2, -1.06), C.add(Ae, yt), p.add(C);
  } else if (s === "boss" && l === "twin_golem") {
    H = 3.1;
    let de = new qe({ color: c === "right" ? 3359061 : 4472892, roughness: 0.92, metalness: 0.1 }), Se = new We(0.42, 0.72, 0.44);
    Se.translate(0, -0.36, 0);
    let W = new We(0.5, 0.2, 0.58);
    W.translate(0, -0.72, 0.08), _ = new Ne(), _.position.set(-0.38, 0.82, 0);
    let pe = new T(Se, w);
    pe.castShadow = !n, _.add(pe, new T(W, de)), p.add(_), N = new Ne(), N.position.set(0.38, 0.82, 0);
    let fe = new T(Se, w);
    fe.castShadow = !n, N.add(fe, new T(W, de)), p.add(N);
    let Re = new T(new En(0.84, 0), de);
    Re.position.set(0, 1.52, 0), Re.scale.set(1.16, 0.96, 0.86), Re.castShadow = !n, p.add(Re);
    let K = new T(new We(1.06, 0.7, 0.78), w);
    K.position.set(0, 1.56, 0.1), p.add(K);
    let Pe = new T(new Ma(0.28, 0), d);
    Pe.position.set(0, 1.54, 0.54), p.add(Pe);
    let Ue = new T(new We(0.95, 0.18, 0.62), x);
    Ue.position.set(0, 2.04, -0.06), p.add(Ue);
    let ee = new T(new We(0.56, 0.46, 0.52), de);
    ee.position.set(0, 2.28, 0.14), ee.castShadow = !n, p.add(ee);
    let Ge = new T(new We(0.62, 0.12, 0.24), x);
    Ge.position.set(0, 2.44, 0.32), p.add(Ge);
    let nt = new T(new We(0.38, 0.1, 0.1), d);
    nt.position.set(0, 2.28, 0.42), p.add(nt);
    let rt = new We(0.36, 0.72, 0.36);
    rt.translate(0, -0.34, 0);
    let Wt = new En(0.4, 0);
    Wt.translate(0, -0.9, 0.08), A = new Ne(), A.position.set(-1.02, 1.84, 0.04);
    let Qt = new T(new En(0.38, 0), x), qt = new T(rt, w), jt = new T(Wt, de);
    jt.castShadow = !n, A.add(Qt, qt, jt), p.add(A), b = new Ne(), b.position.set(1.02, 1.84, 0.04);
    let fa = new T(new En(0.38, 0), x), at = new T(rt, w), ze = new T(Wt, de);
    ze.castShadow = !n, b.add(fa, at, ze), p.add(b);
  } else if (s === "boss" && l === "serpent_demon") {
    H = 3.15;
    let de = new qe({ color: 993570, roughness: 0.42, metalness: 0.28 }), Se = new qe({ color: 7020968, roughness: 0.55, metalness: 0.22 }), W = new sa({ color: 16007006 }), pe = new T(new ln(0.76, 0.25, 10, 24), de);
    pe.rotation.x = Math.PI / 2, pe.position.set(0, 0.24, -0.05), pe.castShadow = !n, p.add(pe);
    let fe = new T(new ln(0.52, 0.2, 10, 20), Se);
    fe.rotation.x = Math.PI / 2, fe.position.set(0, 0.58, -0.02), fe.castShadow = !n, p.add(fe);
    let Re = new T(new kt(0.28, 0.36, 0.82, 10), de);
    Re.position.set(0, 0.96, 0.08), Re.rotation.x = 0.24, Re.castShadow = !n, p.add(Re);
    let K = new T(new kt(0.22, 0.28, 0.72, 10), de);
    K.position.set(0, 1.56, 0.22), K.rotation.x = -0.18, K.castShadow = !n, p.add(K);
    for (let ra = 0; ra < 4; ra++) {
      let Ze = new T(new We(0.32, 0.14, 0.14), Se);
      Ze.position.set(0, 0.85 + ra * 0.24, 0.34 + (ra > 1 ? 0.04 : 0)), p.add(Ze);
    }
    let Pe = new Ne();
    Pe.position.set(0, 1.72, 0.14), p.add(Pe);
    let Ue = (ra) => {
      let Ze = new T(new We(0.56, 0.92, 0.12), de);
      Ze.position.set(ra * 0.42, 0, -0.08), Ze.rotation.z = ra * 0.28, Ze.rotation.y = ra * 0.36, Ze.castShadow = !n;
      let Nt = new T(new We(0.18, 0.56, 0.14), d);
      Nt.position.set(ra * 0.44, 0.02, -0.05), Nt.rotation.z = ra * 0.28, Nt.rotation.y = ra * 0.36;
      let It = new T(new Ut(0.08, 0.34, 4), x);
      It.position.set(ra * 0.68, 0.38, -0.12), It.rotation.z = -ra * 0.75, Pe.add(Ze, Nt, It);
    };
    Ue(-1), Ue(1);
    let ee = new Ne();
    ee.position.set(0, 2.04, 0.36), p.add(ee);
    let Ge = new T(new Ut(0.34, 0.72, 6), de);
    Ge.rotation.x = Math.PI / 2, Ge.scale.set(1.25, 1, 0.68), Ge.position.set(0, 0.06, 0.2), Ge.castShadow = !n, ee.add(Ge);
    let nt = new T(new Ut(0.1, 0.36, 4), d);
    nt.position.set(0, 0.24, -0.05), nt.rotation.x = -0.55, ee.add(nt);
    let rt = new We(0.07, 0.11, 0.08), Wt = new T(rt, d);
    Wt.position.set(-0.2, 0.1, 0.22), Wt.rotation.z = -0.3;
    let Qt = new T(rt, d);
    Qt.position.set(0.2, 0.1, 0.22), Qt.rotation.z = 0.3, ee.add(Wt, Qt), k = new Ne(), k.position.set(0, -0.06, 0.06);
    let qt = new T(new We(0.28, 0.09, 0.48), Se);
    qt.position.set(0, -0.04, 0.22);
    let jt = new Ut(0.045, 0.26, 4), fa = new T(jt, d);
    fa.position.set(-0.12, 0.02, 0.42), fa.rotation.x = Math.PI;
    let at = new T(jt, d);
    at.position.set(0.12, 0.02, 0.42), at.rotation.x = Math.PI;
    let ze = new T(new We(0.035, 0.02, 0.36), W);
    ze.position.set(0, -0.01, 0.52);
    let Be = new T(new We(0.025, 0.02, 0.16), W);
    Be.position.set(-0.045, -0.01, 0.72), Be.rotation.y = -0.42;
    let ha = new T(new We(0.025, 0.02, 0.16), W);
    ha.position.set(0.045, -0.01, 0.72), ha.rotation.y = 0.42, k.add(qt, ze, Be, ha), ee.add(fa, at, k), C = new Ne(), C.position.set(0, 0.28, -0.58);
    let ae = new T(new kt(0.17, 0.24, 0.88, 8), de);
    ae.rotation.x = Math.PI / 2, ae.position.set(0, -0.04, -0.44);
    let Ca = new T(new kt(0.1, 0.17, 0.85, 8), Se);
    Ca.rotation.x = Math.PI / 2, Ca.position.set(0, -0.08, -1.24);
    let ga = new T(new Ut(0.1, 0.58, 6), d);
    ga.rotation.x = -Math.PI / 2, ga.position.set(0, -0.08, -1.9), C.add(ae, Ca, ga), p.add(C);
  } else if (s === "boss" && l === "forest_giant") {
    H = 3.55;
    let de = new qe({ color: 3875604, roughness: 0.94, metalness: 0.06 }), Se = new qe({ color: 2299148, roughness: 0.96, metalness: 0.04 }), W = new qe({ color: 1409085, roughness: 0.84, metalness: 0.04 }), pe = new qe({ color: 2278750, roughness: 0.8, metalness: 0.05 }), fe = new kt(0.24, 0.32, 0.88, 7);
    fe.translate(0, -0.44, 0);
    let Re = new We(0.46, 0.2, 0.64);
    Re.translate(0, -0.86, 0.1), _ = new Ne(), _.position.set(-0.42, 0.96, 0);
    let K = new T(fe, de);
    K.castShadow = !n, _.add(K, new T(Re, Se)), p.add(_), N = new Ne(), N.position.set(0.42, 0.96, 0);
    let Pe = new T(fe, de);
    Pe.castShadow = !n, N.add(Pe, new T(Re, Se)), p.add(N);
    let Ue = new T(new kt(0.62, 0.72, 1.28, 8), de);
    Ue.position.set(0, 1.54, 0), Ue.castShadow = !n, p.add(Ue);
    let ee = new T(new ln(0.26, 0.08, 6, 12), Se);
    ee.position.set(0, 1.54, 0.58), p.add(ee);
    let Ge = new T(new Ma(0.22, 0), d);
    Ge.position.set(0, 1.54, 0.56), p.add(Ge);
    let nt = new T(new kt(0.38, 0.44, 0.56, 7), de);
    nt.position.set(0, 2.38, 0.06), nt.castShadow = !n, p.add(nt);
    let rt = new T(new Ut(0.32, 0.45, 6), W);
    rt.rotation.x = Math.PI, rt.position.set(0, 2.02, 0.32), p.add(rt);
    let Wt = new Ma(0.075, 0), Qt = new T(Wt, d);
    Qt.position.set(-0.15, 2.4, 0.42);
    let qt = new T(Wt, d);
    qt.position.set(0.15, 2.4, 0.42), p.add(Qt, qt);
    let jt = new kt(0.07, 0.13, 0.88, 5), fa = new T(jt, Se);
    fa.position.set(-0.48, 2.84, -0.04), fa.rotation.z = 0.54;
    let at = new T(jt, Se);
    at.position.set(0.48, 2.84, -0.04), at.rotation.z = -0.54, p.add(fa, at);
    let ze = new T(new En(0.58, 0), W);
    ze.position.set(0, 2.82, -0.04), ze.castShadow = !n;
    let Be = new T(new En(0.42, 0), pe);
    Be.position.set(-0.62, 2.95, -0.06);
    let ha = new T(new En(0.42, 0), pe);
    ha.position.set(0.62, 2.95, -0.06), p.add(ze, Be, ha);
    let ae = new kt(0.18, 0.22, 0.72, 6);
    ae.translate(0, -0.34, 0);
    let Ca = new kt(0.24, 0.36, 0.68, 6);
    Ca.translate(0, -0.84, 0.1), A = new Ne(), A.position.set(-0.84, 1.98, 0.04);
    let ga = new T(new En(0.36, 0), W), ra = new T(ae, de), Ze = new T(Ca, Se);
    Ze.castShadow = !n, A.add(ga, ra, Ze), p.add(A), b = new Ne(), b.position.set(0.84, 1.98, 0.04);
    let Nt = new T(new En(0.36, 0), W), It = new T(ae, de), zt = new T(Ca, Se);
    zt.castShadow = !n, b.add(Nt, It, zt), p.add(b);
  } else if (s === "boss" && l === "demon_dragon") {
    H = 3.7;
    let de = new qe({ color: 0x5c1922, map: _sentScaleTex, roughness: 0.4, metalness: 0.36, flatShading: true }), Se = new qe({ color: 0x991b1b, map: _sentScaleTex, roughness: 0.44, metalness: 0.32, flatShading: true }), W = new qe({ color: 0x1e293b, map: _sentArmorTex, roughness: 0.28, metalness: 0.8, flatShading: true }), pe = new qe({ color: 0xb91c1c, emissive: 0x7f1d1d, emissiveIntensity: 0.48, roughness: 0.62, side: la }), fe = new kt(0.18, 0.14, 0.76, 7);
    fe.translate(0, -0.38, 0);
    let Re = new We(0.28, 0.16, 0.4);
    Re.translate(0, -0.78, 0.08);
    let K = (It, zt) => {
      let I = new Ne();
      I.position.set(It, 0.86, zt);
      let R = new T(fe, de);
      R.castShadow = !n;
      let me = new T(Re, W);
      return I.add(R, me), p.add(I), I;
    };
    _ = K(-0.44, 0.56), N = K(0.44, 0.56), K(-0.46, -0.58), K(0.46, -0.58);
    let Pe = new T(new kt(0.56, 0.66, 2.12, 10), de);
    Pe.rotation.x = Math.PI / 2, Pe.position.set(0, 1.06, 0), Pe.castShadow = !n, p.add(Pe);
    let Ue = new T(new We(0.66, 0.24, 1.72), d);
    Ue.position.set(0, 0.66, 0.04), p.add(Ue);
    let ee = new Ut(0.11, 0.38, 5);
    for (let It = 0; It < 5; It++) {
      let zt = new T(ee, W);
      zt.position.set(0, 1.68, 0.68 - It * 0.38), zt.rotation.x = -0.36, p.add(zt);
    }
    let Ge = new T(new kt(0.28, 0.44, 1.18, 8), Se);
    Ge.position.set(0, 1.72, 1.04), Ge.rotation.x = 0.55, Ge.castShadow = !n, p.add(Ge);
    let nt = new Ne();
    nt.position.set(0, 2.28, 1.38), p.add(nt);
    let rt = new T(new We(0.56, 0.42, 0.74), de);
    rt.castShadow = !n, nt.add(rt);
    let Wt = new T(new We(0.38, 0.24, 0.56), Se);
    Wt.position.set(0, -0.02, 0.54), nt.add(Wt);
    let Qt = new Ma(0.082, 0), qt = new T(Qt, d);
    qt.position.set(-0.24, 0.11, 0.22);
    let jt = new T(Qt, d);
    jt.position.set(0.24, 0.11, 0.22), nt.add(qt, jt);
    let fa = new Ut(0.12, 0.92, 6), at = new T(fa, W);
    at.position.set(-0.26, 0.4, -0.28), at.rotation.x = -0.92, at.rotation.z = 0.3;
    let ze = new T(fa, W);
    ze.position.set(0.26, 0.4, -0.28), ze.rotation.x = -0.92, ze.rotation.z = -0.3;
    let Be = new Ut(0.065, 0.45, 5), ha = new T(Be, d);
    ha.position.set(-0.21, 0.25, 0.08), ha.rotation.x = -0.65, ha.rotation.z = 0.35;
    let ae = new T(Be, d);
    ae.position.set(0.21, 0.25, 0.08), ae.rotation.x = -0.65, ae.rotation.z = -0.35, nt.add(at, ze, ha, ae), k = new Ne(), k.position.set(0, -0.1, 0.14);
    let Ca = new T(new We(0.34, 0.13, 0.68), W);
    Ca.position.set(0, -0.05, 0.32);
    let ga = new T(new Ma(0.15, 0), d);
    ga.position.set(0, 0.04, 0.42), k.add(Ca, ga), nt.add(k);
    let ra = (It) => {
      let zt = new Ne();
      zt.position.set(It * 0.48, 1.52, 0.3);
      let I = new T(new We(1.72, 0.12, 0.15), W);
      I.position.set(It * 0.86, 0.2, 0), I.rotation.z = It * 0.18, I.castShadow = !n;
      let wingClaw = new T(new Ut(0.08, 0.36, 4), d);
      wingClaw.position.set(It * 1.66, 0.36, 0.08);
      wingClaw.rotation.set(0.3, 0, -It * 0.45);
      let R = new T(new We(1.58, 0.09, 0.13), W);
      R.position.set(It * 2.26, 0.12, -0.24), R.rotation.z = -It * 0.18, R.rotation.y = It * 0.34, R.castShadow = !n;
      let me = new T(new We(1.68, 0.04, 1.38), pe);
      me.position.set(It * 0.86, 0.1, -0.6), me.rotation.z = It * 0.16;
      let ot = new T(new We(1.54, 0.04, 1.16), pe);
      return ot.position.set(It * 2.2, 0.04, -0.78), ot.rotation.z = -It * 0.16, ot.rotation.y = It * 0.34, zt.add(I, wingClaw, R, me, ot), zt;
    };
    S = ra(-1), E = ra(1), p.add(S, E), C = new Ne(), C.position.set(0, 1.02, -0.96);
    let Ze = new T(new kt(0.16, 0.38, 1.75, 8), de);
    Ze.rotation.x = Math.PI / 2, Ze.position.set(0, -0.06, -0.82), Ze.castShadow = !n;
    let Nt = new T(new Ut(0.26, 0.66, 4), d);
    Nt.rotation.x = -Math.PI / 2, Nt.position.set(0, -0.06, -1.8), C.add(Ze, Nt), p.add(C);
  } else if (s === "boss" && l === "ice_yeti") {
    H = 3.35;
    let de = new qe({ color: 14870768, roughness: 0.85, metalness: 0.08 }), Se = new qe({ color: 8246268, emissive: 165063, emissiveIntensity: 0.38, roughness: 0.18, metalness: 0.35 }), W = new kt(0.24, 0.21, 0.74, 8);
    W.translate(0, -0.37, 0), _ = new Ne(), _.position.set(-0.34, 0.84, 0);
    let pe = new T(W, de);
    pe.castShadow = !n, _.add(pe), N = new Ne(), N.position.set(0.34, 0.84, 0);
    let fe = new T(W, de);
    fe.castShadow = !n, N.add(fe), p.add(_, N);
    let Re = new T(new En(0.74, 1), de);
    Re.scale.set(1.18, 1.08, 0.94), Re.position.y = 1.48, Re.castShadow = !n, p.add(Re);
    let K = new T(new We(0.54, 0.46, 0.52), de);
    K.position.set(0, 2.24, 0.16), p.add(K);
    let Pe = new Ma(0.08, 0), Ue = new T(Pe, d);
    Ue.position.set(-0.14, 2.28, 0.42);
    let ee = new T(Pe, d);
    ee.position.set(0.14, 2.28, 0.42), p.add(Ue, ee);
    let Ge = new Ut(0.12, 0.65, 6), nt = new T(Ge, Se);
    nt.position.set(-0.28, 2.58, 0.08), nt.rotation.z = 0.42;
    let rt = new T(Ge, Se);
    rt.position.set(0.28, 2.58, 0.08), rt.rotation.z = -0.42, p.add(nt, rt);
    let Wt = new We(0.38, 1.05, 0.38);
    Wt.translate(0, -0.46, 0), A = new Ne(), A.position.set(-0.88, 1.88, 0.05);
    let Qt = new T(Wt, de), qt = new T(new Ut(0.22, 0.72, 5), Se);
    qt.position.set(-0.14, 0.22, 0), qt.rotation.z = 0.35, A.add(Qt, qt), b = new Ne(), b.position.set(0.88, 1.88, 0.05);
    let jt = new T(Wt, de), fa = new T(new Ut(0.22, 0.72, 5), Se);
    fa.position.set(0.14, 0.22, 0), fa.rotation.z = -0.35, b.add(jt, fa), p.add(A, b);
  } else if (s === "boss" && l === "frost_queen") {
    H = 3.25;
    let de = new qe({ color: 959977, emissive: 223649, emissiveIntensity: 0.36, roughness: 0.25, metalness: 0.42 }), Se = new T(new Ut(0.72, 1.72, 8), de);
    Se.position.y = 1.02, Se.castShadow = !n, p.add(Se);
    let W = new T(new kt(0.28, 0.38, 0.65, 8), w);
    W.position.y = 1.85, p.add(W);
    let pe = new T(new Ma(0.26, 1), x);
    pe.position.y = 2.38, p.add(pe);
    for (let Re = 0; Re < 5; Re++) {
      let K = Re / 5 * Math.PI * 2, Pe = new T(new Ut(0.06, 0.42, 4), d);
      Pe.position.set(Math.cos(K) * 0.22, 2.72, Math.sin(K) * 0.22), Pe.rotation.z = -Math.cos(K) * 0.25, Pe.rotation.x = Math.sin(K) * 0.25, p.add(Pe);
    }
    let fe = new Ma(0.22, 0);
    for (let Re = 0; Re < 6; Re++) {
      let K = Re / 6 * Math.PI * 2, Pe = new T(fe, d);
      Pe.position.set(Math.cos(K) * 1.1, 0.35, Math.sin(K) * 1.1), g.add(Pe);
    }
  } else if (s === "boss" && l === "ice_wyrm") {
    H = 3.55;
    let de = new qe({ color: 805486, roughness: 0.32, metalness: 0.48 }), Se = new qe({ color: 8246268, emissive: 165063, emissiveIntensity: 0.45, roughness: 0.22, side: la, transparent: true, opacity: 0.88 }), W = new kt(0.17, 0.14, 0.74, 7);
    W.translate(0, -0.37, 0);
    let pe = (Ge, nt) => {
      let rt = new Ne();
      return rt.position.set(Ge, 0.82, nt), rt.add(new T(W, de)), p.add(rt), rt;
    };
    _ = pe(-0.42, 0.54), N = pe(0.42, 0.54), pe(-0.44, -0.56), pe(0.44, -0.56);
    let fe = new T(new kt(0.5, 0.6, 2.1, 10), de);
    fe.rotation.x = Math.PI / 2, fe.position.set(0, 1.02, 0), fe.castShadow = !n, p.add(fe);
    for (let Ge = 0; Ge < 4; Ge++) {
      let nt = new T(new Ut(0.12, 0.44, 4), d);
      nt.position.set(0, 1.62, 0.55 - Ge * 0.45), nt.rotation.x = -0.3, p.add(nt);
    }
    let Re = new T(new kt(0.24, 0.38, 1.15, 8), x);
    Re.position.set(0, 1.68, 1.02), Re.rotation.x = 0.55, p.add(Re);
    let K = new Ne();
    K.position.set(0, 2.26, 1.38), p.add(K), K.add(new T(new We(0.48, 0.36, 0.7), de)), k = new Ne(), k.position.set(0, -0.1, 0.14);
    let Pe = new T(new We(0.32, 0.12, 0.62), x);
    Pe.position.set(0, -0.05, 0.3), k.add(Pe), K.add(k);
    let Ue = (Ge) => {
      let nt = new Ne();
      nt.position.set(Ge * 0.44, 1.44, 0.26);
      let rt = new T(new We(2.2, 0.05, 1.15), Se);
      return rt.position.set(Ge * 1.1, 0.12, -0.45), rt.rotation.z = Ge * 0.18, nt.add(rt), nt;
    };
    S = Ue(-1), E = Ue(1), p.add(S, E), C = new Ne(), C.position.set(0, 1, -0.95);
    let ee = new T(new Ut(0.28, 1.9, 6), x);
    ee.rotation.x = -Math.PI / 2, ee.position.set(0, 0, -0.95), C.add(ee), p.add(C);
  } else if (s === "boss" && l === "aether_valkyrie") {
    H = 3.4;
    let de = new qe({ color: 16436245, roughness: 0.24, metalness: 0.86 }), Se = new qe({ color: 16109822, emissive: 12592851, emissiveIntensity: 0.45, roughness: 0.35, side: la }), W = new T(new kt(0.42, 0.32, 1.05, 8), w);
    W.position.y = 1.48, W.castShadow = !n, p.add(W);
    let pe = new T(new Ma(0.26, 1), de);
    pe.position.y = 2.25, p.add(pe);
    let fe = new T(new ln(0.46, 0.045, 8, 24), d);
    fe.position.set(0, 2.38, -0.18), p.add(fe);
    let Re = (Ue) => {
      let ee = new Ne();
      ee.position.set(Ue * 0.34, 1.72, -0.16);
      for (let Ge = 0; Ge < 3; Ge++) {
        let nt = new T(new We(1.15 - Ge * 0.18, 0.22, 0.05), Se);
        nt.position.set(Ue * (0.65 - Ge * 0.08), 0.24 - Ge * 0.22, -0.08), nt.rotation.z = Ue * (0.28 - Ge * 0.22), ee.add(nt);
      }
      return ee;
    };
    S = Re(-1), E = Re(1), p.add(S, E), b = new Ne(), b.position.set(0.56, 1.82, 0);
    let K = new T(new kt(0.045, 0.045, 2.4, 8), de);
    K.position.set(0, -0.2, 0.45), K.rotation.x = Math.PI / 2.2;
    let Pe = new T(new Ut(0.14, 0.45, 5), d);
    Pe.position.set(0, 0.35, 1.55), Pe.rotation.x = Math.PI / 2.2, b.add(K, Pe), p.add(b);
  } else if (s === "boss" && l === "sky_architect") {
    H = 3.75;
    let de = new qe({ color: 16498468, emissive: 11817737, emissiveIntensity: 0.28, roughness: 0.22, metalness: 0.9 }), Se = new T(new Ma(0.68, 0), w);
    Se.scale.set(0.92, 1.55, 0.92), Se.position.y = 1.65, Se.castShadow = !n, p.add(Se);
    let W = new T(new Ma(0.32, 0), d);
    W.position.y = 2.95, p.add(W);
    let pe = new T(new ln(1.18, 0.065, 10, 32), de);
    pe.rotation.x = Math.PI / 2.4;
    let fe = new T(new ln(0.88, 0.05, 8, 28), d);
    fe.rotation.y = Math.PI / 3, g.add(pe, fe);
    let Re = (K) => {
      let Pe = new Ne();
      Pe.position.set(K * 0.52, 1.85, -0.2);
      for (let Ue = 0; Ue < 3; Ue++) {
        let ee = new T(new Ut(0.18, 1.45 - Ue * 0.2, 4), Ue === 0 ? de : d);
        ee.position.set(K * (0.72 + Ue * 0.16), 0.35 - Ue * 0.3, -0.1), ee.rotation.z = -K * (1.1 + Ue * 0.25), Pe.add(ee);
      }
      return Pe;
    };
    S = Re(-1), E = Re(1), p.add(S, E), A = new Ne(), A.position.set(-0.92, 1.75, 0.25), A.add(new T(new Ma(0.28, 0), de)), b = new Ne(), b.position.set(0.92, 1.75, 0.25), b.add(new T(new Ma(0.28, 0), de)), p.add(A, b);
  } else if (s === "boss" && l === "kala_raksasa") {
    // Chapter 2 Lv.10 Boss: Kala Raksasa — Imposing volcanic crater titan with glowing ember crown, curved magma horns & basalt fissure armor
    H = 3.85;
    let bodyCore = new T(new kt(0.86, 0.98, 1.48, 7), w);
    bodyCore.position.y = 1.64;
    bodyCore.castShadow = !n;
    // Glowing volcanic furnace core & diagonal basalt chest fissures
    let magmaChest = new T(new Ma(0.48, 0), d);
    magmaChest.scale.set(1.05, 1.15, 0.72);
    magmaChest.position.set(0, 1.76, 0.68);
    let fissureL = new T(new We(0.14, 0.95, 0.14), d);
    fissureL.position.set(-0.34, 1.84, 0.74), fissureL.rotation.z = 0.48;
    let fissureR = new T(new We(0.14, 0.95, 0.14), d);
    fissureR.position.set(0.34, 1.84, 0.74), fissureR.rotation.z = -0.48;
    let beltRing = new T(new ln(0.82, 0.12, 6, 12), x);
    beltRing.rotation.x = Math.PI / 2, beltRing.position.y = 1.04;
    // Broad spiked basalt volcanic pauldrons
    let pauldL = new T(new En(0.58, 0), w);
    pauldL.scale.set(1.25, 0.92, 1.05), pauldL.position.set(-1.12, 2.34, 0);
    let pauldR = new T(new En(0.58, 0), w);
    pauldR.scale.set(1.25, 0.92, 1.05), pauldR.position.set(1.12, 2.34, 0);
    let spikeL = new T(new Ut(0.2, 0.92, 5), d);
    spikeL.position.set(-1.32, 2.82, -0.02), spikeL.rotation.z = 0.42;
    let spikeR = new T(new Ut(0.2, 0.92, 5), d);
    spikeR.position.set(1.32, 2.82, -0.02), spikeR.rotation.z = -0.42;
    // Towering volcanic skull-helm + Ember Crown + Twin Sweeping Curved Ember Horns
    let head = new T(new En(0.5, 0), w);
    head.position.set(0, 2.68, 0.1);
    let crownHalo = new T(new ln(0.46, 0.08, 6, 14), d);
    crownHalo.rotation.x = Math.PI / 2, crownHalo.position.set(0, 3.04, 0.08);
    let crownCrest = new T(new Ut(0.2, 0.78, 5), d);
    crownCrest.position.set(0, 3.38, 0.08);
    let hornBaseL = new T(new Ut(0.2, 0.88, 5), x);
    hornBaseL.position.set(-0.48, 3.08, 0.08), hornBaseL.rotation.set(-0.18, 0, 0.62);
    let hornTipL = new T(new Ut(0.14, 0.76, 5), d);
    hornTipL.position.set(-0.84, 3.54, 0.12), hornTipL.rotation.set(0.16, 0, 0.18);
    let hornBaseR = new T(new Ut(0.2, 0.88, 5), x);
    hornBaseR.position.set(0.48, 3.08, 0.08), hornBaseR.rotation.set(-0.18, 0, -0.62);
    let hornTipR = new T(new Ut(0.14, 0.76, 5), d);
    hornTipR.position.set(0.84, 3.54, 0.12), hornTipR.rotation.set(0.16, 0, -0.18);
    let eyeL = new T(new We(0.18, 0.08, 0.08), d);
    eyeL.position.set(-0.19, 2.7, 0.52);
    let eyeR = eyeL.clone();
    eyeR.position.x = 0.19;
    let jawGlow = new T(new We(0.32, 0.1, 0.1), d);
    jawGlow.position.set(0, 2.48, 0.48);
    p.add(bodyCore, magmaChest, fissureL, fissureR, beltRing, pauldL, pauldR, spikeL, spikeR, head, crownHalo, crownCrest, hornBaseL, hornTipL, hornBaseR, hornTipR, eyeL, eyeR, jawGlow);
    // Colossal articulated magma-gauntlet arms
    A = new Ne(), A.position.set(-1.18, 2.16, 0.06);
    let armL = new T(new We(0.52, 1.32, 0.52), w);
    armL.position.y = -0.56;
    let gauntletL = new T(new kt(0.36, 0.44, 0.48, 6), x);
    gauntletL.position.y = -1.02;
    let fistL = new T(new En(0.44, 0), d);
    fistL.position.y = -1.32;
    A.add(armL, gauntletL, fistL);
    b = new Ne(), b.position.set(1.18, 2.16, 0.06);
    let armR = new T(new We(0.52, 1.32, 0.52), w);
    armR.position.y = -0.56;
    let gauntletR = new T(new kt(0.36, 0.44, 0.48, 6), x);
    gauntletR.position.y = -1.02;
    let fistR = new T(new En(0.44, 0), d);
    fistR.position.y = -1.32;
    b.add(armR, gauntletR, fistR);
    // Heavy volcanic obsidian pillar legs
    _ = new Ne(), _.position.set(-0.48, 0.96, 0);
    let legCoreL = new T(new kt(0.32, 0.38, 0.96, 6), w);
    legCoreL.position.y = -0.46;
    _.add(legCoreL);
    N = new Ne(), N.position.set(0.48, 0.96, 0);
    let legCoreR = new T(new kt(0.32, 0.38, 0.96, 6), w);
    legCoreR.position.y = -0.46;
    N.add(legCoreR);
    p.add(A, b, _, N);
    _addOrbitRingAndShards(1.48, 4, 1.56, Math.PI / 2.25, true);
  } else if (s === "boss" && l === "baruna") {
    // Chapter 3 Lv.10 Boss: Baruna — Sovereign of Coral Seas & Storm Maelstrom
    H = 3.72;
    let torso = new T(new kt(0.68, 0.46, 1.44, 8), w);
    torso.position.y = 1.72;
    torso.castShadow = !n;
    let chestCrest = new T(new Ma(0.42, 0), d);
    chestCrest.scale.set(0.88, 1.15, 0.58);
    chestCrest.position.set(0, 1.88, 0.54);
    let beltPlate = new T(new ln(0.62, 0.12, 6, 14), x);
    beltPlate.rotation.x = Math.PI / 2, beltPlate.position.y = 1.06;
    let lowerWave = new T(new Ut(0.92, 1.22, 8), d);
    lowerWave.rotation.x = Math.PI;
    lowerWave.position.y = 0.62;
    let waveSwirlRing = new T(new ln(0.96, 0.09, 6, 16), ringGlowMat);
    waveSwirlRing.rotation.x = Math.PI / 2, waveSwirlRing.position.y = 0.34;
    let head = new T(new En(0.42, 0), w);
    head.position.set(0, 2.66, 0.06);
    let crown = new T(new ln(0.46, 0.08, 6, 14), x);
    crown.rotation.x = Math.PI / 2, crown.position.set(0, 2.94, 0.04);
    let crownSpireC = new T(new Ut(0.14, 0.68, 5), x);
    crownSpireC.position.set(0, 3.3, 0.14);
    let crownSpireL = new T(new Ut(0.11, 0.5, 4), d);
    crownSpireL.position.set(-0.34, 3.22, 0.04), crownSpireL.rotation.z = 0.36;
    let crownSpireR = new T(new Ut(0.11, 0.5, 4), d);
    crownSpireR.position.set(0.34, 3.22, 0.04), crownSpireR.rotation.z = -0.36;
    let pauldL = new T(new Ut(0.44, 0.82, 5), x);
    pauldL.position.set(-0.82, 2.22, 0), pauldL.rotation.z = 0.72;
    let pauldR = new T(new Ut(0.44, 0.82, 5), x);
    pauldR.position.set(0.82, 2.22, 0), pauldR.rotation.z = -0.72;
    let dorsalFin = new T(sh.fishDorsal, x);
    dorsalFin.scale.set(1.35, 1.4, 1.2);
    dorsalFin.position.set(0, 2.02, -0.58);
    dorsalFin.rotation.x = -0.32;
    p.add(torso, chestCrest, beltPlate, lowerWave, waveSwirlRing, head, crown, crownSpireC, crownSpireL, crownSpireR, pauldL, pauldR, dorsalFin);
    A = new Ne(), A.position.set(-0.92, 2.06, 0.12);
    let armLMesh = new T(new kt(0.18, 0.22, 0.92, 6), w);
    armLMesh.position.y = -0.2;
    let orbL = new T(new Ma(0.32, 0), d);
    orbL.position.set(0, -0.68, 0.12);
    let orbRingL = new T(new ln(0.44, 0.045, 6, 12), x);
    orbRingL.position.copy(orbL.position), orbRingL.rotation.x = Math.PI / 3;
    A.add(armLMesh, orbL, orbRingL);
    b = new Ne(), b.position.set(0.94, 2.06, 0.14);
    let armRMesh = new T(new kt(0.18, 0.22, 0.92, 6), w);
    armRMesh.position.y = -0.2;
    let tridentShaft = new T(new kt(0.075, 0.085, 2.95, 6), x);
    tridentShaft.position.set(0.08, 0.24, 0.3);
    let tridentGuard = new T(new We(0.76, 0.12, 0.16), x);
    tridentGuard.position.set(0.08, 1.48, 0.3);
    let prongC = new T(new Ut(0.14, 0.85, 4), d);
    prongC.position.set(0.08, 1.98, 0.3);
    let prongL = new T(new Ut(0.1, 0.58, 4), d);
    prongL.position.set(-0.24, 1.76, 0.3), prongL.rotation.z = 0.28;
    let prongR = new T(new Ut(0.1, 0.58, 4), d);
    prongR.position.set(0.4, 1.76, 0.3), prongR.rotation.z = -0.28;
    b.add(armRMesh, tridentShaft, tridentGuard, prongC, prongL, prongR);
    p.add(A, b);
    _addOrbitRingAndShards(1.52, 5, 1.62, Math.PI / 2.35, true);
  } else if (s === "boss" && l === "glacier_deity") {
    // Chapter 4 Lv.10 Boss: Sang Hyang Gletser — Sovereign Crystalline Polar Deity with Glacial Halberd, Ice-Boulder Pauldrons & Sweeping Crystal Wings
    H = 3.9;
    let frostBase = new T(new ln(0.96, 0.14, 6, 18), d);
    frostBase.rotation.x = Math.PI / 2;
    frostBase.position.y = 0.36;
    let iceCore = new T(new kt(0.74, 0.52, 1.62, 7), w);
    iceCore.position.y = 1.88;
    iceCore.castShadow = !n;
    let chestCrystal = new T(new Ma(0.48, 0), d);
    chestCrystal.scale.set(0.85, 1.25, 0.72);
    chestCrystal.position.set(0, 2.02, 0.58);
    let shL = new T(sh.bruteIceChunkGeo, x);
    shL.scale.set(1.18, 1.02, 1.05);
    shL.position.set(-0.92, 2.48, 0.04);
    shL.rotation.z = 0.34;
    let shR = new T(sh.bruteIceChunkGeo, x);
    shR.scale.set(1.18, 1.02, 1.05);
    shR.position.set(0.92, 2.48, 0.04);
    shR.rotation.z = -0.34;
    let helm = new T(new Ut(0.46, 0.96, 6), w);
    helm.position.set(0, 3.16, 0.04);
    let crownC = new T(new Ut(0.22, 0.95, 5), x);
    crownC.position.set(0, 3.68, 0.02);
    let crownL = new T(new Ut(0.16, 0.74, 4), x);
    crownL.position.set(-0.34, 3.48, 0);
    crownL.rotation.z = 0.36;
    let crownR = new T(new Ut(0.16, 0.74, 4), x);
    crownR.position.set(0.34, 3.48, 0);
    crownR.rotation.z = -0.36;
    let halo = new T(new ln(1.14, 0.08, 6, 20), d);
    halo.position.set(0, 2.86, -0.28);
    p.add(frostBase, iceCore, chestCrystal, shL, shR, helm, crownC, crownL, crownR, halo);
    let makeIceWing = (dir) => {
      let wg = new Ne();
      wg.position.set(dir * 0.62, 2.26, -0.22);
      for (let kIdx = 0; kIdx < 4; kIdx++) {
        let shard = new T(new Ut(0.24 - kIdx * 0.02, 1.92 - kIdx * 0.28, 4), kIdx % 2 === 0 ? x : d);
        shard.position.set(dir * (0.86 + kIdx * 0.22), 0.48 - kIdx * 0.34, -0.1 - kIdx * 0.04);
        shard.rotation.z = -dir * (1.02 + kIdx * 0.2);
        wg.add(shard);
      }
      return wg;
    };
    S = makeIceWing(-1), E = makeIceWing(1);
    A = new Ne(), A.position.set(-1.08, 1.92, 0.24);
    let armOrb = new T(new Ma(0.34, 0), d);
    let armOrbRing = new T(new ln(0.46, 0.05, 5, 14), x);
    armOrbRing.rotation.x = Math.PI / 2.4;
    A.add(armOrb, armOrbRing);
    b = new Ne(), b.position.set(1.08, 1.92, 0.24);
    let scepterShaft = new T(new kt(0.08, 0.1, 3.1, 6), w);
    scepterShaft.position.set(0.06, 0.22, 0.34);
    scepterShaft.rotation.x = 0.22;
    let scepterBlade = new T(new Ut(0.32, 1.08, 4), d);
    scepterBlade.position.set(0.06, 1.78, 0.68);
    scepterBlade.rotation.x = 0.22;
    let scepterCross = new T(new We(0.84, 0.14, 0.16), x);
    scepterCross.position.set(0.06, 1.24, 0.56);
    b.add(scepterShaft, scepterBlade, scepterCross);
    p.add(S, E, A, b);
    _addOrbitRingAndShards(1.56, 6, 1.66, Math.PI / 2.3, true);
  } else if (s === "boss" && l === "garuda_sakti") {
    // Chapter 5 Lv.10 Final Boss: Garuda Sakti — Radiant Celestial Sky Sovereign with 5-tier solar wings & imperial crown
    H = 4.0;
    let chest = new T(new kt(0.72, 0.5, 1.52, 8), w);
    chest.position.y = 1.82;
    chest.castShadow = !n;
    let waistSkirt = new T(new Ut(0.74, 0.92, 7), w);
    waistSkirt.position.y = 0.98;
    let sunBreastplate = new T(new Ma(0.52, 0), x);
    sunBreastplate.position.set(0, 1.96, 0.56);
    let solarCore = new T(new Ma(0.28, 0), d);
    solarCore.position.set(0, 1.96, 0.78);
    let shoulderL = new T(new En(0.42, 0), x);
    shoulderL.position.set(-0.74, 2.34, 0.04);
    let shoulderR = new T(new En(0.42, 0), x);
    shoulderR.position.set(0.74, 2.34, 0.04);
    let head = new T(new En(0.44, 0), x);
    head.position.set(0, 2.86, 0.16);
    let beak = new T(new Ut(0.2, 0.66, 4), d);
    beak.rotation.x = Math.PI / 2 + 0.22;
    beak.position.set(0, 2.76, 0.64);
    let crestC = new T(new Ut(0.26, 0.96, 5), d);
    crestC.position.set(0, 3.42, -0.02), crestC.rotation.x = -0.22;
    let crestL = new T(new Ut(0.16, 0.72, 4), x);
    crestL.position.set(-0.28, 3.28, -0.06), crestL.rotation.set(-0.18, 0, 0.34);
    let crestR = new T(new Ut(0.16, 0.72, 4), x);
    crestR.position.set(0.28, 3.28, -0.06), crestR.rotation.set(-0.18, 0, -0.34);
    let solarHalo = new T(new ln(1.32, 0.09, 6, 22), d);
    solarHalo.position.set(0, 2.66, -0.32);
    p.add(chest, waistSkirt, sunBreastplate, solarCore, shoulderL, shoulderR, head, beak, crestC, crestL, crestR, solarHalo);
    let wingPlumeGeo = new We(1.72, 0.26, 0.11);
    let wingTipGeo = new Ut(0.16, 0.56, 4);
    let makeGarudaWing = (dir) => {
      let wg = new Ne();
      wg.position.set(dir * 0.56, 2.22, -0.16);
      for (let fIdx = 0; fIdx < 5; fIdx++) {
        let lenScale = 1.08 - fIdx * 0.12;
        let feather = new T(wingPlumeGeo, fIdx % 2 === 0 ? x : fIdx === 1 ? d : w);
        feather.scale.set(lenScale, 1, 1);
        feather.position.set(dir * (0.94 + fIdx * 0.16), 0.54 - fIdx * 0.3, -0.07 * fIdx);
        feather.rotation.z = dir * (0.34 - fIdx * 0.21);
        wg.add(feather);
        if (fIdx < 3) {
          let tip = new T(wingTipGeo, d);
          tip.rotation.z = -dir * Math.PI / 2;
          tip.position.set(dir * (1.78 + fIdx * 0.08), 0.72 - fIdx * 0.34, -0.06 * fIdx);
          wg.add(tip);
        }
      }
      return wg;
    };
    S = makeGarudaWing(-1), E = makeGarudaWing(1);
    C = new Ne(), C.position.set(0, 1.12, -0.48);
    let tailGeo = new Ut(0.36, 1.48, 5);
    let tailC = new T(tailGeo, x);
    tailC.rotation.x = -Math.PI * 0.66;
    tailC.position.set(0, -0.32, -0.52);
    let tailL = new T(tailGeo, d);
    tailL.scale.set(0.75, 0.84, 0.75);
    tailL.rotation.set(-Math.PI * 0.64, 0.32, 0.22);
    tailL.position.set(-0.42, -0.28, -0.44);
    let tailR = new T(tailGeo, d);
    tailR.scale.set(0.75, 0.84, 0.75);
    tailR.rotation.set(-Math.PI * 0.64, -0.32, -0.22);
    tailR.position.set(0.42, -0.28, -0.44);
    C.add(tailC, tailL, tailR);
    A = new Ne(), A.position.set(-0.82, 1.88, 0.2);
    let talonL = new T(new Ut(0.2, 0.82, 4), x);
    talonL.rotation.x = 0.28;
    let talonLGlow = new T(new Ma(0.16, 0), d);
    talonLGlow.position.set(0, -0.42, 0.12);
    A.add(talonL, talonLGlow);
    b = new Ne(), b.position.set(0.82, 1.88, 0.2);
    let talonR = new T(new Ut(0.2, 0.82, 4), x);
    talonR.rotation.x = 0.28;
    let talonRGlow = new T(new Ma(0.16, 0), d);
    talonRGlow.position.set(0, -0.42, 0.12);
    b.add(talonR, talonRGlow);
    p.add(S, E, C, A, b);
    _addOrbitRingAndShards(1.62, 6, 1.74, Math.PI / 2.25);
  } else if (s === "boss" && l === "crater_colossus") {
    // Ch.2 Mini-Boss: Kolosus Kawah — basalt volcanic titan with twin magma shoulder chimneys, glowing fissure core & dual boulder fists
    H = 3.5;
    let body = new T(sh.golemTorsoGeo, w);
    body.scale.set(1.22, 1.24, 1.16);
    body.position.set(0, 1.72, 0);
    body.castShadow = !n;
    let coreFissure = new T(sh.beetleCore, d);
    coreFissure.scale.set(1.65, 1.48, 0.85);
    coreFissure.position.set(0, 1.76, 0.72);
    let crackA = new T(sh.golemCrackGeo, d); crackA.position.set(-0.34, 1.82, 0.74); crackA.rotation.z = 0.42;
    let crackB = new T(sh.golemCrackGeo, d); crackB.position.set(0.34, 1.72, 0.74); crackB.rotation.z = -0.38;
    let shL = new T(sh.golemShoulderGeo, w); shL.scale.set(1.38, 1.12, 1.15); shL.position.set(-1.18, 2.38, 0);
    let shR = new T(sh.golemShoulderGeo, w); shR.scale.set(1.38, 1.12, 1.15); shR.position.set(1.18, 2.38, 0);
    let chimL = new T(sh.chimneyGeo, x); chimL.position.set(-1.12, 2.94, -0.06); chimL.rotation.z = 0.24;
    let chimR = new T(sh.chimneyGeo, x); chimR.position.set(1.12, 2.94, -0.06); chimR.rotation.z = -0.24;
    let flameL = new T(sh.impCrestGeo, d); flameL.position.set(-1.2, 3.42, -0.06);
    let flameR = new T(sh.impCrestGeo, d); flameR.position.set(1.2, 3.42, -0.06);
    let head = new T(sh.golemHeadGeo, x); head.scale.set(1.18, 1.08, 1.18); head.position.set(0, 2.66, 0.16);
    p.add(body, coreFissure, crackA, crackB, shL, shR, chimL, chimR, flameL, flameR, head);
    A = new Ne(); A.position.set(-1.32, 1.98, 0.12);
    let armL = new T(sh.golemLegGeo, w); armL.scale.set(1.35, 1.22, 1.35); armL.position.set(-0.08, -0.48, 0.08);
    let fistL = new T(sh.golemFistGeo, d); fistL.scale.setScalar(1.32); fistL.position.set(-0.1, -1.02, 0.14);
    A.add(armL, fistL);
    b = new Ne(); b.position.set(1.32, 1.98, 0.12);
    let armR = new T(sh.golemLegGeo, w); armR.scale.set(1.35, 1.22, 1.35); armR.position.set(0.08, -0.48, 0.08);
    let fistR = new T(sh.golemFistGeo, d); fistR.scale.setScalar(1.32); fistR.position.set(0.1, -1.02, 0.14);
    b.add(armR, fistR);
    _ = new Ne(); _.position.set(-0.48, 0.92, 0);
    let legL = new T(sh.golemLegGeo, w); legL.scale.set(1.24, 1.18, 1.24); legL.position.y = -0.46; _.add(legL);
    N = new Ne(); N.position.set(0.48, 0.92, 0);
    let legR = new T(sh.golemLegGeo, w); legR.scale.set(1.24, 1.18, 1.24); legR.position.y = -0.46; N.add(legR);
    p.add(A, b, _, N);
    _addOrbitRingAndShards(1.48, 5, 1.62, Math.PI / 2.25);
  } else if (s === "boss" && l === "cinder_wyrm") {
    // Ch.2 Mini-Boss: Wyrm Bara / Abu — winged volcanic fire-wyrm with serrated ember spine, horned drake skull & barbed lava tail
    H = 3.35;
    let body = new T(sh.wyrmSegGeo, w); body.scale.set(1.18, 1.05, 1.88); body.position.set(0, 1.62, 0); body.castShadow = !n;
    let neck = new T(sh.impTorsoGeo, x); neck.scale.set(1.15, 1.35, 1.15); neck.position.set(0, 2.22, 0.72); neck.rotation.x = 0.45;
    let skull = new T(sh.hunterSnoutGeo, w); skull.rotation.x = Math.PI / 2 + 0.12; skull.scale.set(1.65, 1.65, 1.45); skull.position.set(0, 2.52, 1.32);
    let hornL = new T(sh.impHornGeo, d); hornL.scale.setScalar(1.55); hornL.position.set(-0.34, 2.94, 0.92); hornL.rotation.set(-0.48, 0, 0.36);
    let hornR = new T(sh.impHornGeo, d); hornR.scale.setScalar(1.55); hornR.position.set(0.34, 2.94, 0.92); hornR.rotation.set(-0.48, 0, -0.36);
    let throat = new T(sh.beetleCore, d); throat.scale.set(1.1, 1.15, 1.2); throat.position.set(0, 1.82, 0.82);
    p.add(body, neck, skull, hornL, hornR, throat);
    S = new Ne(); S.position.set(-0.48, 1.92, 0.08);
    let wL1 = new T(sh.wyrmWingGeo, x); wL1.position.set(-0.88, 0.24, -0.06); wL1.rotation.z = 0.32;
    let wL2 = new T(sh.wyrmWingGeo, d); wL2.scale.set(0.84, 0.7, 0.8); wL2.position.set(-0.74, -0.14, -0.14); wL2.rotation.z = -0.14;
    S.add(wL1, wL2);
    E = new Ne(); E.position.set(0.48, 1.92, 0.08);
    let wR1 = new T(sh.wyrmWingGeo, x); wR1.position.set(0.88, 0.24, -0.06); wR1.rotation.z = -0.32;
    let wR2 = new T(sh.wyrmWingGeo, d); wR2.scale.set(0.84, 0.7, 0.8); wR2.position.set(0.74, -0.14, -0.14); wR2.rotation.z = 0.14;
    E.add(wR1, wR2);
    C = new Ne(); C.position.set(0, 1.48, -0.92);
    let tail1 = new T(sh.impTailGeo, x); tail1.scale.set(1.65, 1.85, 1.65); tail1.rotation.x = -Math.PI * 0.56; tail1.position.set(0, -0.12, -0.78);
    let barb = new T(sh.impCrestGeo, d); barb.rotation.x = -Math.PI * 0.52; barb.position.set(0, -0.22, -1.58);
    C.add(tail1, barb);
    p.add(S, E, C);
    _addOrbitRingAndShards(1.44, 5, 1.56, Math.PI / 2.3);
  } else if (s === "boss" && l === "obsidian_warlord") {
    // Ch.2 Mini-Boss: Panglima Obsidian — dark-armored volcanic warlord with horned magma crown, greatsword & basalt shield
    H = 3.42;
    let chest = new T(sh.bruteTorsoGeo, w); chest.scale.set(1.12, 1.18, 1.05); chest.position.set(0, 1.68, 0); chest.castShadow = !n;
    let belt = new T(sh.crabShellGeo, x); belt.scale.set(0.72, 0.45, 0.72); belt.position.set(0, 1.02, 0);
    let helm = new T(sh.golemHeadGeo, x); helm.scale.set(1.02, 1.12, 1.02); helm.position.set(0, 2.52, 0.04);
    let crL = new T(sh.impHornGeo, d); crL.scale.setScalar(1.35); crL.position.set(-0.34, 2.94, 0.04); crL.rotation.z = 0.42;
    let crR = new T(sh.impHornGeo, d); crR.scale.setScalar(1.35); crR.position.set(0.34, 2.94, 0.04); crR.rotation.z = -0.42;
    let shL = new T(sh.juggerShoulder, x); shL.scale.setScalar(1.35); shL.position.set(-0.96, 2.18, 0.06); shL.rotation.z = 0.34;
    let shR = new T(sh.juggerShoulder, x); shR.scale.setScalar(1.35); shR.position.set(0.96, 2.18, 0.06); shR.rotation.z = -0.34;
    p.add(chest, belt, helm, crL, crR, shL, shR);
    A = new Ne(); A.position.set(-0.94, 1.72, 0.24);
    let shield = new T(sh.wardenShieldGeo, x); shield.scale.set(1.45, 1.38, 1.45); shield.rotation.y = 0.32;
    let shRune = new T(sh.golemCrackGeo, d); shRune.position.set(0, 0, 0.14);
    A.add(shield, shRune);
    b = new Ne(); b.position.set(0.96, 1.78, 0.22);
    let sword = new T(sh.greatBladeGeo, d); sword.position.set(0, 0.35, 0.56); sword.rotation.x = 0.65;
    b.add(sword);
    _ = new Ne(); _.position.set(-0.38, 0.88, 0);
    let wLegL = new T(sh.golemLegGeo, w); wLegL.position.y = -0.44; _.add(wLegL);
    N = new Ne(); N.position.set(0.38, 0.88, 0);
    let wLegR = new T(sh.golemLegGeo, w); wLegR.position.y = -0.44; N.add(wLegR);
    p.add(A, b, _, N);
    _addOrbitRingAndShards(1.42, 4, 1.54, Math.PI / 2.25, true);
  } else if (s === "boss" && l === "tide_warden") {
    // Ch.3 Mini-Boss: Penjaga Terumbu / Ksatria Ombak — crimson-gold armored coral-reef paladin with crested fin-helm, trident-halberd & reef shell shield
    H = 3.45;
    let chest = new T(sh.bruteTorsoGeo, w); chest.scale.set(1.08, 1.18, 1.02); chest.position.set(0, 1.66, 0); chest.castShadow = !n;
    let coralPaulL = new T(sh.coralPlateGeo, x); coralPaulL.scale.set(1.15, 0.95, 1.05); coralPaulL.position.set(-0.96, 2.22, 0);
    let coralPaulR = new T(sh.coralPlateGeo, x); coralPaulR.scale.set(1.15, 0.95, 1.05); coralPaulR.position.set(0.96, 2.22, 0);
    let helm = new T(sh.golemHeadGeo, x); helm.position.set(0, 2.52, 0.04);
    let finCrest = new T(sh.fishDorsal, d); finCrest.scale.set(1.1, 1.05, 1.05); finCrest.position.set(0, 2.98, -0.06);
    p.add(chest, coralPaulL, coralPaulR, helm, finCrest);
    A = new Ne(); A.position.set(-0.94, 1.68, 0.24);
    let reefShield = new T(sh.crabShellGeo, x); reefShield.rotation.x = Math.PI / 2; reefShield.scale.set(0.86, 0.82, 0.65);
    let reefSpike = new T(sh.coralSpikeGeo, d); reefSpike.rotation.x = Math.PI / 2; reefSpike.position.z = 0.28;
    A.add(reefShield, reefSpike);
    b = new Ne(); b.position.set(0.94, 1.72, 0.24);
    let pole = new T(sh.seraphSpear, x); pole.scale.set(1.4, 1.35, 1.4); pole.rotation.x = 0.42;
    let prongC = new T(sh.lanceBladeGeo, d); prongC.position.set(0, 1.18, 0.52); prongC.rotation.x = 0.42;
    let prongL = new T(sh.coralSpikeGeo, d); prongL.scale.setScalar(0.82); prongL.position.set(-0.24, 1.04, 0.46); prongL.rotation.set(0.42, 0, 0.28);
    let prongR = new T(sh.coralSpikeGeo, d); prongR.scale.setScalar(0.82); prongR.position.set(0.24, 1.04, 0.46); prongR.rotation.set(0.42, 0, -0.28);
    b.add(pole, prongC, prongL, prongR);
    _ = new Ne(); _.position.set(-0.36, 0.86, 0);
    let tLegL = new T(sh.golemLegGeo, w); tLegL.position.y = -0.44; _.add(tLegL);
    N = new Ne(); N.position.set(0.36, 0.86, 0);
    let tLegR = new T(sh.golemLegGeo, w); tLegR.position.y = -0.44; N.add(tLegR);
    p.add(A, b, _, N);
    _addOrbitRingAndShards(1.46, 5, 1.56, Math.PI / 2.25);
  } else if (s === "boss" && l === "reef_leviathan") {
    // Ch.3 Mini-Boss: Leviathan Karang — serpentine crimson-gold sea-dragon with flared coral cobra-hood, pectoral razor-fins & coiled ocean tail
    H = 3.45;
    let coilBase = new T(sh.crabShellGeo, w); coilBase.scale.set(1.25, 0.72, 1.25); coilBase.position.set(0, 0.42, -0.1);
    let torso = new T(sh.fishBody, w); torso.scale.set(1.45, 1.55, 1.42); torso.position.set(0, 1.58, 0.14); torso.rotation.x = 0.22; torso.castShadow = !n;
    let hoodL = new T(sh.fishDorsal, x); hoodL.scale.set(1.4, 1.55, 1.3); hoodL.position.set(-0.68, 2.34, 0.22); hoodL.rotation.set(0.12, 0.38, 0.48);
    let hoodR = new T(sh.fishDorsal, x); hoodR.scale.set(1.4, 1.55, 1.3); hoodR.position.set(0.68, 2.34, 0.22); hoodR.rotation.set(0.12, -0.38, -0.48);
    let head = new T(sh.fishSnout, x); head.rotation.x = Math.PI / 2 + 0.16; head.scale.set(1.85, 1.85, 1.65); head.position.set(0, 2.66, 0.92);
    let lure = new T(sh.sporePodGeo, d); lure.scale.setScalar(1.48); lure.position.set(0, 3.16, 1.18);
    p.add(coilBase, torso, hoodL, hoodR, head, lure);
    S = new Ne(); S.position.set(-0.56, 1.66, 0.14);
    let rFinL = new T(sh.wyrmWingGeo, d); rFinL.scale.set(0.88, 1.15, 1.1); rFinL.position.set(-0.68, 0.08, -0.06); rFinL.rotation.z = 0.28;
    S.add(rFinL);
    E = new Ne(); E.position.set(0.56, 1.66, 0.14);
    let rFinR = new T(sh.wyrmWingGeo, d); rFinR.scale.set(0.88, 1.15, 1.1); rFinR.position.set(0.68, 0.08, -0.06); rFinR.rotation.z = -0.28;
    E.add(rFinR);
    C = new Ne(); C.position.set(0, 0.96, -0.68);
    let lTail = new T(sh.fishTail, x); lTail.scale.set(1.65, 1.85, 0.65); lTail.rotation.x = -Math.PI * 0.56; lTail.position.set(0, 0.12, -0.82);
    C.add(lTail);
    p.add(S, E, C);
    _addOrbitRingAndShards(1.46, 5, 1.58, Math.PI / 2.25);
  } else if (s === "boss" && l === "sky_dragon") {
    // Ch.5 Mini-Boss: Naga Cakrawala / Aether — celestial indigo-gold sky dragon with twin solar crystal wings, radiant halo & comet tail
    H = 3.55;
    let body = new T(sh.wyrmSegGeo, w); body.scale.set(1.16, 1.12, 1.92); body.position.set(0, 1.72, 0); body.castShadow = !n;
    let neck = new T(sh.seraphTorso, w); neck.scale.set(1.18, 1.1, 1.18); neck.position.set(0, 2.38, 0.68); neck.rotation.x = 0.42;
    let head = new T(sh.fishSnout, x); head.rotation.x = Math.PI / 2 + 0.12; head.scale.set(1.75, 1.75, 1.55); head.position.set(0, 2.74, 1.28);
    let halo = new T(sh.seraphHalo, d); halo.scale.setScalar(2.15); halo.position.set(0, 2.98, 0.42);
    let hornL = new T(sh.lanceBladeGeo, x); hornL.scale.set(0.72, 0.72, 0.72); hornL.position.set(-0.32, 3.16, 0.92); hornL.rotation.set(-0.48, 0, 0.34);
    let hornR = new T(sh.lanceBladeGeo, x); hornR.scale.set(0.72, 0.72, 0.72); hornR.position.set(0.32, 3.16, 0.92); hornR.rotation.set(-0.48, 0, -0.34);
    p.add(body, neck, head, halo, hornL, hornR);
    S = new Ne(); S.position.set(-0.48, 2.02, 0.06);
    let swL1 = new T(sh.wyrmWingGeo, x); swL1.scale.set(1.12, 1.08, 1); swL1.position.set(-0.96, 0.32, -0.04); swL1.rotation.z = 0.34;
    let swL2 = new T(sh.wyrmWingGeo, d); swL2.scale.set(0.92, 0.72, 0.9); swL2.position.set(-0.82, -0.1, -0.14); swL2.rotation.z = -0.12;
    S.add(swL1, swL2);
    E = new Ne(); E.position.set(0.48, 2.02, 0.06);
    let swR1 = new T(sh.wyrmWingGeo, x); swR1.scale.set(1.12, 1.08, 1); swR1.position.set(0.96, 0.32, -0.04); swR1.rotation.z = -0.34;
    let swR2 = new T(sh.wyrmWingGeo, d); swR2.scale.set(0.92, 0.72, 0.9); swR2.position.set(0.82, -0.1, -0.14); swR2.rotation.z = 0.12;
    E.add(swR1, swR2);
    C = new Ne(); C.position.set(0, 1.56, -0.96);
    let sTail = new T(sh.lanceBladeGeo, d); sTail.scale.set(1.35, 1.65, 1.35); sTail.rotation.x = -Math.PI * 0.56; sTail.position.set(0, -0.08, -0.92);
    C.add(sTail);
    p.add(S, E, C);
    _addOrbitRingAndShards(1.56, 6, 1.68, Math.PI / 2.25);
  } else {
    // Ancient Sentinel / Guardian (default & standard boss): layered floating obsidian body + shoulder crests + orbiting runic ring & shards
    let lowerPlinth = new T(sh.lowerPlinth, stoneShardMat);
    lowerPlinth.rotation.x = Math.PI;
    lowerPlinth.position.y = 0.66;
    p.add(lowerPlinth);

    let torso = new T(sh.torsoHex, w);
    torso.position.y = 1.36;
    torso.castShadow = !n;
    p.add(torso);

    let shoulderL = new T(sh.shoulderMantle, x);
    shoulderL.position.set(-0.52, 1.56, -0.02);
    shoulderL.rotation.z = 0.34;
    shoulderL.castShadow = !n;
    let shoulderR = new T(sh.shoulderMantle, x);
    shoulderR.position.set(0.52, 1.56, -0.02);
    shoulderR.rotation.z = -0.34;
    shoulderR.castShadow = !n;
    p.add(shoulderL, shoulderR);

    let crownCap = new T(sh.crestSpike, w);
    crownCap.scale.set(1.15, 0.9, 1.15);
    crownCap.position.set(0, 1.96, -0.02);
    p.add(crownCap);

    if (i) {
      let hornL = new T(sh.crestSpike, x);
      hornL.position.set(-0.38, 2.02, 0.02), hornL.rotation.z = 0.42, p.add(hornL);
      let hornR = new T(sh.crestSpike, x);
      hornR.position.set(0.38, 2.02, 0.02), hornR.rotation.z = -0.42, p.add(hornR);
    }
    _addOrbitRingAndShards(i ? 1.12 : 0.96, i ? 5 : 4, i ? 1.16 : 0.98, Math.PI / 2.35);
    te = 1.4, q = 0.44;
  }
  if (p.add(g), !V) {
    // High-contrast glowing core crystal + sharp horizontal visor eye + additive aura ring
    coreEyeGroup.position.set(0, te, q);
    let eyeCrystal = new T(sh.coreCrystal, d);
    let visorSlit = new T(sh.visorBar, d);
    visorSlit.position.z = -0.04;
    let eyeHalo = new T(sh.coreRing, ringGlowMat);
    eyeHalo.position.z = 0.04;
    coreEyeGroup.add(eyeCrystal, visorSlit, eyeHalo);
    p.add(coreEyeGroup);
  } else {
    // Boss variants also receive a subtle orbiting arcane rune halo & core eye indicator for telegraph readability
    if (!orbitRingMesh) {
      let bossRingHolder = new Ne();
      bossRingHolder.rotation.x = Math.PI / 2.25;
      let bossGlow = new T(sh.orbitGlowRing, ringGlowMat);
      bossGlow.scale.setScalar(1.38);
      bossRingHolder.add(bossGlow);
      g.position.y = 1.65;
      g.add(bossRingHolder);
      orbitRingMesh = bossRingHolder;
    }
    coreEyeGroup.position.set(0, 1.65, 0.62);
    let bossCoreCrystal = new T(sh.coreCrystal, d);
    bossCoreCrystal.scale.setScalar(0.85);
    let bossEyeHalo = new T(sh.coreRing, ringGlowMat);
    bossEyeHalo.scale.setScalar(1.1);
    coreEyeGroup.add(bossCoreCrystal, bossEyeHalo);
    p.add(coreEyeGroup);
    // Apply Stylized Low-Poly flatShading to all standard materials on special boss meshes
    p.traverse((node) => {
      if (node.isMesh && node.material && node.material.isMeshStandardMaterial && !node.material.flatShading) {
        node.material.flatShading = true;
        node.material.needsUpdate = true;
      }
    });
  }
  let se = new Ne();
  se.position.y = H;
  let O = new T(sh.hpBgGeo, sh.hpBgMat);
  se.add(O);
  let z = new T(sh.hpFillGeo, new sa({ color: M, side: la }));
  z.position.z = 0.01, se.add(z), se.visible = i, u.add(se);
  let poiseFillMesh = null, poiseFillMat = null;
  if (i) {
    let pBg = new T(sh.poiseBgGeo, sh.hpBgMat);
    pBg.position.set(0, -0.13, 0);
    poiseFillMat = new sa({ color: 0xfbbf24, side: la });
    poiseFillMesh = new T(sh.poiseFillGeo, poiseFillMat);
    poiseFillMesh.position.set(0, -0.13, 0.01);
    se.add(pBg, poiseFillMesh);
  }
  let Y = new T(sh.baseRingGeo, new sa({ color: M, transparent: true, opacity: i ? 0.62 : 0.38, side: la, depthWrite: false, blending: pm }));
  Y.rotation.x = -Math.PI / 2, Y.position.y = 0.06, u.add(Y);
  let flightShadowMat = i ? sh.contactShadowMatBoss : sh.contactShadowMatMob;
  let flightShadowMesh = new T(i ? sh.contactShadowGeoBoss : sh.contactShadowGeoMob, flightShadowMat);
  flightShadowMesh.rotation.x = -Math.PI / 2;
  flightShadowMesh.position.y = 0.035;
  u.add(flightShadowMesh);
  let $ = new sa({ color: i ? 0xf43f5e : M, transparent: true, opacity: 0.62, side: la, depthWrite: false, blending: pm });
  let ie = new T(sh.telegraphInnerGeo, $);
  let ieBorder = new T(sh.telegraphBorderGeo, sh.telegraphBorderMat);
  ieBorder.position.z = 0.015;
  ie.add(ieBorder);
  // Directional ground telegraph strip for linear charges, lunges, breath, and spear volleys
  let dirTelegraphGroup = new Ne();
  let dirTelegraphMat = new sa({ color: i ? 0xf43f5e : M, transparent: true, opacity: 0.56, side: la, depthWrite: false, blending: pm });
  let dirShaft = new T(sh.dirArrowShaftGeo, dirTelegraphMat);
  dirShaft.rotation.x = -Math.PI / 2;
  dirShaft.position.set(0, 0.12, 2.6);
  let dirTip = new T(sh.dirArrowTipGeo, dirTelegraphMat);
  dirTip.rotation.x = Math.PI / 2;
  dirTip.position.set(0, 0.13, 5.15);
  dirTelegraphGroup.add(dirShaft, dirTip);
  dirTelegraphGroup.visible = false;
  u.add(dirTelegraphGroup);
  let canFly = s === "boss" && (l === "demon_dragon" || l === "cinder_wyrm" || l === "sky_dragon" || l === "ice_wyrm" || l === "glacier_deity" || l === "garuda_sakti");
  let poiseMax = i ? (l === "garuda_sakti" ? Math.round(112 + o * 0.3) : l === "glacier_deity" ? Math.round(102 + o * 0.28) : l === "baruna" ? Math.round(96 + o * 0.28) : (l === "crater_colossus" || l === "obsidian_warlord" || l === "tide_warden" || l === "reef_leviathan" || l === "cinder_wyrm" || l === "sky_dragon") ? Math.round(78 + o * 0.25) : Math.round(70 + o * 0.24)) : (s === "cloud_warden" ? 50 : s === "glacier_brute" ? 48 : s === "coral_golem" ? 46 : (s === "golem_kawah" || s === "trench_crab") ? 44 : (s === "juggernaut" || s === "magma_beetle") ? 42 : 0);
  return ie.rotation.x = -Math.PI / 2, ie.position.y = 0.11, ie.visible = false, u.add(ie), { root: u, body: p, pauldronRing: g, orbitRingMesh, orbitShards, coreEyeGroup, ringGlowMat, visorMat: d, coreMat: w, wraithMat, hpBarGroup: se, hpFillMesh: z, poiseFillMesh, poiseFillMat, telegraphMesh: ie, telegraphMat: $, dirTelegraphGroup, dirTelegraphMat, flightShadowMesh, flightShadowMat, archetype: s, bossVariant: l, baseCoreColor: f, baseVisorColor: M, wingLeftPivot: S, wingRightPivot: E, tailPivot: C, armLeftPivot: A, armRightPivot: b, legLeftPivot: _, legRightPivot: N, jawPivot: k, isBoss: i, canFly, flightState: "ground", flightY: 0, flightTimer: 6.2, orbitAngle: 0, swoopStartX: 0, swoopStartZ: 0, swoopTargetX: 0, swoopTargetZ: 0, swoopProgress: 0, enraged: false, strafeDir: Math.random() < 0.5 ? -1 : 1, hp: o, maxHp: o, poiseMax, poise: poiseMax, poiseBreakCooldown: 0, poiseRegenDelay: 0, hitFlinchTimer: 0, phaseTimer: 0, defeated: false, respawnTimer: 0, hitFlashTimer: 0, knockVelX: 0, knockVelZ: 0, chargeVelX: 0, chargeVelZ: 0, chargeTimer: 0, homeX: t, homeZ: e, patrolAngle: a, stunTimer: 0, chillTimer: 0, attackCooldown: 0, skillCooldown: 1.6 + Math.random() * 1.6, castingTimer: 0, castingDuration: 0, pendingSkill: null, pendingTargetX: 0, pendingTargetZ: 0, skillCounter: 0, meleeWindupTimer: 0, meleeWindupDuration: i ? 0.4 : 0.34, pendingMelee: false };
}
var _arrowShared = null;
function UL(t) {
  _arrowShared || (_arrowShared = { shaftGeo: _markShared(new kt(0.022, 0.02, 0.98, 5)), collarGeo: _markShared(new kt(0.028, 0.026, 0.06, 5)), collarMat: _markShared(new qe({ color: 16498468, metalness: 0.85, roughness: 0.25 })), tipGeo: _markShared(new Ut(0.068, 0.24, 4)), fletchGeo: _markShared(new We(8e-3, 0.085, 0.22)), trailGeo: _markShared(new Ut(0.07, 0.95, 5, 1, true)) });
  let e = new Ne(), a = new qe({ color: 8736014, roughness: 0.62, metalness: 0.1 }), n = new qe({ color: 14870768, emissive: 1096065, emissiveIntensity: 0.75, metalness: 0.9, roughness: 0.18 }), i = new qe({ color: 3462041, emissive: 366185, emissiveIntensity: 0.55, roughness: 0.45, side: la }), o = new sa({ color: 7268279, transparent: true, opacity: 0.45, depthWrite: false, blending: pm, side: la }), s = new T(_arrowShared.shaftGeo, a);
  s.rotation.x = Math.PI / 2, e.add(s);
  let l = new T(_arrowShared.collarGeo, _arrowShared.collarMat);
  l.rotation.x = Math.PI / 2, l.position.z = 0.48, e.add(l);
  let c = new T(_arrowShared.tipGeo, n);
  c.rotation.x = Math.PI / 2, c.rotation.y = Math.PI / 4, c.position.z = 0.6, e.add(c);
  for (let p = 0; p < 3; p++) {
    let f = new T(_arrowShared.fletchGeo, i), m = p * Math.PI * 2 / 3;
    f.position.set(Math.sin(m) * 0.044, Math.cos(m) * 0.044, -0.39), f.rotation.z = -m, e.add(f);
  }
  let h = new T(_arrowShared.trailGeo, o);
  return h.rotation.x = -Math.PI / 2, h.position.z = -0.82, e.add(h), e.visible = false, { group: e, shaftMat: a, tipMat: n, fletchMat: i, trailMesh: h, trailMat: o, active: false, stuckTimer: 0, vx: 0, vy: 0, vz: 0, gravity: 3.2, life: 0, damage: 3, isPiercing: false, grantUlti: true, hitSet: /* @__PURE__ */ new Set() };
}
var _MINION_BIOME_PALETTES = {
  valley_dawn: { primary: 0x065f46, trim: 0x34d399, core: 0x10b981, imp: 0x7f1d1d, stone: 0x44403c, wing: 0xe11d48 },
  valley_storm: { primary: 0x1e3a5f, trim: 0x38bdf8, core: 0x22d3ee, imp: 0x581c87, stone: 0x334155, wing: 0x38bdf8 },
  valley_abyss: { primary: 0x3b0764, trim: 0xc084fc, core: 0xe11d48, imp: 0x7f1d1d, stone: 0x27272a, wing: 0xe11d48 },
  mist_crater: { primary: 0x291512, trim: 0xf97316, core: 0xfef08a, imp: 0x3f1410, stone: 0x1c1917, wing: 0xf97316 },
  coral_maelstrom: { primary: 0x9f1239, trim: 0xfbbf24, core: 0x22d3ee, imp: 0x881337, stone: 0x7c2d12, wing: 0xfbbf24 },
  frost_peaks: { primary: 0x172554, trim: 0x7dd3fc, core: 0x38bdf8, imp: 0x1e1b4b, stone: 0x1e293b, wing: 0x38bdf8 },
  sky_throne: { primary: 0x311042, trim: 0xf59e0b, core: 0xfef08a, imp: 0x7f1d1d, stone: 0x1e1b4b, wing: 0xfbbf24 }
};
function zL(t) {
  let e = new Ne(), a = new Ne();
  e.add(a);
  let _mStoneTex = getCarvedStoneTexture(4), _mScaleTex = getDragonScaleTexture(4);
  let n = new qe({ color: 3462041, emissive: 1096065, emissiveIntensity: 1.5, roughness: 0.25, flatShading: true }), i = new Ne(), o = new qe({ color: 417606, map: _mScaleTex, roughness: 0.42, metalness: 0.24, flatShading: true }), s = new qe({ color: 3462041, roughness: 0.5, flatShading: true }), l = new T(new ln(0.32, 0.11, 7, 14), o);
  l.rotation.x = Math.PI / 2, l.position.y = 0.12;
  let c = new T(new kt(0.11, 0.14, 0.72, 7), o);
  c.position.set(0, 0.48, 0.16), c.rotation.x = 0.28;
  let u = new T(new We(0.46, 0.34, 0.08), s);
  u.position.set(0, 0.74, 0.22);
  let h = new T(new Ut(0.15, 0.38, 6), o);
  h.rotation.x = Math.PI / 2, h.position.set(0, 0.84, 0.36);
  let p = new T(new We(0.18, 0.05, 0.06), n);
  p.position.set(0, 0.87, 0.44);
  let f = new T(new Ut(0.08, 0.48, 5), o);
  f.rotation.x = -Math.PI / 2.2, f.position.set(0, 0.16, -0.42), i.add(l, c, u, h, p, f), a.add(i);
  let m = new Ne(), M = new qe({ color: 8330525, map: _mScaleTex, roughness: 0.52, metalness: 0.24, flatShading: true }), w = new qe({ color: 1976635, roughness: 0.35, metalness: 0.55, flatShading: true }), x = new T(new Ma(0.32, 0), M);
  x.position.y = 0.68;
  let d = new T(new En(0.22, 0), M);
  d.position.set(0, 1.12, 0.04);
  let g = new T(new Ut(0.06, 0.26, 5), w);
  g.position.set(-0.14, 1.32, 0.04), g.rotation.z = 0.35;
  let S = new T(new Ut(0.06, 0.26, 5), w);
  S.position.set(0.14, 1.32, 0.04), S.rotation.z = -0.35;
  let E = new T(new We(0.2, 0.055, 0.06), n);
  E.position.set(0, 1.13, 0.22), m.add(x, d, g, S, E), m.visible = false, a.add(m);
  let C = new Ne(), A = new qe({ color: 4472892, map: _mStoneTex, roughness: 0.85, metalness: 0.14, flatShading: true }), b = new qe({ color: 1409085, roughness: 0.72, flatShading: true }), _ = new T(new En(0.4, 0), A);
  _.position.y = 0.62;
  let N = new T(new kt(0.26, 0.34, 0.2, 6), b);
  N.position.y = 0.96;
  let k = new T(new We(0.2, 0.52, 0.2), A);
  k.position.set(-0.46, 0.56, 0.12);
  let V = new T(new We(0.2, 0.52, 0.2), A);
  V.position.set(0.46, 0.56, 0.12);
  let te = new T(new We(0.28, 0.08, 0.08), n);
  te.position.set(0, 0.72, 0.36), C.add(_, N, k, V, te), C.visible = false, a.add(C);
  let q = new Ne(), H = new qe({ color: 10033947, map: _mScaleTex, roughness: 0.4, metalness: 0.38, flatShading: true }), se = new T(new Ma(0.34, 0), H);
  se.scale.set(0.85, 0.75, 1.35), se.position.y = 0.9;
  let O = new T(new Ut(0.14, 0.42, 5), H);
  O.rotation.x = Math.PI / 2, O.position.set(0, 1.02, 0.46);
  let Z = new T(new Ut(0.11, 0.65, 5), H);
  Z.rotation.x = -Math.PI / 2, Z.position.set(0, 0.85, -0.55);
  let z = new T(new We(0.18, 0.055, 0.06), n);
  z.position.set(0, 1.07, 0.48), q.add(se, O, Z, z), q.visible = false, a.add(q);
  let Y = new qe({ color: 14753096, emissive: 10424889, emissiveIntensity: 0.65, side: la, roughness: 0.45 }), $ = (fe) => {
    let Re = new Ne();
    Re.position.set(fe * 0.26, 0.92, -0.04);
    let K = new T(new We(0.55, 0.025, 0.32), Y);
    return K.position.set(fe * 0.28, 0, -0.02), K.rotation.y = -fe * 0.25, Re.add(K), Re;
  }, ie = $(-1), de = $(1);
  ie.visible = false, de.visible = false, a.add(ie, de);
  let Se = new Ne();
  Se.position.set(0, 1.65, 0);
  let W = new T(new wi(0.84, 0.11), new sa({ color: 988970, transparent: true, opacity: 0.85, side: la })), pe = new T(new wi(0.78, 0.07), new sa({ color: 16007006, side: la }));
  const applyBiomeTheme = (biomeId = "valley_dawn") => {
    let pal = _MINION_BIOME_PALETTES[biomeId] || _MINION_BIOME_PALETTES.valley_dawn;
    o.color.setHex(pal.primary); s.color.setHex(pal.trim);
    M.color.setHex(pal.imp); w.color.setHex(pal.trim);
    A.color.setHex(pal.stone); b.color.setHex(pal.trim);
    H.color.setHex(pal.primary);
    Y.color.setHex(pal.wing); Y.emissive.setHex(pal.trim);
    n.color.setHex(pal.core); n.emissive.setHex(pal.core);
  };
  return pe.position.z = 0.01, Se.add(W, pe), e.add(Se), e.visible = false, { root: e, bodyGroup: a, snakeGroup: i, impGroup: m, golemGroup: C, drakelingGroup: q, leftWingPivot: ie, rightWingPivot: de, coreMat: n, hpBarGroup: Se, hpFillMesh: pe, applyBiomeTheme, kind: "snake", active: false, hp: 6, maxHp: 6, damage: 1, life: 0, attackCooldown: 0, hitFlashTimer: 0, knockVelX: 0, knockVelZ: 0, strafeDir: Math.random() < 0.5 ? -1 : 1, chillTimer: 0, phase: 0 };
}
function OL(t, e, a, n, colorOptions = COOP_COLOR_PRESETS.player2, petId = "ember_fox") {
  let i = new Ne(), o = Am(e, a, colorOptions);
  Lm(o, a, colorOptions), Object.keys(o.weaponMeshes).forEach((f) => {
    o.weaponMeshes[f].visible = f === n;
  }), i.add(o.root);
  let petRig = Zy(e);
  jy(petRig, petId || "ember_fox");
  petRig.root.position.set(-1.1, 1.55, -0.65);
  i.add(petRig.root);
  let s = new Ne();
  s.position.set(0, 2.55, 0);
  let l = new T(new wi(1.08, 0.13), new sa({ color: 988970, transparent: true, opacity: 0.85, side: la })), c = new sa({ color: 3718648, side: la }), u = new T(new wi(1.0, 0.085), c);
  u.position.z = 0.01, s.add(l, u), i.add(s);
  let h = new sa({ color: 16007006, transparent: true, opacity: 0.78, side: la }), p = new T(new ti(0.75, 1.08, 28), h);
  return p.rotation.x = -Math.PI / 2, p.position.y = 0.12, p.visible = false, i.add(p), {
    id: t,
    root: i,
    hero: o,
    pet: petRig,
    hpBarGroup: s,
    hpFillMesh: u,
    hpFillMat: c,
    downedRing: p,
    downedMat: h,
    characterId: a,
    weaponId: n,
    petId: petId || "ember_fox",
    targetX: 0,
    targetY: 0,
    targetZ: 0,
    targetYaw: 0,
    animTime: 0,
    hitFlashTimer: 0,
    remoteActionTimer: 0,
    slashTimer: 0,
    slashMaxDur: 0.24,
    slashStartAngle: -Math.PI * 0.85,
    slashSweep: 1.65,
    pulseTimer: 0,
    pulseMaxDur: 0.48,
    pulseBaseScale: 1,
    remoteShieldTimer: 0,
    remoteShieldMaxDur: 0,
    remoteShieldHp: 0,
    remoteShieldMaxHp: 0,
    remoteShieldFlash: 0,
    remoteShieldOverride: null,
    remoteShieldOverrideTimer: 0,
    remoteBladeTempestTimer: 0,
    remoteBladeTempestTick: 0,
    remoteWitchFlightTimer: 0,
    remoteDragonFlightTimer: 0,
    remoteBowRainTimer: 0,
    remoteBowRainTick: 0,
    remoteBowRainX: 0,
    remoteBowRainZ: 0,
    remoteHammerQuakeTimer: 0,
    remoteHammerQuakeX: 0,
    remoteHammerQuakeZ: 0,
    remoteHammerQuakeDirX: 0,
    remoteHammerQuakeDirZ: 1,
    lastActionSeq: -1,
    isDuelEnemy: false
  };
}
function createArenaSealCrystal(index, x, z, isSoftwareGl = false) {
  let root = new Ne();
  let stoneTex = getCarvedStoneTexture(4);
  let goldTex = getGoldMetalTexture(4);
  let stoneMat = new qe({ color: 0x262e3d, map: stoneTex, roughness: 0.72, metalness: 0.24, flatShading: true });
  let goldMat = new qe({ color: 0xd97706, map: goldTex, roughness: 0.32, metalness: 0.78, flatShading: true });
  let crystalMat = new qe({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 1.25, roughness: 0.18, metalness: 0.2, flatShading: true });
  let ringMat = new sa({ color: 0xf43f5e, transparent: true, opacity: 0.65, side: la, depthWrite: false, blending: pm });
  let pillarBeamMat = new sa({ color: 0x38bdf8, transparent: true, opacity: 0.24, side: la, depthWrite: false, blending: pm });
  let tetherMat = new sa({ color: 0xef4444, transparent: true, opacity: 0.5, side: la, depthWrite: false, blending: pm });

  let basePlinth = new T(new kt(1.05, 1.32, 0.55, 6), stoneMat);
  basePlinth.position.y = 0.28;
  basePlinth.castShadow = !isSoftwareGl;
  let shaft = new T(new kt(0.54, 0.72, 1.85, 6), stoneMat);
  shaft.position.y = 1.4;
  shaft.castShadow = !isSoftwareGl;
  let collar = new T(new kt(0.76, 0.66, 0.26, 6), goldMat);
  collar.position.y = 2.38;
  let crystal = new T(new Ma(0.52, 0), crystalMat);
  crystal.scale.set(0.85, 1.48, 0.85);
  crystal.position.y = 3.25;
  // Chapter 2 Crater Valve wheel (reused on pooled seal pedestal, zero extra draw calls when hidden)
  let valveWheel = new Ne();
  valveWheel.position.y = 2.66;
  let wheelRim = new T(new ln(0.76, 0.1, 6, 12), goldMat);
  wheelRim.rotation.x = Math.PI / 2;
  let spokeA = new T(new We(1.48, 0.1, 0.12), stoneMat);
  let spokeB = new T(new We(0.12, 0.1, 1.48), stoneMat);
  valveWheel.add(wheelRim, spokeA, spokeB);
  valveWheel.visible = false;
  let ring = new T(new ti(1.65, 2.35, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  let skyBeam = new T(new kt(0.28, 0.55, 14, 8, 1, true), pillarBeamMat);
  skyBeam.position.y = 7.6;
  skyBeam.visible = false;
  // Energy tether beam linking seal/valve to the active Boss (cylinder along local Y to match d8=(0,1,0))
  let tetherGeo = new kt(0.11, 0.11, 1, 6, 1, true);
  let tetherMesh = new T(tetherGeo, tetherMat);
  tetherMesh.visible = false;

  root.add(basePlinth, shaft, collar, crystal, valveWheel, ring, skyBeam);
  root.position.set(x, Vt(x, z), z);
  root.visible = false;

  const seal = {
    id: index,
    x,
    z,
    root,
    crystal,
    crystalMat,
    stoneMat,
    goldMat,
    valveWheel,
    theme: "dragon_seal",
    ring,
    runeRing: ring,
    ringMat,
    skyBeam,
    pillarBeamMat,
    tetherMesh,
    tetherMat,
    lit: false,
    chargeProgress: 0,
    setTheme(mode = "dragon_seal") {
      this.theme = mode === "crater_valve" ? "crater_valve" : mode === "tide_beacon" ? "tide_beacon" : mode === "glacier_crystal" ? "glacier_crystal" : mode === "wind_tower" ? "wind_tower" : "dragon_seal";
      let isValve = this.theme === "crater_valve";
      let isBeacon = this.theme === "tide_beacon";
      let isCrystal = this.theme === "glacier_crystal";
      let isTower = this.theme === "wind_tower";
      this.valveWheel.visible = isValve || isBeacon || isTower;
      this.stoneMat.color.setHex(isValve ? 0x1c1917 : isBeacon ? 0x1b4557 : isCrystal ? 0x1e3a5f : isTower ? 0x334155 : 0x262e3d);
      this.goldMat.color.setHex(isValve ? 0xb45309 : isBeacon ? 0xeab308 : isCrystal ? 0x7dd3fc : isTower ? 0xfbbf24 : 0xd97706);
      this.crystal.scale.set(isValve ? 0.96 : isBeacon ? 1.02 : isCrystal ? 1.08 : isTower ? 1.1 : 0.85, isValve ? 1.15 : isBeacon ? 1.66 : isCrystal ? 1.78 : isTower ? 1.84 : 1.48, isValve ? 0.96 : isBeacon ? 1.02 : isCrystal ? 1.08 : isTower ? 1.1 : 0.85);
      this.crystal.position.y = isValve ? 3.35 : isBeacon ? 3.45 : isCrystal ? 3.55 : isTower ? 3.6 : 3.25;
      this.setLit(this.lit);
    },
    setLit(isLit) {
      this.lit = Boolean(isLit);
      let isValve = this.theme === "crater_valve";
      let isBeacon = this.theme === "tide_beacon";
      let isCrystal = this.theme === "glacier_crystal";
      let isTower = this.theme === "wind_tower";
      if (this.lit) {
        this.crystalMat.color.setHex(isTower ? 0x38bdf8 : isValve || isBeacon || isCrystal ? 0x34d399 : 0x67e8f9);
        this.crystalMat.emissive.setHex(isTower ? 0xfbbf24 : isBeacon || isCrystal ? 0x22d3ee : 0x06b6d4);
        this.crystalMat.emissiveIntensity = isTower || isBeacon || isCrystal ? 2.35 : 2.15;
        this.ringMat.color.setHex(isTower ? 0x38bdf8 : isValve || isBeacon || isCrystal ? 0x22d3ee : 0x38bdf8);
        this.ringMat.opacity = 0.86;
        this.pillarBeamMat.color.setHex(isTower ? 0xfbbf24 : isValve || isBeacon || isCrystal ? 0x22d3ee : 0x38bdf8);
        this.tetherMat.color.setHex(isTower ? 0x38bdf8 : isValve || isBeacon || isCrystal ? 0x22d3ee : 0x38bdf8);
        this.tetherMat.opacity = 0.78;
        this.skyBeam.visible = true;
      } else {
        this.crystalMat.color.setHex(isValve ? 0xf97316 : isBeacon ? 0xfbbf24 : isTower ? 0xf43f5e : isCrystal ? 0xf43f5e : 0xf43f5e);
        this.crystalMat.emissive.setHex(isValve ? 0xea580c : isBeacon ? 0xf97316 : isTower ? 0xf97316 : isCrystal ? 0xe11d48 : 0xbe123c);
        this.crystalMat.emissiveIntensity = isValve || isBeacon || isCrystal || isTower ? 1.75 : 1.2;
        this.ringMat.color.setHex(isValve ? 0xf97316 : isBeacon ? 0xfb923c : isTower ? 0xf43f5e : isCrystal ? 0xf43f5e : 0xf43f5e);
        this.ringMat.opacity = isValve || isBeacon || isCrystal || isTower ? 0.8 : 0.62;
        this.tetherMat.color.setHex(isValve ? 0xf97316 : isBeacon ? 0xf59e0b : isTower ? 0xf43f5e : isCrystal ? 0xf43f5e : 0xef4444);
        this.tetherMat.opacity = isValve || isBeacon || isCrystal || isTower ? 0.62 : 0.45;
        this.skyBeam.visible = false;
      }
    }
  };
  return seal;
}

function createDragonEggPickup(isSoftwareGl = false) {
  let root = new Ne();
  let scaleTex = getDragonScaleTexture(4);
  let goldTex = getGoldMetalTexture(4);
  let nestMat = new qe({ color: 0x334155, map: getCarvedStoneTexture(4), roughness: 0.8, metalness: 0.2, flatShading: true });
  let eggMat = new qe({ color: 0x991b1b, map: scaleTex, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.28, metalness: 0.42, flatShading: true });
  let veinMat = new qe({ color: 0xfde047, map: goldTex, emissive: 0xf59e0b, emissiveIntensity: 1.5, roughness: 0.18, metalness: 0.6, flatShading: true });
  let ringMat = new sa({ color: 0xfbbf24, transparent: true, opacity: 0.82, side: la, depthWrite: false, blending: pm });
  let beaconMat = new sa({ color: 0xfde047, transparent: true, opacity: 0.26, side: la, depthWrite: false, blending: pm });

  let nest = new T(new ln(0.95, 0.22, 7, 14), nestMat);
  nest.rotation.x = Math.PI / 2;
  nest.position.y = 0.22;
  let eggGroup = new Ne();
  eggGroup.position.y = 1.15;
  let eggBody = new T(new sm(0.58, 1), eggMat);
  eggBody.scale.set(0.86, 1.24, 0.86);
  eggBody.castShadow = !isSoftwareGl;
  let eggBand = new T(new ln(0.46, 0.045, 6, 12), veinMat);
  eggBand.rotation.x = Math.PI / 2.3;
  let eggCrown = new T(new Ma(0.18, 0), veinMat);
  eggCrown.position.y = 0.72;
  eggGroup.add(eggBody, eggBand, eggCrown);

  let groundRing = new T(new ti(1.35, 1.95, 24), ringMat);
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.08;
  let beacon = new T(new kt(0.26, 0.72, 16, 8, 1, true), beaconMat);
  beacon.position.y = 8.4;

  root.add(nest, eggGroup, groundRing, beacon);
  root.visible = false;
  return { root, eggGroup, groundRing, ringMesh: groundRing, ringMat, beacon, beaconMat, spawned: false, collected: false, x: 0, z: 0 };
}

let _coopFxShared = null;
function _getCoopFxShared() {
  if (_coopFxShared) return _coopFxShared;
  _coopFxShared = {
    tornadoCoreGeo: _markShared(new kt(1.65, 0.45, 7.6, 12, 1, true)),
    tornadoOuterGeo: _markShared(new kt(2.85, 0.95, 6.8, 14, 1, true)),
    tornadoRingGeos: [0, 1, 2, 3].map((idx) => _markShared(new ln(0.95 + idx * 0.48, 0.1, 6, 20))),
    tornadoBaseGeo: _markShared(new ti(2.1, 4.2, 24)),
    vortexCoreGeo: _markShared(new sm(0.75, 0)),
    vortexOuterRingGeo: _markShared(new ln(2.2, 0.12, 6, 24)),
    vortexInnerRingGeo: _markShared(new ln(1.35, 0.09, 6, 20)),
    vortexGroundGeo: _markShared(new ti(1.4, 3.2, 24)),
    reviveOuterRingGeo: _markShared(new ti(3.26, 3.62, 36)),
    reviveInnerAuraGeo: _markShared(new Es(3.26, 32)),
    reviveFillDiscGeo: _markShared(new Es(3.24, 32)),
    reviveProgressRingGeo: _markShared(new ti(0.9, 1.0, 32)),
    reviveBeaconGeo: _markShared(new kt(1.05, 1.42, 3.6, 14, 1, true)),
    reviveCrossBarHGeo: _markShared(new We(0.78, 0.2, 0.16)),
    reviveCrossBarVGeo: _markShared(new We(0.2, 0.78, 0.16))
  };
  return _coopFxShared;
}

function createFireTornadoVisual() {
  let sh = _getCoopFxShared();
  let root = new Ne();
  let coreMat = new sa({ color: 0xfef08a, transparent: true, opacity: 0.72, side: la, depthWrite: false, blending: pm });
  let outerMat = new sa({ color: 0xf97316, transparent: true, opacity: 0.56, side: la, depthWrite: false, blending: pm });
  let ringMat = new sa({ color: 0xef4444, transparent: true, opacity: 0.85, side: la, depthWrite: false, blending: pm });
  let core = new T(sh.tornadoCoreGeo, coreMat);
  core.position.y = 3.8;
  let outer = new T(sh.tornadoOuterGeo, outerMat);
  outer.position.y = 3.5;
  let rings = [];
  for (let i = 0; i < sh.tornadoRingGeos.length; i++) {
    let rm = new T(sh.tornadoRingGeos[i], ringMat);
    rm.rotation.x = Math.PI / 2 + (i % 2 === 0 ? 0.18 : -0.18);
    rm.position.y = 0.75 + i * 1.65;
    root.add(rm);
    rings.push(rm);
  }
  let baseRing = new T(sh.tornadoBaseGeo, outerMat);
  baseRing.rotation.x = -Math.PI / 2;
  baseRing.position.y = 0.08;
  root.add(core, outer, baseRing);
  root.visible = false;
  return { root, core, outer, rings, baseRing };
}

function createAbyssVortexVisual() {
  let sh = _getCoopFxShared();
  let root = new Ne();
  let coreMat = new sa({ color: 0x0f0720, transparent: true, opacity: 0.92, depthWrite: false });
  let outerMat = new sa({ color: 0xe11d48, transparent: true, opacity: 0.85, side: la, depthWrite: false, blending: pm });
  let innerMat = new sa({ color: 0xa855f7, transparent: true, opacity: 0.82, side: la, depthWrite: false, blending: pm });
  let core = new T(sh.vortexCoreGeo, coreMat);
  let ringA = new T(sh.vortexOuterRingGeo, outerMat);
  ringA.rotation.x = Math.PI * 0.42;
  let ringB = new T(sh.vortexInnerRingGeo, innerMat);
  ringB.rotation.x = -Math.PI * 0.38;
  let groundRing = new T(sh.vortexGroundGeo, outerMat);
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = -1.28;
  root.add(core, ringA, ringB, groundRing);
  root.visible = false;
  return { root, core, ringA, ringB, groundRing };
}

function createReviveHealCircle() {
  let sh = _getCoopFxShared();
  let root = new Ne();
  let outerMat = new sa({ color: 0xfb7185, transparent: true, opacity: 0.88, side: la, depthWrite: false, blending: pm });
  let auraMat = new sa({ color: 0xf43f5e, transparent: true, opacity: 0.16, side: la, depthWrite: false, blending: pm });
  let fillMat = new sa({ color: 0x10b981, transparent: true, opacity: 0.32, side: la, depthWrite: false, blending: pm });
  let progRingMat = new sa({ color: 0x6ee7b7, transparent: true, opacity: 0.94, side: la, depthWrite: false, blending: pm });
  let beaconMat = new sa({ color: 0xfb7185, transparent: true, opacity: 0.12, side: la, depthWrite: false, blending: pm });
  let crossMat = new sa({ color: 0x6ee7b7, transparent: true, opacity: 0.92, depthWrite: false });

  let outerRing = new T(sh.reviveOuterRingGeo, outerMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.08;

  let innerAura = new T(sh.reviveInnerAuraGeo, auraMat);
  innerAura.rotation.x = -Math.PI / 2;
  innerAura.position.y = 0.05;

  let fillDisc = new T(sh.reviveFillDiscGeo, fillMat);
  fillDisc.rotation.x = -Math.PI / 2;
  fillDisc.position.y = 0.07;
  fillDisc.scale.setScalar(0.05);

  let progressRing = new T(sh.reviveProgressRingGeo, progRingMat);
  progressRing.rotation.x = -Math.PI / 2;
  progressRing.position.y = 0.095;
  progressRing.scale.setScalar(0.25);

  let beacon = new T(sh.reviveBeaconGeo, beaconMat);
  beacon.position.y = 1.85;

  let crossGroup = new Ne();
  crossGroup.position.y = 2.1;
  crossGroup.add(new T(sh.reviveCrossBarHGeo, crossMat), new T(sh.reviveCrossBarVGeo, crossMat));

  root.add(outerRing, innerAura, fillDisc, progressRing, beacon, crossGroup);
  root.visible = false;
  return {
    root,
    outerRing,
    outerMat,
    innerAura,
    auraMat,
    fillDisc,
    fillMat,
    progressRing,
    progRingMat,
    beacon,
    beaconMat,
    crossGroup,
    crossMat
  };
}

function resetArrowSharedResources() {
  _arrowShared = null;
  _sentinelShared = null;
  _coopFxShared = null;
}
export {
  Am,
  HL,
  IL,
  LL,
  Lm,
  NL,
  OL,
  PL,
  UL,
  Zy,
  Lm as applyHeroSkin,
  jy as applyPetSkin,
  createAbyssVortexVisual,
  createArenaSealCrystal,
  UL as createArrow,
  kL as createBatSummon,
  createDragonEggPickup,
  IL as createDragonSummon,
  NL as createEnemyEntity,
  zL as createFireTornado,
  createFireTornadoVisual,
  LL as createGolemSummon,
  Am as createHeroModel,
  Zy as createPetModel,
  OL as createRemotePlayer,
  createReviveHealCircle,
  PL as createRideDragon,
  HL as createSkeletonSummon,
  jy,
  kL,
  resetArrowSharedResources,
  zL
};
