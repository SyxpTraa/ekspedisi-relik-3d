var Ul = [{ id: 0, name: "Relik Fajar Utara", x: 0, z: -34, colorHex: "#f59e0b" }, { id: 1, name: "Relik Sungai Timur", x: 36, z: -12, colorHex: "#10b981" }, { id: 2, name: "Relik Jurang Barat", x: -38, z: -10, colorHex: "#06b6d4" }, { id: 3, name: "Relik Menara Selatan", x: 22, z: 38, colorHex: "#a855f7" }, { id: 4, name: "Relik Lembah Barat Daya", x: -30, z: 34, colorHex: "#f43f5e" }, { id: 5, name: "Relik Altar Timur Laut", x: 34, z: -36, colorHex: "#eab308" }, { id: 6, name: "Relik Tebing Barat Laut", x: -42, z: -40, colorHex: "#ec4899" }, { id: 7, name: "Relik Puncak Tenggara", x: 42, z: 36, colorHex: "#6366f1" }], Vi = { sword: { id: "sword", keyNum: "1", name: "Pedang Aether", title: "Tebasan Kilat & Gelombang Sabit", damage: 2, range: 4, cooldown: 0.4, colorHex: "#38bdf8", specialTitle: "Sabit Penembus", specialSummary: "Setiap ayunan melepaskan gelombang sabit cahaya sejauh 10m yang menembus banyak musuh sekaligus.", finisherSummary: "Serangan ke-3: Putaran Badai 360\xB0 (+1 dmg, hempas musuh & lepas 3 gelombang sabit!).", weaponSkillName: "Tebasan Sabit Badai", weaponSkillCooldown: 6.5, weaponSkillSummary: "25 Mana (Q): Menerjang berputar sambil melepaskan 5 sabit energi berkecepatan tinggi yang menembus & membelah peluru." }, hammer: { id: "hammer", keyNum: "2", name: "Palu Titan", title: "Hantaman Gempa & Penghancur Peluru", damage: 4, range: 4.6, cooldown: 0.84, colorHex: "#f59e0b", specialTitle: "Gelombang Gempa", specialSummary: "Hantaman tanah melumpuhkan musuh (1.5 dtk), membatalkan skill musuh, & menghancurkan peluru di sekitar.", finisherSummary: "Serangan ke-3: 3 Pilar Magma meledak ke depan (+2 dmg area & lumpuh 2.2 dtk!).", weaponSkillName: "Hantaman Gempa Titan", weaponSkillCooldown: 8, weaponSkillSummary: "25 Mana (Q): Melompat & menghantamkan Palu Titan ke tanah hingga meledakkan 3 pilar magma beruntun & melumpuhkan musuh (2 dtk)." }, staff: { id: "staff", keyNum: "3", name: "Tongkat Busur", title: "Bola Pelacak & Petir Berantai", damage: 2, range: 20, cooldown: 0.48, colorHex: "#c084fc", specialTitle: "Petir Berantai", specialSummary: "Bola astral melacak target otomatis & menyambar hingga 2 musuh di dekatnya dengan kilatan petir.", finisherSummary: "Serangan ke-3: Tembak 3 Bola Pelacak sekaligus yang meledak menjadi Nova Astral!", weaponSkillName: "Badai Petir Astral", weaponSkillCooldown: 7, weaponSkillSummary: "25 Mana (Q): Mengangkat tongkat ke udara & melepaskan 5 Bola Astral berantai petir yang melacak musuh!" }, bow: { id: "bow", keyNum: "4", name: "Busur Rimba", title: "Anak Panah Nyata & Tembakan Balistik", damage: 3, range: 22, cooldown: 0.44, colorHex: "#10b981", specialTitle: "Anak Panah Nyata", specialSummary: "Menembakkan anak panah fisik 3D berkecepatan tinggi dengan lengkungan balistik yang menancap di tanah.", finisherSummary: "Serangan ke-3: Lompat & lepas 3 Panah Penembus emas-zamrud secara mendatar!", weaponSkillName: "Hujan Panah Rimba", weaponSkillCooldown: 7, weaponSkillSummary: "25 Mana (Q): Menembakkan 1 panah pemanggil ke langit lalu menurunkan hujan 18 panah nyata di area musuh!" }, trident: { id: "trident", keyNum: "5", name: "Trisula Samudra", title: "Tusukan Arus & Lemparan Trisula 3D", damage: 3, range: 5.0, cooldown: 0.46, colorHex: "#06b6d4", specialTitle: "Tusukan Arus", specialSummary: "Jangkauan tusukan panjang 5m disertai hempasan arus laut yang memperlambat gerak musuh.", finisherSummary: "Serangan ke-3: Putaran Trisula membelah peluru & meluncurkan 1 Trisula Arus 3D menembus musuh!", weaponSkillName: "Lemparan Trisula Arus", weaponSkillCooldown: 6.8, weaponSkillSummary: "25 Mana (Q): Melemparkan Trisula Samudra 3D berkecepatan tinggi yang menembus barisan musuh, mendorong mundur, & meledakkan gelombang arus!" } }, Sn = { ranger: { id: "ranger", name: "Kael", title: "Penjelajah Rimba", maxHealth: 900, moveSpeed: 7.8, defaultWeapon: "bow", bonusMeleeDamage: 0, staffCooldownMult: 1, skillName: "Jaring Angin Rimba", skillCooldown: 10.5, skillSummary: "40 Mana: Lepaskan pusaran angin & jurus angin sesuai senjata aktif (panah/sabit/arus/kejut/orb) + lari cepat 3.5 dtk.", comboBonusSummary: "Combo 3+ (60 Mana): Jurus angin senjata diperkuat + gelombang dorong lebih luas & lari cepat 5.2 dtk!", ultiName: "Panggil Harimau Agung", ultiSummary: "Summon Harimau Agung (14 dtk, ber-HP & memancing musuh) + lepaskan Lingkaran Taring Angin 360\xB0 sesuai senjata aktif!", accentHex: "#10b981", tunicColor: 1990491, capeColor: 14251782, hatColor: 7028262 }, paladin: { id: "paladin", name: "Raka", title: "Ksatria Baja", maxHealth: 1200, moveSpeed: 6.5, defaultWeapon: "hammer", bonusMeleeDamage: 1, staffCooldownMult: 1.05, skillName: "Benteng Cahaya Suci", skillCooldown: 11.5, skillSummary: "40 Mana: Hantam gelombang cahaya suci dari senjata aktif (+95 HP, bersihkan kutukan, pecah peluru & stun 1.6 dtk).", comboBonusSummary: "Combo 3+ (60 Mana): Pulih +150 HP + 3 Pilar Cahaya menghujam musuh terdekat dengan stun lebih lama!", ultiName: "Golem Titan & Hantaman Suci", ultiSummary: "Summon Golem Tanah raksasa (14 dtk, ber-HP & memancing musuh) + hantaman senjata suci berretakan tanah (7.2m) & pulih +140 HP!", accentHex: "#f59e0b", tunicColor: 3359061, capeColor: 12131356, hatColor: 6583435 }, mage: { id: "mage", name: "Lyra", title: "Penyihir Jahat", maxHealth: 850, moveSpeed: 7.2, defaultWeapon: "staff", bonusMeleeDamage: 0, staffCooldownMult: 0.8, skillName: "Bangkitkan Mayat Hidup", skillCooldown: 12.5, skillSummary: "40 Mana: Bangkitkan 2\u20134 Mayat Hidup (12 dtk) untuk menyerang & memancing musuh + ledakan kutukan area!", comboBonusSummary: "Combo 3+ (60 Mana): Tambah 1 Mayat Hidup ekstra, hisap +100 HP, & lepaskan 6 bola kutukan Abyss!", ultiName: "Penyihir Iblis Bersayap", ultiSummary: "Berubah menjadi Penyihir Iblis Bersayap (terbang 9 dtk), buka Pusaran Abyss, & lepaskan kawanan Kelelawar Bayangan!", accentHex: "#e11d48", tunicColor: 2034734, capeColor: 10033947, hatColor: 1247004 }, dragon_tamer: { id: "dragon_tamer", name: "Vael", title: "Pengendali Api", maxHealth: 1e3, moveSpeed: 7.3, defaultWeapon: "sword", bonusMeleeDamage: 0, staffCooldownMult: 0.92, skillName: "Semburan Api Neraka", skillCooldown: 11, skillSummary: "40 Mana: Ayunan senjata berapi melepaskan 8 bola api menyebar + 3 Pilar Magma di sekitar lawan!", comboBonusSummary: "Combo 3+ (60 Mana): Badai 14 bola api spiral + cincin ledakan inferno membakar area luas!", ultiName: "Naga Api / Tornado Api", ultiSummary: "Mode Naga: terbang menunggang Naga & sembur api akurat sesuai target/kamera 360\xB0; Mode Tornado: ciptakan Tornado Api raksasa!", accentHex: "#ef4444", tunicColor: 8330525, capeColor: 16096779, hatColor: 1976635 }, bulwark: { id: "bulwark", name: "Bram", title: "Benteng Besi", maxHealth: 1380, moveSpeed: 6.1, defaultWeapon: "hammer", bonusMeleeDamage: 2, staffCooldownMult: 1.12, skillName: "Hantaman Bastion", skillCooldown: 12, skillSummary: "40 Mana: Hantaman senjata & zirah (5.8m) yang melumpuhkan musuh, pecah peluru, pulih +85 HP & perkuat zirah 4.5 dtk.", comboBonusSummary: "Combo 3+ (60 Mana): Gempa Bastion 7.2m, pulih +135 HP & 3 Pilar Batu meledak menghancurkan kepungan!", ultiName: "Amukan Titan", ultiSummary: "Hantamkan kawah gempa 3 gelombang (8.2m), stun massal 3 dtk, aktifkan Perisai Bastion 6 dtk & pulih +180 HP!", accentHex: "#94a3b8", tunicColor: 3359061, capeColor: 9584654, hatColor: 4674921 }, acrobat: { id: "acrobat", name: "Tara", title: "Penari Bilah", maxHealth: 820, moveSpeed: 8.6, defaultWeapon: "sword", bonusMeleeDamage: 1, staffCooldownMult: 0.9, skillName: "Langkah Bayangan", skillCooldown: 8.8, skillSummary: "35 Mana: Melesat menembus kepungan (i-frame), tebasan senjata ganda & 5 belati bayangan pelacak + lari cepat 4 dtk.", comboBonusSummary: "Combo 3+ (55 Mana): Tebasan silang luas + 9 belati bayangan penembus & pemulihan stamina dash instan!", ultiName: "Badai Seribu Bilah", ultiSummary: "Berputar cepat dalam badai 16 gelombang sabit sian 360\xB0 beruntun selama 3.6 dtk dengan kelincahan tinggi!", accentHex: "#06b6d4", tunicColor: 989738, capeColor: 947344, hatColor: 1461859 }, aquos: { id: "aquos", name: "Aquos", title: "Pangeran Duyung", maxHealth: 1080, moveSpeed: 7.7, defaultWeapon: "trident", bonusMeleeDamage: 1, staffCooldownMult: 0.94, skillName: "Pusaran Tirai Samudra", skillCooldown: 11.2, skillSummary: "40 Mana: Sapuan senjata memicu pusaran ombak 3D (pecah peluru, perlambat & hempas musuh) + Zirah Air pengurang damage 4.5 dtk.", comboBonusSummary: "Combo 3+ (60 Mana): Zirah Air 5.8 dtk + bangkitkan 3 Pilar Air Mancur menghantam lawan terdekat!", ultiName: "Amukan Arus & Trisula Agung", ultiSummary: "Luncurkan Gelombang Pasang 3D disertai 5 proyektil Arus Agung (bonus resonansi Trisula) & 3 Pilar Air Samudra!", accentHex: "#06b6d4", tunicColor: 937316, capeColor: 439988, hatColor: 805486 } }, di = { ember_fox: { id: "ember_fox", name: "Rubah Bara", role: "Penyerang Ledak & Mana", skillSummary: "Setelah telegraph singkat, menembakkan Bola Api ledak area (splash) & memulihkan Mana pasif.", accentHex: "#fb923c", bodyColor: 10105874, coreColor: 16347926, cooldown: 2.2 }, frost_owl: { id: "frost_owl", name: "Burung Es", role: "Pengendali Beku & Haste", skillSummary: "Setelah telegraph singkat, menembakkan Tombak Es (-55% gerak, beku tiap tembakan ke-3) & percepat CD Skill.", accentHex: "#38bdf8", bodyColor: 1981023, coreColor: 3718648, cooldown: 2.45 }, emerald_wisp: { id: "emerald_wisp", name: "Roh Zamrud", role: "Penyembuh, Mana & Pemurni", skillSummary: "Setelah telegraph singkat, memulihkan HP + Mana & bersihkan kutukan, atau menembak Orb Stun saat HP penuh.", accentHex: "#34d399", bodyColor: 417606, coreColor: 1096065, cooldown: 8.0 }, shadow_bat: { id: "shadow_bat", name: "Kelelawar Senja", role: "Penghisap Darah & Sonik", skillSummary: "Setelah telegraph singkat, menembakkan Taring Sonik pelacak yang menghisap HP & memulihkan Mana.", accentHex: "#f43f5e", bodyColor: 1973038, coreColor: 16007006, cooldown: 2.2 }, baby_dragon: { id: "baby_dragon", name: "Naga Kecil", role: "Napas Api & Aura Naga", skillSummary: "Setelah telegraph singkat, menyemburkan Bola Api Naga pelacak berledakan kecil & mempercepat Ulti.", accentHex: "#f97316", bodyColor: 10033947, coreColor: 16506660, cooldown: 2.05, unlockSource: "dragon_egg" }, tiger_shark: { id: "tiger_shark", name: "Hiu Macan", role: "Pemburu Terjang & Arus", skillSummary: "Telegraph singkat lalu menerjang langsung dengan gigitan arus area & slow di Solo, Co-op, dan Duel 1v1.", accentHex: "#14b8a6", bodyColor: 3894908, coreColor: 2999487, cooldown: 2.15 } };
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
    subtitle: "Lv.1–10 · 3 Mercusuar Arus & Baruna",
    description: "Susuri pesisir karang basah, gugusan karang bercahaya, dan pusaran badai melawan Ikan Petarung, Penjaga Karang, serta Ubur-ubur Arus, lalu aktifkan 3 Mercusuar Arus di Level 10 untuk meredam badai Baruna.",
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
    subtitle: "Lv.1–10 · 3 Kristal Gletser & Sang Hyang Gletser",
    description: "Susuri dataran es biru-keperakan, bongkahan gletser, dan pilar kristal kutub melawan Pemburu Kutub serta Yeti Gletser, lalu aktifkan 3 Kristal Gletser di Level 10 untuk meruntuhkan zirah Sang Hyang Gletser.",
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
    subtitle: "Lv.1–10 · Penutup Sementara · Garuda Sakti",
    description: "Chapter penutup sementara saat ini! Lintasi platform langit, pilar gerbang awan, dan jembatan cahaya melawan Elang Badai, Ksatria Cahaya, serta Penjaga Awan, lalu aktifkan 3 Menara Angin di Level 10 untuk meruntuhkan Garuda Sakti.",
    accentHex: "#fbbf24",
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
  cinder_hound: { id: "cinder_hound", biomeId: "mist_crater", role: "skirmisher", hpMult: 1.06, speedMult: 1.38, poiseMax: 0, meleeReach: 2.95, statusEffect: "burn", projectileHex: 0xfb923c },
  ash_wraith: { id: "ash_wraith", biomeId: "mist_crater", role: "ranged", hpMult: 0.98, speedMult: 1.22, poiseMax: 0, meleeReach: 2.65, statusEffect: "burn", projectileHex: 0xfbbf24 },
  golem_kawah: { id: "golem_kawah", biomeId: "mist_crater", role: "tank", hpMult: 1.72, speedMult: 0.88, poiseMax: 44, meleeReach: 3.3, statusEffect: "burn", projectileHex: 0xf97316 },
  magma_beetle: { id: "magma_beetle", biomeId: "mist_crater", role: "tank", hpMult: 1.58, speedMult: 0.94, poiseMax: 40, meleeReach: 3.2, statusEffect: "burn", projectileHex: 0xf97316 },

  // === Chapter 3: Samudra Karang & Pusaran Badai / Bawah Laut (Eksklusif Ch.3) ===
  fighter_fish: { id: "fighter_fish", biomeId: "coral_maelstrom", role: "skirmisher", hpMult: 1.02, speedMult: 1.34, poiseMax: 0, meleeReach: 3.0, statusEffect: "", projectileHex: 0xfbbf24 },
  reef_lancer: { id: "reef_lancer", biomeId: "coral_maelstrom", role: "skirmisher", hpMult: 1.08, speedMult: 1.22, poiseMax: 0, meleeReach: 3.15, statusEffect: "", projectileHex: 0xfb923c },
  abyss_jelly: { id: "abyss_jelly", biomeId: "coral_maelstrom", role: "ranged", hpMult: 0.98, speedMult: 1.14, poiseMax: 0, meleeReach: 2.6, statusEffect: "curse", projectileHex: 0xf472b6 },
  coral_golem: { id: "coral_golem", biomeId: "coral_maelstrom", role: "tank", hpMult: 1.72, speedMult: 0.88, poiseMax: 46, meleeReach: 3.35, statusEffect: "", projectileHex: 0xf97316 },
  trench_crab: { id: "trench_crab", biomeId: "coral_maelstrom", role: "tank", hpMult: 1.64, speedMult: 0.95, poiseMax: 44, meleeReach: 3.3, statusEffect: "", projectileHex: 0xf43f5e },

  // === Chapter 4: Antartika / Kutub Es Purba (Eksklusif Ch.4) ===
  frost_hunter: { id: "frost_hunter", biomeId: "frost_peaks", role: "skirmisher", hpMult: 1.04, speedMult: 1.36, poiseMax: 0, meleeReach: 3.0, statusEffect: "frost", projectileHex: 0xf43f5e },
  frost_crawler: { id: "frost_crawler", biomeId: "frost_peaks", role: "skirmisher", hpMult: 1.16, speedMult: 1.22, poiseMax: 0, meleeReach: 3.0, statusEffect: "frost", projectileHex: 0xf97316 },
  blizzard_wisp: { id: "blizzard_wisp", biomeId: "frost_peaks", role: "ranged", hpMult: 1.02, speedMult: 1.2, poiseMax: 0, meleeReach: 2.6, statusEffect: "frost", projectileHex: 0xe879f9 },
  glacial_archer: { id: "glacial_archer", biomeId: "frost_peaks", role: "ranged", hpMult: 0.96, speedMult: 1.18, poiseMax: 0, meleeReach: 2.6, statusEffect: "frost", projectileHex: 0xf43f5e },
  glacier_brute: { id: "glacier_brute", biomeId: "frost_peaks", role: "tank", hpMult: 1.78, speedMult: 0.9, poiseMax: 48, meleeReach: 3.4, statusEffect: "frost", projectileHex: 0xf97316 },

  // === Chapter 5: Gerbang Angkasa & Awan (Eksklusif Ch.5) ===
  tempest_hawk: { id: "tempest_hawk", biomeId: "sky_throne", role: "skirmisher", hpMult: 1.08, speedMult: 1.34, poiseMax: 0, meleeReach: 3.05, statusEffect: "", projectileHex: 0xf43f5e },
  solar_lancer: { id: "solar_lancer", biomeId: "sky_throne", role: "skirmisher", hpMult: 1.12, speedMult: 1.32, poiseMax: 0, meleeReach: 3.2, statusEffect: "", projectileHex: 0xfbbf24 },
  sky_seraph: { id: "sky_seraph", biomeId: "sky_throne", role: "ranged", hpMult: 1.15, speedMult: 1.18, poiseMax: 0, meleeReach: 2.75, statusEffect: "", projectileHex: 0xf97316 },
  aether_weaver: { id: "aether_weaver", biomeId: "sky_throne", role: "ranged", hpMult: 1.06, speedMult: 1.24, poiseMax: 0, meleeReach: 2.65, statusEffect: "curse", projectileHex: 0xe11d48 },
  cloud_warden: { id: "cloud_warden", biomeId: "sky_throne", role: "tank", hpMult: 1.76, speedMult: 0.92, poiseMax: 50, meleeReach: 3.35, statusEffect: "curse", projectileHex: 0x6366f1 }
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
      mist_forest: ["mist_stalker", "spore_shaman", "cinder_hound", "golem_kawah", "ash_wraith"],
      crater_rim: ["ember_imp", "ash_wraith", "golem_kawah", "cinder_hound", "magma_beetle"],
      magma_vent: ["cinder_hound", "ash_wraith", "magma_beetle", "ember_imp", "golem_kawah", "spore_shaman"]
    }
  },
  coral_maelstrom: {
    defaultArchetype: "fighter_fish",
    zones: {
      coral_reef: ["fighter_fish", "abyss_jelly", "trench_crab", "reef_lancer", "coral_golem"],
      storm_vortex: ["abyss_jelly", "reef_lancer", "coral_golem", "fighter_fish", "trench_crab"]
    }
  },
  frost_peaks: {
    defaultArchetype: "frost_hunter",
    zones: {
      frozen_lake: ["frost_hunter", "glacial_archer", "glacier_brute", "frost_crawler", "blizzard_wisp"],
      blizzard_ridge: ["blizzard_wisp", "frost_hunter", "glacier_brute", "glacial_archer", "frost_crawler"]
    }
  },
  sky_throne: {
    defaultArchetype: "tempest_hawk",
    zones: {
      cloud_islands: ["tempest_hawk", "sky_seraph", "cloud_warden", "solar_lancer", "aether_weaver"],
      light_bridges: ["solar_lancer", "aether_weaver", "cloud_warden", "tempest_hawk", "sky_seraph"]
    }
  }
};
var _ROLE_CYCLE = ["skirmisher", "ranged", "tank"];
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
    if (chapterLevel >= 6 && dist < 24) return "magma_vent";
    if (chapterLevel <= 3) return z < -18 ? "crater_rim" : "mist_forest";
    if (chapterLevel >= 7) return z > 22 ? "mist_forest" : (z < -10 ? "magma_vent" : "crater_rim");
    return z >= 4 ? "mist_forest" : (dist < 22 ? "magma_vent" : "crater_rim");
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
    if (chapterLevel <= 3) return dist >= 22 ? "cloud_islands" : "light_bridges";
    return dist >= 28 || z < -12 ? "light_bridges" : "cloud_islands";
  }
  if (biomeId === "valley_storm") {
    return z < -10 ? "inner_altar" : "storm_bastion";
  }
  if (biomeId === "valley_abyss") {
    return z < -10 ? "abyss_sanctum" : "cursed_ruins";
  }
  return z <= -8 ? "temple_steps" : "ruins_courtyard";
}
function pickNextBiomeArchetype({
  biomeId = "valley_dawn",
  zoneId = "",
  chapterLevel = 1,
  seed = 0,
  recent = [],
  excludeArchetype = "",
  targetRole = ""
} = {}) {
  let roster = BIOME_ENEMY_ROSTERS[biomeId] || BIOME_ENEMY_ROSTERS.valley_dawn;
  let zonePool = (zoneId && roster.zones[zoneId]) ? roster.zones[zoneId] : null;
  let allNative = [];
  if (zonePool) {
    for (let i = 0; i < zonePool.length; i++) {
      if (!allNative.includes(zonePool[i])) allNative.push(zonePool[i]);
    }
  }
  let allZoneValues = Object.values(roster.zones);
  for (let zi = 0; zi < allZoneValues.length; zi++) {
    let arr = allZoneValues[zi];
    for (let i = 0; i < arr.length; i++) {
      if (!allNative.includes(arr[i])) allNative.push(arr[i]);
    }
  }
  if (allNative.length === 0) return roster.defaultArchetype;
  let lastPicked = recent.length > 0 ? recent[recent.length - 1] : "";
  let prevPicked = recent.length > 1 ? recent[recent.length - 2] : "";
  let desiredRole = targetRole || _ROLE_CYCLE[Math.abs(Math.floor(seed + chapterLevel)) % _ROLE_CYCLE.length];
  let best = allNative[0];
  let bestScore = -1e9;
  for (let i = 0; i < allNative.length; i++) {
    let cand = allNative[i];
    let meta = ENEMY_ARCHETYPE_META[cand] || ENEMY_ARCHETYPE_META.ruin_stalker;
    let score = 0;
    if (zonePool && zonePool.includes(cand)) score += 3.5;
    if (meta.role === desiredRole) score += 6.0;
    if (excludeArchetype && cand === excludeArchetype && allNative.length > 1) score -= 50;
    if (lastPicked && cand === lastPicked && allNative.length > 1) score -= 45;
    if (prevPicked && cand === prevPicked && allNative.length > 2) score -= 14;
    let freq = 0;
    let lastSeenIdx = -1;
    for (let r = 0; r < recent.length; r++) {
      if (recent[r] === cand) {
        freq++;
        lastSeenIdx = r;
      }
    }
    score -= freq * 7.5;
    if (lastSeenIdx >= 0) score -= (lastSeenIdx + 1) * 1.4;
    // Deterministic level/seed rotation tie-breaker so Lv.1..10 have distinct lead waves
    let rotOffset = ((i + Math.abs(Math.floor(seed * 3 + chapterLevel * 2))) % allNative.length) * 0.12;
    score += rotOffset;
    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  }
  return best;
}
function _buildEscortSentinels(count, seed, biomeId = "valley_dawn", chapterLevel = 1) {
  let isSky = biomeId === "sky_throne";
  let ring = isSky
    ? [[34, 0], [-34, 0], [0, 34], [26, -26], [-26, -26], [26, 26], [-26, 26], [0, -34], [10, -10], [-10, 10], [10, 10], [-10, -10]]
    : [[8, -32], [33, -11], [-34, -10], [22, 32], [-25, 29], [31, -33], [-36, -34], [36, 26], [-18, -20], [18, 16], [-16, 22], [0, 26]];
  let recent = [];
  let list = [];
  for (let i = 0; i < count; i++) {
    let pt = ring[i % ring.length];
    let zoneId = resolveMapZone(biomeId, pt[0], pt[1], chapterLevel);
    let targetRole = _ROLE_CYCLE[(i + seed + chapterLevel) % _ROLE_CYCLE.length];
    let arch = pickNextBiomeArchetype({
      biomeId,
      zoneId,
      chapterLevel,
      seed: seed + i,
      recent,
      excludeArchetype: recent.length > 0 ? recent[recent.length - 1] : "",
      targetRole
    });
    recent.push(arch);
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
var MISSION_TYPES = {
  RELIC_HUNT: "relic_hunt",
  RUNE_SEQUENCE: "rune_sequence",
  DEFEND_CORE: "defend_core",
  SHIELD_BREAKERS: "shield_breakers",
  ELITE_HUNT: "elite_hunt",
  DUAL_PILLARS: "dual_pillars",
  CHAPTER_BOSS: "chapter_boss"
};
var MISSION_STATES = {
  IDLE: "idle",
  ACTIVE: "active",
  COMPLETED: "completed",
  FAILED: "failed"
};
var MISSION_TYPE_META = {
  relic_hunt: { shortTag: "Relik Kuno", title: "Kumpulkan Relik", accentHex: "#34d399" },
  rune_sequence: { shortTag: "Ritual Segel", title: "Ritual Segel Berurutan", accentHex: "#38bdf8" },
  defend_core: { shortTag: "Jaga Inti", title: "Bertahan & Jaga Inti Relik", accentHex: "#f59e0b" },
  shield_breakers: { shortTag: "Pemutus Kristal", title: "Hancurkan Kristal Pelindung", accentHex: "#a855f7" },
  elite_hunt: { shortTag: "Buru Elite", title: "Perburuan Target Elite", accentHex: "#f43f5e" },
  dual_pillars: { shortTag: "Dwi-Pilar", title: "Dwi-Pilar & Lintasan", accentHex: "#22d3ee" },
  chapter_boss: { shortTag: "Bos Chapter", title: "Bos Utama Chapter", accentHex: "#ef4444" }
};
var CHAPTER_LEVEL_ROTATION = [
  MISSION_TYPES.RELIC_HUNT,
  MISSION_TYPES.RUNE_SEQUENCE,
  MISSION_TYPES.DEFEND_CORE,
  MISSION_TYPES.SHIELD_BREAKERS,
  MISSION_TYPES.ELITE_HUNT,
  MISSION_TYPES.DUAL_PILLARS,
  MISSION_TYPES.RUNE_SEQUENCE,
  MISSION_TYPES.SHIELD_BREAKERS,
  MISSION_TYPES.DEFEND_CORE,
  MISSION_TYPES.CHAPTER_BOSS
];
function getLevelMissionPlan(levelId, levelConfig = null) {
  let safeId = Math.max(1, Math.min(MAX_LEVEL_ID, Math.round(Number(levelId) || 1)));
  let chapterId = Math.floor((safeId - 1) / LEVELS_PER_CHAPTER) + 1;
  let chapterLevel = ((safeId - 1) % LEVELS_PER_CHAPTER) + 1;
  let type = CHAPTER_LEVEL_ROTATION[chapterLevel - 1] || MISSION_TYPES.RELIC_HUNT;
  let meta = MISSION_TYPE_META[type] || MISSION_TYPE_META.relic_hunt;
  let isSky = (levelConfig?.biomeId || (chapterId === 5 ? "sky_throne" : "")) === "sky_throne";

  if (type === MISSION_TYPES.RUNE_SEQUENCE) {
    let pillarCount = chapterLevel >= 7 ? 4 : 3;
    return {
      levelId: safeId, chapterId, chapterLevel, type,
      shortTag: meta.shortTag, title: meta.title, accentHex: meta.accentHex,
      target: pillarCount, pillarCount, requiresBossAfter: true, optionalRelics: true,
      briefQuestLine: `Aktifkan ${pillarCount} Pilar Rune sesuai urutan menyala`
    };
  }
  if (type === MISSION_TYPES.DEFEND_CORE) {
    let coreMoves = chapterLevel >= 9;
    let durationSec = coreMoves ? 34 : 30;
    let coreMaxHp = 320 + (chapterId - 1) * 70 + (coreMoves ? 60 : 0);
    return {
      levelId: safeId, chapterId, chapterLevel, type,
      shortTag: coreMoves ? "Kawal Inti" : meta.shortTag,
      title: coreMoves ? "Kawal & Jaga Inti Relik" : meta.title,
      accentHex: meta.accentHex,
      target: durationSec, durationSec, coreMaxHp, coreMoves, requiresBossAfter: false, optionalRelics: true,
      briefQuestLine: coreMoves
        ? `Lindungi Inti Relik bergerak selama ${durationSec} detik`
        : `Pertahankan Inti Relik dari musuh selama ${durationSec} detik`
    };
  }
  if (type === MISSION_TYPES.SHIELD_BREAKERS) {
    let crystalCount = chapterLevel >= 8 ? 3 : 2;
    let crystalMaxHp = 26 + (chapterId - 1) * 14 + (chapterLevel >= 8 ? 10 : 0);
    return {
      levelId: safeId, chapterId, chapterLevel, type,
      shortTag: meta.shortTag, title: meta.title, accentHex: meta.accentHex,
      target: crystalCount, crystalCount, crystalMaxHp, requiresBossAfter: true, optionalRelics: true,
      briefQuestLine: `Hancurkan ${crystalCount} Kristal Pelindung (cek atas 360°) lalu kalahkan Bos`
    };
  }
  if (type === MISSION_TYPES.ELITE_HUNT) {
    let eliteCount = 2;
    return {
      levelId: safeId, chapterId, chapterLevel, type,
      shortTag: meta.shortTag, title: meta.title, accentHex: meta.accentHex,
      target: eliteCount, eliteCount, requiresBossAfter: false, optionalRelics: true,
      briefQuestLine: `Tumbangkan ${eliteCount} Komandan Elite bertanda mahkota`
    };
  }
  if (type === MISSION_TYPES.DUAL_PILLARS) {
    return {
      levelId: safeId, chapterId, chapterLevel, type,
      shortTag: meta.shortTag, title: meta.title, accentHex: meta.accentHex,
      target: 2, syncWindowSec: isSky ? 9.0 : 8.0, laneCount: 2, requiresBossAfter: true, optionalRelics: true,
      briefQuestLine: "Aktifkan 2 Dwi-Pilar serentak sambil hindari jalur bahaya"
    };
  }
  if (type === MISSION_TYPES.CHAPTER_BOSS) {
    return {
      levelId: safeId, chapterId, chapterLevel, type,
      shortTag: meta.shortTag, title: meta.title, accentHex: meta.accentHex,
      target: levelConfig?.sealTarget || 3, requiresBossAfter: true, optionalRelics: false,
      briefQuestLine: `Aktifkan segel arena & kalahkan ${levelConfig?.bossName || "Bos Utama"}`
    };
  }
  return {
    levelId: safeId, chapterId, chapterLevel, type: MISSION_TYPES.RELIC_HUNT,
    shortTag: meta.shortTag, title: meta.title, accentHex: meta.accentHex,
    target: levelConfig?.relicTarget || 4, requiresBossAfter: true, optionalRelics: false,
    briefQuestLine: `Kumpulkan ${levelConfig?.relicTarget || 4} Relik & kalahkan penjaga`
  };
}
function createDefaultMissionSnapshot(levelId = 1, levelConfig = null) {
  let plan = getLevelMissionPlan(levelId, levelConfig);
  let isSpecial = plan.type !== MISSION_TYPES.RELIC_HUNT && plan.type !== MISSION_TYPES.CHAPTER_BOSS;
  return {
    type: plan.type,
    state: isSpecial ? MISSION_STATES.ACTIVE : MISSION_STATES.IDLE,
    progress: 0,
    target: plan.target || 1,
    timerSec: plan.durationSec || 0,
    coreHp: plan.coreMaxHp || 0,
    coreMaxHp: plan.coreMaxHp || 0,
    coreX: 0,
    coreZ: -6,
    seqOrder: [0, 1, 2, 3].slice(0, plan.pillarCount || 3),
    seqIdx: 0,
    crystalHps: Array.from({ length: plan.crystalCount || 0 }, () => plan.crystalMaxHp || 30),
    crystalMaxHp: plan.crystalMaxHp || 30,
    pillarLit: [false, false],
    pillarWinSec: 0,
    elitesDead: 0,
    elitesTarget: plan.eliteCount || 0
  };
}
var _VALID_MISSION_TYPES = new Set(Object.values(MISSION_TYPES));
var _VALID_MISSION_STATES = new Set(Object.values(MISSION_STATES));
function sanitizeMissionSyncPayload(raw) {
  if (!raw || typeof raw !== "object") return null;
  let type = _VALID_MISSION_TYPES.has(raw.type) ? raw.type : MISSION_TYPES.RELIC_HUNT;
  let state = _VALID_MISSION_STATES.has(raw.state) ? raw.state : MISSION_STATES.ACTIVE;
  let clampNum = (v, lo, hi, fb = 0) => {
    let n = Number(v);
    return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : fb;
  };
  let seqOrder = Array.isArray(raw.seqOrder)
    ? raw.seqOrder.slice(0, 4).map((x) => Math.max(0, Math.min(3, Math.round(Number(x) || 0))))
    : [0, 1, 2];
  let coreMaxHp = Math.round(clampNum(raw.coreMaxHp, 0, 9999, 0));
  let coreHp = Math.round(clampNum(raw.coreHp, 0, coreMaxHp > 0 ? coreMaxHp : 9999, 0));
  let crystalMaxHp = Math.max(1, Math.round(clampNum(raw.crystalMaxHp, 1, 5000, 30)));
  let crystalHps = Array.isArray(raw.crystalHps)
    ? raw.crystalHps.slice(0, 3).map((x) => clampNum(x, 0, crystalMaxHp, 0))
    : [];
  let pillarLit = Array.isArray(raw.pillarLit)
    ? [Boolean(raw.pillarLit[0]), Boolean(raw.pillarLit[1])]
    : [false, false];
  return {
    type,
    state,
    progress: Math.round(clampNum(raw.progress, 0, 999, 0)),
    target: Math.max(1, Math.round(clampNum(raw.target, 1, 999, 1))),
    timerSec: Math.round(clampNum(raw.timerSec, 0, 300, 0) * 10) / 10,
    coreHp,
    coreMaxHp,
    coreX: Math.round(clampNum(raw.coreX, -60, 60, 0) * 100) / 100,
    coreZ: Math.round(clampNum(raw.coreZ, -60, 60, 0) * 100) / 100,
    seqOrder,
    seqIdx: Math.round(clampNum(raw.seqIdx, 0, 4, 0)),
    crystalHps,
    crystalMaxHp,
    pillarLit,
    pillarWinSec: Math.round(clampNum(raw.pillarWinSec, 0, 30, 0) * 10) / 10,
    elitesDead: Math.round(clampNum(raw.elitesDead, 0, 10, 0)),
    elitesTarget: Math.round(clampNum(raw.elitesTarget, 0, 10, 0))
  };
}
function formatMissionHudBadge(snap) {
  if (!snap || typeof snap !== "object") return null;
  let type = snap.type;
  if (!type || type === MISSION_TYPES.RELIC_HUNT || type === MISSION_TYPES.CHAPTER_BOSS) return null;
  let state = snap.state || MISSION_STATES.ACTIVE;
  if (state === MISSION_STATES.IDLE) return null;
  let meta = MISSION_TYPE_META[type] || MISSION_TYPE_META.relic_hunt;
  if (state === MISSION_STATES.FAILED) {
    return { type, state, label: type === MISSION_TYPES.DEFEND_CORE ? "Inti Hancur" : "Misi Gagal", accentHex: "#f43f5e", urgent: true };
  }
  if (type === MISSION_TYPES.RUNE_SEQUENCE) {
    let cur = Math.min(snap.target || 3, snap.progress || 0), tgt = snap.target || 3;
    return { type, state, label: `Segel ${state === MISSION_STATES.COMPLETED ? tgt : cur}/${tgt}`, accentHex: state === MISSION_STATES.COMPLETED ? "#34d399" : meta.accentHex, urgent: false };
  }
  if (type === MISSION_TYPES.DEFEND_CORE) {
    let sec = Math.max(0, Math.ceil(snap.timerSec || 0));
    let pct = snap.coreMaxHp > 0 ? Math.max(0, Math.min(100, Math.round((snap.coreHp / snap.coreMaxHp) * 100))) : 100;
    return { type, state, label: state === MISSION_STATES.COMPLETED ? "Inti Aman" : `Inti ${sec}d · ${pct}%`, accentHex: state === MISSION_STATES.COMPLETED ? "#34d399" : pct <= 35 ? "#f43f5e" : meta.accentHex, urgent: state === MISSION_STATES.ACTIVE && pct <= 35 };
  }
  if (type === MISSION_TYPES.SHIELD_BREAKERS) {
    let cur = Math.min(snap.target || 2, snap.progress || 0), tgt = snap.target || 2;
    return { type, state, label: `Kristal ${state === MISSION_STATES.COMPLETED ? tgt : cur}/${tgt}`, accentHex: state === MISSION_STATES.COMPLETED ? "#34d399" : meta.accentHex, urgent: false };
  }
  if (type === MISSION_TYPES.ELITE_HUNT) {
    let tgt = snap.elitesTarget || snap.target || 2, cur = Math.min(tgt, snap.elitesDead || snap.progress || 0);
    return { type, state, label: `Elite ${cur}/${tgt}`, accentHex: state === MISSION_STATES.COMPLETED ? "#34d399" : meta.accentHex, urgent: false };
  }
  if (type === MISSION_TYPES.DUAL_PILLARS) {
    let cur = Math.min(2, snap.progress || 0), win = Math.max(0, Math.ceil(snap.pillarWinSec || 0));
    return { type, state, label: state === MISSION_STATES.COMPLETED ? "Pilar 2/2" : (cur === 1 && win > 0 ? `Pilar 1/2 · ${win}d` : `Pilar ${cur}/2`), accentHex: state === MISSION_STATES.COMPLETED ? "#34d399" : (cur === 1 && win <= 3 ? "#fbbf24" : meta.accentHex), urgent: cur === 1 && win > 0 && win <= 3 };
  }
  return null;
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
    let missionPlan = getLevelMissionPlan(id, { ...sp, biomeId });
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
    let quests;
    if (missionPlan.type === MISSION_TYPES.RUNE_SEQUENCE) {
      quests = [
        missionPlan.briefQuestLine,
        isTwin ? `Kalahkan 2x ${sp.bossName}` : `Kalahkan ${sp.bossName}`,
        "Masuki Gerbang Suci"
      ];
    } else if (missionPlan.type === MISSION_TYPES.DEFEND_CORE) {
      quests = [
        missionPlan.briefQuestLine,
        "Masuki Gerbang Suci"
      ];
    } else if (missionPlan.type === MISSION_TYPES.SHIELD_BREAKERS) {
      quests = [
        missionPlan.briefQuestLine,
        isTwin ? `Kalahkan 2x ${sp.bossName}` : `Kalahkan ${sp.bossName}`,
        "Masuki Gerbang Suci"
      ];
    } else if (missionPlan.type === MISSION_TYPES.ELITE_HUNT) {
      quests = [
        missionPlan.briefQuestLine,
        "Masuki Gerbang Suci"
      ];
    } else if (missionPlan.type === MISSION_TYPES.DUAL_PILLARS) {
      quests = [
        missionPlan.briefQuestLine,
        isTwin ? `Kalahkan 2x ${sp.bossName}` : `Kalahkan ${sp.bossName}`,
        "Masuki Gerbang Suci"
      ];
    } else {
      quests = [
        `Kumpulkan ${sp.relicTarget} ${chapterCfg.relicNoun}`,
        `Kalahkan ${sp.defeatTarget} ${chapterCfg.guardNoun}`,
        sp.sealTarget
          ? sp.sealKind === "crater_valve"
            ? `Aktifkan ${sp.sealTarget} Katup Kawah & Tumbangkan ${sp.bossName}`
            : sp.sealKind === "tide_beacon"
              ? `Aktifkan ${sp.sealTarget} Mercusuar Arus & Tumbangkan ${sp.bossName}`
              : sp.sealKind === "glacier_crystal"
                ? `Aktifkan ${sp.sealTarget} Kristal Gletser & Tumbangkan ${sp.bossName}`
                : sp.sealKind === "wind_tower"
                  ? `Aktifkan ${sp.sealTarget} Menara Angin & Tumbangkan ${sp.bossName}`
                  : `Nyalakan ${sp.sealTarget} Penyegel & Segel ${sp.bossName}`
          : isTwin ? `Kalahkan 2x ${sp.bossName}` : `Kalahkan ${sp.bossName} (Boss)`,
        sp.hasDragonEgg ? "Ambil Telur Naga & Masuki Gerbang" : "Masuki Gerbang Suci"
      ];
    }
    out[id] = {
      id,
      chapterId: chapterCfg.id,
      chapterLevel: chLv,
      biomeId: sp.biomeId || chapterCfg.biomeId,
      missionType: missionPlan.type,
      missionPlan,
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
      { name: "Gerbang Basalt Berkabut", subtitle: "5 Relik Kawah · Imp Bara, Anjing Bara & Kolosus Rimba Kabut (195 HP)", storyIntro: "Kabut hangat naik dari tanah basalt gelap saat Imp Bara dan Anjing Bara berpatroli.", storyOutro: "Gerbang basalt terbuka menuju jalur akar hangus yang membara.", difficultyLabel: "Ch.2 · Lv.1", accentHex: "#fb923c", skyHex: 0x171815, fogDensity: 0.012, sunHex: 0xffe2be, hemiSkyHex: 0x8a9a7a, relicTarget: 5, defeatTarget: 10, bossName: "Kolosus Rimba Kabut", bossVariant: "crater_colossus", bossHp: 195, sentinelHp: 46, sentinelSpeed: 7.4, sentinelChaseRange: 23, sentinelRespawnSec: 7.4 },
      { name: "Lembah Akar Hangus", subtitle: "5 Relik · Roh Abu, Golem Kawah & Wyrm Abu Purba (225 HP)", storyIntro: "Akar pohon hangus menyala oranye saat Roh Abu dan Wyrm Abu meluncur di lembah.", storyOutro: "Wyrm Abu tumbang dan jalur batu kawah mulai menanjak curam.", difficultyLabel: "Ch.2 · Lv.2", accentHex: "#f59e0b", skyHex: 0x1a1614, fogDensity: 0.0122, sunHex: 0xffd7a8, hemiSkyHex: 0x998468, relicTarget: 5, defeatTarget: 11, bossName: "Wyrm Abu Purba", bossVariant: "cinder_wyrm", bossHp: 225, sentinelHp: 50, sentinelSpeed: 7.6, sentinelChaseRange: 23.5, sentinelRespawnSec: 7.1 },
      { name: "Jalur Batu Abu Vulkanik", subtitle: "6 Relik · Imp Bara & Panglima Abu Obsidian (250 HP)", storyIntro: "Pilar basalt hangus memagari jalan batu abu yang dikuasai Panglima Abu Obsidian.", storyOutro: "Jalan abu direbut dan pendaran magma mulai menerangi lembah.", difficultyLabel: "Ch.2 · Lv.3", accentHex: "#f97316", skyHex: 0x1d1411, fogDensity: 0.0124, sunHex: 0xffcc99, hemiSkyHex: 0xb07c58, relicTarget: 6, defeatTarget: 12, bossName: "Panglima Abu Obsidian", bossVariant: "obsidian_warlord", bossHp: 250, sentinelHp: 54, sentinelSpeed: 7.8, sentinelChaseRange: 24, sentinelRespawnSec: 6.9 },
      { name: "Rimba Retakan Bara", subtitle: "6 Relik · 2x Kolosus Kawah Kembar (165 HP)", storyIntro: "Retakan magma memecah rimba gelap saat dua Kolosus Kawah bangkit bersamaan.", storyOutro: "Kedua Kolosus Kawah padam dan jalan ke lereng obsidian pun terbuka.", difficultyLabel: "Ch.2 · 2 Boss", accentHex: "#fb923c", skyHex: 0x201410, fogDensity: 0.0125, sunHex: 0xffc68f, hemiSkyHex: 0xc27a4d, relicTarget: 6, defeatTarget: 13, bossTarget: 2, bossName: "Kolosus Kawah Kembar", bossVariant: "crater_colossus", bossHp: 165, sentinelHp: 58, sentinelSpeed: 8.0, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.7 },
      { name: "Lereng Basalt Obsidian", subtitle: "7 Relik · Panglima Obsidian (285 HP)", storyIntro: "Lereng basalt curam menyala oleh urat lava di bawah kendali Panglima Obsidian.", storyOutro: "Panglima Obsidian runtuh dan bara kawah memancar dari puncak di depan.", difficultyLabel: "Ch.2 · Lv.5", accentHex: "#f97316", skyHex: 0x21130f, fogDensity: 0.0126, sunHex: 0xffbe85, hemiSkyHex: 0xc97647, relicTarget: 7, defeatTarget: 14, bossName: "Panglima Obsidian", bossVariant: "obsidian_warlord", bossHp: 285, sentinelHp: 62, sentinelSpeed: 8.2, sentinelChaseRange: 25, sentinelRespawnSec: 6.5 },
      { name: "Kuil Akar Belerang", subtitle: "7 Relik · Titan Basalt Kawah (315 HP)", storyIntro: "Pilar hangus mengelilingi altar belerang tempat Titan Basalt Kawah bersiaga.", storyOutro: "Titan Basalt tumbang dan bau belerang pekat menuntun ke celah lahar.", difficultyLabel: "Ch.2 · Lv.6", accentHex: "#eab308", skyHex: 0x1e1510, fogDensity: 0.0126, sunHex: 0xffd088, hemiSkyHex: 0xb8864c, relicTarget: 7, defeatTarget: 14, bossName: "Titan Basalt Kawah", bossVariant: "crater_colossus", bossHp: 315, sentinelHp: 66, sentinelSpeed: 8.3, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.3 },
      { name: "Celah Lahar Purba", subtitle: "7 Relik · Wyrm Belerang Kawah (340 HP)", storyIntro: "Aliran magma menyala di tepi celah batu yang dijaga Wyrm Belerang Kawah.", storyOutro: "Wyrm Belerang sirna dan dinding kawah utama menjulang di hadapanmu.", difficultyLabel: "Ch.2 · Lv.7", accentHex: "#f43f5e", skyHex: 0x231210, fogDensity: 0.0128, sunHex: 0xffb880, hemiSkyHex: 0xd16c46, relicTarget: 7, defeatTarget: 15, bossName: "Wyrm Belerang Kawah", bossVariant: "cinder_wyrm", bossHp: 340, sentinelHp: 70, sentinelSpeed: 8.5, sentinelChaseRange: 26, sentinelRespawnSec: 6.1 },
      { name: "Bibir Kawah Berapi", subtitle: "8 Relik · Duet Penjaga Kawah (210 HP)", storyIntro: "Anjing Bara dan Duet Penjaga Kawah mempertahankan bibir kawah yang bergolak.", storyOutro: "Bibir kawah berhasil dikuasai dan gerbang altar bara kian dekat.", difficultyLabel: "Ch.2 · 2 Boss", accentHex: "#fb923c", skyHex: 0x24130f, fogDensity: 0.0128, sunHex: 0xffba78, hemiSkyHex: 0xd97343, relicTarget: 8, defeatTarget: 16, bossTarget: 2, bossName: "Duet Penjaga Kawah", bossVariant: "obsidian_warlord", bossVariant2: "crater_colossus", bossHp: 210, bossHp2: 215, sentinelHp: 74, sentinelSpeed: 8.6, sentinelChaseRange: 26.5, sentinelRespawnSec: 5.9 },
      { name: "Altar Bara Purba", subtitle: "8 Relik · Wyrm Bara Agung (380 HP)", storyIntro: "Wyrm Bara Agung melintas di atas altar hangus demi menjaga kebangkitan Kala Raksasa.", storyOutro: "Altar bara tenang sesaat sebelum tanah Puncak Kawah terbelah hebat.", difficultyLabel: "Ch.2 · Lv.9", accentHex: "#ef4444", skyHex: 0x26120e, fogDensity: 0.013, sunHex: 0xffb370, hemiSkyHex: 0xe06d3e, relicTarget: 8, defeatTarget: 17, bossName: "Wyrm Bara Agung", bossVariant: "cinder_wyrm", bossHp: 380, sentinelHp: 78, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 5.7 },
      { name: "Puncak Kawah Kala Raksasa", subtitle: "Aktifkan 3 Katup Kawah & Tumbangkan Kala Raksasa (440 HP)!", storyIntro: "Kala Raksasa mengamuk di Puncak Kawah—aktifkan 3 Katup Kawah untuk meredam panasnya!", storyOutro: "Kala Raksasa tumbang menjadi abu suci dan jalur menuju Chapter 3: Samudra Karang terbuka!", difficultyLabel: "Final Ch.2", accentHex: "#f97316", skyHex: 0x28120d, fogDensity: 0.013, sunHex: 0xffb870, hemiSkyHex: 0xe6723c, relicTarget: 8, defeatTarget: 18, bossName: "Kala Raksasa", bossVariant: "kala_raksasa", bossHp: 440, sealTarget: 3, sealKind: "crater_valve", sealPositions: [{ id: 0, x: 0, z: -26 }, { id: 1, x: 23, z: 16 }, { id: 2, x: -23, z: 16 }], sentinelHp: 82, sentinelSpeed: 8.9, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.6 }
    ]
  ),
  // === CHAPTER 3: SAMUDRA KARANG & PUSARAN BADAI (Lv.1–10 -> Global 21–30) ===
  ..._buildChapterLevels(
    { id: 3, biomeId: "coral_maelstrom", accentHex: "#06b6d4", skyHex: 0x082334, fogDensity: 0.0118, sunHex: 0xbef2ff, hemiSkyHex: 0x22d3ee, relicNoun: "Relik Samudra", guardNoun: "Penjaga Karang" },
    [
      { name: "Pesisir Karang Bercahaya", subtitle: "5 Relik Samudra · Ikan Petarung, Kepiting Palung & Penjaga Terumbu (255 HP)", storyIntro: "Ombak pesisir karang berdebur saat Ikan Petarung dan Penjaga Terumbu menghadang jalur relik.", storyOutro: "Pesisir karang tenang kembali dan arus jernih mengalir menuju Lagun Ombak Petir.", difficultyLabel: "Ch.3 · Lv.1", accentHex: "#22d3ee", skyHex: 0x0a293c, fogDensity: 0.0114, sunHex: 0xc8f6ff, hemiSkyHex: 0x38bdf8, relicTarget: 5, defeatTarget: 11, bossName: "Penjaga Terumbu", bossVariant: "tide_warden", bossHp: 255, sentinelHp: 62, sentinelSpeed: 7.8, sentinelChaseRange: 24, sentinelRespawnSec: 7.0 },
      { name: "Lagun Ombak Petir", subtitle: "5 Relik · Ubur-ubur Arus & Leviathan Karang (285 HP)", storyIntro: "Ubur-ubur Arus melayang di atas lagun basah sembari mengawal Leviathan Karang.", storyOutro: "Leviathan Karang karam dan pilar laut di ujung terumbu mulai menyala terang.", difficultyLabel: "Ch.3 · Lv.2", accentHex: "#06b6d4", skyHex: 0x082638, fogDensity: 0.0116, sunHex: 0xb8f0ff, hemiSkyHex: 0x22d3ee, relicTarget: 5, defeatTarget: 12, bossName: "Leviathan Karang", bossVariant: "reef_leviathan", bossHp: 285, sentinelHp: 66, sentinelSpeed: 8.0, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.8 },
      { name: "Teras Gugusan Karang", subtitle: "6 Relik · Penjaga Karang & Ksatria Ombak (315 HP)", storyIntro: "Gugusan karang tajam mengitari altar teras tempat Ksatria Ombak bersiaga.", storyOutro: "Teras karang direbut dan pusaran badai di kejauhan mulai berputar kencang.", difficultyLabel: "Ch.3 · Lv.3", accentHex: "#38bdf8", skyHex: 0x09243a, fogDensity: 0.0118, sunHex: 0xc2f2ff, hemiSkyHex: 0x38bdf8, relicTarget: 6, defeatTarget: 13, bossName: "Ksatria Ombak", bossVariant: "tide_warden", bossHp: 315, sentinelHp: 70, sentinelSpeed: 8.2, sentinelChaseRange: 25, sentinelRespawnSec: 6.6 },
      { name: "Gerbang Karang Kembar", subtitle: "6 Relik · 2x Penjaga Terumbu Kembar (205 HP)", storyIntro: "Dua Penjaga Terumbu raksasa menutup terusan batu karang basah menuju laut dalam.", storyOutro: "Terusan terbuka lebar dan angin badai samudra mulai bertiup makin kencang.", difficultyLabel: "Ch.3 · 2 Boss", accentHex: "#14b8a6", skyHex: 0x072736, fogDensity: 0.012, sunHex: 0xb0f4eb, hemiSkyHex: 0x14b8a6, relicTarget: 6, defeatTarget: 14, bossTarget: 2, bossName: "Penjaga Terumbu Kembar", bossVariant: "tide_warden", bossHp: 205, sentinelHp: 74, sentinelSpeed: 8.3, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.4 },
      { name: "Palung Arus Bioluminesen", subtitle: "7 Relik · Penguasa Palung Karang (350 HP)", storyIntro: "Cahaya toska palung menerangi gugusan karang yang dijaga Penguasa Palung.", storyOutro: "Penguasa Palung tumbang dan suara arus pusaran bergema dari timur.", difficultyLabel: "Ch.3 · Lv.5", accentHex: "#0ea5e9", skyHex: 0x062034, fogDensity: 0.0122, sunHex: 0xa6e8ff, hemiSkyHex: 0x0ea5e9, relicTarget: 7, defeatTarget: 15, bossName: "Penguasa Palung", bossVariant: "reef_leviathan", bossHp: 350, sentinelHp: 78, sentinelSpeed: 8.5, sentinelChaseRange: 26, sentinelRespawnSec: 6.2 },
      { name: "Benteng Pilar Laut", subtitle: "7 Relik · Naga Karang Muda (380 HP)", storyIntro: "Pilar laut purba memagari benteng karang yang dikuasai Naga Karang Muda.", storyOutro: "Naga Karang mundur dan terompet kerang menandakan jalur menuju Cincin Pusaran.", difficultyLabel: "Ch.3 · Lv.6", accentHex: "#22d3ee", skyHex: 0x072236, fogDensity: 0.0122, sunHex: 0xb6eeff, hemiSkyHex: 0x22d3ee, relicTarget: 7, defeatTarget: 15, bossName: "Naga Karang", bossVariant: "reef_leviathan", bossHp: 380, sentinelHp: 82, sentinelSpeed: 8.6, sentinelChaseRange: 26.5, sentinelRespawnSec: 6.0 },
      { name: "Cincin Pusaran Timur", subtitle: "7 Relik · Panglima Arus Badai (405 HP)", storyIntro: "Panglima Arus Badai melancarkan cincin arus dan pusaran air di sekitar relik samudra.", storyOutro: "Arus timur melemah dan kuil karang di tepi badai kini tampak jelas.", difficultyLabel: "Ch.3 · Lv.7", accentHex: "#38bdf8", skyHex: 0x082038, fogDensity: 0.0124, sunHex: 0xbeeeff, hemiSkyHex: 0x38bdf8, relicTarget: 7, defeatTarget: 16, bossName: "Panglima Arus Badai", bossVariant: "tide_warden", bossHp: 405, sentinelHp: 86, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 5.9 },
      { name: "Kuil Terumbu Tenggelam", subtitle: "8 Relik · Duet Pengawal Samudra (250 HP)", storyIntro: "Leviathan Karang dan Ksatria Ombak mempertahankan pintu kuil saat air pasang naik.", storyOutro: "Pintu Kuil Terumbu terbuka dan gelombang pasang mengumumkan murka Baruna.", difficultyLabel: "Ch.3 · 2 Boss", accentHex: "#06b6d4", skyHex: 0x062334, fogDensity: 0.0124, sunHex: 0xb2ecff, hemiSkyHex: 0x14b8a6, relicTarget: 8, defeatTarget: 17, bossTarget: 2, bossName: "Duet Pengawal Samudra", bossVariant: "reef_leviathan", bossVariant2: "tide_warden", bossHp: 250, bossHp2: 250, sentinelHp: 90, sentinelSpeed: 8.9, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.7 },
      { name: "Mata Pusaran Badai", subtitle: "8 Relik · Leviathan Badai (450 HP)", storyIntro: "Leviathan Badai menjaga gerbang terakhir di tepi mata pusaran samudra.", storyOutro: "Leviathan tumbang dan Baruna bangkit di tengah arena pusaran badai!", difficultyLabel: "Ch.3 · Lv.9", accentHex: "#0284c7", skyHex: 0x051c30, fogDensity: 0.0126, sunHex: 0xa8e4ff, hemiSkyHex: 0x22d3ee, relicTarget: 8, defeatTarget: 18, bossName: "Leviathan Badai", bossVariant: "reef_leviathan", bossHp: 450, sentinelHp: 94, sentinelSpeed: 9.0, sentinelChaseRange: 28, sentinelRespawnSec: 5.6 },
      { name: "Tahta Samudra Baruna", subtitle: "Aktifkan 3 Mercusuar Arus & Tumbangkan Baruna (520 HP)!", storyIntro: "Baruna mengguncang pusaran badai—aktifkan 3 Mercusuar Arus untuk memecah tameng badainya!", storyOutro: "Badai samudra reda setelah Baruna takluk dan jalur menuju Chapter 4: Kutub Es Purba terbuka!", difficultyLabel: "Final Ch.3", accentHex: "#06b6d4", skyHex: 0x051e34, fogDensity: 0.0126, sunHex: 0xbef2ff, hemiSkyHex: 0x22d3ee, relicTarget: 8, defeatTarget: 19, bossName: "Baruna", bossVariant: "baruna", bossHp: 520, sealTarget: 3, sealKind: "tide_beacon", sealPositions: [{ id: 0, x: 0, z: -26 }, { id: 1, x: 24, z: 15 }, { id: 2, x: -24, z: 15 }], sentinelHp: 98, sentinelSpeed: 9.2, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.4 }
    ]
  ),
  // === CHAPTER 4: ANTARTIKA / KUTUB ES PURBA (Lv.1–10 -> Global 31–40) ===
  ..._buildChapterLevels(
    { id: 4, biomeId: "frost_peaks", accentHex: "#38bdf8", skyHex: 0x0b1c30, fogDensity: 0.0118, sunHex: 0xe2f4ff, hemiSkyHex: 0x7dd3fc, relicNoun: "Relik Kutub", guardNoun: "Pasukan Gletser" },
    [
      { name: "Gerbang Dataran Es", subtitle: "5 Relik Kutub · Pemburu Kutub, Pemanah Kristal & Penjaga Gletser (315 HP)", storyIntro: "Dataran es biru-keperakan terbentang saat Pemburu Kutub dan Yeti Gletser menghadang jalur relik.", storyOutro: "Penjaga Gletser tumbang dan jejak salju mengarah ke Jurang Yeti Kuno.", difficultyLabel: "Ch.4 · Lv.1", accentHex: "#38bdf8", skyHex: 0x0d2138, fogDensity: 0.0114, sunHex: 0xe6f7ff, hemiSkyHex: 0x7dd3fc, relicTarget: 5, defeatTarget: 12, bossName: "Penjaga Gletser", bossVariant: "ice_yeti", bossHp: 315, sentinelHp: 74, sentinelSpeed: 8.0, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.8 },
      { name: "Jurang Yeti Kuno", subtitle: "6 Relik · Yeti Gletser & Yeti Kuno (350 HP)", storyIntro: "Yeti Kuno menghentakkan gelombang dingin di antara bongkahan gletser dan danau beku.", storyOutro: "Yeti Kuno terkapar dan lembah kristal kutub berkilau di utara.", difficultyLabel: "Ch.4 · Lv.2", accentHex: "#67e8f9", skyHex: 0x0b1d34, fogDensity: 0.0116, sunHex: 0xdcf4ff, hemiSkyHex: 0x38bdf8, relicTarget: 6, defeatTarget: 13, bossName: "Yeti Kuno", bossVariant: "ice_yeti", bossHp: 350, sentinelHp: 78, sentinelSpeed: 8.2, sentinelChaseRange: 25, sentinelRespawnSec: 6.6 },
      { name: "Lembah Kristal Kutub", subtitle: "6 Relik · Roh Badai & Penyihir Salju (380 HP)", storyIntro: "Pilar kristal kutub memantulkan cahaya dingin saat Penyihir Salju bersiaga.", storyOutro: "Penyihir Salju tumbang dan angin kutub mulai mengencang menuju benteng es.", difficultyLabel: "Ch.4 · Lv.3", accentHex: "#7dd3fc", skyHex: 0x0c2038, fogDensity: 0.0118, sunHex: 0xe0f5ff, hemiSkyHex: 0x67e8f9, relicTarget: 6, defeatTarget: 14, bossName: "Penyihir Salju", bossVariant: "frost_queen", bossHp: 380, sentinelHp: 82, sentinelSpeed: 8.4, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.4 },
      { name: "Benteng Golem Es Kembar", subtitle: "6 Relik · 2x Yeti Gletser Kembar (245 HP)", storyIntro: "Dua Yeti Gletser raksasa menjaga lintasan danau beku secara bersamaan.", storyOutro: "Kedua Yeti runtuh dan menara es di kejauhan tampak di balik salju.", difficultyLabel: "Ch.4 · 2 Boss", accentHex: "#93c5fd", skyHex: 0x0c1e36, fogDensity: 0.012, sunHex: 0xe2f2ff, hemiSkyHex: 0x7dd3fc, relicTarget: 6, defeatTarget: 15, bossTarget: 2, bossName: "Yeti Gletser Kembar", bossVariant: "ice_yeti", bossHp: 245, sentinelHp: 86, sentinelSpeed: 8.5, sentinelChaseRange: 26, sentinelRespawnSec: 6.2 },
      { name: "Istana Ratu Badai Salju", subtitle: "7 Relik · Ratu Badai Salju (415 HP)", storyIntro: "Ratu Badai Salju memanggil nova badai salju dari tengah pelataran es purba.", storyOutro: "Mahkota Ratu Badai retak dan gema gua gletser mengundang langkah berikutnya.", difficultyLabel: "Ch.4 · Lv.5", accentHex: "#818cf8", skyHex: 0x0e1d38, fogDensity: 0.012, sunHex: 0xdceeff, hemiSkyHex: 0x818cf8, relicTarget: 7, defeatTarget: 16, bossName: "Ratu Badai Salju", bossVariant: "frost_queen", bossHp: 415, sentinelHp: 90, sentinelSpeed: 8.7, sentinelChaseRange: 26.5, sentinelRespawnSec: 6.0 },
      { name: "Gua Wyrm Es Purba", subtitle: "7 Relik · Wyrm Es Purba (450 HP)", storyIntro: "Wyrm Es melayang di antara pilar kristal sambil menyemburkan napas pembeku.", storyOutro: "Wyrm Es jatuh membelah danau beku dan jalur menuju Dataran Aurora terbuka.", difficultyLabel: "Ch.4 · Lv.6", accentHex: "#22d3ee", skyHex: 0x091d32, fogDensity: 0.0122, sunHex: 0xd4f2ff, hemiSkyHex: 0x22d3ee, relicTarget: 7, defeatTarget: 16, bossName: "Wyrm Es", bossVariant: "ice_wyrm", bossHp: 450, sentinelHp: 94, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 5.8 },
      { name: "Dataran Aurora Beku", subtitle: "7 Relik · Panglima Kutub (480 HP)", storyIntro: "Cahaya aurora menyinari bongkahan gletser saat Panglima Kutub memimpin serbuan.", storyOutro: "Panglima Kutub gugur dan hawa dingin inti kutub kian terasa menusuk.", difficultyLabel: "Ch.4 · Lv.7", accentHex: "#60a5fa", skyHex: 0x0a1c34, fogDensity: 0.0122, sunHex: 0xdcf0ff, hemiSkyHex: 0x60a5fa, relicTarget: 7, defeatTarget: 17, bossName: "Panglima Kutub", bossVariant: "ice_yeti", bossHp: 480, sentinelHp: 98, sentinelSpeed: 9.0, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.7 },
      { name: "Altar Duet Penguasa Beku", subtitle: "8 Relik · Duet Ratu Badai & Wyrm Es (300 HP)", storyIntro: "Ratu Badai Salju dan Wyrm Es bersatu mempertahankan gerbang inti gletser.", storyOutro: "Duet Penguasa Beku tumbang dan puncak badai Antartika terbentang di depan.", difficultyLabel: "Ch.4 · 2 Boss", accentHex: "#38bdf8", skyHex: 0x0b1c36, fogDensity: 0.0124, sunHex: 0xe0f4ff, hemiSkyHex: 0x60a5fa, relicTarget: 8, defeatTarget: 18, bossTarget: 2, bossName: "Duet Penguasa Beku", bossVariant: "frost_queen", bossVariant2: "ice_wyrm", bossHp: 300, bossHp2: 305, sentinelHp: 102, sentinelSpeed: 9.1, sentinelChaseRange: 28, sentinelRespawnSec: 5.6 },
      { name: "Puncak Badai Antartika", subtitle: "8 Relik · Naga Gletser Kuno (525 HP)", storyIntro: "Naga Gletser Kuno menjaga perbatasan terakhir sebelum tahta Sang Hyang Gletser.", storyOutro: "Naga Gletser tumbang dan tiga Kristal Gletser bangkit di tahta puncak!", difficultyLabel: "Ch.4 · Lv.9", accentHex: "#0ea5e9", skyHex: 0x091a32, fogDensity: 0.0124, sunHex: 0xe6f6ff, hemiSkyHex: 0x38bdf8, relicTarget: 8, defeatTarget: 19, bossName: "Naga Gletser Kuno", bossVariant: "ice_wyrm", bossHp: 525, sentinelHp: 106, sentinelSpeed: 9.2, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.4 },
      { name: "Tahta Sang Hyang Gletser", subtitle: "Aktifkan 3 Kristal Gletser & Tumbangkan Sang Hyang Gletser (580 HP)!", storyIntro: "Sang Hyang Gletser membekukan kutub—aktifkan 3 Kristal Gletser untuk memecah zirah esnya!", storyOutro: "Sang Hyang Gletser takluk dan cahaya aurora membuka jalur menuju Chapter 5: Gerbang Angkasa!", difficultyLabel: "Final Ch.4", accentHex: "#38bdf8", skyHex: 0x091b34, fogDensity: 0.0124, sunHex: 0xecf8ff, hemiSkyHex: 0x7dd3fc, relicTarget: 8, defeatTarget: 20, bossName: "Sang Hyang Gletser", bossVariant: "glacier_deity", bossHp: 580, sealTarget: 3, sealKind: "glacier_crystal", sealPositions: [{ id: 0, x: 0, z: -26 }, { id: 1, x: 24, z: 15 }, { id: 2, x: -24, z: 15 }], sentinelHp: 112, sentinelSpeed: 9.4, sentinelChaseRange: 29, sentinelRespawnSec: 5.2 }
    ]
  ),
  // === CHAPTER 5: GERBANG ANGKASA & AWAN (Penutup Sementara · Lv.1–10 -> Global 41–50) ===
  ..._buildChapterLevels(
    { id: 5, biomeId: "sky_throne", accentHex: "#fbbf24", skyHex: 0x18385c, fogDensity: 0.0102, sunHex: 0xfff1c6, hemiSkyHex: 0x93c5fd, relicNoun: "Relik Aether", guardNoun: "Penjaga Angkasa" },
    [
      { name: "Pelataran Awan Fajar", subtitle: "5 Relik Aether · Elang Badai, Tombak Surya & Valkyrie Awan (380 HP)", storyIntro: "Memasuki Chapter 5 (Penutup Sementara)! Lintasi jembatan cahaya & hadapi Elang Badai serta Valkyrie Awan.", storyOutro: "Valkyrie Awan tunduk dan gerbang cahaya menuju Jembatan Langit terbuka lebar.", difficultyLabel: "Ch.5 · Lv.1", accentHex: "#38bdf8", skyHex: 0x183a5e, fogDensity: 0.0098, sunHex: 0xfff4d2, hemiSkyHex: 0x93c5fd, relicTarget: 5, defeatTarget: 12, bossName: "Valkyrie Gerbang Awan", bossVariant: "aether_valkyrie", bossHp: 380, sentinelHp: 88, sentinelSpeed: 8.4, sentinelChaseRange: 26, sentinelRespawnSec: 6.5 },
      { name: "Jembatan Cahaya Suci", subtitle: "6 Relik · Ksatria Cahaya & Valkyrie Aether (420 HP)", storyIntro: "Ksatria Gerbang Cahaya menembakkan tombak energi di sepanjang jembatan cahaya antar pulau awan.", storyOutro: "Jembatan Cahaya aman dan pilar emas menuntun menuju Menara Angin Cakrawala.", difficultyLabel: "Ch.5 · Lv.2", accentHex: "#60a5fa", skyHex: 0x1b3c64, fogDensity: 0.010, sunHex: 0xffefc4, hemiSkyHex: 0xa5b4fc, relicTarget: 6, defeatTarget: 14, bossName: "Valkyrie Aether Agung", bossVariant: "aether_valkyrie", bossHp: 420, sentinelHp: 94, sentinelSpeed: 8.6, sentinelChaseRange: 26.5, sentinelRespawnSec: 6.3 },
      { name: "Menara Angin Cakrawala", subtitle: "6 Relik · Penjaga Awan & Pengawal Cakrawala (455 HP)", storyIntro: "Penjaga Awan Berat menghadang jalur menara saat Pengawal Cakrawala melepaskan berkas langit.", storyOutro: "Menara Angin direbut dan angin hangat membuka jalan ke Teras Bintang Kembar.", difficultyLabel: "Ch.5 · Lv.3", accentHex: "#fbbf24", skyHex: 0x20385e, fogDensity: 0.0102, sunHex: 0xffe8b5, hemiSkyHex: 0xfde68a, relicTarget: 6, defeatTarget: 15, bossName: "Pengawal Cakrawala", bossVariant: "sky_architect", bossHp: 455, sentinelHp: 98, sentinelSpeed: 8.8, sentinelChaseRange: 27, sentinelRespawnSec: 6.1 },
      { name: "Teras Bintang Kembar", subtitle: "7 Relik · 2x Valkyrie Kembar Aether (280 HP)", storyIntro: "Penari Arus Awan dan dua Valkyrie Aether menjaga delapan pulau langit secara bersamaan.", storyOutro: "Kedua Valkyrie tunduk terhormat dan sinar senja mulai mewarnai awan di depan.", difficultyLabel: "Ch.5 · 2 Boss", accentHex: "#c084fc", skyHex: 0x26325c, fogDensity: 0.0104, sunHex: 0xffe0b8, hemiSkyHex: 0xd8b4fe, relicTarget: 7, defeatTarget: 16, bossTarget: 2, bossName: "Valkyrie Kembar Aether", bossVariant: "aether_valkyrie", bossHp: 280, sentinelHp: 104, sentinelSpeed: 9.0, sentinelChaseRange: 27.5, sentinelRespawnSec: 5.9 },
      { name: "Altar Naga Cakrawala", subtitle: "7 Relik · Naga Cakrawala (495 HP)", storyIntro: "Naga Cakrawala melayang di atas lautan awan senja sambil melancarkan pusaran dan meteor langit.", storyOutro: "Naga Cakrawala sirna menjadi debu emas menuju Pelataran Awan Senja.", difficultyLabel: "Ch.5 · Lv.5", accentHex: "#f59e0b", skyHex: 0x2b2d56, fogDensity: 0.0105, sunHex: 0xffd7a3, hemiSkyHex: 0xfcd34d, relicTarget: 7, defeatTarget: 17, bossName: "Naga Cakrawala", bossVariant: "sky_dragon", bossHp: 495, sentinelHp: 108, sentinelSpeed: 9.1, sentinelChaseRange: 28, sentinelRespawnSec: 5.8 },
      { name: "Pelataran Awan Senja", subtitle: "7 Relik · Panglima Angkasa (530 HP)", storyIntro: "Langit senja keemasan menyinari pelataran saat Panglima Angkasa memimpin serangan udara.", storyOutro: "Pelataran Awan Senja ditaklukkan dan pilar kuil di utara mulai bersinar terang.", difficultyLabel: "Ch.5 · Lv.6", accentHex: "#fb923c", skyHex: 0x302952, fogDensity: 0.0106, sunHex: 0xffcfa0, hemiSkyHex: 0xfdba74, relicTarget: 7, defeatTarget: 17, bossName: "Panglima Angkasa", bossVariant: "aether_valkyrie", bossHp: 530, sentinelHp: 112, sentinelSpeed: 9.2, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.6 },
      { name: "Kuil Arsitek Relik", subtitle: "8 Relik · Arsitek Relik Abadi (565 HP)", storyIntro: "Arsitek Relik Abadi menguji kelayakanmu dengan gabungan tombak aether dan berkas langit.", storyOutro: "Arsitek Relik membuka gerbang kembar menuju puncak tertinggi Gerbang Angkasa.", difficultyLabel: "Ch.5 · Lv.7", accentHex: "#a855f7", skyHex: 0x292550, fogDensity: 0.0106, sunHex: 0xffe2ad, hemiSkyHex: 0xd8b4fe, relicTarget: 8, defeatTarget: 18, bossName: "Arsitek Relik Abadi", bossVariant: "sky_architect", bossHp: 565, sentinelHp: 116, sentinelSpeed: 9.3, sentinelChaseRange: 29, sentinelRespawnSec: 5.5 },
      { name: "Gerbang Kembar Langit", subtitle: "8 Relik · Duet Arsitek & Valkyrie (355 HP)", storyIntro: "Arsitek Relik dan Valkyrie Agung berjaga bersama di ambang gerbang emas tertinggi.", storyOutro: "Gerbang Kembar terlampaui dan bulu emas berjatuhan menandakan kehadiran Garuda Sakti.", difficultyLabel: "Ch.5 · 2 Boss", accentHex: "#f59e0b", skyHex: 0x2c254d, fogDensity: 0.0106, sunHex: 0xffdfa8, hemiSkyHex: 0xfbbf24, relicTarget: 8, defeatTarget: 19, bossTarget: 2, bossName: "Duet Penjaga Angkasa", bossVariant: "sky_architect", bossVariant2: "aether_valkyrie", bossHp: 355, bossHp2: 345, sentinelHp: 120, sentinelSpeed: 9.4, sentinelChaseRange: 29.5, sentinelRespawnSec: 5.4 },
      { name: "Puncak Awan Keabadian", subtitle: "8 Relik · Naga Aether Agung (610 HP)", storyIntro: "Naga Aether Agung mengawal jalur terakhir sebelum tahta tertinggi Garuda Sakti.", storyOutro: "Naga Aether tunduk dan tiga Menara Angin menyala di sekitar Tahta Garuda Sakti!", difficultyLabel: "Ch.5 · Lv.9", accentHex: "#fbbf24", skyHex: 0x26214a, fogDensity: 0.0104, sunHex: 0xffe8b0, hemiSkyHex: 0xfde68a, relicTarget: 8, defeatTarget: 20, bossName: "Naga Aether Agung", bossVariant: "sky_dragon", bossHp: 610, sentinelHp: 126, sentinelSpeed: 9.5, sentinelChaseRange: 30, sentinelRespawnSec: 5.2 },
      { name: "Tahta Garuda Sakti", subtitle: "Aktifkan 3 Menara Angin & Tumbangkan Garuda Sakti (680 HP)!", storyIntro: "Garuda Sakti menguasai arus langit—aktifkan 3 Menara Angin untuk meredam badainya & menjatuhkannya!", storyOutro: "Garuda Sakti takluk dan Gerbang Angkasa kembali damai! Kamu menamatkan seluruh 5 Chapter (Penutup Sementara) Ekspedisi Relik 3D!", difficultyLabel: "Final Ch.5", accentHex: "#fbbf24", skyHex: 0x252048, fogDensity: 0.010, sunHex: 0xfff0be, hemiSkyHex: 0xfcd34d, relicTarget: 8, defeatTarget: 22, bossName: "Garuda Sakti", bossVariant: "garuda_sakti", bossHp: 680, sealTarget: 3, sealKind: "wind_tower", sealPositions: [{ id: 0, x: 0, z: -28 }, { id: 1, x: 30, z: 4 }, { id: 2, x: -30, z: 4 }], sentinelHp: 132, sentinelSpeed: 9.6, sentinelChaseRange: 30.5, sentinelRespawnSec: 5.0 }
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
  return { aetherCrystals: 120, characters: { ranger: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, paladin: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, mage: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, dragon_tamer: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, bulwark: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, acrobat: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } }, aquos: { level: 1, xp: 0, points: 1, upgrades: { skillPower: 0, vitality: 0, swiftness: 0 } } }, pets: { ember_fox: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, frost_owl: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, emerald_wisp: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, shadow_bat: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, baby_dragon: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } }, tiger_shark: { level: 1, xp: 0, points: 1, upgrades: { potency: 0, haste: 0, aura: 0 } } } };
}
function bo(t, e) {
  let a = Sn[t] || Sn.ranger, n = e.level - 1, { skillPower: i, vitality: o, swiftness: s } = e.upgrades;
  return { level: e.level, maxHealth: a.maxHealth + n * 110 + o * 120, moveSpeed: Number((a.moveSpeed * (1 + n * 0.012 + s * 0.032)).toFixed(2)), weaponDamageBonus: Math.floor(s / 2) + (e.level >= 8 ? 1 : 0), attackCooldownMult: Math.max(0.68, 1 - s * 0.055), dashCooldown: Math.max(1.25, 2 * (1 - s * 0.06)), skillCooldown: Math.max(6.8, a.skillCooldown * (1 - i * 0.042 - n * 8e-3)), ultiCooldownSec: Math.max(14, Number((19 - i * 0.7 - n * 0.12).toFixed(1))), skillDamageMult: 1 + i * 0.16 + n * 0.035, ultiDamageMult: 1 + i * 0.18 + n * 0.04, extraDragonSeconds: i * 0.35, extraInvulnSeconds: o * 0.14, orbMagnetRadius: 1.8 + o * 0.75 };
}
function cd(t, e) {
  if (t === "none" || !di[t]) {
    return { level: 0, cooldown: 99, damageBonus: 0, baseBoltDamage: 0, multiBoltCount: 0, healAmount: 0, vampiricHealPerHit: 0, manaRegenPerSec: 0, manaOnCast: 0, skillHasteMult: 1, aoeRadius: 0, ultiChargeMult: 1, heroSpeedBonusMult: 1, comboWindowBonusSec: 0, chillDurationBonusSec: 0 };
  }
  let safeProg = e && typeof e === "object" && e.upgrades ? e : { level: 1, xp: 0, points: 0, upgrades: { potency: 0, haste: 0, aura: 0 } };
  let a = di[t] || di.ember_fox, n = Math.max(0, (safeProg.level || 1) - 1), { potency: i = 0, haste: o = 0, aura: s = 0 } = safeProg.upgrades, l = Math.floor(i * 0.85) + Math.floor(n / 2);
  return { level: safeProg.level || 1, cooldown: Math.max(1.05, a.cooldown * (1 - o * 0.085 - n * 0.015)), damageBonus: l, baseBoltDamage: t === "emerald_wisp" || t === "baby_dragon" || t === "tiger_shark" ? 3 + l : 2 + l, multiBoltCount: i >= 4 ? 3 : i >= 2 ? 2 : 1, healAmount: 150 + i * 38 + n * 14, vampiricHealPerHit: t === "shadow_bat" ? 32 + i * 11 + n * 4 : 0, manaRegenPerSec: t === "ember_fox" ? 1.5 + s * 0.65 : t === "baby_dragon" ? 1.15 + s * 0.48 : t === "tiger_shark" ? 0.55 + s * 0.25 : 0.35 + s * 0.15, manaOnCast: t === "emerald_wisp" ? 14 + s * 3 : t === "shadow_bat" ? 5 + s * 2 : t === "baby_dragon" || t === "tiger_shark" ? 4 + s * 1.5 : 0, skillHasteMult: t === "frost_owl" ? 1 + s * 0.075 : 1, aoeRadius: t === "ember_fox" ? 2.6 + i * 0.35 : t === "baby_dragon" ? 2.45 + i * 0.32 : t === "tiger_shark" ? 2.35 + i * 0.3 : t === "shadow_bat" ? 2.2 + i * 0.28 : 0, ultiChargeMult: t === "ember_fox" ? 1 + s * 0.08 : t === "baby_dragon" ? 1 + s * 0.075 : t === "tiger_shark" ? 1 + s * 0.065 : t === "shadow_bat" ? 1 + s * 0.055 : 1 + s * 0.03, heroSpeedBonusMult: t === "frost_owl" ? 1 + s * 0.028 : t === "tiger_shark" ? 1 + s * 0.025 : t === "baby_dragon" ? 1 + s * 0.022 : t === "shadow_bat" ? 1 + s * 0.018 : 1 + s * 0.012, comboWindowBonusSec: t === "emerald_wisp" ? s * 0.5 : s * 0.15, chillDurationBonusSec: t === "frost_owl" ? s * 0.55 : t === "tiger_shark" ? 0.75 + s * 0.35 : 0 };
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
  dragon_tamer: 22000,
  aquos: 25500
};
var PET_SHOP_COSTS = {
  ember_fox: 0,
  frost_owl: 4200,
  emerald_wisp: 7800,
  shadow_bat: 13500,
  baby_dragon: 0,
  tiger_shark: 16500
};
var WEAPON_SHOP_COSTS = {
  sword: 0,
  bow: 3200,
  hammer: 6400,
  staff: 11500,
  trident: 15800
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
  { id: "weapon", label: "Sigil Senjata", starterId: "tool_relic_blade" },
  { id: "cloak", label: "Mantel Kostum", starterId: "cloak_slate_wanderer" },
  { id: "artifact", label: "Inti Relik", starterId: "core_amber_prism" }
];
var EQUIPMENT_ITEMS = {
  tool_relic_blade: {
    id: "tool_relic_blade",
    slot: "weapon",
    name: "Sigil Bilah Gesit",
    roleLabel: "Kecepatan Serang",
    cost: 0,
    starter: true,
    weaponType: "sword",
    accentHex: "#38bdf8",
    effectText: "-8% CD Serangan Senjata",
    stats: { attackCooldownMult: 0.92 },
    visual: { weaponGlow: 0x38bdf8, weaponEmissive: 0x0ea5e9, weaponVariant: "blade_sigil" }
  },
  tool_titan_breaker: {
    id: "tool_titan_breaker",
    slot: "weapon",
    name: "Sigil Pemecah Titan",
    roleLabel: "Daya Hantam Senjata",
    cost: 4500,
    starter: false,
    weaponType: "hammer",
    accentHex: "#f59e0b",
    effectText: "+2 Damage Serangan Senjata",
    stats: { weaponDamageBonus: 2 },
    visual: { weaponGlow: 0xfbbf24, weaponEmissive: 0xd97706, weaponVariant: "titan_crest" }
  },
  tool_astral_conduit: {
    id: "tool_astral_conduit",
    slot: "weapon",
    name: "Sigil Konduit Aether",
    roleLabel: "Jangkauan Teknik",
    cost: 12000,
    starter: false,
    weaponType: "staff",
    accentHex: "#c084fc",
    effectText: "+20% Radius Skill Senjata & Hero",
    stats: { skillRadiusMult: 1.2 },
    visual: { weaponGlow: 0xe879f9, weaponEmissive: 0xa855f7, weaponVariant: "astral_ring" }
  },
  cloak_slate_wanderer: {
    id: "cloak_slate_wanderer",
    slot: "cloak",
    name: "Mantel Penjelajah",
    roleLabel: "Ketahanan Dasar",
    cost: 0,
    starter: true,
    accentHex: "#94a3b8",
    effectText: "+90 HP Maksimal",
    stats: { maxHealthBonus: 90 },
    visual: { cloakColor: 0x334155, accentColor: 0x94a3b8, accentEmissive: 0x475569, cloakVariant: "wanderer_clasp" }
  },
  cloak_gale_weaver: {
    id: "cloak_gale_weaver",
    slot: "cloak",
    name: "Mantel Angin Zamrud",
    roleLabel: "Kelincahan & Dash",
    cost: 3600,
    starter: false,
    accentHex: "#34d399",
    effectText: "+10% Gerak · -15% CD Dash",
    stats: { moveSpeedMult: 1.1, dashCooldownMult: 0.85 },
    visual: { cloakColor: 0x065f46, accentColor: 0x34d399, accentEmissive: 0x059669, cloakVariant: "gale_wings" }
  },
  cloak_gilded_aegis: {
    id: "cloak_gilded_aegis",
    slot: "cloak",
    name: "Mantel Aegis Emas",
    roleLabel: "Benteng Perisai",
    cost: 9800,
    starter: false,
    accentHex: "#fbbf24",
    effectText: "+110 Ketahanan Perisai",
    stats: { shieldHpBonus: 110 },
    visual: { cloakColor: 0x7c2d12, accentColor: 0xfbbf24, accentEmissive: 0xd97706, cloakVariant: "aegis_mantle" }
  },
  core_amber_prism: {
    id: "core_amber_prism",
    slot: "artifact",
    name: "Prisma Penarik Relik",
    roleLabel: "Eksplorasi Relik",
    cost: 0,
    starter: true,
    accentHex: "#fbbf24",
    effectText: "+1.2m Magnet Relik & Interaksi",
    stats: { orbMagnetBonus: 1.2, interactRangeBonus: 0.8 },
    visual: { crystalColor: 0xfef08a, crystalEmissive: 0xf59e0b, visorColor: 0x38bdf8, visorEmissive: 0x0284c7, artifactVariant: "amber_prism" }
  },
  core_tempest_eye: {
    id: "core_tempest_eye",
    slot: "artifact",
    name: "Inti Mata Badai",
    roleLabel: "Ritme Skill",
    cost: 5400,
    starter: false,
    accentHex: "#22d3ee",
    effectText: "-14% Cooldown Skill",
    stats: { skillCooldownMult: 0.86 },
    visual: { crystalColor: 0xa5f3fc, crystalEmissive: 0x06b6d4, visorColor: 0x67e8f9, visorEmissive: 0x0891b2, artifactVariant: "tempest_eye" }
  },
  core_crimson_sun: {
    id: "core_crimson_sun",
    slot: "artifact",
    name: "Inti Surya Gerhana",
    roleLabel: "Pengisi Ultimate",
    cost: 14500,
    starter: false,
    accentHex: "#fb7185",
    effectText: "+22% Pengisian Ultimate",
    stats: { ultiChargeMult: 1.22 },
    visual: { crystalColor: 0xfecdd3, crystalEmissive: 0xf43f5e, visorColor: 0xfda4af, visorEmissive: 0xe11d48, artifactVariant: "crimson_sun" }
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
  let maxHealthBonus = 0, shieldHpBonus = 0, weaponDamageBonus = 0, attackCooldownMult = 1, moveSpeedMult = 1, dashCooldownMult = 1, skillCooldownMult = 1, skillDamageBonus = 0, skillRadiusMult = 1, ultiChargeMult = 1, orbMagnetBonus = 0, interactRangeBonus = 0;
  for (let i = 0; i < items.length; i++) {
    let st = items[i].stats || {};
    if (st.maxHealthBonus) maxHealthBonus += st.maxHealthBonus;
    if (st.shieldHpBonus) shieldHpBonus += st.shieldHpBonus;
    if (st.weaponDamageBonus) weaponDamageBonus += st.weaponDamageBonus;
    if (st.attackCooldownMult) attackCooldownMult *= st.attackCooldownMult;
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
    attackCooldownMult: Number(attackCooldownMult.toFixed(3)),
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
      weaponVariant: wItem.visual.weaponVariant || "blade_sigil",
      cloakVariant: cItem.visual.cloakVariant || "wanderer_clasp",
      artifactVariant: aItem.visual.artifactVariant || "amber_prism",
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
  dragon_tamer: "controller",
  aquos: "controller"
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
  enter_lv_21: { tag: "Ch.3 · Lv.1", text: "Pesisir karang basah berdebur — waspadai sergapan Ikan Petarung!", accentHex: "#22d3ee" },
  enter_lv_22: { tag: "Ch.3 · Lv.2", text: "Ubur-ubur Arus melayang di lagun — hindari cincin airnya!", accentHex: "#06b6d4" },
  enter_lv_23: { tag: "Ch.3 · Lv.3", text: "Penjaga Karang bercangkang tebal mengawal gugusan teras!", accentHex: "#38bdf8" },
  enter_lv_24: { tag: "Ch.3 · Lv.4", text: "Dua Penjaga Karang menutup terusan — jaga jarak saat jepitan merah muncul!", accentHex: "#14b8a6" },
  enter_lv_25: { tag: "Ch.3 · Lv.5", text: "Palung toska bercahaya — tumbangkan Penguasa Palung Karang!", accentHex: "#0ea5e9" },
  enter_lv_26: { tag: "Ch.3 · Lv.6", text: "Pilar laut memagari benteng arus — rebut Relik Samudra!", accentHex: "#22d3ee" },
  enter_lv_27: { tag: "Ch.3 · Lv.7", text: "Cincin Pusaran bergolak — gunakan Perisai atau Dash hindari arus!", accentHex: "#38bdf8" },
  enter_lv_28: { tag: "Ch.3 · Lv.8", text: "Air pasang membuka Kuil Terumbu — hadapi Duet Pengawal Samudra!", accentHex: "#06b6d4" },
  enter_lv_29: { tag: "Ch.3 · Lv.9", text: "Mata pusaran di depan mata — kalahkan Leviathan Badai!", accentHex: "#0284c7" },
  enter_lv_30: { tag: "Ch.3 · Lv.10", text: "Aktifkan 3 Mercusuar Arus untuk memecah tameng badai Baruna!", accentHex: "#06b6d4" },
  enter_lv_31: { tag: "Ch.4 · Lv.1", text: "Dataran es biru-keperakan membeku — waspadai terkaman Pemburu Kutub!", accentHex: "#38bdf8" },
  enter_lv_32: { tag: "Ch.4 · Lv.2", text: "Yeti Gletser berpatroli di tepi danau es — hindari gelombang dinginnya!", accentHex: "#67e8f9" },
  enter_lv_33: { tag: "Ch.4 · Lv.3", text: "Pilar kristal kutub memagari lembah — rebut Relik Kutub!", accentHex: "#7dd3fc" },
  enter_lv_34: { tag: "Ch.4 · Lv.4", text: "Dua Kolosus Kutub menghadang lintasan — gunakan Dash saat tanda merah muncul!", accentHex: "#93c5fd" },
  enter_lv_35: { tag: "Ch.4 · Lv.5", text: "Istana badai salju terbuka — berlindung di api unggun saat badai turun!", accentHex: "#818cf8" },
  enter_lv_36: { tag: "Ch.4 · Lv.6", text: "Gua Wyrm Es bergetar — tahan napas es dengan Perisai atau Dash!", accentHex: "#22d3ee" },
  enter_lv_37: { tag: "Ch.4 · Lv.7", text: "Cahaya aurora menerangi gletser — tumbangkan Panglima Kutub!", accentHex: "#60a5fa" },
  enter_lv_38: { tag: "Ch.4 · Lv.8", text: "Duet Penguasa Beku menjaga altar — jaga posisi saat badai menguat!", accentHex: "#38bdf8" },
  enter_lv_39: { tag: "Ch.4 · Lv.9", text: "Puncak Antartika di depan mata — kalahkan Naga Gletser Kuno!", accentHex: "#0ea5e9" },
  enter_lv_40: { tag: "Ch.4 · Lv.10", text: "Aktifkan 3 Kristal Gletser untuk memecah zirah Sang Hyang Gletser!", accentHex: "#38bdf8" },
  enter_lv_41: { tag: "Ch.5 · Lv.1", text: "Pelataran awan terbuka — waspadai tukikan Elang Badai!", accentHex: "#38bdf8" },
  enter_lv_42: { tag: "Ch.5 · Lv.2", text: "Ksatria Cahaya menjaga jembatan — tahan tombaknya dengan Perisai atau Dash!", accentHex: "#60a5fa" },
  enter_lv_43: { tag: "Ch.5 · Lv.3", text: "Penjaga Awan berjaga di menara — rebut Relik Aether!", accentHex: "#fbbf24" },
  enter_lv_44: { tag: "Ch.5 · Lv.4", text: "Penari Arus Awan dan dua Valkyrie mengawal teras bintang!", accentHex: "#c084fc" },
  enter_lv_45: { tag: "Ch.5 · Lv.5", text: "Naga Cakrawala melayang di atas awan senja — hindari jalur merah!", accentHex: "#f59e0b" },
  enter_lv_46: { tag: "Ch.5 · Lv.6", text: "Pelataran senja berpijar — tumbangkan Panglima Angkasa!", accentHex: "#fb923c" },
  enter_lv_47: { tag: "Ch.5 · Lv.7", text: "Kuil Arsitek menyala — gunakan Altar Aether untuk memulihkan Mana!", accentHex: "#a855f7" },
  enter_lv_48: { tag: "Ch.5 · Lv.8", text: "Duet Penjaga Angkasa menghadang di ambang gerbang emas!", accentHex: "#f59e0b" },
  enter_lv_49: { tag: "Ch.5 · Lv.9", text: "Puncak awan di depan mata — kalahkan Naga Aether Agung!", accentHex: "#fbbf24" },
  enter_lv_50: { tag: "Ch.5 · Final", text: "Aktifkan 3 Menara Angin untuk menjatuhkan Garuda Sakti!", accentHex: "#fbbf24" },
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
  lv30_beacon_1: { tag: "Mercusuar 1/3", text: "Mercusuar Arus 1 menyala — pusaran badai mulai goyah!", accentHex: "#22d3ee" },
  lv30_beacon_2: { tag: "Mercusuar 2/3", text: "Dua mercusuar aktif — tameng badai Baruna retak!", accentHex: "#38bdf8" },
  lv30_beacon_3: { tag: "3/3 Mercusuar", text: "Tameng badai pecah! Serang Baruna sekarang!", accentHex: "#fbbf24" },
  lv30_baruna_down: { tag: "Baruna Takluk", text: "Baruna tumbang dan badai reda! Masuki Gerbang Suci!", accentHex: "#34d399" },
  lv40_crystal_1: { tag: "Kristal 1/3", text: "Kristal Gletser 1 pecah — zirah es mulai goyah!", accentHex: "#22d3ee" },
  lv40_crystal_2: { tag: "Kristal 2/3", text: "Dua kristal aktif — lapisan es Sang Hyang Gletser retak!", accentHex: "#38bdf8" },
  lv40_crystal_3: { tag: "3/3 Kristal", text: "Zirah gletser pecah! Serang Sang Hyang Gletser sekarang!", accentHex: "#fbbf24" },
  lv40_glacier_down: { tag: "Gletser Takluk", text: "Sang Hyang Gletser tumbang! Masuki Gerbang Suci!", accentHex: "#34d399" },
  lv50_tower_1: { tag: "Menara 1/3", text: "Menara Angin 1 aktif — arus badai Garuda mulai melemah!", accentHex: "#38bdf8" },
  lv50_tower_2: { tag: "Menara 2/3", text: "Dua menara aktif — sayap angin Garuda Sakti goyah!", accentHex: "#fbbf24" },
  lv50_tower_3: { tag: "3/3 Menara", text: "Arus angin reda! Garuda Sakti jatuh — serang sekarang!", accentHex: "#fbbf24" },
  lv50_garuda_down: { tag: "Garuda Takluk", text: "Garuda Sakti takluk! Masuki Gerbang Suci untuk tamat!", accentHex: "#34d399" },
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
  if (cfg.sealKind === "tide_beacon") return "Aktifkan 3 Mercusuar";
  if (cfg.sealKind === "glacier_crystal") return "Aktifkan 3 Kristal";
  if (cfg.sealKind === "wind_tower") return "Aktifkan 3 Menara";
  if (lv === 10 || (cfg.sealTarget || 0) > 0) return "Nyalakan 4 Segel";
  if (cfg.biomeId === "mist_crater") return "Dash Hindari Bara";
  if (cfg.biomeId === "coral_maelstrom") return "Dash Hindari Arus";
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
  if (sk === "beacon_locked") {
    return { tag: "BADAI BARUNA", text: "Aktifkan 3 Mercusuar", accentHex: "#22d3ee" };
  }
  if (sk === "crystal_locked") {
    return { tag: "ZIRAH GLETSER", text: "Aktifkan 3 Kristal", accentHex: "#38bdf8" };
  }
  if (sk === "tower_locked") {
    return { tag: "ARUS GARUDA", text: "Aktifkan 3 Menara", accentHex: "#fbbf24" };
  }
  if (sk === "enrage") {
    return { tag: "FASE MURKA", text: "Siapkan Dash & Perisai", accentHex: "#f43f5e" };
  }
  if (sk === "dragon_takeoff" || sk === "dragon_swoop_tg" || sk === "garuda_dive") {
    return { tag: "TUKIKAN LANGIT", text: "Dash Keluar Jalur", accentHex: "#f97316" };
  }
  if (sk === "garuda_gale") {
    return shieldReady
      ? { tag: "GELOMBANG ANGIN", text: "Tahan Perisai / Dash", accentHex: "#fbbf24" }
      : { tag: "GELOMBANG ANGIN", text: "Dash Samping Cepat", accentHex: "#f43f5e" };
  }
  if (sk === "ember_jet") {
    return shieldReady
      ? { tag: "SEMBURAN BARA", text: "Tahan Perisai / Dash", accentHex: "#f97316" }
      : { tag: "SEMBURAN BARA", text: "Dash Samping Jalur", accentHex: "#fb923c" };
  }
  if (sk === "tidal_wave") {
    return shieldReady
      ? { tag: "GELOMBANG PASANG", text: "Tahan Perisai / Lompat", accentHex: "#fbbf24" }
      : { tag: "GELOMBANG PASANG", text: "Dash / Lompat Ombak", accentHex: "#22d3ee" };
  }
  if (sk === "glacier_spire") {
    return shieldReady
      ? { tag: "KRISTAL GLETSER", text: "Dash / Tahan Perisai", accentHex: "#fbbf24" }
      : { tag: "KRISTAL GLETSER", text: "Dash Samping Cepat", accentHex: "#f43f5e" };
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
  let isBeaconLevel = lv.sealKind === "tide_beacon";
  let isCrystalLevel = lv.sealKind === "glacier_crystal";
  let isTowerLevel = lv.sealKind === "wind_tower";
  let mPlan = lv.missionPlan || getLevelMissionPlan(levelId, lv);
  let mType = mPlan.type || MISSION_TYPES.RELIC_HUNT;
  let mObj = ctx.missionObj && ctx.missionObj.type === mType ? ctx.missionObj : null;
  let isSpecialMission = mType !== MISSION_TYPES.RELIC_HUNT && mType !== MISSION_TYPES.CHAPTER_BOSS;
  let mDone = Boolean(mObj && mObj.state === MISSION_STATES.COMPLETED);
  let mFailed = Boolean(mObj && mObj.state === MISSION_STATES.FAILED);
  let mBadge = mObj ? formatMissionHudBadge(mObj) : null;

  let relicsDone = relics >= lv.relicTarget;
  let defeatsDone = defeats >= lv.defeatTarget;
  let sealsDone = sealTarget <= 0 || sealsLit >= sealTarget;
  let bossDone = !hasBoss || bossDefeats >= bossTarget;
  let eggDone = !hasEgg || eggCollected;
  let portalReady = Boolean(ctx.portalAwakened) || (
    isSpecialMission
      ? (mDone && (!mPlan.requiresBossAfter || bossDone))
      : (relicsDone && defeatsDone && sealsDone && bossDone && eggDone)
  );
  let victoryDone = status === "victory";

  let phase = QUEST_PHASES.EXPLORE_RELICS;
  let headline = isSpecialMission
    ? (mBadge ? mBadge.label : mPlan.shortTag)
    : `Kumpulkan Relik (${Math.min(relics, lv.relicTarget)}/${lv.relicTarget}) & taklukkan Penjaga`;
  if (status === "victory") {
    phase = QUEST_PHASES.VICTORY;
    headline = `${lv.chapterLabel} tuntas!`;
  } else if (status === "gameover" || mFailed) {
    phase = QUEST_PHASES.GAMEOVER;
    headline = mFailed && mType === MISSION_TYPES.DEFEND_CORE ? "Inti Relik hancur — coba lagi." : "Ekspedisi terhenti — coba lagi.";
  } else if (portalReady) {
    phase = QUEST_PHASES.ENTER_PORTAL;
    headline = "Gerbang Suci terbuka!";
  } else if (isSpecialMission && !mDone) {
    phase = QUEST_PHASES.ACTIVATE_SEALS;
    headline = mBadge ? mBadge.label : mPlan.shortTag;
  } else if (hasEgg && bossDone && !eggDone) {
    phase = QUEST_PHASES.CLAIM_EGG;
    headline = "Ambil Telur Naga di tengah arena!";
  } else if (!isSpecialMission && sealTarget > 0 && !sealsDone) {
    phase = QUEST_PHASES.ACTIVATE_SEALS;
    headline = isValveLevel
      ? `Katup Kawah (${Math.min(sealsLit, sealTarget)}/${sealTarget})`
      : isBeaconLevel
        ? `Mercusuar (${Math.min(sealsLit, sealTarget)}/${sealTarget})`
        : isCrystalLevel
          ? `Kristal (${Math.min(sealsLit, sealTarget)}/${sealTarget})`
          : isTowerLevel
            ? `Menara (${Math.min(sealsLit, sealTarget)}/${sealTarget})`
            : `Segel (${Math.min(sealsLit, sealTarget)}/${sealTarget})`;
  } else if (hasBoss && !bossDone && (isSpecialMission ? (mPlan.requiresBossAfter && mDone) : (relicsDone || sealTarget > 0))) {
    phase = QUEST_PHASES.DEFEAT_BOSS;
    headline = `Kalahkan ${lv.bossName || "Bos"}`;
  } else if (!isSpecialMission && cpTotal > 0 && cpReached === 0 && relics === 0 && defeats === 0) {
    phase = QUEST_PHASES.ENTER_ZONE;
    headline = "Ikuti tugu cahaya menuju Relik";
  }

  let steps = [];
  if (isSpecialMission) {
    let mCur = mObj ? (mType === MISSION_TYPES.ELITE_HUNT ? (mObj.elitesDead || 0) : mType === MISSION_TYPES.DEFEND_CORE ? Math.max(0, Math.round((mPlan.durationSec || 30) - (mObj.timerSec || 0))) : (mObj.progress || 0)) : 0;
    let mTgt = mPlan.target || 1;
    steps.push({
      id: "mission_primary",
      label: mPlan.shortTag,
      current: Math.min(mTgt, mCur),
      target: mTgt,
      done: mDone,
      status: mDone ? "done" : "active"
    });
    if (mPlan.requiresBossAfter && hasBoss) {
      steps.push({
        id: "boss",
        label: `Kalahkan ${lv.bossName || "Bos"}`,
        current: Math.min(bossDefeats, bossTarget),
        target: bossTarget,
        done: bossDone,
        status: bossDone ? "done" : mDone ? "active" : "pending"
      });
    }
    steps.push({
      id: "portal",
      label: "Gerbang Suci",
      current: victoryDone ? 1 : 0,
      target: 1,
      done: victoryDone,
      status: victoryDone ? "done" : phase === QUEST_PHASES.ENTER_PORTAL ? "active" : "pending"
    });
  } else {
    steps = [
      {
        id: "relics",
        label: "Relik Kuno",
        current: Math.min(relics, lv.relicTarget),
        target: lv.relicTarget,
        done: relicsDone,
        status: relicsDone ? "done" : phase === QUEST_PHASES.EXPLORE_RELICS || phase === QUEST_PHASES.ENTER_ZONE ? "active" : "pending"
      },
      {
        id: "defeats",
        label: "Penjaga",
        current: Math.min(defeats, lv.defeatTarget),
        target: lv.defeatTarget,
        done: defeatsDone,
        status: defeatsDone ? "done" : phase === QUEST_PHASES.EXPLORE_RELICS ? "active" : "pending"
      }
    ];
    if (sealTarget > 0) {
      steps.push({
        id: "seals",
        label: isValveLevel ? "Katup Kawah" : isBeaconLevel ? "Mercusuar" : isCrystalLevel ? "Kristal" : isTowerLevel ? "Menara" : "Segel Naga",
        current: Math.min(sealsLit, sealTarget),
        target: sealTarget,
        done: sealsDone,
        status: sealsDone ? "done" : phase === QUEST_PHASES.ACTIVATE_SEALS ? "active" : "pending"
      });
    }
    if (hasBoss) {
      steps.push({
        id: "boss",
        label: `Kalahkan ${lv.bossName || "Bos"}`,
        current: Math.min(bossDefeats, bossTarget),
        target: bossTarget,
        done: bossDone,
        status: bossDone ? "done" : phase === QUEST_PHASES.DEFEAT_BOSS ? "active" : "pending"
      });
    }
    if (hasEgg) {
      steps.push({
        id: "egg",
        label: "Telur Naga",
        current: eggDone ? 1 : 0,
        target: 1,
        done: eggDone,
        status: eggDone ? "done" : phase === QUEST_PHASES.CLAIM_EGG ? "active" : "pending"
      });
    }
    steps.push({
      id: "portal",
      label: "Gerbang Suci",
      current: victoryDone ? 1 : 0,
      target: 1,
      done: victoryDone,
      status: victoryDone ? "done" : phase === QUEST_PHASES.ENTER_PORTAL ? "active" : "pending"
    });
  }

  let reqSteps = steps.filter((s) => !s.optional);
  let meta = QUEST_PHASE_META[phase] || QUEST_PHASE_META.explore_relics;
  let phaseLabel = isSpecialMission && phase === QUEST_PHASES.ACTIVATE_SEALS
    ? (mBadge ? mBadge.label : mPlan.shortTag)
    : phase === QUEST_PHASES.ACTIVATE_SEALS
      ? (isValveLevel ? "Katup Kawah" : isBeaconLevel ? "Mercusuar" : isCrystalLevel ? "Kristal Es" : isTowerLevel ? "Menara Angin" : meta.label)
      : meta.label;
  let phaseAccent = isSpecialMission && mBadge
    ? mBadge.accentHex
    : phase === QUEST_PHASES.ACTIVATE_SEALS
      ? (isValveLevel ? "#fb923c" : isBeaconLevel ? "#22d3ee" : isCrystalLevel ? "#38bdf8" : isTowerLevel ? "#fbbf24" : meta.accentHex)
      : meta.accentHex;
  return {
    phase,
    phaseLabel,
    accentHex: phaseAccent,
    headline,
    steps,
    completedRequired: reqSteps.filter((s) => s.done).length,
    totalRequired: reqSteps.length,
    portalReady,
    missionType: mType,
    missionBadge: mBadge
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
  pickNextBiomeArchetype,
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
  MISSION_TYPES,
  MISSION_STATES,
  MISSION_TYPE_META,
  CHAPTER_LEVEL_ROTATION,
  getLevelMissionPlan,
  createDefaultMissionSnapshot,
  sanitizeMissionSyncPayload,
  formatMissionHudBadge,
  Ky as isLevelUnlocked,
  nu,
  uh,
  zl
};
