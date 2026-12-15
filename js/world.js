import * as THREE from "three";
const {
  BackSide: Ii,
  DoubleSide: la,
  RepeatWrapping: Qu,
  SRGBColorSpace: ci,
  MathUtils: St,
  Vector3: Ee,
  Object3D: Si,
  Group: Ne,
  Color: da,
  BufferAttribute: bs,
  BufferGeometry: xo,
  Float32BufferAttribute: an,
  Mesh: T,
  MeshBasicMaterial: sa,
  InstancedMesh: ui,
  CanvasTexture: $u,
  BoxGeometry: We,
  CylinderGeometry: kt,
  ConeGeometry: Ut,
  CircleGeometry: Es,
  DodecahedronGeometry: En,
  OctahedronGeometry: Ma,
  RingGeometry: ti,
  PlaneGeometry: wi,
  SphereGeometry: Ss,
  TorusGeometry: ln,
  ShaderMaterial: Xs,
  MeshStandardMaterial: qe,
  MeshPhysicalMaterial: Ho,
  TextureLoader: _TexLoader
} = THREE;
var $B = [{ id: 0, name: "Relik Fajar Utara", x: 0, z: -34, colorHex: "#f59e0b" }, { id: 1, name: "Relik Sungai Timur", x: 36, z: -12, colorHex: "#10b981" }, { id: 2, name: "Relik Jurang Barat", x: -38, z: -10, colorHex: "#06b6d4" }, { id: 3, name: "Relik Menara Selatan", x: 22, z: 38, colorHex: "#a855f7" }, { id: 4, name: "Relik Lembah Barat Daya", x: -30, z: 34, colorHex: "#f43f5e" }, { id: 5, name: "Relik Altar Timur Laut", x: 34, z: -36, colorHex: "#eab308" }, { id: 6, name: "Relik Tebing Barat Laut", x: -42, z: -40, colorHex: "#ec4899" }, { id: 7, name: "Relik Puncak Tenggara", x: 42, z: 36, colorHex: "#6366f1" }], m8 = [{ id: 0, name: "Relik Kabut Utara", x: 0, z: -35, colorHex: "#f97316" }, { id: 1, name: "Relik Rimba Timur", x: 36, z: -10, colorHex: "#fb923c" }, { id: 2, name: "Relik Kawah Barat", x: -37, z: -12, colorHex: "#f59e0b" }, { id: 3, name: "Relik Altar Bara", x: 24, z: 36, colorHex: "#ef4444" }, { id: 4, name: "Relik Akar Purba", x: -29, z: 34, colorHex: "#84cc16" }, { id: 5, name: "Relik Tebing Magma", x: 34, z: -35, colorHex: "#fbbf24" }, { id: 6, name: "Relik Lembah Abu", x: -40, z: -38, colorHex: "#ea580c" }, { id: 7, name: "Relik Puncak Kawah", x: 40, z: 34, colorHex: "#f43f5e" }], c8 = [{ id: 0, name: "Relik Karang Utara", x: 0, z: -35, colorHex: "#06b6d4" }, { id: 1, name: "Relik Arus Timur", x: 37, z: -11, colorHex: "#22d3ee" }, { id: 2, name: "Relik Palung Barat", x: -37, z: -11, colorHex: "#38bdf8" }, { id: 3, name: "Relik Atol Selatan", x: 23, z: 37, colorHex: "#14b8a6" }, { id: 4, name: "Relik Terumbu Mutiara", x: -30, z: 33, colorHex: "#f472b6" }, { id: 5, name: "Relik Pusaran Badai", x: 35, z: -35, colorHex: "#0ea5e9" }, { id: 6, name: "Relik Mercusuar Kuno", x: -40, z: -37, colorHex: "#67e8f9" }, { id: 7, name: "Relik Takhta Baruna", x: 40, z: 34, colorHex: "#2dd4bf" }], e8 = [{ id: 0, name: "Relik Kristal Salju Utara", x: 0, z: -36, colorHex: "#38bdf8" }, { id: 1, name: "Relik Danau Beku Timur", x: 38, z: -8, colorHex: "#67e8f9" }, { id: 2, name: "Relik Gua Es Barat", x: -38, z: -12, colorHex: "#818cf8" }, { id: 3, name: "Relik Menara Gletser", x: 24, z: 36, colorHex: "#bae6fd" }, { id: 4, name: "Relik Puncak Badai", x: -28, z: 34, colorHex: "#06b6d4" }, { id: 5, name: "Relik Altar Embun Beku", x: 36, z: -34, colorHex: "#a5f3fc" }, { id: 6, name: "Relik Jurang Es Abadi", x: -40, z: -36, colorHex: "#60a5fa" }, { id: 7, name: "Relik Tahta Salju", x: 40, z: 32, colorHex: "#c084fc" }], t8 = [{ id: 0, name: "Relik Aether Utara", x: 0, z: -36, colorHex: "#c084fc" }, { id: 1, name: "Relik Pulau Sayap Timur", x: 36, z: 0, colorHex: "#f59e0b" }, { id: 2, name: "Relik Pulau Cahaya Barat", x: -36, z: 0, colorHex: "#38bdf8" }, { id: 3, name: "Relik Menara Awan Selatan", x: 0, z: 36, colorHex: "#e879f9" }, { id: 4, name: "Relik Teras Barat Daya", x: -28, z: 28, colorHex: "#fbbf24" }, { id: 5, name: "Relik Teras Timur Laut", x: 28, z: -28, colorHex: "#22d3ee" }, { id: 6, name: "Relik Teras Barat Laut", x: -28, z: -28, colorHex: "#a855f7" }, { id: 7, name: "Relik Teras Tenggara", x: 28, z: 28, colorHex: "#f472b6" }];
function rd(t) {
  return t === "frost_peaks" ? e8 : t === "sky_throne" ? t8 : t === "mist_crater" ? m8 : t === "coral_maelstrom" ? c8 : $B;
}
var a8 = [{ x: 22.8, z: -7.6, yaw: Math.atan2(36, -12) }, { x: 17.3, z: -18.3, yaw: Math.atan2(34, -36) }, { x: 12.2, z: 21.1, yaw: Math.atan2(22, 38) }], Rm = [{ id: "center", x: 0, z: 0, radius: 17.5, y: 0.4 }, { id: "north", x: 0, z: -36, radius: 13.5, y: 1.4 }, { id: "east", x: 36, z: 0, radius: 13.5, y: 1 }, { id: "west", x: -36, z: 0, radius: 13.5, y: 1 }, { id: "south", x: 0, z: 36, radius: 13.5, y: 1.2 }, { id: "nw", x: -28, z: -28, radius: 11.5, y: 1.8 }, { id: "ne", x: 28, z: -28, radius: 11.5, y: 1.8 }, { id: "sw", x: -28, z: 28, radius: 11.5, y: 1.5 }, { id: "se", x: 28, z: 28, radius: 11.5, y: 1.5 }], cS = [{ x1: 0, z1: -15, y1: 0.4, x2: 0, z2: -24, y2: 1.4, halfWidth: 2.8 }, { x1: 15, z1: 0, y1: 0.4, x2: 24, z2: 0, y2: 1, halfWidth: 2.8 }, { x1: -15, z1: 0, y1: 0.4, x2: -24, z2: 0, y2: 1, halfWidth: 2.8 }, { x1: 0, z1: 15, y1: 0.4, x2: 0, z2: 24, y2: 1.2, halfWidth: 2.8 }, { x1: -11, z1: -11, y1: 0.4, x2: -20, z2: -20, y2: 1.8, halfWidth: 2.5 }, { x1: 11, z1: -11, y1: 0.4, x2: 20, z2: -20, y2: 1.8, halfWidth: 2.5 }, { x1: -11, z1: 11, y1: 0.4, x2: -20, z2: 20, y2: 1.5, halfWidth: 2.5 }, { x1: 11, z1: 11, y1: 0.4, x2: 20, z2: 20, y2: 1.5, halfWidth: 2.5 }, { x1: -10, z1: -34, y1: 1.4, x2: -21, z2: -29, y2: 1.8, halfWidth: 2.3 }, { x1: 10, z1: -34, y1: 1.4, x2: 21, z2: -29, y2: 1.8, halfWidth: 2.3 }, { x1: -34, z1: -10, y1: 1, x2: -29, z2: -21, y2: 1.8, halfWidth: 2.3 }, { x1: 34, z1: -10, y1: 1, x2: 29, z2: -21, y2: 1.8, halfWidth: 2.3 }, { x1: -34, z1: 10, y1: 1, x2: -29, z2: 21, y2: 1.5, halfWidth: 2.3 }, { x1: 34, z1: 10, y1: 1, x2: 29, z2: 21, y2: 1.5, halfWidth: 2.3 }, { x1: -10, z1: 34, y1: 1.2, x2: -21, z2: 29, y2: 1.5, halfWidth: 2.3 }, { x1: 10, z1: 34, y1: 1.2, x2: 21, z2: 29, y2: 1.5, halfWidth: 2.3 }], Xy = [{ x: 0, z: -17, rx: 8.5, rz: 6.5 }, { x: 24, z: -6, rx: 10.5, rz: 7.5 }, { x: -24, z: 6, rx: 9.5, rz: 8 }, { x: 8, z: 22, rx: 9, rz: 6.8 }], ld = { valley_dawn: [], valley_storm: [], valley_abyss: [], mist_crater: [], coral_maelstrom: [], frost_peaks: [{ id: "fire_center", kind: "campfire", x: 7.5, z: -5.5, radius: 5.5 }, { id: "fire_nw", kind: "campfire", x: -22, z: -22, radius: 5.5 }, { id: "fire_ne", kind: "campfire", x: 24, z: -22, radius: 5.5 }, { id: "fire_south", kind: "campfire", x: -12, z: 26, radius: 5.5 }], sky_throne: [{ id: "wind_n", kind: "wind_pad", x: 0, z: -13.5, radius: 2.4 }, { id: "wind_e", kind: "wind_pad", x: 13.5, z: 0, radius: 2.4 }, { id: "wind_w", kind: "wind_pad", x: -13.5, z: 0, radius: 2.4 }, { id: "wind_s", kind: "wind_pad", x: 0, z: 13.5, radius: 2.4 }, { id: "altar_nw", kind: "aether_altar", x: -28, z: -28, radius: 5.2 }, { id: "altar_se", kind: "aether_altar", x: 28, z: 28, radius: 5.2 }] };
function ML(t, e, a) {
  return t < e ? e : t > a ? a : t;
}
function Cm(t, e, a) {
  if (t <= e) return 0;
  if (t >= a) return 1;
  let n = (t - e) / (a - e);
  return n * n * (3 - 2 * n);
}
function ch(t, e) {
  let a = Math.atan2(e, t), n = 24.5 + Math.sin(a * 3) * 1.75, i = Math.hypot(t, e), o = a > -1.05 && a < 2.25;
  return { dist: Math.abs(i - n), inArc: o };
}
function qy(t, e, a = "valley_dawn") {
  let n = rd(a), i = 999;
  for (let o of n) {
    let s = o.x * o.x + o.z * o.z;
    if (s < 0.01) continue;
    let l = ML((t * o.x + e * o.z) / s, 0.1, 0.95), c = o.x * l, u = o.z * l, h = Math.hypot(t - c, e - u);
    h < i && (i = h);
  }
  return i;
}
function uS(t, e, a) {
  if (t !== "frost_peaks") return false;
  for (let n of Xy) {
    let i = (e - n.x) / n.rx, o = (a - n.z) / n.rz;
    if (i * i + o * o <= 1) return true;
  }
  return false;
}
function EL(t, e, a) {
  let n = ld[t];
  if (!n) return false;
  for (let i of n) if (i.kind === "campfire" && Math.hypot(e - i.x, a - i.z) <= i.radius) return true;
  return false;
}
function n8(t, e) {
  for (let a of cS) {
    let n = a.x2 - a.x1, i = a.z2 - a.z1, o = n * n + i * i;
    if (o < 1e-3) continue;
    let s = ((t - a.x1) * n + (e - a.z1) * i) / o;
    if (s < -0.04 || s > 1.04) continue;
    let l = ML(s, 0, 1), c = a.x1 + n * l, u = a.z1 + i * l;
    if (Math.hypot(t - c, e - u) <= a.halfWidth) return a.y1 + (a.y2 - a.y1) * l + Math.sin(l * Math.PI) * 0.25;
  }
  return null;
}
function SL(t, e) {
  let a = null;
  for (let i of Rm) {
    let o = Math.hypot(t - i.x, e - i.z);
    if (o <= i.radius) {
      let s = Math.cos(o / i.radius * (Math.PI * 0.42)) * 0.24, l = i.y + s;
      (a === null || l > a) && (a = l);
    }
  }
  let n = n8(t, e);
  return n !== null && (a === null || n > a) && (a = n), a;
}
function wL(t, e) {
  let a = Rm[0], n = 1 / 0;
  for (let i of Rm) {
    let o = Math.hypot(t - i.x, e - i.z);
    o < n && (n = o, a = i);
  }
  return { x: a.x, y: a.y + 0.24, z: a.z };
}
let _activeRunSurfaces = [];
function _getActiveRunSurfaceHeight(x, z) {
  let best = null;
  for (let i = 0; i < _activeRunSurfaces.length; i++) {
    const s = _activeRunSurfaces[i];
    if (!s.walkable) continue;
    const dx = x - s.x;
    const dz = z - s.z;
    const lx = dx * s.cosY - dz * s.sinY;
    const lz = dx * s.sinY + dz * s.cosY;
    if (Math.abs(lx) <= s.halfW && Math.abs(lz) <= s.halfL) {
      let topY = s.topY;
      if (s.rampSlope && s.halfL > 0.1) {
        const edgeRatio = Math.max(0, (Math.abs(lz) - (s.halfL - s.rampLength)) / Math.max(0.1, s.rampLength));
        if (edgeRatio > 0) {
          topY = s.baseY + (s.topY - s.baseY) * (1 - ML(edgeRatio, 0, 1));
        }
      }
      if (best === null || topY > best) best = topY;
    }
  }
  return best;
}
function TL(t, e, a) {
  if (t !== "sky_throne") return false;
  if (_getActiveRunSurfaceHeight(e, a) !== null) return false;
  return SL(e, a) === null;
}
function dS(t, e, a) {
  let n = Math.hypot(e, a), i = Cm(n, 6, 15);
  if (t === "sky_throne") {
    let p = SL(e, a);
    return p !== null ? p : -14;
  }
  if (t === "frost_peaks") {
    let p = Math.sin(e * 0.075) * Math.cos(a * 0.068) * 1.9 + Math.cos((e - a) * 0.05) * 0.85, f = 1;
    for (let M of Xy) {
      let w = Math.hypot((e - M.x) / M.rx, (a - M.z) / M.rz);
      w < 1.25 && (f = Math.min(f, Cm(w, 0.75, 1.25)));
    }
    let m = Cm(n, 55, 96);
    return p * i * f + m * m * 22;
  }
  let o = t === "mist_crater" ? 1.22 : t === "valley_abyss" ? 1.18 : t === "valley_storm" ? 1.08 : t === "coral_maelstrom" ? 0.88 : 1, s = (Math.sin(e * 0.065) * Math.cos(a * 0.065) * 1.65 + Math.sin(e * 0.14 + 1.2) * Math.sin(a * 0.13 - 0.5) * 0.65 + Math.cos((e + a) * 0.045) * 0.65) * o, l = ch(e, a), c = 0;
  l.inArc && l.dist < 3.1 && (c = -0.75 * (1 - Cm(l.dist, 0.85, 3.1)));
  let u = Cm(n, 56, 98), h = u * u * 18.5;
  return s * i + c + h;
}
function vo(t, e, a) {
  let n = dS(t, e, a);
  if (t !== "frost_peaks" && t !== "sky_throne") for (let i of a8) {
    let o = e - i.x, s = a - i.z, l = Math.cos(-i.yaw), c = Math.sin(-i.yaw), u = o * l - s * c, h = o * c + s * l;
    if (Math.abs(u) < 1.65 && Math.abs(h) < 3) {
      let f = 0.28 + Math.cos(h / 3 * (Math.PI / 2)) * 0.48;
      f > n && (n = f);
    }
  }
  const runY = _getActiveRunSurfaceHeight(e, a);
  if (runY !== null && runY > n) n = runY;
  return n;
}
function vL(t) {
  let e = t >>> 0;
  return () => (e = (e * 1664525 + 1013904223) % 4294967296, e / 4294967296);
}
var bL = /* @__PURE__ */ new Map();
function fS(t) {
  let e = bL.get(t);
  if (e) return e;
  let a = [], n = rd(t);
  if (t === "frost_peaks") {
    let i = vL(2026);
    [[-10, -14], [11, -14], [-20, 4], [20, -4], [-16, -28], [18, -28], [12, 24], [-14, 24], [34, 12], [-34, -18], [28, 18], [-28, -32]].forEach(([l, c], u) => {
      a.push({ id: `ice_pillar_${u}`, kind: "ice_pillar", x: l, z: c, radius: 1.35, height: 3.4, destructible: true });
    });
    let s = 0;
    for (let l = 0; l < 160 && s < 65; l++) {
      let c = i() * Math.PI * 2, u = 14 + i() * 44, h = Math.cos(c) * u, p = Math.sin(c) * u, f = n.some((x) => Math.hypot(h - x.x, p - x.z) < 5.5), m = qy(h, p, t) < 2.8, M = uS(t, h, p), w = a.some((x) => Math.hypot(h - x.x, p - x.z) < 3.6);
      f || m || M || w || a.push({ id: `frost_tree_${s++}`, kind: s % 3 === 0 ? "rock" : "tree", x: h, z: p, radius: s % 3 === 0 ? 1.25 : 0.72, height: s % 3 === 0 ? 1.8 : 4.2 });
    }
  } else if (t === "sky_throne") [[-8, -39], [8, -39], [39, -7], [39, 7], [-39, -7], [-39, 7], [-8, 39], [8, 39], [-31, -31], [31, -31], [-31, 31], [31, 31]].forEach(([o, s], l) => {
    a.push({ id: `sky_pillar_${l}`, kind: "pillar", x: o, z: s, radius: 1.05, height: 4.2 });
  });
  else {
    let o = vL(t === "valley_dawn" ? 42 : t === "valley_storm" ? 108 : t === "mist_crater" ? 303 : t === "coral_maelstrom" ? 505 : 777);
    (t === "mist_crater" ? [[-13, -15], [13, -15], [40, 14], [-40, 14], [30, -40], [-30, -40], [14, 42], [-14, 42], [44, -6], [-44, -6], [24, 24], [-24, 24]] : t === "coral_maelstrom" ? [[-12, -16], [12, -16], [39, 10], [-39, 10], [28, -42], [-28, -42], [12, 40], [-12, 40], [45, -10], [-45, -10], [22, 26], [-22, 26]] : t === "valley_storm" ? [[-14, -14], [14, -14], [38, 12], [-38, 12], [28, -42], [-28, -42], [8, 42], [-8, 42], [44, -8], [-44, -8], [20, 26], [-20, 26]] : t === "valley_abyss" ? [[-11, -18], [11, -18], [42, 18], [-42, 18], [30, -44], [-30, -44], [16, 42], [-16, 42], [46, -2], [-46, -2], [26, -22], [-26, -22], [28, 30], [-28, 30]] : [[-12, -16], [13, -16], [42, 16], [-44, 15], [32, -46], [-34, -40], [6, 46], [-44, -24], [48, -4], [-18, 44], [40, 34], [-46, 36], [16, -48], [-16, -48]]).forEach(([l, c], u) => {
      a.push({ id: `ruin_${u}`, kind: "pillar", x: l, z: c, radius: 1.08, height: u % 2 === 0 ? 3.8 : 2.8 });
    }), a.push({ id: "arch_n_l", kind: "arch_col", x: -2.3, z: -18, radius: 0.65, height: 4.5 }, { id: "arch_n_r", kind: "arch_col", x: 2.3, z: -18, radius: 0.65, height: 4.5 });
    for (let l = 0; l < 42; l++) {
      let c = o() * Math.PI * 2, u = 13 + o() * 43, h = Math.cos(c) * u, p = Math.sin(c) * u, f = n.some((g) => Math.hypot(h - g.x, p - g.z) < 5.5), m = ch(h, p), M = m.inArc && m.dist < 4, w = qy(h, p, t) < 2.9, x = a.some((g) => Math.hypot(h - g.x, p - g.z) < 3.8);
      if (f || M || w || x) continue;
      let d = l % 3 === 0;
      a.push({ id: `obs_${l}`, kind: d ? "rock" : "tree", x: h, z: p, radius: d ? 1.1 : 0.68, height: d ? 1.6 : 4 });
    }
  }
  return bL.set(t, a), a;
}
function hS(t, e, a, n, i) {
  let o = t, s = e, l = false, hitCollider = null;
  for (let pass = 0; pass < 2; pass++) {
    let passHit = false;
    for (let c = 0; c < n.length; c++) {
      let u = n[c];
      if (u.disabled || u.radius <= 0.01 || (u.destructible && i.has(u.id))) continue;
      let h = u.radius + a, p = o - u.x, f = s - u.z, m = p * p + f * f;
      if (m < h * h) {
        let M = Math.sqrt(m), w = M > 1e-3 ? p / M : 1, x = M > 1e-3 ? f / M : 0;
        o = u.x + w * h;
        s = u.z + x * h;
        l = true;
        passHit = true;
        hitCollider = u;
      }
    }
    if (!passHit) break;
  }
  return { x: o, z: s, collided: l, hitCollider };
}
function resolveCameraOcclusion(ox, oy, oz, dx, dy, dz, biomeId, colliders, destroyedObstacles, outPos) {
  const vx = dx - ox;
  const vy = dy - oy;
  const vz = dz - oz;
  const horizLenSq = vx * vx + vz * vz;
  let bestT = 1;
  const camPad = 0.45;
  if (colliders && colliders.length > 0 && horizLenSq > 1e-4) {
    for (let i = 0; i < colliders.length; i++) {
      const col = colliders[i];
      if (col.disabled || col.radius <= 0.01 || (col.destructible && destroyedObstacles && destroyedObstacles.has(col.id))) continue;
      const r = col.radius + camPad;
      const fx = ox - col.x;
      const fz = oz - col.z;
      const b = 2 * (fx * vx + fz * vz);
      const c = fx * fx + fz * fz - r * r;
      const disc = b * b - 4 * horizLenSq * c;
      if (disc < 0) continue;
      const sqrtDisc = Math.sqrt(disc);
      let tHit = (-b - sqrtDisc) / (2 * horizLenSq);
      if (tHit < 0.05) tHit = (-b + sqrtDisc) / (2 * horizLenSq);
      if (tHit >= 0.05 && tHit < bestT) {
        const hitY = oy + vy * tHit;
        const baseY = vo(biomeId, col.x, col.z);
        if (hitY >= baseY - 0.5 && hitY <= baseY + (col.height || 3.5) + 0.45) {
          bestT = Math.max(0.22, tHit - 0.06);
        }
      }
    }
  }
  const samples = 6;
  for (let s = 1; s <= samples; s++) {
    const frac = (s / samples) * bestT;
    const sx = ox + vx * frac;
    const sz = oz + vz * frac;
    const sy = oy + vy * frac;
    const floorY = vo(biomeId, sx, sz) + 0.72;
    if (sy < floorY && s < samples) {
      bestT = Math.max(0.28, frac - 0.05);
      break;
    }
  }
  const rx = ox + vx * bestT;
  const rz = oz + vz * bestT;
  let ry = oy + vy * bestT;
  const minFloorY = vo(biomeId, rx, rz) + 0.95;
  if (ry < minFloorY) ry = minFloorY;
  outPos.set(rx, ry, rz);
  return { fraction: bestT, occluded: bestT < 0.995 };
}
function pS(t, e, a, n, i, o, s) {
  for (let l = 0; l < o.length; l++) {
    let c = o[l];
    if (c.disabled || c.radius <= 0.01 || (c.destructible && s.has(c.id)) || e > n + c.height + 0.4) continue;
    let u = c.radius + i, h = t - c.x, p = a - c.z;
    if (h * h + p * p <= u * u) return c;
  }
  return null;
}
var tt = 62, CL = "valley_dawn";
function mS(t) {
  CL = t;
}
function Vt(t, e, a = CL) {
  return vo(a, t, e);
}
var o8 = [{ x: 22.8, z: -7.6, yaw: Math.atan2(36, -12) }, { x: 17.3, z: -18.3, yaw: Math.atan2(34, -36) }, { x: 12.2, z: 21.1, yaw: Math.atan2(22, 38) }], _gfxProfiles = { low: { dprMobile: 1.0, dprDesktop: 1.2, shadows: false, shadowSize: 512, shadowFrustum: 16, shadowStride: 0, terrainSegs: 60, texSize: 256, texDots: 0.35, anisoCap: 1, fireflies: 18, fireflyStride: 3, sparks: 14, cameraFar: 145, skyFx: 0, clearcoat: 0, hudMs: 145, aiLodSq: 484, aiDormantSq: 1156, aiFarStride: 4, propCullSq: 1600, fxCullSq: 961, cullStride: 4, playFpsMobile: 36, playFpsDesktop: 60, menuFps: 22 }, medium: { dprMobile: 1.25, dprDesktop: 1.5, shadows: true, shadowSize: 512, shadowFrustum: 20, shadowStride: 2, terrainSegs: 92, texSize: 384, texDots: 0.65, anisoCap: 4, fireflies: 38, fireflyStride: 2, sparks: 24, cameraFar: 180, skyFx: 0.7, clearcoat: 0.5, hudMs: 110, aiLodSq: 784, aiDormantSq: 1681, aiFarStride: 3, propCullSq: 2401, fxCullSq: 1521, cullStride: 3, playFpsMobile: 60, playFpsDesktop: 60, menuFps: 30 }, high: { dprMobile: 1.25, dprDesktop: 1.5, shadows: true, shadowSize: 768, shadowFrustum: 22, shadowStride: 2, terrainSegs: 112, texSize: 512, texDots: 0.9, anisoCap: 4, fireflies: 68, fireflyStride: 1, sparks: 38, cameraFar: 205, skyFx: 1, clearcoat: 0.85, hudMs: 95, aiLodSq: 1225, aiDormantSq: 2304, aiFarStride: 2, propCullSq: 3844, fxCullSq: 2601, cullStride: 2, playFpsMobile: 60, playFpsDesktop: 60, menuFps: 32 } }, _groundTexCache = /* @__PURE__ */ new Map();
function _markShared(obj) {
  return obj && ((obj.userData || (obj.userData = {})).shared = true), obj;
}
function _L(t, e, q = "high") {
  let pr = _gfxProfiles[q] || _gfxProfiles.high, sz = pr.texSize, key = e + "_" + sz, cached = _groundTexCache.get(key);
  if (cached) {
    let targetAniso = Math.max(1, Math.min(t, pr.anisoCap));
    return cached.anisotropy !== targetAniso && (cached.anisotropy = targetAniso, cached.needsUpdate = true), cached;
  }
  let n = document.createElement("canvas");
  n.width = sz, n.height = sz;
  let i = n.getContext("2d"), sc = sz / 512;
  if (i) if (e === "frost_peaks") {
    i.fillStyle = "#9ec0d8", i.fillRect(0, 0, sz, sz);
    let cnt = Math.round(2900 * pr.texDots);
    for (let s = 0; s < cnt; s++) {
      let l = Math.random() * sz, c = Math.random() * sz, u = (1 + Math.random() * 3.6) * sc;
      i.fillStyle = s % 4 === 0 ? "rgba(224, 242, 254, 0.36)" : s % 3 === 0 ? "rgba(71, 108, 142, 0.24)" : "rgba(147, 197, 253, 0.24)", i.beginPath(), i.arc(l, c, u, 0, Math.PI * 2), i.fill();
    }
    // Crisp Antarctic glacier fracture seams & wind-carved snowdrift ripples (baked once in cache)
    i.strokeStyle = "rgba(30, 58, 95, 0.32)";
    i.lineWidth = Math.max(1, 1.6 * sc);
    for (let k0 = 0; k0 < 16; k0++) {
      let sx = (k0 * 79 + 13) % sz, sy = (k0 * 113 + 19) % sz;
      i.beginPath(), i.moveTo(sx, sy), i.lineTo(sx + 30 * sc, sy + 14 * sc), i.lineTo(sx + 18 * sc, sy + 40 * sc), i.stroke();
    }
    i.strokeStyle = "rgba(224, 242, 254, 0.28)";
    i.lineWidth = Math.max(1, 1.8 * sc);
    for (let k0 = 0; k0 < 10; k0++) {
      let sy = (k0 / 10) * sz + 12 * sc;
      i.beginPath();
      i.moveTo(0, sy);
      i.quadraticCurveTo(sz * 0.3, sy + 8 * sc, sz * 0.6, sy - 4 * sc);
      i.quadraticCurveTo(sz * 0.85, sy - 10 * sc, sz, sy);
      i.stroke();
    }
  } else if (e === "sky_throne") {
    i.fillStyle = "#7c94b0", i.fillRect(0, 0, sz, sz);
    let cnt = Math.round(2400 * pr.texDots);
    for (let s = 0; s < cnt; s++) {
      let l = Math.random() * sz, c = Math.random() * sz, u = (1 + Math.random() * 2.8) * sc;
      i.fillStyle = s % 4 === 0 ? "rgba(248, 250, 252, 0.28)" : s % 4 === 1 ? "rgba(186, 230, 253, 0.22)" : s % 4 === 2 ? "rgba(251, 191, 36, 0.16)" : "rgba(51, 65, 85, 0.14)", i.beginPath(), i.arc(l, c, u, 0, Math.PI * 2), i.fill();
    }
    // Celestial marble tile grid & subtle golden inlay seams (baked once in cache)
    let step = Math.max(16, Math.round(sz / 8));
    i.strokeStyle = "rgba(241, 245, 249, 0.24)";
    i.lineWidth = Math.max(1, 1.4 * sc);
    for (let g0 = 0; g0 <= sz; g0 += step) {
      i.beginPath(), i.moveTo(g0, 0), i.lineTo(g0, sz), i.stroke();
      i.beginPath(), i.moveTo(0, g0), i.lineTo(sz, g0), i.stroke();
    }
    i.strokeStyle = "rgba(251, 191, 36, 0.22)";
    i.lineWidth = Math.max(1, 1.1 * sc);
    for (let g0 = step * 0.5; g0 < sz; g0 += step) {
      i.beginPath(), i.arc(g0, g0, step * 0.22, 0, Math.PI * 2), i.stroke();
    }
  } else if (e === "mist_crater") {
    i.fillStyle = "#1d1a18", i.fillRect(0, 0, sz, sz);
    let cnt = Math.round(2800 * pr.texDots);
    for (let s = 0; s < cnt; s++) {
      let l = Math.random() * sz, c = Math.random() * sz, u = (1 + Math.random() * 3.4) * sc;
      i.fillStyle = s % 7 === 0 ? "rgba(249, 115, 22, 0.24)" : s % 3 === 0 ? "rgba(56, 46, 41, 0.34)" : "rgba(15, 13, 12, 0.38)", i.beginPath(), i.arc(l, c, u, 0, Math.PI * 2), i.fill();
    }
    // Subtle dark basalt fracture lines & warm ember veins (drawn once on canvas)
    i.strokeStyle = "rgba(10, 9, 8, 0.48)";
    i.lineWidth = Math.max(1, 1.8 * sc);
    for (let k0 = 0; k0 < 18; k0++) {
      let sx = (k0 * 73) % sz, sy = (k0 * 131) % sz;
      i.beginPath(), i.moveTo(sx, sy), i.lineTo(sx + 28 * sc, sy + 18 * sc), i.lineTo(sx + 14 * sc, sy + 44 * sc), i.stroke();
    }
    i.strokeStyle = "rgba(249, 115, 22, 0.22)";
    i.lineWidth = Math.max(1, 1.2 * sc);
    for (let k0 = 0; k0 < 9; k0++) {
      let sx = (k0 * 97 + 19) % sz, sy = (k0 * 61 + 27) % sz;
      i.beginPath(), i.moveTo(sx, sy), i.lineTo(sx + 22 * sc, sy + 14 * sc), i.stroke();
    }
  } else if (e === "coral_maelstrom") {
    i.fillStyle = "#174354", i.fillRect(0, 0, sz, sz);
    let cnt = Math.round(2900 * pr.texDots);
    for (let s = 0; s < cnt; s++) {
      let l = Math.random() * sz, c = Math.random() * sz, u = (1 + Math.random() * 3.6) * sc;
      i.fillStyle = s % 5 === 0 ? "rgba(56, 189, 248, 0.24)" : s % 3 === 0 ? "rgba(214, 196, 162, 0.25)" : "rgba(11, 50, 66, 0.34)", i.beginPath(), i.arc(l, c, u, 0, Math.PI * 2), i.fill();
    }
    // Wet coral limestone seams & tidal sand ripples (baked once on cached CanvasTexture)
    i.strokeStyle = "rgba(198, 182, 148, 0.22)";
    i.lineWidth = Math.max(1, 2.0 * sc);
    for (let k0 = 0; k0 < 12; k0++) {
      let sy = (k0 / 12) * sz + 10 * sc;
      i.beginPath();
      i.moveTo(0, sy);
      i.quadraticCurveTo(sz * 0.25, sy + 10 * sc, sz * 0.5, sy);
      i.quadraticCurveTo(sz * 0.75, sy - 10 * sc, sz, sy);
      i.stroke();
    }
    i.strokeStyle = "rgba(56, 189, 248, 0.18)";
    i.lineWidth = Math.max(1, 1.3 * sc);
    for (let k0 = 0; k0 < 10; k0++) {
      let sx = (k0 * 83 + 17) % sz, sy = (k0 * 59 + 23) % sz;
      i.beginPath(), i.arc(sx, sy, (14 + (k0 % 4) * 6) * sc, 0.2, Math.PI * 1.15), i.stroke();
    }
  } else {
    i.fillStyle = e === "valley_abyss" ? "#2c3e32" : "#334d38", i.fillRect(0, 0, sz, sz);
    let cnt = Math.round(3600 * pr.texDots);
    for (let s = 0; s < cnt; s++) {
      let l = Math.random() * sz, c = Math.random() * sz, u = (1 + Math.random() * 3.5) * sc;
      i.fillStyle = s % 3 === 0 ? "rgba(72, 108, 74, 0.25)" : s % 3 === 1 ? "rgba(34, 52, 38, 0.25)" : e === "valley_storm" ? "rgba(56, 189, 248, 0.14)" : "rgba(92, 118, 76, 0.18)", i.beginPath(), i.arc(l, c, u, 0, Math.PI * 2), i.fill();
    }
  }
  let o = new $u(n);
  return o.colorSpace = ci, o.wrapS = Qu, o.wrapT = Qu, o.repeat.set(24, 24), o.anisotropy = Math.max(1, Math.min(t, pr.anisoCap)), o.needsUpdate = true, _markShared(o), _groundTexCache.set(key, o), o;
}

// ============================================================================
// Tekstur Prosedural Berbasis <canvas> (CanvasTexture) & Loader Eksternal Aman
// ============================================================================
const _procTexCache = new Map();
const _extTexCache = new Map();
let _sharedTexLoader = null;

const TEXTURE_ASSET_MANIFEST = {
  carved_stone: "./assets/textures/carved_stone.png",
  ancient_tile: "./assets/textures/ancient_tile.png",
  gold_metal: "./assets/textures/gold_metal.png",
  cloak_fabric: "./assets/textures/cloak_fabric.png",
};

function _makeCanvasTex(cacheKey, drawFn, repeatX = 1, repeatY = 1, maxAniso = 4) {
  let cached = _procTexCache.get(cacheKey);
  if (cached) {
    const targetAniso = Math.max(1, Math.min(maxAniso || 4, 4));
    if (cached.anisotropy !== targetAniso) {
      cached.anisotropy = targetAniso;
      cached.needsUpdate = true;
    }
    return cached;
  }
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) drawFn(ctx, 256);
  const tex = new $u(c);
  tex.colorSpace = ci;
  tex.wrapS = Qu;
  tex.wrapT = Qu;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.max(1, Math.min(maxAniso || 4, 4));
  tex.needsUpdate = true;
  _markShared(tex);
  _procTexCache.set(cacheKey, tex);
  return tex;
}

function getCarvedStoneTexture(maxAniso = 4) {
  return _makeCanvasTex("carved_stone", (ctx, s) => {
    ctx.fillStyle = "#5d6878";
    ctx.fillRect(0, 0, s, s);
    // Blok batu pahat berlapis dengan variasi nuansa slate
    const rows = 4;
    const rowH = s / rows;
    const rng = vL(4109);
    for (let r = 0; r < rows; r++) {
      const cols = r % 2 === 0 ? 2 : 3;
      const colW = s / cols;
      const offX = r % 2 === 0 ? 0 : colW * 0.5;
      for (let col = -1; col <= cols; col++) {
        const bx = col * colW + offX;
        const by = r * rowH;
        const shade = Math.floor(82 + rng() * 28);
        ctx.fillStyle = `rgb(${shade - 4}, ${shade + 2}, ${shade + 12})`;
        ctx.fillRect(bx + 3, by + 3, colW - 6, rowH - 6);
        // Bevel terang atas & bayangan bawah
        ctx.fillStyle = "rgba(226, 232, 240, 0.14)";
        ctx.fillRect(bx + 3, by + 3, colW - 6, 4);
        ctx.fillStyle = "rgba(15, 23, 42, 0.32)";
        ctx.fillRect(bx + 3, by + rowH - 7, colW - 6, 4);
      }
      // Garis nat gelap
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, r * rowH, s, 3);
    }
    // Ukiran garis geometris kuno halus
    ctx.strokeStyle = "rgba(217, 169, 86, 0.28)";
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, s - 36, s - 36);
    ctx.beginPath();
    ctx.moveTo(s * 0.5, 22);
    ctx.lineTo(s * 0.5, s - 22);
    ctx.moveTo(22, s * 0.5);
    ctx.lineTo(s - 22, s * 0.5);
    ctx.stroke();
    // Pori batu & retakan halus
    for (let i = 0; i < 420; i++) {
      const px = rng() * s;
      const py = rng() * s;
      const rad = 0.8 + rng() * 1.8;
      ctx.fillStyle = i % 2 === 0 ? "rgba(15, 23, 42, 0.2)" : "rgba(226, 232, 240, 0.1)";
      ctx.fillRect(px, py, rad, rad);
    }
  }, 2, 2, maxAniso);
}

function getAncientTileTexture(maxAniso = 4) {
  return _makeCanvasTex("ancient_tile", (ctx, s) => {
    ctx.fillStyle = "#3f4a5a";
    ctx.fillRect(0, 0, s, s);
    const rng = vL(7321);
    const grid = 2;
    const cell = s / grid;
    for (let gx = 0; gx < grid; gx++) {
      for (let gy = 0; gy < grid; gy++) {
        const x = gx * cell;
        const y = gy * cell;
        const v = Math.floor(66 + rng() * 18);
        ctx.fillStyle = `rgb(${v}, ${v + 8}, ${v + 18})`;
        ctx.fillRect(x + 4, y + 4, cell - 8, cell - 8);
        // Bingkai ubin pahat + tatahan emas kuno
        ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 4, y + 4, cell - 8, cell - 8);
        ctx.strokeStyle = "rgba(245, 158, 11, 0.34)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 12, y + 12, cell - 24, cell - 24);
        // Ornamen berlian tengah ubin
        const cx = x + cell * 0.5;
        const cy = y + cell * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 22);
        ctx.lineTo(cx + 22, cy);
        ctx.lineTo(cx, cy + 22);
        ctx.lineTo(cx - 22, cy);
        ctx.closePath();
        ctx.stroke();
      }
    }
    for (let i = 0; i < 320; i++) {
      ctx.fillStyle = i % 3 === 0 ? "rgba(251, 191, 36, 0.08)" : "rgba(15, 23, 42, 0.16)";
      ctx.fillRect(rng() * s, rng() * s, 2, 2);
    }
  }, 2, 2, maxAniso);
}

function getGoldMetalTexture(maxAniso = 4) {
  return _makeCanvasTex("gold_metal", (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, "#b88a3b");
    grad.addColorStop(0.35, "#e5c16c");
    grad.addColorStop(0.65, "#a6772b");
    grad.addColorStop(1, "#d9b159");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    const rng = vL(9043);
    // Serat logam gosok (brushed metal)
    for (let i = 0; i < 160; i++) {
      const y = rng() * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255, 251, 235, 0.14)" : "rgba(69, 39, 10, 0.14)";
      ctx.fillRect(0, y, s, 1 + rng() * 1.5);
    }
    // Garis ukiran & paku keling tepi
    ctx.strokeStyle = "rgba(69, 39, 10, 0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, s - 16, s - 16);
    ctx.fillStyle = "rgba(255, 248, 220, 0.45)";
    for (let k = 24; k < s; k += 48) {
      ctx.beginPath();
      ctx.arc(k, 16, 3, 0, Math.PI * 2);
      ctx.arc(k, s - 16, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }, 1, 1, maxAniso);
}

function getCloakFabricTexture(maxAniso = 4) {
  return _makeCanvasTex("cloak_fabric", (ctx, s) => {
    ctx.fillStyle = "#b8c0cc";
    ctx.fillRect(0, 0, s, s);
    // Anyaman kain diagonal halus
    ctx.strokeStyle = "rgba(15, 23, 42, 0.14)";
    ctx.lineWidth = 2;
    for (let i = -s; i < s * 2; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + s, s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i + s, 0);
      ctx.lineTo(i, s);
      ctx.stroke();
    }
    // Sulaman emas tipis di tepi bawah jubah
    ctx.fillStyle = "rgba(245, 158, 11, 0.45)";
    ctx.fillRect(0, s - 26, s, 5);
    ctx.fillStyle = "rgba(251, 191, 36, 0.25)";
    ctx.fillRect(0, s - 16, s, 3);
  }, 1, 1, maxAniso);
}

function getDragonScaleTexture(maxAniso = 4) {
  return _makeCanvasTex("dragon_scale", (ctx, s) => {
    ctx.fillStyle = "#2b1216";
    ctx.fillRect(0, 0, s, s);
    const rng = vL(88421);
    const rows = 8;
    const cols = 8;
    const cellW = s / cols;
    const cellH = s / rows;
    for (let r = -1; r <= rows; r++) {
      const offsetX = (r % 2) * (cellW * 0.5);
      for (let c = -1; c <= cols; c++) {
        const cx = c * cellW + offsetX;
        const cy = r * cellH;
        const shade = Math.floor(38 + rng() * 28);
        const red = Math.floor(66 + rng() * 38);
        ctx.beginPath();
        ctx.moveTo(cx, cy - cellH * 0.55);
        ctx.lineTo(cx + cellW * 0.52, cy);
        ctx.lineTo(cx, cy + cellH * 0.62);
        ctx.lineTo(cx - cellW * 0.52, cy);
        ctx.closePath();
        ctx.fillStyle = `rgb(${red}, ${Math.floor(shade * 0.55)}, ${Math.floor(shade * 0.62)})`;
        ctx.fill();
        ctx.strokeStyle = "rgba(251, 146, 60, 0.28)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Highlight ridge down center of scale
        ctx.strokeStyle = "rgba(254, 215, 170, 0.16)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(cx, cy - cellH * 0.35);
        ctx.lineTo(cx, cy + cellH * 0.42);
        ctx.stroke();
      }
    }
  }, 2, 2, maxAniso);
}

function getArmorPlateTexture(maxAniso = 4) {
  return _makeCanvasTex("armor_plate", (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, "#475569");
    grad.addColorStop(0.5, "#334155");
    grad.addColorStop(1, "#1e293b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    const rng = vL(55219);
    // Subtle brushed steel grain
    for (let i = 0; i < 140; i++) {
      const y = rng() * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(226, 232, 240, 0.08)" : "rgba(15, 23, 42, 0.18)";
      ctx.fillRect(0, y, s, 1.5);
    }
    // Forged plate seams & bevels
    ctx.strokeStyle = "rgba(15, 23, 42, 0.62)";
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 6, s - 12, s - 12);
    ctx.beginPath();
    ctx.moveTo(6, s * 0.5);
    ctx.lineTo(s - 6, s * 0.5);
    ctx.moveTo(s * 0.5, 6);
    ctx.lineTo(s * 0.5, s - 6);
    ctx.stroke();
    ctx.strokeStyle = "rgba(226, 232, 240, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(9, 9, s - 18, s - 18);
    // Forged rivets
    ctx.fillStyle = "rgba(203, 213, 225, 0.45)";
    const pts = [20, s * 0.5 - 14, s * 0.5 + 14, s - 20];
    for (let i = 0; i < pts.length; i++) {
      for (let j = 0; j < pts.length; j++) {
        ctx.beginPath();
        ctx.arc(pts[i], pts[j], 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, 1, 1, maxAniso);
}

function getProceduralTextureSet(maxAniso = 4) {
  return {
    carvedStone: getCarvedStoneTexture(maxAniso),
    ancientTile: getAncientTileTexture(maxAniso),
    goldMetal: getGoldMetalTexture(maxAniso),
    cloakFabric: getCloakFabricTexture(maxAniso),
    dragonScale: getDragonScaleTexture(maxAniso),
    armorPlate: getArmorPlateTexture(maxAniso),
  };
}

/**
 * Loader tekstur eksternal aman berbasis THREE.TextureLoader:
 * - Memvalidasi jalur relatif aman (menolak URL absolut/berbahaya atau path traversal "..").
 * - Mengembalikan tekstur prosedural fallback segera sehingga tidak ada mesh hitam/rusak.
 * - Jika file tersedia & load berhasil, otomatis menyetel SRGBColorSpace + RepeatWrapping
 *   dan memanggil `onLoaded(tex)` (atau memperbarui `targetMaterial.map`).
 * - Jika file belum ada / gagal dimuat, tetap memakai fallback secara senyap tanpa error.
 */
function loadExternalTextureWithFallback(relativePath, fallbackTexture, options = {}) {
  const {
    targetMaterial = null,
    repeatX = 1,
    repeatY = 1,
    anisotropy = 4,
    autoLoad = true,
    onLoaded = null,
  } = options || {};

  if (typeof relativePath !== "string" || !relativePath.trim()) {
    return fallbackTexture;
  }
  const trimmed = relativePath.trim().replace(/\\/g, "/");
  if (/^(https?:|data:|blob:|javascript:|\/\/)/i.test(trimmed) || trimmed.includes("..")) {
    return fallbackTexture;
  }
  const safePath = trimmed.startsWith("./") ? trimmed : `./${trimmed.replace(/^\/+/, "")}`;

  if (_extTexCache.has(safePath)) {
    const cached = _extTexCache.get(safePath);
    if (cached) {
      if (targetMaterial) {
        targetMaterial.map = cached;
        targetMaterial.needsUpdate = true;
      }
      onLoaded?.(cached);
      return cached;
    }
    return fallbackTexture;
  }

  if (!autoLoad) return fallbackTexture;

  try {
    if (!_sharedTexLoader) _sharedTexLoader = new _TexLoader();
    _sharedTexLoader.load(
      safePath,
      (loadedTex) => {
        loadedTex.colorSpace = ci;
        loadedTex.wrapS = Qu;
        loadedTex.wrapT = Qu;
        loadedTex.repeat.set(repeatX, repeatY);
        loadedTex.anisotropy = Math.max(1, Math.min(anisotropy || 4, 4));
        loadedTex.needsUpdate = true;
        _markShared(loadedTex);
        _extTexCache.set(safePath, loadedTex);
        if (targetMaterial) {
          targetMaterial.map = loadedTex;
          targetMaterial.needsUpdate = true;
        }
        onLoaded?.(loadedTex);
      },
      undefined,
      () => {
        // Fallback otomatis ke tekstur prosedural tanpa melempar error
        _extTexCache.set(safePath, null);
      }
    );
  } catch {
    _extTexCache.set(safePath, null);
  }
  return fallbackTexture;
}
function s8(t) {
  let e = new Ss(165, 20, 14), a = new Xs({ side: Ii, depthWrite: false, fog: false, uniforms: { uTopColor: { value: new da(725540) }, uHorizonColor: { value: new da(2043207) }, uBottomColor: { value: new da(988970) }, uAuroraColor: { value: new da(3718648) }, uAuroraIntensity: { value: 0.25 }, uStarIntensity: { value: 0.75 }, uTime: { value: 0 } }, vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `, fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uBottomColor;
      uniform vec3 uAuroraColor;
      uniform float uAuroraIntensity;
      uniform float uStarIntensity;
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash(vec3 p) {
        p = fract(p * vec3(443.897, 441.423, 437.195));
        p += dot(p, p.yzx + 19.19);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        float h = vWorldPos.y;
        vec3 col = mix(uHorizonColor, uTopColor, smoothstep(0.0, 0.72, max(h, 0.0)));
        col = mix(col, uBottomColor, smoothstep(0.0, -0.45, h));

        // Procedural stars
        if (h > 0.06 && uStarIntensity > 0.01) {
          vec3 grid = floor(vWorldPos * 95.0);
          float n = hash(grid);
          if (n > 0.992) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 2.4 + n * 80.0);
            col += vec3(0.95, 0.97, 1.0) * twinkle * uStarIntensity * smoothstep(0.06, 0.28, h);
          }
        }

        // Procedural aurora / nebula ribbon
        if (h > 0.02 && h < 0.65 && uAuroraIntensity > 0.01) {
          float wave = sin(vWorldPos.x * 5.0 + uTime * 0.28) * cos(vWorldPos.z * 4.5 - uTime * 0.22);
          float band = smoothstep(0.04, 0.35, h) * (1.0 - smoothstep(0.3, 0.65, h));
          float ribbon = smoothstep(0.15, 0.85, wave * 0.5 + 0.5) * band;
          col += uAuroraColor * ribbon * uAuroraIntensity;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    ` }), n = new T(e, a);
  return n.frustumCulled = false, t.add(n), { mesh: n, material: a };
}
function r8(t, forceShared = false) {
  let seenGeo = /* @__PURE__ */ new Set(), seenMat = /* @__PURE__ */ new Set();
  t.traverse((e) => {
    (e instanceof T || e instanceof ui) && (e.geometry && (forceShared || !e.geometry.userData?.shared) && !seenGeo.has(e.geometry) && (seenGeo.add(e.geometry), e.geometry.dispose()), (Array.isArray(e.material) ? e.material : [e.material]).forEach((n) => {
      !n || seenMat.has(n) || !forceShared && n.userData?.shared || (seenMat.add(n), n.map && (forceShared || !n.map.userData?.shared) && n.map.dispose(), n.dispose());
    }));
  });
}
function RL(t, e, a, n = "valley_dawn", initQ = "high") {
  let i = s8(t), o = new Ne();
  t.add(o);
  let s = n, curQ = initQ, builtSegs = 0, physMats = [], baseAurora = 0.24, baseStar = 0.85, l = null, c = [], u = [], h = /* @__PURE__ */ new Map(), p = [], f = [], m = [], M = [], applySkyFx = () => {
    let pr = _gfxProfiles[curQ] || _gfxProfiles.high, g = i.material.uniforms;
    g.uAuroraIntensity.value = baseAurora * pr.skyFx, g.uStarIntensity.value = baseStar * pr.skyFx;
  }, w = (d) => {
    let g = i.material.uniforms;
    d === "frost_peaks" ? (g.uTopColor.value.setHex(0x07182b), g.uHorizonColor.value.setHex(0x1b4e74), g.uBottomColor.value.setHex(0x0a1c30), g.uAuroraColor.value.setHex(0x38bdf8), baseAurora = 0.46, baseStar = 0.92) : d === "sky_throne" ? (g.uTopColor.value.setHex(0x10325c), g.uHorizonColor.value.setHex(0x7a5980), g.uBottomColor.value.setHex(0x1c3154), g.uAuroraColor.value.setHex(0xfbbf24), baseAurora = 0.52, baseStar = 0.78) : d === "mist_crater" ? (g.uTopColor.value.setHex(0x18100d), g.uHorizonColor.value.setHex(0x5e2815), g.uBottomColor.value.setHex(0x140d0b), g.uAuroraColor.value.setHex(0xf97316), baseAurora = 0.34, baseStar = 0.55) : d === "coral_maelstrom" ? (g.uTopColor.value.setHex(0x061b2e), g.uHorizonColor.value.setHex(0x105d78), g.uBottomColor.value.setHex(0x051522), g.uAuroraColor.value.setHex(0x38bdf8), baseAurora = 0.44, baseStar = 0.72) : d === "valley_storm" ? (g.uTopColor.value.setHex(1379620), g.uHorizonColor.value.setHex(2956093), g.uBottomColor.value.setHex(1116953), g.uAuroraColor.value.setHex(15485081), baseAurora = 0.3, baseStar = 0.7) : d === "valley_abyss" ? (g.uTopColor.value.setHex(1574670), g.uHorizonColor.value.setHex(3871257), g.uBottomColor.value.setHex(1181194), g.uAuroraColor.value.setHex(16347926), baseAurora = 0.34, baseStar = 0.65) : (g.uTopColor.value.setHex(988970), g.uHorizonColor.value.setHex(1981023), g.uBottomColor.value.setHex(1120295), g.uAuroraColor.value.setHex(2282478), baseAurora = 0.24, baseStar = 0.85), applySkyFx();
  }, x = (d) => {
    let pr = _gfxProfiles[curQ] || _gfxProfiles.high;
    for (builtSegs = pr.terrainSegs, s = d, mS(d), w(d); o.children.length > 0; ) {
      let A = o.children[0];
      o.remove(A), A instanceof Ne && r8(A);
    }
    l = null, c = [], u = [], h.clear(), p = [], f = [], m = [], M = [], physMats = [];
    let g = new Ne();
    o.add(g);
    let S = fS(d), E = new Si(), C = new da();
    if (d === "sky_throne") {
      let A = new qe({ map: _L(e, d, curQ), color: 0xf1f5f9, roughness: 0.68, metalness: 0.14 }), b = new qe({ color: 0x3b4d6b, roughness: 0.8, metalness: 0.22 }), _ = new qe({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.9, roughness: 0.22 }), rimMat = new qe({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.45, roughness: 0.26, metalness: 0.82 }), crysGeo = new Ma(1.5, 0);
      Rm.forEach((O) => {
        let Z = new Ne();
        Z.position.set(O.x, O.y, O.z);
        let z = new T(new kt(O.radius, O.radius * 0.94, 0.6, 22), A);
        z.position.y = -0.15, z.receiveShadow = true, Z.add(z);
        let Y = new T(new Ut(O.radius * 0.92, O.radius * 0.65, 10), b);
        Y.rotation.x = Math.PI, Y.position.y = -0.45 - O.radius * 0.32, Z.add(Y);
        let $ = new T(crysGeo, _);
        $.position.y = -O.radius * 0.66 - 0.8, Z.add($);
        let ie = new T(new ln(O.radius - 0.22, 0.17, 6, 32), rimMat);
        ie.rotation.x = Math.PI / 2, ie.position.y = 0.16, Z.add(ie), g.add(Z);
      });
      let N = new qe({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.52, roughness: 0.24, metalness: 0.32, transparent: true, opacity: 0.9 }), k = new sa({ color: 0xfde68a, transparent: true, opacity: 0.85 });
      cS.forEach((O) => {
        let Z = O.x2 - O.x1, z = O.z2 - O.z1, Y = Math.hypot(Z, z), $ = Math.atan2(Z, z), ie = new Ne();
        ie.position.set((O.x1 + O.x2) * 0.5, (O.y1 + O.y2) * 0.5, (O.z1 + O.z2) * 0.5), ie.rotation.y = $;
        let de = Math.atan2(O.y2 - O.y1, Y);
        ie.rotation.x = -de;
        let Se = new T(new We(O.halfWidth * 2, 0.22, Y + 0.8), N);
        Se.receiveShadow = true, ie.add(Se);
        let W = new T(new We(0.14, 0.14, Y), k);
        W.position.set(-O.halfWidth + 0.12, 0.26, 0);
        let pe = W.clone();
        pe.position.x = O.halfWidth - 0.12, ie.add(W, pe), g.add(ie);
      });
      let V = new sa({ color: 0xbae6fd, transparent: true, opacity: 0.16, side: la, depthWrite: false });
      for (let O = 0; O < 4; O++) {
        let Z = new T(new ti(18 + O * 16, 26 + O * 16, 40), V);
        Z.rotation.x = -Math.PI / 2, Z.position.y = -7.5 - O * 1.8, g.add(Z), M.push(Z);
      }
      let te = new sa({ color: 0x38bdf8, transparent: true, opacity: 0.88, side: la }), q = new qe({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.85 }), wpBaseGeo = new kt(1.6, 1.9, 0.18, 14), wpRingGeo = new ln(1.4, 0.08, 6, 22), altBaseGeo = new kt(2.6, 3, 0.3, 12), altPrismGeo = new Ma(0.85, 0), altPrismMat = new qe({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.1, roughness: 0.15 });
      ld.sky_throne.forEach((O) => {
        let Z = vo(d, O.x, O.z);
        if (O.kind === "wind_pad") {
          let z = new Ne();
          z.position.set(O.x, Z + 0.08, O.z);
          let Y = new T(wpBaseGeo, b), $ = new T(wpRingGeo, te);
          $.rotation.x = Math.PI / 2, $.position.y = 0.35, z.add(Y, $), g.add(z), f.push($);
        } else if (O.kind === "aether_altar") {
          let z = new Ne();
          z.position.set(O.x, Z + 0.1, O.z);
          let Y = new T(altBaseGeo, q), $ = new T(altPrismGeo, altPrismMat);
          $.position.y = 2, z.add(Y, $), g.add(z), m.push($);
        }
      });
      let H = new qe({ color: 0xe2e8f0, roughness: 0.42, metalness: 0.24 }), skyPRingGeo = new ln(0.76, 0.08, 6, 14);
      S.forEach((O) => {
        let Z = vo(d, O.x, O.z), z = new Ne();
        z.position.set(O.x, Z, O.z);
        let Y = new T(new kt(0.68, 0.85, O.height, 7), H);
        Y.position.y = O.height * 0.5, Y.castShadow = !a;
        let $ = new T(skyPRingGeo, q);
        $.rotation.x = Math.PI / 2, $.position.y = O.height * 0.78, z.add(Y, $), g.add(z);
      });
      // 4 lightweight Gerbang Angkasa (Celestial Sky Arches) framing cardinal bridge entrances (shared geometries)
      let archColGeo = new kt(0.36, 0.48, 6.2, 7), archBeamGeo = new We(6.8, 0.42, 0.56), archRingGeo = new ln(1.55, 0.14, 6, 18), archOrbGeo = new Ma(0.45, 0);
      [
        { x: 0, z: -16.2, ry: 0 },
        { x: 0, z: 16.2, ry: 0 },
        { x: 16.2, z: 0, ry: Math.PI / 2 },
        { x: -16.2, z: 0, ry: Math.PI / 2 }
      ].forEach((ag) => {
        let gy = vo(d, ag.x, ag.z), grp = new Ne();
        grp.position.set(ag.x, gy, ag.z), grp.rotation.y = ag.ry;
        let cL = new T(archColGeo, H);
        cL.position.set(-3.1, 3.1, 0);
        let cR = new T(archColGeo, H);
        cR.position.set(3.1, 3.1, 0);
        let beam = new T(archBeamGeo, H);
        beam.position.set(0, 6.25, 0);
        let crown = new T(archRingGeo, q);
        crown.position.set(0, 6.65, 0);
        let orb = new T(archOrbGeo, altPrismMat);
        orb.position.set(0, 6.65, 0);
        grp.add(cL, cR, beam, crown, orb), g.add(grp);
      });
      // Single InstancedMesh low-poly cloud puffs around sky islands (1 draw call, anti-heat)
      let cloudPuffs = [];
      for (let O = 0; O < 28; O++) {
        let ang = O / 28 * Math.PI * 2 + (O % 3) * 0.14;
        let dist = O % 2 === 0 ? 23.5 + (O % 5) * 4.2 : 47 + (O % 4) * 5.5;
        cloudPuffs.push({
          x: Math.cos(ang) * dist,
          y: -3.2 + (O % 4) * 0.72,
          z: Math.sin(ang) * dist,
          sx: 4.2 + (O % 3) * 1.9,
          sy: 1.05 + (O % 2) * 0.45,
          sz: 3.4 + ((O + 1) % 3) * 1.5,
          ry: ang * 0.7,
          hex: O % 3 === 0 ? 0xf8fafc : O % 3 === 1 ? 0xfef3c7 : 0xe0f2fe
        });
      }
      let cloudMat = new qe({ color: 0xffffff, emissive: 0x334155, emissiveIntensity: 0.14, roughness: 0.94, metalness: 0.02, flatShading: true });
      let cloudInst = new ui(new En(1, 0), cloudMat, cloudPuffs.length);
      cloudPuffs.forEach((cp, idx) => {
        E.position.set(cp.x, cp.y, cp.z), E.rotation.set(0, cp.ry, 0), E.scale.set(cp.sx, cp.sy, cp.sz), E.updateMatrix();
        cloudInst.setMatrixAt(idx, E.matrix);
        C.setHex(cp.hex), cloudInst.setColorAt(idx, C);
      });
      cloudInst.instanceMatrix.needsUpdate = true;
      if (cloudInst.instanceColor) cloudInst.instanceColor.needsUpdate = true;
      g.add(cloudInst);
      let se = new qe({ color: 0x334155, roughness: 0.52, metalness: 0.38 }), skyMonoCone = new Ut(1.7, 6.8, 6), skyMonoOct = new Ma(0.95, 0);
      for (let O = 0; O < 8; O++) {
        let Z = O / 8 * Math.PI * 2 + 0.25, z = Math.cos(Z) * 66, Y = Math.sin(Z) * 66, $ = new Ne();
        $.position.set(z, 14 + O % 2 * 3.5, Y);
        let ie = new T(skyMonoCone, se);
        ie.rotation.x = Math.PI;
        let de = new T(skyMonoOct, q);
        de.position.y = 4, $.add(ie, de), g.add($), c.push($);
      }
    } else {
      let segs = pr.terrainSegs, _ = new wi(220, 220, segs, segs);
      _.rotateX(-Math.PI / 2);
      let N = _.attributes.position, k = new Float32Array(N.count * 3), V = d === "frost_peaks", isCrater = d === "mist_crater", isCoral = d === "coral_maelstrom", te = new da(V ? 0x6c94b4 : isCrater ? 0x1a1513 : isCoral ? 0x0d3a4d : d === "valley_abyss" ? 2240040 : 2637359), q = new da(V ? 0xb4d2e6 : isCrater ? 0x2b2522 : isCoral ? 0x1c596b : d === "valley_storm" ? 3099971 : 3824192), H = new da(V ? 0x3b5978 : isCrater ? 0x3c2c24 : isCoral ? 0x3b6c7a : 4937059), se = new da(V ? 0x5c82a3 : isCrater ? 0x6b4734 : isCoral ? 0xc4b594 : 6583435), O = new da(V ? 0x38bdf8 : isCrater ? 0xea580c : isCoral ? 0x06b6d4 : 3886410), Z = new da();
      for (let Se = 0; Se < N.count; Se++) {
        let W = N.getX(Se), pe = N.getZ(Se), fe = dS(d, W, pe);
        N.setY(Se, fe);
        let Re = Math.hypot(W, pe), K = qy(W, pe, d);
        if (Re < 7.8) {
          let Pe = St.smoothstep(Re, 4, 7.8);
          Z.copy(H).lerp(q, Pe);
        } else {
          let riv = V ? null : ch(W, pe);
          if (riv && riv.inArc && riv.dist < 3.2) {
            let Ue = St.smoothstep(riv.dist, 1.1, 3.2);
            Z.copy(O).lerp(q, Ue);
          } else if (K < 2 && fe < 3.4) {
            let Pe = St.smoothstep(K, 0.7, 2);
            Z.copy(se).lerp(q, Pe);
          } else if (fe > 3.8) {
            let Pe = St.clamp((fe - 3.8) / 8, 0, 1);
            Z.copy(q).lerp(H, Pe);
          } else {
            let Pe = St.clamp((fe + 1.5) / 3.8, 0, 1);
            Z.copy(te).lerp(q, Pe);
          }
        }
        k[Se * 3] = Z.r, k[Se * 3 + 1] = Z.g, k[Se * 3 + 2] = Z.b;
      }
      _.setAttribute("color", new bs(k, 3)), _.computeVertexNormals();
      let z = _L(e, d, curQ), Y = new qe({ map: z, vertexColors: true, roughness: V ? 0.72 : 0.92, metalness: V ? 0.08 : 0.04 }), $ = new T(_, Y);
      if ($.receiveShadow = true, g.add($), V) {
        let Se = new Ho({ color: 8246268, emissive: 165063, emissiveIntensity: 0.28, roughness: 0.08, metalness: 0.15, clearcoat: pr.clearcoat, transparent: true, opacity: 0.82 });
        physMats.push(Se);
        let lakeGeo = new Es(1, 24);
        lakeGeo.rotateX(-Math.PI / 2), Xy.forEach((Ue) => {
          let Ge = new T(lakeGeo, Se);
          Ge.scale.set(Ue.rx, 1, Ue.rz);
          let nt = vo(d, Ue.x, Ue.z);
          Ge.position.set(Ue.x, nt + 0.04, Ue.z), Ge.receiveShadow = true, g.add(Ge);
        }), l = null;
        let W = new qe({ color: 4674921, roughness: 0.88 }), pe = new sa({ color: 16347926 }), fe = new sa({ color: 16486972, transparent: true, opacity: 0.38, side: la, depthWrite: false }), cfBaseGeo = new kt(0.85, 1.05, 0.35, 8), cfFlameGeo = new Ut(0.55, 1.35, 7);
        ld.frost_peaks.forEach((Ue) => {
          let ee = vo(d, Ue.x, Ue.z), Ge = new Ne();
          Ge.position.set(Ue.x, ee, Ue.z);
          let nt = new T(new ti(Ue.radius - 0.15, Ue.radius, 26), fe);
          nt.rotation.x = -Math.PI / 2, nt.position.y = 0.05;
          let rt = new T(cfBaseGeo, W);
          rt.position.y = 0.17;
          let Wt = new T(cfFlameGeo, pe);
          Wt.position.y = 0.85, Ge.add(nt, rt, Wt), g.add(Ge), p.push(Wt);
        });
        let Re = new Ho({ color: 0xbae6fd, emissive: 0x0ea5e9, emissiveIntensity: 0.34, roughness: 0.14, metalness: 0.18, clearcoat: pr.clearcoat * 0.55, transparent: true, opacity: 0.9, flatShading: true });
        physMats.push(Re);
        let iceBaseMat = new qe({ color: 0x263f59, roughness: 0.78, metalness: 0.18, flatShading: true });
        let iceCollarMat = new sa({ color: 0x38bdf8, transparent: true, opacity: 0.65 });
        let iceBaseGeo = new kt(1.22, 1.48, 0.42, 6);
        let iceTipGeo = new Ut(0.92, 1.25, 6);
        let iceCollarGeo = new ln(1.12, 0.06, 5, 14);
        S.forEach((Ue) => {
          let ee = vo(d, Ue.x, Ue.z);
          if (Ue.kind === "ice_pillar") {
            let Ge = new Ne();
            Ge.position.set(Ue.x, ee, Ue.z);
            let bPlinth = new T(iceBaseGeo, iceBaseMat);
            bPlinth.position.y = 0.2;
            let nt = new T(new kt(0.82, 1.22, Ue.height, 6), Re);
            nt.position.y = 0.36 + Ue.height * 0.5, nt.castShadow = !a;
            let rt = new T(iceTipGeo, Re);
            rt.position.y = 0.36 + Ue.height + 0.62;
            let collar = new T(iceCollarGeo, iceCollarMat);
            collar.rotation.x = Math.PI / 2, collar.position.y = 0.42;
            Ge.add(bPlinth, nt, rt, collar), g.add(Ge), h.set(Ue.id, Ge);
          }
        });
        // Antarctic faceted polar crystal clusters (replaces generic trees using 2 InstancedMesh draw calls)
        let K = S.filter((Ue) => Ue.kind === "tree");
        if (K.length > 0) {
          let Ue = new kt(0.32, 0.72, 1.15, 5);
          Ue.translate(0, 0.55, 0);
          let ee = new qe({ color: 0x2b4560, roughness: 0.8, metalness: 0.14, flatShading: true }), Ge = new ui(Ue, ee, K.length);
          let nt = new Ut(0.95, 3.6, 5);
          nt.translate(0, 2.35, 0);
          let rt = new qe({ color: 0xffffff, emissive: 0x0c4a6e, emissiveIntensity: 0.24, roughness: 0.28, metalness: 0.2, flatShading: true }), Wt = new ui(nt, rt, K.length);
          let polarTint = new da();
          K.forEach((Qt, qt) => {
            let jt = vo(d, Qt.x, Qt.z);
            let scH = 0.88 + (qt % 4) * 0.14;
            E.position.set(Qt.x, jt - 0.08, Qt.z), E.rotation.set((qt % 3 - 1) * 0.08, qt * 0.85, ((qt + 1) % 3 - 1) * 0.09), E.scale.set(0.95 + (qt % 3) * 0.1, scH, 0.95 + ((qt + 1) % 3) * 0.1), E.updateMatrix(), Ge.setMatrixAt(qt, E.matrix), Wt.setMatrixAt(qt, E.matrix);
            polarTint.setHex(qt % 3 === 0 ? 0xbae6fd : qt % 3 === 1 ? 0x7dd3fc : 0xcbd5e1);
            Wt.setColorAt(qt, polarTint);
          }), Ge.computeBoundingSphere(), Wt.computeBoundingSphere(), Wt.instanceColor && (Wt.instanceColor.needsUpdate = true), g.add(Ge, Wt);
        }
        // Antarctic glacier boulders with faceted ice-slate shading
        let Pe = S.filter((Ue) => Ue.kind === "rock");
        if (Pe.length > 0) {
          let Ue = new En(1, 0), ee = new qe({ color: 0xffffff, roughness: 0.56, metalness: 0.14, flatShading: true }), Ge = new ui(Ue, ee, Pe.length);
          let glacTint = new da();
          Pe.forEach((nt, rt) => {
            let Wt = vo(d, nt.x, nt.z);
            E.position.set(nt.x, Wt + 0.48, nt.z), E.rotation.set(rt * 0.4, rt * 1.1, rt * 0.2), E.scale.set(1.32, 0.92 + (rt % 3) * 0.16, 1.18), E.updateMatrix(), Ge.setMatrixAt(rt, E.matrix);
            glacTint.setHex(rt % 3 === 0 ? 0x6488a8 : rt % 3 === 1 ? 0x93c5fd : 0x476582);
            Ge.setColorAt(rt, glacTint);
          }), Ge.computeBoundingSphere(), Ge.instanceColor && (Ge.instanceColor.needsUpdate = true), g.add(Ge);
        }
        // Clear Antarctic arena boundary: 16 instanced polar glacier obelisks around playable perimeter
        let glacPerimCount = 16;
        let glacBaseGeo = new kt(0.65, 1.05, 2.5, 5);
        glacBaseGeo.translate(0, 1.25, 0);
        let glacTipGeo = new Ut(0.68, 2.2, 5);
        glacTipGeo.translate(0, 3.55, 0);
        let glacPerimBase = new ui(glacBaseGeo, iceBaseMat, glacPerimCount);
        let glacPerimTipMat = new qe({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.55, roughness: 0.24, metalness: 0.22, flatShading: true });
        let glacPerimTip = new ui(glacTipGeo, glacPerimTipMat, glacPerimCount);
        for (let gi = 0; gi < glacPerimCount; gi++) {
          let ga = gi / glacPerimCount * Math.PI * 2 + 0.12;
          let gx = Math.cos(ga) * 55.6, gz = Math.sin(ga) * 55.6;
          let gy = vo(d, gx, gz);
          E.position.set(gx, gy - 0.12, gz);
          E.rotation.set(0, -ga, 0);
          E.scale.set(1, 0.9 + (gi % 3) * 0.16, 1);
          E.updateMatrix();
          glacPerimBase.setMatrixAt(gi, E.matrix);
          glacPerimTip.setMatrixAt(gi, E.matrix);
        }
        glacPerimBase.computeBoundingSphere();
        glacPerimTip.computeBoundingSphere();
        g.add(glacPerimBase, glacPerimTip);
        // Lightweight translucent polar aurora ice rings around central sanctuary (reuses M rotation loop, zero GC)
        let frostRingMat = new sa({ color: 0x38bdf8, transparent: true, opacity: 0.14, side: la, depthWrite: false });
        for (let fi = 0; fi < 2; fi++) {
          let fRing = new T(new ti(11.5 + fi * 12.5, 12.9 + fi * 12.5, 32), frostRingMat);
          fRing.rotation.x = -Math.PI / 2;
          fRing.position.y = vo(d, 0, 0) + 0.08 + fi * 0.03;
          g.add(fRing);
          M.push(fRing);
        }
      } else {
        let Se = [];
        for (let ne = 0; ne <= 48; ne++) {
          let ue = St.lerp(-1.02, 2.22, ne / 48), $e = 24.5 + Math.sin(ue * 3) * 1.75;
          Se.push(new Ee(Math.cos(ue) * $e, -0.22, Math.sin(ue) * $e));
        }
        let W = new xo(), pe = [], fe = [], Re = 1.95;
        for (let ne = 0; ne < Se.length; ne++) {
          let ue = Se[ne], $e = new Ee(ue.x, 0, ue.z).normalize(), Ve = ue.clone().addScaledVector($e, -Re), he = ue.clone().addScaledVector($e, Re);
          if (pe.push(Ve.x, Ve.y, Ve.z, he.x, he.y, he.z), ne < Se.length - 1) {
            let At = ne * 2, Ft = ne * 2 + 1, lt = (ne + 1) * 2, aa = (ne + 1) * 2 + 1;
            fe.push(At, lt, Ft, Ft, lt, aa);
          }
        }
        W.setAttribute("position", new an(pe, 3)), W.setIndex(fe), W.computeVertexNormals();
        let K = new Ho({ color: d === "mist_crater" ? 0xea580c : d === "coral_maelstrom" ? 0x0891b2 : d === "valley_abyss" ? 9133302 : 959977, emissive: d === "mist_crater" ? 0xf97316 : d === "coral_maelstrom" ? 0x06b6d4 : d === "valley_abyss" ? 7153881 : 223649, emissiveIntensity: d === "mist_crater" ? 0.92 : d === "coral_maelstrom" ? 0.48 : 0.35, roughness: 0.14, metalness: 0.1, clearcoat: pr.clearcoat, transparent: true, opacity: d === "mist_crater" ? 0.9 : 0.82 });
        physMats.push(K), l = new T(W, K), l.receiveShadow = true, g.add(l);
        let _rStoneTex = getCarvedStoneTexture(e), _rTileTex = getAncientTileTexture(e), _rGoldTex = getGoldMetalTexture(e);
        let Pe = new qe({ color: d === "mist_crater" ? 0x473a34 : d === "coral_maelstrom" ? 0x7ca2ad : 0x7c8798, map: _rTileTex, roughness: 0.84, metalness: 0.14, flatShading: true }), plankGeo = new We(3.15, 0.25, 0.78), plankInst = new ui(plankGeo, Pe, o8.length * 8), plankIdx = 0;
        o8.forEach((ne) => {
          let sy = Math.sin(ne.yaw), cy = Math.cos(ne.yaw), $e = 8;
          for (let Ve = 0; Ve < $e; Ve++) {
            let he = Ve / ($e - 1) * 2 - 1, At = he * 2.65, Ft = 0.18 + Math.cos(he * (Math.PI / 2)) * 0.48;
            E.position.set(ne.x + sy * At, Ft, ne.z + cy * At), E.rotation.set(0, ne.yaw, 0), E.scale.set(1, 1, 1), E.updateMatrix(), plankInst.setMatrixAt(plankIdx++, E.matrix);
          }
        }), plankInst.receiveShadow = true, plankInst.computeBoundingSphere(), g.add(plankInst);
        let ee = new Ne();
        ee.position.set(0, vo(d, 0, -18), -18);
        let _archStoneMat = new qe({ color: d === "mist_crater" ? 0x332a26 : d === "coral_maelstrom" ? 0x5b828e : 0x6b7789, map: _rStoneTex, roughness: 0.86, metalness: 0.12, flatShading: true }), _archGoldMat = new qe({ color: d === "mist_crater" ? 0xf97316 : d === "coral_maelstrom" ? 0x38bdf8 : 0xe6c16d, map: _rGoldTex, emissive: d === "mist_crater" ? 0xea580c : 0x000000, emissiveIntensity: d === "mist_crater" ? 0.65 : 0, roughness: 0.34, metalness: 0.78, flatShading: true });
        let Ge = new We(0.75, 4.3, 0.75), nt = new T(Ge, _archStoneMat);
        nt.position.set(-2.3, 2.15, 0);
        let rt = new T(Ge, _archStoneMat);
        rt.position.set(2.3, 2.15, 0);
        let Wt = new T(new We(5.8, 0.7, 0.9), _archStoneMat);
        Wt.position.set(0, 4.45, 0);
        let _archTrim = new T(new We(6.0, 0.16, 0.96), _archGoldMat);
        _archTrim.position.set(0, 4.84, 0), ee.add(nt, rt, Wt, _archTrim), g.add(ee);
        let Qt = d === "valley_storm" ? [[-18, -20], [18, -20], [26, 20], [-26, 20]] : [[-16, -24], [22, -26], [28, 18], [-26, 20]], qt = new qe({ color: d === "mist_crater" ? 0x352b27 : 0x526074, map: _rStoneTex, roughness: 0.82, flatShading: true }), jt = new sa({ color: d === "mist_crater" ? 0xf97316 : d === "coral_maelstrom" ? 0x22d3ee : 2282478, transparent: true, opacity: 0.75, side: la }), wsBaseGeo = new kt(0.85, 1.05, 0.35, 8), wsRingGeo = new ln(0.7, 0.06, 6, 18);
        u = Qt.map(([ne, ue]) => {
          let $e = vo(d, ne, ue), Ve = new Ne();
          Ve.position.set(ne, $e, ue);
          let he = new T(wsBaseGeo, qt);
          he.position.y = 0.18;
          let At = new T(wsRingGeo, jt);
          return At.position.y = 1.35, Ve.add(he, At), g.add(Ve), { x: ne, z: ue, ringMesh: At, cooldown: 0 };
        });
        let fa = new qe({ color: d === "mist_crater" ? 0x2c2421 : d === "coral_maelstrom" ? 0x4b7482 : 0x627084, map: _rStoneTex, roughness: 0.88, metalness: 0.14, flatShading: true }), at = new qe({ color: d === "mist_crater" ? 0xfb923c : d === "coral_maelstrom" ? 0x22d3ee : d === "valley_abyss" ? 16347926 : 0xf59e0b, emissive: d === "mist_crater" ? 0xf97316 : d === "coral_maelstrom" ? 0x06b6d4 : d === "valley_abyss" ? 15357964 : 0xd97706, emissiveIntensity: d === "mist_crater" ? 1.25 : 0.9, roughness: 0.25 }), pilBaseGeo = new We(1.6, 0.44, 1.6), pilRingGeo = new ln(0.52, 0.055, 6, 14);
        S.filter((ne) => ne.kind === "pillar").forEach((ne, ue) => {
          let $e = vo(d, ne.x, ne.z), Ve = new Ne();
          Ve.position.set(ne.x, $e, ne.z);
          let he = new T(pilBaseGeo, fa);
          he.position.y = 0.22;
          let At = new T(new kt(d === "mist_crater" ? 0.36 : 0.45, d === "mist_crater" ? 0.64 : 0.58, ne.height, 6), fa);
          At.position.y = 0.44 + ne.height * 0.5, At.castShadow = !a;
          let Ft = new T(pilRingGeo, at);
          Ft.rotation.x = Math.PI / 2, Ft.position.y = 0.44 + ne.height * 0.65;
          Ve.add(he, At, Ft);
          if (d === "mist_crater") {
            // Second molten fissure collar on charred basalt crater pillars
            let Ft2 = new T(pilRingGeo, at);
            Ft2.rotation.x = Math.PI / 2, Ft2.scale.setScalar(1.12), Ft2.position.y = 0.44 + ne.height * 0.28;
            Ve.add(Ft2);
          } else if (d === "coral_maelstrom") {
            // Sea-pillar tide collar + weathered coral crown cap
            let Ft2 = new T(pilRingGeo, at);
            Ft2.rotation.x = Math.PI / 2, Ft2.scale.setScalar(1.18), Ft2.position.y = 0.44 + ne.height * 0.24;
            let seaCap = new T(pilBaseGeo, fa);
            seaCap.scale.set(0.76, 0.72, 0.76);
            seaCap.position.y = 0.44 + ne.height + 0.14;
            Ve.add(Ft2, seaCap);
          }
          Ve.rotation.y = ue * 0.7, g.add(Ve);
        });
        let ze = [];
        S.filter((ne) => ne.kind === "tree").forEach((ne, ue) => {
          ze.push({ x: ne.x, z: ne.z, scale: 1, rot: ue * 1.1 });
        });
        let Be = d === "valley_abyss" ? 91 : d === "mist_crater" ? 137 : d === "coral_maelstrom" ? 211 : 42, ha = () => (Be = (Be * 1664525 + 1013904223) % 4294967296, Be / 4294967296), ae = rd(d);
        for (let ne = 0; ne < 120; ne++) {
          let ue = ha() * Math.PI * 2, $e = 58 + ha() * 24, Ve = Math.cos(ue) * $e, he = Math.sin(ue) * $e;
          ae.some((At) => Math.hypot(Ve - At.x, he - At.z) < 5) || ze.push({ x: Ve, z: he, scale: 0.9 + ha() * 0.4, rot: ha() * Math.PI * 2 });
        }
        let Ca = ze.length, ga = new kt(d === "mist_crater" ? 0.14 : d === "coral_maelstrom" ? 0.32 : 0.18, d === "mist_crater" ? 0.34 : d === "coral_maelstrom" ? 0.54 : 0.28, d === "mist_crater" ? 2.4 : d === "coral_maelstrom" ? 1.55 : 1.8, 6);
        ga.translate(0, d === "mist_crater" ? 1.2 : d === "coral_maelstrom" ? 0.78 : 0.9, 0);
        let ra = new qe({ color: d === "mist_crater" ? 0x241d1a : d === "coral_maelstrom" ? 0x2a5666 : 4929062, roughness: d === "coral_maelstrom" ? 0.68 : 0.92, flatShading: true }), Ze = new ui(ga, ra, Ca), Nt = d === "mist_crater" ? new Ut(0.72, 2.35, 5) : d === "coral_maelstrom" ? new kt(1.48, 0.42, 1.35, 6) : new Ut(1.35, 2.5, 7);
        Nt.translate(0, d === "mist_crater" ? 2.45 : d === "coral_maelstrom" ? 1.88 : 2.35, 0);
        let It = d === "mist_crater" ? new Ut(0.32, 1.55, 5) : d === "coral_maelstrom" ? new kt(1.12, 0.34, 1.15, 5) : new Ut(0.95, 2, 7);
        It.translate(0, d === "mist_crater" ? 3.5 : d === "coral_maelstrom" ? 2.86 : 3.65, 0);
        let zt = new qe({ color: d === "mist_crater" ? 0x3b2c26 : d === "coral_maelstrom" ? 0xffffff : d === "valley_abyss" ? 2507828 : 2972220, emissive: d === "mist_crater" ? 0x431407 : d === "coral_maelstrom" ? 0x083344 : 0x000000, emissiveIntensity: d === "mist_crater" ? 0.35 : d === "coral_maelstrom" ? 0.28 : 0, roughness: d === "coral_maelstrom" ? 0.62 : 0.86, flatShading: true }), I = new ui(Nt, zt, Ca), R = new ui(It, zt, Ca);
        ze.forEach((ne, ue) => {
          let $e = vo(d, ne.x, ne.z);
          E.position.set(ne.x, $e - 0.08, ne.z), E.rotation.set(d === "mist_crater" ? (ue % 2 === 0 ? 0.12 : -0.1) : d === "coral_maelstrom" ? (ue % 2 === 0 ? 0.08 : -0.06) : 0, ne.rot, d === "mist_crater" ? (ue % 3 === 0 ? 0.14 : -0.08) : 0), E.scale.setScalar(ne.scale), E.updateMatrix(), Ze.setMatrixAt(ue, E.matrix), I.setMatrixAt(ue, E.matrix), R.setMatrixAt(ue, E.matrix);
          let Ve = 0.85 + ha() * 0.3;
          if (d === "coral_maelstrom") {
            // Vivid reef-coral cluster palette (coral-rose, warm reef-amber, glowing sea-teal) contrasting with deep ocean rock
            ue % 3 === 0 ? C.setRGB(0.92 * Ve, 0.36 * Ve, 0.46 * Ve) : ue % 3 === 1 ? C.setRGB(0.95 * Ve, 0.58 * Ve, 0.24 * Ve) : C.setRGB(0.14 * Ve, 0.78 * Ve, 0.82 * Ve);
          } else if (d === "mist_crater") {
            // Scorched ash-root spires near crater, muted misty-olive & charred ember-bark on forest rim
            ue % 3 === 0 ? C.setRGB(0.56 * Ve, 0.24 * Ve, 0.12 * Ve) : ue % 2 === 0 ? C.setRGB(0.24 * Ve, 0.2 * Ve, 0.18 * Ve) : C.setRGB(0.26 * Ve, 0.32 * Ve, 0.22 * Ve);
          } else {
            C.setRGB(0.18 * Ve, 0.38 * Ve, 0.24 * Ve);
          }
          I.setColorAt(ue, C), R.setColorAt(ue, C);
        }), Ze.computeBoundingSphere(), I.computeBoundingSphere(), R.computeBoundingSphere(), g.add(Ze, I, R);
        let me = S.filter((ne) => ne.kind === "rock"), ot = new En(0.95, 0), He = new qe({ color: d === "mist_crater" ? 0x2e2623 : d === "coral_maelstrom" ? 0x366474 : 6583435, roughness: d === "coral_maelstrom" ? 0.66 : 0.9, metalness: d === "coral_maelstrom" ? 0.14 : 0.08, flatShading: true }), ht = me.length + 45, xt = new ui(ot, He, ht);
        me.forEach((ne, ue) => {
          let $e = vo(d, ne.x, ne.z);
          E.position.set(ne.x, $e + 0.38, ne.z), E.rotation.set(ue * 0.3, ue * 1.1, 0), E.scale.set(1.15, 0.82, 1.08), E.updateMatrix(), xt.setMatrixAt(ue, E.matrix);
        });
        for (let ne = me.length; ne < ht; ne++) {
          let ue = ha() * Math.PI * 2, $e = 58 + ha() * 20, Ve = Math.cos(ue) * $e, he = Math.sin(ue) * $e, At = vo(d, Ve, he), Ft = 0.8 + ha() * 1.3;
          E.position.set(Ve, At + Ft * 0.25, he), E.rotation.set(ha() * 2, ha() * 3, ha() * 2), E.scale.set(Ft * 1.15, Ft * 0.78, Ft), E.updateMatrix(), xt.setMatrixAt(ne, E.matrix);
        }
        xt.computeBoundingSphere(), g.add(xt);
        let ke = 46, Ae = new Ut(0.18, 0.72, 6);
        Ae.translate(0, 0.36, 0);
        let yt = new qe({ color: d === "mist_crater" ? 0xf97316 : d === "coral_maelstrom" ? 0x22d3ee : d === "valley_abyss" ? 16007006 : 2282478, emissive: d === "mist_crater" ? 0xea580c : d === "coral_maelstrom" ? 0x06b6d4 : d === "valley_abyss" ? 12456508 : 561586, emissiveIntensity: d === "mist_crater" ? 1.35 : 0.9, roughness: 0.2 }), X = new ui(Ae, yt, ke);
        for (let ne = 0; ne < ke; ne++) {
          let ue = ha() * Math.PI * 2, $e = 10 + ha() * 46, Ve = Math.cos(ue) * $e, he = Math.sin(ue) * $e, At = vo(d, Ve, he), Ft = 0.8 + ha() * 0.75;
          E.position.set(Ve, At - 0.05, he), E.rotation.set((ha() - 0.5) * 0.4, ha() * Math.PI, (ha() - 0.5) * 0.4), E.scale.setScalar(Ft), E.updateMatrix(), X.setMatrixAt(ne, E.matrix);
        }
        X.computeBoundingSphere(), g.add(X);
        if (d === "mist_crater") {
          // Lightweight instanced glowing basalt magma cracks flush on crater floor (1 draw call, zero smoke overhead)
          let crackCount = 26;
          let crackGeo = new We(0.28, 0.06, 3.2);
          let crackMat = new sa({ color: 0xf97316, transparent: true, opacity: 0.78, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
          let crackInst = new ui(crackGeo, crackMat, crackCount);
          for (let ci0 = 0; ci0 < crackCount; ci0++) {
            let ang = (ci0 / crackCount) * Math.PI * 2 + (ha() - 0.5) * 0.24;
            let rad = 9.5 + ha() * 34;
            let cx = Math.cos(ang) * rad, cz = Math.sin(ang) * rad, cy = vo(d, cx, cz);
            E.position.set(cx, cy + 0.05, cz);
            E.rotation.set(0, ha() * Math.PI, 0);
            E.scale.set(0.75 + ha() * 0.7, 1, 0.7 + ha() * 0.85);
            E.updateMatrix();
            crackInst.setMatrixAt(ci0, E.matrix);
          }
          crackInst.computeBoundingSphere();
          g.add(crackInst);
        } else if (d === "coral_maelstrom") {
          // Lightweight instanced reef perimeter beacons (clear coastal arena boundary) + 2 swirling storm-vortex floor rings
          let rimCount = 16;
          let rimGeo = new kt(0.52, 0.95, 3.6, 6);
          rimGeo.translate(0, 1.8, 0);
          let rimInst = new ui(rimGeo, fa, rimCount);
          let rimCapGeo = new Ma(0.46, 0);
          rimCapGeo.translate(0, 4.05, 0);
          let rimCapInst = new ui(rimCapGeo, at, rimCount);
          for (let ri0 = 0; ri0 < rimCount; ri0++) {
            let ang = (ri0 / rimCount) * Math.PI * 2;
            let rx = Math.cos(ang) * 55.6, rz = Math.sin(ang) * 55.6, ry = vo(d, rx, rz);
            E.position.set(rx, ry - 0.15, rz);
            E.rotation.set(0, -ang, 0);
            E.scale.set(1, 0.9 + (ri0 % 2) * 0.24, 1);
            E.updateMatrix();
            rimInst.setMatrixAt(ri0, E.matrix);
            rimCapInst.setMatrixAt(ri0, E.matrix);
          }
          rimInst.computeBoundingSphere();
          rimCapInst.computeBoundingSphere();
          g.add(rimInst, rimCapInst);
          let vortexMat = new sa({ color: 0x38bdf8, transparent: true, opacity: 0.28, side: la, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
          let vortexY = vo(d, 0, -24) + 0.14;
          let vRingA = new T(new ti(5.8, 7.1, 26), vortexMat);
          vRingA.rotation.x = -Math.PI / 2;
          vRingA.position.set(0, vortexY, -24);
          let vRingB = new T(new ti(10.6, 11.7, 30), vortexMat);
          vRingB.rotation.x = -Math.PI / 2;
          vRingB.position.set(0, vortexY + 0.02, -24);
          g.add(vRingA, vRingB);
          M.push(vRingA, vRingB);
        }
      }
      let ie = new qe({ color: V ? 3718648 : d === "mist_crater" ? 0x261d19 : d === "coral_maelstrom" ? 0x164e63 : 3359061, roughness: 0.65, metalness: 0.28 }), de = new qe({ color: V ? 12248829 : d === "mist_crater" ? 0xf97316 : d === "coral_maelstrom" ? 0x22d3ee : 16096779, emissive: V ? 165063 : d === "mist_crater" ? 0xea580c : d === "coral_maelstrom" ? 0x06b6d4 : 14251782, emissiveIntensity: d === "mist_crater" ? 1.35 : 1.1, roughness: 0.2 }), monoConeGeo = new Ut(1.6, 6.4, 6), monoOctGeo = new Ma(0.85, 0);
      for (let Se = 0; Se < 8; Se++) {
        let W = Se / 8 * Math.PI * 2 + 0.2, pe = 68, fe = new Ne();
        fe.position.set(Math.cos(W) * pe, 14.5 + Se % 2 * 3, Math.sin(W) * pe);
        let Re = new T(monoConeGeo, ie);
        Re.rotation.x = Math.PI;
        let K = new T(monoOctGeo, de);
        K.position.y = 3.8, fe.add(Re, K), g.add(fe), c.push(fe);
      }
    }
  };
  let runMapCtrl = createProceduralRunMapController(t, a);
  return x(n), runMapCtrl.regenerate(n), { get waterMesh() {
    return l;
  }, get floatingMonoliths() {
    return c;
  }, get windWaystones() {
    return u;
  }, skyDome: i, icePillarMeshes: h, get campfireFlames() {
    return p;
  }, get windPadRings() {
    return f;
  }, get altarPrisms() {
    return m;
  }, get cloudSeaRings() {
    return M;
  }, get runMapGroup() {
    return runMapCtrl.group;
  }, rebuildBiome: (d, force = false) => {
    (force || d !== s) && x(d);
  }, regenerateRunMap: (biomeId = s, seed = null, levelId = 1) => {
    return runMapCtrl.regenerate(biomeId || s, seed, levelId);
  }, setRunProgress: (progressState) => {
    return runMapCtrl.setProgress(progressState);
  }, updateDynamicMap: (dt, elapsed, playerX = 0, playerZ = 0, quality = curQ) => {
    runMapCtrl.update(dt, elapsed, playerX, playerZ, quality || curQ);
  }, getCheckpoints: () => {
    return runMapCtrl.getCheckpoints();
  }, activateCheckpoint: (cpId) => {
    return runMapCtrl.activateCheckpoint(cpId);
  }, syncCheckpoints: (reachedIds) => {
    return runMapCtrl.syncCheckpoints(reachedIds);
  }, getRunLayoutSummary: () => {
    return runMapCtrl.getSummary();
  }, disposeRunMap: () => {
    runMapCtrl.dispose();
  }, applyQuality: (q) => {
    curQ = q;
    let pr = _gfxProfiles[q] || _gfxProfiles.high;
    applySkyFx();
    for (let pm2 of physMats) pm2.clearcoat !== pr.clearcoat && (pm2.clearcoat = pr.clearcoat, pm2.needsUpdate = true);
    s !== "sky_throne" && builtSegs !== pr.terrainSegs && x(s);
  }, getBiomeId: () => s, getColliders: () => {
    const baseCols = fS(s);
    const runCols = runMapCtrl.getColliders();
    return runCols.length > 0 ? baseCols.concat(runCols) : baseCols;
  }, setIcePillarBroken: (d, g) => {
    let S = h.get(d);
    S && (S.visible = !g);
  } };
}

// Pre-allocated color helpers for zero-GC dynamic pathway transitions
const _morphTargetColor = new da();
const _morphDormantColor = new da(0x38bdf8);
const _morphActiveColor = new da(0x34d399);
const _morphAwakenedColor = new da(0xf59e0b);
let _runSeedCounter = 0;

/**
 * Generator Ruangan Prosedural & Elemen Map Dinamis (ringan & bersih saat reset):
 *  - Tiap ronde baru (Start / Retry / New Run), menyusun 4-5 modul ruangan acak
 *    di sepanjang jalur aman menuju relik & gerbang keluar (tanpa celah lompat mustahil).
 *  - Menyediakan jembatan energi yang naik halus, dinding segel yang bergeser terbuka,
 *    platform teras bertingkat, serta batu cahaya penunjuk jalur yang berubah warna saat
 *    sakelar aktif atau relik terkumpul.
 *  - Membersihkan seluruh geometri & material lama lewat `disposeObjectTree` saat reset.
 */
function createProceduralRunMapController(parentGroup, isSoftwareGl = false) {
  const group = new Ne();
  group.name = "procedural_run_map";
  parentGroup.add(group);

  // Pool geometri & material bersama untuk seluruh ronde agar Retry/New Run bebas alokasi GPU berulang
  const _spanL = 6.2;
  const _plankCount = 4;
  const _plankLen = _spanL / _plankCount - 0.14;
  const geoPool = {
    col: _markShared(new kt(0.38, 0.48, 2.7, 6)),
    colCap: _markShared(new We(1.05, 0.24, 1.05)),
    crystal: _markShared(new Ma(0.24, 0)),
    guideBase: _markShared(new kt(0.45, 0.56, 0.14, 6)),
    guideGem: _markShared(new Ma(0.16, 0)),
    courtyardDeck: _markShared(new We(7.4, 0.34, 8.4)),
    courtyardStrip: _markShared(new We(0.42, 0.06, 7.6)),
    terraceLower: _markShared(new We(7.6, 0.44, 9.4)),
    terraceUpper: _markShared(new We(5.4, 0.46, 5.0)),
    terraceRune: _markShared(new We(5.55, 0.08, 0.24)),
    terraceRamp: _markShared(new We(4.2, 0.16, 2.1)),
    terracePylon: _markShared(new kt(0.28, 0.36, 1.5, 6)),
    gateFloor: _markShared(new We(8.4, 0.28, 6.8)),
    gateGuide: _markShared(new We(0.55, 0.05, 6.4)),
    gateBeam: _markShared(new We(8.6, 0.45, 0.85)),
    gateLeaf: _markShared(new We(2.2, 2.35, 0.72)),
    gateSeam: _markShared(new We(0.22, 1.9, 0.78)),
    bridgePad: _markShared(new We(5.4, 0.56, 2.6)),
    bridgeRamp: _markShared(new We(3.6, 0.14, 1.5)),
    bridgePlank: _markShared(new We(3.7, 0.22, _plankLen)),
    bridgeRail: _markShared(new We(0.12, 0.12, _spanL)),
    brazierBowl: _markShared(new kt(0.36, 0.2, 0.32, 6)),
    brazierFlame: _markShared(new Ut(0.2, 0.48, 5)),
    cpBase: _markShared(new kt(2.15, 2.45, 0.26, 10)),
    cpRing: _markShared(new ln(1.92, 0.08, 6, 20)),
    cpPillar: _markShared(new kt(0.22, 0.28, 2.1, 6)),
    cpLintel: _markShared(new We(3.65, 0.3, 0.52)),
    cpCrystal: _markShared(new Ma(0.34, 0)),
    cpBeam: _markShared(new kt(0.22, 0.65, 11.5, 10, 1, true)),
    signPost: _markShared(new kt(0.2, 0.28, 2.2, 6)),
    signArrow: _markShared(new Ut(0.36, 0.92, 4)),
  };

  const _runTex = getProceduralTextureSet(4);
  const matPool = {
    stone: _markShared(new qe({ color: 0x6b778a, map: _runTex.ancientTile, roughness: 0.84, metalness: 0.14, flatShading: true })),
    trim: _markShared(new qe({ color: 0xc29e5a, map: _runTex.goldMetal, roughness: 0.38, metalness: 0.68, flatShading: true })),
    wall: _markShared(new qe({ color: 0x526074, map: _runTex.carvedStone, roughness: 0.82, metalness: 0.16, flatShading: true })),
    brazierMetal: _markShared(new qe({ color: 0xd4a94e, map: _runTex.goldMetal, roughness: 0.34, metalness: 0.78, flatShading: true })),
    brazierFlame: _markShared(new qe({ color: 0xfbbf24, emissive: 0xf97316, emissiveIntensity: 1.85, roughness: 0.2, metalness: 0.05, flatShading: true })),
    cpDormant: _markShared(new qe({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.75, roughness: 0.24, metalness: 0.35, flatShading: true })),
    cpActive: _markShared(new qe({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 1.55, roughness: 0.18, metalness: 0.3, flatShading: true })),
    cpBeam: _markShared(new sa({ color: 0x34d399, transparent: true, opacity: 0.2, side: la, depthWrite: false })),
    guide: _markShared(
      new qe({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.55,
        roughness: 0.22,
        metalness: 0.35,
        flatShading: true,
      })
    ),
    gateSeam: _markShared(
      new qe({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.75,
        roughness: 0.25,
        metalness: 0.4,
      })
    ),
    bridges: Array.from({ length: 3 }, () =>
      _markShared(
        new qe({
          color: 0x22d3ee,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.4,
          roughness: 0.22,
          metalness: 0.35,
          transparent: true,
          opacity: 0.32,
          flatShading: true,
        })
      )
    ),
    rails: Array.from({ length: 3 }, () =>
      _markShared(
        new sa({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.25,
        })
      )
    ),
  };

  let disposed = false;
  let currentSeed = 0;
  let currentBiome = "valley_dawn";
  let currentLevelId = 1;
  let _cullTick = 0;
  let runColliders = [];
  let dynamicBridges = [];
  let shiftingWalls = [];
  let movingTerraces = [];
  let guideMaterials = [];
  let floatingRunCrystals = [];
  let brazierFlames = [];
  let checkpoints = [];
  let cullables = [];
  let roomSummaries = [];
  let lastProgress = {
    switchActivated: false,
    relicsCollected: 0,
    relicTarget: 4,
    portalAwakened: false,
  };

  const clearRunGroup = () => {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      r8(child, false);
    }
    _activeRunSurfaces = [];
    runColliders = [];
    dynamicBridges = [];
    shiftingWalls = [];
    movingTerraces = [];
    guideMaterials = [];
    floatingRunCrystals = [];
    brazierFlames = [];
    checkpoints = [];
    cullables = [];
    roomSummaries = [];
    _cullTick = 0;
  };

  const getBaseGround = (biomeId, x, z) => {
    if (biomeId === "sky_throne") {
      const h = SL(x, z);
      return h !== null ? h : 0.4;
    }
    return dS(biomeId, x, z);
  };

  const buildPaletteForBiome = (biomeId) => {
    if (biomeId === "frost_peaks") {
      return {
        stone: 0x94a3b8,
        trim: 0xd6b877,
        accent: 0x38bdf8,
        wall: 0x64748b,
        bridge: 0x7dd3fc,
      };
    }
    if (biomeId === "sky_throne") {
      return {
        stone: 0x78849a,
        trim: 0xe6c878,
        accent: 0xc084fc,
        wall: 0x56637a,
        bridge: 0xa855f7,
      };
    }
    if (biomeId === "mist_crater") {
      return {
        stone: 0x5c4b43,
        trim: 0xf97316,
        accent: 0xfb923c,
        wall: 0x3f332e,
        bridge: 0xea580c,
      };
    }
    if (biomeId === "coral_maelstrom") {
      return {
        stone: 0x4b7482,
        trim: 0x22d3ee,
        accent: 0x06b6d4,
        wall: 0x2f5360,
        bridge: 0x38bdf8,
      };
    }
    if (biomeId === "valley_abyss") {
      return {
        stone: 0x5c5b66,
        trim: 0xd99b43,
        accent: 0xf97316,
        wall: 0x45444e,
        bridge: 0xf59e0b,
      };
    }
    return {
      stone: 0x758296,
      trim: 0xdab45d,
      accent: 0xf59e0b,
      wall: 0x566478,
      bridge: 0x38bdf8,
    };
  };

  const registerWalkableSurface = ({
    x,
    z,
    yaw,
    halfW,
    halfL,
    baseY,
    topY,
    walkable = true,
    rampSlope = false,
    rampLength = 1.6,
  }) => {
    const surface = {
      x,
      z,
      cosY: Math.cos(-yaw),
      sinY: Math.sin(-yaw),
      halfW,
      halfL,
      baseY,
      topY,
      walkable,
      rampSlope,
      rampLength,
    };
    _activeRunSurfaces.push(surface);
    return surface;
  };

  const regenerate = (biomeId = "valley_dawn", explicitSeed = null, levelId = 1) => {
    if (disposed) return getSummary();
    clearRunGroup();
    currentBiome = biomeId;
    currentLevelId = Math.max(1, Math.min(50, Number(levelId) || 1));
    _runSeedCounter += 1;
    currentSeed =
      typeof explicitSeed === "number"
        ? explicitSeed >>> 0
        : ((Date.now() ^ (_runSeedCounter * 2654435761)) >>> 0) || 1337;

    const rng = vL(currentSeed);
    const pal = buildPaletteForBiome(biomeId);
    const castShadows = !isSoftwareGl;

    const runRoot = new Ne();
    runRoot.name = `run_seed_${currentSeed}`;
    group.add(runRoot);

    // Perbarui warna pada material pool bersama (tanpa membuat shader/material baru)
    const stoneMat = matPool.stone;
    const trimMat = matPool.trim;
    const wallMat = matPool.wall;
    const guideMat = matPool.guide;
    stoneMat.color.setHex(pal.stone);
    trimMat.color.setHex(pal.trim);
    wallMat.color.setHex(pal.wall);
    guideMat.color.setHex(0x38bdf8);
    guideMat.emissive.setHex(0x38bdf8);
    guideMat.emissiveIntensity = 0.55;
    matPool.gateSeam.color.setHex(0x38bdf8);
    matPool.gateSeam.emissive.setHex(0x0284c7);
    matPool.gateSeam.emissiveIntensity = 0.75;
    guideMaterials.push(guideMat);

    const relicSpots = rd(biomeId);
    const staticCols = fS(biomeId);
    const switchZ = biomeId === "sky_throne" ? -7.5 : -13.5;

    // Pilih 4-5 koridor kandidat yang menghubungkan area awal ke arah relik dengan jarak aman
    const candidateSlots =
      biomeId === "sky_throne"
        ? [
            { x: 0, z: -19.5, yaw: 0, targetRelic: 0, slotKind: "sky_north" },
            { x: 19.5, z: 0, yaw: Math.PI / 2, targetRelic: 1, slotKind: "sky_east" },
            { x: -19.5, z: 0, yaw: -Math.PI / 2, targetRelic: 2, slotKind: "sky_west" },
            { x: 0, z: 19.5, yaw: Math.PI, targetRelic: 3, slotKind: "sky_south" },
            { x: 15.5, z: -15.5, yaw: Math.PI * 0.25, targetRelic: 5, slotKind: "sky_ne" },
            { x: -15.5, z: 15.5, yaw: -Math.PI * 0.75, targetRelic: 4, slotKind: "sky_sw" },
          ]
        : relicSpots.slice(0, 6).map((spot, idx) => {
            const t = 0.44 + rng() * 0.16; // posisi tengah koridor (15m - 24m dari pusat)
            const rx = spot.x * t;
            const rz = spot.z * t;
            const yaw = Math.atan2(spot.x, spot.z);
            return { x: rx, z: rz, yaw, targetRelic: idx, slotKind: `spoke_${idx}` };
          });

    // Acak urutan kandidat setiap ronde (Fisher-Yates deterministik dengan seed ronde)
    for (let i = candidateSlots.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = candidateSlots[i];
      candidateSlots[i] = candidateSlots[j];
      candidateSlots[j] = tmp;
    }

    // Pastikan setiap ronde punya variasi lengkap: gerbang bergeser, jembatan dinamis, teras, & pelataran pilar
    const archetypeDeck = [
      "shifting_gate_hall",
      "morph_bridge_chamber",
      "stepped_terrace",
      "pillared_courtyard",
      "morph_bridge_chamber",
    ];
    const pickedSlots = [];
    for (const slot of candidateSlots) {
      if (pickedSlots.length >= 5) break;
      const nearSpawn = Math.hypot(slot.x - 0, slot.z - 5.5) < 9.5;
      const nearPortal = Math.hypot(slot.x, slot.z) < 10.5;
      const nearSwitch = Math.hypot(slot.x - 0, slot.z - switchZ) < 6.2;
      const nearRelic = relicSpots.some((r) => Math.hypot(slot.x - r.x, slot.z - r.z) < 6.0);
      const nearOtherRoom = pickedSlots.some((p) => Math.hypot(slot.x - p.x, slot.z - p.z) < 12.5);
      const onRiver =
        biomeId !== "frost_peaks" &&
        biomeId !== "sky_throne" &&
        ch(slot.x, slot.z).inArc &&
        ch(slot.x, slot.z).dist < 4.2;
      if (nearSpawn || nearPortal || nearSwitch || nearRelic || nearOtherRoom || onRiver) continue;
      pickedSlots.push(slot);
    }

    // Fallback aman jika bioma padat sehingga selalu minimal 3 ruangan terbentuk
    if (pickedSlots.length < 3) {
      const fallbacks = [
        { x: -15, z: -10, yaw: Math.atan2(-15, -10), targetRelic: 2, slotKind: "fb_w" },
        { x: 16, z: 12, yaw: Math.atan2(16, 12), targetRelic: 3, slotKind: "fb_se" },
        { x: -14, z: 18, yaw: Math.atan2(-14, 18), targetRelic: 4, slotKind: "fb_sw" },
      ];
      for (const fb of fallbacks) {
        if (pickedSlots.length >= 4) break;
        if (biomeId === "sky_throne" && SL(fb.x, fb.z) === null) continue;
        if (!pickedSlots.some((p) => Math.hypot(fb.x - p.x, fb.z - p.z) < 11)) {
          pickedSlots.push(fb);
        }
      }
    }

    const safeAddCollider = (col) => {
      // Pastikan kolider ruangan tidak menabrak titik awal (0,5.5), portal (0,0), atau relik
      if (Math.hypot(col.x, col.z - 5.5) < 4.0) return null;
      if (Math.hypot(col.x, col.z) < 4.5) return null;
      if (Math.hypot(col.x, col.z - switchZ) < 3.0) return null;
      if (relicSpots.some((r) => Math.hypot(col.x - r.x, col.z - r.z) < 3.6)) return null;
      if (staticCols.some((c) => Math.hypot(col.x - c.x, col.z - c.z) < c.radius + col.radius + 0.5)) {
        return null;
      }
      runColliders.push(col);
      return col;
    };

    // Bangun tiap modul ruangan acak dengan geometri & material bersama dari pool
    pickedSlots.forEach((slot, idx) => {
      const archetype = archetypeDeck[idx % archetypeDeck.length];
      const baseY = getBaseGround(biomeId, slot.x, slot.z);
      const roomGroup = new Ne();
      roomGroup.position.set(slot.x, baseY, slot.z);
      roomGroup.rotation.y = slot.yaw;
      runRoot.add(roomGroup);

      const cosY = Math.cos(slot.yaw);
      const sinY = Math.sin(slot.yaw);
      const toWorld = (lx, lz) => ({
        x: slot.x + lx * cosY + lz * sinY,
        z: slot.z - lx * sinY + lz * cosY,
      });

      if (archetype === "pillared_courtyard") {
        const deckW = 7.4;
        const deckL = 8.4;
        const deckH = 0.34;
        const deck = new T(geoPool.courtyardDeck, stoneMat);
        deck.position.y = deckH * 0.5;
        deck.receiveShadow = true;
        roomGroup.add(deck);

        const strip = new T(geoPool.courtyardStrip, guideMat);
        strip.position.y = deckH + 0.03;
        roomGroup.add(strip);

        registerWalkableSurface({
          x: slot.x,
          z: slot.z,
          yaw: slot.yaw,
          halfW: deckW * 0.5,
          halfL: deckL * 0.5,
          baseY,
          topY: baseY + deckH,
          walkable: true,
          rampSlope: true,
          rampLength: 1.2,
        });

        const corners = [
          [-3.1, -3.4],
          [3.1, -3.4],
          [-3.1, 3.4],
          [3.1, 3.4],
        ];
        corners.forEach(([cx, cz], cIdx) => {
          const colMesh = new T(geoPool.col, wallMat);
          colMesh.position.set(cx, deckH + 1.35, cz);
          colMesh.castShadow = castShadows;
          const cap = new T(geoPool.colCap, trimMat);
          cap.position.set(cx, deckH + 2.75, cz);
          if (cIdx % 2 === 0) {
            const bowl = new T(geoPool.brazierBowl, matPool.brazierMetal);
            bowl.position.set(cx, deckH + 3.02, cz);
            const flame = new T(geoPool.brazierFlame, matPool.brazierFlame);
            flame.position.set(cx, deckH + 3.38, cz);
            roomGroup.add(colMesh, cap, bowl, flame);
            brazierFlames.push({ mesh: flame, baseY: deckH + 3.38, phase: idx * 1.4 + cIdx * 0.9 });
          } else {
            const crys = new T(geoPool.crystal, guideMat);
            crys.position.set(cx, deckH + 3.18, cz);
            roomGroup.add(colMesh, cap, crys);
            floatingRunCrystals.push({ mesh: crys, baseY: deckH + 3.18, phase: idx + cIdx * 0.9 });
          }

          const wp = toWorld(cx, cz);
          safeAddCollider({
            id: `run_room_${idx}_col_${cIdx}`,
            kind: "pillar",
            x: wp.x,
            z: wp.z,
            radius: 0.62,
            height: 3.1,
            disabled: false,
          });
        });
      } else if (archetype === "stepped_terrace") {
        const baseW = 7.6;
        const baseL = 9.4;
        const tier1H = 0.44;
        const tier2H = 0.46;

        const lowerDeck = new T(geoPool.terraceLower, stoneMat);
        lowerDeck.position.y = tier1H * 0.5;
        lowerDeck.receiveShadow = true;
        roomGroup.add(lowerDeck);

        const upperGroup = new Ne();
        const upperDeck = new T(geoPool.terraceUpper, trimMat);
        upperDeck.position.y = tier1H + tier2H * 0.5;
        upperDeck.receiveShadow = true;
        const runeFrame = new T(geoPool.terraceRune, guideMat);
        runeFrame.position.set(0, tier1H + tier2H + 0.04, 2.35);
        const runeFrame2 = new T(geoPool.terraceRune, guideMat);
        runeFrame2.position.set(0, tier1H + tier2H + 0.04, -2.35);
        upperGroup.add(upperDeck, runeFrame, runeFrame2);
        roomGroup.add(upperGroup);

        const rampFront = new T(geoPool.terraceRamp, stoneMat);
        rampFront.position.set(0, tier1H + 0.22, 3.45);
        rampFront.rotation.x = 0.22;
        const rampBack = new T(geoPool.terraceRamp, stoneMat);
        rampBack.position.set(0, tier1H + 0.22, -3.45);
        rampBack.rotation.x = -0.22;
        roomGroup.add(rampFront, rampBack);

        [-3.2, 3.2].forEach((px, pIdx) => {
          const pylon = new T(geoPool.terracePylon, wallMat);
          pylon.position.set(px, tier1H + 0.75, 0);
          const crys = new T(geoPool.crystal, guideMat);
          crys.position.set(px, tier1H + 1.82, 0);
          roomGroup.add(pylon, crys);
          floatingRunCrystals.push({ mesh: crys, baseY: tier1H + 1.82, phase: idx * 1.3 + pIdx });
        });

        registerWalkableSurface({
          x: slot.x,
          z: slot.z,
          yaw: slot.yaw,
          halfW: baseW * 0.5,
          halfL: baseL * 0.5,
          baseY,
          topY: baseY + tier1H,
          walkable: true,
          rampSlope: true,
          rampLength: 1.4,
        });

        const upperSurface = registerWalkableSurface({
          x: slot.x,
          z: slot.z,
          yaw: slot.yaw,
          halfW: 2.75,
          halfL: 3.9,
          baseY: baseY + tier1H,
          topY: baseY + tier1H + tier2H,
          walkable: true,
          rampSlope: true,
          rampLength: 1.65,
        });

        movingTerraces.push({
          group: upperGroup,
          surface: upperSurface,
          baseTopY: baseY + tier1H + tier2H,
          liftDelta: 0.28,
          triggerRelics: 1,
          currentMorph: 0,
          targetMorph: 0,
        });
      } else if (archetype === "shifting_gate_hall") {
        const deckW = 8.4;
        const deckL = 6.8;
        const deckH = 0.28;
        const floor = new T(geoPool.gateFloor, stoneMat);
        floor.position.y = deckH * 0.5;
        floor.receiveShadow = true;
        roomGroup.add(floor);

        const guideLine = new T(geoPool.gateGuide, guideMat);
        guideLine.position.y = deckH + 0.03;
        roomGroup.add(guideLine);

        registerWalkableSurface({
          x: slot.x,
          z: slot.z,
          yaw: slot.yaw,
          halfW: deckW * 0.5,
          halfL: deckL * 0.5,
          baseY,
          topY: baseY + deckH,
          walkable: true,
          rampSlope: true,
          rampLength: 1.0,
        });

        const archPillarL = new T(geoPool.col, wallMat);
        archPillarL.position.set(-3.9, deckH + 1.35, 0);
        const archPillarR = new T(geoPool.col, wallMat);
        archPillarR.position.set(3.9, deckH + 1.35, 0);
        const archBeam = new T(geoPool.gateBeam, trimMat);
        archBeam.position.set(0, deckH + 2.85, 0);
        const bBowlL = new T(geoPool.brazierBowl, matPool.brazierMetal);
        bBowlL.position.set(-3.9, deckH + 3.18, 0);
        const bFlameL = new T(geoPool.brazierFlame, matPool.brazierFlame);
        bFlameL.position.set(-3.9, deckH + 3.54, 0);
        const bBowlR = new T(geoPool.brazierBowl, matPool.brazierMetal);
        bBowlR.position.set(3.9, deckH + 3.18, 0);
        const bFlameR = new T(geoPool.brazierFlame, matPool.brazierFlame);
        bFlameR.position.set(3.9, deckH + 3.54, 0);
        brazierFlames.push(
          { mesh: bFlameL, baseY: deckH + 3.54, phase: idx * 1.7 + 0.3 },
          { mesh: bFlameR, baseY: deckH + 3.54, phase: idx * 1.7 + 2.1 }
        );
        roomGroup.add(archPillarL, archPillarR, archBeam, bBowlL, bFlameL, bBowlR, bFlameR);

        const leafMat = matPool.gateSeam;
        const leftLeaf = new Ne();
        const leftSlab = new T(geoPool.gateLeaf, wallMat);
        leftSlab.position.y = 1.18;
        leftSlab.castShadow = castShadows;
        const leftSeam = new T(geoPool.gateSeam, leafMat);
        leftSeam.position.set(0.85, 1.18, 0);
        leftLeaf.add(leftSlab, leftSeam);
        leftLeaf.position.set(-1.32, deckH, 0);

        const rightLeaf = new Ne();
        const rightSlab = new T(geoPool.gateLeaf, wallMat);
        rightSlab.position.y = 1.18;
        rightSlab.castShadow = castShadows;
        const rightSeam = new T(geoPool.gateSeam, leafMat);
        rightSeam.position.set(-0.85, 1.18, 0);
        rightLeaf.add(rightSlab, rightSeam);
        rightLeaf.position.set(1.32, deckH, 0);

        roomGroup.add(leftLeaf, rightLeaf);

        const wpL = toWorld(-1.32, 0);
        const wpR = toWorld(1.32, 0);
        const colL = safeAddCollider({
          id: `run_gate_${idx}_L`,
          kind: "shifting_wall",
          x: wpL.x,
          z: wpL.z,
          radius: 1.05,
          height: 2.5,
          disabled: false,
        });
        const colR = safeAddCollider({
          id: `run_gate_${idx}_R`,
          kind: "shifting_wall",
          x: wpR.x,
          z: wpR.z,
          radius: 1.05,
          height: 2.5,
          disabled: false,
        });

        shiftingWalls.push({
          id: `gate_${idx}`,
          leftLeaf,
          rightLeaf,
          seamMat: leafMat,
          closedX: 1.32,
          openX: 3.15,
          baseY: deckH,
          colL,
          colR,
          triggerMode: "switch_or_relic",
          triggerRelics: 1,
          currentMorph: 0,
          targetMorph: 0,
          openedNotified: false,
        });
      } else {
        const padW = 5.4;
        const padL = 2.6;
        const padH = 0.56;
        const spanL = _spanL;

        const padSouth = new T(geoPool.bridgePad, stoneMat);
        padSouth.position.set(0, padH * 0.5, -(spanL * 0.5 + padL * 0.5));
        padSouth.receiveShadow = true;
        const padNorth = new T(geoPool.bridgePad, stoneMat);
        padNorth.position.set(0, padH * 0.5, spanL * 0.5 + padL * 0.5);
        padNorth.receiveShadow = true;
        roomGroup.add(padSouth, padNorth);

        const rIn = new T(geoPool.bridgeRamp, trimMat);
        rIn.position.set(0, padH * 0.48, -(spanL * 0.5 + padL + 0.55));
        rIn.rotation.x = -0.32;
        const rOut = new T(geoPool.bridgeRamp, trimMat);
        rOut.position.set(0, padH * 0.48, spanL * 0.5 + padL + 0.55);
        rOut.rotation.x = 0.32;
        roomGroup.add(rIn, rOut);

        const padOff = spanL * 0.5 + padL * 0.5;
        const wpS = toWorld(0, -padOff);
        const wpN = toWorld(0, padOff);
        registerWalkableSurface({
          x: wpS.x,
          z: wpS.z,
          yaw: slot.yaw,
          halfW: padW * 0.5,
          halfL: padL * 0.5 + 0.85,
          baseY,
          topY: baseY + padH,
          walkable: true,
          rampSlope: true,
          rampLength: 1.0,
        });
        registerWalkableSurface({
          x: wpN.x,
          z: wpN.z,
          yaw: slot.yaw,
          halfW: padW * 0.5,
          halfL: padL * 0.5 + 0.85,
          baseY,
          topY: baseY + padH,
          walkable: true,
          rampSlope: true,
          rampLength: 1.0,
        });

        // Gunakan ulang material jembatan & rel dari pool berdasarkan indeks jembatan
        const brSlot = dynamicBridges.length % matPool.bridges.length;
        const bridgeMat = matPool.bridges[brSlot];
        const railMat = matPool.rails[brSlot];
        bridgeMat.color.setHex(pal.bridge);
        bridgeMat.emissive.setHex(pal.accent);
        bridgeMat.emissiveIntensity = 0.4;
        bridgeMat.opacity = 0.32;
        railMat.color.setHex(0x38bdf8);
        railMat.opacity = 0.25;

        const bridgeGroup = new Ne();
        const planks = [];
        for (let p = 0; p < _plankCount; p++) {
          const pz = -spanL * 0.5 + (p + 0.5) * (spanL / _plankCount);
          const plank = new T(geoPool.bridgePlank, bridgeMat);
          plank.position.set(0, -1.15, pz);
          plank.receiveShadow = true;
          bridgeGroup.add(plank);
          planks.push({ mesh: plank, idx: p, restY: -1.15, raisedY: padH - 0.08 });
        }
        const railL = new T(geoPool.bridgeRail, railMat);
        railL.position.set(-1.82, padH + 0.28, 0);
        const railR = new T(geoPool.bridgeRail, railMat);
        railR.position.set(1.82, padH + 0.28, 0);
        bridgeGroup.add(railL, railR);
        roomGroup.add(bridgeGroup);

        const bridgeSurface = registerWalkableSurface({
          x: slot.x,
          z: slot.z,
          yaw: slot.yaw,
          halfW: 2.0,
          halfL: spanL * 0.5 + 0.35,
          baseY,
          topY: baseY + padH + 0.03,
          walkable: false,
          rampSlope: false,
        });

        const triggerRelics = dynamicBridges.length === 0 ? 1 : 2;
        dynamicBridges.push({
          id: `bridge_${idx}`,
          planks,
          railL,
          railR,
          bridgeMat,
          railMat,
          surface: bridgeSurface,
          triggerMode: dynamicBridges.length === 0 ? "switch_or_relic" : "relic",
          triggerRelics,
          currentMorph: 0,
          targetMorph: 0,
          raisedNotified: false,
        });
      }

      // Daftarkan modul ruangan ke daftar culling spasial berdasarkan jarak pemain
      cullables.push({ obj: roomGroup, x: slot.x, z: slot.z, radiusPad: 12 });

      // Batu cahaya & tugu petunjuk arah jalur petualangan menuju ruangan prosedural
      const steps = 3;
      for (let st = 1; st <= steps; st++) {
        const frac = (st / (steps + 1)) * 0.72 + 0.18;
        const gx = slot.x * frac;
        const gz = slot.z * frac;
        if (Math.hypot(gx, gz) < 4.5 || Math.hypot(gx, gz - 5.5) < 2.8) continue;
        if (biomeId === "sky_throne" && SL(gx, gz) === null) continue;
        const gy = getBaseGround(biomeId, gx, gz);
        const node = new Ne();
        node.position.set(gx, gy, gz);
        const gBase = new T(geoPool.guideBase, stoneMat);
        gBase.position.y = 0.07;
        const gGem = new T(geoPool.guideGem, guideMat);
        gGem.position.y = 0.32;
        node.add(gBase, gGem);
        if (st === 2) {
          // Landmark tugu arah ringan menunjuk keluar ke zona relik
          const post = new T(geoPool.signPost, wallMat);
          post.position.set(0.85, 1.1, 0);
          const arrow = new T(geoPool.signArrow, trimMat);
          arrow.position.set(0.85, 2.25, 0);
          arrow.rotation.x = Math.PI / 2;
          arrow.rotation.z = -slot.yaw;
          node.add(post, arrow);
        }
        runRoot.add(node);
        cullables.push({ obj: node, x: gx, z: gz, radiusPad: 5 });
        floatingRunCrystals.push({ mesh: gGem, baseY: 0.32, phase: idx * 2 + st * 0.7, wx: gx, wz: gz });
      }

      roomSummaries.push({
        index: idx,
        archetype,
        x: Number(slot.x.toFixed(1)),
        z: Number(slot.z.toFixed(1)),
        yaw: Number(slot.yaw.toFixed(2)),
      });
    });

    // Pos Checkpoint Progres Petualangan Reruntuhan & Kuil Penjaga Relik (2-3 pos menuju Altar/Bos/Level 10)
    const cpDefs =
      biomeId === "sky_throne"
        ? [
            { id: "cp_gate", name: "Pos Gerbang Kuil Langit", x: 0, z: -13.5 },
            { id: "cp_east", name: "Pos Jembatan Reruntuhan", x: 14.2, z: -1.2 },
            { id: "cp_sanctum", name: currentLevelId === 10 ? "Pos Lingkar Segel Naga" : "Pos Altar Kuil Langit", x: 0, z: -26.5 },
          ]
        : [
            { id: "cp_gate", name: "Pos Gerbang Reruntuhan", x: 0, z: -10.5 },
            { id: "cp_mid", name: "Pos Jalur Kuil Relik", x: 18.5, z: -14.5 },
            { id: "cp_sanctum", name: currentLevelId === 10 ? "Pos Lingkar Segel Naga" : "Pos Altar Penjaga", x: -17.5, z: -22.5 },
          ];

    cpDefs.forEach((def, cIdx) => {
      if (biomeId === "sky_throne" && SL(def.x, def.z) === null) return;
      const cy = getBaseGround(biomeId, def.x, def.z);
      const cpRoot = new Ne();
      cpRoot.position.set(def.x, cy, def.z);
      const base = new T(geoPool.cpBase, stoneMat);
      base.position.y = 0.13;
      base.receiveShadow = true;
      const ring = new T(geoPool.cpRing, matPool.cpDormant);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.28;
      const pilL = new T(geoPool.cpPillar, wallMat);
      pilL.position.set(-1.55, 1.15, 0);
      const pilR = new T(geoPool.cpPillar, wallMat);
      pilR.position.set(1.55, 1.15, 0);
      const lintel = new T(geoPool.cpLintel, trimMat);
      lintel.position.set(0, 2.32, 0);
      const crys = new T(geoPool.cpCrystal, matPool.cpDormant);
      crys.position.y = 1.68;
      const beam = new T(geoPool.cpBeam, matPool.cpBeam);
      beam.position.y = 5.95;
      beam.visible = false;
      cpRoot.add(base, ring, pilL, pilR, lintel, crys, beam);
      runRoot.add(cpRoot);
      registerWalkableSurface({
        x: def.x,
        z: def.z,
        yaw: 0,
        halfW: 2.1,
        halfL: 2.1,
        baseY: cy,
        topY: cy + 0.26,
        walkable: true,
        rampSlope: true,
        rampLength: 0.7,
      });
      cullables.push({ obj: cpRoot, x: def.x, z: def.z, radiusPad: 10 });
      checkpoints.push({
        id: def.id,
        name: def.name,
        order: cIdx + 1,
        x: def.x,
        z: def.z,
        y: cy,
        radius: 3.6,
        activated: false,
        root: cpRoot,
        ringMesh: ring,
        crystalMesh: crys,
        beamMesh: beam,
        phase: cIdx * 1.6,
      });
    });

    // Reset progres ke awal ronde
    lastProgress = {
      switchActivated: false,
      relicsCollected: 0,
      relicTarget: 4,
      portalAwakened: false,
    };

    return getSummary();
  };

  const activateCheckpoint = (cpId) => {
    const cp = checkpoints.find((c) => c.id === cpId);
    if (!cp || cp.activated) return null;
    cp.activated = true;
    cp.ringMesh.material = matPool.cpActive;
    cp.crystalMesh.material = matPool.cpActive;
    cp.beamMesh.visible = true;
    return { id: cp.id, name: cp.name, order: cp.order, x: cp.x, z: cp.z, y: cp.y, total: checkpoints.length };
  };

  const syncCheckpoints = (reachedIds = []) => {
    const reached = new Set(Array.isArray(reachedIds) ? reachedIds : []);
    for (let i = 0; i < checkpoints.length; i++) {
      const cp = checkpoints[i];
      const active = reached.has(cp.id);
      if (cp.activated !== active) {
        cp.activated = active;
        cp.ringMesh.material = active ? matPool.cpActive : matPool.cpDormant;
        cp.crystalMesh.material = active ? matPool.cpActive : matPool.cpDormant;
        cp.beamMesh.visible = active;
      }
    }
  };

  const getCheckpoints = () =>
    checkpoints.map((cp) => ({
      id: cp.id,
      name: cp.name,
      order: cp.order,
      x: cp.x,
      z: cp.z,
      y: cp.y,
      radius: cp.radius,
      activated: cp.activated,
    }));

  const setProgress = (progressState = {}) => {
    const switchActivated = Boolean(progressState.switchActivated);
    const relicsCollected = Number(progressState.relicsCollected || 0);
    const relicTarget = Math.max(1, Number(progressState.relicTarget || 4));
    const portalAwakened = Boolean(progressState.portalAwakened);
    lastProgress = { switchActivated, relicsCollected, relicTarget, portalAwakened };

    const newlyTriggeredEvents = [];

    for (const wall of shiftingWalls) {
      const shouldOpen =
        portalAwakened ||
        (wall.triggerMode === "switch_or_relic" &&
          (switchActivated || relicsCollected >= wall.triggerRelics)) ||
        relicsCollected >= wall.triggerRelics;
      wall.targetMorph = shouldOpen ? 1 : 0;
      if (shouldOpen && !wall.openedNotified) {
        wall.openedNotified = true;
        newlyTriggeredEvents.push("gate_opened");
      }
    }

    for (const br of dynamicBridges) {
      const shouldRaise =
        portalAwakened ||
        (br.triggerMode === "switch_or_relic" &&
          (switchActivated || relicsCollected >= br.triggerRelics)) ||
        relicsCollected >= br.triggerRelics;
      br.targetMorph = shouldRaise ? 1 : 0;
      if (shouldRaise && !br.raisedNotified) {
        br.raisedNotified = true;
        newlyTriggeredEvents.push("bridge_raised");
      }
    }

    for (const ter of movingTerraces) {
      ter.targetMorph =
        portalAwakened || switchActivated || relicsCollected >= ter.triggerRelics ? 1 : 0;
    }

    return { newlyTriggeredEvents };
  };

  const update = (dt, elapsed = 0, playerX = 0, playerZ = 0, quality = "medium") => {
    const safeDt = Math.min(Math.max(dt || 0, 0), 0.1);
    const prof = _gfxProfiles[quality] || _gfxProfiles.medium;
    const propCullSq = prof.propCullSq || 2401;
    const fxCullSq = prof.fxCullSq || 1521;
    const cullStride = prof.cullStride || 3;

    // 0) Distance/zone culling periodik ringan (tanpa alokasi) untuk objek/ruangan jauh di HP
    _cullTick = (_cullTick + 1) % cullStride;
    if (_cullTick === 0 && cullables.length > 0) {
      for (let i = 0; i < cullables.length; i++) {
        const entry = cullables[i];
        const dx = entry.x - playerX;
        const dz = entry.z - playerZ;
        const pad = entry.radiusPad || 8;
        const maxR = Math.sqrt(propCullSq) + pad;
        const inZone = dx * dx + dz * dz <= maxR * maxR;
        if (entry.obj.visible !== inZone) entry.obj.visible = inZone;
      }
    }

    // 1) Animasi halus Dinding Segel Bergeser + perbarui status kolider
    for (let i = 0; i < shiftingWalls.length; i++) {
      const w = shiftingWalls[i];
      w.currentMorph = St.damp(w.currentMorph, w.targetMorph, 4.2, safeDt);
      const curX = St.lerp(w.closedX, w.openX, w.currentMorph);
      const sinkY = w.baseY - w.currentMorph * 0.55;
      w.leftLeaf.position.set(-curX, sinkY, 0);
      w.rightLeaf.position.set(curX, sinkY, 0);
      const isOpen = w.currentMorph > 0.6;
      if (w.colL) w.colL.disabled = isOpen;
      if (w.colR) w.colR.disabled = isOpen;
      _morphTargetColor.copy(lastProgress.portalAwakened ? _morphAwakenedColor : isOpen ? _morphActiveColor : _morphDormantColor);
      w.seamMat.color.lerp(_morphTargetColor, 1 - Math.exp(-5 * safeDt));
      w.seamMat.emissive.lerp(_morphTargetColor, 1 - Math.exp(-5 * safeDt));
      w.seamMat.emissiveIntensity = isOpen ? 1.45 : 0.7;
    }

    // 2) Animasi halus Jembatan Aether naik bergelombang + aktifkan permukaan injak
    for (let i = 0; i < dynamicBridges.length; i++) {
      const br = dynamicBridges[i];
      br.currentMorph = St.damp(br.currentMorph, br.targetMorph, 3.6, safeDt);
      const active = br.currentMorph > 0.55;
      br.surface.walkable = active;
      for (let p = 0; p < br.planks.length; p++) {
        const pl = br.planks[p];
        const stagger = ML((br.currentMorph - p * 0.08) / 0.72, 0, 1);
        const smooth = stagger * stagger * (3 - 2 * stagger);
        pl.mesh.position.y = St.lerp(pl.restY, pl.raisedY, smooth);
        pl.mesh.scale.setScalar(0.75 + smooth * 0.25);
      }
      br.bridgeMat.opacity = St.lerp(0.26, 0.94, br.currentMorph);
      br.bridgeMat.emissiveIntensity = St.lerp(0.35, 1.15, br.currentMorph);
      br.railMat.opacity = St.lerp(0.18, 0.85, br.currentMorph);
      _morphTargetColor.copy(
        lastProgress.portalAwakened
          ? _morphAwakenedColor
          : active
            ? _morphActiveColor
            : _morphDormantColor
      );
      br.railMat.color.lerp(_morphTargetColor, 1 - Math.exp(-5 * safeDt));
      br.bridgeMat.emissive.lerp(_morphTargetColor, 1 - Math.exp(-5 * safeDt));
    }

    // 3) Animasi halus Teras Bertingkat
    for (let i = 0; i < movingTerraces.length; i++) {
      const ter = movingTerraces[i];
      ter.currentMorph = St.damp(ter.currentMorph, ter.targetMorph, 3.5, safeDt);
      const offsetY = ter.currentMorph * ter.liftDelta;
      ter.group.position.y = offsetY;
      ter.surface.topY = ter.baseTopY + offsetY;
    }

    // 4) Warna & cahaya jalur panduan berubah halus sesuai progres
    const progressRatio = ML(lastProgress.relicsCollected / Math.max(1, lastProgress.relicTarget), 0, 1);
    if (lastProgress.portalAwakened) {
      _morphTargetColor.copy(_morphAwakenedColor);
    } else if (lastProgress.switchActivated || progressRatio >= 0.5) {
      _morphTargetColor.copy(_morphActiveColor);
    } else {
      _morphTargetColor.copy(_morphDormantColor).lerp(_morphActiveColor, progressRatio);
    }
    const targetEmissive = lastProgress.portalAwakened
      ? 1.55
      : lastProgress.switchActivated
        ? 1.15
        : 0.55 + progressRatio * 0.55;
    for (let i = 0; i < guideMaterials.length; i++) {
      const gm = guideMaterials[i];
      gm.color.lerp(_morphTargetColor, 1 - Math.exp(-4.5 * safeDt));
      gm.emissive.lerp(_morphTargetColor, 1 - Math.exp(-4.5 * safeDt));
      gm.emissiveIntensity = St.damp(gm.emissiveIntensity, targetEmissive, 4.5, safeDt);
    }

    // 5) Rotasi & melayang kristal/api/checkpoint hanya dalam zona aktif (fxCullSq) agar hemat CPU HP
    for (let i = 0; i < floatingRunCrystals.length; i++) {
      const fc = floatingRunCrystals[i];
      if (fc.wx !== undefined) {
        const dx = fc.wx - playerX;
        const dz = fc.wz - playerZ;
        if (dx * dx + dz * dz > fxCullSq) continue;
      }
      fc.mesh.rotation.y += safeDt * 1.4;
      fc.mesh.position.y = fc.baseY + Math.sin(elapsed * 2.2 + fc.phase) * 0.08;
    }
    for (let i = 0; i < brazierFlames.length; i++) {
      const bf = brazierFlames[i];
      const pPos = bf.mesh.parent?.position;
      if (pPos) {
        const dx = pPos.x - playerX;
        const dz = pPos.z - playerZ;
        if (dx * dx + dz * dz > fxCullSq) continue;
      }
      const flick = 0.92 + Math.sin(elapsed * 9.5 + bf.phase) * 0.12 + Math.cos(elapsed * 14.2 + bf.phase * 1.7) * 0.06;
      bf.mesh.scale.set(0.95 + (1 - flick) * 0.2, flick, 0.95 + (1 - flick) * 0.2);
      bf.mesh.rotation.y += safeDt * 1.8;
    }
    for (let i = 0; i < checkpoints.length; i++) {
      const cp = checkpoints[i];
      const dx = cp.x - playerX;
      const dz = cp.z - playerZ;
      if (dx * dx + dz * dz > fxCullSq) continue;
      cp.crystalMesh.rotation.y += safeDt * (cp.activated ? 2.4 : 1.1);
      cp.crystalMesh.position.y = 1.68 + Math.sin(elapsed * (cp.activated ? 3.2 : 1.8) + cp.phase) * 0.1;
      cp.ringMesh.rotation.z += safeDt * (cp.activated ? 1.8 : 0.65);
    }
  };

  const disposeAll = () => {
    clearRunGroup();
    if (!disposed) {
      disposed = true;
      Object.values(geoPool).forEach((g) => g?.dispose?.());
      matPool.stone.dispose();
      matPool.trim.dispose();
      matPool.wall.dispose();
      matPool.brazierMetal.dispose();
      matPool.brazierFlame.dispose();
      matPool.cpDormant.dispose();
      matPool.cpActive.dispose();
      matPool.cpBeam.dispose();
      matPool.guide.dispose();
      matPool.gateSeam.dispose();
      matPool.bridges.forEach((m) => m.dispose());
      matPool.rails.forEach((m) => m.dispose());
      if (group.parent) group.parent.remove(group);
    }
  };

  const getSummary = () => ({
    seed: currentSeed,
    biomeId: currentBiome,
    levelId: currentLevelId,
    roomCount: roomSummaries.length,
    rooms: roomSummaries,
    checkpointCount: checkpoints.length,
    cullableCount: cullables.length,
    bridgeCount: dynamicBridges.length,
    shiftingWallCount: shiftingWalls.length,
    terraceCount: movingTerraces.length,
    colliderCount: runColliders.length,
    surfaceCount: _activeRunSurfaces.length,
    groupChildCount: group.children.length,
    sharedGeometryCount: Object.keys(geoPool).length,
    sharedMaterialCount: 8 + matPool.bridges.length + matPool.rails.length,
  });

  return {
    group,
    regenerate,
    setProgress,
    update,
    getCheckpoints,
    activateCheckpoint,
    syncCheckpoints,
    getColliders: () => runColliders,
    getSummary,
    dispose: disposeAll,
  };
}
var _relicShared = null;
function DL(t, e) {
  _relicShared || (_relicShared = { pedMat: _markShared(new qe({ color: 0x627084, map: getCarvedStoneTexture(4), roughness: 0.86, metalness: 0.1, flatShading: true })), ringMat: _markShared(new qe({ color: 0xe6c16d, map: getGoldMetalTexture(4), roughness: 0.24, metalness: 0.88, flatShading: true })), baseGeo: _markShared(new kt(1.35, 1.6, 0.32, 8)), colGeo: _markShared(new kt(0.45, 0.62, 0.95, 8)), crysGeo: _markShared(new Ma(0.44, 0)), ringGeo: _markShared(new ln(0.75, 0.035, 8, 24)), beamGeo: _markShared(new kt(0.14, 0.38, 12, 10, 1, true)) });
  let a = new Ne(), n = Vt(t.x, t.z);
  a.position.set(t.x, n, t.z);
  let s = new T(_relicShared.baseGeo, _relicShared.pedMat);
  s.position.y = 0.16, s.receiveShadow = true, a.add(s);
  let l = new T(_relicShared.colGeo, _relicShared.pedMat);
  l.position.y = 0.78, l.castShadow = !e, a.add(l);
  let c = new T(_relicShared.crysGeo, new qe({ color: t.colorHex, emissive: new da(t.colorHex), emissiveIntensity: 0.75, roughness: 0.16, metalness: 0.28, flatShading: true }));
  c.position.y = 1.95, a.add(c);
  let u = new T(_relicShared.ringGeo, _relicShared.ringMat);
  u.position.y = 1.95, a.add(u);
  let h = new T(_relicShared.beamGeo, new sa({ color: t.colorHex, transparent: true, opacity: 0.14, side: la, depthWrite: false }));
  return h.position.y = 7.2, a.add(h), { id: t.id, root: a, crystal: c, runeRing: u, beam: h, collected: false };
}
function l8(t) {
  let a = document.createElement("canvas");
  a.width = 512, a.height = 512;
  let n = a.getContext("2d");
  if (n) {
    n.clearRect(0, 0, 512, 512);
    let o = 512 / 2, s = 512 / 2;
    n.strokeStyle = "rgba(245, 158, 11, 0.55)", n.lineWidth = 4, n.beginPath(), n.arc(o, s, 220, 0, Math.PI * 2), n.stroke(), n.strokeStyle = "rgba(56, 189, 248, 0.4)", n.lineWidth = 2, n.beginPath(), n.arc(o, s, 175, 0, Math.PI * 2), n.stroke(), n.save(), n.translate(o, s);
    for (let l = 0; l < 12; l++) n.rotate(Math.PI * 2 / 12), n.beginPath(), n.moveTo(0, -175), n.lineTo(0, -220), n.stroke();
    n.restore();
  }
  let i = new $u(a);
  return i.colorSpace = ci, i.anisotropy = t, i.needsUpdate = true, i;
}
function BL(t, e) {
  let a = new Ne(), n = Vt(0, 0);
  a.position.set(0, n, 0);
  let i = new qe({ color: 0x566478, map: getCarvedStoneTexture(t), roughness: 0.84, metalness: 0.14, flatShading: true }), _portalGold = new qe({ color: 0xe6c16d, map: getGoldMetalTexture(t), roughness: 0.3, metalness: 0.82, flatShading: true }), o = new T(new kt(3.4, 3.8, 0.28, 24), new qe({ color: 0x627084, map: getAncientTileTexture(t), roughness: 0.82, metalness: 0.14, flatShading: true }));
  o.position.y = 0.14, o.receiveShadow = true, a.add(o);
  let s = new T(new Es(3.1, 32), new sa({ map: l8(t), transparent: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  s.rotation.x = -Math.PI / 2, s.position.y = 0.29, a.add(s);
  let l = new We(0.7, 3.8, 0.7), c = new T(l, i);
  c.position.set(-2.1, 2, 0), c.castShadow = !e, a.add(c);
  let u = new T(l, i);
  u.position.set(2.1, 2, 0), u.castShadow = !e, a.add(u);
  let h = new T(new We(5.2, 0.65, 0.85), i);
  h.position.set(0, 4.1, 0), h.castShadow = !e, a.add(h);
  let _topTrim = new T(new We(5.5, 0.16, 0.94), _portalGold);
  _topTrim.position.set(0, 4.5, 0), a.add(_topTrim);
  let p = new sa({ color: 4674921, transparent: true, opacity: 0.25, side: la }), f = new T(new ln(1.45, 0.08, 12, 48), p);
  f.position.set(0, 2.25, 0), a.add(f);
  let m = new sa({ color: 16096779, transparent: true, opacity: 0, side: la, depthWrite: false }), M = new T(new kt(0.45, 1.15, 22, 16, 1, true), m);
  return M.position.set(0, 12.5, 0), M.visible = false, a.add(M), { root: a, vortexMesh: f, vortexMaterial: p, beaconMesh: M, beaconMaterial: m };
}
function resetRelicSharedResources() {
  _relicShared = null;
}
function createRuneSwitch(biomeId = "valley_dawn", isSoftwareGl = false) {
  const root = new Ne();
  const baseMat = new qe({ color: 0x566478, map: getCarvedStoneTexture(4), roughness: 0.86, metalness: 0.14, flatShading: true });
  const plateMat = new qe({ color: 0xd4a94e, map: getGoldMetalTexture(4), roughness: 0.36, metalness: 0.72, flatShading: true });
  const runeMat = new qe({ color: 3718648, emissive: 3718648, emissiveIntensity: 0.95, roughness: 0.25, metalness: 0.65 });
  const crystalMat = new Ho({ color: 11267583, emissive: 3718648, emissiveIntensity: 1.15, roughness: 0.15, metalness: 0.2, clearcoat: isSoftwareGl ? 0 : 0.85 });
  const beaconMat = new sa({ color: 3462041, transparent: true, opacity: 0.22, side: la, depthWrite: false });
  const plinth = new T(new kt(1.45, 1.72, 0.42, 8), baseMat);
  plinth.position.y = 0.21;
  plinth.receiveShadow = true;
  plinth.castShadow = !isSoftwareGl;
  const plate = new T(new kt(1.08, 1.14, 0.12, 16), plateMat);
  plate.position.y = 0.46;
  const runeRing = new T(new ln(1.18, 0.06, 8, 28), runeMat);
  runeRing.rotation.x = Math.PI / 2;
  runeRing.position.y = 0.56;
  const crystal = new T(new Ma(0.38, 0), crystalMat);
  crystal.position.y = 1.48;
  crystal.castShadow = !isSoftwareGl;
  const beacon = new T(new kt(0.34, 0.85, 11, 14, 1, true), beaconMat);
  beacon.position.y = 5.9;
  beacon.visible = false;
  root.add(plinth, plate, runeRing, crystal, beacon);
  const state = {
    root,
    crystal,
    runeRing,
    beacon,
    runeMat,
    crystalMat,
    beaconMat,
    activated: false,
    x: 0,
    z: -13.5,
    setBiomePosition(nextBiome) {
      const sx = 0;
      const sz = nextBiome === "sky_throne" ? -7.5 : -13.5;
      state.x = sx;
      state.z = sz;
      root.position.set(sx, vo(nextBiome, sx, sz), sz);
    },
    setActivated(active) {
      state.activated = active;
      if (active) {
        runeMat.color.setHex(3462041);
        runeMat.emissive.setHex(3462041);
        runeMat.emissiveIntensity = 1.5;
        crystalMat.color.setHex(11271645);
        crystalMat.emissive.setHex(3462041);
        crystalMat.emissiveIntensity = 1.65;
        beacon.visible = true;
      } else {
        runeMat.color.setHex(3718648);
        runeMat.emissive.setHex(3718648);
        runeMat.emissiveIntensity = 0.95;
        crystalMat.color.setHex(11267583);
        crystalMat.emissive.setHex(3718648);
        crystalMat.emissiveIntensity = 1.15;
        beacon.visible = false;
      }
    }
  };
  state.setBiomePosition(biomeId);
  return state;
}
export {
  $B,
  ld as BIOME_LANDMARKS,
  BL,
  DL,
  EL,
  _gfxProfiles as GRAPHICS_PROFILES,
  Xy as ICE_PATCHES,
  RL,
  cS as SKY_BRIDGES,
  Rm as SKY_ISLANDS,
  TL,
  Vt,
  tt as WORLD_RADIUS,
  _gfxProfiles,
  _groundTexCache,
  _markShared,
  a8,
  RL as buildWorld,
  ML as clampVal,
  _L as createGroundTexture,
  BL as createPortal,
  DL as createRelicPedestal,
  s8 as createSkyDome,
  r8 as disposeObjectTree,
  e8,
  dS as getBaseTerrainHeight,
  fS as getBiomeColliders,
  vo as getBiomeHeight,
  wL as getNearestSkyIsland,
  qy as getRelicPathDistance,
  rd as getRelicSpotsForBiome,
  ch as getRiverDistance,
  n8 as getSkyBridgeDistance,
  SL as getSkyIslandAt,
  Vt as getTerrainHeight,
  hS,
  pS as hasObstacleBlockingRay,
  EL as isNearCampfire,
  uS as isOnIcePatch,
  TL as isOverSkyVoid,
  ld,
  mS,
  _markShared as markSharedResource,
  pS,
  r8,
  rd,
  resetRelicSharedResources,
  resolveCameraOcclusion,
  createRuneSwitch,
  createProceduralRunMapController,
  TEXTURE_ASSET_MANIFEST,
  getCarvedStoneTexture,
  getAncientTileTexture,
  getGoldMetalTexture,
  getCloakFabricTexture,
  getDragonScaleTexture,
  getArmorPlateTexture,
  getProceduralTextureSet,
  loadExternalTextureWithFallback,
  hS as resolveCircleCollisions,
  mS as setActiveBiome,
  Cm as smoothstepVal,
  t8,
  tt,
  uS,
  wL
};
