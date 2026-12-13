var Ul = [{ id: 0, name: "Relik Fajar Utara", x: 0, z: -34, colorHex: "#f59e0b" }, { id: 1, name: "Relik Sungai Timur", x: 36, z: -12, colorHex: "#10b981" }, { id: 2, name: "Relik Jurang Barat", x: -38, z: -10, colorHex: "#06b6d4" }, { id: 3, name: "Relik Menara Selatan", x: 22, z: 38, colorHex: "#a855f7" }, { id: 4, name: "Relik Lembah Barat Daya", x: -30, z: 34, colorHex: "#f43f5e" }, { id: 5, name: "Relik Altar Timur Laut", x: 34, z: -36, colorHex: "#eab308" }, { id: 6, name: "Relik Tebing Barat Laut", x: -42, z: -40, colorHex: "#ec4899" }, { id: 7, name: "Relik Puncak Tenggara", x: 42, z: 36, colorHex: "#6366f1" }], Vi = { sword: { id: "sword", keyNum: "1", name: "Pedang Aether", title: "Tebasan Kilat & Gelombang Sabit", damage: 2, range: 4, cooldown: 0.4, colorHex: "#38bdf8", specialTitle: "Sabit Penembus", specialSummary: "Setiap ayunan melepaskan gelombang sabit cahaya sejauh 10m yang menembus banyak musuh sekaligus.", finisherSummary: "Serangan ke-3: Putaran Badai 360\xB0 (+1 dmg, hempas musuh & lepas 3 gelombang sabit!).", weaponSkillName: "Tebasan Sabit Badai", weaponSkillCooldown: 6.5, weaponSkillSummary: "25 Mana (Q): Menerjang berputar sambil melepaskan 5 sabit energi berkecepatan tinggi yang menembus & membelah peluru." }, hammer: { id: "hammer", keyNum: "2", name: "Palu Titan", title: "Hantaman Gempa & Penghancur Peluru", damage: 4, range: 4.6, cooldown: 0.84, colorHex: "#f59e0b", specialTitle: "Gelombang Gempa", specialSummary: "Hantaman tanah melumpuhkan musuh (1.5 dtk), membatalkan skill musuh, & menghancurkan peluru di sekitar.", finisherSummary: "Serangan ke-3: 3 Pilar Magma meledak ke depan (+2 dmg area & lumpuh 2.2 dtk!).", weaponSkillName: "Hantaman Gempa Titan", weaponSkillCooldown: 8, weaponSkillSummary: "25 Mana (Q): Melompat & menghantamkan Palu Titan ke tanah hingga meledakkan 3 pilar magma beruntun & melumpuhkan musuh (2 dtk)." }, staff: { id: "staff", keyNum: "3", name: "Tongkat Busur", title: "Bola Pelacak & Petir Berantai", damage: 2, range: 20, cooldown: 0.48, colorHex: "#c084fc", specialTitle: "Petir Berantai", specialSummary: "Bola astral melacak target otomatis & menyambar hingga 2 musuh di dekatnya dengan kilatan petir.", finisherSummary: "Serangan ke-3: Tembak 3 Bola Pelacak sekaligus yang meledak menjadi Nova Astral!", weaponSkillName: "Badai Petir Astral", weaponSkillCooldown: 7, weaponSkillSummary: "25 Mana (Q): Mengangkat tongkat ke udara & melepaskan 5 Bola Astral berantai petir yang melacak musuh!" }, bow: { id: "bow", keyNum: "4", name: "Busur Rimba", title: "Anak Panah Nyata & Tembakan Balistik", damage: 3, range: 22, cooldown: 0.44, colorHex: "#10b981", specialTitle: "Anak Panah Nyata", specialSummary: "Menembakkan anak panah fisik 3D berkecepatan tinggi dengan lengkungan balistik yang menancap di tanah.", finisherSummary: "Serangan ke-3: Lompat & lepas 3 Panah Penembus emas-zamrud secara mendatar!", weaponSkillName: "Hujan Panah Rimba", weaponSkillCooldown: 7, weaponSkillSummary: "25 Mana (Q): Menembakkan 1 panah pemanggil ke langit lalu menurunkan hujan 18 panah nyata di area musuh!" } }, Sn = { ranger: { id: "ranger", name: "Kael", title: "Penjelajah Rimba", maxHealth: 900, moveSpeed: 7.8, defaultWeapon: "bow", bonusMeleeDamage: 0, staffCooldownMult: 1, skillName: "Jaring Angin Rimba", skillCooldown: 10.5, skillSummary: "40 Mana: Ledakkan pusaran angin rimba yang mendorong & membekukan gerak musuh + lari cepat 3.5 dtk & 5 panah zamrud.", comboBonusSummary: "Combo 3+ (60 Mana): Lepaskan 9 panah penembus badai + lari cepat 5.5 dtk & gelombang angin lebih luas!", ultiName: "Panggil Harimau Agung", ultiSummary: "Summon Harimau Agung (14 dtk, ber-HP & memancing musuh) yang menerkam lincah + tembak 12 panah angin 360\xB0!", accentHex: "#10b981", tunicColor: 1990491, capeColor: 14251782, hatColor: 7028262 }, paladin: { id: "paladin", name: "Raka", title: "Ksatria Baja", maxHealth: 1200, moveSpeed: 6.5, defaultWeapon: "hammer", bonusMeleeDamage: 1, staffCooldownMult: 1.05, skillName: "Benteng Cahaya Suci", skillCooldown: 11.5, skillSummary: "40 Mana: Hantam gelombang cahaya suci yang memulihkan +95 HP, membersihkan kutukan, menghancurkan peluru & melumpuhkan musuh (1.6 dtk).", comboBonusSummary: "Combo 3+ (60 Mana): Pulih +150 HP + 3 Pilar Cahaya menghujam musuh terdekat dengan stun lebih lama!", ultiName: "Golem Titan & Gempa Palu", ultiSummary: "Summon Golem Tanah raksasa (14 dtk, ber-HP & memancing musuh) + hantaman Palu Titan berretakan tanah (7.2m) & pulih +140 HP!", accentHex: "#f59e0b", tunicColor: 3359061, capeColor: 12131356, hatColor: 6583435 }, mage: { id: "mage", name: "Lyra", title: "Penyihir Jahat", maxHealth: 850, moveSpeed: 7.2, defaultWeapon: "staff", bonusMeleeDamage: 0, staffCooldownMult: 0.8, skillName: "Bangkitkan Mayat Hidup", skillCooldown: 12.5, skillSummary: "40 Mana: Bangkitkan 2\u20134 Mayat Hidup penyeimbang (jumlah & HP sesuai level, 12 dtk) untuk membantu serangan & memancing musuh + ledakan kutukan!", comboBonusSummary: "Combo 3+ (60 Mana): Tambah 1 Mayat Hidup ekstra, hisap +100 HP, & lepaskan 6 bola kutukan Abyss!", ultiName: "Penyihir Iblis Bersayap", ultiSummary: "Berubah menjadi Penyihir Iblis Bersayap (terbang 9 dtk), buka Pusaran Abyss, & lepaskan kawanan Kelelawar Bayangan kamikaze sesuai level!", accentHex: "#e11d48", tunicColor: 2034734, capeColor: 10033947, hatColor: 1247004 }, dragon_tamer: { id: "dragon_tamer", name: "Vael", title: "Pengendali Api", maxHealth: 1e3, moveSpeed: 7.3, defaultWeapon: "sword", bonusMeleeDamage: 0, staffCooldownMult: 0.92, skillName: "Semburan Api Neraka", skillCooldown: 11, skillSummary: "40 Mana: Lepaskan 8 bola api menyebar + 3 Pilar Magma di sekitar musuh (murni sihir api!).", comboBonusSummary: "Combo 3+ (60 Mana): Badai 14 bola api spiral + cincin ledakan inferno membakar area luas!", ultiName: "Naga Api / Tornado Api", ultiSummary: "Summon / Wujud: (1) Pakai Naga \u2014 terbang menunggang Naga sambil menyemburkan api; (2) Tanpa Naga \u2014 ciptakan Tornado Api raksasa yang menyedot & membakar musuh!", accentHex: "#ef4444", tunicColor: 8330525, capeColor: 16096779, hatColor: 1976635 }, bulwark: { id: "bulwark", name: "Bram", title: "Benteng Besi", maxHealth: 1380, moveSpeed: 6.1, defaultWeapon: "hammer", bonusMeleeDamage: 2, staffCooldownMult: 1.12, skillName: "Hantaman Bastion", skillCooldown: 12, skillSummary: "40 Mana: Hantaman gempa perisai (5.8m) yang melumpuhkan musuh, menghancurkan peluru, memulihkan +85 HP & perkuat zirah 4.5 dtk.", comboBonusSummary: "Combo 3+ (60 Mana): Gempa Bastion 7.2m, pulih +135 HP & 3 Pilar Batu meledak menghancurkan kepungan!", ultiName: "Amukan Titan", ultiSummary: "Hantamkan kawah gempa 3 gelombang (8.2m), stun massal 3 dtk, aktifkan Perisai Bastion 6 dtk & pulih +180 HP!", accentHex: "#94a3b8", tunicColor: 3359061, capeColor: 9584654, hatColor: 4674921 }, acrobat: { id: "acrobat", name: "Tara", title: "Penari Bilah", maxHealth: 820, moveSpeed: 8.6, defaultWeapon: "sword", bonusMeleeDamage: 1, staffCooldownMult: 0.9, skillName: "Langkah Bayangan", skillCooldown: 8.8, skillSummary: "35 Mana: Melesat menembus kepungan (i-frame), tebasan sabit ganda & 5 belati bayangan pelacak + lari cepat 4 dtk.", comboBonusSummary: "Combo 3+ (55 Mana): Tebasan silang luas + 9 belati bayangan penembus & pemulihan stamina dash instan!", ultiName: "Badai Seribu Bilah", ultiSummary: "Berputar cepat dalam badai 16 gelombang sabit sian 360\xB0 beruntun selama 3.6 dtk dengan kelincahan tinggi!", accentHex: "#06b6d4", tunicColor: 989738, capeColor: 947344, hatColor: 1461859 } }, di = { ember_fox: { id: "ember_fox", name: "Rubah Bara", role: "Penyerang Ledak & Mana", skillSummary: "Menembakkan Bola Api peledak area (splash damage) & memulihkan Mana pasif setiap detik.", accentHex: "#fb923c", bodyColor: 10105874, coreColor: 16347926, cooldown: 2.1 }, frost_owl: { id: "frost_owl", name: "Burung Es", role: "Pengendali Beku & Haste", skillSummary: "Menembakkan Tombak Es (-55% gerak), membekukan penuh tiap tembakan ke-3, & percepat Cooldown Skill/Perisai.", accentHex: "#38bdf8", bodyColor: 1981023, coreColor: 3718648, cooldown: 2.4 }, emerald_wisp: { id: "emerald_wisp", name: "Roh Zamrud", role: "Penyembuh, Mana & Pemurni", skillSummary: "Memulihkan HP besar + Mana & membersihkan kutukan bos, atau menembak Orbs Stun saat HP penuh.", accentHex: "#34d399", bodyColor: 417606, coreColor: 1096065, cooldown: 8.2 }, shadow_bat: { id: "shadow_bat", name: "Kelelawar Senja", role: "Penghisap Darah & Sonik", skillSummary: "Menukik & menembakkan Taring Ultrasonik pelacak dengan ledakan gema yang menghisap HP serta memulihkan Mana.", accentHex: "#f43f5e", bodyColor: 1973038, coreColor: 16007006, cooldown: 2.15 }, baby_dragon: { id: "baby_dragon", name: "Naga Kecil", role: "Napas Api & Aura Naga", skillSummary: "Menyemburkan bola api naga pelacak berledakan kecil, memulihkan Mana & mempercepat Ulti secara seimbang.", accentHex: "#f97316", bodyColor: 10033947, coreColor: 16506660, cooldown: 1.95, unlockSource: "dragon_egg" } }, Yy = [{ id: 1, title: "Chapter 1: Lembah-Lembah Iblis", shortTitle: "Lembah-Lembah Iblis", subtitle: "Level 1 \u2013 10 \xB7 5 Boss Ikonik", description: "Jelajahi 3 variasi medan lembah terkutuk dari fajar yang retak hingga menumbangkan lima penguasa iblis hingga Naga Iblis.", accentHex: "#ef4444", unlocked: true, levelIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, { id: 2, title: "Chapter 2: Puncak Pegunungan Beku", shortTitle: "Pegunungan Beku", subtitle: "Level 11 \u2013 15 \xB7 Es Licin & Badai Salju", description: "Hadapi zona es licin, pilar es penghancur peluru, dan badai salju di benteng Yeti Kuno, Ratu Badai Salju, hingga Wyrm Es.", accentHex: "#38bdf8", unlocked: true, levelIds: [11, 12, 13, 14, 15] }, { id: 3, title: "Chapter 3: Takhta Langit Abadi", shortTitle: "Takhta Langit", subtitle: "Level 16 \u2013 20 \xB7 Pulau Melayang & Altar Aether", description: "Taklukkan pulau-pulau batu di atas awan, pad angin vertikal, jurang langit, dan hadapi Arsitek Relik Abadi.", accentHex: "#a855f7", unlocked: true, levelIds: [16, 17, 18, 19, 20] }];
function Ky(t, e) {
  return t === 1 || t === 11 || t === 16 ? true : e.includes(t) || e.includes(t - 1);
}
var cn = { 1: { id: 1, chapterId: 1, biomeId: "valley_dawn", chapterLabel: "Level 1", name: "Kebangkitan Lembah Fajar", subtitle: "4 Relik, 6 Penjaga ber-skill & duel Mini-Boss Ksatria Fajar (45 HP)!", storyIntro: "Cahaya Gerbang Suci meredup di pinggiran Lembah-Lembah Iblis saat segel kuno retak! Rebut 4 Relik Kuno, kalahkan 6 Penjaga ber-skill, dan tumbangkan Ksatria Gerbang Fajar (45 HP) yang berpatroli.", storyOutro: "Ksatria Gerbang Fajar berhasil ditumbangkan! Namun guntur gelap bergema dari seberang Sungai Kristal\u2014Rimba Badai telah dikepung pasukan bayangan bersama Raja Badai Kristal.", difficultyLabel: "Menantang", accentHex: "#38bdf8", skyHex: 1252137, fogDensity: 0.012, sunHex: 16771266, hemiSkyHex: 10405375, relicTarget: 4, defeatTarget: 6, hasBoss: true, bossTarget: 1, bossName: "Ksatria Gerbang Fajar", bossVariant: "standard", sentinelHp: 14, sentinelSpeed: 6, sentinelChaseRange: 18, sentinelRespawnSec: 10.5, sentinels: [{ x: 0, z: -20, angle: 0, isBoss: true, archetype: "boss", bossVariant: "standard", bossHp: 45 }, { x: 6, z: -28, angle: 0.4, archetype: "sentinel" }, { x: 28, z: -9, angle: 1.5, archetype: "pyromancer" }, { x: -29, z: -7, angle: 3.1, archetype: "storm_wisp" }, { x: 16, z: 22, angle: 4.2, archetype: "juggernaut" }, { x: -16, z: 20, angle: 2.3, archetype: "pyromancer" }, { x: 0, z: 16, angle: 0.9, archetype: "storm_wisp" }], quests: ["Kumpulkan 4 Relik Kuno", "Kalahkan 6 Penjaga Lembah", "Kalahkan Ksatria Gerbang Fajar (Boss)", "Masuki Gerbang Suci"] }, 2: { id: 2, chapterId: 1, biomeId: "valley_dawn", chapterLabel: "Level 2", name: "Badai di Rimba Kristal", subtitle: "5 Relik, 8 Penjaga Badai & Raja Badai Kristal (68 HP) + Minion Bayangan!", storyIntro: "Badai aether menyelimuti Rimba Kristal! Kumpulkan 5 Relik, kalahkan 8 Penjaga Badai berskill meteor & petir, lalu hadapi Raja Badai Kristal (68 HP) sebelum ia pulih dalam 20 dtk.", storyOutro: "Raja Badai Kristal tumbang! Namun di kejauhan tampak langit memerah di atas Altar Timur Laut\u2014Sang Penjaga Elit telah bangkit dengan kekuatan penuh.", difficultyLabel: "Sulit", accentHex: "#10b981", skyHex: 858914, fogDensity: 0.0135, sunHex: 13363966, hemiSkyHex: 6809849, relicTarget: 5, defeatTarget: 8, hasBoss: true, bossTarget: 1, bossName: "Raja Badai Kristal", bossVariant: "standard", sentinelHp: 18, sentinelSpeed: 6.4, sentinelChaseRange: 19.5, sentinelRespawnSec: 9.5, sentinels: [{ x: 0, z: -22, angle: 0, isBoss: true, archetype: "boss", bossVariant: "standard", bossHp: 68 }, { x: 4, z: -30, angle: 0.3, archetype: "juggernaut" }, { x: 31, z: -10, angle: 1.5, archetype: "pyromancer" }, { x: -32, z: -8, angle: 3.1, archetype: "storm_wisp" }, { x: 20, z: 32, angle: 4.4, archetype: "juggernaut" }, { x: -24, z: 28, angle: 2.2, archetype: "pyromancer" }, { x: -16, z: -18, angle: 0.8, archetype: "storm_wisp" }, { x: 24, z: 14, angle: 3.7, archetype: "juggernaut" }, { x: 16, z: -18, angle: 1.3, archetype: "pyromancer" }], quests: ["Kumpulkan 5 Relik Kuno", "Kalahkan 8 Penjaga Badai", "Kalahkan Raja Badai Kristal (Boss)", "Masuki Gerbang Suci"] }, 3: { id: 3, chapterId: 1, biomeId: "valley_dawn", chapterLabel: "Level 3", name: "Pertarungan Puncak Gerhana", subtitle: "6 Relik, 9 Penjaga tangguh & duel Penjaga Elit (105 HP \xB7 Panggil Imp)!", storyIntro: "Gerhana merah menyelimuti lembah! Rebut 6 Relik hingga ke Altar Timur Laut, hadapi 9 pasukan elit, lalu tumbangkan Sang Penjaga Elit (105 HP) yang memanggil Imp Neraka & memasuki Fase Murka.", storyOutro: "Sang Penjaga Elit berhasil dikalahkan, namun retakan dimensi justru terbuka lebar di Barat Laut dan Tenggara\u2014legiun Abyss kini bangkit!", difficultyLabel: "Sangat Sulit", accentHex: "#f43f5e", skyHex: 1839131, fogDensity: 0.013, sunHex: 16628340, hemiSkyHex: 16622767, relicTarget: 6, defeatTarget: 9, hasBoss: true, bossTarget: 1, bossName: "Penjaga Elit", bossVariant: "standard", sentinelHp: 24, sentinelSpeed: 6.7, sentinelChaseRange: 20.5, sentinelRespawnSec: 8.5, sentinels: [{ x: 0, z: -19, angle: 0, isBoss: true, archetype: "boss", bossVariant: "standard", bossHp: 105 }, { x: 5, z: -31, angle: 0.5, archetype: "pyromancer" }, { x: 32, z: -11, angle: 1.5, archetype: "juggernaut" }, { x: -33, z: -9, angle: 3.1, archetype: "storm_wisp" }, { x: 20, z: 33, angle: 4.4, archetype: "sentinel" }, { x: -26, z: 29, angle: 2.2, archetype: "pyromancer" }, { x: 30, z: -31, angle: 5, archetype: "storm_wisp" }, { x: -16, z: -22, angle: 1.1, archetype: "juggernaut" }, { x: 16, z: 18, angle: 3.9, archetype: "storm_wisp" }], quests: ["Kumpulkan 6 Relik Suci", "Kalahkan 9 Penjaga Gerhana", "Kalahkan Penjaga Elit (Boss)", "Masuki Gerbang Suci"] }, 4: { id: 4, chapterId: 1, biomeId: "valley_storm", chapterLabel: "Level 4", name: "Benteng Api & Petir", subtitle: "7 Relik, 11 Pasukan Elit ganas & Komandan Abyss (140 HP \xB7 2 Fase)!", storyIntro: "Retakan dimensi melepaskan legiun gabungan ke seluruh lembah! Rebut 7 Relik hingga ke Tebing Barat Laut, hancurkan 11 pasukan elit berdaya tahan tinggi, dan kalahkan Komandan Abyss (140 HP) beserta Imp pengawalnya.", storyOutro: "Benteng Api & Petir berhasil ditembus! Di balik kabut ungu pekat menanti Sang Kaisar Abyss yang menjaga gerbang wilayah dalam Lembah-Lembah Iblis.", difficultyLabel: "Ekstrem", accentHex: "#ec4899", skyHex: 1969700, fogDensity: 0.0135, sunHex: 16361684, hemiSkyHex: 12616956, relicTarget: 7, defeatTarget: 11, hasBoss: true, bossTarget: 1, bossName: "Komandan Abyss", bossVariant: "standard", sentinelHp: 30, sentinelSpeed: 7.2, sentinelChaseRange: 22, sentinelRespawnSec: 7.5, sentinels: [{ x: -24, z: -26, angle: 0, isBoss: true, archetype: "boss", bossVariant: "standard", bossHp: 140 }, { x: 4, z: -31, angle: 0.4, archetype: "pyromancer" }, { x: 34, z: -12, angle: 1.4, archetype: "juggernaut" }, { x: -35, z: -10, angle: 2.8, archetype: "storm_wisp" }, { x: 22, z: 34, angle: 4.1, archetype: "pyromancer" }, { x: -28, z: 31, angle: 2, archetype: "juggernaut" }, { x: 32, z: -33, angle: 5.1, archetype: "storm_wisp" }, { x: -40, z: -34, angle: 1.2, archetype: "pyromancer" }, { x: 14, z: -18, angle: 3.5, archetype: "storm_wisp" }, { x: -12, z: 19, angle: 0.9, archetype: "juggernaut" }, { x: 26, z: 12, angle: 4.7, archetype: "pyromancer" }], quests: ["Kumpulkan 7 Relik Suci", "Kalahkan 11 Pasukan Elit", "Kalahkan Komandan Abyss (Boss)", "Masuki Gerbang Suci"] }, 5: { id: 5, chapterId: 1, biomeId: "valley_storm", chapterLabel: "Level 5", name: "Takhta Kaisar Abyss", subtitle: "8 Relik, 13 Legiun Abyss & Kaisar Abyss (185 HP \xB7 Pasukan Imp)!", storyIntro: "Kaisar Abyss memimpin pasukan bayangan di gerbang dalam Lembah-Lembah Iblis! Kumpulkan 8 Relik Suci, tumbangkan 13 penjaga elit, dan kalahkan Kaisar Abyss (185 HP) yang memanggil Imp & meteor neraka.", storyOutro: "Kaisar Abyss hancur berkeping-keping! Namun segel inti Lembah-Lembah Iblis justru terbuka\u2014lima Penguasa Ikonik mulai dari Bos Guardian Iblis kini menanti di kedalaman lembah!", difficultyLabel: "Mimpi Buruk", accentHex: "#f59e0b", skyHex: 1444116, fogDensity: 0.014, sunHex: 16478597, hemiSkyHex: 16498468, relicTarget: 8, defeatTarget: 13, hasBoss: true, bossTarget: 1, bossName: "Kaisar Abyss", bossVariant: "standard", sentinelHp: 36, sentinelSpeed: 7.6, sentinelChaseRange: 24, sentinelRespawnSec: 7, sentinels: [{ x: 0, z: -22, angle: 0, isBoss: true, archetype: "boss", bossVariant: "standard", bossHp: 185 }, { x: 8, z: -33, angle: 0.5, archetype: "juggernaut" }, { x: 35, z: -13, angle: 1.5, archetype: "pyromancer" }, { x: -37, z: -11, angle: 3.1, archetype: "storm_wisp" }, { x: 24, z: 36, angle: 4.4, archetype: "juggernaut" }, { x: -29, z: 33, angle: 2.2, archetype: "pyromancer" }, { x: 33, z: -35, angle: 5, archetype: "storm_wisp" }, { x: -41, z: -38, angle: 1.1, archetype: "juggernaut" }, { x: 40, z: 33, angle: 2.7, archetype: "pyromancer" }, { x: -18, z: -20, angle: 1.9, archetype: "storm_wisp" }, { x: 20, z: 16, angle: 3.9, archetype: "storm_wisp" }, { x: -16, z: 22, angle: 0.3, archetype: "pyromancer" }, { x: 0, z: 28, angle: 2.4, archetype: "juggernaut" }], quests: ["Kumpulkan 8 Relik Suci", "Kalahkan 13 Legiun Abyss", "Kalahkan Kaisar Abyss (Boss)", "Masuki Gerbang Suci"] }, 6: { id: 6, chapterId: 1, biomeId: "valley_storm", chapterLabel: "Level 6", name: "Gerbang Bos Guardian Iblis", subtitle: "Boss Ikonik: Bos Guardian Iblis (205 HP) + Zona Neraka & Panggil Imp!", storyIntro: "Selamat datang di inti Lembah-Lembah Iblis! Sang Bos Guardian Iblis (205 HP) bertanduk neraka menjaga gerbang obsidian dengan cincin api membakar, pusaran kutukan Abyss & panggilan Imp Neraka.", storyOutro: "Bos Guardian Iblis berhasil ditumbangkan! Namun getaran gempa hebat mengguncang ngarai\u2014dua penjaga raksasa kuno bangkit bersamaan!", difficultyLabel: "Sangat Ganas", accentHex: "#f43f5e", skyHex: 1837071, fogDensity: 0.0145, sunHex: 16478597, hemiSkyHex: 16007006, relicTarget: 5, defeatTarget: 12, hasBoss: true, bossTarget: 1, bossName: "Bos Guardian Iblis", bossVariant: "demon_guardian", sentinelHp: 38, sentinelSpeed: 7.8, sentinelChaseRange: 24.5, sentinelRespawnSec: 6.8, sentinels: [{ x: 0, z: -24, angle: 0, isBoss: true, archetype: "boss", bossVariant: "demon_guardian", bossHp: 205 }, { x: 14, z: -28, angle: 0.7, archetype: "pyromancer" }, { x: -16, z: -26, angle: 2.4, archetype: "juggernaut" }, { x: 32, z: -12, angle: 1.5, archetype: "storm_wisp" }, { x: -33, z: -10, angle: 3.1, archetype: "pyromancer" }, { x: 22, z: 26, angle: 4.1, archetype: "juggernaut" }, { x: -24, z: 24, angle: 2, archetype: "storm_wisp" }, { x: 30, z: -32, angle: 5, archetype: "pyromancer" }, { x: -34, z: -34, angle: 1.1, archetype: "juggernaut" }, { x: 18, z: 12, angle: 3.7, archetype: "storm_wisp" }, { x: -18, z: 14, angle: 0.6, archetype: "sentinel" }], quests: ["Kumpulkan 5 Relik Suci", "Kalahkan 12 Pasukan Lembah", "Kalahkan Bos Guardian Iblis", "Masuki Gerbang Suci"] }, 7: { id: 7, chapterId: 1, biomeId: "valley_abyss", chapterLabel: "Level 7", name: "Ngarai Golem Lembah Kembar", subtitle: "Boss Ikonik Kembar: 2x Golem Lembah Kembar (135 HP) + Golem Batu!", storyIntro: "Ngarai batu bergetar hebat! Sepasang Golem Lembah Kembar (135 HP masing-masing) menyerang bersamaan dengan gempa akar berduri & membangkitkan Golem Batu kecil dari retakan tanah.", storyOutro: "Kedua Golem Lembah Kembar hancur menjadi debu! Kabut hijau beracun mulai merayap dari rawa gelap di depan\u2014wilayah Siluman Ular menanti.", difficultyLabel: "Brutal (2 Boss)", accentHex: "#d97706", skyHex: 1709069, fogDensity: 0.0145, sunHex: 16569165, hemiSkyHex: 16096779, relicTarget: 6, defeatTarget: 13, hasBoss: true, bossTarget: 2, bossName: "Golem Lembah Kembar", bossVariant: "twin_golem", sentinelHp: 42, sentinelSpeed: 8, sentinelChaseRange: 25, sentinelRespawnSec: 6.5, sentinels: [{ x: -14, z: -22, angle: 0.3, isBoss: true, archetype: "boss", bossVariant: "twin_golem", bossHp: 135, twinSide: "left" }, { x: 14, z: -22, angle: -0.3, isBoss: true, archetype: "boss", bossVariant: "twin_golem", bossHp: 135, twinSide: "right" }, { x: 28, z: -12, angle: 1.5, archetype: "juggernaut" }, { x: -30, z: -10, angle: 3.1, archetype: "pyromancer" }, { x: 24, z: 30, angle: 4.4, archetype: "storm_wisp" }, { x: -26, z: 28, angle: 2.2, archetype: "juggernaut" }, { x: 32, z: -34, angle: 5, archetype: "pyromancer" }, { x: -36, z: -32, angle: 1.1, archetype: "storm_wisp" }, { x: 0, z: 24, angle: 2.8, archetype: "juggernaut" }, { x: 20, z: 14, angle: 3.8, archetype: "pyromancer" }, { x: -18, z: 14, angle: 0.9, archetype: "storm_wisp" }], quests: ["Kumpulkan 6 Relik Suci", "Kalahkan 13 Penjaga Ngarai", "Kalahkan 2x Golem Lembah Kembar", "Masuki Gerbang Suci"] }, 8: { id: 8, chapterId: 1, biomeId: "valley_abyss", chapterLabel: "Level 8", name: "Sarang Siluman Ular", subtitle: "Boss Ikonik: Siluman Ular (240 HP) + Kolam Racun & Ular Berbisa!", storyIntro: "Siluman Ular bermahkota kobra (240 HP) meluncur cepat di antara kabut berbisa! Setiap kolam racun yang ia ciptakan dapat memunculkan Ular Berbisa ganas yang mengincar & meracuni karakter.", storyOutro: "Siluman Ular tumbang dan kabut beracun pun sirna! Namun pepohonan raksasa mulai bergerak\u2014Sang Raksasa Hutan murka atas kedatanganmu.", difficultyLabel: "Berbisa", accentHex: "#10b981", skyHex: 727574, fogDensity: 0.015, sunHex: 7268279, hemiSkyHex: 11032055, relicTarget: 6, defeatTarget: 14, hasBoss: true, bossTarget: 1, bossName: "Siluman Ular", bossVariant: "serpent_demon", sentinelHp: 46, sentinelSpeed: 8.2, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.4, sentinels: [{ x: 0, z: -24, angle: 0, isBoss: true, archetype: "boss", bossVariant: "serpent_demon", bossHp: 240 }, { x: 10, z: -32, angle: 0.5, archetype: "storm_wisp" }, { x: 34, z: -12, angle: 1.5, archetype: "pyromancer" }, { x: -35, z: -11, angle: 3.1, archetype: "storm_wisp" }, { x: 24, z: 32, angle: 4.4, archetype: "juggernaut" }, { x: -28, z: 30, angle: 2.2, archetype: "pyromancer" }, { x: 33, z: -34, angle: 5, archetype: "storm_wisp" }, { x: -38, z: -35, angle: 1.1, archetype: "juggernaut" }, { x: 18, z: 16, angle: 3.9, archetype: "storm_wisp" }, { x: -16, z: 20, angle: 0.3, archetype: "pyromancer" }, { x: 0, z: 26, angle: 2.4, archetype: "storm_wisp" }], quests: ["Kumpulkan 6 Relik Suci", "Kalahkan 14 Pengawal Bisa", "Kalahkan Siluman Ular", "Masuki Gerbang Suci"] }, 9: { id: 9, chapterId: 1, biomeId: "valley_abyss", chapterLabel: "Level 9", name: "Rimba Raksasa Hutan", subtitle: "Boss Ikonik: Raksasa Hutan (275 HP) + Gempa Akar & Roh Akar Batu!", storyIntro: "Raksasa Hutan kuno (275 HP) setinggi puncak pohon berdiri menghadang! Gempa akarnya memunculkan sulur akar berduri penjerat & Roh Akar Batu dari dalam tanah.", storyOutro: "Raksasa Hutan akhirnya berlutut! Hanya tersisa satu penguasa tertinggi yang menguasai langit merah Lembah-Lembah Iblis: Sang Naga Iblis!", difficultyLabel: "Kolosal", accentHex: "#22c55e", skyHex: 989968, fogDensity: 0.0145, sunHex: 12513892, hemiSkyHex: 4906624, relicTarget: 7, defeatTarget: 15, hasBoss: true, bossTarget: 1, bossName: "Raksasa Hutan", bossVariant: "forest_giant", sentinelHp: 52, sentinelSpeed: 8.4, sentinelChaseRange: 26, sentinelRespawnSec: 6.1, sentinels: [{ x: 0, z: -25, angle: 0, isBoss: true, archetype: "boss", bossVariant: "forest_giant", bossHp: 275 }, { x: 12, z: -33, angle: 0.5, archetype: "juggernaut" }, { x: 35, z: -13, angle: 1.5, archetype: "pyromancer" }, { x: -37, z: -11, angle: 3.1, archetype: "storm_wisp" }, { x: 24, z: 34, angle: 4.4, archetype: "juggernaut" }, { x: -29, z: 32, angle: 2.2, archetype: "pyromancer" }, { x: 33, z: -35, angle: 5, archetype: "storm_wisp" }, { x: -41, z: -38, angle: 1.1, archetype: "juggernaut" }, { x: 38, z: 28, angle: 2.7, archetype: "pyromancer" }, { x: -18, z: -20, angle: 1.9, archetype: "juggernaut" }, { x: 20, z: 16, angle: 3.9, archetype: "storm_wisp" }, { x: -16, z: 22, angle: 0.3, archetype: "pyromancer" }], quests: ["Kumpulkan 7 Relik Suci", "Kalahkan 15 Penjaga Rimba", "Kalahkan Raksasa Hutan", "Masuki Gerbang Suci"] }, 10: { id: 10, chapterId: 1, biomeId: "valley_abyss", chapterLabel: "Level 10 \xB7 Final Chapter 1", name: "Takhta Naga Iblis", subtitle: "Nyalakan 4 Penyegel di 4 sisi arena untuk menyegel Naga Iblis terbang (330 HP) & rebut Telur Naga!", storyIntro: "Pertempuran puncak Chapter 1! Naga Iblis raksasa (330 HP) terbang mengitari langit arena sambil menukik & menghujani api. Nyalakan 4 Kristal Penyegel di 4 sisi arena untuk meruntuhkan perisai Naga, segel dirinya, dan rebut Telur Naga yang terjatuh!", storyOutro: "Keempat penyegel menyatu meruntuhkan Naga Iblis dan Telur Naga kini berada di tanganmu! Tetaskan di menu Equipment/Shop untuk memperoleh Pet Naga Kecil sebelum menuju Pegunungan Beku!", difficultyLabel: "Kiamat (Final Ch.1)", accentHex: "#ef4444", skyHex: 1705482, fogDensity: 0.015, sunHex: 16557477, hemiSkyHex: 16347926, relicTarget: 8, defeatTarget: 16, hasBoss: true, bossTarget: 1, bossName: "Naga Iblis", bossVariant: "demon_dragon", sealTarget: 4, hasDragonEgg: true, sealPositions: [{ id: 0, x: -24, z: -24 }, { id: 1, x: 24, z: -24 }, { id: 2, x: 24, z: 24 }, { id: 3, x: -24, z: 24 }], sentinelHp: 58, sentinelSpeed: 8.7, sentinelChaseRange: 27, sentinelRespawnSec: 5.8, sentinels: [{ x: 0, z: -24, angle: 0, isBoss: true, archetype: "boss", bossVariant: "demon_dragon", bossHp: 330 }, { x: 8, z: -33, angle: 0.5, archetype: "juggernaut" }, { x: 35, z: -13, angle: 1.5, archetype: "pyromancer" }, { x: -37, z: -11, angle: 3.1, archetype: "storm_wisp" }, { x: 24, z: 36, angle: 4.4, archetype: "juggernaut" }, { x: -29, z: 33, angle: 2.2, archetype: "pyromancer" }, { x: 33, z: -35, angle: 5, archetype: "storm_wisp" }, { x: -41, z: -38, angle: 1.1, archetype: "juggernaut" }, { x: 40, z: 33, angle: 2.7, archetype: "pyromancer" }, { x: -18, z: -20, angle: 1.9, archetype: "storm_wisp" }, { x: 20, z: 16, angle: 3.9, archetype: "storm_wisp" }, { x: -16, z: 22, angle: 0.3, archetype: "pyromancer" }, { x: 0, z: 28, angle: 2.4, archetype: "juggernaut" }], quests: ["Kumpulkan 8 Relik Suci", "Kalahkan 16 Legiun Neraka", "Nyalakan 4 Penyegel & Segel Naga Iblis", "Ambil Telur Naga & Masuki Gerbang"] }, 11: { id: 11, chapterId: 2, biomeId: "frost_peaks", chapterLabel: "Level 11 \xB7 Ch.2", name: "Gerbang Danau Beku", subtitle: "Zona Es Licin, Pilar Es Pelindung & Penjaga Gletser (190 HP)!", storyIntro: "Memasuki Puncak Pegunungan Beku! Waspadai permukaan danau es yang licin dan berlindung di balik Pilar Es\u2014atau hancurkan pilar dengan Palu/Api. Hangatkan tubuh dekat api unggun saat badai salju!", storyOutro: "Penjaga Gletser hancur! Namun auman berat mengguncang tebing salju di atas\u2014Sang Yeti Kuno telah terbangun.", difficultyLabel: "Beku \xB7 Menantang", accentHex: "#38bdf8", skyHex: 792876, fogDensity: 0.0125, sunHex: 14742270, hemiSkyHex: 8246268, relicTarget: 5, defeatTarget: 10, hasBoss: true, bossTarget: 1, bossName: "Penjaga Gletser", bossVariant: "ice_yeti", sentinelHp: 46, sentinelSpeed: 7.4, sentinelChaseRange: 23, sentinelRespawnSec: 7.5, sentinels: [{ x: 0, z: -24, angle: 0, isBoss: true, archetype: "boss", bossVariant: "ice_yeti", bossHp: 190 }, { x: 14, z: -20, angle: 0.6, archetype: "storm_wisp" }, { x: -16, z: -18, angle: 2.2, archetype: "juggernaut" }, { x: 30, z: -8, angle: 1.4, archetype: "pyromancer" }, { x: -30, z: -10, angle: 3.1, archetype: "storm_wisp" }, { x: 20, z: 24, angle: 4.1, archetype: "juggernaut" }, { x: -22, z: 24, angle: 2, archetype: "storm_wisp" }, { x: 24, z: -28, angle: 4.8, archetype: "pyromancer" }, { x: -24, z: -28, angle: 1.1, archetype: "sentinel" }], quests: ["Kumpulkan 5 Relik Embun Beku", "Kalahkan 10 Pasukan Salju", "Kalahkan Penjaga Gletser (Boss)", "Masuki Gerbang Suci"] }, 12: { id: 12, chapterId: 2, biomeId: "frost_peaks", chapterLabel: "Level 12 \xB7 Ch.2", name: "Jurang Yeti Kuno", subtitle: "Boss Ikonik: Yeti Kuno (245 HP) + Badai Salju & Pilar Es!", storyIntro: "Yeti Kuno (245 HP) meluncur ganas di atas danau beku dan menghujani arena dengan bongkahan es. Gunakan api unggun di sisi arena untuk menangkal hawa beku!", storyOutro: "Yeti Kuno terkapar di salju! Di puncak menara kristal biru, Ratu Badai Salju memanggil angin puyuh es.", difficultyLabel: "Beku \xB7 Sulit", accentHex: "#67e8f9", skyHex: 661032, fogDensity: 0.0135, sunHex: 12248829, hemiSkyHex: 3718648, relicTarget: 6, defeatTarget: 12, hasBoss: true, bossTarget: 1, bossName: "Yeti Kuno", bossVariant: "ice_yeti", sentinelHp: 52, sentinelSpeed: 7.8, sentinelChaseRange: 24.5, sentinelRespawnSec: 7, sentinels: [{ x: 0, z: -25, angle: 0, isBoss: true, archetype: "boss", bossVariant: "ice_yeti", bossHp: 245 }, { x: 16, z: -22, angle: 0.5, archetype: "juggernaut" }, { x: -16, z: -22, angle: 2.4, archetype: "storm_wisp" }, { x: 32, z: -6, angle: 1.5, archetype: "pyromancer" }, { x: -34, z: -10, angle: 3.1, archetype: "juggernaut" }, { x: 22, z: 28, angle: 4.3, archetype: "storm_wisp" }, { x: -24, z: 26, angle: 2.1, archetype: "pyromancer" }, { x: 30, z: -30, angle: 5.1, archetype: "storm_wisp" }, { x: -30, z: -30, angle: 1.2, archetype: "juggernaut" }, { x: 0, z: 22, angle: 3, archetype: "storm_wisp" }], quests: ["Kumpulkan 6 Relik Salju", "Kalahkan 12 Penjaga Gletser", "Kalahkan Yeti Kuno (Boss)", "Masuki Gerbang Suci"] }, 13: { id: 13, chapterId: 2, biomeId: "frost_peaks", chapterLabel: "Level 13 \xB7 Ch.2", name: "Istana Ratu Badai Salju", subtitle: "Boss Ikonik: Ratu Badai Salju (275 HP) + Hujan Es & Sihir Beku!", storyIntro: "Ratu Badai Salju (275 HP) mengendalikan badai salju pekat serta tembakan kristal es beruntun! Tetap bergerak atau hancurkan Pilar Es untuk membuka jalur serangan.", storyOutro: "Mahkota es Sang Ratu retak berkeping-keping, membangunkan Wyrm Es raksasa dari gua kristal biru!", difficultyLabel: "Beku \xB7 Ekstrem", accentHex: "#818cf8", skyHex: 922411, fogDensity: 0.014, sunHex: 13095678, hemiSkyHex: 8490232, relicTarget: 6, defeatTarget: 13, hasBoss: true, bossTarget: 1, bossName: "Ratu Badai Salju", bossVariant: "frost_queen", sentinelHp: 56, sentinelSpeed: 8.1, sentinelChaseRange: 25.5, sentinelRespawnSec: 6.6, sentinels: [{ x: 0, z: -24, angle: 0, isBoss: true, archetype: "boss", bossVariant: "frost_queen", bossHp: 275 }, { x: 14, z: -26, angle: 0.4, archetype: "storm_wisp" }, { x: -16, z: -26, angle: 2.5, archetype: "storm_wisp" }, { x: 34, z: -8, angle: 1.5, archetype: "juggernaut" }, { x: -34, z: -10, angle: 3.1, archetype: "pyromancer" }, { x: 24, z: 30, angle: 4.4, archetype: "storm_wisp" }, { x: -26, z: 28, angle: 2.2, archetype: "juggernaut" }, { x: 32, z: -32, angle: 5, archetype: "pyromancer" }, { x: -34, z: -32, angle: 1.1, archetype: "storm_wisp" }, { x: 16, z: 16, angle: 3.7, archetype: "juggernaut" }, { x: -16, z: 16, angle: 0.8, archetype: "storm_wisp" }], quests: ["Kumpulkan 6 Relik Salju", "Kalahkan 13 Garda Badai", "Kalahkan Ratu Badai Salju (Boss)", "Masuki Gerbang Suci"] }, 14: { id: 14, chapterId: 2, biomeId: "frost_peaks", chapterLabel: "Level 14 \xB7 Ch.2", name: "Sarang Wyrm Es", subtitle: "Boss Ikonik: Wyrm Es (315 HP) + Zona Badai & Minion Beku!", storyIntro: "Naga ular bersisik kristal biru, Sang Wyrm Es (315 HP), meluncur cepat di antara zona es licin sembari melancarkan pusaran embun beku!", storyOutro: "Wyrm Es jatuh membelah danau beku! Di puncak tertinggi pegunungan menanti penguasa terakhir negeri salju: Raja Gletser Abadi.", difficultyLabel: "Beku \xB7 Brutal", accentHex: "#22d3ee", skyHex: 596521, fogDensity: 0.0145, sunHex: 10875900, hemiSkyHex: 2282478, relicTarget: 7, defeatTarget: 14, hasBoss: true, bossTarget: 1, bossName: "Wyrm Es", bossVariant: "ice_wyrm", sentinelHp: 60, sentinelSpeed: 8.4, sentinelChaseRange: 26, sentinelRespawnSec: 6.2, sentinels: [{ x: 0, z: -25, angle: 0, isBoss: true, archetype: "boss", bossVariant: "ice_wyrm", bossHp: 315 }, { x: 12, z: -32, angle: 0.5, archetype: "juggernaut" }, { x: -12, z: -32, angle: 2.3, archetype: "storm_wisp" }, { x: 36, z: -8, angle: 1.5, archetype: "pyromancer" }, { x: -36, z: -12, angle: 3.1, archetype: "storm_wisp" }, { x: 24, z: 32, angle: 4.4, archetype: "juggernaut" }, { x: -26, z: 30, angle: 2.2, archetype: "pyromancer" }, { x: 34, z: -32, angle: 5, archetype: "storm_wisp" }, { x: -36, z: -34, angle: 1.1, archetype: "juggernaut" }, { x: 20, z: 16, angle: 3.8, archetype: "storm_wisp" }, { x: -18, z: 18, angle: 0.5, archetype: "pyromancer" }], quests: ["Kumpulkan 7 Relik Salju", "Kalahkan 14 Legiun Kristal", "Kalahkan Wyrm Es (Boss)", "Masuki Gerbang Suci"] }, 15: { id: 15, chapterId: 2, biomeId: "frost_peaks", chapterLabel: "Level 15 \xB7 Final Chapter 2", name: "Tahta Raja Gletser Abadi", subtitle: "Boss Akhir Ch.2: Wyrm Es & Ratu Badai (Kembar) + Badai Salju!", storyIntro: "Pertempuran puncak Chapter 2! Ratu Badai Salju dan Wyrm Es bersatu mempertahankan tahta salju abadi. Manfaatkan api unggun serta perisai untuk bertahan!", storyOutro: "Pegunungan Beku berhasil dibebaskan! Cahaya aurora terbelah membentuk tangga menuju Chapter 3: Takhta Langit Abadi!", difficultyLabel: "Beku \xB7 Final Ch.2", accentHex: "#60a5fa", skyHex: 725284, fogDensity: 0.015, sunHex: 14412542, hemiSkyHex: 6333946, relicTarget: 8, defeatTarget: 16, hasBoss: true, bossTarget: 2, bossName: "Duet Penguasa Beku", bossVariant: "frost_queen", sentinelHp: 64, sentinelSpeed: 8.6, sentinelChaseRange: 27, sentinelRespawnSec: 6, sentinels: [{ x: -14, z: -24, angle: 0.3, isBoss: true, archetype: "boss", bossVariant: "frost_queen", bossHp: 215, twinSide: "left" }, { x: 14, z: -24, angle: -0.3, isBoss: true, archetype: "boss", bossVariant: "ice_wyrm", bossHp: 230, twinSide: "right" }, { x: 34, z: -8, angle: 1.5, archetype: "juggernaut" }, { x: -34, z: -10, angle: 3.1, archetype: "storm_wisp" }, { x: 24, z: 32, angle: 4.4, archetype: "pyromancer" }, { x: -26, z: 30, angle: 2.2, archetype: "juggernaut" }, { x: 34, z: -32, angle: 5, archetype: "storm_wisp" }, { x: -36, z: -34, angle: 1.1, archetype: "pyromancer" }, { x: 18, z: 16, angle: 3.8, archetype: "storm_wisp" }, { x: -18, z: 18, angle: 0.5, archetype: "juggernaut" }, { x: 0, z: 28, angle: 2.5, archetype: "storm_wisp" }], quests: ["Kumpulkan 8 Relik Salju", "Kalahkan 16 Pasukan Gletser", "Kalahkan 2x Penguasa Beku", "Masuki Gerbang Suci"] }, 16: { id: 16, chapterId: 3, biomeId: "sky_throne", chapterLabel: "Level 16 \xB7 Ch.3", name: "Kepulauan Aether Awal", subtitle: "Pulau Melayang, Pad Angin Vertikal & Valkyrie Awan (260 HP)!", storyIntro: "Selamat datang di Takhta Langit Abadi! Lintasi jembatan cahaya antar pulau melayang, gunakan Pad Angin untuk melesat, dan waspadai jurang langit (terbang Vael/Lyra sangat unggul di sini!).", storyOutro: "Penjaga gerbang langit telah tumbang! Teras Kuil Aether yang dijaga oleh Valkyrie Awan kini terbuka lebar.", difficultyLabel: "Langit \xB7 Menantang", accentHex: "#c084fc", skyHex: 1774134, fogDensity: 0.0105, sunHex: 16708551, hemiSkyHex: 12616956, relicTarget: 4, defeatTarget: 10, hasBoss: true, bossTarget: 1, bossName: "Valkyrie Gerbang Awan", bossVariant: "aether_valkyrie", sentinelHp: 62, sentinelSpeed: 8.2, sentinelChaseRange: 26, sentinelRespawnSec: 7, sentinels: [{ x: 0, z: -34, angle: 0, isBoss: true, archetype: "boss", bossVariant: "aether_valkyrie", bossHp: 260 }, { x: 34, z: 0, angle: 1.5, archetype: "storm_wisp" }, { x: -34, z: 0, angle: 3.1, archetype: "pyromancer" }, { x: 0, z: 34, angle: 0.5, archetype: "juggernaut" }, { x: 26, z: -26, angle: 4.1, archetype: "storm_wisp" }, { x: -26, z: -26, angle: 2, archetype: "juggernaut" }, { x: 26, z: 26, angle: 4.8, archetype: "pyromancer" }, { x: -26, z: 26, angle: 1.2, archetype: "sentinel" }], quests: ["Kumpulkan 4 Relik Aether", "Kalahkan 10 Penjaga Awan", "Kalahkan Valkyrie Gerbang Awan", "Masuki Gerbang Suci"] }, 17: { id: 17, chapterId: 3, biomeId: "sky_throne", chapterLabel: "Level 17 \xB7 Ch.3", name: "Jembatan Cahaya Suci", subtitle: "Boss: Valkyrie Aether Agung (310 HP) + Altar Penguat Aether!", storyIntro: "Valkyrie Aether Agung (310 HP) mengawal jaringan jembatan cahaya! Dekati Altar Penguat Aether di pulau Barat Laut atau Tenggara untuk mempercepat pemulihan Mana.", storyOutro: "Valkyrie Aether Agung tunduk! Sayap naga surgawi membentang di balik gugusan awan emas.", difficultyLabel: "Langit \xB7 Sulit", accentHex: "#e879f9", skyHex: 2102077, fogDensity: 0.011, sunHex: 16639626, hemiSkyHex: 15235577, relicTarget: 6, defeatTarget: 12, hasBoss: true, bossTarget: 1, bossName: "Valkyrie Aether Agung", bossVariant: "aether_valkyrie", sentinelHp: 66, sentinelSpeed: 8.5, sentinelChaseRange: 27, sentinelRespawnSec: 6.5, sentinels: [{ x: 0, z: -34, angle: 0, isBoss: true, archetype: "boss", bossVariant: "aether_valkyrie", bossHp: 310 }, { x: 36, z: 2, angle: 1.5, archetype: "juggernaut" }, { x: -36, z: -2, angle: 3.1, archetype: "storm_wisp" }, { x: 0, z: 36, angle: 0.2, archetype: "pyromancer" }, { x: 28, z: -28, angle: 4.3, archetype: "juggernaut" }, { x: -28, z: -28, angle: 2.1, archetype: "storm_wisp" }, { x: 28, z: 28, angle: 5, archetype: "pyromancer" }, { x: -28, z: 28, angle: 1, archetype: "juggernaut" }, { x: 8, z: -10, angle: 3.6, archetype: "storm_wisp" }, { x: -8, z: 10, angle: 0.7, archetype: "pyromancer" }], quests: ["Kumpulkan 6 Relik Aether", "Kalahkan 12 Garda Cahaya", "Kalahkan Valkyrie Aether Agung", "Masuki Gerbang Suci"] }, 18: { id: 18, chapterId: 3, biomeId: "sky_throne", chapterLabel: "Level 18 \xB7 Ch.3", name: "Altar Naga Cakrawala", subtitle: "Boss Ikonik: Naga Cakrawala (350 HP) + Badai Petir Aether!", storyIntro: "Naga Cakrawala (350 HP) melayang bebas melintasi jurang antar pulau sambil memanggil bola petir & meteor Aether!", storyOutro: "Naga Cakrawala menghilang menjadi debu bintang! Kini hanya tersisa benteng terakhir sebelum Sang Arsitek Relik Abadi.", difficultyLabel: "Langit \xB7 Ekstrem", accentHex: "#fbbf24", skyHex: 1643059, fogDensity: 0.0115, sunHex: 16569165, hemiSkyHex: 3718648, relicTarget: 7, defeatTarget: 14, hasBoss: true, bossTarget: 1, bossName: "Naga Cakrawala", bossVariant: "demon_dragon", sentinelHp: 72, sentinelSpeed: 8.8, sentinelChaseRange: 28, sentinelRespawnSec: 6.2, sentinels: [{ x: 0, z: -34, angle: 0, isBoss: true, archetype: "boss", bossVariant: "demon_dragon", bossHp: 350 }, { x: 36, z: 0, angle: 1.5, archetype: "pyromancer" }, { x: -36, z: 0, angle: 3.1, archetype: "storm_wisp" }, { x: 0, z: 36, angle: 0.5, archetype: "juggernaut" }, { x: 28, z: -28, angle: 4.3, archetype: "storm_wisp" }, { x: -28, z: -28, angle: 2.1, archetype: "pyromancer" }, { x: 28, z: 28, angle: 5, archetype: "juggernaut" }, { x: -28, z: 28, angle: 1, archetype: "storm_wisp" }, { x: 10, z: 8, angle: 3.7, archetype: "juggernaut" }, { x: -10, z: -8, angle: 0.7, archetype: "pyromancer" }], quests: ["Kumpulkan 7 Relik Aether", "Kalahkan 14 Penjaga Cakrawala", "Kalahkan Naga Cakrawala (Boss)", "Masuki Gerbang Suci"] }, 19: { id: 19, chapterId: 3, biomeId: "sky_throne", chapterLabel: "Level 19 \xB7 Ch.3", name: "Kuil Kembar Para Malaikat", subtitle: "Boss Kembar: 2x Valkyrie Aether (235 HP) + Altar Suci!", storyIntro: "Dua Valkyrie Pelindung Takhta (235 HP masing-masing) menjaga delapan pulau suci secara bersamaan! Koordinasikan serangan atau manfaatkan mode Co-op Online.", storyOutro: "Kedua pelindung takhta gugur dengan terhormat! Gerbang menuju Sang Pencipta Relik Abadi telah terbuka.", difficultyLabel: "Langit \xB7 Brutal (2 Boss)", accentHex: "#f472b6", skyHex: 2232120, fogDensity: 0.012, sunHex: 16361684, hemiSkyHex: 12616956, relicTarget: 8, defeatTarget: 15, hasBoss: true, bossTarget: 2, bossName: "Valkyrie Kembar Aether", bossVariant: "aether_valkyrie", sentinelHp: 75, sentinelSpeed: 9, sentinelChaseRange: 28.5, sentinelRespawnSec: 5.8, sentinels: [{ x: -28, z: -28, angle: 0.4, isBoss: true, archetype: "boss", bossVariant: "aether_valkyrie", bossHp: 235, twinSide: "left" }, { x: 28, z: -28, angle: -0.4, isBoss: true, archetype: "boss", bossVariant: "aether_valkyrie", bossHp: 235, twinSide: "right" }, { x: 0, z: -36, angle: 0, archetype: "juggernaut" }, { x: 36, z: 0, angle: 1.5, archetype: "storm_wisp" }, { x: -36, z: 0, angle: 3.1, archetype: "pyromancer" }, { x: 0, z: 36, angle: 0.5, archetype: "juggernaut" }, { x: 28, z: 28, angle: 4.8, archetype: "storm_wisp" }, { x: -28, z: 28, angle: 1.2, archetype: "pyromancer" }, { x: 9, z: 9, angle: 3.4, archetype: "juggernaut" }, { x: -9, z: -9, angle: 0.9, archetype: "storm_wisp" }], quests: ["Kumpulkan 8 Relik Aether", "Kalahkan 15 Pengawal Kuil", "Kalahkan 2x Valkyrie Kembar", "Masuki Gerbang Suci"] }, 20: { id: 20, chapterId: 3, biomeId: "sky_throne", chapterLabel: "Level 20 \xB7 Final Chapter 3", name: "Takhta Arsitek Relik Abadi", subtitle: "Boss Puncak: Arsitek Relik Abadi (420 HP) \xB7 Pencipta Semua Relik!", storyIntro: "Pertarungan terakhir Ekspedisi Relik 3D! Arsitek Relik Abadi (420 HP) menguji kelayakanmu dengan gabungan sihir bintang, meteor Aether, pusaran Abyss, dan seluruh pasukan langit!", storyOutro: "SELAMAT! Arsitek Relik Abadi mengakui kekuatanmu dan seluruh Relik Aether di 3 dunia kembali seimbang. Kamu resmi menamatkan seluruh ekspedisi Chapter 1\u20133!", difficultyLabel: "Legenda (Boss Puncak)", accentHex: "#a855f7", skyHex: 1444398, fogDensity: 0.011, sunHex: 16707722, hemiSkyHex: 14202110, relicTarget: 8, defeatTarget: 18, hasBoss: true, bossTarget: 1, bossName: "Arsitek Relik Abadi", bossVariant: "sky_architect", sentinelHp: 82, sentinelSpeed: 9.2, sentinelChaseRange: 30, sentinelRespawnSec: 5.5, sentinels: [{ x: 0, z: -34, angle: 0, isBoss: true, archetype: "boss", bossVariant: "sky_architect", bossHp: 420 }, { x: 36, z: 0, angle: 1.5, archetype: "juggernaut" }, { x: -36, z: 0, angle: 3.1, archetype: "storm_wisp" }, { x: 0, z: 36, angle: 0.5, archetype: "pyromancer" }, { x: 28, z: -28, angle: 4.3, archetype: "juggernaut" }, { x: -28, z: -28, angle: 2.1, archetype: "storm_wisp" }, { x: 28, z: 28, angle: 5, archetype: "pyromancer" }, { x: -28, z: 28, angle: 1, archetype: "juggernaut" }, { x: 10, z: -10, angle: 3.7, archetype: "storm_wisp" }, { x: -10, z: 10, angle: 0.7, archetype: "pyromancer" }, { x: 0, z: 26, angle: 2.4, archetype: "juggernaut" }], quests: ["Kumpulkan 8 Relik Aether", "Kalahkan 18 Legiun Langit", "Kalahkan Arsitek Relik Abadi", "Masuki Gerbang Suci"] } }, zl = { statusBar: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, topActions: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, joystick: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnAttack: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnSkill1: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnSkill2: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnUlti: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnShield: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnDash: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, btnJump: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, desktopHeader: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true }, desktopDock: { offsetX: 0, offsetY: 0, scale: 1, opacity: 1, visible: true } }, Ti = 10, Wi = 5;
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
  paladin: 1800,
  bulwark: 2400,
  acrobat: 3000,
  mage: 3800,
  dragon_tamer: 5200
};
var PET_SHOP_COSTS = {
  ember_fox: 0,
  frost_owl: 1500,
  emerald_wisp: 2300,
  shadow_bat: 3400,
  baby_dragon: 0
};
var WEAPON_SHOP_COSTS = {
  sword: 0,
  bow: 1200,
  hammer: 1850,
  staff: 2600
};
var DUEL_REWARDS = {
  win: { shards: 180, xp: 110, crystals: 50 },
  lose: { shards: 75, xp: 45, crystals: 20 }
};
function getLevelShardRewards(level) {
  let lv = Math.max(1, Math.min(20, Math.floor(Number(level) || 1)));
  return {
    relic: 18 + Math.floor((lv - 1) * 1.5),
    mob: 12 + Math.floor((lv - 1) * 1),
    boss: 65 + lv * 8,
    seal: 35,
    dragonEgg: 220,
    victoryBase: 70 + lv * 22,
    firstClearBonus: 80 + lv * 20,
    coopTeamBonusMult: 1.3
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
    cost: 1350,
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
    cost: 2450,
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
    cost: 1250,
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
    cost: 2250,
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
    cost: 1500,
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
    cost: 2750,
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
    costs: [650, 1450, 2600],
    accentHex: "#34d399",
    effectText: "+5% Lari & -6% CD Dash / Lv"
  },
  {
    id: "arcane_flow",
    name: "Aliran Rune",
    maxLevel: 3,
    costs: [750, 1650, 2900],
    accentHex: "#38bdf8",
    effectText: "-7% CD & +7% Radius Skill / Lv"
  },
  {
    id: "shard_resonance",
    name: "Resonansi Relik",
    maxLevel: 3,
    costs: [700, 1550, 2750],
    accentHex: "#fbbf24",
    effectText: "+8% Ulti & +15% Shards / Lv"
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
    rewardShards: 320,
    rewardCrystals: 60,
    events: ["boss_defeated", "level_clear"]
  },
  {
    id: "daily_mabar_session",
    title: "Aksi Mabar Co-op / Duel 1v1",
    desc: "Selesaikan 1 sesi Co-op 3P atau 1 ronde Duel 1 vs 1 bersama teman.",
    target: 1,
    rewardShards: 380,
    rewardCrystals: 75,
    events: ["coop_clear", "duel_played"]
  },
  {
    id: "daily_relic_gear",
    title: "Pemburu Relik & Loadout",
    desc: "Kumpulkan 4 Relik Kuno, pasang Equipment, atau tetaskan/ganti Pet.",
    target: 4,
    rewardShards: 260,
    rewardCrystals: 50,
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
      `Hero: ${heroName} · Hadiah: +${formatShards(earnedShards)} Shards`,
      `Ayo tanding ulang: ${link}`
    ].filter(Boolean);
    return lines.join("\n");
  }
  let modeLabel = mode === "coop3" ? "Co-op 3P" : "Solo";
  let lines = [
    `${modeLabel} SELESAI · Ekspedisi Relik 3D`,
    `Level ${levelId}${levelName ? ` (${levelName})` : ""}${isNewRecord ? " · REKOR BARU!" : ""}`,
    `Waktu: ${formatSummaryTime(elapsedSeconds)} · Penjaga: ${defeatedCount} · Boss: ${bossDefeatedCount}`,
    `Hero: ${heroName}${roleLabel ? ` (${roleLabel})` : ""} · +${formatShards(earnedShards)} Shards`,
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
  enter_lv_10: { tag: "Puncak Naga", text: "Nyalakan 4 Segel sisi untuk menjatuhkan Naga Iblis!", accentHex: "#f43f5e" },
  checkpoint_1: { tag: "Pos Gerbang", text: "Pos reruntuhan aktif — jalur ke kuil relik terhubung!", accentHex: "#34d399" },
  checkpoint_2: { tag: "Pos Kuil", text: "Pos tengah menyala — altar penjaga makin dekat!", accentHex: "#34d399" },
  checkpoint_sanctum: { tag: "Pos Altar", text: "Pos altar aktif! Siap hadapi penjaga terkuat kuil!", accentHex: "#fbbf24" },
  lv10_seal_1: { tag: "Segel 1/4", text: "Segel pertama menyala! Lanjut ke sisi berikutnya.", accentHex: "#38bdf8" },
  lv10_seal_2: { tag: "Segel 2/4", text: "Dua segel aktif — perisai Naga mulai retak!", accentHex: "#38bdf8" },
  lv10_seal_3: { tag: "Segel 3/4", text: "Tiga segel menyala! Satu segel lagi!", accentHex: "#f59e0b" },
  lv10_seal_4: { tag: "4/4 Segel", text: "Semua segel aktif! Serang Naga Iblis sekarang!", accentHex: "#fbbf24" },
  boss_down: { tag: "Bos Tumbang", text: "Penjaga kuil tumbang! Tuntaskan sisa misi.", accentHex: "#34d399" },
  lv10_dragon_sealed: { tag: "Naga Tersegel", text: "Naga Iblis tersegel! Ambil Telur Naga di tengah!", accentHex: "#fbbf24" },
  dragon_egg_claimed: { tag: "Telur Naga", text: "Telur Naga diraih! Masuk Gerbang & tetaskan Pet!", accentHex: "#fbbf24" },
  baby_dragon_hatched: { tag: "Naga Kecil", text: "Telur menetas! Naga Kecil siap menemani ekspedisi!", accentHex: "#f97316" },
  portal_awakened: { tag: "Gerbang Suci", text: "Gerbang kuil terbuka! Masuk untuk lanjut tahap.", accentHex: "#f59e0b" }
};
function getQuickStartTip(levelId = 1, isDuel = false) {
  if (isDuel) return "Kalahkan Lawan";
  let lv = Math.max(1, Math.min(20, Number(levelId) || 1));
  let cfg = cn[lv] || cn[1];
  if (lv === 10 || (cfg.sealTarget || 0) > 0) return "Nyalakan 4 Segel";
  if (lv <= 2) return "Ambil Relik";
  if (cfg.hasBoss) return "Dash Hindari Merah";
  return "Ambil Relik";
}
function getStoryBeatText(beatId, ctx = {}) {
  if (beatId && STORY_BEATS[beatId]) {
    let base = STORY_BEATS[beatId];
    return { id: beatId, tag: base.tag, text: base.text, accentHex: base.accentHex };
  }
  let lv = Math.max(1, Math.min(20, Number(ctx.levelId) || 1));
  let cfg = cn[lv] || cn[1];
  if (beatId && beatId.startsWith("enter_lv_")) {
    return {
      id: beatId,
      tag: cfg.chapterLabel || `Level ${lv}`,
      text: `${cfg.name} — ikuti tugu kuil & rebut Relik!`,
      accentHex: "#38bdf8"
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
  let levelId = Math.max(1, Math.min(20, Number(ctx.levelId) || 1));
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
    headline = `Nyalakan Penyegel Sisi Arena (${Math.min(sealsLit, sealTarget)}/${sealTarget})!`;
  } else if (hasBoss && !bossDone && (relicsDone || sealTarget > 0)) {
    phase = QUEST_PHASES.DEFEAT_BOSS;
    headline = sealTarget > 0 ? `Segel ${lv.bossName || "Naga Iblis"} sekarang!` : `Kalahkan ${lv.bossName || "Boss Penjaga"} (${bossDefeats}/${bossTarget})!`;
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
      label: "Nyalakan 4 Penyegel Naga",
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
      label: sealTarget > 0 ? `Segel ${lv.bossName || "Naga Iblis"}` : `Kalahkan ${lv.bossName || "Penjaga Elit"}`,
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
  return {
    phase,
    phaseLabel: meta.label,
    accentHex: meta.accentHex,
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
  getQuickStartTip,
  getShopPassiveCost,
  getStoryBeatText,
  Ky as isLevelUnlocked,
  nu,
  uh,
  zl
};
