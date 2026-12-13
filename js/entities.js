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
  e.add(a);
  let n = new qe({ color: 8330525, roughness: 0.44, metalness: 0.32 }), i = new qe({ color: 14251782, roughness: 0.52, metalness: 0.25 }), o = new qe({ color: 1976635, roughness: 0.28, metalness: 0.72 }), s = new qe({ color: 14427686, emissive: 8330525, emissiveIntensity: 0.35, roughness: 0.68, metalness: 0.08, side: la }), l = new qe({ color: 16707722, emissive: 16347926, emissiveIntensity: 1.7, roughness: 0.15, metalness: 0.1 }), c = new qe({ color: 4528643, roughness: 0.78, metalness: 0.1 }), u = new T(new kt(0.46, 0.56, 2.05, 10), n);
  u.rotation.x = Math.PI / 2, u.position.set(0, 0.22, 0), u.castShadow = !t, a.add(u);
  let h = new T(new We(0.58, 0.22, 1.72), i);
  h.position.set(0, -0.14, 0.05), a.add(h);
  let p = new Ut(0.085, 0.28, 5);
  for (let ie = 0; ie < 4; ie++) {
    let de = new T(p, o);
    de.position.set(0, 0.74, 0.6 - ie * 0.44), de.rotation.x = -0.35, a.add(de);
  }
  let f = new T(new We(0.68, 0.14, 0.72), c);
  f.position.set(0, 0.62, 0.05), a.add(f);
  let m = new T(new We(0.72, 0.08, 0.14), i);
  m.position.set(0, 0.68, 0.36), a.add(m);
  let M = new Ne();
  M.position.set(0, 0.42, 0.88), a.add(M);
  let w = new T(new kt(0.24, 0.36, 1.05, 8), n);
  w.position.set(0, 0.38, 0.32), w.rotation.x = 0.62, w.castShadow = !t, M.add(w);
  let x = new Ne();
  x.position.set(0, 0.84, 0.66), M.add(x);
  let d = new T(new We(0.46, 0.34, 0.72), n);
  d.position.set(0, 0.06, 0.22), d.castShadow = !t, x.add(d);
  let g = new T(new We(0.32, 0.22, 0.5), n);
  g.position.set(0, 0.02, 0.64), x.add(g);
  let S = new Ma(0.065, 0), E = new T(S, l);
  E.position.set(-0.21, 0.14, 0.42);
  let C = new T(S, l);
  C.position.set(0.21, 0.14, 0.42), x.add(E, C);
  let A = new Ut(0.085, 0.68, 6), b = new T(A, o);
  b.position.set(-0.2, 0.34, -0.14), b.rotation.x = -0.95, b.rotation.z = 0.25;
  let _ = new T(A, o);
  _.position.set(0.2, 0.34, -0.14), _.rotation.x = -0.95, _.rotation.z = -0.25, x.add(b, _);
  let N = new Ne();
  N.position.set(0, -0.06, 0.15);
  let k = new T(new We(0.28, 0.12, 0.62), i);
  k.position.set(0, -0.05, 0.35);
  let V = new T(new Ma(0.11, 0), l);
  V.position.set(0, 0.04, 0.42), N.add(k, V), x.add(N);
  let te = (ie) => {
    let de = new Ne();
    de.position.set(ie * 0.44, 0.52, 0.32);
    let Se = new T(new We(1.45, 0.1, 0.14), o);
    Se.position.set(ie * 0.72, 0.12, 0), Se.rotation.z = ie * 0.14, Se.castShadow = !t, de.add(Se);
    let W = new T(new We(1.35, 0.08, 0.12), o);
    W.position.set(ie * 1.92, 0.05, -0.24), W.rotation.z = -ie * 0.18, W.rotation.y = ie * 0.34, W.castShadow = !t, de.add(W);
    let pe = new T(new We(1.42, 0.03, 1.15), s);
    pe.position.set(ie * 0.72, 0.06, -0.52), pe.rotation.z = ie * 0.12, de.add(pe);
    let fe = new T(new We(1.32, 0.03, 0.96), s);
    return fe.position.set(ie * 1.88, -0.02, -0.68), fe.rotation.z = -ie * 0.16, fe.rotation.y = ie * 0.34, de.add(fe), de;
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
  let Y = new sa({ color: 16347926, transparent: true, opacity: 0.72, side: la, depthWrite: false }), $ = new T(new Ut(0.95, 3.6, 12, 1, true), Y);
  return $.rotation.x = -Math.PI / 2, $.position.set(0, -0.02, 2.55), $.visible = false, x.add($), { root: e, bodyGroup: a, neckGroup: M, headGroup: x, jawPivot: N, leftWingPivot: q, rightWingPivot: H, tailGroup: se, emberLight: z, breathConeMesh: $, breathConeMat: Y };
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
function Zy(t, e = "ember_fox") {
  let a = di[e] || di.ember_fox, n = new Ne(), i = new Ne();
  n.add(i);
  let _scaleTex = getDragonScaleTexture(4);
  let o = new qe({ color: a.bodyColor, roughness: 0.45, metalness: 0.35, flatShading: true }), s = new qe({ color: a.coreColor, emissive: a.coreColor, emissiveIntensity: 1.25, roughness: 0.2, metalness: 0.15, flatShading: true }), l = new qe({ color: 16498468, roughness: 0.25, metalness: 0.85, flatShading: true }), c = new qe({ color: 3868516, emissive: 8917815, emissiveIntensity: 0.45, roughness: 0.55, metalness: 0.15, side: la }), u = new qe({ color: 16708338, emissive: 16622767, emissiveIntensity: 0.4, roughness: 0.2 }), h = new T(new En(0.24, 0), o);
  h.castShadow = !t, i.add(h);
  let p = new T(new Ma(0.11, 0), s);
  p.position.set(0, 0.04, 0.2), i.add(p);
  let f = new We(0.28, 0.05, 0.17), m = new Ne();
  m.position.set(-0.22, 0.06, 0);
  let M = new T(f, s);
  M.position.x = -0.15, m.add(M), m.visible = e !== "shadow_bat" && e !== "baby_dragon", i.add(m);
  let w = new Ne();
  w.position.set(0.22, 0.06, 0);
  let x = new T(f, s);
  x.position.x = 0.15, w.add(x), w.visible = e !== "shadow_bat" && e !== "baby_dragon", i.add(w);
  let d = new T(new ln(0.36, 0.02, 8, 24), l);
  d.rotation.x = Math.PI / 2, i.add(d);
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

  return { root: n, bodyGroup: i, leftWingPivot: m, rightWingPivot: w, batLeftWingPivot: ee, batRightWingPivot: Wt, dragonLeftWingPivot, dragonRightWingPivot, haloRing: d, bodyMat: o, coreMat: s, foxPartsGroup: g, owlPartsGroup: N, wispPartsGroup: z, batPartsGroup: ie, dragonPartsGroup };
}
function jy(t, e) {
  let a = di[e] || di.ember_fox;
  t.bodyMat.color.setHex(a.bodyColor), t.coreMat.color.setHex(a.coreColor), t.coreMat.emissive.setHex(a.coreColor);
  let n = e === "shadow_bat";
  let isDr = e === "baby_dragon";
  t.leftWingPivot.visible = !n && !isDr, t.rightWingPivot.visible = !n && !isDr, t.foxPartsGroup.visible = e === "ember_fox", t.owlPartsGroup.visible = e === "frost_owl", t.wispPartsGroup.visible = e === "emerald_wisp", t.batPartsGroup.visible = n;
  if (t.dragonPartsGroup) t.dragonPartsGroup.visible = isDr;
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
    };
  }
  return _sentinelShared;
}
function NL(t, e, a, n, i = false, o = 4, s = i ? "boss" : "sentinel", l = "standard", c) {
  let sh = _getSentinelShared();
  let u = new Ne(), h = Vt(t, e);
  if (u.position.set(t, h, e), s === "boss") {
    let de = l === "sky_architect" ? 1.92 : l === "ice_wyrm" ? 1.76 : l === "forest_giant" ? 1.78 : l === "demon_dragon" ? 1.72 : l === "ice_yeti" ? 1.7 : l === "demon_guardian" ? 1.62 : l === "aether_valkyrie" ? 1.58 : l === "serpent_demon" ? 1.56 : 1.52;
    u.scale.setScalar(de);
  } else s === "juggernaut" ? u.scale.setScalar(1.24) : s === "storm_wisp" && u.scale.setScalar(0.98);
  let p = new Ne();
  u.add(p);
  // Stylized Low-Poly Arcane Ruin palette (obsidian stone + weathered bronze/rune trim + vibrant glowing core)
  let f = s === "pyromancer" ? 0x331d2c : s === "juggernaut" ? 0x262933 : s === "storm_wisp" ? 0x16243b : 0x1e2532;
  let m = s === "pyromancer" ? 0xd97706 : s === "juggernaut" ? 0xb45309 : s === "storm_wisp" ? 0x0284c7 : 0x64748b;
  let M = s === "pyromancer" ? 0xfb923c : s === "juggernaut" ? 0xf59e0b : s === "storm_wisp" ? 0x22d3ee : 0xf43f5e;
  s === "boss" && (l === "demon_guardian" ? (f = 2755092, m = 10033947, M = 16007006) : l === "twin_golem" ? c === "right" ? (f = 1977641, m = 1096065, M = 3462041) : (f = 3875353, m = 14251782, M = 16096779) : l === "serpent_demon" ? (f = 1189408, m = 8266446, M = 1096065) : l === "forest_giant" ? (f = 2694420, m = 1467700, M = 4906624) : l === "demon_dragon" ? (f = 2360588, m = 12131356, M = 16498468) : l === "ice_yeti" ? (f = 1981023, m = 9684477, M = 3718648) : l === "frost_queen" ? (f = 1973067, m = 6809849, M = 12248829) : l === "ice_wyrm" ? (f = 805486, m = 3718648, M = 14742270) : l === "aether_valkyrie" ? (f = 3868516, m = 15381256, M = 15235577) : l === "sky_architect" ? (f = 1973067, m = 16498468, M = 12616956) : (f = 0x291d2e, m = 0xd97706, M = 0xfbbf24));
  let _sentStoneTex = getCarvedStoneTexture(4), _sentGoldTex = getGoldMetalTexture(4), _sentArmorTex = getArmorPlateTexture(4), _sentScaleTex = getDragonScaleTexture(4);
  let w = new qe({ color: f, map: s === "juggernaut" ? _sentArmorTex : l === "demon_dragon" || l === "serpent_demon" || l === "ice_wyrm" ? _sentScaleTex : _sentStoneTex, roughness: s === "storm_wisp" || l === "frost_queen" || l === "ice_wyrm" ? 0.34 : s === "juggernaut" ? 0.42 : 0.64, metalness: s === "juggernaut" || l === "aether_valkyrie" || l === "sky_architect" ? 0.68 : 0.42, flatShading: true });
  let x = new qe({ color: m, map: s === "juggernaut" ? _sentArmorTex : _sentGoldTex, roughness: s === "sentinel" || l === "forest_giant" || l === "twin_golem" ? 0.42 : 0.3, metalness: s === "sentinel" || l === "forest_giant" ? 0.62 : 0.76, flatShading: true });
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
  if (s === "pyromancer") {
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
  let canFly = s === "boss" && (l === "demon_dragon" || l === "ice_wyrm");
  return ie.rotation.x = -Math.PI / 2, ie.position.y = 0.11, ie.visible = false, u.add(ie), { root: u, body: p, pauldronRing: g, orbitRingMesh, orbitShards, coreEyeGroup, ringGlowMat, visorMat: d, coreMat: w, hpBarGroup: se, hpFillMesh: z, telegraphMesh: ie, telegraphMat: $, flightShadowMesh, flightShadowMat, archetype: s, bossVariant: l, baseCoreColor: f, baseVisorColor: M, wingLeftPivot: S, wingRightPivot: E, tailPivot: C, armLeftPivot: A, armRightPivot: b, legLeftPivot: _, legRightPivot: N, jawPivot: k, isBoss: i, canFly, flightState: "ground", flightY: 0, flightTimer: 6.2, orbitAngle: 0, swoopStartX: 0, swoopStartZ: 0, swoopTargetX: 0, swoopTargetZ: 0, swoopProgress: 0, enraged: false, strafeDir: Math.random() < 0.5 ? -1 : 1, hp: o, maxHp: o, defeated: false, respawnTimer: 0, hitFlashTimer: 0, knockVelX: 0, knockVelZ: 0, chargeVelX: 0, chargeVelZ: 0, chargeTimer: 0, homeX: t, homeZ: e, patrolAngle: a, stunTimer: 0, chillTimer: 0, attackCooldown: 0, skillCooldown: 1.6 + Math.random() * 1.6, castingTimer: 0, castingDuration: 0, pendingSkill: null, pendingTargetX: 0, pendingTargetZ: 0, skillCounter: 0, meleeWindupTimer: 0, meleeWindupDuration: i ? 0.4 : 0.34, pendingMelee: false };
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
  return pe.position.z = 0.01, Se.add(W, pe), e.add(Se), e.visible = false, { root: e, bodyGroup: a, snakeGroup: i, impGroup: m, golemGroup: C, drakelingGroup: q, leftWingPivot: ie, rightWingPivot: de, coreMat: n, hpBarGroup: Se, hpFillMesh: pe, kind: "snake", active: false, hp: 6, maxHp: 6, damage: 1, life: 0, attackCooldown: 0, hitFlashTimer: 0, knockVelX: 0, knockVelZ: 0, strafeDir: Math.random() < 0.5 ? -1 : 1, chillTimer: 0, phase: 0 };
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
  let ring = new T(new ti(1.65, 2.35, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;
  let skyBeam = new T(new kt(0.28, 0.55, 14, 8, 1, true), pillarBeamMat);
  skyBeam.position.y = 7.6;
  skyBeam.visible = false;
  // Energy tether beam linking seal to the Demon Dragon (cylinder along local Y to match d8=(0,1,0))
  let tetherGeo = new kt(0.11, 0.11, 1, 6, 1, true);
  let tetherMesh = new T(tetherGeo, tetherMat);
  tetherMesh.visible = false;

  root.add(basePlinth, shaft, collar, crystal, ring, skyBeam);
  root.position.set(x, Vt(x, z), z);
  root.visible = false;

  const seal = {
    id: index,
    x,
    z,
    root,
    crystal,
    crystalMat,
    ring,
    runeRing: ring,
    ringMat,
    skyBeam,
    pillarBeamMat,
    tetherMesh,
    tetherMat,
    lit: false,
    chargeProgress: 0,
    setLit(isLit) {
      this.lit = Boolean(isLit);
      if (this.lit) {
        this.crystalMat.color.setHex(0x67e8f9);
        this.crystalMat.emissive.setHex(0x06b6d4);
        this.crystalMat.emissiveIntensity = 2.1;
        this.ringMat.color.setHex(0x38bdf8);
        this.ringMat.opacity = 0.82;
        this.tetherMat.color.setHex(0x38bdf8);
        this.tetherMat.opacity = 0.72;
        this.skyBeam.visible = true;
      } else {
        this.crystalMat.color.setHex(0xf43f5e);
        this.crystalMat.emissive.setHex(0xbe123c);
        this.crystalMat.emissiveIntensity = 1.2;
        this.ringMat.color.setHex(0xf43f5e);
        this.ringMat.opacity = 0.62;
        this.tetherMat.color.setHex(0xef4444);
        this.tetherMat.opacity = 0.45;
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

function resetArrowSharedResources() {
  _arrowShared = null;
  _sentinelShared = null;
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
  createArenaSealCrystal,
  UL as createArrow,
  kL as createBatSummon,
  createDragonEggPickup,
  IL as createDragonSummon,
  NL as createEnemyEntity,
  zL as createFireTornado,
  LL as createGolemSummon,
  Am as createHeroModel,
  Zy as createPetModel,
  OL as createRemotePlayer,
  PL as createRideDragon,
  HL as createSkeletonSummon,
  jy,
  kL,
  resetArrowSharedResources,
  zL
};
