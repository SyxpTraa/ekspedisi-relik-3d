/**
 * ============================================================================
 * Ekspedisi Relik 3D — Player Controls, Movement Physics & Third-Person Camera
 * ============================================================================
 * Mengelola:
 *  - Input keyboard (WASD / panah, Space lompat, Shift dash, Q/E/G/R, F/J, X interaksi)
 *  - Kontrol kamera orbit mouse/sentuh, pinch-to-zoom, wheel zoom & resize
 *  - Fisika gerak karakter (akselerasi halus, gerak relatif kamera, dash, inersia es,
 *    kolisi rintangan multi-pass, gravitasi/lompat/coyote time, terbang ulti, penyelamatan jurang)
 *  - Kamera third-person spring-arm anti-tembus dinding/pilar & lantai/bukit
 */

import * as THREE from 'three';
import { CHARACTERS } from './data.js';
import {
  WORLD_RADIUS,
  getTerrainHeight,
  getNearestSkyIsland,
  isOverSkyVoid,
  resolveCircleCollisions,
  resolveCameraOcclusion,
  getCloakFabricTexture,
  getGoldMetalTexture,
  getArmorPlateTexture,
} from './world.js';

const _scratchColorA = new THREE.Color();
const _scratchColorB = new THREE.Color();

// Warna bawaan khas tiap senjata agar equipment menyatu tanpa menghapus identitas senjata
const _WEAPON_BASE_COLORS = {
  sword: { color: 0xe0f2fe, emissive: 0x0ea5e9 },
  hammer: { color: 0xfde68a, emissive: 0xd97706 },
  staff: { color: 0xf5d0fe, emissive: 0xa855f7 },
  bow: { color: 0x6ee7b7, emissive: 0x10b981 },
  trident: { color: 0x67e8f9, emissive: 0x06b6d4 },
};

// Shared lightweight geometries untuk 3D socket Equipment (dipakai ulang di hero lokal, preview 3D, & Co-op)
let _equipSocketGeos = null;
function _getEquipSocketGeos() {
  if (_equipSocketGeos) return _equipSocketGeos;
  _equipSocketGeos = {
    sigilRing: new THREE.TorusGeometry(0.068, 0.014, 5, 10),
    sigilVane: new THREE.ConeGeometry(0.026, 0.11, 4),
    titanCollar: new THREE.CylinderGeometry(0.072, 0.078, 0.075, 6),
    titanPlate: new THREE.BoxGeometry(0.16, 0.032, 0.045),
    astralHalo: new THREE.TorusGeometry(0.11, 0.013, 5, 12),
    astralPip: new THREE.OctahedronGeometry(0.028, 0),
    claspBrooch: new THREE.OctahedronGeometry(0.056, 0),
    claspStud: new THREE.BoxGeometry(0.06, 0.032, 0.036),
    galeFin: new THREE.ConeGeometry(0.055, 0.24, 4),
    aegisGorget: new THREE.TorusGeometry(0.19, 0.028, 5, 10, Math.PI * 1.15),
    aegisCrest: new THREE.BoxGeometry(0.13, 0.045, 0.095),
    prismRing: new THREE.TorusGeometry(0.138, 0.015, 5, 6),
    eyeOuter: new THREE.TorusGeometry(0.148, 0.013, 5, 12),
    eyeVane: new THREE.BoxGeometry(0.024, 0.24, 0.022),
    sunRing: new THREE.TorusGeometry(0.152, 0.015, 5, 12),
    sunSpike: new THREE.ConeGeometry(0.022, 0.085, 4),
  };
  return _equipSocketGeos;
}

/**
 * Menyelaraskan posisi & skala 3D Sigil Senjata pada dudukan weaponMount
 * agar tepat menempel pada gagang/leher senjata aktif tanpa clipping tangan atau bilah.
 */
export function syncWeaponAugmentPlacement(hero, weaponId = 'sword') {
  if (!hero || !hero.weaponAugmentSocket) return;
  const sock = hero.weaponAugmentSocket;
  sock.rotation.set(0, 0, 0);
  if (weaponId === 'hammer') {
    sock.position.set(0, 0, 0.68);
    sock.scale.setScalar(1.06);
  } else if (weaponId === 'staff') {
    sock.position.set(0, 0, 0.66);
    sock.scale.setScalar(0.94);
  } else if (weaponId === 'bow') {
    sock.position.set(0, 0.01, 0.2);
    sock.rotation.set(Math.PI / 2, 0, 0);
    sock.scale.setScalar(0.84);
  } else if (weaponId === 'trident') {
    sock.position.set(0, 0, 0.62);
    sock.scale.setScalar(0.98);
  } else {
    // sword (default)
    sock.position.set(0, 0, 0.14);
    sock.scale.setScalar(0.92);
  }
}

/**
 * Profil proporsi fisik & postur nyata antar-karakter agar setiap hero memiliki
 * siluet tubuh & ritme gerak yang jelas berbeda (bukan sekadar ganti warna/topi).
 */
export const CHARACTER_BODY_PROFILES = {
  paladin: {
    // Raka: tegap, gagah, bahu bidang, langkah berat penuh wibawa
    rootScaleY: 1.07,
    torsoScale: [1.18, 1.06, 1.12],
    vestScale: [1.2, 1.06, 1.14],
    shoulderX: 0.4,
    armOffsetX: 0.39,
    armScale: [1.14, 1.04, 1.14],
    legOffsetX: 0.17,
    legScale: [1.12, 1.04, 1.12],
    pauldronScale: 1.24,
    headY: 1.35,
    headScale: 0.96,
    capeScale: [1.14, 1.08, 1.0],
    idleLean: -0.04,
    walkLean: 0.045,
    idleHover: 0,
    strideFreq: 0.92,
    strideAmp: 0.92,
    bobAmp: 0.068,
  },
  mage: {
    // Lyra: tinggi ramping, bahu sempit, jubah panjang melayang halus
    rootScaleY: 1.12,
    torsoScale: [0.74, 1.12, 0.78],
    vestScale: [0.74, 1.08, 0.8],
    shoulderX: 0.285,
    armOffsetX: 0.275,
    armScale: [0.76, 1.08, 0.76],
    legOffsetX: 0.135,
    legScale: [0.78, 1.12, 0.78],
    pauldronScale: 0.74,
    headY: 1.38,
    headScale: 0.93,
    capeScale: [0.92, 1.24, 1.0],
    idleLean: -0.02,
    walkLean: 0.04,
    idleHover: 0.065,
    strideFreq: 0.86,
    strideAmp: 0.74,
    bobAmp: 0.048,
  },
  bulwark: {
    // Bram: kekar-padat, dada & bahu sangat lebar, pusat gravitasi rendah & kokoh
    rootScaleY: 0.97,
    torsoScale: [1.42, 0.96, 1.32],
    vestScale: [1.42, 1.02, 1.34],
    shoulderX: 0.47,
    armOffsetX: 0.45,
    armScale: [1.32, 0.98, 1.32],
    legOffsetX: 0.2,
    legScale: [1.28, 0.92, 1.26],
    pauldronScale: 1.4,
    headY: 1.29,
    headScale: 1.02,
    capeScale: [1.28, 0.94, 1.0],
    idleLean: 0.055,
    walkLean: 0.085,
    idleHover: 0,
    strideFreq: 0.82,
    strideAmp: 0.82,
    bobAmp: 0.088,
  },
  acrobat: {
    // Tara: ringkas, lincah, condong siap melesat, langkah cepat & lebar
    rootScaleY: 0.89,
    torsoScale: [0.82, 0.94, 0.84],
    vestScale: [0.84, 0.92, 0.86],
    shoulderX: 0.3,
    armOffsetX: 0.295,
    armScale: [0.82, 0.94, 0.82],
    legOffsetX: 0.145,
    legScale: [0.84, 0.96, 0.84],
    pauldronScale: 0.76,
    headY: 1.28,
    headScale: 1.05,
    capeScale: [0.84, 0.92, 1.0],
    idleLean: 0.13,
    walkLean: 0.16,
    idleHover: 0,
    strideFreq: 1.26,
    strideAmp: 1.18,
    bobAmp: 0.085,
  },
  ranger: {
    // Kael: atletis seimbang & cekatan
    rootScaleY: 1.0,
    torsoScale: [0.96, 1.0, 0.96],
    vestScale: [0.96, 1.0, 0.96],
    shoulderX: 0.345,
    armOffsetX: 0.335,
    armScale: [0.96, 1.0, 0.96],
    legOffsetX: 0.155,
    legScale: [0.96, 1.0, 0.96],
    pauldronScale: 0.96,
    headY: 1.32,
    headScale: 1.0,
    capeScale: [1.0, 1.0, 1.0],
    idleLean: 0.03,
    walkLean: 0.07,
    idleHover: 0,
    strideFreq: 1.05,
    strideAmp: 1.04,
    bobAmp: 0.075,
  },
  dragon_tamer: {
    // Vael: atletis garang & berwibawa
    rootScaleY: 1.03,
    torsoScale: [1.06, 1.03, 1.02],
    vestScale: [1.08, 1.03, 1.04],
    shoulderX: 0.365,
    armOffsetX: 0.355,
    armScale: [1.04, 1.02, 1.04],
    legOffsetX: 0.162,
    legScale: [1.02, 1.03, 1.02],
    pauldronScale: 1.12,
    headY: 1.335,
    headScale: 0.98,
    capeScale: [1.08, 1.06, 1.0],
    idleLean: 0.07,
    walkLean: 0.095,
    idleHover: 0,
    strideFreq: 1.02,
    strideAmp: 1.06,
    bobAmp: 0.078,
  },
  aquos: {
    // Aquos: Pangeran Duyung atletis anggun, sedikit meluncur ringan di atas permukaan
    rootScaleY: 1.05,
    torsoScale: [1.0, 1.04, 0.96],
    vestScale: [1.02, 1.04, 0.98],
    shoulderX: 0.36,
    armOffsetX: 0.35,
    armScale: [0.96, 1.04, 0.96],
    legOffsetX: 0.155,
    legScale: [0.94, 1.05, 0.94],
    pauldronScale: 1.08,
    headY: 1.35,
    headScale: 0.98,
    capeScale: [1.02, 1.12, 1.0],
    idleLean: -0.02,
    walkLean: 0.055,
    idleHover: 0.045,
    strideFreq: 1.06,
    strideAmp: 1.02,
    bobAmp: 0.062,
  },
};

// Pre-allocated math vectors & colors for zero-GC per-frame updates
const _camDesiredPos = new THREE.Vector3();
const _camResolvedPos = new THREE.Vector3();
const _camLookTarget = new THREE.Vector3();
const _crystalReadyColor = new THREE.Color();
const _crystalDimColor = new THREE.Color(0x334155);
const _crystalReadyEmissive = new THREE.Color();
const _crystalDimEmissive = new THREE.Color(0x0f172a);

/**
 * Palet aksen warna siap Co-op agar Pemain 1, Pemain 2, dst. mudah dibedakan
 * di medan 3D (aksen baju/pelindung bahu, visor, ikat topi, dan kristal tas punggung).
 */
export const COOP_COLOR_PRESETS = {
  player1: {
    id: 'player1',
    label: 'Pemain 1 (Oranye-Emas)',
    primaryColor: 0xf59e0b,
    secondaryColor: 0xea580c,
    visorColor: 0x38bdf8,
    visorEmissive: 0x0284c7,
    crystalColor: 0xfef08a,
    crystalEmissive: 0xf59e0b,
    lightColor: 0xfbbf24,
  },
  player2: {
    id: 'player2',
    label: 'Pemain 2 (Biru-Toska)',
    primaryColor: 0x06b6d4,
    secondaryColor: 0x0284c7,
    visorColor: 0x67e8f9,
    visorEmissive: 0x0891b2,
    crystalColor: 0x99f6e4,
    crystalEmissive: 0x14b8a6,
    lightColor: 0x22d3ee,
  },
  player3: {
    id: 'player3',
    label: 'Pemain 3 (Zamrud)',
    primaryColor: 0x10b981,
    secondaryColor: 0x059669,
    visorColor: 0x6ee7b7,
    visorEmissive: 0x047857,
    crystalColor: 0xa7f3d0,
    crystalEmissive: 0x10b981,
    lightColor: 0x34d399,
  },
  player4: {
    id: 'player4',
    label: 'Pemain 4 (Ungu Aether)',
    primaryColor: 0xa855f7,
    secondaryColor: 0x7c3aed,
    visorColor: 0xe879f9,
    visorEmissive: 0x9333ea,
    crystalColor: 0xf5d0fe,
    crystalEmissive: 0xc084fc,
    lightColor: 0xc084fc,
  },
};

/**
 * Mengonversi parameter warna fleksibel (kode hex angka/string, kunci preset, atau objek opsi)
 * menjadi konfigurasi aksen warna lengkap untuk karakter penjelajah.
 */
export function resolveCoopColorOptions(colorOptions) {
  if (!colorOptions) return { ...COOP_COLOR_PRESETS.player1 };
  if (typeof colorOptions === 'string') {
    if (COOP_COLOR_PRESETS[colorOptions]) {
      return { ...COOP_COLOR_PRESETS[colorOptions] };
    }
    const parsed = new THREE.Color(colorOptions).getHex();
    return {
      ...COOP_COLOR_PRESETS.player1,
      id: 'custom',
      primaryColor: parsed,
      secondaryColor: parsed,
      crystalColor: parsed,
      crystalEmissive: parsed,
      lightColor: parsed,
    };
  }
  if (typeof colorOptions === 'number') {
    return {
      ...COOP_COLOR_PRESETS.player1,
      id: 'custom',
      primaryColor: colorOptions,
      secondaryColor: colorOptions,
      crystalColor: colorOptions,
      crystalEmissive: colorOptions,
      lightColor: colorOptions,
    };
  }
  const base =
    (colorOptions.preset && COOP_COLOR_PRESETS[colorOptions.preset]) ||
    COOP_COLOR_PRESETS.player1;
  const primary =
    colorOptions.primaryColor !== undefined
      ? new THREE.Color(colorOptions.primaryColor).getHex()
      : base.primaryColor;
  const secondary =
    colorOptions.secondaryColor !== undefined
      ? new THREE.Color(colorOptions.secondaryColor).getHex()
      : colorOptions.primaryColor !== undefined
        ? primary
        : base.secondaryColor;
  const crystalEmissive =
    colorOptions.crystalEmissive !== undefined
      ? new THREE.Color(colorOptions.crystalEmissive).getHex()
      : colorOptions.primaryColor !== undefined
        ? primary
        : base.crystalEmissive;
  const crystalColor =
    colorOptions.crystalColor !== undefined
      ? new THREE.Color(colorOptions.crystalColor).getHex()
      : colorOptions.primaryColor !== undefined
        ? new THREE.Color(primary).lerp(new THREE.Color(0xffffff), 0.35).getHex()
        : base.crystalColor;

  return {
    id: colorOptions.id || base.id,
    primaryColor: primary,
    secondaryColor: secondary,
    visorColor:
      colorOptions.visorColor !== undefined
        ? new THREE.Color(colorOptions.visorColor).getHex()
        : base.visorColor,
    visorEmissive:
      colorOptions.visorEmissive !== undefined
        ? new THREE.Color(colorOptions.visorEmissive).getHex()
        : base.visorEmissive,
    crystalColor,
    crystalEmissive,
    lightColor:
      colorOptions.lightColor !== undefined
        ? new THREE.Color(colorOptions.lightColor).getHex()
        : crystalEmissive,
    tintTunic: Boolean(colorOptions.tintTunic),
  };
}

/**
 * Membuat karakter Penjelajah 3D bergaya low-poly stylized secara prosedural
 * (tanpa aset eksternal):
 *  - Pivot bawah-tengah tepat di y = 0 agar sepatu menapak rata di tanah & hitbox/kamera akurat
 *  - Badan berfaset dengan rompi penjelajah, sabuk kantong, & jubah
 *  - Kepala stylized dengan visor/kacamata petualang + topi/helm khas kelas
 *  - Tangan & kaki berengsel (termasuk sendi lutut untuk animasi jalan & lompat halus)
 *  - Tas punggung ekspedisi lengkap dengan kristal indikator bercahaya & lampu status
 *  - Parameter `colorOptions` siap Co-op (misal oranye/emas P1 vs biru/toska P2)
 */
export function createPlayerCharacter(
  isSoftwareGl = false,
  characterId = 'ranger',
  colorOptions = null
) {
  const charData = CHARACTERS[characterId] || CHARACTERS.ranger;
  const palette = resolveCoopColorOptions(colorOptions);
  const castShadows = !isSoftwareGl;

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // --- Material PBR Stylized dengan tekstur Canvas prosedural (reused & cached) ---
  const _cloakTex = getCloakFabricTexture(4);
  const _goldTex = getGoldMetalTexture(4);
  const _armorTex = getArmorPlateTexture(4);
  const tunicColor = palette.tintTunic
    ? new THREE.Color(charData.tunicColor).lerp(new THREE.Color(palette.secondaryColor), 0.48).getHex()
    : charData.tunicColor;
  const clothMat = new THREE.MeshStandardMaterial({
    color: tunicColor,
    map: _cloakTex,
    roughness: 0.78,
    metalness: 0.06,
    flatShading: true,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x5c3d28,
    roughness: 0.72,
    metalness: 0.1,
    flatShading: true,
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: 0x3b2619,
    roughness: 0.82,
    metalness: 0.08,
    flatShading: true,
  });
  const hatMat = new THREE.MeshStandardMaterial({
    color: charData.hatColor,
    roughness: 0.66,
    metalness: 0.2,
    flatShading: true,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xe6c87a,
    map: _goldTex,
    roughness: 0.26,
    metalness: 0.84,
    flatShading: true,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe8be9e,
    roughness: 0.66,
    metalness: 0.02,
    flatShading: true,
  });
  const scarfMat = new THREE.MeshStandardMaterial({
    color: charData.capeColor,
    map: _cloakTex,
    roughness: 0.74,
    metalness: 0.08,
    flatShading: true,
  });
  const obsidianArmorMat = new THREE.MeshStandardMaterial({
    color: 0x293548,
    map: _armorTex,
    roughness: 0.38,
    metalness: 0.7,
    flatShading: true,
  });
  const coopAccentMat = new THREE.MeshStandardMaterial({
    color: palette.primaryColor,
    map: _goldTex,
    emissive: palette.secondaryColor,
    emissiveIntensity: 0.28,
    roughness: 0.34,
    metalness: 0.56,
    flatShading: true,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: palette.visorColor,
    emissive: palette.visorEmissive,
    emissiveIntensity: 1.45,
    roughness: 0.14,
    metalness: 0.22,
    flatShading: true,
  });
  const packCrystalMat = new THREE.MeshStandardMaterial({
    color: palette.crystalColor,
    emissive: palette.crystalEmissive,
    emissiveIntensity: 1.7,
    roughness: 0.14,
    metalness: 0.2,
    flatShading: true,
  });
  const packLampMat = new THREE.MeshStandardMaterial({
    color: palette.visorColor,
    emissive: palette.crystalEmissive,
    emissiveIntensity: 1.4,
    roughness: 0.18,
    metalness: 0.16,
    flatShading: true,
  });
  const packHaloMat = new THREE.MeshBasicMaterial({
    color: palette.crystalEmissive,
    transparent: true,
    opacity: 0.58,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  // --- Bayangan kontak ringan di bawah kaki (grounded contact disc) ---
  const contactShadowMat = new THREE.MeshBasicMaterial({
    color: 0x090d16,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });
  const contactShadowMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 16),
    contactShadowMat
  );
  contactShadowMesh.rotation.x = -Math.PI / 2;
  contactShadowMesh.position.y = 0.025;
  root.add(contactShadowMesh);

  // --- Kaki Berengsel (Pinggul + Lutut + Sepatu Bot Penjelajah rata di y = 0) ---
  const thighGeo = new THREE.CylinderGeometry(0.112, 0.092, 0.3, 6);
  thighGeo.translate(0, -0.15, 0);
  const shinGeo = new THREE.CylinderGeometry(0.088, 0.078, 0.24, 6);
  shinGeo.translate(0, -0.12, 0);
  const kneePadGeo = new THREE.BoxGeometry(0.14, 0.1, 0.12);
  const bootUpperGeo = new THREE.BoxGeometry(0.19, 0.13, 0.29);
  bootUpperGeo.translate(0, -0.275, 0.035);
  const bootSoleGeo = new THREE.BoxGeometry(0.205, 0.04, 0.31);
  bootSoleGeo.translate(0, -0.32, 0.04);

  const buildLeg = (sideSign) => {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(sideSign * 0.155, 0.64, 0);

    const thighMesh = new THREE.Mesh(thighGeo, leatherMat);
    thighMesh.castShadow = castShadows;
    hipPivot.add(thighMesh);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, -0.3, 0);

    const kneePad = new THREE.Mesh(kneePadGeo, coopAccentMat);
    kneePad.position.set(0, 0.01, 0.06);
    kneePivot.add(kneePad);

    const shinMesh = new THREE.Mesh(shinGeo, bootMat);
    shinMesh.castShadow = castShadows;
    kneePivot.add(shinMesh);

    const bootMesh = new THREE.Mesh(bootUpperGeo, bootMat);
    bootMesh.castShadow = castShadows;
    const soleMesh = new THREE.Mesh(bootSoleGeo, leatherMat);
    kneePivot.add(bootMesh, soleMesh);

    hipPivot.add(kneePivot);
    bodyGroup.add(hipPivot);
    return { hipPivot, kneePivot };
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);
  const leftLegPivot = leftLeg.hipPivot;
  const rightLegPivot = rightLeg.hipPivot;
  const leftKneePivot = leftLeg.kneePivot;
  const rightKneePivot = rightLeg.kneePivot;

  // --- Badan Penjelajah Low-Poly (Tunik Faset, Rompi, Sabuk & Kantong) ---
  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.275, 0.235, 0.64, 6),
    clothMat
  );
  torsoMesh.position.y = 0.96;
  torsoMesh.castShadow = castShadows;
  bodyGroup.add(torsoMesh);

  // Pelindung dada / rompi depan beraksen Co-op
  const chestVest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.14), coopAccentMat);
  chestVest.position.set(0, 1.04, 0.17);
  chestVest.castShadow = castShadows;
  bodyGroup.add(chestVest);

  // Lencana kristal kecil di dada
  const chestBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), packCrystalMat);
  chestBadge.position.set(0, 1.08, 0.255);
  bodyGroup.add(chestBadge);

  // Kerah syal penjelajah
  const collarMesh = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.065, 6, 8), scarfMat);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.y = 1.28;
  bodyGroup.add(collarMesh);

  // Sabuk kulit, gesper logam, dan kantong ekspedisi
  const beltMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.268, 0.272, 0.1, 8),
    leatherMat
  );
  beltMesh.position.y = 0.7;
  bodyGroup.add(beltMesh);

  const buckleMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 0.07), metalMat);
  buckleMesh.position.set(0, 0.7, 0.255);
  bodyGroup.add(buckleMesh);

  const pouchGeo = new THREE.BoxGeometry(0.11, 0.14, 0.13);
  const leftPouch = new THREE.Mesh(pouchGeo, leatherMat);
  leftPouch.position.set(-0.26, 0.69, 0.06);
  const rightPouch = new THREE.Mesh(pouchGeo, leatherMat);
  rightPouch.position.set(0.26, 0.69, 0.06);
  bodyGroup.add(leftPouch, rightPouch);

  // Jubah / syal pendek berengsel 2 segmen di belakang agar berayun halus saat bergerak
  const capeMesh = new THREE.Group();
  capeMesh.position.set(0, 1.25, -0.17);
  capeMesh.rotation.x = 0.26;

  const capeUpperGeo = new THREE.BoxGeometry(0.42, 0.34, 0.042);
  capeUpperGeo.translate(0, -0.17, 0);
  const capeUpperPanel = new THREE.Mesh(capeUpperGeo, scarfMat);
  capeUpperPanel.castShadow = castShadows;
  capeMesh.add(capeUpperPanel);

  // Aksen sabuk/trim kuno di sambungan syal
  const capeTrimBar = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.048, 0.052), coopAccentMat);
  capeTrimBar.position.set(0, -0.32, -0.005);
  capeMesh.add(capeTrimBar);

  // Segmen ekor jubah pendek berengsel untuk efek ayunan bertingkat (follow-through)
  const capeTailPivot = new THREE.Group();
  capeTailPivot.position.set(0, -0.33, 0);
  const capeTailGeo = new THREE.CylinderGeometry(0.19, 0.25, 0.34, 4);
  capeTailGeo.rotateY(Math.PI / 4);
  capeTailGeo.scale(1.15, 1.0, 0.14);
  capeTailGeo.translate(0, -0.17, 0);
  const capeTailPanel = new THREE.Mesh(capeTailGeo, scarfMat);
  capeTailPanel.castShadow = castShadows;
  const capeHemTrim = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.042, 0.048), coopAccentMat);
  capeHemTrim.position.set(0, -0.32, 0);
  capeTailPivot.add(capeTailPanel, capeHemTrim);
  capeMesh.add(capeTailPivot);

  bodyGroup.add(capeMesh);

  // --- Tas Punggung Ekspedisi + Kristal & Lampu Indikator Co-op ---
  const backpackPivot = new THREE.Group();
  backpackPivot.position.set(0, 0.99, -0.28);

  const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.24), leatherMat);
  packBody.castShadow = castShadows;
  backpackPivot.add(packBody);

  // Tutup tas beraksen warna Co-op agar mudah terbaca dari kamera belakang
  const packFlap = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.26), coopAccentMat);
  packFlap.position.set(0, 0.19, 0.005);
  backpackPivot.add(packFlap);

  // Tali bahu tas
  const strapGeo = new THREE.BoxGeometry(0.07, 0.44, 0.14);
  const leftStrap = new THREE.Mesh(strapGeo, leatherMat);
  leftStrap.position.set(-0.17, 0.03, 0.16);
  const rightStrap = new THREE.Mesh(strapGeo, leatherMat);
  rightStrap.position.set(0.17, 0.03, 0.16);
  backpackPivot.add(leftStrap, rightStrap);

  // Gulungan matras/tenda di bagian bawah tas
  const bedrollMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.45, 7),
    scarfMat
  );
  bedrollMesh.rotation.z = Math.PI / 2;
  bedrollMesh.position.set(0, -0.25, -0.02);
  backpackPivot.add(bedrollMesh);

  // Dudukan logam obsidian & kristal relik indikator skill di belakang tas
  const cradleMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.145, 0.07, 6),
    obsidianArmorMat
  );
  cradleMesh.rotation.x = Math.PI / 2;
  cradleMesh.position.set(0, 0.03, -0.14);
  backpackPivot.add(cradleMesh);

  // Socket 3D Equipment Slot 3 (Inti Relik — menyatu di dudukan belakang tas)
  const eqGeos = _getEquipSocketGeos();
  const artifactSocketMat = new THREE.MeshStandardMaterial({
    color: palette.crystalColor,
    emissive: palette.crystalEmissive,
    emissiveIntensity: 0.9,
    metalness: 0.55,
    roughness: 0.25,
    flatShading: true,
  });
  const artifactSocket = new THREE.Group();
  artifactSocket.position.set(0, 0.03, -0.185);
  const artAmberGroup = new THREE.Group();
  artAmberGroup.add(new THREE.Mesh(eqGeos.prismRing, artifactSocketMat));
  const artEyeGroup = new THREE.Group();
  artEyeGroup.visible = false;
  artEyeGroup.add(
    new THREE.Mesh(eqGeos.eyeOuter, artifactSocketMat),
    new THREE.Mesh(eqGeos.eyeVane, artifactSocketMat)
  );
  const artSunGroup = new THREE.Group();
  artSunGroup.visible = false;
  artSunGroup.add(new THREE.Mesh(eqGeos.sunRing, artifactSocketMat));
  for (let si = 0; si < 4; si++) {
    const sp = new THREE.Mesh(eqGeos.sunSpike, artifactSocketMat);
    const a = (si / 4) * Math.PI * 2;
    sp.position.set(Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0);
    sp.rotation.z = a - Math.PI / 2;
    artSunGroup.add(sp);
  }
  artifactSocket.add(artAmberGroup, artEyeGroup, artSunGroup);
  const artifactVariants = {
    amber_prism: artAmberGroup,
    tempest_eye: artEyeGroup,
    crimson_sun: artSunGroup,
  };
  backpackPivot.add(artifactSocket);

  const packCrystalMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.125, 0),
    packCrystalMat
  );
  packCrystalMesh.scale.set(0.92, 1.28, 0.92);
  packCrystalMesh.position.set(0, 0.03, -0.22);
  backpackPivot.add(packCrystalMesh);

  // Cincin pelindung logam & halo cahaya status kesiapan skill (tanpa PointLight ekstra)
  const packBeaconRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.15, 0.018, 5, 6),
    coopAccentMat
  );
  packBeaconRing.position.set(0, 0.03, -0.2);
  backpackPivot.add(packBeaconRing);

  const packHaloMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.14, 0.21, 6),
    packHaloMat
  );
  packHaloMesh.position.set(0, 0.03, -0.225);
  backpackPivot.add(packHaloMesh);

  // Lampu indikator status kecil di sisi kanan atas tas
  const lampHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.038, 0.09, 6),
    obsidianArmorMat
  );
  lampHousing.position.set(0.17, 0.28, -0.04);
  backpackPivot.add(lampHousing);

  const packLampMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.046, 0),
    packLampMat
  );
  packLampMesh.position.set(0.17, 0.35, -0.04);
  backpackPivot.add(packLampMesh);

  bodyGroup.add(backpackPivot);

  // --- Kepala Stylized + Visor Menyala Arcane + Topi/Helm Khas Kelas ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.32, 0);

  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.1, 6), skinMat);
  neckMesh.position.y = 0.04;
  headGroup.add(neckMesh);

  const headMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.225, 1), skinMat);
  headMesh.position.y = 0.19;
  headMesh.castShadow = castShadows;
  headGroup.add(headMesh);

  // Bingkai visor bergaya Arcane Ruin (pelindung alis obsidian bersudut + lensa menyala kontras)
  const visorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.125, 0.13), obsidianArmorMat);
  visorFrame.position.set(0, 0.215, 0.155);
  headGroup.add(visorFrame);

  const visorBrow = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.036, 0.145), coopAccentMat);
  visorBrow.position.set(0, 0.272, 0.162);
  headGroup.add(visorBrow);

  const visorLens = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.072, 0.092), visorMat);
  visorLens.position.set(0, 0.212, 0.194);
  headGroup.add(visorLens);

  // Pelat pipi low-poly di sisi visor untuk mempertajam siluet helm
  const cheekGeo = new THREE.BoxGeometry(0.06, 0.105, 0.14);
  const leftCheek = new THREE.Mesh(cheekGeo, obsidianArmorMat);
  leftCheek.position.set(-0.205, 0.195, 0.105);
  leftCheek.rotation.y = 0.28;
  const rightCheek = new THREE.Mesh(cheekGeo, obsidianArmorMat);
  rightCheek.position.set(0.205, 0.195, 0.105);
  rightCheek.rotation.y = -0.28;
  headGroup.add(leftCheek, rightCheek);

  // Pita pengikat visor mengelilingi kepala
  const visorStrap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.228, 0.228, 0.055, 8, 1, true),
    leatherMat
  );
  visorStrap.position.y = 0.21;
  headGroup.add(visorStrap);

  // 1) Topi Petualang Ranger (wide-brim low-poly + pita aksen Co-op + bulu penjelajah)
  const rangerHatGroup = new THREE.Group();
  const rangerBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.44, 0.05, 8), hatMat);
  rangerBrim.position.y = 0.34;
  rangerBrim.castShadow = castShadows;
  const rangerCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.255, 0.24, 7), hatMat);
  rangerCrown.position.y = 0.47;
  rangerCrown.castShadow = castShadows;
  const rangerBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.242, 0.258, 0.055, 7),
    coopAccentMat
  );
  rangerBand.position.y = 0.39;
  const rangerFeather = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 5), coopAccentMat);
  rangerFeather.position.set(0.22, 0.51, -0.04);
  rangerFeather.rotation.z = -0.52;
  rangerFeather.rotation.x = -0.2;
  rangerHatGroup.add(rangerBrim, rangerCrown, rangerBand, rangerFeather);
  rangerHatGroup.visible = characterId === 'ranger';
  headGroup.add(rangerHatGroup);

  // 2) Helm Ksatria Paladin
  const paladinHelmGroup = new THREE.Group();
  const paladinCap = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.24, 8), hatMat);
  paladinCap.position.y = 0.33;
  const paladinCrest = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.23, 0.38), coopAccentMat);
  paladinCrest.position.set(0, 0.5, -0.02);
  paladinHelmGroup.add(paladinCap, paladinCrest);
  paladinHelmGroup.visible = characterId === 'paladin';
  headGroup.add(paladinHelmGroup);

  // 3) Topi Penyihir Mage
  const mageHatGroup = new THREE.Group();
  const mageBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.49, 0.045, 7), hatMat);
  mageBrim.position.y = 0.34;
  const mageCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 7), hatMat);
  mageCone.position.set(0, 0.64, -0.04);
  mageCone.rotation.x = -0.22;
  const mageBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.245, 0.26, 0.05, 7),
    coopAccentMat
  );
  mageBand.position.y = 0.38;
  const mageHornMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    emissive: 0x991b1b,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.72,
    flatShading: true,
  });
  const mageHornGeo = new THREE.ConeGeometry(0.055, 0.34, 6);
  const mageHornL = new THREE.Mesh(mageHornGeo, mageHornMat);
  mageHornL.position.set(-0.23, 0.46, 0.08);
  mageHornL.rotation.set(0.28, 0, 0.56);
  const mageHornR = new THREE.Mesh(mageHornGeo, mageHornMat);
  mageHornR.position.set(0.23, 0.46, 0.08);
  mageHornR.rotation.set(0.28, 0, -0.56);
  const mageGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.082, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfda4af,
      emissive: 0xe11d48,
      emissiveIntensity: 1.7,
      roughness: 0.14,
      flatShading: true,
    })
  );
  mageGem.position.set(0, 0.42, 0.22);
  mageHatGroup.add(mageBrim, mageCone, mageBand, mageHornL, mageHornR, mageGem);
  mageHatGroup.visible = characterId === 'mage';
  headGroup.add(mageHatGroup);

  // 4) Mahkota Tanduk Pengendali Api (Dragon Tamer)
  const dragonHelmGroup = new THREE.Group();
  const dragonBand = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.15, 8), hatMat);
  dragonBand.position.y = 0.31;
  const dragonHornGeo = new THREE.ConeGeometry(0.065, 0.42, 6);
  const dragonHornMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb91c1c,
    emissiveIntensity: 0.45,
    roughness: 0.28,
    metalness: 0.78,
    flatShading: true,
  });
  const dragonHornL = new THREE.Mesh(dragonHornGeo, dragonHornMat);
  dragonHornL.position.set(-0.22, 0.49, -0.04);
  dragonHornL.rotation.set(-0.32, 0, 0.48);
  const dragonHornR = new THREE.Mesh(dragonHornGeo, dragonHornMat);
  dragonHornR.position.set(0.22, 0.49, -0.04);
  dragonHornR.rotation.set(-0.32, 0, -0.48);
  const dragonGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.068, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfca5a5,
      emissive: 0xef4444,
      emissiveIntensity: 1.6,
      roughness: 0.15,
      flatShading: true,
    })
  );
  dragonGem.position.set(0, 0.34, 0.23);
  dragonHelmGroup.add(dragonBand, dragonHornL, dragonHornR, dragonGem);
  dragonHelmGroup.visible = characterId === 'dragon_tamer';
  headGroup.add(dragonHelmGroup);

  // 5) Helm Bastion Bertanduk Besi (Bram / bulwark)
  const bulwarkHelmGroup = new THREE.Group();
  const bulwarkDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.3, 0.24, 6),
    obsidianArmorMat
  );
  bulwarkDome.position.y = 0.33;
  bulwarkDome.castShadow = castShadows;
  const bulwarkPlate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.16), obsidianArmorMat);
  bulwarkPlate.position.set(0, 0.32, 0.19);
  const bulwarkRidge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.42), coopAccentMat);
  bulwarkRidge.position.set(0, 0.46, 0);
  const bulwarkHornGeo = new THREE.ConeGeometry(0.072, 0.34, 5);
  const bulwarkHornL = new THREE.Mesh(bulwarkHornGeo, metalMat);
  bulwarkHornL.position.set(-0.31, 0.39, 0.04);
  bulwarkHornL.rotation.set(0.15, 0, 1.08);
  const bulwarkHornR = new THREE.Mesh(bulwarkHornGeo, metalMat);
  bulwarkHornR.position.set(0.31, 0.39, 0.04);
  bulwarkHornR.rotation.set(0.15, 0, -1.08);
  bulwarkHelmGroup.add(bulwarkDome, bulwarkPlate, bulwarkRidge, bulwarkHornL, bulwarkHornR);
  bulwarkHelmGroup.visible = characterId === 'bulwark';
  headGroup.add(bulwarkHelmGroup);

  // 6) Kerudung Lincah & Pita Kembar Penari Bilah (Tara / acrobat)
  const acrobatHeadGroup = new THREE.Group();
  const acrobatHood = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.36, 7), hatMat);
  acrobatHood.position.set(0, 0.4, -0.04);
  acrobatHood.rotation.x = -0.32;
  acrobatHood.castShadow = castShadows;
  const acrobatBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.245, 0.25, 0.07, 8),
    coopAccentMat
  );
  acrobatBand.position.y = 0.28;
  const sashGeo = new THREE.BoxGeometry(0.065, 0.03, 0.42);
  const sashL = new THREE.Mesh(sashGeo, scarfMat);
  sashL.position.set(-0.1, 0.24, -0.34);
  sashL.rotation.set(-0.28, -0.22, 0.14);
  const sashR = new THREE.Mesh(sashGeo, scarfMat);
  sashR.position.set(0.1, 0.22, -0.36);
  sashR.rotation.set(-0.38, 0.24, -0.14);
  const acrobatCrest = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), visorMat);
  acrobatCrest.position.set(0, 0.31, 0.23);
  acrobatHeadGroup.add(acrobatHood, acrobatBand, sashL, sashR, acrobatCrest);
  acrobatHeadGroup.visible = characterId === 'acrobat';
  headGroup.add(acrobatHeadGroup);

  // 7) Mahkota Samudra & Sirip Kepala Bangsawan Duyung (Aquos / aquos)
  const aquosGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0x92400e,
    emissiveIntensity: 0.25,
    metalness: 0.85,
    roughness: 0.22,
    flatShading: true,
  });
  const aquosAquaMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0891b2,
    emissiveIntensity: 0.85,
    roughness: 0.2,
    metalness: 0.35,
    flatShading: true,
  });
  const aquosFinMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x0e7490,
    emissiveIntensity: 0.52,
    roughness: 0.28,
    metalness: 0.3,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    flatShading: true,
  });
  const aquosCrownGroup = new THREE.Group();
  const aquosDiadem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.242, 0.252, 0.09, 8),
    aquosGoldMat
  );
  aquosDiadem.position.y = 0.295;
  const aquosSpireCenter = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.28, 4), aquosGoldMat);
  aquosSpireCenter.position.set(0, 0.45, 0.19);
  aquosSpireCenter.rotation.x = 0.18;
  const aquosSpireSideGeo = new THREE.ConeGeometry(0.04, 0.2, 4);
  const aquosSpireL = new THREE.Mesh(aquosSpireSideGeo, aquosGoldMat);
  aquosSpireL.position.set(-0.125, 0.41, 0.15);
  aquosSpireL.rotation.set(0.14, 0, 0.28);
  const aquosSpireR = new THREE.Mesh(aquosSpireSideGeo, aquosGoldMat);
  aquosSpireR.position.set(0.125, 0.41, 0.15);
  aquosSpireR.rotation.set(0.14, 0, -0.28);
  const aquosGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 0), aquosAquaMat);
  aquosGem.position.set(0, 0.34, 0.245);
  // Sirip telinga/pelipis duyung menyapu ke belakang
  const aquosEarFinGeo = new THREE.ConeGeometry(0.075, 0.34, 4);
  const aquosEarFinL = new THREE.Mesh(aquosEarFinGeo, aquosFinMat);
  aquosEarFinL.position.set(-0.27, 0.24, -0.08);
  aquosEarFinL.rotation.set(-0.62, 0.28, 1.05);
  const aquosEarFinR = new THREE.Mesh(aquosEarFinGeo, aquosFinMat);
  aquosEarFinR.position.set(0.27, 0.24, -0.08);
  aquosEarFinR.rotation.set(-0.62, -0.28, -1.05);
  aquosCrownGroup.add(
    aquosDiadem,
    aquosSpireCenter,
    aquosSpireL,
    aquosSpireR,
    aquosGem,
    aquosEarFinL,
    aquosEarFinR
  );
  aquosCrownGroup.visible = characterId === 'aquos';
  headGroup.add(aquosCrownGroup);

  bodyGroup.add(headGroup);

  // --- Pelindung Bahu Berlapis Gaya Arcane Ruin (Siluet tajam + aksen Co-op) ---
  const pauldronBaseGeo = new THREE.BoxGeometry(0.25, 0.15, 0.28);
  const pauldronWingGeo = new THREE.ConeGeometry(0.135, 0.22, 4);
  const pauldronTrimGeo = new THREE.BoxGeometry(0.27, 0.045, 0.3);
  const pauldronRuneGeo = new THREE.OctahedronGeometry(0.045, 0);

  const buildPauldron = (sideSign) => {
    const group = new THREE.Group();
    group.position.set(sideSign * 0.355, 1.255, 0);
    group.rotation.z = -sideSign * 0.24;

    const basePlate = new THREE.Mesh(pauldronBaseGeo, obsidianArmorMat);
    basePlate.castShadow = castShadows;

    const trimRim = new THREE.Mesh(pauldronTrimGeo, coopAccentMat);
    trimRim.position.set(sideSign * 0.015, 0.068, 0);

    const outerCrest = new THREE.Mesh(pauldronWingGeo, coopAccentMat);
    outerCrest.position.set(sideSign * 0.12, 0.055, 0);
    outerCrest.rotation.z = -sideSign * 0.72;
    outerCrest.rotation.y = Math.PI / 4;
    outerCrest.castShadow = castShadows;

    const runeStud = new THREE.Mesh(pauldronRuneGeo, visorMat);
    runeStud.position.set(sideSign * 0.08, 0.09, 0.125);

    group.add(basePlate, trimRim, outerCrest, runeStud);
    return group;
  };

  const leftPauldron = buildPauldron(-1);
  const rightPauldron = buildPauldron(1);
  // Sirip bahu khas Aquos (Pangeran Duyung)
  const shoulderFinGeo = new THREE.ConeGeometry(0.085, 0.34, 4);
  const aquosLeftFin = new THREE.Mesh(shoulderFinGeo, aquosFinMat);
  aquosLeftFin.position.set(-0.18, 0.11, -0.05);
  aquosLeftFin.rotation.set(-0.45, 0.15, 0.88);
  aquosLeftFin.visible = characterId === 'aquos';
  leftPauldron.add(aquosLeftFin);
  const aquosRightFin = new THREE.Mesh(shoulderFinGeo, aquosFinMat);
  aquosRightFin.position.set(0.18, 0.11, -0.05);
  aquosRightFin.rotation.set(-0.45, -0.15, -0.88);
  aquosRightFin.visible = characterId === 'aquos';
  rightPauldron.add(aquosRightFin);
  bodyGroup.add(leftPauldron, rightPauldron);

  // Socket 3D Equipment Slot 2 (Mantel Kostum — terpasang presisi di kerah & bahu atas tanpa clipping)
  const mantleTrimMat = new THREE.MeshStandardMaterial({
    color: palette.primaryColor,
    emissive: palette.secondaryColor,
    emissiveIntensity: 0.48,
    metalness: 0.6,
    roughness: 0.3,
    flatShading: true,
  });
  const mantleSocket = new THREE.Group();
  mantleSocket.position.set(0, 1.24, 0);
  const mantleWandererGroup = new THREE.Group();
  const claspCenter = new THREE.Mesh(eqGeos.claspBrooch, mantleTrimMat);
  claspCenter.position.set(0, -0.02, 0.245);
  const claspStudL = new THREE.Mesh(eqGeos.claspStud, metalMat);
  claspStudL.position.set(-0.15, 0.02, 0.215);
  const claspStudR = new THREE.Mesh(eqGeos.claspStud, metalMat);
  claspStudR.position.set(0.15, 0.02, 0.215);
  mantleWandererGroup.add(claspCenter, claspStudL, claspStudR);

  const mantleGaleGroup = new THREE.Group();
  mantleGaleGroup.visible = false;
  const galeFinL = new THREE.Mesh(eqGeos.galeFin, mantleTrimMat);
  galeFinL.position.set(-0.22, 0.07, -0.14);
  galeFinL.rotation.set(-0.55, 0.22, 0.62);
  const galeFinR = new THREE.Mesh(eqGeos.galeFin, mantleTrimMat);
  galeFinR.position.set(0.22, 0.07, -0.14);
  galeFinR.rotation.set(-0.55, -0.22, -0.62);
  const galeClasp = new THREE.Mesh(eqGeos.claspBrooch, mantleTrimMat);
  galeClasp.position.set(0, -0.01, 0.24);
  galeClasp.scale.set(0.85, 1.15, 0.65);
  mantleGaleGroup.add(galeFinL, galeFinR, galeClasp);

  const mantleAegisGroup = new THREE.Group();
  mantleAegisGroup.visible = false;
  const aegisGorget = new THREE.Mesh(eqGeos.aegisGorget, mantleTrimMat);
  aegisGorget.rotation.x = Math.PI / 2;
  aegisGorget.rotation.z = -Math.PI * 0.075;
  aegisGorget.position.set(0, 0.015, 0.03);
  const aegisCrestL = new THREE.Mesh(eqGeos.aegisCrest, mantleTrimMat);
  aegisCrestL.position.set(-0.29, 0.065, 0.0);
  aegisCrestL.rotation.z = 0.22;
  const aegisCrestR = new THREE.Mesh(eqGeos.aegisCrest, mantleTrimMat);
  aegisCrestR.position.set(0.29, 0.065, 0.0);
  aegisCrestR.rotation.z = -0.22;
  mantleAegisGroup.add(aegisGorget, aegisCrestL, aegisCrestR);

  mantleSocket.add(mantleWandererGroup, mantleGaleGroup, mantleAegisGroup);
  const mantleVariants = {
    wanderer_clasp: mantleWandererGroup,
    gale_wings: mantleGaleGroup,
    aegis_mantle: mantleAegisGroup,
  };
  bodyGroup.add(mantleSocket);

  // Ekor / Selendang Duyung Aquos (mengalir dinamis & bercabang sirip ekor di belakang pinggang)
  const aquosTailGroup = new THREE.Group();
  aquosTailGroup.position.set(0, 0.64, -0.17);
  const aquosTailUpper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.105, 0.42, 7),
    aquosFinMat
  );
  aquosTailUpper.position.set(0, -0.18, -0.14);
  aquosTailUpper.rotation.x = 0.62;
  const aquosTailBelt = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.025, 5, 10),
    aquosGoldMat
  );
  aquosTailBelt.position.set(0, -0.05, -0.06);
  aquosTailBelt.rotation.x = Math.PI * 0.32;
  const aquosTailMidPivot = new THREE.Group();
  aquosTailMidPivot.position.set(0, -0.34, -0.28);
  const aquosTailLower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.048, 0.38, 6),
    aquosAquaMat
  );
  aquosTailLower.position.set(0, -0.15, -0.14);
  aquosTailLower.rotation.x = 0.72;
  // Sirip ekor duyung bercabang (caudal crescent fin)
  const aquosCaudalGeo = new THREE.ConeGeometry(0.125, 0.42, 4);
  const aquosCaudalL = new THREE.Mesh(aquosCaudalGeo, aquosFinMat);
  aquosCaudalL.position.set(-0.14, -0.3, -0.32);
  aquosCaudalL.rotation.set(-0.98, -0.18, 0.56);
  const aquosCaudalR = new THREE.Mesh(aquosCaudalGeo, aquosFinMat);
  aquosCaudalR.position.set(0.14, -0.3, -0.32);
  aquosCaudalR.rotation.set(-0.98, 0.18, -0.56);
  const aquosCaudalTrim = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), aquosGoldMat);
  aquosCaudalTrim.position.set(0, -0.26, -0.25);
  aquosTailMidPivot.add(aquosTailLower, aquosCaudalL, aquosCaudalR, aquosCaudalTrim);
  aquosTailGroup.add(aquosTailUpper, aquosTailBelt, aquosTailMidPivot);
  aquosTailGroup.visible = characterId === 'aquos';
  bodyGroup.add(aquosTailGroup);

  // --- Tangan Kiri & Kanan Berengsel (Lengan + Sarung Tangan + Lentera/Senjata) ---
  const upperArmGeo = new THREE.CylinderGeometry(0.082, 0.072, 0.3, 6);
  upperArmGeo.translate(0, -0.15, 0);
  const gloveGeo = new THREE.BoxGeometry(0.13, 0.17, 0.13);
  gloveGeo.translate(0, -0.37, 0.01);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.34, 1.2, 0);
  const leftUpperArm = new THREE.Mesh(upperArmGeo, clothMat);
  leftUpperArm.castShadow = castShadows;
  const leftGlove = new THREE.Mesh(gloveGeo, leatherMat);
  leftArmPivot.add(leftUpperArm, leftGlove);

  // Kristal lentera di tangan kiri
  const isMage = characterId === 'mage';
  const lanternCoreMat = new THREE.MeshStandardMaterial({
    color: isMage ? 0xfda4af : palette.crystalColor,
    emissive: isMage ? 0xe11d48 : palette.crystalEmissive,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    flatShading: true,
  });
  const lanternMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), lanternCoreMat);
  lanternMesh.position.set(0, -0.47, 0.13);
  leftArmPivot.add(lanternMesh);

  const lanternLight = new THREE.PointLight(
    isMage ? 0xe11d48 : palette.lightColor,
    1.8,
    7.5,
    1.8
  );
  lanternLight.position.set(0, -0.46, 0.14);
  leftArmPivot.add(lanternLight);
  bodyGroup.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.34, 1.2, 0);
  const rightUpperArm = new THREE.Mesh(upperArmGeo, clothMat);
  rightUpperArm.castShadow = castShadows;
  const rightGlove = new THREE.Mesh(gloveGeo, leatherMat);
  rightArmPivot.add(rightUpperArm, rightGlove);

  // Dudukan senjata (koordinat persis sama dengan sistem kombat utama)
  const weaponMount = new THREE.Group();
  weaponMount.position.set(0, -0.44, 0.06);
  rightArmPivot.add(weaponMount);

  // Socket 3D Equipment Slot 1 (Sigil Senjata — menyatu presisi pada gagang/leher senjata aktif)
  const weaponAugmentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.95,
    metalness: 0.65,
    roughness: 0.22,
    flatShading: true,
  });
  const weaponAugmentSocket = new THREE.Group();
  weaponAugmentSocket.position.set(0, 0, 0.14);

  const wpnBladeSigilGroup = new THREE.Group();
  const bladeSigilRing = new THREE.Mesh(eqGeos.sigilRing, weaponAugmentMat);
  const bladeVaneL = new THREE.Mesh(eqGeos.sigilVane, weaponAugmentMat);
  bladeVaneL.position.set(-0.085, 0, 0.02);
  bladeVaneL.rotation.set(0.4, 0, 1.2);
  const bladeVaneR = new THREE.Mesh(eqGeos.sigilVane, weaponAugmentMat);
  bladeVaneR.position.set(0.085, 0, 0.02);
  bladeVaneR.rotation.set(0.4, 0, -1.2);
  wpnBladeSigilGroup.add(bladeSigilRing, bladeVaneL, bladeVaneR);

  const wpnTitanCrestGroup = new THREE.Group();
  wpnTitanCrestGroup.visible = false;
  const titanCollar = new THREE.Mesh(eqGeos.titanCollar, weaponAugmentMat);
  titanCollar.rotation.x = Math.PI / 2;
  const titanPlate = new THREE.Mesh(eqGeos.titanPlate, metalMat);
  titanPlate.position.set(0, 0, 0.01);
  wpnTitanCrestGroup.add(titanCollar, titanPlate);

  const wpnAstralRingGroup = new THREE.Group();
  wpnAstralRingGroup.visible = false;
  const astralHalo = new THREE.Mesh(eqGeos.astralHalo, weaponAugmentMat);
  const astralPipA = new THREE.Mesh(eqGeos.astralPip, weaponAugmentMat);
  astralPipA.position.set(0.115, 0, 0);
  const astralPipB = new THREE.Mesh(eqGeos.astralPip, weaponAugmentMat);
  astralPipB.position.set(-0.115, 0, 0);
  wpnAstralRingGroup.add(astralHalo, astralPipA, astralPipB);

  weaponAugmentSocket.add(wpnBladeSigilGroup, wpnTitanCrestGroup, wpnAstralRingGroup);
  const weaponAugmentVariants = {
    blade_sigil: wpnBladeSigilGroup,
    titan_crest: wpnTitanCrestGroup,
    astral_ring: wpnAstralRingGroup,
  };
  weaponMount.add(weaponAugmentSocket);

  // Senjata 1: Pedang Aether
  const swordGroup = new THREE.Group();
  const swordGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.26, 6), leatherMat);
  swordGrip.rotation.x = Math.PI / 2;
  swordGroup.add(swordGrip);
  const swordGuard = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.06), metalMat);
  swordGuard.position.z = 0.14;
  swordGroup.add(swordGuard);
  const swordBladeMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.65,
    metalness: 0.8,
    roughness: 0.18,
    clearcoat: isSoftwareGl ? 0 : 0.8,
  });
  const swordBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, 0.025, 0.92),
    swordBladeMat
  );
  swordBlade.position.z = 0.62;
  swordBlade.castShadow = castShadows;
  swordGroup.add(swordBlade);
  weaponMount.add(swordGroup);

  // Senjata 2: Palu Titan
  const hammerGroup = new THREE.Group();
  hammerGroup.visible = false;
  const hammerShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.05, 6), leatherMat);
  hammerShaft.rotation.x = Math.PI / 2;
  hammerShaft.position.z = 0.38;
  hammerGroup.add(hammerShaft);
  const hammerHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.28, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.86, roughness: 0.28, flatShading: true })
  );
  hammerHead.position.z = 0.86;
  hammerHead.castShadow = castShadows;
  hammerGroup.add(hammerHead);
  const hammerTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.6,
    metalness: 0.7,
    roughness: 0.25,
    flatShading: true,
  });
  const hammerTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.16, 0.16),
    hammerTrimMat
  );
  hammerTrim.position.z = 0.86;
  hammerGroup.add(hammerTrim);
  weaponMount.add(hammerGroup);

  // Senjata 3: Tongkat Busur Astral
  const staffGroup = new THREE.Group();
  staffGroup.visible = false;
  const staffShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.042, 1.25, 6), leatherMat);
  staffShaft.rotation.x = Math.PI / 2;
  staffShaft.position.z = 0.44;
  staffGroup.add(staffShaft);
  const staffRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 6, 14), metalMat);
  staffRing.position.z = 1.12;
  staffGroup.add(staffRing);
  const staffGemMat = new THREE.MeshPhysicalMaterial({
    color: 0xe9d5ff,
    emissive: 0xa855f7,
    emissiveIntensity: 1.1,
    roughness: 0.12,
    clearcoat: isSoftwareGl ? 0 : 1,
    flatShading: true,
  });
  const staffGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.11, 0),
    staffGemMat
  );
  staffGem.position.z = 1.12;
  staffGroup.add(staffGem);
  weaponMount.add(staffGroup);

  // Senjata 4: Busur Rimba
  const bowGroup = new THREE.Group();
  bowGroup.visible = false;
  bowGroup.rotation.x = Math.PI / 2;
  bowGroup.position.set(0, -0.02, 0.08);
  const bowWoodMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.52, metalness: 0.14, flatShading: true });
  const bowRuneMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.45,
    flatShading: true,
  });
  const bowStringMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x99f6e4,
    emissiveIntensity: 0.35,
    roughness: 0.3,
  });
  bowGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.34, 6), leatherMat));
  const bowRest = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.11), metalMat);
  bowRest.position.set(0, 0.05, 0.04);
  bowGroup.add(bowRest);
  const limbGeo = new THREE.CylinderGeometry(0.022, 0.032, 0.44, 6);
  const upperLimb = new THREE.Mesh(limbGeo, bowWoodMat);
  upperLimb.position.set(0, 0.34, -0.09);
  upperLimb.rotation.x = 0.42;
  upperLimb.castShadow = castShadows;
  const lowerLimb = new THREE.Mesh(limbGeo, bowWoodMat);
  lowerLimb.position.set(0, -0.34, -0.09);
  lowerLimb.rotation.x = -0.42;
  lowerLimb.castShadow = castShadows;
  bowGroup.add(upperLimb, lowerLimb);

  const tipLimbGeo = new THREE.CylinderGeometry(0.014, 0.022, 0.22, 5);
  const upperTip = new THREE.Mesh(tipLimbGeo, metalMat);
  upperTip.position.set(0, 0.58, -0.22);
  upperTip.rotation.x = 0.85;
  const lowerTip = new THREE.Mesh(tipLimbGeo, metalMat);
  lowerTip.position.set(0, -0.58, -0.22);
  lowerTip.rotation.x = -0.85;
  bowGroup.add(upperTip, lowerTip);

  const bowGemGeo = new THREE.OctahedronGeometry(0.038, 0);
  const upperGem = new THREE.Mesh(bowGemGeo, bowRuneMat);
  upperGem.position.set(0, 0.65, -0.27);
  const lowerGem = new THREE.Mesh(bowGemGeo, bowRuneMat);
  lowerGem.position.set(0, -0.65, -0.27);
  bowGroup.add(upperGem, lowerGem);

  const bowStringMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.009, 0.009, 1.32, 5),
    bowStringMat
  );
  bowStringMesh.position.set(0, 0, -0.27);
  bowGroup.add(bowStringMesh);

  const bowNockedArrow = new THREE.Group();
  bowNockedArrow.position.set(0, 0.04, -0.27);
  const nockShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.86, 5), bowWoodMat);
  nockShaft.rotation.x = Math.PI / 2;
  nockShaft.position.z = 0.43;
  const nockTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.036, 0.14, 5),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x34d399,
      emissiveIntensity: 0.65,
      metalness: 0.88,
      roughness: 0.18,
    })
  );
  nockTip.rotation.x = Math.PI / 2;
  nockTip.position.z = 0.9;
  const nockFletch = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.012, 0.14), bowRuneMat);
  nockFletch.position.z = 0.08;
  bowNockedArrow.add(nockShaft, nockTip, nockFletch);
  bowGroup.add(bowNockedArrow);
  weaponMount.add(bowGroup);

  // Senjata 5: Trisula Samudra (batang tombak laut + 3 mata tombak bercabang + permata samudra)
  const tridentGroup = new THREE.Group();
  tridentGroup.visible = false;
  const tridentShaftMat = new THREE.MeshStandardMaterial({
    color: 0x0e7490,
    metalness: 0.72,
    roughness: 0.28,
    flatShading: true,
  });
  const tridentProngMat = new THREE.MeshPhysicalMaterial({
    color: 0xa5f3fc,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.85,
    metalness: 0.75,
    roughness: 0.16,
    clearcoat: isSoftwareGl ? 0 : 0.9,
    flatShading: true,
  });
  const tridentShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.038, 1.56, 7),
    tridentShaftMat
  );
  tridentShaft.rotation.x = Math.PI / 2;
  tridentShaft.position.z = 0.56;
  tridentShaft.castShadow = castShadows;
  const tridentPommel = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.18, 5), aquosGoldMat);
  tridentPommel.rotation.x = -Math.PI / 2;
  tridentPommel.position.z = -0.26;
  const tridentGuard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.058, 0.08), aquosGoldMat);
  tridentGuard.position.z = 1.24;
  const tridentGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 0), tridentProngMat);
  tridentGem.position.z = 1.28;
  // Mata tombak tengah (terpanjang)
  const tridentCenterProng = new THREE.Mesh(new THREE.ConeGeometry(0.054, 0.58, 4), tridentProngMat);
  tridentCenterProng.rotation.x = Math.PI / 2;
  tridentCenterProng.position.z = 1.62;
  tridentCenterProng.castShadow = castShadows;
  // 2 cabang samping melengkung + 2 mata tombak luar
  const tridentSideStemGeo = new THREE.BoxGeometry(0.048, 0.048, 0.22);
  const tridentSideProngGeo = new THREE.ConeGeometry(0.042, 0.42, 4);
  const tridentLeftStem = new THREE.Mesh(tridentSideStemGeo, aquosGoldMat);
  tridentLeftStem.position.set(-0.21, 0, 1.34);
  tridentLeftStem.rotation.y = 0.22;
  const tridentRightStem = new THREE.Mesh(tridentSideStemGeo, aquosGoldMat);
  tridentRightStem.position.set(0.21, 0, 1.34);
  tridentRightStem.rotation.y = -0.22;
  const tridentLeftProng = new THREE.Mesh(tridentSideProngGeo, tridentProngMat);
  tridentLeftProng.rotation.set(Math.PI / 2, 0, 0.14);
  tridentLeftProng.position.set(-0.23, 0, 1.56);
  const tridentRightProng = new THREE.Mesh(tridentSideProngGeo, tridentProngMat);
  tridentRightProng.rotation.set(Math.PI / 2, 0, -0.14);
  tridentRightProng.position.set(0.23, 0, 1.56);
  tridentGroup.add(
    tridentShaft,
    tridentPommel,
    tridentGuard,
    tridentGem,
    tridentCenterProng,
    tridentLeftStem,
    tridentRightStem,
    tridentLeftProng,
    tridentRightProng
  );
  weaponMount.add(tridentGroup);

  const weaponMeshes = {
    sword: swordGroup,
    hammer: hammerGroup,
    staff: staffGroup,
    bow: bowGroup,
    trident: tridentGroup,
  };
  bodyGroup.add(rightArmPivot);

  // --- Efek Aksi & Status (Slash Arc, Pulse Ring, Shield Dome, Root Trap, Sayap Lyra) ---
  const slashArcMaterial = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const slashArcMesh = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 2.35, 24, 1, -Math.PI * 0.4, Math.PI * 0.8),
    slashArcMaterial
  );
  slashArcMesh.rotation.x = -Math.PI / 2;
  slashArcMesh.rotation.z = -Math.PI / 2;
  slashArcMesh.position.y = 1.05;
  slashArcMesh.visible = false;
  root.add(slashArcMesh);

  const pulseMaterial = new THREE.MeshBasicMaterial({
    color: charData.accentHex,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const pulseRing = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.92, 36), pulseMaterial);
  pulseRing.rotation.x = -Math.PI / 2;
  pulseRing.position.y = 0.14;
  pulseRing.visible = false;
  root.add(pulseRing);

  const shieldDomeMaterial = new THREE.MeshBasicMaterial({
    color: palette.primaryColor,
    transparent: true,
    opacity: 0.24,
    wireframe: true,
  });
  const shieldDomeMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 1), shieldDomeMaterial);
  shieldDomeMesh.position.y = 1.05;
  shieldDomeMesh.visible = false;
  root.add(shieldDomeMesh);

  const rootTrapGroup = new THREE.Group();
  const rootWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2313, roughness: 0.9, metalness: 0.05 });
  const rootGlowMat = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    emissive: 0x14532d,
    emissiveIntensity: 0.55,
    roughness: 0.55,
  });
  const rootBaseRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 6, 18), rootWoodMat);
  rootBaseRing.rotation.x = Math.PI / 2;
  rootBaseRing.position.y = 0.14;
  rootTrapGroup.add(rootBaseRing);
  const thornGeo = new THREE.ConeGeometry(0.11, 0.95, 5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const thorn = new THREE.Mesh(thornGeo, i % 2 === 0 ? rootWoodMat : rootGlowMat);
    thorn.position.set(Math.cos(ang) * 0.52, 0.4, Math.sin(ang) * 0.52);
    thorn.rotation.z = Math.cos(ang) * 0.38;
    thorn.rotation.x = -Math.sin(ang) * 0.38;
    rootTrapGroup.add(thorn);
  }
  rootTrapGroup.visible = false;
  root.add(rootTrapGroup);

  // Sayap Penyihir Iblis (Ulti Lyra)
  const witchWingsGroup = new THREE.Group();
  witchWingsGroup.position.set(0, 1.18, -0.2);
  const wingBoneMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.35,
    roughness: 0.34,
    metalness: 0.72,
  });
  const wingMembraneMat = new THREE.MeshStandardMaterial({
    color: 0x881337,
    emissive: 0x9333ea,
    emissiveIntensity: 0.48,
    roughness: 0.55,
    metalness: 0.1,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });
  const buildWing = (sideSign) => {
    const pivot = new THREE.Group();
    pivot.position.set(sideSign * 0.16, 0.04, 0);
    const innerBone = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.07), wingBoneMat);
    innerBone.position.set(sideSign * 0.34, 0.14, -0.08);
    innerBone.rotation.set(0, -sideSign * 0.25, sideSign * 0.32);
    const outerBone = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.05, 0.06), wingBoneMat);
    outerBone.position.set(sideSign * 0.84, 0.2, -0.24);
    outerBone.rotation.set(0, -sideSign * 0.42, -sideSign * 0.28);
    const spur = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.2, 5), mageHornMat);
    spur.position.set(sideSign * 0.62, 0.3, -0.14);
    spur.rotation.z = -sideSign * 0.35;
    const innerMembrane = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.54, 0.025), wingMembraneMat);
    innerMembrane.position.set(sideSign * 0.34, -0.05, -0.14);
    innerMembrane.rotation.set(0, -sideSign * 0.25, sideSign * 0.18);
    const outerMembrane = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.46, 0.025), wingMembraneMat);
    outerMembrane.position.set(sideSign * 0.82, -0.04, -0.28);
    outerMembrane.rotation.set(0, -sideSign * 0.42, -sideSign * 0.22);
    pivot.add(innerBone, outerBone, spur, innerMembrane, outerMembrane);
    return pivot;
  };
  const witchLeftWingPivot = buildWing(-1);
  const witchRightWingPivot = buildWing(1);
  witchWingsGroup.add(witchLeftWingPivot, witchRightWingPivot);
  witchWingsGroup.visible = false;
  bodyGroup.add(witchWingsGroup);

  const heroObj = {
    root,
    bodyGroup,
    headGroup,
    torsoMesh,
    chestVest,
    chestBadge,
    collarMesh,
    beltMesh,
    buckleMesh,
    leftPouch,
    rightPouch,
    backpackPivot,
    bedrollMesh,
    packCrystalMesh,
    packCrystalMat,
    packBeaconRing,
    packHaloMesh,
    packHaloMat,
    packLampMesh,
    packLampMat,
    visorMat,
    coopAccentMat,
    leftPauldron,
    rightPauldron,
    leftLegPivot,
    rightLegPivot,
    leftKneePivot,
    rightKneePivot,
    leftArmPivot,
    rightArmPivot,
    weaponMount,
    weaponAugmentSocket,
    weaponAugmentVariants,
    weaponAugmentMat,
    mantleSocket,
    mantleVariants,
    mantleTrimMat,
    artifactSocket,
    artifactVariants,
    artifactSocketMat,
    weaponMeshes,
    weaponGlowMats: {
      sword: swordBladeMat,
      hammer: hammerTrimMat,
      staff: staffGemMat,
      bow: bowRuneMat,
      trident: tridentProngMat,
    },
    bowStringMesh,
    bowNockedArrow,
    slashArcMesh,
    slashArcMaterial,
    capeMesh,
    capeTailPivot,
    lanternLight,
    lanternCoreMat,
    pulseRing,
    pulseMaterial,
    shieldDomeMesh,
    shieldDomeMaterial,
    rootTrapGroup,
    clothMat,
    scarfMat,
    hatMat,
    rangerHatGroup,
    paladinHelmGroup,
    mageHatGroup,
    dragonHelmGroup,
    bulwarkHelmGroup,
    acrobatHeadGroup,
    aquosCrownGroup,
    aquosLeftFin,
    aquosRightFin,
    aquosTailGroup,
    aquosTailMidPivot,
    witchWingsGroup,
    witchLeftWingPivot,
    witchRightWingPivot,
    contactShadowMesh,
    coopPalette: palette,
    equipmentVisuals: null,
    _packRestY: 0.99,
    bodyProfile: CHARACTER_BODY_PROFILES[characterId] || CHARACTER_BODY_PROFILES.ranger,
    animState: {
      walkPhase: 0,
      idlePhase: 0,
      crystalPhase: 0,
      stepSign: 1,
    },
  };
  applyPlayerCharacterStyle(heroObj, characterId, palette, null);
  return heroObj;
}

/**
 * Menerapkan tampilan kelas karakter, warna aksen Co-op, serta perlengkapan (Equipment)
 * secara dinamis dengan menggunakan ulang material yang sudah ada (tanpa alokasi mesh baru).
 */
export function applyPlayerCharacterStyle(
  hero,
  characterId = 'ranger',
  colorOptions = null,
  equipmentVisuals = null
) {
  if (!hero) return;
  const charData = CHARACTERS[characterId] || CHARACTERS.ranger;
  const basePalette = colorOptions
    ? resolveCoopColorOptions(colorOptions)
    : hero.coopPalette || COOP_COLOR_PRESETS.player1;
  const eq = equipmentVisuals || hero.equipmentVisuals || null;
  if (equipmentVisuals) {
    hero.equipmentVisuals = equipmentVisuals;
  }

  // Salin palet tanpa memutasi preset global; aksen equipment menyatu harmonis dengan warna hero
  const palette = {
    ...basePalette,
    primaryColor: eq?.accentColor ?? basePalette.primaryColor,
    secondaryColor: eq?.accentEmissive ?? basePalette.secondaryColor,
    crystalColor: eq?.crystalColor ?? basePalette.crystalColor,
    crystalEmissive: eq?.crystalEmissive ?? basePalette.crystalEmissive,
    visorColor: eq?.visorColor ?? basePalette.visorColor,
    visorEmissive: eq?.visorEmissive ?? basePalette.visorEmissive,
    lightColor: eq?.crystalEmissive ?? basePalette.lightColor,
  };
  hero.coopPalette = palette;

  const tunicColor = palette.tintTunic
    ? _scratchColorA.setHex(charData.tunicColor).lerp(_scratchColorB.setHex(palette.secondaryColor), 0.42).getHex()
    : charData.tunicColor;
  hero.clothMat.color.setHex(tunicColor);

  // Jubah menyatu harmonis: campur warna khas karakter dengan trim mantel aktif (tidak merusak tema Aquos/hero lain)
  const blendedCapeHex =
    eq?.cloakColor !== undefined
      ? _scratchColorA.setHex(charData.capeColor).lerp(_scratchColorB.setHex(eq.cloakColor), 0.42).getHex()
      : charData.capeColor;
  hero.scarfMat.color.setHex(blendedCapeHex);
  hero.hatMat.color.setHex(charData.hatColor);

  if (hero.coopAccentMat) {
    hero.coopAccentMat.color.setHex(palette.primaryColor);
    hero.coopAccentMat.emissive.setHex(palette.secondaryColor);
  }
  if (hero.visorMat) {
    hero.visorMat.color.setHex(palette.visorColor);
    hero.visorMat.emissive.setHex(palette.visorEmissive);
  }
  if (hero.packCrystalMat) {
    hero.packCrystalMat.color.setHex(palette.crystalColor);
    hero.packCrystalMat.emissive.setHex(palette.crystalEmissive);
  }
  if (hero.packLampMat) {
    hero.packLampMat.color.setHex(palette.visorColor);
    hero.packLampMat.emissive.setHex(palette.crystalEmissive);
  }
  if (hero.packHaloMat) {
    hero.packHaloMat.color.setHex(palette.crystalEmissive);
  }
  if (hero.shieldDomeMaterial) {
    hero.shieldDomeMaterial.color.setHex(palette.primaryColor);
  }

  // Pertahankan warna dasar tiap senjata, lalu beri tint aksen halus dari Sigil Senjata aktif
  if (hero.weaponGlowMats) {
    const keys = ['sword', 'hammer', 'staff', 'bow', 'trident'];
    for (let i = 0; i < keys.length; i++) {
      const wk = keys[i];
      const mat = hero.weaponGlowMats[wk];
      const base = _WEAPON_BASE_COLORS[wk];
      if (!mat || !base) continue;
      if (eq?.weaponGlow !== undefined && eq?.weaponEmissive !== undefined) {
        mat.color.setHex(base.color).lerp(_scratchColorA.setHex(eq.weaponGlow), 0.28);
        mat.emissive.setHex(base.emissive).lerp(_scratchColorA.setHex(eq.weaponEmissive), 0.34);
      } else {
        mat.color.setHex(base.color);
        mat.emissive.setHex(base.emissive);
      }
    }
  }

  // Aktifkan TEPAT SATU varian 3D per slot equipment (anti-tumpuk, tanpa alokasi mesh baru)
  const activeWeaponVar = eq?.weaponVariant || 'blade_sigil';
  const activeCloakVar = eq?.cloakVariant || 'wanderer_clasp';
  const activeArtifactVar = eq?.artifactVariant || 'amber_prism';
  if (hero.weaponAugmentVariants) {
    for (const k in hero.weaponAugmentVariants) {
      hero.weaponAugmentVariants[k].visible = k === activeWeaponVar;
    }
  }
  if (hero.weaponAugmentMat) {
    hero.weaponAugmentMat.color.setHex(eq?.weaponGlow ?? 0x38bdf8);
    hero.weaponAugmentMat.emissive.setHex(eq?.weaponEmissive ?? 0x0ea5e9);
  }
  if (hero.mantleVariants) {
    for (const k in hero.mantleVariants) {
      hero.mantleVariants[k].visible = k === activeCloakVar;
    }
  }
  if (hero.mantleTrimMat) {
    hero.mantleTrimMat.color.setHex(eq?.accentColor ?? palette.primaryColor);
    hero.mantleTrimMat.emissive.setHex(eq?.accentEmissive ?? palette.secondaryColor);
  }
  if (hero.artifactVariants) {
    for (const k in hero.artifactVariants) {
      hero.artifactVariants[k].visible = k === activeArtifactVar;
    }
  }
  if (hero.artifactSocketMat) {
    hero.artifactSocketMat.color.setHex(eq?.crystalColor ?? palette.crystalColor);
    hero.artifactSocketMat.emissive.setHex(eq?.crystalEmissive ?? palette.crystalEmissive);
  }

  hero.rangerHatGroup.visible = characterId === 'ranger';
  hero.paladinHelmGroup.visible = characterId === 'paladin';
  hero.mageHatGroup.visible = characterId === 'mage';
  hero.dragonHelmGroup.visible = characterId === 'dragon_tamer';
  if (hero.bulwarkHelmGroup) hero.bulwarkHelmGroup.visible = characterId === 'bulwark';
  if (hero.acrobatHeadGroup) hero.acrobatHeadGroup.visible = characterId === 'acrobat';
  const isAquosChar = characterId === 'aquos';
  if (hero.aquosCrownGroup) hero.aquosCrownGroup.visible = isAquosChar;
  if (hero.aquosLeftFin) hero.aquosLeftFin.visible = isAquosChar;
  if (hero.aquosRightFin) hero.aquosRightFin.visible = isAquosChar;
  if (hero.aquosTailGroup) hero.aquosTailGroup.visible = isAquosChar;
  hero.pulseMaterial.color.set(charData.accentHex);

  // Terapkan proporsi fisik & siluet khas tiap karakter (termasuk soket equipment agar nol clipping)
  const prof = CHARACTER_BODY_PROFILES[characterId] || CHARACTER_BODY_PROFILES.ranger;
  hero.bodyProfile = prof;
  if (hero.bodyGroup) {
    hero.bodyGroup.scale.set(1, prof.rootScaleY, 1);
  }
  if (hero.torsoMesh) {
    hero.torsoMesh.scale.set(prof.torsoScale[0], prof.torsoScale[1], prof.torsoScale[2]);
  }
  if (hero.chestVest) {
    hero.chestVest.scale.set(prof.vestScale[0], prof.vestScale[1], prof.vestScale[2]);
    hero.chestVest.position.z = 0.17 * prof.torsoScale[2];
  }
  if (hero.chestBadge) {
    hero.chestBadge.position.z = 0.255 * prof.torsoScale[2];
  }
  if (hero.collarMesh) {
    hero.collarMesh.scale.set(prof.torsoScale[0], prof.torsoScale[2], 1);
  }
  if (hero.beltMesh) {
    hero.beltMesh.scale.set(prof.torsoScale[0], 1, prof.torsoScale[2]);
  }
  if (hero.buckleMesh) {
    hero.buckleMesh.position.z = 0.255 * prof.torsoScale[2];
  }
  if (hero.leftPouch) hero.leftPouch.position.x = -0.26 * prof.torsoScale[0];
  if (hero.rightPouch) hero.rightPouch.position.x = 0.26 * prof.torsoScale[0];
  if (hero.leftPauldron) {
    hero.leftPauldron.position.x = -prof.shoulderX;
    hero.leftPauldron.scale.setScalar(prof.pauldronScale);
  }
  if (hero.rightPauldron) {
    hero.rightPauldron.position.x = prof.shoulderX;
    hero.rightPauldron.scale.setScalar(prof.pauldronScale);
  }
  if (hero.leftArmPivot) {
    hero.leftArmPivot.position.x = -prof.armOffsetX;
    hero.leftArmPivot.scale.set(prof.armScale[0], prof.armScale[1], prof.armScale[2]);
  }
  if (hero.rightArmPivot) {
    hero.rightArmPivot.position.x = prof.armOffsetX;
    hero.rightArmPivot.scale.set(prof.armScale[0], prof.armScale[1], prof.armScale[2]);
  }
  if (hero.leftLegPivot) {
    hero.leftLegPivot.position.x = -prof.legOffsetX;
    hero.leftLegPivot.scale.set(prof.legScale[0], prof.legScale[1], prof.legScale[2]);
  }
  if (hero.rightLegPivot) {
    hero.rightLegPivot.position.x = prof.legOffsetX;
    hero.rightLegPivot.scale.set(prof.legScale[0], prof.legScale[1], prof.legScale[2]);
  }
  if (hero.headGroup) {
    hero.headGroup.position.y = prof.headY;
    hero.headGroup.scale.setScalar(prof.headScale);
  }

  // Kalibrasi Mantel Socket sesuai lebar bahu & kedalaman dada tiap karakter
  if (hero.mantleSocket) {
    hero.mantleSocket.position.set(0, 1.24, 0);
    hero.mantleSocket.scale.set(
      Math.max(0.78, Math.min(1.24, prof.torsoScale[0])),
      1,
      Math.max(0.82, Math.min(1.18, prof.torsoScale[2]))
    );
  }

  // Kalibrasi ruang punggung: khusus Aquos (Pangeran Duyung) tas dirampingkan & dinaikkan agar nol clipping dengan ekor duyung!
  if (hero.capeMesh) {
    if (isAquosChar) {
      hero.capeMesh.scale.set(prof.capeScale[0] * 0.86, 0.56, 1);
      hero.capeMesh.position.set(0, 1.26, -0.155 * prof.torsoScale[2]);
    } else {
      hero.capeMesh.scale.set(prof.capeScale[0], prof.capeScale[1], prof.capeScale[2]);
      hero.capeMesh.position.set(0, 1.25, -0.17 * prof.torsoScale[2]);
    }
  }
  if (hero.backpackPivot) {
    if (isAquosChar) {
      hero._packRestY = 1.07;
      hero.backpackPivot.position.set(0, 1.07, -0.225 * prof.torsoScale[2]);
      hero.backpackPivot.scale.set(0.76, 0.78, 0.72);
      if (hero.bedrollMesh) hero.bedrollMesh.visible = false;
    } else {
      hero._packRestY = 0.99;
      hero.backpackPivot.position.set(0, 0.99, -0.28 * prof.torsoScale[2]);
      const packWidth = Math.max(0.84, Math.min(1.18, prof.torsoScale[0]));
      hero.backpackPivot.scale.set(packWidth, 1, 1);
      if (hero.bedrollMesh) hero.bedrollMesh.visible = true;
    }
  }

  // Pastikan posisi Sigil Senjata sesuai senjata yang sedang terlihat
  if (hero.weaponMeshes) {
    let visWeapon = 'sword';
    for (const wk in hero.weaponMeshes) {
      if (hero.weaponMeshes[wk]?.visible) {
        visWeapon = wk;
        break;
      }
    }
    syncWeaponAugmentPlacement(hero, visWeapon);
  }

  const isMage = characterId === 'mage';
  const isAquos = characterId === 'aquos';
  hero.lanternCoreMat.color.setHex(isMage && !eq ? 0xfda4af : isAquos && !eq ? 0xa5f3fc : palette.crystalColor);
  hero.lanternCoreMat.emissive.setHex(isMage && !eq ? 0xe11d48 : isAquos && !eq ? 0x06b6d4 : palette.crystalEmissive);
  hero.lanternLight.color.setHex(isMage && !eq ? 0xe11d48 : isAquos && !eq ? 0x22d3ee : palette.lightColor);
}

/**
 * Animasi prosedural halus berbasis delta time (dt) untuk karakter Penjelajah:
 *  - Idle: gerakan naik-turun ringan pada badan, kepala, dan tas punggung
 *  - Walk: ayunan tangan & kaki berlawanan disertai tekukan lutut & pantulan tas
 *  - Jump: posisi kaki menekuk/terangkat ringan responsif terhadap kecepatan vertikal
 *  - Mendukung juga mode terbang (Naga / Sayap Lyra) & status downed untuk Co-op
 * Mengembalikan `{ stepTriggered }` agar pemanggil dapat memutar efek suara langkah kaki.
 */
export function animatePlayerCharacter(hero, state, dt) {
  if (!hero) return { stepTriggered: false };
  const anim = hero.animState || (hero.animState = {
    walkPhase: 0,
    idlePhase: 0,
    crystalPhase: 0,
    stepSign: 1,
  });

  const safeDt = Math.min(Math.max(dt || 0, 0), 0.1);
  const speed = state.speed || 0;
  const grounded = state.grounded !== false;
  const velY = state.velY || 0;
  const isDragonFlight = Boolean(state.isDragonFlight);
  const isTornadoFlight = Boolean(state.isTornadoFlight);
  const isAttacking = Boolean(state.isAttacking);
  const isCasting = Boolean(state.isCasting);
  const downed = Boolean(state.downed);
  const activeWeapon = state.activeWeapon || 'sword';
  const elapsed = state.elapsed ?? anim.idlePhase;

  anim.idlePhase += safeDt;
  anim.crystalPhase += safeDt;

  // Status kesiapan skill: kristal punggung meredup saat cooldown & menyala terang saat siap
  const skillCooldownRatio = THREE.MathUtils.clamp(state.skillCooldownRatio || 0, 0, 1);
  const skillReady =
    state.skillReady !== undefined ? Boolean(state.skillReady) : skillCooldownRatio <= 0.02;
  const chargeProgress = skillReady ? 1 : 1 - skillCooldownRatio;
  const palette = hero.coopPalette || COOP_COLOR_PRESETS.player1;

  if (hero.packCrystalMesh) {
    const spinRate = skillReady ? (speed > 0.4 ? 2.8 : 1.45) : 0.35 + chargeProgress * 0.45;
    hero.packCrystalMesh.rotation.y += safeDt * spinRate;
    hero.packCrystalMesh.rotation.x = Math.sin(anim.crystalPhase * 1.8) * (skillReady ? 0.16 : 0.05);
    const targetScale = skillReady ? 1.08 + Math.sin(anim.crystalPhase * 4.4) * 0.08 : 0.82 + chargeProgress * 0.14;
    const curScale = THREE.MathUtils.damp(hero.packCrystalMesh.scale.x / 0.92, targetScale, 10, safeDt);
    hero.packCrystalMesh.scale.set(0.92 * curScale, 1.28 * curScale, 0.92 * curScale);
  }
  if (hero.packBeaconRing) {
    hero.packBeaconRing.rotation.z -= safeDt * (skillReady ? 1.45 : 0.28);
  }
  if (hero.artifactSocket) {
    hero.artifactSocket.rotation.z += safeDt * (skillReady ? 1.15 : 0.32);
  }
  if (hero.weaponAugmentVariants?.astral_ring?.visible) {
    hero.weaponAugmentVariants.astral_ring.rotation.z += safeDt * 1.9;
  }
  if (hero.packCrystalMat) {
    _crystalReadyColor.setHex(palette.crystalColor);
    _crystalReadyEmissive.setHex(palette.crystalEmissive);
    const colorMix = skillReady ? 1 : 0.18 + chargeProgress * 0.38;
    hero.packCrystalMat.color.copy(_crystalDimColor).lerp(_crystalReadyColor, colorMix);
    hero.packCrystalMat.emissive.copy(_crystalDimEmissive).lerp(_crystalReadyEmissive, colorMix);
    const targetIntensity = skillReady
      ? 1.75 + Math.sin(anim.crystalPhase * 4.2) * 0.4
      : 0.12 + chargeProgress * 0.22;
    hero.packCrystalMat.emissiveIntensity = THREE.MathUtils.damp(
      hero.packCrystalMat.emissiveIntensity,
      targetIntensity,
      9,
      safeDt
    );
  }
  if (hero.packHaloMesh && hero.packHaloMat) {
    hero.packHaloMesh.rotation.z += safeDt * (skillReady ? 1.6 : 0.3);
    const targetHaloOp = skillReady ? 0.52 + Math.sin(anim.crystalPhase * 4.2) * 0.18 : 0;
    hero.packHaloMat.opacity = THREE.MathUtils.damp(hero.packHaloMat.opacity, targetHaloOp, 10, safeDt);
    hero.packHaloMesh.visible = hero.packHaloMat.opacity > 0.02;
    const haloScale = skillReady ? 1.0 + Math.sin(anim.crystalPhase * 4.2) * 0.12 : 0.72;
    hero.packHaloMesh.scale.setScalar(haloScale);
  }
  if (hero.packLampMat) {
    const lampTarget = skillReady ? 1.35 + Math.sin(anim.crystalPhase * 5.2) * 0.35 : 0.18 + chargeProgress * 0.25;
    hero.packLampMat.emissiveIntensity = THREE.MathUtils.damp(
      hero.packLampMat.emissiveIntensity,
      lampTarget,
      10,
      safeDt
    );
  }
  if (hero.visorMat) {
    hero.visorMat.emissiveIntensity = 1.38 + Math.sin(anim.crystalPhase * 3.1) * 0.2;
  }

  // Bayangan kontak tetap menapak tanah & mengecil halus saat karakter melompat/terbang
  if (hero.contactShadowMesh) {
    const groundOffset = Math.max(0, state.groundOffset || 0);
    hero.contactShadowMesh.position.y = 0.025 - groundOffset;
    const heightFactor = THREE.MathUtils.clamp(1 - groundOffset * 0.14, 0.45, 1.0);
    const shadowScale = grounded ? 1.0 : isDragonFlight || isTornadoFlight ? 0.55 : heightFactor;
    hero.contactShadowMesh.scale.x = THREE.MathUtils.damp(
      hero.contactShadowMesh.scale.x,
      shadowScale,
      12,
      safeDt
    );
    hero.contactShadowMesh.scale.y = hero.contactShadowMesh.scale.x;
    if (hero.contactShadowMesh.material) {
      hero.contactShadowMesh.material.opacity = grounded ? 0.36 : 0.36 * heightFactor;
    }
  }

  // Animasi mengalir halus pada ekor & sirip duyung Aquos (ringan, tanpa alokasi baru)
  if (hero.aquosTailGroup && hero.aquosTailGroup.visible) {
    const swimSpeed = downed ? 1.2 : speed > 0.35 ? 6.8 : 2.6;
    const swimAmp = downed ? 0.04 : speed > 0.35 ? 0.24 : 0.11;
    const waveA = Math.sin(anim.idlePhase * swimSpeed);
    const waveB = Math.sin(anim.idlePhase * swimSpeed - 0.85);
    hero.aquosTailGroup.rotation.y = THREE.MathUtils.damp(
      hero.aquosTailGroup.rotation.y,
      waveA * swimAmp,
      10,
      safeDt
    );
    hero.aquosTailGroup.rotation.x = THREE.MathUtils.damp(
      hero.aquosTailGroup.rotation.x,
      (speed > 0.35 ? 0.18 : 0.04) + (grounded ? 0 : 0.22),
      9,
      safeDt
    );
    if (hero.aquosTailMidPivot) {
      hero.aquosTailMidPivot.rotation.y = THREE.MathUtils.damp(
        hero.aquosTailMidPivot.rotation.y,
        waveB * (swimAmp * 1.45),
        10,
        safeDt
      );
    }
  }

  let stepTriggered = false;

  // 1) Status Downed (Co-op)
  if (downed) {
    hero.bodyGroup.position.y = THREE.MathUtils.damp(hero.bodyGroup.position.y, -0.32, 10, safeDt);
    hero.bodyGroup.rotation.z = THREE.MathUtils.damp(hero.bodyGroup.rotation.z, 0.55, 10, safeDt);
    hero.leftLegPivot.rotation.x = THREE.MathUtils.damp(hero.leftLegPivot.rotation.x, -0.35, 8, safeDt);
    hero.rightLegPivot.rotation.x = THREE.MathUtils.damp(hero.rightLegPivot.rotation.x, 0.25, 8, safeDt);
    if (hero.leftKneePivot) hero.leftKneePivot.rotation.x = THREE.MathUtils.damp(hero.leftKneePivot.rotation.x, 0.5, 8, safeDt);
    if (hero.rightKneePivot) hero.rightKneePivot.rotation.x = THREE.MathUtils.damp(hero.rightKneePivot.rotation.x, 0.4, 8, safeDt);
    return { stepTriggered: false };
  }

  hero.bodyGroup.rotation.z = THREE.MathUtils.damp(hero.bodyGroup.rotation.z, 0, 12, safeDt);

  // 2) Pose Menunggang Naga Api
  if (isDragonFlight) {
    hero.leftLegPivot.rotation.x = THREE.MathUtils.damp(hero.leftLegPivot.rotation.x, -0.68, 12, safeDt);
    hero.rightLegPivot.rotation.x = THREE.MathUtils.damp(hero.rightLegPivot.rotation.x, -0.68, 12, safeDt);
    hero.leftLegPivot.rotation.z = THREE.MathUtils.damp(hero.leftLegPivot.rotation.z, 0.28, 12, safeDt);
    hero.rightLegPivot.rotation.z = THREE.MathUtils.damp(hero.rightLegPivot.rotation.z, -0.28, 12, safeDt);
    if (hero.leftKneePivot) hero.leftKneePivot.rotation.x = THREE.MathUtils.damp(hero.leftKneePivot.rotation.x, 0.55, 12, safeDt);
    if (hero.rightKneePivot) hero.rightKneePivot.rotation.x = THREE.MathUtils.damp(hero.rightKneePivot.rotation.x, 0.55, 12, safeDt);
    if (!isAttacking && !isCasting) {
      hero.leftArmPivot.rotation.x = THREE.MathUtils.damp(hero.leftArmPivot.rotation.x, -0.58, 12, safeDt);
    }
    hero.capeMesh.rotation.x = 0.72 + Math.sin(elapsed * 9) * 0.12;
    hero.capeMesh.rotation.z = Math.sin(elapsed * 6.5) * 0.08;
    if (hero.capeTailPivot) {
      hero.capeTailPivot.rotation.x = 0.32 + Math.sin(elapsed * 9 - 0.8) * 0.16;
      hero.capeTailPivot.rotation.z = Math.sin(elapsed * 6.5 - 0.7) * 0.12;
    }
    const packRestY = hero._packRestY ?? 0.99;
    hero.bodyGroup.position.y = THREE.MathUtils.damp(hero.bodyGroup.position.y, 0.22, 12, safeDt);
    if (hero.backpackPivot) {
      hero.backpackPivot.position.y = THREE.MathUtils.damp(hero.backpackPivot.position.y, packRestY, 10, safeDt);
      hero.backpackPivot.rotation.x = THREE.MathUtils.damp(hero.backpackPivot.rotation.x, 0.1, 10, safeDt);
    }
    return { stepTriggered: false };
  }

  hero.leftLegPivot.rotation.z = THREE.MathUtils.damp(hero.leftLegPivot.rotation.z, 0, 12, safeDt);
  hero.rightLegPivot.rotation.z = THREE.MathUtils.damp(hero.rightLegPivot.rotation.z, 0, 12, safeDt);

  // 3) Pose Terbang Sayap Penyihir (Ulti Lyra)
  if (isTornadoFlight) {
    const flap = Math.sin(elapsed * 11.5) * 0.44;
    if (hero.witchLeftWingPivot) {
      hero.witchLeftWingPivot.rotation.y = flap;
      hero.witchLeftWingPivot.rotation.z = flap * 0.32;
    }
    if (hero.witchRightWingPivot) {
      hero.witchRightWingPivot.rotation.y = -flap;
      hero.witchRightWingPivot.rotation.z = -flap * 0.32;
    }
    hero.leftLegPivot.rotation.x = -0.3 + Math.sin(elapsed * 4) * 0.08;
    hero.rightLegPivot.rotation.x = -0.18 - Math.sin(elapsed * 4) * 0.08;
    if (hero.leftKneePivot) hero.leftKneePivot.rotation.x = THREE.MathUtils.damp(hero.leftKneePivot.rotation.x, 0.38, 10, safeDt);
    if (hero.rightKneePivot) hero.rightKneePivot.rotation.x = THREE.MathUtils.damp(hero.rightKneePivot.rotation.x, 0.32, 10, safeDt);
    if (!isAttacking && !isCasting) {
      hero.leftArmPivot.rotation.x = THREE.MathUtils.damp(hero.leftArmPivot.rotation.x, -0.45, 10, safeDt);
    }
    hero.capeMesh.rotation.x = 0.72 + Math.sin(elapsed * 8) * 0.14;
    hero.capeMesh.rotation.z = Math.sin(elapsed * 5.8) * 0.09;
    if (hero.capeTailPivot) {
      hero.capeTailPivot.rotation.x = 0.28 + Math.sin(elapsed * 8 - 0.75) * 0.16;
      hero.capeTailPivot.rotation.z = Math.sin(elapsed * 5.8 - 0.6) * 0.13;
    }
    hero.bodyGroup.position.y = Math.sin(elapsed * 4.5) * 0.08;
    if (hero.backpackPivot) {
      hero.backpackPivot.position.y = 0.99 + Math.sin(elapsed * 4.5 - 0.5) * 0.025;
      hero.backpackPivot.rotation.x = 0.14;
    }
    return { stepTriggered: false };
  }

  // 4) Walk / Run (di tanah & bergerak — ritme & condong tubuh sesuai postur karakter)
  const prof = hero.bodyProfile || CHARACTER_BODY_PROFILES.ranger;
  if (speed > 0.35 && grounded) {
    const strideRate = Math.min(19, Math.max(5.2, speed * 1.38 * (prof.strideFreq || 1)));
    anim.walkPhase += strideRate * safeDt;
    const sinP = Math.sin(anim.walkPhase);
    const cosP = Math.cos(anim.walkPhase);
    const speedFactor = THREE.MathUtils.clamp(speed / 7.5, 0.45, 1.25);
    const legSwing = sinP * 0.68 * (prof.strideAmp || 1) * Math.min(1.08, speedFactor);

    hero.leftLegPivot.rotation.x = THREE.MathUtils.damp(hero.leftLegPivot.rotation.x, legSwing, 18, safeDt);
    hero.rightLegPivot.rotation.x = THREE.MathUtils.damp(hero.rightLegPivot.rotation.x, -legSwing, 18, safeDt);

    // Tekukan lutut natural saat kaki terangkat ke belakang/depan
    if (hero.leftKneePivot) {
      const targetKneeL = Math.max(0, -cosP) * 0.52 * Math.min(1.1, speedFactor);
      hero.leftKneePivot.rotation.x = THREE.MathUtils.damp(hero.leftKneePivot.rotation.x, targetKneeL, 16, safeDt);
    }
    if (hero.rightKneePivot) {
      const targetKneeR = Math.max(0, cosP) * 0.52 * Math.min(1.1, speedFactor);
      hero.rightKneePivot.rotation.x = THREE.MathUtils.damp(hero.rightKneePivot.rotation.x, targetKneeR, 16, safeDt);
    }

    // Ayunan tangan berlawanan dengan kaki saat tidak menyerang/skill
    if (!isAttacking && !isCasting) {
      const leftArmTarget = -legSwing * 0.78 - 0.22;
      hero.leftArmPivot.rotation.x = THREE.MathUtils.damp(hero.leftArmPivot.rotation.x, leftArmTarget, 16, safeDt);
      const isBow = activeWeapon === 'bow';
      const rightArmTarget = isBow ? -0.78 + legSwing * 0.18 : legSwing * 0.68 - 0.34;
      hero.rightArmPivot.rotation.x = THREE.MathUtils.damp(hero.rightArmPivot.rotation.x, rightArmTarget, 16, safeDt);
    }

    // Pantulan badan & tas punggung sinkron dengan langkah & postur karakter
    const strideBob = (prof.idleHover || 0) + Math.abs(sinP) * (prof.bobAmp || 0.075) * Math.min(1.1, speedFactor);
    hero.bodyGroup.position.y = THREE.MathUtils.damp(hero.bodyGroup.position.y, strideBob, 16, safeDt);
    if (!isAttacking && !isCasting) {
      hero.bodyGroup.rotation.x = THREE.MathUtils.damp(hero.bodyGroup.rotation.x, (prof.walkLean ?? 0.065) * Math.min(1.15, speedFactor), 12, safeDt);
      hero.bodyGroup.rotation.y = THREE.MathUtils.damp(hero.bodyGroup.rotation.y, -sinP * 0.06, 14, safeDt);
    }
    if (hero.backpackPivot) {
      const packRestY = hero._packRestY ?? 0.99;
      const packBob = packRestY + Math.abs(Math.sin(anim.walkPhase - 0.45)) * 0.032;
      hero.backpackPivot.position.y = THREE.MathUtils.damp(hero.backpackPivot.position.y, packBob, 14, safeDt);
      hero.backpackPivot.rotation.x = THREE.MathUtils.damp(hero.backpackPivot.rotation.x, 0.07 + Math.abs(sinP) * 0.06, 14, safeDt);
      hero.backpackPivot.rotation.z = THREE.MathUtils.damp(hero.backpackPivot.rotation.z, sinP * 0.055, 14, safeDt);
    }
    if (hero.headGroup) {
      hero.headGroup.rotation.x = THREE.MathUtils.damp(hero.headGroup.rotation.x, -0.04, 12, safeDt);
      hero.headGroup.rotation.y = THREE.MathUtils.damp(hero.headGroup.rotation.y, sinP * 0.05, 12, safeDt);
    }
    const capeLift = 0.36 + Math.min(0.52, speed * 0.042) + Math.abs(sinP) * 0.1;
    anim.capeMomentum = THREE.MathUtils.damp(anim.capeMomentum || 0, Math.min(1.25, speed / 9), 5.5, safeDt);
    hero.capeMesh.rotation.x = THREE.MathUtils.damp(hero.capeMesh.rotation.x, capeLift, 11, safeDt);
    hero.capeMesh.rotation.z = THREE.MathUtils.damp(hero.capeMesh.rotation.z, -sinP * 0.13 * Math.min(1.15, speedFactor), 11, safeDt);
    if (hero.capeTailPivot) {
      const tailLag = Math.sin(anim.walkPhase - 0.95);
      hero.capeTailPivot.rotation.x = THREE.MathUtils.damp(
        hero.capeTailPivot.rotation.x,
        0.18 + anim.capeMomentum * 0.34 + Math.abs(tailLag) * 0.16,
        8.5,
        safeDt
      );
      hero.capeTailPivot.rotation.z = THREE.MathUtils.damp(
        hero.capeTailPivot.rotation.z,
        -tailLag * 0.2 * Math.min(1.15, speedFactor),
        8.5,
        safeDt
      );
    }

    const sign = sinP >= 0 ? 1 : -1;
    if (sign !== anim.stepSign) {
      anim.stepSign = sign;
      stepTriggered = true;
    }
    return { stepTriggered };
  }

  // 5) Idle (berdiri diam di tanah — pernapasan lembut + postur unik tiap karakter)
  if (grounded) {
    const breath = Math.sin(anim.idlePhase * 2.5);
    const packBreath = Math.sin(anim.idlePhase * 2.5 - 0.6);
    anim.capeMomentum = THREE.MathUtils.damp(anim.capeMomentum || 0, 0, 3.6, safeDt);

    hero.leftLegPivot.rotation.x = THREE.MathUtils.damp(hero.leftLegPivot.rotation.x, 0, 11, safeDt);
    hero.rightLegPivot.rotation.x = THREE.MathUtils.damp(hero.rightLegPivot.rotation.x, 0, 11, safeDt);
    if (hero.leftKneePivot) hero.leftKneePivot.rotation.x = THREE.MathUtils.damp(hero.leftKneePivot.rotation.x, 0, 12, safeDt);
    if (hero.rightKneePivot) hero.rightKneePivot.rotation.x = THREE.MathUtils.damp(hero.rightKneePivot.rotation.x, 0, 12, safeDt);

    if (!isAttacking && !isCasting) {
      hero.bodyGroup.rotation.x = THREE.MathUtils.damp(hero.bodyGroup.rotation.x, prof.idleLean || 0, 10, safeDt);
      hero.bodyGroup.rotation.y = THREE.MathUtils.damp(hero.bodyGroup.rotation.y, 0, 12, safeDt);
      hero.leftArmPivot.rotation.x = THREE.MathUtils.damp(hero.leftArmPivot.rotation.x, -0.22 + breath * 0.04, 10, safeDt);
      const isBow = activeWeapon === 'bow';
      const isTrident = activeWeapon === 'trident';
      hero.rightArmPivot.rotation.x = THREE.MathUtils.damp(
        hero.rightArmPivot.rotation.x,
        (isBow ? -0.66 : isTrident ? -0.44 : -0.3) - breath * 0.035,
        10,
        safeDt
      );
    }

    hero.bodyGroup.position.y = THREE.MathUtils.damp(
      hero.bodyGroup.position.y,
      (prof.idleHover || 0) + breath * 0.026,
      10,
      safeDt
    );
    if (hero.backpackPivot) {
      const packRestY = hero._packRestY ?? 0.99;
      hero.backpackPivot.position.y = THREE.MathUtils.damp(
        hero.backpackPivot.position.y,
        packRestY + packBreath * 0.022,
        10,
        safeDt
      );
      hero.backpackPivot.rotation.x = THREE.MathUtils.damp(hero.backpackPivot.rotation.x, packBreath * 0.035, 10, safeDt);
      hero.backpackPivot.rotation.z = THREE.MathUtils.damp(hero.backpackPivot.rotation.z, 0, 10, safeDt);
    }
    if (hero.headGroup) {
      hero.headGroup.rotation.x = THREE.MathUtils.damp(hero.headGroup.rotation.x, breath * 0.03, 8, safeDt);
      hero.headGroup.rotation.y = THREE.MathUtils.damp(
        hero.headGroup.rotation.y,
        Math.sin(anim.idlePhase * 0.85) * 0.055,
        6,
        safeDt
      );
    }
    const breeze = Math.sin(anim.idlePhase * 1.9);
    hero.capeMesh.rotation.x = THREE.MathUtils.damp(hero.capeMesh.rotation.x, 0.24 + breath * 0.035 + anim.capeMomentum * 0.32, 7.5, safeDt);
    hero.capeMesh.rotation.z = THREE.MathUtils.damp(hero.capeMesh.rotation.z, breeze * 0.045, 7, safeDt);
    if (hero.capeTailPivot) {
      hero.capeTailPivot.rotation.x = THREE.MathUtils.damp(
        hero.capeTailPivot.rotation.x,
        0.08 + anim.capeMomentum * 0.42 + Math.sin(anim.idlePhase * 2.5 - 0.7) * 0.055,
        6,
        safeDt
      );
      hero.capeTailPivot.rotation.z = THREE.MathUtils.damp(
        hero.capeTailPivot.rotation.z,
        Math.sin(anim.idlePhase * 1.9 - 0.6) * 0.07,
        6,
        safeDt
      );
    }
    return { stepTriggered: false };
  }

  // 6) Jump / Airborne (kaki menekuk & terangkat ringan mengikuti kecepatan vertikal)
  const rising = velY > 0.5;
  const targetHipL = rising ? -0.58 : -0.32;
  const targetHipR = rising ? 0.26 : 0.14;
  const targetKneeL = rising ? 0.88 : 0.56;
  const targetKneeR = rising ? 0.68 : 0.42;

  hero.leftLegPivot.rotation.x = THREE.MathUtils.damp(hero.leftLegPivot.rotation.x, targetHipL, 14, safeDt);
  hero.rightLegPivot.rotation.x = THREE.MathUtils.damp(hero.rightLegPivot.rotation.x, targetHipR, 14, safeDt);
  if (hero.leftKneePivot) hero.leftKneePivot.rotation.x = THREE.MathUtils.damp(hero.leftKneePivot.rotation.x, targetKneeL, 14, safeDt);
  if (hero.rightKneePivot) hero.rightKneePivot.rotation.x = THREE.MathUtils.damp(hero.rightKneePivot.rotation.x, targetKneeR, 14, safeDt);

  if (!isAttacking && !isCasting) {
    hero.leftArmPivot.rotation.x = THREE.MathUtils.damp(hero.leftArmPivot.rotation.x, rising ? -0.78 : -0.52, 12, safeDt);
    const isBow = activeWeapon === 'bow';
    hero.rightArmPivot.rotation.x = THREE.MathUtils.damp(
      hero.rightArmPivot.rotation.x,
      isBow ? -0.82 : rising ? -0.64 : -0.42,
      12,
      safeDt
    );
    hero.bodyGroup.rotation.x = THREE.MathUtils.damp(hero.bodyGroup.rotation.x, rising ? 0.1 : 0.04, 10, safeDt);
    hero.bodyGroup.rotation.y = THREE.MathUtils.damp(hero.bodyGroup.rotation.y, 0, 10, safeDt);
  }

  hero.bodyGroup.position.y = THREE.MathUtils.damp(hero.bodyGroup.position.y, rising ? 0.06 : 0.0, 12, safeDt);
  if (hero.backpackPivot) {
    hero.backpackPivot.position.y = THREE.MathUtils.damp(
      hero.backpackPivot.position.y,
      rising ? 1.03 : 0.96,
      10,
      safeDt
    );
    hero.backpackPivot.rotation.x = THREE.MathUtils.damp(hero.backpackPivot.rotation.x, rising ? 0.18 : 0.08, 10, safeDt);
    hero.backpackPivot.rotation.z = THREE.MathUtils.damp(hero.backpackPivot.rotation.z, 0, 10, safeDt);
  }
  if (hero.headGroup) {
    hero.headGroup.rotation.x = THREE.MathUtils.damp(hero.headGroup.rotation.x, rising ? -0.08 : 0.06, 10, safeDt);
  }
  hero.capeMesh.rotation.x = THREE.MathUtils.damp(hero.capeMesh.rotation.x, rising ? 0.68 : 0.92, 10, safeDt);
  hero.capeMesh.rotation.z = THREE.MathUtils.damp(hero.capeMesh.rotation.z, Math.sin(anim.idlePhase * 7.5) * 0.07, 10, safeDt);
  if (hero.capeTailPivot) {
    hero.capeTailPivot.rotation.x = THREE.MathUtils.damp(hero.capeTailPivot.rotation.x, rising ? 0.24 : 0.42, 9, safeDt);
    hero.capeTailPivot.rotation.z = THREE.MathUtils.damp(hero.capeTailPivot.rotation.z, Math.sin(anim.idlePhase * 7.5 - 0.6) * 0.11, 9, safeDt);
  }

  return { stepTriggered: false };
}

/**
 * Selisih sudut terpendek dalam radian [-PI, PI].
 */
export function angleDelta(fromAngle, toAngle) {
  let diff = ((toAngle - fromAngle + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

/**
 * Getaran haptik opsional pada perangkat mobile.
 */
export function vibrateDevice(pattern) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Abaikan jika browser memblokir Vibration API
  }
}

/**
 * Mendaftarkan seluruh listener input pemain (keyboard, pointer orbit,
 * pinch/wheel zoom, resize viewport, blur key reset, dan WebGL context events).
 */
export function createPlayerInputAndCamera({
  domElement,
  container,
  camera,
  renderer,
  getFovForAspect,
  getStatus,
  keys,
  cameraState,
  actions,
  getCameraSensitivity,
  onWebglStateChange,
}) {
  const activePointers = new Map();
  let pinchDistance = null;
  let lastManualOrbitTime = 0;

  const clearAllKeys = () => {
    for (const code of Object.keys(keys)) {
      keys[code] = false;
    }
  };

  const getPinchDistance = () => {
    if (activePointers.size < 2) return null;
    const pts = Array.from(activePointers.values());
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  };

  const onPointerDown = (ev) => {
    if (getStatus() !== 'playing') return;
    if (ev.button === 2) {
      ev.preventDefault();
      actions.onAttack();
      return;
    }
    activePointers.set(ev.pointerId, {
      x: ev.clientX,
      y: ev.clientY,
      downTime: performance.now(),
      downX: ev.clientX,
      downY: ev.clientY,
      pointerType: ev.pointerType,
    });
    if (activePointers.size === 2) {
      pinchDistance = getPinchDistance();
    }
    try {
      domElement.setPointerCapture(ev.pointerId);
    } catch {
      // Abaikan jika pointer capture tidak tersedia
    }
  };

  const onPointerMove = (ev) => {
    const tracked = activePointers.get(ev.pointerId);
    if (!tracked) return;
    const dx = ev.clientX - tracked.x;
    const dy = ev.clientY - tracked.y;
    tracked.x = ev.clientX;
    tracked.y = ev.clientY;
    lastManualOrbitTime = performance.now();

    if (activePointers.size >= 2) {
      const nextDist = getPinchDistance();
      if (nextDist !== null && pinchDistance !== null) {
        const delta = pinchDistance - nextDist;
        cameraState.setDistance(
          THREE.MathUtils.clamp(cameraState.getDistance() + delta * 0.032, 7.5, 20)
        );
      }
      pinchDistance = nextDist;
      return;
    }

    const sensScale = THREE.MathUtils.clamp(Number(getCameraSensitivity?.() ?? 1) || 1, 0.5, 1.8);
    const sensitivity = (tracked.pointerType === 'touch' ? 0.0092 : 0.0065) * sensScale;
    cameraState.setYaw(cameraState.getYaw() - dx * sensitivity);
    cameraState.setPitch(
      THREE.MathUtils.clamp(cameraState.getPitch() + dy * (sensitivity * 0.85), -1.12, 1.28)
    );
  };

  const finishPointer = (ev, allowTapAttack) => {
    const tracked = activePointers.get(ev.pointerId);
    if (!tracked) return;
    const wasSingle = activePointers.size === 1;
    activePointers.delete(ev.pointerId);
    if (activePointers.size < 2) {
      pinchDistance = null;
    }
    try {
      if (domElement.hasPointerCapture(ev.pointerId)) {
        domElement.releasePointerCapture(ev.pointerId);
      }
    } catch {
      // Abaikan jika release gagal
    }

    if (
      allowTapAttack &&
      wasSingle &&
      tracked.pointerType !== 'touch' &&
      Math.hypot(ev.clientX - tracked.downX, ev.clientY - tracked.downY) < 6 &&
      performance.now() - tracked.downTime < 220
    ) {
      actions.onAttack();
    }
  };

  const onPointerUp = (ev) => finishPointer(ev, true);
  const onPointerCancel = (ev) => finishPointer(ev, false);
  const onContextMenu = (ev) => ev.preventDefault();

  const onWheel = (ev) => {
    if (getStatus() === 'playing') {
      cameraState.setDistance(
        THREE.MathUtils.clamp(cameraState.getDistance() + ev.deltaY * 0.007, 7.5, 20)
      );
    }
  };

  const onKeyDown = (ev) => {
    if (getStatus() !== 'playing') return;
    keys[ev.code] = true;
    if (ev.code === 'Space') {
      ev.preventDefault();
      actions.onJump();
    } else if (ev.code === 'ShiftLeft' || ev.code === 'ShiftRight') {
      actions.onDash();
    } else if (ev.code === 'KeyQ') {
      actions.onWeaponSkill();
    } else if (ev.code === 'KeyE') {
      actions.onSkill();
    } else if (ev.code === 'KeyG') {
      actions.onShield();
    } else if (ev.code === 'KeyR') {
      actions.onUlti();
    } else if (ev.code === 'KeyX') {
      actions.onInteract?.();
    } else if (ev.code === 'KeyF' || ev.code === 'KeyJ') {
      actions.onAttack();
    }
  };

  const onKeyUp = (ev) => {
    keys[ev.code] = false;
  };

  const onWindowBlur = () => {
    clearAllKeys();
    activePointers.clear();
    pinchDistance = null;
  };

  const onVisibilityClear = () => {
    if (document.hidden) clearAllKeys();
  };

  const onWebglLost = (ev) => {
    ev.preventDefault();
    onWebglStateChange(true, false);
  };

  const onWebglRestored = () => {
    onWebglStateChange(false, false);
  };

  const resize = () => {
    if (!container) return;
    const width = container.clientWidth || window.innerWidth;
    const height = Math.max(1, container.clientHeight || window.innerHeight);
    const aspect = width / height;
    camera.fov = getFovForAspect(aspect);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  };

  const onOrientationOrFullscreen = () => {
    resize();
    window.setTimeout(resize, 120);
  };

  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null;

  resizeObserver?.observe(container);
  domElement.addEventListener('pointerdown', onPointerDown);
  domElement.addEventListener('pointermove', onPointerMove);
  domElement.addEventListener('pointerup', onPointerUp);
  domElement.addEventListener('pointercancel', onPointerCancel);
  domElement.addEventListener('contextmenu', onContextMenu);
  domElement.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);
  document.addEventListener('visibilitychange', onVisibilityClear);
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', onOrientationOrFullscreen);
  window.visualViewport?.addEventListener('resize', resize);
  document.addEventListener('fullscreenchange', onOrientationOrFullscreen);
  document.addEventListener('webkitfullscreenchange', onOrientationOrFullscreen);
  domElement.addEventListener('webglcontextlost', onWebglLost);
  domElement.addEventListener('webglcontextrestored', onWebglRestored);

  return {
    getActivePointerCount: () => activePointers.size,
    getLastManualOrbitTime: () => lastManualOrbitTime,
    resetCamera: (facingYaw) => {
      cameraState.setYaw(facingYaw + Math.PI);
      cameraState.setPitch(0.46);
      cameraState.setDistance(12.6);
    },
    resize,
    dispose: () => {
      resizeObserver?.disconnect();
      domElement.removeEventListener('pointerdown', onPointerDown);
      domElement.removeEventListener('pointermove', onPointerMove);
      domElement.removeEventListener('pointerup', onPointerUp);
      domElement.removeEventListener('pointercancel', onPointerCancel);
      domElement.removeEventListener('contextmenu', onContextMenu);
      domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('visibilitychange', onVisibilityClear);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', onOrientationOrFullscreen);
      window.visualViewport?.removeEventListener('resize', resize);
      document.removeEventListener('fullscreenchange', onOrientationOrFullscreen);
      document.removeEventListener('webkitfullscreenchange', onOrientationOrFullscreen);
      domElement.removeEventListener('webglcontextlost', onWebglLost);
      domElement.removeEventListener('webglcontextrestored', onWebglRestored);
    },
  };
}

/**
 * Menjalankan satu langkah simulasi pergerakan pemain (akselerasi halus,
 * kolisi dinding/pilar 2-pass, gravitasi/lompatan, terbang ulti, dan penyelamatan jurang).
 */
const _stepMoveOut = {
  inputMag: 0,
  appliedSpeed: 0,
  groundHeight: 0,
  isDragonFlight: false,
  isTornadoFlight: false,
  hitObstacle: false,
};

export function stepPlayerMovement(ctx, dt) {
  const { isMenuOrbit, canControl, elapsed, biomeId, keys } = ctx;

  // Orbit kamera di layar menu, atau rotasi kamera Z/C saat bermain
  if (isMenuOrbit) {
    ctx.x = 0;
    ctx.z = 5.5;
    ctx.y = getTerrainHeight(ctx.x, ctx.z);
    ctx.yaw = Math.sin(elapsed * 0.4) * 0.25;
    ctx.camYaw += dt * 0.22;
    ctx.camPitch = 0.28;
    ctx.camDist = 6.8;
    ctx.iceVelX = 0;
    ctx.iceVelZ = 0;
  } else if (canControl) {
    const camSens = THREE.MathUtils.clamp(Number(ctx.cameraSensitivity ?? 1) || 1, 0.5, 1.8);
    if (keys.KeyZ) ctx.camYaw += 1.9 * camSens * dt;
    if (keys.KeyC) ctx.camYaw -= 1.9 * camSens * dt;
  }

  let inputX = ctx.joyX;
  let inputZ = ctx.joyZ;
  if (canControl) {
    if (keys.KeyA || keys.ArrowLeft) inputX -= 1;
    if (keys.KeyD || keys.ArrowRight) inputX += 1;
    if (keys.KeyW || keys.ArrowUp) inputZ -= 1;
    if (keys.KeyS || keys.ArrowDown) inputZ += 1;
  }

  const inputMag = Math.hypot(inputX, inputZ);
  let appliedSpeed = 0;
  let hitObstacle = false;
  const prevX = ctx.x;
  const prevZ = ctx.z;

  const hasResidualVel = Math.hypot(ctx.iceVelX, ctx.iceVelZ) > 0.15;

  if (canControl && ctx.stunTimer <= 0 && (inputMag > 0.05 || ctx.dashTimer > 0 || hasResidualVel)) {
    let dirX = 0;
    let dirZ = 0;

    if (inputMag > 0.05) {
      const nx = inputX / inputMag;
      const nz = inputZ / inputMag;
      const cosYaw = Math.cos(ctx.camYaw);
      const sinYaw = Math.sin(ctx.camYaw);
      dirX = nx * cosYaw + nz * sinYaw;
      dirZ = -nx * sinYaw + nz * cosYaw;
      const targetYaw = Math.atan2(dirX, dirZ);
      ctx.yaw += angleDelta(ctx.yaw, targetYaw) * (1 - Math.exp(-15 * dt));
    } else {
      dirX = Math.sin(ctx.yaw);
      dirZ = Math.cos(ctx.yaw);
    }

    if (ctx.dashTimer > 0) {
      const prevDash = ctx.dashTimer;
      ctx.dashTimer = Math.max(0, ctx.dashTimer - dt);
      appliedSpeed = ctx.dragonFlightTimer > 0 || ctx.tornadoFlightTimer > 0 ? 30 : 28.5;
      if (Math.floor(prevDash * 18) !== Math.floor(ctx.dashTimer * 18)) {
        ctx.spawnSparks(ctx.x, ctx.y + 0.7, ctx.z, '#38bdf8');
      }
      ctx.x += dirX * appliedSpeed * dt;
      ctx.z += dirZ * appliedSpeed * dt;
      ctx.iceVelX = dirX * appliedSpeed * 0.45;
      ctx.iceVelZ = dirZ * appliedSpeed * 0.45;
    } else {
      const slowFactor =
        (ctx.slowTimer > 0 ? 0.62 : 1) *
        (ctx.chilledTimer > 0 ? 0.82 : 1) *
        (ctx.bogTimer > 0 ? 0.68 : 1);
      const speedMult =
        (ctx.sprintBoostTimer > 0 ? 1.32 : 1) *
        (ctx.dragonFlightTimer > 0 ? 1.28 : ctx.tornadoFlightTimer > 0 ? 1.22 : 1) *
        ctx.heroSpeedBonusMult *
        slowFactor;
      const desiredSpeed = ctx.baseMoveSpeed * speedMult * Math.min(1, inputMag);

      if (ctx.onIce) {
        const targetVx = inputMag > 0.05 ? dirX * desiredSpeed * 1.18 : 0;
        const targetVz = inputMag > 0.05 ? dirZ * desiredSpeed * 1.18 : 0;
        const blend = 1 - Math.exp(-(inputMag > 0.05 ? 4.2 : 1.45) * dt);
        ctx.iceVelX += (targetVx - ctx.iceVelX) * blend;
        ctx.iceVelZ += (targetVz - ctx.iceVelZ) * blend;
      } else {
        // Akselerasi & deselerasi responsif agar gerak WASD terasa halus namun tetap sigap
        const targetVx = inputMag > 0.05 ? dirX * desiredSpeed : 0;
        const targetVz = inputMag > 0.05 ? dirZ * desiredSpeed : 0;
        const rate = inputMag > 0.05 ? (ctx.grounded ? 24 : 16) : (ctx.grounded ? 20 : 8);
        const blend = 1 - Math.exp(-rate * dt);
        ctx.iceVelX += (targetVx - ctx.iceVelX) * blend;
        ctx.iceVelZ += (targetVz - ctx.iceVelZ) * blend;
        if (inputMag <= 0.05 && Math.hypot(ctx.iceVelX, ctx.iceVelZ) < 0.12) {
          ctx.iceVelX = 0;
          ctx.iceVelZ = 0;
        }
      }

      appliedSpeed = Math.hypot(ctx.iceVelX, ctx.iceVelZ);
      ctx.x += ctx.iceVelX * dt;
      ctx.z += ctx.iceVelZ * dt;
    }

    // Resolusi tabrakan rintangan & dinding 2-pass saat tidak terbang
    if (ctx.dragonFlightTimer <= 0 && ctx.tornadoFlightTimer <= 0) {
      const resolved = resolveCircleCollisions(
        ctx.x,
        ctx.z,
        0.55,
        ctx.colliders,
        ctx.destroyedObstacles
      );
      hitObstacle = resolved.collided;
      ctx.x = resolved.x;
      ctx.z = resolved.z;
    }

    // Batas radius dunia
    const distFromCenter = Math.hypot(ctx.x, ctx.z);
    if (distFromCenter > WORLD_RADIUS) {
      const scale = WORLD_RADIUS / distFromCenter;
      ctx.x *= scale;
      ctx.z *= scale;
      hitObstacle = true;
    }

    // Kamera otomatis mengikuti arah jalan pada joystick sentuh
    if (
      ctx.activePointers === 0 &&
      Math.abs(ctx.joyX) > 0.25 &&
      ctx.joyZ <= 0.25 &&
      performance.now() - ctx.lastManualOrbitTime > 1400
    ) {
      const behindYaw = ctx.yaw + Math.PI;
      ctx.camYaw += angleDelta(ctx.camYaw, behindYaw) * Math.min(1, 1.25 * dt);
    }
  } else if (!canControl || ctx.stunTimer > 0) {
    ctx.iceVelX = 0;
    ctx.iceVelZ = 0;
  }

  ctx.vx = dt > 1e-4 ? (ctx.x - prevX) / dt : 0;
  ctx.vz = dt > 1e-4 ? (ctx.z - prevZ) / dt : 0;

  const groundHeight = getTerrainHeight(ctx.x, ctx.z, biomeId);
  const isDragonFlight = canControl && ctx.dragonFlightTimer > 0;
  const isTornadoFlight = canControl && ctx.tornadoFlightTimer > 0;

  if (isDragonFlight || isTornadoFlight) {
    ctx.grounded = false;
    ctx.coyoteTimer = 0;
    const baseFloor = Math.max(0, groundHeight);
    const hoverHeight =
      baseFloor + (isDragonFlight ? 4.1 : 3.35) + Math.sin(elapsed * 2.8) * 0.22;
    if (ctx.velY > 0.4) {
      ctx.velY -= 16 * dt;
      ctx.y += ctx.velY * dt;
    } else {
      ctx.velY = 0;
      ctx.y = THREE.MathUtils.damp(
        ctx.y,
        Math.max(hoverHeight, baseFloor + (isDragonFlight ? 3.6 : 2.9)),
        5.5,
        dt
      );
    }
    if (ctx.y < baseFloor + 1.4) {
      ctx.y = THREE.MathUtils.damp(ctx.y, hoverHeight, 8, dt);
    }
  } else if (ctx.grounded) {
    ctx.coyoteTimer = 0.12;
    if (ctx.y > groundHeight + 0.08) {
      ctx.grounded = false;
    } else {
      ctx.y = groundHeight;
      ctx.velY = 0;
    }
  } else {
    ctx.coyoteTimer = Math.max(0, ctx.coyoteTimer - dt);
    ctx.velY -= 24 * dt;
    ctx.y += ctx.velY * dt;
    if (ctx.y <= groundHeight) {
      ctx.y = groundHeight;
      ctx.velY = 0;
      ctx.grounded = true;
    }
  }

  // Penyelamatan jatuh ke jurang di bioma Sky Throne
  if (
    canControl &&
    biomeId === 'sky_throne' &&
    !isDragonFlight &&
    !isTornadoFlight &&
    isOverSkyVoid(biomeId, ctx.x, ctx.z) &&
    ctx.y < -2.4
  ) {
    const island = getNearestSkyIsland(ctx.x, ctx.z);
    ctx.x = island.x;
    ctx.z = island.z;
    ctx.y = getTerrainHeight(ctx.x, ctx.z, biomeId) + 0.6;
    ctx.velY = 0;
    ctx.iceVelX = 0;
    ctx.iceVelZ = 0;
    ctx.grounded = true;
    ctx.spawnSparks(ctx.x, ctx.y + 0.8, ctx.z, '#a855f7');
    ctx.spawnFloatingText('JATUH KE JURANG!', ctx.x, ctx.y + 2.2, ctx.z, '#f43f5e', true);
    ctx.onEventMessage('Terjatuh ke jurang langit! Kembali ke pulau terdekat.');
    ctx.onVoidFallDamage();
  }

  _stepMoveOut.inputMag = inputMag;
  _stepMoveOut.appliedSpeed = appliedSpeed;
  _stepMoveOut.groundHeight = groundHeight;
  _stepMoveOut.isDragonFlight = isDragonFlight;
  _stepMoveOut.isTornadoFlight = isTornadoFlight;
  _stepMoveOut.hitObstacle = hitObstacle;
  return _stepMoveOut;
}

/**
 * Memperbarui posisi dan arah kamera third-person mengikuti pemain
 * dengan spring-arm anti-tembus dinding/pilar, clearance lantai/bukit, dan efek screen shake.
 */
export function updatePlayerCamera(
  camera,
  targetVec,
  desiredPosVec,
  tempVec,
  {
    x,
    y,
    z,
    biomeId,
    camYaw,
    camPitch,
    camDist,
    isDragonFlight,
    isTornadoFlight,
    shake,
    colliders,
    destroyedObstacles,
    springArmState,
  },
  dt
) {
  const targetLiftY = isDragonFlight ? 1.92 : isTornadoFlight ? 1.55 : 1.35;
  targetVec.lerp(tempVec.set(x, y + targetLiftY, z), 1 - Math.exp(-10 * dt));

  const targetDist = camDist + (isDragonFlight ? 2.95 : isTornadoFlight ? 1.25 : 0);
  // Kamera 360 derajat penuh: saat menatap ke atas (camPitch < 0), orbit diturunkan lembut
  // di atas tanah agar tidak menembus lantai, lalu arah pandang kamera mendongak mulus ke langit.
  // Saat Vael menunggang naga, jarak orbit & ketinggian target diperlebar agar sayap naga tidak menghalangi layar HP.
  const lookingUp = camPitch < 0;
  const upFrac = lookingUp ? THREE.MathUtils.clamp(-camPitch / 1.12, 0, 1) : 0;
  const orbitDist = lookingUp ? targetDist * (1 - upFrac * 0.36) : targetDist;
  const orbitPitch = lookingUp
    ? Math.max(-0.14, camPitch * 0.22)
    : isDragonFlight
      ? Math.max(0.24, camPitch)
      : camPitch;
  const horizRaw = Math.cos(orbitPitch) * orbitDist;
  const vertRaw = Math.sin(orbitPitch) * orbitDist;

  const rawX = targetVec.x + Math.sin(camYaw) * horizRaw;
  const rawZ = targetVec.z + Math.cos(camYaw) * horizRaw;
  const rawY = targetVec.y + vertRaw;

  // Cek tabrakan garis pandang kamera dengan pilar, dinding, batu, pohon, dan kontur bukit
  const occlusion = resolveCameraOcclusion(
    targetVec.x,
    targetVec.y,
    targetVec.z,
    rawX,
    rawY,
    rawZ,
    biomeId,
    colliders,
    destroyedObstacles,
    _camResolvedPos
  );

  // Spring-arm distance smoothing: cepat menarik masuk saat kena dinding, halus memanjang saat bebas
  const targetArmDist = orbitDist * occlusion.fraction;
  let activeDist = targetArmDist;
  if (springArmState) {
    if (springArmState.currentDist === undefined || springArmState.currentDist <= 0) {
      springArmState.currentDist = targetArmDist;
    }
    const lambda = targetArmDist < springArmState.currentDist ? 24 : 7;
    springArmState.currentDist = THREE.MathUtils.damp(
      springArmState.currentDist,
      targetArmDist,
      lambda,
      dt
    );
    activeDist = Math.min(springArmState.currentDist, targetArmDist + 0.15);
  }

  const activeHoriz = Math.cos(orbitPitch) * activeDist;
  const activeVert = Math.sin(orbitPitch) * activeDist;
  const finalX = targetVec.x + Math.sin(camYaw) * activeHoriz;
  const finalZ = targetVec.z + Math.cos(camYaw) * activeHoriz;
  let finalY = targetVec.y + activeVert;

  // Pastikan kamera selalu di atas permukaan tanah/lantai (anti-clip floor)
  const floorClearance = getTerrainHeight(finalX, finalZ, biomeId) + (lookingUp ? 0.72 : 0.95);
  if (finalY < floorClearance) finalY = floorClearance;

  const nextShake = THREE.MathUtils.damp(shake, 0, 12, dt);
  const shakeX = (Math.random() - 0.5) * nextShake;
  const shakeY = (Math.random() - 0.5) * nextShake;

  _camDesiredPos.set(finalX + shakeX, finalY + shakeY, finalZ);
  desiredPosVec.copy(_camDesiredPos);

  const followLambda = occlusion.occluded ? 20 : 12;
  camera.position.lerp(desiredPosVec, 1 - Math.exp(-followLambda * dt));
  // Hard guard pasca-lerp agar kamera tidak pernah menembus lantai saat turun cepat
  const postLerpFloor = getTerrainHeight(camera.position.x, camera.position.z, biomeId) + (lookingUp ? 0.65 : 0.78);
  if (camera.position.y < postLerpFloor) {
    camera.position.y = postLerpFloor;
  }

  if (lookingUp) {
    const cosPitch = Math.cos(camPitch);
    const lookDirX = -Math.sin(camYaw) * cosPitch;
    const lookDirY = -Math.sin(camPitch);
    const lookDirZ = -Math.cos(camYaw) * cosPitch;
    _camLookTarget.set(
      camera.position.x + lookDirX * 16,
      camera.position.y + lookDirY * 16,
      camera.position.z + lookDirZ * 16
    );
    camera.lookAt(_camLookTarget);
  } else {
    camera.lookAt(targetVec);
  }

  return nextShake;
}
