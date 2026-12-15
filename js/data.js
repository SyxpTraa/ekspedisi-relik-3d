var Ul = [{ id: 0, name: "Relik Fajar Utara", x: 0, z: -34, colorHex: "#f59e0b" }, { id: 1, name: "Relik Sungai Timur", x: 36, z: -12, colorHex: "#10b981" }, { id: 2, name: "Relik Jurang Barat", x: -38, z: -10, colorHex: "#06b6d4" }, { id: 3, name: "Relik Menara Selatan", x: 22, z: 38, colorHex: "#a855f7" }, { id: 4, name: "Relik Lembah Barat Daya", x: -30, z: 34, colorHex: "#f43f5e" }, { id: 5, name: "Relik Altar Timur Laut", x: 34, z: -36, colorHex: "#eab308" }, { id: 6, name: "Relik Tebing Barat Laut", x: -42, z: -40, colorHex: "#ec4899" }, { id: 7, name: "Relik Puncak Tenggara", x: 42, z: 36, colorHex: "#6366f1" }], Vi = { sword: { id: "sword", keyNum: "1", name: "Pedang Aether", title: "Tebasan Kilat & Gelombang Sabit", damage: 2, range: 4, cooldown: 0.4, colorHex: "#38bdf8", specialTitle: "Sabit Penembus", specialSummary: "Setiap ayunan melepaskan gelombang sabit cahaya sejauh 10m yang menembus banyak musuh sekaligus.", finisherSummary: "Serangan ke-3: Putaran Badai 360\xB0 (+1 dmg, hempas musuh & lepas 3 gelombang sabit!).", weaponSkillName: "Tebasan Sabit Badai", weaponSkillCooldown: 6.5, weaponSkillSummary: "25 Mana (Q): Menerjang berputar sambil melepaskan 5 sabit energi berkecepatan tinggi yang menembus & membelah peluru." }, hammer: { id: "hammer", keyNum: "2", name: "Palu Titan", title: "Hantaman Gempa & Penghancur Peluru", damage: 4, range: 4.6, cooldown: 0.84, colorHex: "#f59e0b", specialTitle: "Gelombang Gempa", specialSummary: "Hantaman tanah melumpuhkan musuh (1.5 dtk), membatalkan skill musuh, & menghancurkan peluru di sekitar.", finisherSummary: "Serangan ke-3: 3 Pilar Magma meledak ke depan (+2 dmg area & lumpuh 2.2 dtk!).", weaponSkillName: "Hantaman Gempa Titan", weaponSkillCooldown: 8, weaponSkillSummary: "25 Mana (Q): Melompat & menghantamkan Palu Titan ke tanah hingga meledakkan 3 pilar magma beruntun & melumpuhkan musuh (2 dtk)." }, staff: { id: "staff", keyNum: "3", name: "Tongkat Busur", title: "Bola Pelacak & Petir Berantai", damage: 2, range: 20, cooldown: 0.48, colorHex: "#c084fc", specialTitle: "Petir Berantai", specialSummary: "Bola astral melacak target otomatis & menyambar hingga 2 musuh di dekatnya dengan kilatan petir.", finisherSummary: "Serangan ke-3: Tembak 3 Bola Pelacak sekaligus yang meledak menjadi Nova Astral!", weaponSkillName: "Badai Petir Astral", weaponSkillCooldown: 7, weaponSkillSummary: "25 Mana (Q): Mengangkat tongkat ke udara & melepaskan 5 Bola Astral berantai petir yang melacak musuh!" }, bow: { id: "bow", keyNum: "4", name: "Busur Rimba", title: "Anak Panah Nyata & Tembakan Balistik", damage: 3, range: 22, cooldown: 0.44, colorHex: "#10b981", specialTitle: "Anak Panah Nyata", specialSummary: "Menembakkan anak panah fisik 3D berkecepatan tinggi dengan lengkungan balistik yang menancap di tanah.", finisherSummary: "Serangan ke-3: Lompat & lepas 3 Panah Penembus emas-zamrud secara mendatar!", weaponSkillName: "Hujan Panah Rimba", weaponSkillCooldown: 7, weaponSkillSummary: "25 Mana (Q): Menembakkan 1 panah pemanggil ke langit lalu menurunkan hujan 18 panah nyata di area musuh!" } }, Sn = { ranger: { id: "ranger", name: "Kael", title: "Penjelajah Rimba", maxHealth: 900, moveSpeed: 7.8, defaultWeapon: "bow", bonusMeleeDamage: 0, staffCooldownMult: 1, skillName: "Jaring Angin Rimba", skillCooldown: 10.5, skillSummary: "40 Mana: Ledakkan pusaran angin rimba yang mendorong & membekukan gerak musuh + lari cepat 3.5 dtk & 5 panah zamrud.", comboBonusSummary: "Combo 3+ (60 Mana): Lepaskan 9 panah penembus badai + lari cepat 5.5 dtk & gelombang angin lebih luas!", ultiName: "Panggil Harimau Agung", ultiSummary: "Summon Harimau Agung (14 dtk, ber-HP & memancing musuh) yang menerkam lincah + tembak 12 panah angin 360\xB0!", accentHex: "#10b981", tunicColor: 1990491, capeColor: 14251782, hatColor: 7028262 }, paladin: { id: "paladin", name: "Raka", title: "Ksatria Baja", maxHealth: 1200, moveSpeed: 6.5, defaultWeapon: "hammer", bonusMeleeDamage: 1, staffCooldownMult: 1.05, skillName: "Benteng Cahaya Suci", skillCooldown: 11.5, skillSummary: "40 Mana: Hantam gelombang cahaya suci yang memulihkan +95 HP, membersihkan kutukan, menghancurkan peluru & melumpuhkan musuh (1.6 dtk).", comboBonusSummary: "Combo 3+ (60 Mana): Pulih +150 HP + 3 Pilar Cahaya menghujam musuh terdekat dengan stun lebih lama!", ultiName: "Golem Titan & Gempa Palu", ultiSummary: "Summon Golem Tanah raksasa (14 dtk, ber-HP & memancing musuh) + hantaman Palu Titan berretakan tanah (7.2m) & pulih +140 HP!", accentHex: "#f59e0b", tunicColor: 3359061, capeColor: 12131356, hatColor: 6583435 }, mage: { id: "mage", name: "Lyra", title: "Penyihir Jahat", maxHealth: 850, moveSpeed: 7.2, defaultWeapon: "staff", bonusMeleeDamage: 0, staffCooldownMult: 0.8, skillName: "Bangkitkan Mayat Hidup", skillCooldown: 12.5, skillSummary: "40 Mana: Bangkitkan 2\u20134 Mayat Hidup penyeimbang (jumlah & HP sesuai level, 12 dtk) untuk membantu serangan & memancing musuh + ledakan kutukan!", comboBonusSummary: "Combo 3+ (60 Mana): Tambah 1 Mayat Hidup ekstra, hisap +100 HP, & lepaskan 6 bola kutukan Abyss!", ultiName: "Penyihir Iblis Bersayap", ultiSummary: "Berubah menjadi Penyihir Iblis Bersayap (terbang 9 dtk), buka Pusaran Abyss, & lepaskan kawanan Kelelawar Bayangan kamikaze sesuai level!", accentHex: "#e11d48", tunicColor: 2034734, capeColor: 10033947, hatColor: 1247004 }, dragon_tamer: { id: "dragon_tamer", name: "Vael", title: "Pengendali Api", maxHealth: 1e3, moveSpeed: 7.3, defaultWeapon: "sword", bonusMeleeDamage: 0, staffCooldownMult: 0.92, skillName: "Semburan Api Neraka", skillCooldown: 11, skillSummary: "40 Mana: Lepaskan 8 bola api menyebar + 3 Pilar Magma di sekitar musuh (murni sihir api!).", comboBonusSummary: "Combo 3+ (60 Mana): Badai 14 bola api spiral + cincin ledakan inferno membakar area luas!", ultiName: "Naga Api / Tornado Api", ultiSummary: "Summon / Wujud: (1) Pakai Naga \u2014 terbang menunggang Naga sambil menyemburkan api; (2) Tanpa Naga \u2014 ciptakan Tornado Api raksasa yang menyedot & membakar musuh!", accentHex: "#ef4444", tunicColor: 8330525, capeColor: 16096779, hatColor: 1976635 }, bulwark: { id: "bulwark", name: "Bram", title: "Benteng Besi", maxHealth: 1380, moveSpeed: 6.1, defaultWeapon: "hammer", bonusMeleeDamage: 2, staffCooldownMult: 1.12, skillName: "Hantaman Bastion", skillCooldown: 12, skillSummary: "40 Mana: Hantaman gempa perisai (5.8m) yang melumpuhkan musuh, menghancurkan peluru, memulihkan +85 HP & perkuat zirah 4.5 dtk.", comboBonusSummary: "Combo 3+ (60 Mana): Gempa Bastion 7.2m, pulih +135 HP & 3 Pilar Batu meledak menghancurkan kepungan!", ultiName: "Amukan Titan", ultiSummary: "Hantamkan kawah gempa 3 gelombang (8.2m), stun massal 3 dtk, aktifkan Perisai Bastion 6 dtk & pulih +180 HP!", accentHex: "#94a3b8", tunicColor: 3359061, capeColor: 9584654, hatColor: 4674921 }, acrobat: { id: "acrobat", name: "Tara", title: "Penari Bilah", maxHealth: 820, moveSpeed: 8.6, defaultWeapon: "sword", bonusMeleeDamage: 1, staffCooldownMult: 0.9, skillName: "Langkah Bayangan", skillCooldown: 8.8, skillSummary: "35 Mana: Melesat menembus kepungan (i-frame), tebasan sabit ganda & 5 belati bayangan pelacak + lari cepat 4 dtk.", comboBonusSummary: "Combo 3+ (55 Mana): Tebasan silang luas + 9 belati bayangan penembus & pemulihan stamina dash instan!", ultiName: "Badai Seribu Bilah", ultiSummary: "Berputar cepat dalam badai 16 gelombang sabit sian 360\xB0 beruntun selama 3.6 dtk dengan kelincahan tinggi!", accentHex: "#06b6d4", tunicColor: 989738, capeColor: 947344, hatColor: 1461859 } }, di = { ember_fox: { id: "ember_fox", name: "Rubah Bara", role: "Penyerang Ledak & Mana", skillSummary: "Menembakkan Bola Api peledak area (splash damage) & memulihkan Mana pasif setiap detik.", accentHex: "#fb923c", bodyColor: 10105874, coreColor: 16347926, cooldown: 2.1 }, frost_owl: { id: "frost_owl", name: "Burung Es", role: "Pengendali Beku & Haste", skillSummary: "Menembakkan Tombak Es (-55% gerak), membekukan penuh tiap tembakan ke-3, & percepat Cooldown Skill/Perisai.", accentHex: "#38bdf8", bodyColor: 1981023, coreColor: 3718648, cooldown: 2.4 }, emerald_wisp: { id: "emerald_wisp", name: "Roh Zamrud", role: "Penyembuh, Mana & Pemurni", skillSummary: "Memulihkan HP besar + Mana & membersihkan kutukan bos, atau menembak Orbs Stun saat HP penuh.", accentHex: "#34d399", bodyColor: 417606, coreColor: 1096065, cooldown: 8.2 }, shadow_bat: { id: "shadow_bat", name: "Kelelawar Senja", role: "Penghisap Darah & Sonik", skillSummary: "Menukik & menembakkan Taring Ultrasonik pelacak dengan ledakan gema yang menghisap HP serta memulihkan Mana.", accentHex: "#f43f5e", bodyColor: 1973038, coreColor: 16007006, cooldown: 2.15 }, baby_dragon: { id: "baby_dragon", name: "Naga Kecil", role: "Napas Api & Aura Naga", skillSummary: "Menyemburkan bola api naga pelacak berledakan kecil, memulihkan Mana & mempercepat Ulti secara seimbang.", accentHex: "#f97316", bodyColor: 10033947, coreColor: 16506660, cooldown: 1.95, unlockSource: "dragon_egg" } };
var TOTAL_CHAPTERS = 5;
var LEVELS_PER_CHAPTER = 10;
var MAX_LEVEL_ID = TOTAL_CHAPTERS * LEVELS_PER_CHAPTER;
var Yy = [
  {
    id: 1,
    title: "Chapter 1: Reruntuhan & Kuil Penjaga Relik",
    shortTitle: "Reruntuhan Kuil",
    subtitle: "Lv.1–10 · Naga Langit Reruntuhan",
    description: "Susuri reruntuhan kuno dan kuil penjaga relik, nyalakan 4 penyegel di Level 10 untuk menaklukkan Naga Langit Reruntuhan & rebut Telur Naga.",
    accentHex: "#ef4444",
    biomeId: "valley_dawn",
    finalBossName: "Naga Langit Reruntuhan",
    isFinalChapter: false,
    unlocked: true,
    levelIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  },
  {
    id: 2,
    title: "Chapter 2: Hutan Kabut & Puncak Kawah",
    shortTitle: "Hutan & Kawah",
    subtitle: "Lv.1–10 · 3 Katup Kawah & Kala Raksasa",
    description: "Susuri tanah basalt gelap, akar hangus, dan jalur batu kawah melawan Imp Bara serta Golem Kawah, lalu aktifkan 3 Katup Kawah di Level 10 untuk meruntuhkan Kala Raksasa.",
    accentHex: "#f97316",
    biomeId: "mist_crater",
    finalBossName: "Kala Raksasa",
    isFinalChapter: false,
    unlocked: true,
    levelIds: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  },
  {
    id: 3,
    title: "Chapter 3: Samudra Karang & Pusaran Badai",
    shortTitle: "Samudra Karang",
    subtitle: "Lv.1–10 · Baruna",
    description: "Jelajahi terumbu karang bercahaya di tengah pusaran badai laut dan taklukkan penguasa samudra Baruna di Level 10.",
    accentHex: "#06b6d4",
    biomeId: "coral_maelstrom",
    finalBossName: "Baruna",
    isFinalChapter: false,
    unlocked: true,
    levelIds: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
  },
  {
    id: 4,
    title: "Chapter 4: Antartika / Kutub Es Purba",
    shortTitle: "Kutub Es Purba",
    subtitle: "Lv.1–10 · Sang Hyang Gletser",
    description: "Hadapi danau es licin, pilar es pelindung, badai salju, dan api unggun hingga menumbangkan Sang Hyang Gletser di Level 10.",
    accentHex: "#38bdf8",
    biomeId: "frost_peaks",
    finalBossName: "Sang Hyang Gletser",
    isFinalChapter: false,
    unlocked: true,
    levelIds: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40]
  },
  {
    id: 5,
    title: "Chapter 5: Gerbang Angkasa & Awan",
    shortTitle: "Gerbang Angkasa",
    subtitle: "Lv.1–10 · Final · Garuda Sakti",
    description: "Final Chapter sementara saat ini! Lintasi pulau melayang, jembatan cahaya, dan pad angin vertikal menuju duel puncak melawan Garuda Sakti.",
    accentHex: "#a855f7",
    biomeId: "sky_throne",
    finalBossName: "Garuda Sakti",
    isFinalChapter: true,
    unlocked: true,
    levelIds: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50]
  }
];
function getChapterByLevel(levelId) {
  let lv = Math.max(1, Math.min(MAX_LEVEL_ID, Math.floor(Number(levelId) || 1)));
  let chId = Math.floor((lv - 1) / LEVELS_PER_CHAPTER) + 1;
  return Yy[chId - 1] || Yy[0];
}
function getChapterLevelNumber(levelId) {
  let lv = Math.max(1, Math.min(MAX_LEVEL_ID, Math.floor(Number(levelId) || 1)));
  return ((lv - 1) % LEVELS_PER_CHAPTER) + 1;
}
function getNextLevelId(levelId) {
  let lv = Math.max(1, Math.min(MAX_LEVEL_ID, Math.floor(Number(levelId) || 1)));
  return lv < MAX_LEVEL_ID ? lv + 1 : null;
}
function formatLevelShortLabel(levelId) {
  let ch = getChapterByLevel(levelId);
  let chLv = getChapterLevelNumber(levelId);
  return `Ch.${ch.id} · Lv.${chLv}`;
}
function Ky(t, e) {
  let lv = Math.floor(Number(t) || 1);
  if (lv < 1 || lv > MAX_LEVEL_ID) return false;
  if ((lv - 1) % LEVELS_PER_CHAPTER === 0) return true;
  let done = Array.isArray(e) ? e : [];
  return done.includes(lv) || done.includes(lv - 1);
}
var ENEMY_ARCHETYPE_META = {
  // === Chapter 1: Reruntuhan & Kuil Penjaga Relik ===
  sentinel: { id: "sentinel", biomeId: "valley_dawn", role: "skirmisher", hpMult: 1.0, speedMult: 1.04, poiseMax: 0, meleeReach: 2.95, statusEffect: "", projectileHex: 0xf43f5e },
  ruin_stalker: { id: "ruin_stalker", biomeId: "valley_dawn", role: "skirmisher", hpMult: 1.02, speedMult: 1.24, poiseMax: 0, meleeReach: 2.9, statusEffect: "", projectileHex: 0xf43f5e },
  pyromancer: { id: "pyromancer", biomeId: "valley_dawn", role: "ranged", hpMult: 1.12, speedMult: 0.88, poiseMax: 0, meleeReach: 2.6, statusEffect: "burn", projectileHex: 0xfb923c },
  storm_wisp: { id: "storm_wisp", biomeId: "valley_storm", role: "ranged", hpMult: 0.9, speedMult: 1.32, poiseMax: 0, meleeReach: 2.5, statusEffect: "", projectileHex: 0x38bdf8 },
  juggernaut: { id: "juggernaut", biomeId: "valley_dawn", role: "tank", hpMult: 1.72, speedMult: 0.9, poiseMax: 38, meleeReach: 3.25, statusEffect: "", projectileHex: 0xf59e0b },
  ghost_wraith: { id: "ghost_wraith", biomeId: "valley_abyss", role: "ranged", hpMult: 0.95, speedMult: 1.16, poiseMax: 0, meleeReach: 2.6, statusEffect: "curse", projectileHex: 0x2dd4bf },

  // === Chapter 2: Hutan Kabut & Puncak Kawah (Eksklusif Ch.2) ===
  mist_stalker: { id: "mist_stalker", biomeId: "mist_crater", role: "skirmisher", hpMult: 1.04, speedMult: 1.28, poiseMax: 0, meleeReach: 2.95, statusEffect: "poison", projectileHex: 0x4ade80 },
  spore_shaman: { id: "spore_shaman", biomeId: "mist_crater", role: "ranged", hpMult: 1.06, speedMult: 0.96, poiseMax: 0, meleeReach: 2.6, statusEffect: "poison", projectileHex: 0x2dd4bf },
  ember_imp: { id: "ember_imp", biomeId: "mist_crater", role: "skirmisher", hpMult: 0.96, speedMult: 1.34, poiseMax: 0, meleeReach: 2.8, statusEffect: "burn", projectileHex: 0xf97316 },
  golem_kawah: { id: "golem_kawah", biomeId: "mist_crater", role: "tank", hpMult: 1.72, speedMult: 0.88, poiseMax: 44, meleeReach: 3.3, statusEffect: "burn", projectileHex: 0xf97316 },
  magma_beetle: { id: "magma_beetle", biomeId: "mist_crater", role: "tank", hpMult: 1.58, speedMult: 0.92, poiseMax: 40, meleeReach: 3.2, statusEffect: "burn", projectileHex: 0xf97316 },

  // === Chapter 3: Samudra Karang & Pusaran Badai / Bawah Laut (Eksklusif Ch.3) ===
  fighter_fish: { id: "fighter_fish", biomeId: "coral_maelstrom", role: "skirmisher", hpMult: 1.05, speedMult: 1.3, poiseMax: 0, meleeReach: 2.95, statusEffect: "", projectileHex: 0xfbbf24 },
  reef_lancer: { id: "reef_lancer", biomeId: "coral_maelstrom", role: "skirmisher", hpMult: 1.1, speedMult: 1.2, poiseMax: 0, meleeReach: 3.15, statusEffect: "", projectileHex: 0xfb923c },
  abyss_jelly: { id: "abyss_jelly", biomeId: "coral_maelstrom", role: "ranged", hpMult: 1.0, speedMult: 1.12, poiseMax: 0, meleeReach: 2.55, statusEffect: "curse", projectileHex: 0xf472b6 },
  coral_golem: { id: "coral_golem", biomeId: "coral_maelstrom", role: "tank", hpMult: 1.68, speedMult: 0.88, poiseMax: 44, meleeReach: 3.3, statusEffect: "", projectileHex: 0xf97316 },

  // === Chapter 4: Antartika / Kutub Es Purba (Eksklusif Ch.4) ===
  frost_crawler: { id: "frost_crawler", biomeId: "frost_peaks", role: "skirmisher", hpMult: 1.16, speedMult: 1.16, poiseMax: 0, meleeReach: 3.0, statusEffect: "frost", projectileHex: 0xf59e0b },
  blizzard_wisp: { id: "blizzard_wisp", biomeId: "frost_peaks", role: "ranged", hpMult: 1.02, speedMult: 1.2, poiseMax: 0, meleeReach: 2.6, statusEffect: "frost", projectileHex: 0xe879f9 },
  glacier_brute: { id: "glacier_brute", biomeId: "frost_peaks", role: "tank", hpMult: 1.72, speedMult: 0.9, poiseMax: 46, meleeReach: 3.35, statusEffect: "frost", projectileHex: 0xf43f5e },

  // === Chapter 5: Gerbang Angkasa & Awan (Eksklusif Ch.5) ===
  tempest_hawk: { id: "tempest_hawk", biomeId: "sky_throne", role: "skirmisher", hpMult: 1.08, speedMult: 1.32, poiseMax: 0, meleeReach: 3.05, statusEffect: "", projectileHex: 0xf43f5e },
  sky_seraph: { id: "sky_seraph", biomeId: "sky_throne", role: "ranged", hpMult: 1.15, speedMult: 1.18, poiseMax: 0, meleeReach: 2.75, statusEffect: "", projectileHex: 0xfbbf24 },
  cloud_warden: { id: "cloud_warden", biomeId: "sky_throne", role: "tank", hpMult: 1.74, speedMult: 0.92, poiseMax: 48, meleeReach: 3.35, statusEffect: "curse", projectileHex: 0x38bdf8 }
};
var BIOME_ENEMY_ROSTERS = {
  valley_dawn: {
    defaultArchetype: "ruin_stalker",
    zones: {
      ruins_courtyard: ["ruin_stalker", "sentinel", "pyromancer", "juggernaut"],
      temple_steps: ["sentinel", "ruin_stalker", "storm_wisp", "juggernaut"]
    }
  },
  valley_storm: {
    defaultArchetype: "ruin_stalker",
    zones: {
      storm_bastion: ["ruin_stalker", "storm_wisp", "pyromancer", "juggernaut"],
      inner_altar: ["ghost_wraith", "pyromancer", "juggernaut", "ruin_stalker"]
    }
  },
  valley_abyss: {
    defaultArchetype: "ghost_wraith",
    zones: {
      cursed_ruins: ["ruin_stalker", "ghost_wraith", "pyromancer", "juggernaut"],
      abyss_sanctum: ["ghost_wraith", "juggernaut", "pyromancer", "ruin_stalker"]
    }
  },
  mist_crater: {
    defaultArchetype: "ember_imp",
    zones: {
      mist_forest: ["ember_imp", "golem_kawah", "mist_stalker", "spore_shaman"],
      crater_rim: ["ember_imp", "golem_kawah", "ember_imp", "spore_shaman", "golem_kawah"]
    }
  },
  coral_maelstrom: {
    defaultArchetype: "fighter_fish",
    zones: {
      coral_reef: ["fighter_fish", "coral_golem", "reef_lancer", "fighter_fish"],
      storm_vortex: ["abyss_jelly", "reef_lancer", "coral_golem", "fighter_fish"]
    }
  },
  frost_peaks: {
    defaultArchetype: "frost_crawler",
    zones: {
      frozen_lake: ["frost_crawler", "glacier_brute", "frost_crawler", "blizzard_wisp"],
      blizzard_ridge: ["blizzard_wisp", "frost_crawler", "glacier_brute", "blizzard_wisp"]
    }
  },
  sky_throne: {
    defaultArchetype: "sky_seraph",
    zones: {
      cloud_islands: ["tempest_hawk", "sky_seraph", "cloud_warden", "tempest_hawk"],
      light_bridges: ["sky_seraph", "cloud_warden", "tempest_hawk", "sky_seraph"]
    }
  }
};
function getBiomeDefaultArchetype(biomeId = "valley_dawn") {
  let roster = BIOME_ENEMY_ROSTERS[biomeId] || BIOME_ENEMY_ROSTERS.valley_dawn;
  return roster.defaultArchetype;
}
function getEnemyArchetypeStats(archetype = "ruin_stalker") {
  return ENEMY_ARCHETYPE_META[archetype] || ENEMY_ARCHETYPE_META.ruin_stalker;
}
function resolveMapZone(biomeId = "valley_dawn", x = 0, z = 0, chapterLevel = 1) {
  let dist = Math.hypot(x, z);
  if (biomeId === "mist_crater") {
    if (chapterLevel <= 3) return z < -18 ? "crater_rim" : "mist_forest";
    if (chapterLevel >= 7) return z > 22 ? "mist_forest" : "crater_rim";
    return z >= 2 ? "mist_forest" : "crater_rim";
  }
  if (biomeId === "coral_maelstrom") {
    if (chapterLevel <= 3) return dist < 16 ? "storm_vortex" : "coral_reef";
    if (chapterLevel >= 7) return dist > 30 ? "coral_reef" : "storm_vortex";
    return dist >= 24 || z > 10 ? "coral_reef" : "storm_vortex";
  }
  if (biomeId === "frost_peaks") {
    if (chapterLevel <= 3) return z < -20 ? "blizzard_ridge" : "frozen_lake";
    return z < -6 || dist >= 29 ? "blizzard_ridge" : "frozen_lake";
  }
  if (biomeId === "sky_throne") {
    return dist >= 25 ? "cloud_islands" : "light_bridges";
  }
  if (biomeId === "valley_storm") {
    return z < -10 ? "inner_altar" : "storm_bastion";
  }
  if (biomeId === "valley_abyss") {
    return z < -10 ? "abyss_sanctum" : "cursed_ruins";
  }
  return z <= -8 ? "temple_steps" : "ruins_courtyard";
}
function _buildEscortSentinels(count, seed, biomeId = "valley_dawn", chapterLevel = 1) {
  let isSky = biomeId === "sky_throne";
  let ring = isSky
    ? [[34, 0], [-34, 0], [0, 34], [26, -26], [-26, -26], [26, 26], [-26, 26], [0, -34], [10, -10], [-10, 10], [10, 10], [-10, -10]]
    : [[8, -32], [33, -11], [-34, -10], [22, 32], [-25, 29], [31, -33], [-36, -34], [36, 26], [-18, -20], [18, 16], [-16, 22], [0, 26]];
  let roster = BIOME_ENEMY_ROSTERS[biomeId] || BIOME_ENEMY_ROSTERS.valley_dawn;
  let zoneCursor = {};
  let list = [];
  for (let i = 0; i < count; i++) {
    let pt = ring[i % ring.length];
    let zoneId = resolveMapZone(biomeId, pt[0], pt[1], chapterLevel);
    let pool = roster.zones[zoneId] || Object.values(roster.zones)[0];
    let zIdx = zoneCursor[zoneId] || 0;
    zoneCursor[zoneId] = zIdx + 1;
    let arch = pool[(zIdx + seed) % pool.length];
    list.push({
      x: pt[0],
      z: pt[1],
      angle: Number((((i * 1.17 + seed * 0.43) % (Math.PI * 2))).toFixed(2)),
      archetype: arch,
      zoneId
    });
  }
  return list;
}
function _buildChapterLevels(chapterCfg, specs) {
  let out = {};
  for (let idx = 0; idx < specs.length; idx++) {
    let sp = specs[idx];
    let chLv = idx + 1;
    let id = (chapterCfg.id - 1) * LEVELS_PER_CHAPTER + chLv;
    let biomeId = sp.biomeId || chapterCfg.biomeId;
    let isSky = biomeId === "sky_throne";
    let isChFinal = chLv === LEVELS_PER_CHAPTER;
    let isTwin = sp.bossTarget === 2;
    let bossHp = sp.bossHp;
    let bosses = isTwin
      ? [
          { x: isSky ? -28 : -14, z: isSky ? -28 : -23, angle: 0.35, isBoss: true, archetype: "boss", bossVariant: sp.bossVariant, bossHp, twinSide: "left" },
          { x: isSky ? 28 : 14, z: isSky ? -28 : -23, angle: -0.35, isBoss: true, archetype: "boss", bossVariant: sp.bossVariant2 || sp.bossVariant, bossHp: sp.bossHp2 || bossHp, twinSide: "right" }
        ]
      : [
          { x: 0, z: isSky ? -34 : -24, angle: 0, isBoss: true, archetype: "boss", bossVariant: sp.bossVariant, bossHp }
        ];
    let escortCount = Math.min(12, 6 + Math.floor(chLv * 0.65));
    let sentinels = [...bosses, ..._buildEscortSentinels(escortCount, id, biomeId, chLv)];
    let quests = [
      `Kumpulkan ${sp.relicTarget} ${chapterCfg.relicNoun}`,
      `Kalahkan ${sp.defeatTarget} ${chapterCfg.guardNoun}`,
      sp.sealTarget
        ? sp.sealKind === "crater_valve"
          ? `Aktifkan ${sp.sealTarget} Katup Kawah & Tumbangkan ${sp.bossName}`
          : `Nyalakan ${sp.sealTarget} Penyegel & Segel ${sp.bossName}`
        : isTwin ? `Kalahkan 2x ${sp.bossName}` : `Kalahkan ${sp.bossName} (Boss)`,
      sp.hasDragonEgg ? "Ambil Telur Naga & Masuki Gerbang" : "Masuki Gerbang Suci"
    ];
    out[id] = {
      id,
      chapterId: chapterCfg.id,
      chapterLevel: chLv,
      biomeId: sp.biomeId || chapterCfg.biomeId,
      chapterLabel: isChFinal ? `Ch.${chapterCfg.id} · Lv.10 (Final)` : `Ch.${chapterCfg.id} · Lv.${chLv}`,
      name: sp.name,
      subtitle: sp.subtitle,
      storyIntro: sp.storyIntro,
      storyOutro: sp.storyOutro,
      difficultyLabel: sp.difficultyLabel,
      accentHex: sp.accentHex || chapterCfg.accentHex,
      skyHex: sp.skyHex ?? chapterCfg.skyHex,
      fogDensity: sp.fogDensity ?? chapterCfg.fogDensity,
      sunHex: sp.sunHex ?? chapterCfg.sunHex,
      hemiSkyHex: sp.hemiSkyHex ?? chapterCfg.hemiSkyHex,
      relicTarget: sp.relicTarget,
      defeatTarget: sp.defeatTarget,
      hasBoss: true,
      bossTarget: sp.bossTarget || 1,
      bossName: sp.bossName,
      bossVariant: sp.bossVariant,
      ...(sp.sealTarget ? { sealTarget: sp.sealTarget, sealPositions: sp.sealPositions, sealKind: sp.sealKind || "dragon_seal" } : {}),
      ...(sp.hasDragonEgg ? { hasDragonEgg: true } : {}),
      sentinelHp: sp.sentinelHp,
      sentinelSpeed: sp.sentinelSpeed,
      sentinelChaseRange: sp.sentinelChaseRange,
      sentinelRespawnSec: sp.sentinelRespawnSec,
      sentinels,
      quests
    };
  }
  return out;
}
var cn = {
  // === CHAPTER 1: RERUNTUHAN & KUIL PENJAGA RELIK (Lv.1–10) ===
  ..._buildChapterLevels(
    { id: 1, biomeId: "valley_dawn", accentHex: "#ef4444", skyHex: 1252137, fogDensity: 0.0125, sunHex: 16771266, hemiSkyHex: 10405375, relicNoun: "Relik Kuno", guardNoun: "Penjaga Reruntuhan" },
    [
      { biomeId: "valley_dawn", name: "Gerbang Reruntuhan Fajar", subtitle: "4 Relik, 6 Penjaga & Mini-Boss Ksatria Fajar (45 HP)!", storyIntro: "Cahaya Gerbang Suci meredup di pinggiran Reruntuhan Kuno! Rebut 4 Relik Kuno, kalahkan 6 Penjaga, dan tumbangkan Ksatria Gerbang Fajar (45 HP).", storyOutro: "Ksatria Gerbang Fajar tumbang! Guntur menggema dari Rimba Kristal di sisi timur.", difficultyLabel: "Ch.1 · Pemula", accentHex: "#38bdf8", skyHex: 1252137, fogDensity: 0.012, sunHex: 16771266, hemiSkyHex: 10405375, relicTarget: 4, defeatTarget: 6, bossName: "Ksatria Gerbang Fajar", bossVariant: "standard", bossHp: 45, sentinelHp: 14, sentinelSpeed: 6.0, sentinelChaseRange: 18, sentinelRespawnSec: 10.5 },
      { biomeId: "valley_dawn", name: "Rimba Pilar Kristal", subtitle: "5 Relik, 8 Penjaga & Raja Badai Kristal (68 HP)!", storyIntro: "Badai aether menyelimuti Rimba Pilar Kristal! Kumpulkan 5 Relik, kalahkan 8 Penjaga, lalu tumbangkan Raja Badai Kristal (68 HP).", storyOutro: "Raja Badai Kristal takluk! Langit memerah di atas Altar Gerhana.", difficultyLabel: "Ch.1 · Menantang", accentHex: "#10b981", skyHex: 858914, fogDensity: 0.0132, sunHex: 13363966, hemiSkyHex: 6809849, relicTarget: 5, defeatTarget: 8, bossName: "Raja Badai Kristal", bossVariant: "standard", bossHp: 68, sentinelHp: 18, sentinelSpeed: 6.4, sentinelChaseRange: 19.5, sentinelRespawnSec: 9.5 },
      { biomeId: "valley_dawn", name: "Altar Puncak Gerhana", subtitle: "6 Relik, 9 Penjaga & Penjaga Elit (105 HP)!", storyIntro: "Gerhana merah menyelimuti kuil! Rebut 6 Relik hingga Altar Timur Laut dan kalahkan Sang Penjaga Elit (105 HP).", storyOutro: "Penjaga Elit tumbang, membuka akses menuju Benteng Api & Petir!", difficultyLabel: "Ch.1 · Sulit", accentHex: "#f43f5e", skyHex: 1839131, fogDensity: 0.013, sunHex: 16628340, hemiSkyHex: 16622767, relicTarget: 6, defeatTarget: 9, bossName: "Penjaga Elit", bossVariant: "standard", bossHp: 105, sentinelHp: 24, sentinelSpeed: 6.7, sentinelChaseRange: 20.5, sentinelRespawnSec: 8.5 },
      { biomeId: "valley_storm", name: "Benteng Api & Petir", subtitle: "7 Relik, 11 Pasukan Elit & Komandan Abyss (140 HP)!", storyIntro: "Legiun reruntuhan mengepung benteng badai! Rebut 7 Relik dan tumbangkan Komandan Abyss (140 HP) beserta pengawalnya.", storyOutro: "Benteng ditembus! Di balik kabut pekat menanti Takhta Kaisar Abyss.", difficultyLabel: "Ch.1 · Ekstrem", accentHex: "#ec4899", skyHex: 1969700, fogDensity: 0.0135, sunHex: 16361684, hemiSkyHex: 12616956, relicTarget: 7, defeatTarget: 11, bossName: "Komandan Abyss", bossVariant: "standard", bossHp: 140, sentinelHp: 30, sentinelSpeed: 7.2, sentinelChaseRange: 22, sentinelRespawnSec: 7.5 },
      { biomeId: "valley_storm", name: "Takhta Kaisar Abyss", subtitle: "8 Relik, 13 Legiun & Kaisar Abyss (185 HP)!", storyIntro: "Kaisar Abyss memimpin pasukan di gerbang dalam kuil! Kumpulkan 8 Relik dan kalahkan Kaisar Abyss (185 HP).", storyOutro: "Kaisar Abyss gugur! Segel terdalam kuil penjaga relik kini terbuka.", difficultyLabel: "Ch.1 · Ganas", accentHex: "#f59e0b", skyHex: 1444116, fogDensity: 0.014, sunHex: 16478597, hemiSkyHex: 16498468, relicTarget: 8, defeatTarget: 13, bossName: "Kaisar Abyss", bossVariant: "standard", bossHp: 185, sentinelHp: 36, sentinelSpeed: 7.6, sentinelChaseRange: 24, sentinelRespawnSec: 7.0 },
      { biomeId: "valley_storm", name: "Gerbang Guardian Iblis", subtitle: "Boss Ikonik: Guardian Iblis (205 HP) + Zona Neraka!", storyIntro: "Guardian Iblis bertanduk obsidian menjaga pintu kuil utama dengan cincin api & pusaran kutukan!", storyOutro: "Guardian Iblis tumbang! Gempa hebat mengguncang ngarai di depan.", difficultyLabel: "Ch.1 · Sangat Ganas", accentHex: "#f43f5e", skyHex: 1837071, fogDensity: 0.0142, sunHex: 16478597, hemiSkyHex: 16007006, relicTarget: 5, defeatTarget: 12, bossName: "Guardian Iblis", bossVariant: "demon_guardian", bossHp: 205, sentinelHp: 38, sentinelSpeed: 7.8, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.8 },
      { biomeId: "valley_abyss", name: "Ngarai Golem Kembar", subtitle: "Boss Kembar: 2x Golem Kuil Kembar (135 HP)!", storyIntro: "Sepasang Golem Kuil Kembar bangkit bersamaan menggetarkan ngarai reruntuhan!", storyOutro: "Kedua Golem hancur! Kabut berbisa menyelimuti lorong berikutnya.", difficultyLabel: "Ch.1 · Brutal (2 Boss)", accentHex: "#d97706", skyHex: 1709069, fogDensity: 0.0145, sunHex: 16569165, hemiSkyHex: 16096779, relicTarget: 6, defeatTarget: 13, bossTarget: 2, bossName: "Golem Kuil Kembar", bossVariant: "twin_golem", bossHp: 135, sentinelHp: 42, sentinelSpeed: 8.0, sentinelChaseRange: 25, sentinelRespawnSec: 6.5 },
      { biomeId: "valley_abyss", name: "Sarang Siluman Ular", subtitle: "Boss Ikonik: Siluman Ular (240 HP) + Kolam Racun!", storyIntro: "Siluman Ular bermahkota kobra meluncur cepat di antara kolam racun kuno!", storyOutro: "Siluman Ular tumbang! Pohon-pohon raksasa mulai bergerak menghadang.", difficultyLabel: "Ch.1 · Berbisa", accentHex: "#10b981", skyHex: 727574, fogDensity: 0.0148, sunHex: 7268279, hemiSkyHex: 11032055, relicTarget: 6, defeatTarget: 14, bossName: "Siluman Ular", bossVariant: "serpent_demon", bossHp: 240, sentinelHp: 46, sentinelSpeed: 8.2, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.4 },
      { biomeId: "valley_abyss", name: "Rimba Penjaga Akar", subtitle: "Boss Ikonik: Raksasa Hutan (275 HP) + Gempa Akar!", storyIntro: "Raksasa Hutan kuno berdiri di ambang altar puncak! Hindari gempa akar penjerat.", storyOutro: "Raksasa Hutan berlutut! Hanya tersisa Naga Langit Reruntuhan di puncak kuil!", difficultyLabel: "Ch.1 · Kolosal", accentHex: "#22c55e", skyHex: 989968, fogDensity: 0.0145, sunHex: 12513892, hemiSkyHex: 4906624, relicTarget: 7, defeatTarget: 15, bossName: "Raksasa Hutan", bossVariant: "forest_giant", bossHp: 275, sentinelHp: 52, sentinelSpeed: 8.4, sentinelChaseRange: 26, sentinelRespawnSec: 6.1 },
      { biomeId: "valley_abyss", name: "Takhta Naga Langit Reruntuhan", subtitle: "Nyalakan 4 Penyegel sisi untuk menyegel Naga Langit Reruntuhan (330 HP) & rebut Telur Naga!", storyIntro: "Final Chapter 1! Naga Langit Reruntuhan (330 HP) menguasai puncak kuil. Nyalakan 4 Kristal Penyegel di 4 sisi arena untuk meruntuhkan perisainya, segel sang naga, dan rebut Telur Naga!", storyOutro: "Naga Langit Reruntuhan tersegel dan Telur Naga berhasil direbut! Tetaskan Baby Dragon di Equipment/Shop lalu lanjut ke Chapter 2: Hutan Kabut & Puncak Kawah!", difficultyLabel: "Final Ch.1", accentHex: "#ef4444", skyHex: 1705482, fogDensity: 0.0148, sunHex: 16557477, hemiSkyHex: 16347926, relicTarget: 8, defeatTarget: 16, bossName: "Naga Langit Reruntuhan", bossVariant: "demon_dragon", bossHp: 330, sealTarget: 4, hasDragonEgg: true, sealPositions: [{ id: 0, x: -24, z: -24 }, { id: 1, x: 24, z: -24 }, { id: 2, x: 24, z: 24 }, { id: 3, x: -24, z: 24 }], sentinelHp: 58, sentinelSpeed: 8.7, sentinelChaseRange: 27, sentinelRespawnSec: 5.8 }
    ]
  ),
  // === CHAPTER 2: HUTAN KABUT & PUNCAK KAWAH (Lv.1–10 -> Global 11–20) ===
  ..._buildChapterLevels(
    { id: 2, biomeId: "mist_crater", accentHex: "#f97316", skyHex: 0x1a1311, fogDensity: 0.0124, sunHex: 0xffd7b0, hemiSkyHex: 0xa87458, relicNoun: "Relik Kawah", guardNoun: "Monster Kawah" },
    [
      { name: "Gerbang Basalt Berkabut", subtitle: "5 Relik Kawah · Imp Bara & Penjaga Rimba Kabut (195 HP)", storyIntro: "Kabut hangat naik dari tanah basalt gelap saat Imp Bara mulai berpatroli.", storyOutro: "Gerbang basalt terbuka menuju jalur akar hangus yang membara.", difficultyLabel: "Ch.2 · Lv.1", accentHex: "#fb923c", skyHex: 0x171815, fogDensity: 0.012, sunHex: 0xffe2be, hemiSkyHex: 0x8a9a7a, relicTarget: 5, defeatTarget: 10, bossName: "Penjaga Rimba Kabut", bossVariant: "forest_giant", bossHp: 195, sentinelHp: 46, sentinelSpeed: 7.4, sentinelChaseRange: 23, sentinelRespawnSec: 7.4 },
      { name: "Lembah Akar Hangus", subtitle: "5 Relik · Golem Kawah & Ular Kabut Purba (225 HP)", storyIntro: "Akar pohon hangus menyala oranye di bawah langkah berat Golem Kawah.", storyOutro: "Ular Kabut tumbang dan jalur batu kawah mulai menanjak curam.", difficultyLabel: "Ch.2 · Lv.2", accentHex: "#f59e0b", skyHex: 0x1a1614, fogDensity: 0.0122, sunHex: 0xffd7a8, hemiSkyHex: 0x998468, relicTarget: 5, defeatTarget: 11, bossName: "Ular Kabut Purba", bossVariant: "serpent_demon", bossHp: 225, sentinelHp: 50, sentinelSpeed: 7.6, sentinelChaseRange: 23.5, sentinelRespawnSec: 7.1 },
      { name: "Jalur Batu Abu Vulkanik", subtitle: "6 Relik · Imp Bara & Pengawal Abu (250 HP)", storyIntro: "Pilar basalt hangus memagari jalan batu abu yang dikuasai Pengawal Abu.", storyOutro: "Jalan abu direbut dan pendaran magma mulai menerangi lembah.", difficultyLabel: "Ch.2 · Lv.3", accentHex: "#f97316", skyHex: 0x1d1411, fogDensity: 0.0124, sunHex: 0xffcc99, hemiSkyHex: 0xb07c58, relicTarget: 6, defeatTarget: 12, bossName: "Pengawal Abu", bossVariant: "demon_guardian", bossHp: 250, sentinelHp: 54, sentinelSpeed: 7.8, sentinelChaseRange: 24, sentinelRespawnSec: 6.9 },
      { name: "Rimba Retakan Bara", subtitle: "6 Relik · 2x Golem Kawah Kembar (165 HP)", storyIntro: "Retakan magma memecah rimba gelap saat dua Golem Kawah bangkit bersamaan.", storyOutro: "Kedua Golem Kawah padam dan jalan ke lereng obsidian pun terbuka.", difficultyLabel: "Ch.2 · 2 Boss", accentHex: "#fb923c", skyHex: 0x201410, fogDensity: 0.0125, sunHex: 0xffc68f, hemiSkyHex: 0xc27a4d, relicTarget: 6, defeatTarget: 13, bossTarget: 2, bossName: "Golem Kawah Kembar", bossVariant: "twin_golem", bossHp: 165, sentinelHp: 58, sentinelSpeed: 8.0, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.7 },
      { name: "Lereng Basalt Obsidian", subtitle: "7 Relik · Panglima Obsidian (285 HP)", storyIntro: "Lereng basalt curam menyala oleh urat lava di bawah kendali Panglima Obsidian.", storyOutro: "Panglima Obsidian runtuh dan bara kawah memancar dari puncak di depan.", difficultyLabel: "Ch.2 · Lv.5", accentHex: "#f97316", skyHex: 0x21130f, fogDensity: 0.0126, sunHex: 0xffbe85, hemiSkyHex: 0xc97647, relicTarget: 7, defeatTarget: 14, bossName: "Panglima Obsidian", bossVariant: "demon_guardian", bossHp: 285, sentinelHp: 62, sentinelSpeed: 8.2, sentinelChaseRange: 25, sentinelRespawnSec: 6.5 },
      { name: "Kuil Akar Belerang", subtitle: "7 Relik · Titan Akar Kawah (315 HP)", storyIntro: "Pilar hangus mengelilingi altar belerang tempat Titan Akar Kawah bersiaga.", storyOutro: "Titan Akar tumbang dan bau belerang pekat menuntun ke celah lahar.", difficultyLabel: "Ch.2 · Lv.6", accentHex: "#eab308", skyHex: 0x1e1510, fogDensity: 0.0126, sunHex: 0xffd088, hemiSkyHex: 0xb8864c, relicTarget: 7, defeatTarget: 14, bossName: "Titan Akar Kawah", bossVariant: "forest_giant", bossHp: 315, sentinelHp: 66, sentinelSpeed: 8.3, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.3 },
      { name: "Celah Lahar Purba", subtitle: "7 Relik · Siluman Belerang (340 HP)", storyIntro: "Aliran magma menyala di tepi celah batu yang dijaga Siluman Belerang.", storyOutro: "Siluman Belerang sirna dan dinding kawah utama menjulang di hadapanmu.", difficultyLabel: "Ch.2 · Lv.7", accentHex: "#f43f5e", skyHex: 0x231210, fogDensity: 0.0128, sunHex: 0xffb880, hemiSkyHex: 0xd16c46, relicTarget: 7, defeatTarget: 15, bossName: "Siluman Belerang", bossVariant: "serpent_demon", bossHp: 340, sentinelHp: 70, sentinelSpeed: 8.5, sentinelChaseRange: 26, sentinelRespawnSec: 6.1 },
      { name: "Bibir Kawah Berapi", subtitle: "8 Relik · Duet Penjaga Kawah (210 HP)", storyIntro: "Imp Bara dan Duet Penjaga Kawah mempertahankan bibir kawah yang bergolak.", storyOutro: "Bibir kawah berhasil dikuasai dan gerbang altar bara kian dekat.", difficultyLabel: "Ch.2 · 2 Boss", accentHex: "#fb923c", skyHex: 0x24130f, fogDensity: 0.0128, sunHex: 0xffba78, hemiSkyHex: 0xd97343, relicTarget: 8, defeatTarget: 16, bossTarget: 2, bossName: "Duet Penjaga Kawah", bossVariant: "demon_guardian", bossVariant2: "forest_giant", bossHp: 210, bossHp2: 215, sentinelHp: 74, sentinelSpeed: 8.6, sentinelChaseRange: 26.5, sentinelRespawnSec: 5.9 },
      { name: "Altar Bara Purba", subtitle: "8 Relik · Naga Kawah Muda (380 HP)", storyIntro: "Naga Kawah Muda melintas di atas altar hangus demi menjaga kebangkitan Kala Raksasa.", storyOutro: "Altar bara tenang sesaat sebelum tanah Puncak Kawah terbelah hebat.", difficultyLabel: "Ch.2 · Lv.9", accentHex: "#ef4444", skyHex: 0x26120e, fogDensity: 0.013, sunHex: 0xffb370, hemiSkyHex: 0xe06d3e, relicTarget: 8, defeatTarget: 17, bossName: "Naga Kawah Muda", bossVariant: "demon_dragon", bossHp: 380, sentinelHp: 78, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 5.7 },
      { name: "Puncak Kawah Kala Raksasa", subtitle: "Aktifkan 3 Katup Kawah & Tumbangkan Kala Raksasa (440 HP)!", storyIntro: "Kala Raksasa mengamuk di Puncak Kawah—aktifkan 3 Katup Kawah untuk meredam panasnya!", storyOutro: "Kala Raksasa tumbang menjadi abu suci dan jalur menuju Chapter 3: Samudra Karang terbuka!", difficultyLabel: "Final Ch.2", accentHex: "#f97316", skyHex: 0x28120d, fogDensity: 0.013, sunHex: 0xffb870, hemiSkyHex: 0xe6723c, relicTarget: 8, defeatTarget: 18, bossName: "Kala Raksasa", bossVariant: "kala_raksasa", bossHp: 440, sealTarget: 3, sealKind: "crater_valve", sealPositions: [{ id: 0, x: 0, z: -26 }, { id: 1, x: 23, z: 16 }, { id: 2, x: -23, z: 16 }], sentinelHp: 82, sentinelSpeed: 8.9, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.6 }
    ]
  ),
  // === CHAPTER 3: SAMUDRA KARANG & PUSARAN BADAI (Lv.1–10 -> Global 21–30) ===
  ..._buildChapterLevels(
    { id: 3, biomeId: "coral_maelstrom", accentHex: "#06b6d4", skyHex: 534315, fogDensity: 0.0128, sunHex: 11268095, hemiSkyHex: 2282478, relicNoun: "Relik Samudra", guardNoun: "Penjaga Karang" },
    [
      { name: "Atol Karang Bercahaya", subtitle: "5 Relik Samudra & Penjaga Terumbu (255 HP)!", storyIntro: "Memasuki Chapter 3! Terumbu karang purba menyala di tengah lautan badai. Kumpulkan 5 Relik Samudra & kalahkan Penjaga Terumbu.", storyOutro: "Atol karang tenang kembali! Arus deras mengalir menuju Lagun Petir.", difficultyLabel: "Ch.3 · Awal", accentHex: "#22d3ee", skyHex: 534572, fogDensity: 0.0124, sunHex: 11926015, hemiSkyHex: 3718648, relicTarget: 5, defeatTarget: 11, bossName: "Penjaga Terumbu", bossVariant: "standard", bossHp: 255, sentinelHp: 62, sentinelSpeed: 7.8, sentinelChaseRange: 24, sentinelRespawnSec: 7.0 },
      { name: "Lagun Ombak Petir", subtitle: "5 Relik & Ular Laut Karang (285 HP)!", storyIntro: "Ular Laut Karang melesat di permukaan lagun dangkal sambil menyemburkan bisa arus!", storyOutro: "Ular Laut karam! Di kejauhan tampak menara karang tersambar kilat.", difficultyLabel: "Ch.3 · Menantang", accentHex: "#06b6d4", skyHex: 468522, fogDensity: 0.0128, sunHex: 10875900, hemiSkyHex: 2282478, relicTarget: 5, defeatTarget: 12, bossName: "Ular Laut Karang", bossVariant: "serpent_demon", bossHp: 285, sentinelHp: 66, sentinelSpeed: 8.0, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.8 },
      { name: "Teras Mutiara Badai", subtitle: "6 Relik & Ksatria Ombak (315 HP)!", storyIntro: "Ksatria Ombak menjaga altar mutiara dengan kilatan badai & serangan cepat.", storyOutro: "Teras Mutiara direbut! Ombak mulai berputar membentuk pusaran besar.", difficultyLabel: "Ch.3 · Sulit", accentHex: "#38bdf8", skyHex: 600112, fogDensity: 0.013, sunHex: 12248829, hemiSkyHex: 3718648, relicTarget: 6, defeatTarget: 13, bossName: "Ksatria Ombak", bossVariant: "demon_guardian", bossHp: 315, sentinelHp: 70, sentinelSpeed: 8.2, sentinelChaseRange: 25, sentinelRespawnSec: 6.6 },
      { name: "Gerbang Karang Kembar", subtitle: "6 Relik & 2x Golem Karang Kembar (200 HP)!", storyIntro: "Dua Golem Karang raksasa menutup terusan menuju jantung pusaran badai!", storyOutro: "Terusan karang terbuka! Angin laut menderu makin kencang.", difficultyLabel: "Ch.3 · 2 Boss", accentHex: "#14b8a6", skyHex: 469546, fogDensity: 0.0132, sunHex: 10089460, hemiSkyHex: 1358774, relicTarget: 6, defeatTarget: 14, bossTarget: 2, bossName: "Golem Karang Kembar", bossVariant: "twin_golem", bossHp: 200, sentinelHp: 74, sentinelSpeed: 8.3, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.4 },
      { name: "Palung Bintang Laut", subtitle: "7 Relik & Penguasa Palung (345 HP)!", storyIntro: "Cahaya bioluminesen menerangi palung dangkal yang dijaga Penguasa Palung!", storyOutro: "Penguasa Palung tumbang! Pusaran badai tampak jelas di cakrawala.", difficultyLabel: "Ch.3 · Ekstrem", accentHex: "#0ea5e9", skyHex: 401706, fogDensity: 0.0135, sunHex: 9693178, hemiSkyHex: 959977, relicTarget: 7, defeatTarget: 15, bossName: "Penguasa Palung", bossVariant: "forest_giant", bossHp: 345, sentinelHp: 78, sentinelSpeed: 8.5, sentinelChaseRange: 26, sentinelRespawnSec: 6.2 },
      { name: "Benteng Arus Deras", subtitle: "7 Relik & Naga Karang Muda (375 HP)!", storyIntro: "Naga Karang Muda menyambar dari atas awan badai menuju benteng terumbu!", storyOutro: "Naga Karang takluk! Suara terompet kerang bergema dari menara tengah.", difficultyLabel: "Ch.3 · Ganas", accentHex: "#22d3ee", skyHex: 467498, fogDensity: 0.0136, sunHex: 11267583, hemiSkyHex: 2282478, relicTarget: 7, defeatTarget: 15, bossName: "Naga Karang", bossVariant: "ice_wyrm", bossHp: 375, sentinelHp: 82, sentinelSpeed: 8.6, sentinelChaseRange: 26.5, sentinelRespawnSec: 6.0 },
      { name: "Cincin Pusaran Timur", subtitle: "7 Relik & Ratu Arus Badai (400 HP)!", storyIntro: "Ratu Arus Badai memanggil bola petir pelacak & pusaran air di sekitar relik samudra.", storyOutro: "Ratu Arus mundur! Jalur menuju inti pusaran badai tinggal selangkah lagi.", difficultyLabel: "Ch.3 · Brutal", accentHex: "#38bdf8", skyHex: 533040, fogDensity: 0.0138, sunHex: 12248829, hemiSkyHex: 3718648, relicTarget: 7, defeatTarget: 16, bossName: "Ratu Arus Badai", bossVariant: "frost_queen", bossHp: 400, sentinelHp: 86, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 5.9 },
      { name: "Kuil Terumbu Tenggelam", subtitle: "8 Relik & 2x Pengawal Samudra (245 HP)!", storyIntro: "Dua Pengawal Samudra menjaga pintu kuil karang yang muncul saat air surut!", storyOutro: "Pintu Kuil Terumbu terbuka lebar! Gelombang raksasa mengumumkan kehadiran Baruna.", difficultyLabel: "Ch.3 · 2 Boss", accentHex: "#06b6d4", skyHex: 402216, fogDensity: 0.014, sunHex: 10875900, hemiSkyHex: 1358774, relicTarget: 8, defeatTarget: 17, bossTarget: 2, bossName: "Duet Pengawal Samudra", bossVariant: "serpent_demon", bossVariant2: "demon_guardian", bossHp: 245, bossHp2: 245, sentinelHp: 90, sentinelSpeed: 8.9, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.7 },
      { name: "Mata Pusaran Badai", subtitle: "8 Relik & Leviathan Badai (445 HP)!", storyIntro: "Leviathan Badai mengawal tahta laut Baruna di tengah pusaran air bercahaya!", storyOutro: "Leviathan Badai tumbang! Sang Penguasa Samudra, Baruna, turun langsung ke arena!", difficultyLabel: "Ch.3 · Kolosal", accentHex: "#0284c7", skyHex: 336424, fogDensity: 0.0142, sunHex: 10417660, hemiSkyHex: 2282478, relicTarget: 8, defeatTarget: 18, bossName: "Leviathan Badai", bossVariant: "ice_wyrm", bossHp: 445, sentinelHp: 94, sentinelSpeed: 9.0, sentinelChaseRange: 28, sentinelRespawnSec: 5.6 },
      { name: "Tahta Samudra Baruna", subtitle: "Boss Final Chapter 3: Baruna (495 HP) + Pusaran Badai & Gelombang Petir!", storyIntro: "Final Chapter 3! Baruna (495 HP), penguasa Samudra Karang & Pusaran Badai bersenjata Trisula Aether, melancarkan pusaran laut, kilat 360°, & badai proyektil!", storyOutro: "Baruna mengakui keberanianmu dan badai laut pun reda! Arus dingin utara membawamu menuju Chapter 4: Antartika / Kutub Es Purba!", difficultyLabel: "Final Ch.3", accentHex: "#06b6d4", skyHex: 336684, fogDensity: 0.0142, sunHex: 11926015, hemiSkyHex: 2282478, relicTarget: 8, defeatTarget: 19, bossName: "Baruna", bossVariant: "baruna", bossHp: 495, sentinelHp: 98, sentinelSpeed: 9.2, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.4 }
    ]
  ),
  // === CHAPTER 4: ANTARTIKA / KUTUB ES PURBA (Lv.1–10 -> Global 31–40) ===
  ..._buildChapterLevels(
    { id: 4, biomeId: "frost_peaks", accentHex: "#38bdf8", skyHex: 792876, fogDensity: 0.0132, sunHex: 14742270, hemiSkyHex: 8246268, relicNoun: "Relik Salju", guardNoun: "Pasukan Gletser" },
    [
      { name: "Gerbang Danau Beku", subtitle: "Es Licin, Api Unggun & Penjaga Gletser (310 HP)!", storyIntro: "Memasuki Chapter 4: Kutub Es Purba! Waspadai danau es licin, gunakan api unggun saat badai salju, dan kalahkan Penjaga Gletser.", storyOutro: "Penjaga Gletser hancur! Jejak raksasa mengarah ke Jurang Yeti Kuno.", difficultyLabel: "Ch.4 · Awal", accentHex: "#38bdf8", skyHex: 792876, fogDensity: 0.0125, sunHex: 14742270, hemiSkyHex: 8246268, relicTarget: 5, defeatTarget: 12, bossName: "Penjaga Gletser", bossVariant: "ice_yeti", bossHp: 310, sentinelHp: 74, sentinelSpeed: 8.0, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.8 },
      { name: "Jurang Yeti Kuno", subtitle: "6 Relik & Yeti Kuno (345 HP) + Badai Salju!", storyIntro: "Yeti Kuno meluncur ganas di atas danau beku sembari melemparkan bongkahan es!", storyOutro: "Yeti Kuno terkapar! Pilar-pilar kristal biru menjulang di lembah berikutnya.", difficultyLabel: "Ch.4 · Menantang", accentHex: "#67e8f9", skyHex: 661032, fogDensity: 0.013, sunHex: 12248829, hemiSkyHex: 3718648, relicTarget: 6, defeatTarget: 13, bossName: "Yeti Kuno", bossVariant: "ice_yeti", bossHp: 345, sentinelHp: 78, sentinelSpeed: 8.2, sentinelChaseRange: 25, sentinelRespawnSec: 6.6 },
      { name: "Lembah Kristal Embun", subtitle: "6 Relik & Penyihir Salju (375 HP)!", storyIntro: "Penyihir Salju menembakkan tombak es beruntun dari balik pilar es pelindung.", storyOutro: "Penyihir Salju tumbang! Badai salju mulai menguat di dataran Antartika.", difficultyLabel: "Ch.4 · Sulit", accentHex: "#7dd3fc", skyHex: 726824, fogDensity: 0.0134, sunHex: 13363966, hemiSkyHex: 6809849, relicTarget: 6, defeatTarget: 14, bossName: "Penyihir Salju", bossVariant: "frost_queen", bossHp: 375, sentinelHp: 82, sentinelSpeed: 8.4, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.4 },
      { name: "Benteng Golem Es Kembar", subtitle: "6 Relik & 2x Golem Kutub Kembar (240 HP)!", storyIntro: "Sepasang Golem Kutub menjaga jalur utara di antara danau es licin!", storyOutro: "Benteng es runtuh! Menara Ratu Badai Salju terlihat di balik kabut beku.", difficultyLabel: "Ch.4 · 2 Boss", accentHex: "#93c5fd", skyHex: 792364, fogDensity: 0.0135, sunHex: 13887742, hemiSkyHex: 8246268, relicTarget: 6, defeatTarget: 15, bossTarget: 2, bossName: "Golem Kutub Kembar", bossVariant: "twin_golem", bossHp: 240, sentinelHp: 86, sentinelSpeed: 8.5, sentinelChaseRange: 26, sentinelRespawnSec: 6.2 },
      { name: "Istana Ratu Badai Salju", subtitle: "7 Relik & Ratu Badai Salju (410 HP)!", storyIntro: "Ratu Badai Salju memanggil angin puyuh es dan proyektil kristal pelacak!", storyOutro: "Mahkota Ratu Badai retak! Raungan Wyrm Es menggema dari gua gletser.", difficultyLabel: "Ch.4 · Ekstrem", accentHex: "#818cf8", skyHex: 922411, fogDensity: 0.0138, sunHex: 13095678, hemiSkyHex: 8490232, relicTarget: 7, defeatTarget: 16, bossName: "Ratu Badai Salju", bossVariant: "frost_queen", bossHp: 410, sentinelHp: 90, sentinelSpeed: 8.7, sentinelChaseRange: 26.5, sentinelRespawnSec: 6.0 },
      { name: "Gua Wyrm Es Purba", subtitle: "7 Relik & Wyrm Es (445 HP) + Napas Gletser!", storyIntro: "Wyrm Es bersisik biru terbang mengitari gua kristal dan menyemburkan napas pembeku!", storyOutro: "Wyrm Es jatuh membelah danau beku! Jalan menuju kutub terdalam terbuka.", difficultyLabel: "Ch.4 · Ganas", accentHex: "#22d3ee", skyHex: 596521, fogDensity: 0.014, sunHex: 10875900, hemiSkyHex: 2282478, relicTarget: 7, defeatTarget: 16, bossName: "Wyrm Es", bossVariant: "ice_wyrm", bossHp: 445, sentinelHp: 94, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 5.8 },
      { name: "Dataran Aurora Beku", subtitle: "7 Relik & Panglima Kutub (475 HP)!", storyIntro: "Di bawah cahaya aurora kutub, Panglima Kutub memimpin pasukan elit es purba.", storyOutro: "Panglima Kutub gugur! Suhu turun drastis mendekati inti gletser.", difficultyLabel: "Ch.4 · Brutal", accentHex: "#60a5fa", skyHex: 660776, fogDensity: 0.0142, sunHex: 13095678, hemiSkyHex: 6333946, relicTarget: 7, defeatTarget: 17, bossName: "Panglima Kutub", bossVariant: "ice_yeti", bossHp: 475, sentinelHp: 98, sentinelSpeed: 9.0, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.7 },
      { name: "Altar Duet Penguasa Beku", subtitle: "8 Relik & Duet Ratu Badai + Wyrm Es (295 HP)!", storyIntro: "Ratu Badai Salju dan Wyrm Es bersatu mempertahankan gerbang tahta gletser!", storyOutro: "Duet Penguasa Beku ditumbangkan! Hanya tersisa gerbang terakhir menuju Sang Hyang Gletser.", difficultyLabel: "Ch.4 · 2 Boss", accentHex: "#38bdf8", skyHex: 725284, fogDensity: 0.0145, sunHex: 14412542, hemiSkyHex: 6333946, relicTarget: 8, defeatTarget: 18, bossTarget: 2, bossName: "Duet Penguasa Beku", bossVariant: "frost_queen", bossVariant2: "ice_wyrm", bossHp: 295, bossHp2: 305, sentinelHp: 102, sentinelSpeed: 9.1, sentinelChaseRange: 28, sentinelRespawnSec: 5.6 },
      { name: "Puncak Badai Antartika", subtitle: "8 Relik & Naga Gletser Kuno (520 HP)!", storyIntro: "Naga Gletser Kuno berpatroli di badai salju pekat sebelum tahta dewa es.", storyOutro: "Naga Gletser tumbang! Aurora terbelah—Sang Hyang Gletser menampakkan wujudnya!", difficultyLabel: "Ch.4 · Kolosal", accentHex: "#0ea5e9", skyHex: 595501, fogDensity: 0.0146, sunHex: 14742270, hemiSkyHex: 3718648, relicTarget: 8, defeatTarget: 19, bossName: "Naga Gletser Kuno", bossVariant: "ice_wyrm", bossHp: 520, sentinelHp: 106, sentinelSpeed: 9.2, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.4 },
      { name: "Tahta Sang Hyang Gletser", subtitle: "Boss Final Chapter 4: Sang Hyang Gletser (575 HP) + Badai Kutub & Napas Es!", storyIntro: "Final Chapter 4! Sang Hyang Gletser (575 HP), penguasa abadi Kutub Es Purba, menggabungkan napas gletser, nova badai salju, & hujan es! Manfaatkan api unggun & perisai untuk menaklukkannya!", storyOutro: "Sang Hyang Gletser takluk dan cahaya aurora membentuk tangga awan menuju Chapter 5 (Final): Gerbang Angkasa & Awan!", difficultyLabel: "Final Ch.4", accentHex: "#38bdf8", skyHex: 660524, fogDensity: 0.0146, sunHex: 15596543, hemiSkyHex: 8246268, relicTarget: 8, defeatTarget: 20, bossName: "Sang Hyang Gletser", bossVariant: "glacier_deity", bossHp: 575, sentinelHp: 112, sentinelSpeed: 9.4, sentinelChaseRange: 29, sentinelRespawnSec: 5.2 }
    ]
  ),
  // === CHAPTER 5: GERBANG ANGKASA & AWAN (Final Chapter Sementara · Lv.1–10 -> Global 41–50) ===
  ..._buildChapterLevels(
    { id: 5, biomeId: "sky_throne", accentHex: "#a855f7", skyHex: 1774134, fogDensity: 0.011, sunHex: 16708551, hemiSkyHex: 12616956, relicNoun: "Relik Aether", guardNoun: "Penjaga Angkasa" },
    [
      { name: "Kepulauan Aether Awal", subtitle: "Pulau Melayang, Pad Angin & Valkyrie Awan (380 HP)!", storyIntro: "Memasuki Chapter 5 (Final): Gerbang Angkasa & Awan! Lintasi jembatan cahaya antar pulau, gunakan Pad Angin vertikal, dan kalahkan Valkyrie Gerbang Awan.", storyOutro: "Gerbang awan terbuka! Jembatan Cahaya Suci membentang di depan.", difficultyLabel: "Ch.5 · Awal", accentHex: "#c084fc", skyHex: 1774134, fogDensity: 0.0105, sunHex: 16708551, hemiSkyHex: 12616956, relicTarget: 5, defeatTarget: 12, bossName: "Valkyrie Gerbang Awan", bossVariant: "aether_valkyrie", bossHp: 380, sentinelHp: 88, sentinelSpeed: 8.4, sentinelChaseRange: 26, sentinelRespawnSec: 6.5 },
      { name: "Jembatan Cahaya Suci", subtitle: "6 Relik & Valkyrie Aether Agung (420 HP)!", storyIntro: "Valkyrie Aether Agung mengawal jaringan jembatan cahaya! Manfaatkan Altar Aether untuk memulihkan Mana.", storyOutro: "Jembatan Cahaya aman! Gugusan awan emas menuntun ke Menara Angin.", difficultyLabel: "Ch.5 · Menantang", accentHex: "#e879f9", skyHex: 2102077, fogDensity: 0.0108, sunHex: 16639626, hemiSkyHex: 15235577, relicTarget: 6, defeatTarget: 14, bossName: "Valkyrie Aether Agung", bossVariant: "aether_valkyrie", bossHp: 420, sentinelHp: 94, sentinelSpeed: 8.6, sentinelChaseRange: 26.5, sentinelRespawnSec: 6.3 },
      { name: "Menara Angin Cakrawala", subtitle: "6 Relik & Pengawal Cakrawala (455 HP)!", storyIntro: "Pengawal Cakrawala melancarkan tombak aether & gelombang petir di antara pulau awan!", storyOutro: "Menara Angin direbut! Awan berkilauan membuka jalur ke Teras Bintang.", difficultyLabel: "Ch.5 · Sulit", accentHex: "#fbbf24", skyHex: 1643059, fogDensity: 0.011, sunHex: 16569165, hemiSkyHex: 3718648, relicTarget: 6, defeatTarget: 15, bossName: "Pengawal Cakrawala", bossVariant: "sky_architect", bossHp: 455, sentinelHp: 98, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 6.1 },
      { name: "Teras Bintang Kembar", subtitle: "7 Relik & 2x Valkyrie Kembar Aether (280 HP)!", storyIntro: "Dua Valkyrie Pelindung Takhta menjaga delapan pulau suci secara bersamaan!", storyOutro: "Kedua Valkyrie tunduk dengan terhormat! Sayap naga langit terlihat di puncak awan.", difficultyLabel: "Ch.5 · 2 Boss", accentHex: "#f472b6", skyHex: 2232120, fogDensity: 0.0112, sunHex: 16361684, hemiSkyHex: 12616956, relicTarget: 7, defeatTarget: 16, bossTarget: 2, bossName: "Valkyrie Kembar Aether", bossVariant: "aether_valkyrie", bossHp: 280, sentinelHp: 104, sentinelSpeed: 9.0, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.9 },
      { name: "Altar Naga Cakrawala", subtitle: "7 Relik & Naga Cakrawala (495 HP)!", storyIntro: "Naga Cakrawala melayang bebas melintasi jurang awan sambil menghujani meteor Aether!", storyOutro: "Naga Cakrawala lenyap menjadi debu bintang! Gerbang Istana Awan semakin dekat.", difficultyLabel: "Ch.5 · Ekstrem", accentHex: "#f59e0b", skyHex: 1708346, fogDensity: 0.0112, sunHex: 16639626, hemiSkyHex: 16498468, relicTarget: 7, defeatTarget: 17, bossName: "Naga Cakrawala", bossVariant: "demon_dragon", bossHp: 495, sentinelHp: 108, sentinelSpeed: 9.1, sentinelChaseRange: 28, sentinelRespawnSec: 5.8 },
      { name: "Pelataran Awan Emas", subtitle: "7 Relik & Panglima Angkasa (530 HP)!", storyIntro: "Panglima Angkasa memimpin pasukan cahaya untuk menguji petualang yang menapaki gerbang tertinggi.", storyOutro: "Pelataran Awan Emas ditaklukkan! Pilar-pilar emas menyala menuju Kuil Arsitek.", difficultyLabel: "Ch.5 · Ganas", accentHex: "#a855f7", skyHex: 1839420, fogDensity: 0.0114, sunHex: 16707722, hemiSkyHex: 14202110, relicTarget: 7, defeatTarget: 17, bossName: "Panglima Angkasa", bossVariant: "aether_valkyrie", bossHp: 530, sentinelHp: 112, sentinelSpeed: 9.2, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.6 },
      { name: "Kuil Arsitek Relik", subtitle: "8 Relik & Arsitek Relik Abadi (565 HP)!", storyIntro: "Arsitek Relik Abadi menguji kelayakanmu dengan gabungan sihir bintang, berkas langit & pusaran Aether!", storyOutro: "Arsitek Relik mengakui tekadmu dan membuka tiga pulau tertinggi sebelum Tahta Garuda!", difficultyLabel: "Ch.5 · Brutal", accentHex: "#c084fc", skyHex: 1444398, fogDensity: 0.0114, sunHex: 16707722, hemiSkyHex: 14202110, relicTarget: 8, defeatTarget: 18, bossName: "Arsitek Relik Abadi", bossVariant: "sky_architect", bossHp: 565, sentinelHp: 116, sentinelSpeed: 9.3, sentinelChaseRange: 29, sentinelRespawnSec: 5.5 },
      { name: "Gerbang Kembar Langit", subtitle: "8 Relik & Duet Arsitek + Valkyrie (355 HP)!", storyIntro: "Arsitek Relik dan Valkyrie Agung berdiri bersama di ambang Gerbang Angkasa!", storyOutro: "Gerbang Kembar Langit terlampaui! Bulu cahaya emas berjatuhan dari langit tertinggi.", difficultyLabel: "Ch.5 · 2 Boss", accentHex: "#f59e0b", skyHex: 1969984, fogDensity: 0.0115, sunHex: 16708551, hemiSkyHex: 16498468, relicTarget: 8, defeatTarget: 19, bossTarget: 2, bossName: "Duet Penjaga Angkasa", bossVariant: "sky_architect", bossVariant2: "aether_valkyrie", bossHp: 355, bossHp2: 345, sentinelHp: 120, sentinelSpeed: 9.4, sentinelChaseRange: 29.5, sentinelRespawnSec: 5.4 },
      { name: "Puncak Awan Keabadian", subtitle: "8 Relik & Naga Aether Agung (610 HP)!", storyIntro: "Naga Aether Agung mengawal perbatasan terakhir sebelum Tahta Garuda Sakti!", storyOutro: "Naga Aether tunduk! Cahaya keemasan menyinari seluruh angkasa—Garuda Sakti telah tiba!", difficultyLabel: "Ch.5 · Kolosal", accentHex: "#fbbf24", skyHex: 1575736, fogDensity: 0.0112, sunHex: 16771266, hemiSkyHex: 16498468, relicTarget: 8, defeatTarget: 20, bossName: "Naga Aether Agung", bossVariant: "demon_dragon", bossHp: 610, sentinelHp: 126, sentinelSpeed: 9.5, sentinelChaseRange: 30, sentinelRespawnSec: 5.2 },
      { name: "Tahta Garuda Sakti", subtitle: "Boss Final Chapter 5: Garuda Sakti (680 HP) · Penjaga Tertinggi Gerbang Angkasa!", storyIntro: "PERTARUNGAN PUNCAK FINAL CHAPTER 5! Garuda Sakti (680 HP), penguasa langit bersayap emas, melesat di udara melancarkan Berkas Langit, Tombak Aether, & Badai Api Emas!", storyOutro: "SELAMAT! Garuda Sakti mengakui keagunganmu dan seluruh Relik Aether di 5 Dunia kembali seimbang! Kamu telah menamatkan seluruh 5 Chapter (50 Level) Ekspedisi Relik 3D!", difficultyLabel: "Final Chapter 5", accentHex: "#fbbf24", skyHex: 1641528, fogDensity: 0.0108, sunHex: 16773558, hemiSkyHex: 16506660, relicTarget: 8, defeatTarget: 22, bossName: "Garuda Sakti", bossVariant: "garuda_sakti", bossHp: 680, sentinelHp: 132, sentinelSpeed: 9.6, sentinelChaseRange: 30.5, sentinelRespawnSec: 5.0 }
    ]
  )
};
var zl = { statusBar: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, topActions: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, joystick: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnAttack: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnSkill1: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnSkill2: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnUlti: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnShield: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnDash: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnJump: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, desktopHeader: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, desktopDock: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true } }, Ti = 10, Wi = 5;
function nu(t) {
  return 80 + (t - 1) * 55;
}
function uh(t) {
  return 50 + (t - 1) * 35;
}
function AL() {
  return { aetherCrystals: 120, characters: { ranger: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, paladin: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, mage: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, dragon_tamer: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, bulwark: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, acrobat: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } } }, pets: { ember_fox: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, frost_owl: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, emerald_wisp: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, shadow_bat: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, baby_dragon: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } } } };
}
function bo(t, e) {
  let a = Sn[t] || Sn.ranger, n = e.level - 1, { skillPower: i, vitality: o, swiftness: s } = e.upgrades;
  return { level: e.level, maxHealth: a.maxHealth + n * 110 + o * 120, moveSpeed: Number((a.moveSpeed * (1 + n * 0.012 + s * 0.032)).toFixed(2)), weaponDamageBonus: Math.floor(s / 2) + (e.level >= 8 ? 1 : 0), attackCooldownMult: Math.max(0.68, 1 - s * 0.055), dashCooldown: Math.max(1.25, 2 * (1 - s * 0.06)), skillCooldown: Math.max(6.8, a.skillCooldown * (1 - i * 0.042 - n * 8e-3)), ultiCooldownSec: Math.max(14, Number((19 - i * 0.7 - n * 0.12).toFixed(1))), skillDamageMult: 1 + i * 0.16 + n * 0.035, ultiDamageMult: 1 + i * 0.18 + n * 0.04, extraDragonSeconds: i * 0.35, extraInvulnSeconds: o * 0.14, orbMagnetRadius: 1.8 + o * 0.75 };
}
function cd(t, e) {
  let a = di[t] || di.ember_fox, n = e.level - 1, { potency: i, haste: o, aura: s } = e.upgrades, l = Math.floor(i * 0.85) + Math.floor(n / 2);
  return { level: e.level, cooldown: Math.max(1.05, a.cooldown * (1 - o * 0.085 - n * 0.015)), damageBonus: l, baseBoltDamage: t === "emerald_wisp" || t === "baby_dragon" ? 3 + l : 2 + l, multiBoltCount: i >= 4 ? 3 : i >= 2 ? 2 : 1, healAmount: 150 + i * 38 + n * 14, vampiricHealPerHit: t === "shadow_bat" ? 32 + i * 11 + n * 4 : 0, manaRegenPerSec: t === "ember_fox" ? 1.5 + s * 0.65 : t === "baby_dragon" ? 1.15 + s * 0.48 : 0.35 + s * 0.15, manaOnCast: t === "emerald_wisp" ? 14 + s * 3 : t === "shadow_bat" ? 5 + s * 2 : t === "baby_dragon" ? 4 + s * 1.5 : 0, skillHasteMult: t === "frost_owl" ? 1 + s * 0.075 : 1, aoeRadius: t === "ember_fox" ? 2.6 + i * 0.35 : t === "baby_dragon" ? 2.45 + i * 0.32 : t === "shadow_bat" ? 2.2 + i * 0.28 : 0, ultiChargeMult: t === "ember_fox" ? 1 + s * 0.08 : t === "baby_dragon" ? 1 + s * 0.075 : t === "shadow_bat" ? 1 + s * 0.055 : 1 + s * 0.03, heroSpeedBonusMult: t === "frost_owl" ? 1 + s * 0.028 : t === "baby_dragon" ? 1 + s * 0.022 : t === "shadow_bat" ? 1 + s * 0.018 : 1 + s * 0.012, comboWindowBonusSec: t === "emerald_wisp" ? s * 0.5 : s * 0.15, chillDurationBonusSec: t === "frost_owl" ? s * 0.55 : 0 };
}
var STARTER_CHARACTER_ID = "ranger";
var STARTER_PET_ID = "ember_fox";
var STARTER_WEAPON_ID = "sword";
var CHARACTER_SHOP_COSTS = {
  ranger: 0,
  paladin: 4800,
  bulwark: 7500,
  acrobat: 10500,
  mage: 15000,
  dragon_tamer: 22000
};
var PET_SHOP_COSTS = {
  ember_fox: 0,
  frost_owl: 4200,
  emerald_wisp: 7800,
  shadow_bat: 13500,
  baby_dragon: 0
};
var WEAPON_SHOP_COSTS = {
  sword: 0,
  bow: 3200,
  hammer: 6400,
  staff: 11500
};
var DUEL_REWARDS = {
  win: { shards: 480, xp: 140, crystals: 65, streakBonus: 60, maxStreakBonus: 240 },
  lose: { shards: 210, xp: 65, crystals: 30, streakBonus: 0, maxStreakBonus: 0 }
};
function getLevelShardRewards(level) {
  let lv = Math.max(1, Math.min(MAX_LEVEL_ID, Math.floor(Number(level) || 1)));
  let chId = Math.floor((lv - 1) / LEVELS_PER_CHAPTER) + 1;
  let chLv = ((lv - 1) % LEVELS_PER_CHAPTER) + 1;
  let chBonus = (chId - 1) * 55;
  let isFinalBossLv = chLv === LEVELS_PER_CHAPTER;
  return {
    relic: 14 + Math.floor((chLv - 1) * 1.6) + (chId - 1) * 4,
    mob: 10 + Math.floor((chLv - 1) * 1.1) + (chId - 1) * 3,
    boss: 85 + chLv * 14 + chBonus + (isFinalBossLv ? 120 : 0),
    seal: 45,
    dragonEgg: 350,
    victoryBase: 85 + chLv * 26 + chBonus * 2 + (isFinalBossLv ? 180 : 0),
    firstClearBonus: 120 + chLv * 24 + chBonus * 2 + (isFinalBossLv ? 260 : 0),
    replayBossBonus: 35 + chLv * 8 + (chId - 1) * 20 + (isFinalBossLv ? 75 : 0),
    coopTeamBonusMult: 1.55,
    coopFullSquadBonusMult: 1.85
  };
}
function formatShards(amount) {
  let n = Number(amount);
  let safe = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  return safe.toLocaleString("id-ID");
}
var EQUIPMENT_SLOTS = [
  { id: "weapon", label: "Senjata / Alat", starterId: "tool_relic_blade" },
  { id: "cloak", label: "Jubah / Mantel", starterId: "cloak_slate_wanderer" },
  { id: "artifact", label: "Artefak Inti", starterId: "core_amber_prism" }
];
var EQUIPMENT_ITEMS = {
  tool_relic_blade: {
    id: "tool_relic_blade",
    slot: "weapon",
    name: "Bilah Penjelajah",
    cost: 0,
    starter: true,
    weaponType: "sword",
    accentHex: "#38bdf8",
    effectText: "+1 Serang · +4% Lari",
    stats: { weaponDamageBonus: 1, moveSpeedMult: 1.04 },
    visual: { weaponGlow: 0x38bdf8, weaponEmissive: 0x0ea5e9 }
  },
  tool_titan_breaker: {
    id: "tool_titan_breaker",
    slot: "weapon",
    name: "Segel Pemecah Titan",
    cost: 4500,
    starter: false,
    weaponType: "hammer",
    accentHex: "#f59e0b",
    effectText: "+3 Serang · +18% Radius Skill",
    stats: { weaponDamageBonus: 3, skillRadiusMult: 1.18 },
    visual: { weaponGlow: 0xfbbf24, weaponEmissive: 0xd97706 }
  },
  tool_astral_conduit: {
    id: "tool_astral_conduit",
    slot: "weapon",
    name: "Konduit Aether Kuno",
    cost: 12000,
    starter: false,
    weaponType: "staff",
    accentHex: "#c084fc",
    effectText: "+1 Serang · -14% CD · +22% Radius",
    stats: { weaponDamageBonus: 1, skillCooldownMult: 0.86, skillRadiusMult: 1.22, interactRangeBonus: 1.2 },
    visual: { weaponGlow: 0xe879f9, weaponEmissive: 0xa855f7 }
  },
  cloak_slate_wanderer: {
    id: "cloak_slate_wanderer",
    slot: "cloak",
    name: "Jubah Batu Kuno",
    cost: 0,
    starter: true,
    accentHex: "#94a3b8",
    effectText: "+5% Lari · +40 HP Maks",
    stats: { moveSpeedMult: 1.05, maxHealthBonus: 40 },
    visual: { cloakColor: 0x334155, accentColor: 0xf59e0b, accentEmissive: 0xb45309 }
  },
  cloak_gale_weaver: {
    id: "cloak_gale_weaver",
    slot: "cloak",
    name: "Mantel Angin Zamrud",
    cost: 3600,
    starter: false,
    accentHex: "#34d399",
    effectText: "+12% Lari · -18% CD Dash",
    stats: { moveSpeedMult: 1.12, dashCooldownMult: 0.82 },
    visual: { cloakColor: 0x065f46, accentColor: 0x34d399, accentEmissive: 0x059669 }
  },
  cloak_gilded_aegis: {
    id: "cloak_gilded_aegis",
    slot: "cloak",
    name: "Mantel Pelindung Emas",
    cost: 9800,
    starter: false,
    accentHex: "#fbbf24",
    effectText: "+140 HP · +80 Perisai · -10% CD",
    stats: { maxHealthBonus: 140, shieldHpBonus: 80, skillCooldownMult: 0.9 },
    visual: { cloakColor: 0x7c2d12, accentColor: 0xfbbf24, accentEmissive: 0xd97706 }
  },
  core_amber_prism: {
    id: "core_amber_prism",
    slot: "artifact",
    name: "Prisma Inti Ambar",
    cost: 0,
    starter: true,
    accentHex: "#fbbf24",
    effectText: "+10% Ulti · +0.6m Magnet Relik",
    stats: { ultiChargeMult: 1.1, orbMagnetBonus: 0.6, interactRangeBonus: 0.5 },
    visual: { crystalColor: 0xfef08a, crystalEmissive: 0xf59e0b, visorColor: 0x38bdf8, visorEmissive: 0x0284c7 }
  },
  core_tempest_eye: {
    id: "core_tempest_eye",
    slot: "artifact",
    name: "Inti Mata Badai",
    cost: 5400,
    starter: false,
    accentHex: "#22d3ee",
    effectText: "-12% CD Skill & Dash · +15% Radius",
    stats: { skillCooldownMult: 0.88, dashCooldownMult: 0.88, skillRadiusMult: 1.15 },
    visual: { crystalColor: 0xa5f3fc, crystalEmissive: 0x06b6d4, visorColor: 0x67e8f9, visorEmissive: 0x0891b2 }
  },
  core_crimson_sun: {
    id: "core_crimson_sun",
    slot: "artifact",
    name: "Inti Surya Gerhana",
    cost: 14500,
    starter: false,
    accentHex: "#fb7185",
    effectText: "+24% Skill · +1 Serang · +25% Ulti",
    stats: { skillDamageBonus: 0.24, weaponDamageBonus: 1, ultiChargeMult: 1.25 },
    visual: { crystalColor: 0xfecdd3, crystalEmissive: 0xf43f5e, visorColor: 0xfda4af, visorEmissive: 0xe11d48 }
  }
};
var EQUIPMENT_ITEMS_BY_SLOT = {
  weapon: ["tool_relic_blade", "tool_titan_breaker", "tool_astral_conduit"],
  cloak: ["cloak_slate_wanderer", "cloak_gale_weaver", "cloak_gilded_aegis"],
  artifact: ["core_amber_prism", "core_tempest_eye", "core_crimson_sun"]
};
var SHOP_PASSIVES = [
  {
    id: "swift_steps",
    name: "Langkah Gesit",
    maxLevel: 3,
    costs: [2200, 5800, 12500],
    accentHex: "#34d399",
    effectText: "+5% Lari & -6% CD Dash / Lv"
  },
  {
    id: "arcane_flow",
    name: "Aliran Rune",
    maxLevel: 3,
    costs: [2800, 7200, 15000],
    accentHex: "#38bdf8",
    effectText: "-7% CD & +7% Radius Skill / Lv"
  },
  {
    id: "shard_resonance",
    name: "Resonansi Relik",
    maxLevel: 3,
    costs: [2500, 6400, 13500],
    accentHex: "#fbbf24",
    effectText: "+8% Ulti & +15% Diamond / Lv"
  }
];
function createDefaultArmory() {
  return {
    relicShards: 0,
    dragonEggState: "none",
    ownedCharacters: [STARTER_CHARACTER_ID],
    ownedPets: [STARTER_PET_ID],
    ownedWeapons: [STARTER_WEAPON_ID],
    selectedCharacter: STARTER_CHARACTER_ID,
    selectedPet: STARTER_PET_ID,
    equippedWeapon: STARTER_WEAPON_ID,
    ownedItems: ["tool_relic_blade", "cloak_slate_wanderer", "core_amber_prism"],
    equipped: {
      weapon: "tool_relic_blade",
      cloak: "cloak_slate_wanderer",
      artifact: "core_amber_prism"
    },
    passives: {
      swift_steps: 0,
      arcane_flow: 0,
      shard_resonance: 0
    }
  };
}
function getShopPassiveCost(passiveId, currentLevel) {
  let item = SHOP_PASSIVES.find((p) => p.id === passiveId);
  if (!item || currentLevel >= item.maxLevel) return null;
  return item.costs[Math.max(0, currentLevel)] ?? item.costs[item.costs.length - 1];
}
function getEquipmentModifiers(equipped, passives) {
  let eq = equipped || {};
  let ps = passives || {};
  let wItem = EQUIPMENT_ITEMS[eq.weapon] || EQUIPMENT_ITEMS.tool_relic_blade;
  let cItem = EQUIPMENT_ITEMS[eq.cloak] || EQUIPMENT_ITEMS.cloak_slate_wanderer;
  let aItem = EQUIPMENT_ITEMS[eq.artifact] || EQUIPMENT_ITEMS.core_amber_prism;
  let items = [wItem, cItem, aItem];
  let maxHealthBonus = 0, shieldHpBonus = 0, weaponDamageBonus = 0, moveSpeedMult = 1, dashCooldownMult = 1, skillCooldownMult = 1, skillDamageBonus = 0, skillRadiusMult = 1, ultiChargeMult = 1, orbMagnetBonus = 0, interactRangeBonus = 0;
  for (let i = 0; i < items.length; i++) {
    let st = items[i].stats || {};
    if (st.maxHealthBonus) maxHealthBonus += st.maxHealthBonus;
    if (st.shieldHpBonus) shieldHpBonus += st.shieldHpBonus;
    if (st.weaponDamageBonus) weaponDamageBonus += st.weaponDamageBonus;
    if (st.moveSpeedMult) moveSpeedMult *= st.moveSpeedMult;
    if (st.dashCooldownMult) dashCooldownMult *= st.dashCooldownMult;
    if (st.skillCooldownMult) skillCooldownMult *= st.skillCooldownMult;
    if (st.skillDamageBonus) skillDamageBonus += st.skillDamageBonus;
    if (st.skillRadiusMult) skillRadiusMult *= st.skillRadiusMult;
    if (st.ultiChargeMult) ultiChargeMult *= st.ultiChargeMult;
    if (st.orbMagnetBonus) orbMagnetBonus += st.orbMagnetBonus;
    if (st.interactRangeBonus) interactRangeBonus += st.interactRangeBonus;
  }
  let swiftLv = Math.max(0, Math.min(3, Number(ps.swift_steps) || 0));
  let flowLv = Math.max(0, Math.min(3, Number(ps.arcane_flow) || 0));
  let resLv = Math.max(0, Math.min(3, Number(ps.shard_resonance) || 0));
  moveSpeedMult *= 1 + swiftLv * 0.05;
  dashCooldownMult *= Math.max(0.7, 1 - swiftLv * 0.06);
  skillCooldownMult *= Math.max(0.7, 1 - flowLv * 0.07);
  skillRadiusMult *= 1 + flowLv * 0.07;
  ultiChargeMult *= 1 + resLv * 0.08;
  ultiChargeMult = Math.min(1.38, ultiChargeMult);
  let shardBonusMult = 1 + resLv * 0.15;
  return {
    weaponItem: wItem,
    cloakItem: cItem,
    artifactItem: aItem,
    maxHealthBonus,
    shieldHpBonus,
    weaponDamageBonus,
    moveSpeedMult: Number(moveSpeedMult.toFixed(3)),
    dashCooldownMult: Number(dashCooldownMult.toFixed(3)),
    skillCooldownMult: Number(skillCooldownMult.toFixed(3)),
    skillDamageBonus: Number(skillDamageBonus.toFixed(3)),
    skillRadiusMult: Number(skillRadiusMult.toFixed(3)),
    ultiChargeMult: Number(ultiChargeMult.toFixed(3)),
    orbMagnetBonus: Number(orbMagnetBonus.toFixed(2)),
    interactRangeBonus: Number(interactRangeBonus.toFixed(2)),
    shardBonusMult: Number(shardBonusMult.toFixed(3)),
    visuals: {
      weaponId: wItem.id,
      cloakId: cItem.id,
      artifactId: aItem.id,
      weaponGlow: wItem.visual.weaponGlow,
      weaponEmissive: wItem.visual.weaponEmissive,
      cloakColor: cItem.visual.cloakColor,
      accentColor: cItem.visual.accentColor,
      accentEmissive: cItem.visual.accentEmissive,
      crystalColor: aItem.visual.crystalColor,
      crystalEmissive: aItem.visual.crystalEmissive,
      visorColor: aItem.visual.visorColor,
      visorEmissive: aItem.visual.visorEmissive
    }
  };
}
var PUBLIC_GAME_URL = "https://syxptraa.github.io/ekspedisi-relik-3d/";
var COOP_ROLES = {
  vanguard: {
    id: "vanguard",
    label: "Benteng & Segel",
    shortLabel: "Benteng",
    accentHex: "#f59e0b",
    shortBonus: "+18% Perisai · Segel +30% cepat",
    tacticalTip: "Tahan garis depan, pancing bos, dan nyalakan segel arena lebih cepat.",
    shieldDurMult: 1.18,
    sealChargeMult: 1.3,
    moveSpeedMult: 1.0,
    manaRegenBonus: 0,
    skillRadiusMult: 1.0
  },
  skirmisher: {
    id: "skirmisher",
    label: "Pelari Relik & Lincah",
    shortLabel: "Lincah",
    accentHex: "#10b981",
    shortBonus: "+8% Gerak · Segel +12% cepat",
    tacticalTip: "Rebut relik jauh, hindari serangan area, dan kejar celah bos.",
    shieldDurMult: 1.0,
    sealChargeMult: 1.12,
    moveSpeedMult: 1.08,
    manaRegenBonus: 0,
    skillRadiusMult: 1.0
  },
  controller: {
    id: "controller",
    label: "Pengendali Area",
    shortLabel: "Area",
    accentHex: "#e11d48",
    shortBonus: "+12% Radius Skill · +20% Mana",
    tacticalTip: "Sapukan kerumunan penjaga & bantu kendalikan ruang arena tim.",
    shieldDurMult: 1.0,
    sealChargeMult: 1.0,
    moveSpeedMult: 1.0,
    manaRegenBonus: 0.2,
    skillRadiusMult: 1.12
  }
};
var HERO_COOP_ROLE_MAP = {
  paladin: "vanguard",
  bulwark: "vanguard",
  ranger: "skirmisher",
  acrobat: "skirmisher",
  mage: "controller",
  dragon_tamer: "controller"
};
function getHeroCoopRole(characterId) {
  let roleId = HERO_COOP_ROLE_MAP[characterId] || "skirmisher";
  return COOP_ROLES[roleId] || COOP_ROLES.skirmisher;
}
var DAILY_MISSION_TEMPLATES = [
  {
    id: "daily_boss_clear",
    title: "Tumbangkan Boss / Selesaikan Level",
    desc: "Kalahkan 1 Boss atau selesaikan 1 level di mode Solo maupun Co-op.",
    target: 1,
    rewardShards: 550,
    rewardCrystals: 80,
    events: ["boss_defeated", "level_clear"]
  },
  {
    id: "daily_mabar_session",
    title: "Aksi Mabar Co-op / Duel 1v1",
    desc: "Selesaikan 1 sesi Co-op 3P atau 1 ronde Duel 1 vs 1 bersama teman (Bonus Diamond terbesar!).",
    target: 1,
    rewardShards: 950,
    rewardCrystals: 120,
    events: ["coop_clear", "duel_played"]
  },
  {
    id: "daily_relic_gear",
    title: "Pemburu Relik & Loadout",
    desc: "Kumpulkan 4 Relik Kuno, pasang Equipment, atau tetaskan/ganti Pet.",
    target: 4,
    rewardShards: 420,
    rewardCrystals: 65,
    events: ["relic_collected", "gear_action"]
  }
];
var ACHIEVEMENT_BADGES = [
  {
    id: "speed_runner",
    title: "Penakluk Cepat",
    desc: "Selesaikan 1 level di bawah 02:30",
    accentHex: "#38bdf8"
  },
  {
    id: "boss_slayer",
    title: "Pemburu Boss",
    desc: "Kalahkan total 3 Boss",
    accentHex: "#f43f5e"
  },
  {
    id: "duel_champ",
    title: "Juara Duel",
    desc: "Menangkan minimal 1 Duel 1 vs 1",
    accentHex: "#fbbf24"
  },
  {
    id: "coop_ally",
    title: "Pejuang Co-op",
    desc: "Selesaikan minimal 1 Level Co-op",
    accentHex: "#22d3ee"
  },
  {
    id: "dragon_tamer_badge",
    title: "Pawang Naga",
    desc: "Tetaskan Telur Naga menjadi Naga Kecil",
    accentHex: "#f97316"
  },
  {
    id: "relic_collector",
    title: "Kolektor Relik",
    desc: "Selesaikan 4 Level atau miliki 3 Pet",
    accentHex: "#34d399"
  },
  {
    id: "chapter_conqueror",
    title: "Penakluk Chapter",
    desc: "Tuntaskan Boss Level 10 di minimal 1 Chapter",
    accentHex: "#f59e0b"
  },
  {
    id: "sky_legend",
    title: "Legenda 5 Dunia",
    desc: "Taklukkan Garuda Sakti di Final Chapter 5",
    accentHex: "#a855f7"
  }
];
function formatSummaryTime(sec) {
  let s = Math.max(0, Math.floor(Number(sec) || 0));
  let m = Math.floor(s / 60);
  let r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function buildMatchSummaryShareText({
  mode = "solo",
  levelId = 1,
  levelName = "",
  elapsedSeconds = 0,
  defeatedCount = 0,
  bossDefeatedCount = 0,
  heroName = "Kael",
  roleLabel = "",
  earnedShards = 0,
  roomCode = "",
  duelWinnerName = "",
  duelLoserName = "",
  duelRound = 1,
  duelScoreText = "",
  duelIWon = false,
  isNewRecord = false
} = {}) {
  let cleanCode = typeof roomCode === "string" ? roomCode.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) : "";
  let inviteMode = mode === "duel1v1" ? "duel1v1" : "coop3";
  let link = cleanCode ? `${PUBLIC_GAME_URL}?room=${cleanCode}&mode=${inviteMode}` : PUBLIC_GAME_URL;
  if (mode === "duel1v1") {
    let header = duelIWon ? "MENANG DUEL 1v1 · Ekspedisi Relik 3D" : "HASIL DUEL 1v1 · Ekspedisi Relik 3D";
    let lines = [
      header,
      `Pemenang: ${duelWinnerName || "Petualang"} vs ${duelLoserName || "Lawan"} (Ronde ${duelRound})`,
      duelScoreText ? `Skor: ${duelScoreText}` : "",
      `Hero: ${heroName} · Hadiah: +${formatShards(earnedShards)} Diamond`,
      `Ayo tanding ulang: ${link}`
    ].filter(Boolean);
    return lines.join("\n");
  }
  let modeLabel = mode === "coop3" ? "Co-op 3P" : "Solo";
  let lvLabel = formatLevelShortLabel(levelId);
  let lines = [
    `${modeLabel} SELESAI · Ekspedisi Relik 3D`,
    `${lvLabel}${levelName ? ` (${levelName})` : ""}${isNewRecord ? " · REKOR BARU!" : ""}`,
    `Waktu: ${formatSummaryTime(elapsedSeconds)} · Penjaga: ${defeatedCount} · Boss: ${bossDefeatedCount}`,
    `Hero: ${heroName}${roleLabel ? ` (${roleLabel})` : ""} · +${formatShards(earnedShards)} Diamond`,
    `Main bareng: ${link}`
  ];
  return lines.join("\n");
}
var QUEST_PHASES = {
  ENTER_ZONE: "enter_zone",
  EXPLORE_RELICS: "explore_relics",
  ACTIVATE_SEALS: "activate_seals",
  DEFEAT_BOSS: "defeat_boss",
  CLAIM_EGG: "claim_egg",
  ENTER_PORTAL: "enter_portal",
  VICTORY: "victory",
  GAMEOVER: "gameover",
  DUEL: "duel"
};
var QUEST_PHASE_META = {
  enter_zone: { label: "Masuk Zona", accentHex: "#38bdf8" },
  explore_relics: { label: "Jelajah & Relik", accentHex: "#34d399" },
  activate_seals: { label: "Nyalakan 4 Segel", accentHex: "#38bdf8" },
  defeat_boss: { label: "Hadapi Bos", accentHex: "#f43f5e" },
  claim_egg: { label: "Ambil Telur Naga", accentHex: "#fbbf24" },
  enter_portal: { label: "Gerbang Suci", accentHex: "#f59e0b" },
  victory: { label: "Ekspedisi Selesai", accentHex: "#34d399" },
  gameover: { label: "Ekspedisi Gugur", accentHex: "#f43f5e" },
  duel: { label: "Duel 1 vs 1", accentHex: "#fbbf24" }
};
var STORY_BEATS = {
  enter_lv_1: { tag: "Reruntuhan", text: "Gerbang kuil terbuka — ikuti tugu cahaya & ambil Relik!", accentHex: "#38bdf8" },
  enter_lv_2: { tag: "Kuil Kuno", text: "Pilar reruntuhan bergetar — waspadai penjaga relik!", accentHex: "#38bdf8" },
  enter_lv_3: { tag: "Altar Lembah", text: "Penjaga elit menjaga altar — rebut Relik & kalahkan!", accentHex: "#fbbf24" },
  enter_lv_4: { tag: "Kuil Es", text: "Reruntuhan membeku — jaga jarak & nyalakan pos jalur!", accentHex: "#7dd3fc" },
  enter_lv_5: { tag: "Badai Es", text: "Kabut menutup kuil — ikuti cahaya pos menuju Relik!", accentHex: "#7dd3fc" },
  enter_lv_6: { tag: "Pilar Kristal", text: "Dua penjaga kuno menanti di ujung jalur reruntuhan!", accentHex: "#38bdf8" },
  enter_lv_7: { tag: "Kuil Langit", text: "Tapaki jembatan cahaya — waspadai celah awan!", accentHex: "#c084fc" },
  enter_lv_8: { tag: "Pulau Aether", text: "Relik langit memanggil — buka jalur menuju puncak!", accentHex: "#c084fc" },
  enter_lv_9: { tag: "Gerbang Takhta", text: "Tembus pengawal kuil terakhir sebelum Puncak Naga!", accentHex: "#f59e0b" },
  enter_lv_10: { tag: "Ch.1 · Lv.10", text: "Nyalakan 4 Segel sisi untuk menjatuhkan Naga Langit Reruntuhan!", accentHex: "#f43f5e" },
  enter_lv_11: { tag: "Ch.2 · Lv.1", text: "Tanah basalt gelap membara — waspadai lompatan Imp Bara!", accentHex: "#fb923c" },
  enter_lv_12: { tag: "Ch.2 · Lv.2", text: "Golem Kawah berpatroli di antara akar hangus — hindari hantamannya!", accentHex: "#f59e0b" },
  enter_lv_13: { tag: "Ch.2 · Lv.3", text: "Pilar hangus menuntun jalur abu — rebut Relik Kawah!", accentHex: "#f97316" },
  enter_lv_14: { tag: "Ch.2 · Lv.4", text: "Dua Golem Kawah bangkit dari retakan bara — jaga jarak serang!", accentHex: "#fb923c" },
  enter_lv_15: { tag: "Ch.2 · Lv.5", text: "Lereng obsidian memanas — gunakan Dash saat tanda merah muncul!", accentHex: "#f97316" },
  enter_lv_16: { tag: "Ch.2 · Lv.6", text: "Kuil akar belerang bergetar — tumbangkan Titan Akar Kawah!", accentHex: "#eab308" },
  enter_lv_17: { tag: "Ch.2 · Lv.7", text: "Aliran magma menyala di celah lahar — waspadai semburan musuh!", accentHex: "#f43f5e" },
  enter_lv_18: { tag: "Ch.2 · Lv.8", text: "Bibir kawah bergolak — hadapi Duet Penjaga Kawah!", accentHex: "#fb923c" },
  enter_lv_19: { tag: "Ch.2 · Lv.9", text: "Altar bara purba terbuka — kalahkan pengawal terakhir sebelum puncak!", accentHex: "#ef4444" },
  enter_lv_20: { tag: "Ch.2 · Lv.10", text: "Aktifkan 3 Katup Kawah untuk meredam panas Kala Raksasa!", accentHex: "#f97316" },
  enter_lv_30: { tag: "Ch.3 · Lv.10", text: "Pusaran Samudra terbuka — taklukkan Baruna!", accentHex: "#06b6d4" },
  enter_lv_40: { tag: "Ch.4 · Lv.10", text: "Kutub Es Purba membeku — hadapi Sang Hyang Gletser!", accentHex: "#38bdf8" },
  enter_lv_50: { tag: "Ch.5 · Final", text: "Gerbang Angkasa terbuka — taklukkan Garuda Sakti!", accentHex: "#f59e0b" },
  checkpoint_1: { tag: "Pos Gerbang", text: "Pos ekspedisi aktif — jalur menuju relik terhubung!", accentHex: "#34d399" },
  checkpoint_2: { tag: "Pos Tengah", text: "Pos jalur menyala — altar penjaga makin dekat!", accentHex: "#34d399" },
  checkpoint_sanctum: { tag: "Pos Altar", text: "Pos altar aktif! Siap hadapi penjaga utama!", accentHex: "#fbbf24" },
  lv10_seal_1: { tag: "Segel 1/4", text: "Segel pertama menyala! Lanjut ke sisi berikutnya.", accentHex: "#38bdf8" },
  lv10_seal_2: { tag: "Segel 2/4", text: "Dua segel aktif — perisai Naga mulai retak!", accentHex: "#38bdf8" },
  lv10_seal_3: { tag: "Segel 3/4", text: "Tiga segel menyala! Satu segel lagi!", accentHex: "#f59e0b" },
  lv10_seal_4: { tag: "4/4 Segel", text: "Semua segel aktif! Serang Naga Langit Reruntuhan sekarang!", accentHex: "#fbbf24" },
  lv20_valve_1: { tag: "Katup 1/3", text: "Katup Kawah 1 terbuka — uap panas mulai mereda!", accentHex: "#22d3ee" },
  lv20_valve_2: { tag: "Katup 2/3", text: "Dua katup aktif — zirah panas Kala Raksasa retak!", accentHex: "#38bdf8" },
  lv20_valve_3: { tag: "3/3 Katup", text: "Panas kawah reda! Serang Kala Raksasa sekarang!", accentHex: "#fbbf24" },
  lv20_kala_down: { tag: "Kala Tumbang", text: "Kala Raksasa tumbang! Masuki Gerbang Suci!", accentHex: "#34d399" },
  boss_down: { tag: "Bos Tumbang", text: "Penjaga utama tumbang! Tuntaskan sisa misi.", accentHex: "#34d399" },
  lv10_dragon_sealed: { tag: "Naga Tersegel", text: "Naga Langit Reruntuhan tersegel! Ambil Telur Naga di tengah!", accentHex: "#fbbf24" },
  dragon_egg_claimed: { tag: "Telur Naga", text: "Telur Naga diraih! Masuk Gerbang & tetaskan Pet!", accentHex: "#fbbf24" },
  baby_dragon_hatched: { tag: "Naga Kecil", text: "Telur menetas! Naga Kecil siap menemani ekspedisi!", accentHex: "#f97316" },
  portal_awakened: { tag: "Gerbang Suci", text: "Gerbang suci terbuka! Masuk untuk lanjut tahap.", accentHex: "#f59e0b" }
};
function getQuickStartTip(levelId = 1, isDuel = false) {
  if (isDuel) return "Kalahkan Lawan";
  let lv = Math.max(1, Math.min(MAX_LEVEL_ID, Number(levelId) || 1));
  let cfg = cn[lv] || cn[1];
  if (cfg.sealKind === "crater_valve") return "Aktifkan 3 Katup";
  if (lv === 10 || (cfg.sealTarget || 0) > 0) return "Nyalakan 4 Segel";
  if (cfg.biomeId === "mist_crater") return "Dash Hindari Bara";
  if (cfg.biomeId === "coral_maelstrom") return "Hindari Pusaran";
  if (cfg.biomeId === "frost_peaks") return "Jaga Hangat Api";
  if (cfg.biomeId === "sky_throne") return "Jaga Langkah Awan";
  if (lv <= 2) return "Ambil Relik";
  if (cfg.hasBoss) return "Dash Hindari Merah";
  return "Ambil Relik";
}
function getBossTacticalCue(skillKind = "", ctx = {}) {
  let shieldReady = Boolean(ctx.shieldReady);
  let ultiReady = Boolean(ctx.ultiReady);
  let sk = String(skillKind || "");
  if (sk === "stagger_open") {
    return ultiReady
      ? { tag: "BOS TERBUKA", text: "Gunakan Ulti Sekarang!", accentHex: "#fbbf24" }
      : { tag: "BOS TERBUKA", text: "Serang Skill Penuh!", accentHex: "#34d399" };
  }
  if (sk === "seal_locked") {
    return { tag: "PERISAI NAGA", text: "Nyalakan 4 Segel", accentHex: "#38bdf8" };
  }
  if (sk === "valve_locked") {
    return { tag: "PANAS KAWAH", text: "Aktifkan 3 Katup", accentHex: "#22d3ee" };
  }
  if (sk === "enrage") {
    return { tag: "FASE MURKA", text: "Siapkan Dash & Perisai", accentHex: "#f43f5e" };
  }
  if (sk === "dragon_takeoff" || sk === "dragon_swoop_tg") {
    return { tag: "TUKIKAN BOS", text: "Dash Keluar Jalur", accentHex: "#f97316" };
  }
  if (sk === "ember_jet") {
    return shieldReady
      ? { tag: "SEMBURAN BARA", text: "Tahan Perisai / Dash", accentHex: "#f97316" }
      : { tag: "SEMBURAN BARA", text: "Dash Samping Jalur", accentHex: "#fb923c" };
  }
  if (sk === "charge" || sk === "dash_slash" || sk === "earth_fissure" || sk === "root_quake") {
    return { tag: "RETAKAN LANTAI", text: "Dash Samping Jalur", accentHex: "#fb923c" };
  }
  if (sk === "slam" || sk === "inferno_ring" || sk === "shock_nova" || sk === "blizzard_nova") {
    return shieldReady
      ? { tag: "HENTAKAN 3D", text: "Perisai / Lompat Ring", accentHex: "#fbbf24" }
      : { tag: "HENTAKAN 3D", text: "Lompat / Dash Ring", accentHex: "#f97316" };
  }
  if (sk === "abyss_vortex" || sk === "sky_beam" || sk === "meteor") {
    return { tag: "ZONA BAHAYA", text: "Dash Keluar Lingkaran", accentHex: "#f43f5e" };
  }
  if (sk === "glacial_breath" || sk === "aether_spear" || sk === "flame_spiral" || sk === "venom_barrage" || sk === "fan" || sk === "homing_spark") {
    return shieldReady
      ? { tag: "PROYEKTIL BOS", text: "Tahan Pakai Perisai", accentHex: "#fbbf24" }
      : { tag: "PROYEKTIL BOS", text: "Dash Samping Cepat", accentHex: "#38bdf8" };
  }
  return { tag: "WASPA BOS", text: "Dash Hindari Merah", accentHex: "#f43f5e" };
}
function getStoryBeatText(beatId, ctx = {}) {
  if (beatId && STORY_BEATS[beatId]) {
    let base = STORY_BEATS[beatId];
    return { id: beatId, tag: base.tag, text: base.text, accentHex: base.accentHex };
  }
  let lv = Math.max(1, Math.min(MAX_LEVEL_ID, Number(ctx.levelId) || 1));
  let cfg = cn[lv] || cn[1];
  if (beatId && beatId.startsWith("enter_lv_")) {
    return {
      id: beatId,
      tag: cfg.chapterLabel || formatLevelShortLabel(lv),
      text: `${cfg.name} — ikuti tugu & rebut Relik!`,
      accentHex: cfg.accentHex || "#38bdf8"
    };
  }
  return {
    id: beatId || "story_default",
    tag: ctx.tag || "Ekspedisi",
    text: ctx.text || "Lanjut menuju Gerbang Suci!",
    accentHex: ctx.accentHex || "#38bdf8"
  };
}
function computeQuestMachineState(ctx = {}) {
  let status = ctx.status || "playing";
  let matchMode = ctx.matchMode || "coop3";
  if (ctx.coopMode === "online" && matchMode === "duel1v1") {
    let done = status === "duel_result";
    return {
      phase: QUEST_PHASES.DUEL,
      phaseLabel: QUEST_PHASE_META.duel.label,
      accentHex: QUEST_PHASE_META.duel.accentHex,
      headline: done ? "Ronde Duel 1 vs 1 selesai!" : "Kalahkan lawan di Arena Duel 1 vs 1",
      steps: [{ id: "duel", label: "Kalahkan Lawan di Arena Duel 1 vs 1", current: done ? 1 : 0, target: 1, done, status: done ? "done" : "active" }],
      completedRequired: done ? 1 : 0,
      totalRequired: 1,
      portalReady: false
    };
  }
  let levelId = Math.max(1, Math.min(MAX_LEVEL_ID, Number(ctx.levelId) || 1));
  let lv = cn[levelId] || cn[1];
  let relics = Math.max(0, Number(ctx.relicsCollected) || 0);
  let defeats = Math.max(0, Number(ctx.defeatedCount) || 0);
  let bossDefeats = Math.max(0, Number(ctx.bossDefeatedCount) || 0);
  let sealsLit = Math.max(0, Number(ctx.sealsLit) || 0);
  let sealTarget = Math.max(0, Number(lv.sealTarget) || 0);
  let hasBoss = Boolean(lv.hasBoss);
  let bossTarget = hasBoss ? Math.max(1, Number(lv.bossTarget) || 1) : 0;
  let hasEgg = Boolean(lv.hasDragonEgg);
  let eggCollected = Boolean(ctx.dragonEggCollected);
  let cpReached = Math.max(0, Number(ctx.checkpointsReachedCount) || 0);
  let cpTotal = Math.max(0, Number(ctx.checkpointTotal) || 0);
  let switchOn = Boolean(ctx.runeSwitchActivated);

  let isValveLevel = lv.sealKind === "crater_valve";
  let relicsDone = relics >= lv.relicTarget;
  let defeatsDone = defeats >= lv.defeatTarget;
  let sealsDone = sealTarget <= 0 || sealsLit >= sealTarget;
  let bossDone = !hasBoss || bossDefeats >= bossTarget;
  let eggDone = !hasEgg || eggCollected;
  let portalReady = Boolean(ctx.portalAwakened) || (relicsDone && defeatsDone && sealsDone && bossDone && eggDone);
  let victoryDone = status === "victory";

  let phase = QUEST_PHASES.EXPLORE_RELICS;
  let headline = `Kumpulkan Relik (${Math.min(relics, lv.relicTarget)}/${lv.relicTarget}) & taklukkan Penjaga`;
  if (status === "victory") {
    phase = QUEST_PHASES.VICTORY;
    headline = `${lv.chapterLabel} tuntas! Siap menuju tahap berikutnya.`;
  } else if (status === "gameover") {
    phase = QUEST_PHASES.GAMEOVER;
    headline = "Ekspedisi terhenti — tingkatkan perlengkapan & coba lagi.";
  } else if (portalReady) {
    phase = QUEST_PHASES.ENTER_PORTAL;
    headline = "Gerbang Suci terbuka! Masuki gerbang di pusat area.";
  } else if (hasEgg && bossDone && !eggDone) {
    phase = QUEST_PHASES.CLAIM_EGG;
    headline = "Ambil Telur Naga di tengah arena!";
  } else if (sealTarget > 0 && !sealsDone) {
    phase = QUEST_PHASES.ACTIVATE_SEALS;
    headline = isValveLevel
      ? `Aktifkan Katup Kawah (${Math.min(sealsLit, sealTarget)}/${sealTarget})!`
      : `Nyalakan Penyegel Sisi Arena (${Math.min(sealsLit, sealTarget)}/${sealTarget})!`;
  } else if (hasBoss && !bossDone && (relicsDone || sealTarget > 0)) {
    phase = QUEST_PHASES.DEFEAT_BOSS;
    headline = sealTarget > 0
      ? (isValveLevel ? `Serang ${lv.bossName || "Kala Raksasa"} sekarang!` : `Segel ${lv.bossName || "Naga Iblis"} sekarang!`)
      : `Kalahkan ${lv.bossName || "Boss Penjaga"} (${bossDefeats}/${bossTarget})!`;
  } else if (cpTotal > 0 && cpReached === 0 && relics === 0 && defeats === 0) {
    phase = QUEST_PHASES.ENTER_ZONE;
    headline = "Ikuti tugu cahaya menuju Pos Ekspedisi & Relik pertama";
  }

  let steps = [
    {
      id: "relics",
      label: "Kumpulkan Relik Kuno",
      current: Math.min(relics, lv.relicTarget),
      target: lv.relicTarget,
      done: relicsDone,
      status: relicsDone ? "done" : phase === QUEST_PHASES.EXPLORE_RELICS || phase === QUEST_PHASES.ENTER_ZONE ? "active" : "pending"
    },
    {
      id: "defeats",
      label: "Kalahkan Penjaga",
      current: Math.min(defeats, lv.defeatTarget),
      target: lv.defeatTarget,
      done: defeatsDone,
      status: defeatsDone ? "done" : phase === QUEST_PHASES.EXPLORE_RELICS ? "active" : "pending"
    }
  ];
  if (cpTotal > 0) {
    steps.push({
      id: "checkpoints",
      label: "Pos Jalur Ekspedisi (Opsional)",
      current: Math.min(cpReached, cpTotal),
      target: cpTotal,
      done: cpReached >= cpTotal,
      optional: true,
      status: cpReached >= cpTotal ? "done" : phase === QUEST_PHASES.ENTER_ZONE ? "active" : "pending"
    });
  }
  if (sealTarget > 0) {
    steps.push({
      id: "seals",
      label: isValveLevel ? `Aktifkan ${sealTarget} Katup Kawah` : `Nyalakan ${sealTarget} Penyegel Naga`,
      current: Math.min(sealsLit, sealTarget),
      target: sealTarget,
      done: sealsDone,
      status: sealsDone ? "done" : phase === QUEST_PHASES.ACTIVATE_SEALS ? "active" : "pending"
    });
  }
  steps.push({
    id: "switch",
    label: "Sakelar Segel Kuno (Opsional)",
    current: switchOn ? 1 : 0,
    target: 1,
    done: switchOn,
    optional: true,
    status: switchOn ? "done" : "pending"
  });
  if (hasBoss) {
    steps.push({
      id: "boss",
      label: sealTarget > 0 && !isValveLevel ? `Segel ${lv.bossName || "Naga Iblis"}` : `Kalahkan ${lv.bossName || "Penjaga Elit"}`,
      current: Math.min(bossDefeats, bossTarget),
      target: bossTarget,
      done: bossDone,
      status: bossDone ? "done" : phase === QUEST_PHASES.DEFEAT_BOSS ? "active" : "pending"
    });
  }
  if (hasEgg) {
    steps.push({
      id: "egg",
      label: "Ambil Telur Naga",
      current: eggDone ? 1 : 0,
      target: 1,
      done: eggDone,
      status: eggDone ? "done" : phase === QUEST_PHASES.CLAIM_EGG ? "active" : "pending"
    });
  }
  steps.push({
    id: "portal",
    label: "Masuki Gerbang Suci",
    current: victoryDone ? 1 : 0,
    target: 1,
    done: victoryDone,
    status: victoryDone ? "done" : phase === QUEST_PHASES.ENTER_PORTAL ? "active" : "pending"
  });

  let reqSteps = steps.filter((s) => !s.optional);
  let meta = QUEST_PHASE_META[phase] || QUEST_PHASE_META.explore_relics;
  let phaseLabel = phase === QUEST_PHASES.ACTIVATE_SEALS && isValveLevel ? "Aktifkan 3 Katup" : meta.label;
  let phaseAccent = phase === QUEST_PHASES.ACTIVATE_SEALS && isValveLevel ? "#fb923c" : meta.accentHex;
  return {
    phase,
    phaseLabel,
    accentHex: phaseAccent,
    headline,
    steps,
    completedRequired: reqSteps.filter((s) => s.done).length,
    totalRequired: reqSteps.length,
    portalReady
  };
}
export {
  ACHIEVEMENT_BADGES,
  AL,
  CHARACTER_SHOP_COSTS,
  COOP_ROLES,
  DAILY_MISSION_TEMPLATES,
  Yy as CHAPTERS,
  Sn as CHARACTERS,
  zl as DEFAULT_UI_LAYOUT,
  DUEL_REWARDS,
  EQUIPMENT_ITEMS,
  EQUIPMENT_ITEMS_BY_SLOT,
  EQUIPMENT_SLOTS,
  HERO_COOP_ROLE_MAP,
  Ky,
  cn as LEVELS,
  PET_SHOP_COSTS,
  di as PETS,
  PUBLIC_GAME_URL,
  QUEST_PHASES,
  QUEST_PHASE_META,
  Ul as RELICS,
  SHOP_PASSIVES,
  STARTER_CHARACTER_ID,
  STARTER_PET_ID,
  STARTER_WEAPON_ID,
  STORY_BEATS,
  Sn,
  Ti,
  Ti as UI_PRESET_COMPACT,
  Wi as UI_PRESET_WIDE,
  Ul,
  Vi,
  WEAPON_SHOP_COSTS,
  Vi as WEAPONS,
  Wi,
  Yy,
  bo,
  buildMatchSummaryShareText,
  cd,
  cn,
  computeQuestMachineState,
  createDefaultArmory,
  AL as createDefaultProgression,
  di,
  formatShards,
  bo as getCharacterCombatStats,
  nu as getCharacterXpRequired,
  getEquipmentModifiers,
  getHeroCoopRole,
  getLevelShardRewards,
  cd as getPetCombatStats,
  uh as getPetXpRequired,
  BIOME_ENEMY_ROSTERS,
  ENEMY_ARCHETYPE_META,
  getBiomeDefaultArchetype,
  getEnemyArchetypeStats,
  resolveMapZone,
  getQuickStartTip,
  getBossTacticalCue,
  getShopPassiveCost,
  getStoryBeatText,
  LEVELS_PER_CHAPTER,
  MAX_LEVEL_ID,
  TOTAL_CHAPTERS,
  formatLevelShortLabel,
  getChapterByLevel,
  getChapterLevelNumber,
  getNextLevelId,
  Ky as isLevelUnlocked,
  nu,
  uh,
  zl
};
