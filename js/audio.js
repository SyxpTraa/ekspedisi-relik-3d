var Wy = class {
  constructor() {
    this.ctx = null, this.muted = false, this._lastPlay = /* @__PURE__ */ Object.create(null);
  }
  _allow(k, minMs) {
    let now = performance.now();
    return now - (this._lastPlay[k] || 0) < minMs ? false : (this._lastPlay[k] = now, true);
  }
  setMuted(e) {
    this.muted = e;
  }
  ensureContext() {
    if (this.muted || typeof window > "u") return null;
    if (!this.ctx) {
      let e = window.AudioContext || window.webkitAudioContext;
      if (!e) return null;
      this.ctx = new e();
    }
    return this.ctx.state === "suspended" && this.ctx.resume(), this.ctx;
  }
  playStep() {
    if (!this._allow("step", 120)) return;
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(105 + Math.random() * 25, a), n.frequency.exponentialRampToValueAtTime(55, a + 0.045), i.gain.setValueAtTime(0.03, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.05), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.055);
  }
  playJump() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sine", n.frequency.setValueAtTime(180, a), n.frequency.exponentialRampToValueAtTime(380, a + 0.14), i.gain.setValueAtTime(0.07, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.15), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.16);
  }
  playDash() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(420, a), n.frequency.exponentialRampToValueAtTime(140, a + 0.16), i.gain.setValueAtTime(0.05, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.17), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.18);
  }
  playPulse() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(240, a), n.frequency.exponentialRampToValueAtTime(620, a + 0.08), n.frequency.exponentialRampToValueAtTime(110, a + 0.34), i.gain.setValueAtTime(0.11, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.36), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.38);
  }
  playRelicPickup(e) {
    let a = this.ensureContext();
    if (!a) return;
    let n = a.currentTime, i = 392 * Math.pow(1.07, e);
    [i, i * 1.25, i * 1.5, i * 2].forEach((s, l) => {
      let c = a.createOscillator(), u = a.createGain();
      c.type = "sine";
      let h = n + l * 0.055;
      c.frequency.setValueAtTime(s, h), u.gain.setValueAtTime(1e-3, h), u.gain.linearRampToValueAtTime(0.095, h + 0.02), u.gain.exponentialRampToValueAtTime(1e-3, h + 0.32), c.connect(u), u.connect(a.destination), c.start(h), c.stop(h + 0.35);
    });
  }
  playHit() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(150, a), n.frequency.exponentialRampToValueAtTime(48, a + 0.25), i.gain.setValueAtTime(0.12, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.26), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.28);
  }
  playVictory() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [392, 493.88, 587.33, 783.99, 987.77].forEach((i, o) => {
      let s = e.createOscillator(), l = e.createGain();
      s.type = "triangle";
      let c = a + o * 0.08;
      s.frequency.setValueAtTime(i, c), l.gain.setValueAtTime(1e-3, c), l.gain.linearRampToValueAtTime(0.1, c + 0.02), l.gain.exponentialRampToValueAtTime(1e-3, c + 0.45), s.connect(l), l.connect(e.destination), s.start(c), s.stop(c + 0.48);
    });
  }
  playSwordSlash() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(640, a), n.frequency.exponentialRampToValueAtTime(160, a + 0.11), i.gain.setValueAtTime(0.08, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.12), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.13);
  }
  playHammerSlam() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(140, a), n.frequency.exponentialRampToValueAtTime(42, a + 0.22), i.gain.setValueAtTime(0.12, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.24), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.25);
  }
  playStaffCast() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sine", n.frequency.setValueAtTime(520, a), n.frequency.exponentialRampToValueAtTime(920, a + 0.09), i.gain.setValueAtTime(0.075, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.14), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.15);
  }
  playEnemyHit() {
    if (!this._allow("ehit", 42)) return;
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "square", n.frequency.setValueAtTime(240, a), n.frequency.exponentialRampToValueAtTime(95, a + 0.09), i.gain.setValueAtTime(0.07, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.1), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.11);
  }
  playEnemyDefeat() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [340, 480, 680].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "triangle";
      let l = a + i * 0.04;
      o.frequency.setValueAtTime(n, l), s.gain.setValueAtTime(0.08, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.18), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.2);
    });
  }
  playEquip() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(420, a), n.frequency.setValueAtTime(560, a + 0.035), i.gain.setValueAtTime(0.06, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.09), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.1);
  }
  playSkillVolley() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [520, 660, 820].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "triangle";
      let l = a + i * 0.045;
      o.frequency.setValueAtTime(n, l), o.frequency.exponentialRampToValueAtTime(n * 1.45, l + 0.12), s.gain.setValueAtTime(0.08, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.14), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.15);
    });
  }
  playSkillAegis() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(160, a), n.frequency.exponentialRampToValueAtTime(65, a + 0.34), i.gain.setValueAtTime(0.13, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.36), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.38);
  }
  playSkillNova() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sine", n.frequency.setValueAtTime(320, a), n.frequency.exponentialRampToValueAtTime(980, a + 0.14), n.frequency.exponentialRampToValueAtTime(220, a + 0.42), i.gain.setValueAtTime(0.12, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.44), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.45);
  }
  playQuestComplete() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [440, 554.37, 659.25].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sine";
      let l = a + i * 0.06;
      o.frequency.setValueAtTime(n, l), s.gain.setValueAtTime(0.08, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.25), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.27);
    });
  }
  playPetCast() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sine", n.frequency.setValueAtTime(680, a), n.frequency.exponentialRampToValueAtTime(1020, a + 0.08), i.gain.setValueAtTime(0.05, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.11), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.12);
  }
  playPetSonicDrain() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [980, 1420].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = i === 0 ? "triangle" : "sine";
      let l = a + i * 0.04;
      o.frequency.setValueAtTime(n, l), o.frequency.exponentialRampToValueAtTime(n * 0.48, l + 0.13), s.gain.setValueAtTime(0.055, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.14), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.15);
    });
  }
  playSkyJudgement() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [220, 440, 660].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sawtooth";
      let l = a + i * 0.05;
      o.frequency.setValueAtTime(n * 1.4, l), o.frequency.exponentialRampToValueAtTime(n * 0.45, l + 0.28), s.gain.setValueAtTime(0.085, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.3), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.32);
    });
  }
  playSingularity() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(130, a), n.frequency.exponentialRampToValueAtTime(420, a + 0.25), n.frequency.exponentialRampToValueAtTime(95, a + 0.55), i.gain.setValueAtTime(0.11, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.56), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.58);
  }
  playEnemySkillCast() {
    if (!this._allow("eskill", 75)) return;
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(290, a), n.frequency.exponentialRampToValueAtTime(110, a + 0.18), i.gain.setValueAtTime(0.065, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.2), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.21);
  }
  playComboResonance() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "triangle";
      let l = a + i * 0.035;
      o.frequency.setValueAtTime(n, l), s.gain.setValueAtTime(0.08, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.16), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.18);
    });
  }
  playUltimate() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [196, 293.66, 392, 587.33, 783.99].forEach((i, o) => {
      let s = e.createOscillator(), l = e.createGain();
      s.type = o < 2 ? "sawtooth" : "triangle";
      let c = a + o * 0.055;
      s.frequency.setValueAtTime(i, c), s.frequency.exponentialRampToValueAtTime(i * 1.18, c + 0.38), l.gain.setValueAtTime(0.09, c), l.gain.exponentialRampToValueAtTime(1e-3, c + 0.45), s.connect(l), l.connect(e.destination), s.start(c), s.stop(c + 0.48);
    });
  }
  playDragonRoar() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [165, 110].forEach((i, o) => {
      let s = e.createOscillator(), l = e.createGain();
      s.type = o === 0 ? "sawtooth" : "triangle", s.frequency.setValueAtTime(i * 1.15, a), s.frequency.exponentialRampToValueAtTime(i * 0.52, a + 0.58), l.gain.setValueAtTime(1e-3, a), l.gain.linearRampToValueAtTime(o === 0 ? 0.11 : 0.14, a + 0.06), l.gain.exponentialRampToValueAtTime(1e-3, a + 0.62), s.connect(l), l.connect(e.destination), s.start(a), s.stop(a + 0.65);
    });
  }
  playDragonBreath() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(420, a), n.frequency.exponentialRampToValueAtTime(125, a + 0.22), i.gain.setValueAtTime(0.095, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.24), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.25);
  }
  playDragonWing() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(120, a), n.frequency.exponentialRampToValueAtTime(52, a + 0.16), i.gain.setValueAtTime(0.065, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.18), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.19);
  }
  playEnemyBlink() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sine", n.frequency.setValueAtTime(980, a), n.frequency.exponentialRampToValueAtTime(340, a + 0.14), i.gain.setValueAtTime(0.075, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.16), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.17);
  }
  playEnemyCharge() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(95, a), n.frequency.exponentialRampToValueAtTime(210, a + 0.12), n.frequency.exponentialRampToValueAtTime(68, a + 0.32), i.gain.setValueAtTime(0.11, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.34), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.35);
  }
  playLevelUp() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "triangle";
      let l = a + i * 0.055;
      o.frequency.setValueAtTime(n, l), s.gain.setValueAtTime(1e-3, l), s.gain.linearRampToValueAtTime(0.095, l + 0.02), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.34), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.36);
    });
  }
  playUpgrade() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [440, 659.25, 880].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sine";
      let l = a + i * 0.04;
      o.frequency.setValueAtTime(n, l), s.gain.setValueAtTime(0.075, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.16), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.18);
    });
  }
  playSwordWave(e = false) {
    if (!this._allow("swave", 50)) return;
    let a = this.ensureContext();
    if (!a) return;
    let n = a.currentTime;
    (e ? [480, 720, 980] : [580, 860]).forEach((o, s) => {
      let l = a.createOscillator(), c = a.createGain();
      l.type = "triangle";
      let u = n + s * 0.03;
      l.frequency.setValueAtTime(o, u), l.frequency.exponentialRampToValueAtTime(o * 0.45, u + 0.14), c.gain.setValueAtTime(0.075, u), c.gain.exponentialRampToValueAtTime(1e-3, u + 0.15), l.connect(c), c.connect(a.destination), l.start(u), l.stop(u + 0.16);
    });
  }
  playChainLightning() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [920, 1280].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sawtooth";
      let l = a + i * 0.025;
      o.frequency.setValueAtTime(n, l), o.frequency.exponentialRampToValueAtTime(310, l + 0.09), s.gain.setValueAtTime(0.055, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.1), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.11);
    });
  }
  playBossEnrage() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [130, 92].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sawtooth", o.frequency.setValueAtTime(n * 1.25, a + i * 0.04), o.frequency.exponentialRampToValueAtTime(n * 0.55, a + 0.55), s.gain.setValueAtTime(1e-3, a + i * 0.04), s.gain.linearRampToValueAtTime(0.11, a + 0.09), s.gain.exponentialRampToValueAtTime(1e-3, a + 0.58), o.connect(s), s.connect(e.destination), o.start(a + i * 0.04), o.stop(a + 0.6);
    });
  }
  playGolemSummon() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [95, 68].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = i === 0 ? "triangle" : "sawtooth", o.frequency.setValueAtTime(n * 1.4, a + i * 0.05), o.frequency.exponentialRampToValueAtTime(n * 0.45, a + 0.48), s.gain.setValueAtTime(0.14, a + i * 0.05), s.gain.exponentialRampToValueAtTime(1e-3, a + 0.5), o.connect(s), s.connect(e.destination), o.start(a + i * 0.05), o.stop(a + 0.52);
    });
  }
  playTigerRoar() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(310, a), n.frequency.exponentialRampToValueAtTime(520, a + 0.09), n.frequency.exponentialRampToValueAtTime(140, a + 0.34), i.gain.setValueAtTime(1e-3, a), i.gain.linearRampToValueAtTime(0.11, a + 0.04), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.36), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.38);
  }
  playSharkTelegraph() {
    if (!this._allow("shark_tg", 160)) return;
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(175, a), n.frequency.exponentialRampToValueAtTime(390, a + 0.14), n.frequency.exponentialRampToValueAtTime(240, a + 0.24), i.gain.setValueAtTime(1e-3, a), i.gain.linearRampToValueAtTime(0.075, a + 0.04), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.25), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.26);
  }
  playSharkBite() {
    if (!this._allow("shark_bite", 120)) return;
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    let n = e.createOscillator(), i = e.createGain();
    n.type = "sawtooth", n.frequency.setValueAtTime(320, a), n.frequency.exponentialRampToValueAtTime(92, a + 0.14), i.gain.setValueAtTime(0.105, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.16), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.17);
    let o = e.createOscillator(), s = e.createGain();
    o.type = "sine", o.frequency.setValueAtTime(680, a + 0.02), o.frequency.exponentialRampToValueAtTime(210, a + 0.2), s.gain.setValueAtTime(0.065, a + 0.02), s.gain.exponentialRampToValueAtTime(1e-3, a + 0.22), o.connect(s), s.connect(e.destination), o.start(a + 0.02), o.stop(a + 0.23);
  }
  playDarkCurse() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [340, 255, 175].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sawtooth";
      let l = a + i * 0.045;
      o.frequency.setValueAtTime(n, l), o.frequency.exponentialRampToValueAtTime(n * 0.62, l + 0.34), s.gain.setValueAtTime(0.08, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.36), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.38);
    });
  }
  playFireBurst() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [220, 390].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = i === 0 ? "sawtooth" : "triangle", o.frequency.setValueAtTime(n, a), o.frequency.exponentialRampToValueAtTime(n * 0.4, a + 0.32), s.gain.setValueAtTime(0.1, a), s.gain.exponentialRampToValueAtTime(1e-3, a + 0.34), o.connect(s), s.connect(e.destination), o.start(a), o.stop(a + 0.36);
    });
  }
  playBatScreech() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [920, 1280, 1080].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "triangle";
      let l = a + i * 0.055;
      o.frequency.setValueAtTime(n, l), o.frequency.exponentialRampToValueAtTime(n * 0.55, l + 0.12), s.gain.setValueAtTime(0.06, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.13), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.14);
    });
  }
  playUndeadRise() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [82, 123, 164].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = i === 0 ? "sawtooth" : "triangle";
      let l = a + i * 0.06;
      o.frequency.setValueAtTime(n * 0.72, l), o.frequency.exponentialRampToValueAtTime(n * 1.18, l + 0.45), s.gain.setValueAtTime(1e-3, l), s.gain.linearRampToValueAtTime(0.09, l + 0.08), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.52), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.55);
    });
  }
  playFireTornado() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [140, 260, 410].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = i === 0 ? "sawtooth" : "triangle", o.frequency.setValueAtTime(n * 0.75, a + i * 0.04), o.frequency.exponentialRampToValueAtTime(n * 1.45, a + 0.3), o.frequency.exponentialRampToValueAtTime(n * 0.55, a + 0.65), s.gain.setValueAtTime(0.085, a + i * 0.04), s.gain.exponentialRampToValueAtTime(1e-3, a + 0.68), o.connect(s), s.connect(e.destination), o.start(a + i * 0.04), o.stop(a + 0.7);
    });
  }
  playBowShoot(e = false) {
    if (!this._allow("bow", 50)) return;
    let a = this.ensureContext();
    if (!a) return;
    let n = a.currentTime;
    (e ? [240, 390, 560] : [220, 420]).forEach((o, s) => {
      let l = a.createOscillator(), c = a.createGain();
      l.type = s === 0 ? "triangle" : "sine";
      let u = n + s * 0.025;
      l.frequency.setValueAtTime(o, u), l.frequency.exponentialRampToValueAtTime(o * 0.42, u + 0.14), c.gain.setValueAtTime(s === 0 ? 0.095 : 0.06, u), c.gain.exponentialRampToValueAtTime(1e-3, u + 0.16), l.connect(c), c.connect(a.destination), l.start(u), l.stop(u + 0.17);
    });
  }
  playArrowHit() {
    if (!this._allow("ahit", 38)) return;
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime, n = e.createOscillator(), i = e.createGain();
    n.type = "triangle", n.frequency.setValueAtTime(620, a), n.frequency.exponentialRampToValueAtTime(160, a + 0.08), i.gain.setValueAtTime(0.085, a), i.gain.exponentialRampToValueAtTime(1e-3, a + 0.09), n.connect(i), i.connect(e.destination), n.start(a), n.stop(a + 0.1);
  }
  playWeaponSkill(e) {
    let a = this.ensureContext();
    if (!a) return;
    let n = a.currentTime;
    (e === "sword" ? [520, 780, 1040] : e === "hammer" ? [120, 190, 95] : e === "staff" ? [640, 960, 1280] : e === "trident" ? [440, 660, 880, 1100] : [340, 540, 740]).forEach((o, s) => {
      let l = a.createOscillator(), c = a.createGain();
      l.type = e === "hammer" ? "sawtooth" : "triangle";
      let u = n + s * 0.04;
      l.frequency.setValueAtTime(o, u), l.frequency.exponentialRampToValueAtTime(e === "hammer" ? o * 0.5 : o * 1.25, u + 0.16), c.gain.setValueAtTime(0.085, u), c.gain.exponentialRampToValueAtTime(1e-3, u + 0.18), l.connect(c), c.connect(a.destination), l.start(u), l.stop(u + 0.2);
    });
  }
  playBossMinionSpawn() {
    let e = this.ensureContext();
    if (!e) return;
    let a = e.currentTime;
    [220, 165, 310].forEach((n, i) => {
      let o = e.createOscillator(), s = e.createGain();
      o.type = "sawtooth";
      let l = a + i * 0.05;
      o.frequency.setValueAtTime(n, l), o.frequency.exponentialRampToValueAtTime(n * 0.6, l + 0.15), s.gain.setValueAtTime(0.06, l), s.gain.exponentialRampToValueAtTime(1e-3, l + 0.17), o.connect(s), s.connect(e.destination), o.start(l), o.stop(l + 0.18);
    });
  }
  dispose() {
    this.ctx && (this.ctx.close(), this.ctx = null);
  }
};
export {
  Wy as AudioManager,
  Wy
};
