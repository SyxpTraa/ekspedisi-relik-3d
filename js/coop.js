/**
 * ============================================================================
 * Ekspedisi Relik 3D — Modular Co-op Architecture (js/coop.js)
 * ============================================================================
 * Memisahkan secara bersih:
 *  1. State Pemain Lokal (Player 1) vs State Pemain Jarak Jauh (Player 2+)
 *  2. Manajemen Ruangan (Create / Join / Quick Match / Ready / Leave)
 *  3. Lapisan Transport Jaringan (WebSocket `/ws/coop`) + Mode Placeholder Lokal
 *     agar sinkronisasi posisi/rotasi dapat diuji dan siap disambungkan ke server
 *     tanpa mengubah `js/player.js` maupun `js/world.js`.
 *  4. Sinkronisasi Mesh 3D Pemain Kedua di Scene (interpolasi halus & billboard HP)
 */

import { COOP_COLOR_PRESETS, animatePlayerCharacter } from "./player.js";

const COOP_SESSION_KEY = "ekspedisi_relik_coop_session_v1";
const REMOTE_COOP_PALETTES = [
  COOP_COLOR_PRESETS.player2,
  COOP_COLOR_PRESETS.player3,
  COOP_COLOR_PRESETS.player4,
];

/**
 * Factory state pemain lokal (Pemain 1).
 */
export function createLocalPlayerState(initial = {}) {
  return {
    id: initial.id ?? "local_p1",
    name: initial.name ?? "Petualang",
    characterId: initial.characterId ?? "ranger",
    weaponId: initial.weaponId ?? "sword",
    petId: initial.petId ?? "ember_fox",
    level: initial.level ?? 1,
    x: initial.x ?? 0,
    y: initial.y ?? 0,
    z: initial.z ?? 5.5,
    yaw: initial.yaw ?? 0,
    vx: 0,
    vz: 0,
    hp: initial.hp ?? 1000,
    maxHp: initial.maxHp ?? 1000,
    shieldActive: false,
    downed: false,
    bleedoutSec: 0,
    reviveProgress: 0,
    connected: true,
    ready: true,
    isHost: true,
    updatedAt: performance.now(),
  };
}

/**
 * Factory state pemain kedua / jarak jauh (Pemain 2+).
 */
export function createRemotePlayerState(initial = {}) {
  return {
    id: initial.id ?? "remote_p2",
    name: initial.name ?? "Partner Relik (P2)",
    characterId: initial.characterId ?? "paladin",
    weaponId: initial.weaponId ?? "hammer",
    petId: initial.petId ?? "frost_owl",
    level: initial.level ?? 1,
    x: initial.x ?? 2.6,
    y: initial.y ?? 0,
    z: initial.z ?? 6.4,
    yaw: initial.yaw ?? 0,
    vx: 0,
    vz: 0,
    hp: initial.hp ?? 1000,
    maxHp: initial.maxHp ?? 1000,
    shieldActive: false,
    downed: false,
    bleedoutSec: 0,
    reviveProgress: 0,
    connected: initial.connected ?? true,
    ready: initial.ready ?? true,
    isHost: initial.isHost ?? false,
    lastSyncAt: performance.now(),
  };
}

function generateRoomCode(prefix = "RL") {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = prefix;
  while (code.length < 6) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}

/**
 * Pengelola sesi Co-op terpadu yang memisahkan state lokal & pemain kedua,
 * mendukung WebSocket online (`/ws/coop`) maupun mode placeholder lokal.
 */
export class CoopSessionManager {
  constructor() {
    this.ws = null;
    this.status = "disconnected"; // "disconnected" | "connecting" | "connected" | "unavailable" | "placeholder"
    this.transportMode = "network"; // "network" | "placeholder"
    this.events = {};
    this.playerId = null;
    this.currentRoomCode = null;
    this.manualDisconnect = false;
    this.reconnectTimer = null;
    this.pingTimer = null;
    this.pendingQueue = [];

    // State terpisah antara pemain lokal (P1) dan pemain lain (P2+)
    this.localPlayer = createLocalPlayerState();
    this.remotePlayers = new Map();
    this.roomState = null;

    // State internal untuk sinkronisasi placeholder (non-jaringan)
    this._placeholderWorld = {
      levelId: 1,
      collectedRelics: [],
      destroyedObstacles: [],
      defeatedCount: 0,
      bossDefeatedCount: 0,
      bossTarget: 0,
      status: "lobby",
      lastEmitAt: 0,
      phaseTime: 0,
    };
  }

  setEvents(events) {
    this.events = events || {};
  }

  getPlayerId() {
    return this.playerId;
  }

  getStatus() {
    return this.status;
  }

  getTransportMode() {
    return this.transportMode;
  }

  isPlaceholderMode() {
    return this.transportMode === "placeholder" && this.roomState !== null;
  }

  /**
   * Snapshot read-only state pemain lokal (P1).
   */
  getLocalPlayerState() {
    return { ...this.localPlayer };
  }

  /**
   * Snapshot read-only seluruh pemain jarak jauh (P2+).
   */
  getRemotePlayerStates() {
    return Array.from(this.remotePlayers.values(), (p) => ({ ...p }));
  }

  isOnlineSupported() {
    return typeof window === "undefined" ? false : window.location.protocol !== "file:";
  }

  // --------------------------------------------------------------------------
  // Lapisan Transport Jaringan (WebSocket `/ws/coop`)
  // --------------------------------------------------------------------------
  connect() {
    this.transportMode = "network";
    if (!this.isOnlineSupported()) {
      this.setStatus("unavailable");
      this.events.onError?.(
        "Mode Co-op Online memerlukan server aktif (tidak tersedia saat membuka file HTML offline)."
      );
      return Promise.resolve(false);
    }
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      return Promise.resolve(true);
    }
    if (this.ws && this.ws.readyState === WebSocket.CONNECTING) {
      return new Promise((resolve) => {
        const onOpen = () => resolve(this.ws?.readyState === WebSocket.OPEN);
        this.ws?.addEventListener("open", onOpen, { once: true });
        this.ws?.addEventListener("error", () => resolve(false), { once: true });
      });
    }

    this.manualDisconnect = false;
    this.setStatus("connecting");
    const wsUrl = `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}/ws/coop`;

    return new Promise((resolve) => {
      let settled = false;
      try {
        const socket = new WebSocket(wsUrl);
        this.ws = socket;
        const timeoutId = window.setTimeout(() => {
          if (!settled) {
            settled = true;
            if (socket.readyState !== WebSocket.OPEN) {
              try {
                socket.close();
              } catch {
                // ignore
              }
              this.setStatus("unavailable");
              resolve(false);
            }
          }
        }, 4500);

        socket.onopen = () => {
          window.clearTimeout(timeoutId);
          this.setStatus("connected");
          this.startPingLoop();
          this.flushQueue();
          if (!settled) {
            settled = true;
            resolve(true);
          }
        };

        socket.onmessage = (ev) => {
          try {
            const payload = JSON.parse(String(ev.data));
            this.handleServerMessage(payload);
          } catch {
            // Abaikan paket tidak valid
          }
        };

        socket.onerror = () => {
          window.clearTimeout(timeoutId);
          if (!settled) {
            settled = true;
            this.setStatus("unavailable");
            resolve(false);
          }
        };

        socket.onclose = () => {
          window.clearTimeout(timeoutId);
          this.stopPingLoop();
          this.ws = null;
          if (settled) {
            this.setStatus("disconnected");
          } else {
            settled = true;
            this.setStatus("disconnected");
            resolve(false);
          }
          if (!this.manualDisconnect && this.currentRoomCode && this.playerId) {
            this.scheduleReconnect();
          }
        };
      } catch {
        this.setStatus("unavailable");
        resolve(false);
      }
    });
  }

  disconnect() {
    this.manualDisconnect = true;
    this.transportMode = "network";
    this.currentRoomCode = null;
    this.roomState = null;
    this.remotePlayers.clear();
    this.clearSession();
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.stopPingLoop();
    this.pendingQueue = [];
    if (this.ws) {
      try {
        if (this.ws.readyState === WebSocket.OPEN) {
          this.ws.send(JSON.stringify({ type: "coop:leave" }));
        }
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.setStatus("disconnected");
  }

  send(payload) {
    if (this.isPlaceholderMode()) {
      this._handlePlaceholderOutgoing(payload);
      return;
    }
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(payload));
    } else if (
      payload.type !== "coop:input" &&
      payload.type !== "coop:ping" &&
      this.pendingQueue.length < 16
    ) {
      this.pendingQueue.push(payload);
    }
  }

  // --------------------------------------------------------------------------
  // Operasi Ruangan (Online WebSocket & Placeholder Lokal)
  // --------------------------------------------------------------------------
  async createRoom(options) {
    if (await this.connect()) {
      this.send({ type: "coop:create", ...options });
      return true;
    }
    return false;
  }

  async joinRoom(options) {
    if (await this.connect()) {
      this.send({ type: "coop:join", ...options });
      return true;
    }
    return false;
  }

  async quickMatch(options) {
    if (await this.connect()) {
      this.send({ type: "coop:quick_match", ...options });
      return true;
    }
    return false;
  }

  /**
   * Membuat ruangan Co-op Placeholder lokal (tanpa server) untuk memverifikasi
   * pemisahan state Pemain 1 (lokal) & Pemain 2 (remote) serta sinkronisasi posisi/rotasi.
   */
  createPlaceholderRoom(options = {}) {
    const code = (options.code || generateRoomCode("RL")).toUpperCase().slice(0, 6);
    this.transportMode = "placeholder";
    this.manualDisconnect = false;
    this.playerId = "local_p1";
    this.currentRoomCode = code;

    const partnerChar = options.characterId === "paladin" ? "mage" : "paladin";
    const partnerWeapon = partnerChar === "mage" ? "staff" : "hammer";

    this.localPlayer = createLocalPlayerState({
      id: this.playerId,
      name: options.name || "Petualang",
      characterId: options.characterId || "ranger",
      weaponId: options.weaponId || "sword",
      petId: options.petId || "ember_fox",
      level: options.level || 1,
      x: 0,
      y: 0,
      z: 5.5,
      yaw: 0,
      isHost: true,
      ready: true,
    });

    const p2 = createRemotePlayerState({
      id: "placeholder_p2",
      name: "Partner Relik (P2)",
      characterId: partnerChar,
      weaponId: partnerWeapon,
      petId: "frost_owl",
      level: options.level || 1,
      x: 2.8,
      y: 0,
      z: 6.2,
      yaw: 0,
      isHost: false,
      ready: true,
      connected: true,
    });

    this.remotePlayers.clear();
    this.remotePlayers.set(p2.id, p2);

    this._placeholderWorld = {
      levelId: options.levelId || 1,
      collectedRelics: [],
      destroyedObstacles: [],
      defeatedCount: 0,
      bossDefeatedCount: 0,
      bossTarget: 0,
      status: "lobby",
      lastEmitAt: 0,
      phaseTime: 0,
    };

    this.roomState = this._buildPlaceholderRoomPayload();
    this.setStatus("connected");
    this.events.onWelcome?.(this.playerId);
    this.events.onLatency?.(1);
    this.events.onRoomState?.(this.roomState);
    this.events.onBanner?.(`Room Co-op Placeholder (${code}) siap — P1 & P2 terpisah.`);
    return this.roomState;
  }

  /**
   * Bergabung ke ruangan Co-op Placeholder dengan kode ruangan tertentu.
   */
  joinPlaceholderRoom(code, options = {}) {
    const cleanCode = String(code || "COOP01").trim().toUpperCase().slice(0, 6) || "COOP01";
    return this.createPlaceholderRoom({ ...options, code: cleanCode });
  }

  selectLoadout(options) {
    if (this.isPlaceholderMode()) {
      if (options.characterId) this.localPlayer.characterId = options.characterId;
      if (options.weaponId) this.localPlayer.weaponId = options.weaponId;
      if (options.petId) this.localPlayer.petId = options.petId;
      if (options.level) this.localPlayer.level = options.level;
      if (options.levelId) this._placeholderWorld.levelId = options.levelId;
      this.roomState = this._buildPlaceholderRoomPayload();
      this.events.onRoomState?.(this.roomState);
      return;
    }
    this.send({ type: "coop:select_loadout", ...options });
  }

  setReady(ready) {
    if (this.isPlaceholderMode()) {
      this.localPlayer.ready = Boolean(ready);
      this.roomState = this._buildPlaceholderRoomPayload();
      this.events.onRoomState?.(this.roomState);
      return;
    }
    this.send({ type: "coop:set_ready", ready });
  }

  startGame() {
    if (this.isPlaceholderMode()) {
      this._placeholderWorld.status = "playing";
      this._placeholderWorld.collectedRelics = [];
      this._placeholderWorld.destroyedObstacles = [];
      this._placeholderWorld.defeatedCount = 0;
      this._placeholderWorld.bossDefeatedCount = 0;
      this.roomState = this._buildPlaceholderRoomPayload();
      const snapshot = this._buildPlaceholderSnapshot();
      this.events.onGameStarted?.(this.roomState, snapshot);
      return;
    }
    this.send({ type: "coop:start_game" });
  }

  restartLevel() {
    if (this.isPlaceholderMode()) {
      this.startGame();
      return;
    }
    this.send({ type: "coop:restart_level" });
  }

  leaveRoom() {
    const wasPlaceholder = this.isPlaceholderMode();
    this.currentRoomCode = null;
    this.roomState = null;
    this.remotePlayers.clear();
    this.clearSession();
    if (wasPlaceholder) {
      this.transportMode = "network";
      this.setStatus("disconnected");
      return;
    }
    this.send({ type: "coop:leave" });
  }

  // --------------------------------------------------------------------------
  // Sinkronisasi State Pemain Lokal & Pemain Kedua
  // --------------------------------------------------------------------------
  /**
   * Memperbarui state pemain lokal (P1) dan meneruskannya ke lapisan transport.
   */
  updateLocalPlayerTransform(payload) {
    if (!payload) return;
    Object.assign(this.localPlayer, {
      x: payload.x ?? this.localPlayer.x,
      y: payload.y ?? this.localPlayer.y,
      z: payload.z ?? this.localPlayer.z,
      yaw: payload.yaw ?? this.localPlayer.yaw,
      vx: payload.vx ?? 0,
      vz: payload.vz ?? 0,
      hp: payload.hp ?? this.localPlayer.hp,
      maxHp: payload.maxHp ?? this.localPlayer.maxHp,
      shieldActive: Boolean(payload.shieldActive),
      downed: Boolean(payload.downed),
      updatedAt: performance.now(),
    });
    this.send({ type: "coop:input", ...payload });
  }

  /**
   * Memperbarui state pemain jarak jauh (P2+) dari snapshot server atau placeholder.
   */
  ingestRemoteSnapshot(snapshot) {
    if (!snapshot || !Array.isArray(snapshot.players)) return;
    const seen = new Set();
    for (const p of snapshot.players) {
      if (p.id === this.playerId) {
        Object.assign(this.localPlayer, p, { updatedAt: performance.now() });
        continue;
      }
      seen.add(p.id);
      const existing = this.remotePlayers.get(p.id);
      if (existing) {
        Object.assign(existing, p, { lastSyncAt: performance.now() });
      } else {
        this.remotePlayers.set(p.id, createRemotePlayerState(p));
      }
    }
    for (const id of this.remotePlayers.keys()) {
      if (!seen.has(id)) this.remotePlayers.delete(id);
    }
  }

  /**
   * Sinkronisasi posisi/rotasi placeholder untuk Pemain 2 saat mode placeholder aktif.
   * Dipanggil dari game loop tanpa menyentuh `player.js` atau `world.js`.
   */
  stepPlaceholderSync(dt, getGroundHeight) {
    if (!this.isPlaceholderMode() || this._placeholderWorld.status !== "playing") return;
    this._placeholderWorld.phaseTime += dt;
    const p1 = this.localPlayer;
    const p2 = this.remotePlayers.get("placeholder_p2");
    if (!p2) return;

    // Pemain 2 mengikuti formasi kanan-belakang Pemain 1 dengan jarak aman 2.8m
    const flankAngle = p1.yaw - Math.PI * 0.68;
    const desiredX = p1.x + Math.sin(flankAngle) * 2.8;
    const desiredZ = p1.z + Math.cos(flankAngle) * 2.8;
    const dx = desiredX - p2.x;
    const dz = desiredZ - p2.z;
    const dist = Math.hypot(dx, dz);

    const followBlend = 1 - Math.exp(-4.5 * dt);
    const prevX = p2.x;
    const prevZ = p2.z;
    if (dist > 0.35) {
      p2.x += dx * followBlend;
      p2.z += dz * followBlend;
      const moveYaw = Math.atan2(dx, dz);
      let dYaw = ((moveYaw - p2.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (dYaw < -Math.PI) dYaw += Math.PI * 2;
      p2.yaw += dYaw * (1 - Math.exp(-8 * dt));
    } else {
      let dYaw = ((p1.yaw - p2.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (dYaw < -Math.PI) dYaw += Math.PI * 2;
      p2.yaw += dYaw * (1 - Math.exp(-5 * dt));
    }

    p2.y = typeof getGroundHeight === "function" ? getGroundHeight(p2.x, p2.z) : p1.y;
    p2.vx = dt > 1e-4 ? (p2.x - prevX) / dt : 0;
    p2.vz = dt > 1e-4 ? (p2.z - prevZ) / dt : 0;
    p2.lastSyncAt = performance.now();

    // Emit snapshot pada frekuensi standar jaringan (20 Hz)
    const now = performance.now();
    if (now - this._placeholderWorld.lastEmitAt >= 50) {
      this._placeholderWorld.lastEmitAt = now;
      this.events.onSnapshot?.(this._buildPlaceholderSnapshot());
    }
  }

  _handlePlaceholderOutgoing(payload) {
    if (!payload) return;
    if (payload.type === "coop:collect_relic" && typeof payload.relicId === "number") {
      if (!this._placeholderWorld.collectedRelics.includes(payload.relicId)) {
        this._placeholderWorld.collectedRelics.push(payload.relicId);
      }
    } else if (payload.type === "coop:destroy_obstacle" && payload.obstacleId) {
      if (!this._placeholderWorld.destroyedObstacles.includes(payload.obstacleId)) {
        this._placeholderWorld.destroyedObstacles.push(payload.obstacleId);
      }
    } else if (payload.type === "coop:leave") {
      this.leaveRoom();
    }
  }

  _buildPlaceholderRoomPayload() {
    const players = [
      this.getLocalPlayerState(),
      ...this.getRemotePlayerStates(),
    ];
    return {
      code: this.currentRoomCode,
      hostId: this.localPlayer.id,
      levelId: this._placeholderWorld.levelId,
      mode: "placeholder",
      maxPlayers: 4,
      scalingMult: 1 + Math.max(0, players.length - 1) * 0.35,
      players,
    };
  }

  _buildPlaceholderSnapshot() {
    return {
      levelId: this._placeholderWorld.levelId,
      status: this._placeholderWorld.status,
      mode: "placeholder",
      collectedRelics: [...this._placeholderWorld.collectedRelics],
      destroyedObstacles: [...this._placeholderWorld.destroyedObstacles],
      defeatedCount: this._placeholderWorld.defeatedCount,
      bossDefeatedCount: this._placeholderWorld.bossDefeatedCount,
      bossTarget: this._placeholderWorld.bossTarget,
      enemies: [],
      players: [
        this.getLocalPlayerState(),
        ...this.getRemotePlayerStates(),
      ],
    };
  }

  // --------------------------------------------------------------------------
  // Penanganan Pesan Server WebSocket
  // --------------------------------------------------------------------------
  handleServerMessage(msg) {
    switch (msg.type) {
      case "coop:welcome":
        this.playerId = msg.playerId;
        this.localPlayer.id = msg.playerId;
        this.saveSession();
        this.events.onWelcome?.(msg.playerId);
        break;
      case "coop:room_state":
        this.currentRoomCode = msg.room.code;
        this.roomState = msg.room;
        this.saveSession();
        this.events.onRoomState?.(msg.room);
        break;
      case "coop:game_started":
        this.currentRoomCode = msg.room.code;
        this.roomState = msg.room;
        this.ingestRemoteSnapshot(msg.snapshot);
        this.saveSession();
        this.events.onGameStarted?.(msg.room, msg.snapshot);
        break;
      case "coop:snapshot":
        this.ingestRemoteSnapshot(msg.snapshot);
        this.events.onSnapshot?.(msg.snapshot);
        break;
      case "coop:remote_action":
        this.events.onRemoteAction?.(msg.playerId, msg.intent);
        break;
      case "coop:banner":
        this.events.onBanner?.(msg.text);
        break;
      case "coop:error":
        this.events.onError?.(msg.message);
        break;
      case "coop:pong":
        this.events.onLatency?.(Math.max(1, Math.round(performance.now() - msg.t)));
        break;
    }
  }

  setStatus(nextStatus) {
    if (this.status !== nextStatus) {
      this.status = nextStatus;
      this.events.onConnectionChange?.(nextStatus);
    }
  }

  flushQueue() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.pendingQueue.splice(0, this.pendingQueue.length).forEach((item) => this.send(item));
  }

  scheduleReconnect() {
    if (this.reconnectTimer !== null) return;
    this.reconnectTimer = window.setTimeout(async () => {
      this.reconnectTimer = null;
      if (this.manualDisconnect || !this.currentRoomCode || !this.playerId) return;
      if (await this.connect() && this.currentRoomCode && this.playerId) {
        this.send({
          type: "coop:reconnect",
          code: this.currentRoomCode,
          playerId: this.playerId,
        });
      }
    }, 1500);
  }

  startPingLoop() {
    this.stopPingLoop();
    this.pingTimer = window.setInterval(() => {
      this.send({ type: "coop:ping", t: performance.now() });
    }, 4000);
  }

  stopPingLoop() {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  saveSession() {
    try {
      if (this.currentRoomCode && this.playerId && this.transportMode === "network") {
        sessionStorage.setItem(
          COOP_SESSION_KEY,
          JSON.stringify({ code: this.currentRoomCode, playerId: this.playerId })
        );
      }
    } catch {
      // ignore storage failure
    }
  }

  clearSession() {
    try {
      sessionStorage.removeItem(COOP_SESSION_KEY);
    } catch {
      // ignore storage failure
    }
  }
}

/**
 * Menyinkronkan status dunia bersama (rintangan hancur, relik diambil, musuh)
 * dari snapshot Co-op ke entitas scene lokal.
 */
export function syncCoopWorldSnapshot({
  snapshot,
  destroyedObstacles,
  worldController,
  relicPedestals,
  enemies,
  levelConfig,
}) {
  if (!snapshot) return;
  if (Array.isArray(snapshot.destroyedObstacles)) {
    snapshot.destroyedObstacles.forEach((obsId) => {
      destroyedObstacles.add(obsId);
      worldController.setIcePillarBroken(obsId, true);
    });
  }
  if (Array.isArray(snapshot.collectedRelics)) {
    snapshot.collectedRelics.forEach((relicId) => {
      const ped = relicPedestals.find((p) => p.id === relicId);
      if (ped && !ped.collected) {
        ped.collected = true;
        ped.crystal.visible = false;
        ped.runeRing.visible = false;
        ped.beam.visible = false;
      }
    });
  }
  if (Array.isArray(snapshot.enemies)) {
    snapshot.enemies.forEach((remoteEnemy) => {
      const localEnemy = enemies[remoteEnemy.idx];
      if (!localEnemy) return;
      if (remoteEnemy.maxHp > 0 && localEnemy.maxHp !== remoteEnemy.maxHp) {
        localEnemy.maxHp = remoteEnemy.maxHp;
      }
      if (remoteEnemy.defeated && !localEnemy.defeated) {
        localEnemy.defeated = true;
        localEnemy.hp = 0;
        localEnemy.pendingSkill = null;
        localEnemy.telegraphMesh.visible = false;
        localEnemy.root.visible = false;
        localEnemy.hpBarGroup.visible = false;
        localEnemy.respawnTimer = localEnemy.isBoss ? 20 : levelConfig.sentinelRespawnSec;
      } else if (!remoteEnemy.defeated && localEnemy.defeated && remoteEnemy.hp > 0) {
        localEnemy.defeated = false;
        localEnemy.hp = remoteEnemy.hp;
        localEnemy.root.visible = true;
      } else if (!remoteEnemy.defeated && !localEnemy.defeated && remoteEnemy.hp < localEnemy.hp) {
        localEnemy.hp = remoteEnemy.hp;
        const ratio = Math.max(0.01, localEnemy.hp / Math.max(1, localEnemy.maxHp));
        localEnemy.hpBarGroup.visible = localEnemy.isBoss || localEnemy.hp < localEnemy.maxHp;
        localEnemy.hpFillMesh.scale.x = ratio;
        localEnemy.hpFillMesh.position.x = -(1 - ratio) * 0.53;
      }
    });
  }
}

/**
 * Menyinkronkan mesh 3D pemain jarak jauh (Pemain 2+) ke scene Three.js
 * dengan interpolasi posisi/rotasi halus, animasi langkah, dan indikator HP/shield.
 */
export function syncCoopRemotePlayersToScene({
  scene,
  camera,
  remoteMeshMap,
  seenIdPool,
  snapshot,
  localPlayerId,
  isSoftwareGl,
  createRemoteMesh,
  disposeTree,
  angleDeltaFn,
  dt,
}) {
  seenIdPool.clear();

  if (snapshot && Array.isArray(snapshot.players)) {
    let remoteSlotIndex = 0;
    snapshot.players.forEach((remoteState) => {
      if (remoteState.id === localPlayerId) return;
      seenIdPool.add(remoteState.id);
      const slotPalette =
        REMOTE_COOP_PALETTES[remoteSlotIndex % REMOTE_COOP_PALETTES.length];
      remoteSlotIndex += 1;

      let entity = remoteMeshMap.get(remoteState.id);
      if (
        !entity ||
        entity.characterId !== remoteState.characterId ||
        entity.weaponId !== remoteState.weaponId
      ) {
        if (entity) {
          scene.remove(entity.root);
          disposeTree(entity.root);
        }
        entity = createRemoteMesh(
          remoteState.id,
          isSoftwareGl,
          remoteState.characterId,
          remoteState.weaponId,
          slotPalette
        );
        entity.root.position.set(remoteState.x, remoteState.y, remoteState.z);
        scene.add(entity.root);
        remoteMeshMap.set(remoteState.id, entity);
      }

      entity.targetX = remoteState.x;
      entity.targetY = remoteState.y;
      entity.targetZ = remoteState.z;
      entity.targetYaw = remoteState.yaw;

      const prevY = entity.root.position.y;
      const lerpAlpha = 1 - Math.exp(-14 * dt);
      entity.root.position.x += (remoteState.x - entity.root.position.x) * lerpAlpha;
      entity.root.position.y += (remoteState.y - entity.root.position.y) * lerpAlpha;
      entity.root.position.z += (remoteState.z - entity.root.position.z) * lerpAlpha;
      entity.root.rotation.y += angleDeltaFn(entity.root.rotation.y, remoteState.yaw) * lerpAlpha;
      entity.hpBarGroup.lookAt(camera.position);

      const hpRatio = Math.max(0.01, remoteState.hp / Math.max(1, remoteState.maxHp));
      entity.hpFillMesh.scale.x = hpRatio;
      entity.hpFillMesh.position.x = -(1 - hpRatio) * 0.49;
      entity.hpFillMat.color.setHex(remoteState.downed ? 16007006 : slotPalette.primaryColor);
      entity.downedRing.visible = Boolean(remoteState.downed);
      entity.hero.shieldDomeMesh.visible = !remoteState.downed && Boolean(remoteState.shieldActive);

      const speed = Math.hypot(remoteState.vx || 0, remoteState.vz || 0);
      const estVelY = dt > 1e-4 ? (entity.root.position.y - prevY) / dt : 0;
      const remoteGrounded =
        remoteState.grounded !== undefined
          ? Boolean(remoteState.grounded)
          : Math.abs(estVelY) < 1.2 && !remoteState.flying;

      animatePlayerCharacter(
        entity.hero,
        {
          speed,
          grounded: remoteGrounded,
          velY: remoteState.velY ?? estVelY,
          downed: Boolean(remoteState.downed),
          isAttacking: Boolean(remoteState.attacking),
          isTornadoFlight: Boolean(remoteState.flying),
          activeWeapon: remoteState.weaponId || "sword",
        },
        dt
      );
    });
  }

  // Hapus mesh pemain yang keluar dari ruangan atau saat kembali ke mode offline
  for (const [id, entity] of remoteMeshMap.entries()) {
    if (!seenIdPool.has(id)) {
      scene.remove(entity.root);
      disposeTree(entity.root);
      remoteMeshMap.delete(id);
    }
  }
}

export const coopClient = new CoopSessionManager();
export { CoopSessionManager as CoopClient };
