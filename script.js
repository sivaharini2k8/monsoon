"use strict";

/**
 * Global game configuration variables for Monsoon Carillon.
 */
const GAME_CONFIG = Object.freeze({
  TITLE: "Monsoon Carillon",
  LOGICAL_WIDTH: 1280,
  LOGICAL_HEIGHT: 720,
  MAX_DPR: 2,
  MAX_DELTA_TIME: 0.05, // seconds
  TARGET_FPS: 60,
  RAIN_COUNT: 155,
  RIPPLE_COUNT: 18,
  CLOUD_COUNT: 7,
  PLAY_BOUNDS: Object.freeze({
    MIN_X: 70,
    MAX_X: 1210,
    MIN_Y: 396,
    MAX_Y: 668,
  }),
  PLAYER: Object.freeze({
    START_X: 640,
    START_Y: 540,
    SPEED: 290,
    ACCEL: 14,
    COLLIDER_HALF_W: 20,
    COLLIDER_HALF_H: 26,
    COLLIDER_RADIUS: 22,
    ARRIVE_THRESHOLD: 6,
    SWING_DURATION: 0.28,
    INTERACT_RADIUS: 92,
    BELL_COOLDOWN_MS: 180,
  }),
  BELL_SCALE: Object.freeze([
    { id: "bell-1", note: "D4",  freq: 293.66, x: 185, y: 452, size: 1.24, key: "1", top: "#f2d28b", bottom: "#8c5c28", ring: "#f6df9f" },
    { id: "bell-2", note: "E4",  freq: 329.63, x: 342, y: 506, size: 1.15, key: "2", top: "#e8c47e", bottom: "#7d5426", ring: "#f0d08a" },
    { id: "bell-3", note: "F#4", freq: 369.99, x: 492, y: 432, size: 1.08, key: "3", top: "#d9c98c", bottom: "#5f6435", ring: "#e5dca0" },
    { id: "bell-4", note: "A4",  freq: 440.00, x: 642, y: 572, size: 1.02, key: "4", top: "#f6df9f", bottom: "#9c7433", ring: "#ffe6a6" },
    { id: "bell-5", note: "B4",  freq: 493.88, x: 794, y: 472, size: 0.96, key: "5", top: "#d8e0b8", bottom: "#5c7056", ring: "#e4edd0" },
    { id: "bell-6", note: "D5",  freq: 587.33, x: 948, y: 540, size: 0.90, key: "6", top: "#cbe0dc", bottom: "#4e7473", ring: "#d9efeb" },
    { id: "bell-7", note: "E5",  freq: 659.25, x: 1098, y: 468, size: 0.84, key: "7", top: "#e8f2f0", bottom: "#63858a", ring: "#f2fbf9" },
  ]),
  CHORDS: Object.freeze([
    { name: "D Major",     subtitle: "Morning Mist",    notes: ["D4", "F#4", "A4"] },
    { name: "B Minor",     subtitle: "Terrace Shade",   notes: ["F#4", "B4", "D5"] },
    { name: "E Suspended", subtitle: "Monsoon Drift",   notes: ["E4", "A4", "B4"] },
    { name: "D6 Harmony",  subtitle: "Bamboo Sluice",   notes: ["D4", "F#4", "B4"] },
    { name: "E Minor 7",   subtitle: "Storm Horizon",   notes: ["E4", "B4", "D5", "E5"] },
  ]),
  LEVEL_1: Object.freeze({
    NUMBER: 1,
    TITLE: "Level 1",
    NAME: "Hillside Paddy Sluice",
    OBJECTIVE: "Unlock all 5 acoustic gates",
    WATER_CALM_SCALE: 0.72,
    MISS_PENALTY: 10,
    BELLS: Object.freeze([
      { id: "bell-1", note: "D4",  freq: 293.66, x: 185, y: 452, size: 1.24, key: "1", top: "#f2d28b", bottom: "#8c5c28", ring: "#f6df9f" },
      { id: "bell-2", note: "E4",  freq: 329.63, x: 342, y: 506, size: 1.15, key: "2", top: "#e8c47e", bottom: "#7d5426", ring: "#f0d08a" },
      { id: "bell-3", note: "F#4", freq: 369.99, x: 492, y: 432, size: 1.08, key: "3", top: "#d9c98c", bottom: "#5f6435", ring: "#e5dca0" },
      { id: "bell-4", note: "A4",  freq: 440.00, x: 642, y: 572, size: 1.02, key: "4", top: "#f6df9f", bottom: "#9c7433", ring: "#ffe6a6" },
      { id: "bell-5", note: "B4",  freq: 493.88, x: 794, y: 472, size: 0.96, key: "5", top: "#d8e0b8", bottom: "#5c7056", ring: "#e4edd0" },
      { id: "bell-6", note: "D5",  freq: 587.33, x: 948, y: 540, size: 0.90, key: "6", top: "#cbe0dc", bottom: "#4e7473", ring: "#d9efeb" },
      { id: "bell-7", note: "E5",  freq: 659.25, x: 1098, y: 468, size: 0.84, key: "7", top: "#e8f2f0", bottom: "#63858a", ring: "#f2fbf9" },
    ]),
    CHORDS: Object.freeze([
      { name: "D Major",     subtitle: "Morning Mist",    notes: ["D4", "F#4", "A4"] },
      { name: "B Minor",     subtitle: "Terrace Shade",   notes: ["F#4", "B4", "D5"] },
      { name: "E Suspended", subtitle: "Monsoon Drift",   notes: ["E4", "A4", "B4"] },
      { name: "D6 Harmony",  subtitle: "Bamboo Sluice",   notes: ["D4", "F#4", "B4"] },
      { name: "E Minor 7",   subtitle: "Storm Horizon",   notes: ["E4", "B4", "D5", "E5"] },
    ]),
  }),
  LEVEL_2: Object.freeze({
    NUMBER: 2,
    TITLE: "Level 2",
    NAME: "Monsoon Ridge Observatory",
    OBJECTIVE: "Unlock all 6 acoustic gates",
    WATER_CALM_SCALE: 1.32,
    MISS_PENALTY: 14,
    BELLS: Object.freeze([
      { id: "l2-bell-1", note: "C4",  freq: 261.63, x: 138, y: 466, size: 1.26, key: "1", top: "#e9c67f", bottom: "#7d4f24", ring: "#f6df9f" },
      { id: "l2-bell-2", note: "D4",  freq: 293.66, x: 268, y: 552, size: 1.18, key: "2", top: "#dfb978", bottom: "#724b26", ring: "#f2d28b" },
      { id: "l2-bell-3", note: "E4",  freq: 329.63, x: 396, y: 438, size: 1.12, key: "3", top: "#cfd395", bottom: "#586137", ring: "#e2e6ad" },
      { id: "l2-bell-4", note: "G4",  freq: 392.00, x: 526, y: 518, size: 1.06, key: "4", top: "#f5d996", bottom: "#946b2c", ring: "#ffe6a6" },
      { id: "l2-bell-5", note: "A4",  freq: 440.00, x: 646, y: 442, size: 1.00, key: "5", top: "#d6e2c2", bottom: "#556f59", ring: "#e4f0cf" },
      { id: "l2-bell-6", note: "B4",  freq: 493.88, x: 772, y: 576, size: 0.96, key: "6", top: "#b8dcd8", bottom: "#426c6c", ring: "#d2f0ec" },
      { id: "l2-bell-7", note: "D5",  freq: 587.33, x: 896, y: 462, size: 0.90, key: "7", top: "#c2d8f0", bottom: "#486485", ring: "#d9e9fc" },
      { id: "l2-bell-8", note: "E5",  freq: 659.25, x: 1022, y: 538, size: 0.85, key: "8", top: "#dcd2f2", bottom: "#5c4d7a", ring: "#ede6fc" },
      { id: "l2-bell-9", note: "G5",  freq: 783.99, x: 1146, y: 446, size: 0.80, key: "9", top: "#f0f7f6", bottom: "#63858a", ring: "#ffffff" },
    ]),
    CHORDS: Object.freeze([
      { name: "C Major 7",   subtitle: "Dusk Basin",      notes: ["C4", "E4", "G4", "B4"] },
      { name: "A Minor 9",   subtitle: "Upper Sluice",    notes: ["A4", "E4", "G4", "B4"] },
      { name: "G6 Terrace",  subtitle: "Cascade Node",    notes: ["G4", "B4", "D5", "E5"] },
      { name: "D9 Drift",    subtitle: "Thunder Arch",    notes: ["D4", "A4", "E5", "G4"] },
      { name: "E Minor 9",   subtitle: "Night Monsoon",   notes: ["E4", "B4", "D5", "G5"] },
      { name: "Grand Carillon", subtitle: "Ridge Finale", notes: ["C4", "G4", "B4", "D5", "G5"] },
    ]),
    GATE_SEQUENCE: Object.freeze([0, 4, 2, 1, 3, 5]), // Gate 1 → 5 → 3 → 2 → 4 → 6
    GATE_RULES: Object.freeze([
      { gateIndex: 0, ringIndex: 0, mode: "free",    modeLabel: "FREE CHORD",  minSpeed: 0.46, requireRings: [0],       alignWindow: false, hint: "Charge West Ring A & spin Gate 1 gear" },
      { gateIndex: 4, ringIndex: 2, mode: "free",    modeLabel: "RING SPIN",   minSpeed: 0.54, requireRings: [2],       alignWindow: false, hint: "Energize East Ring C to unlock Gate 5" },
      { gateIndex: 2, ringIndex: 1, mode: "ordered", modeLabel: "ORDERED",     minSpeed: 0.60, requireRings: [0, 2],    alignWindow: false, hint: "Strike in order as wings drive Center" },
      { gateIndex: 1, ringIndex: 0, mode: "ordered", modeLabel: "BRIDGE SYNC", minSpeed: 0.66, requireRings: [0, 1],    alignWindow: true,  hint: "Ordered chord + align West Ring A notch" },
      { gateIndex: 3, ringIndex: 1, mode: "ordered", modeLabel: "SURGE LOCK",  minSpeed: 0.76, requireRings: [1],       alignWindow: true,  hint: "Ordered chord + sustain Flywheel & Ring B" },
      { gateIndex: 5, ringIndex: 2, mode: "finale",  modeLabel: "TRI-SYNC",    minSpeed: 0.82, requireRings: [0, 1, 2], alignWindow: true,  hint: "5-note order + align all 3 Rings" },
    ]),
    RING_ALIGN_HALF_ARC: 0.92, // radians (~53° generous half-window around top apex)
    ARM_DURATION: 8.0, // seconds latch stays armed before losing pressure
  }),
  STORAGE_KEY: "monsoon_carillon_progress_v1",
  COLORS: Object.freeze({
    // Sky & atmosphere
    SKY_TOP: "#09171e",
    SKY_MID: "#14323b",
    SKY_HORIZON: "#356367",
    SKY_GLOW: "rgba(182, 224, 222, 0.14)",
    LIGHTNING: "rgba(218, 240, 248, 1)",

    // Clouds & distant ridges
    CLOUD_DARK: "rgba(24, 52, 60, 0.62)",
    CLOUD_LIGHT: "rgba(86, 128, 128, 0.28)",
    MOUNTAIN_FAR: "#1b3b40",
    MOUNTAIN_MID: "#153233",
    MOUNTAIN_NEAR: "#112b2a",

    // Hillside paddy terraces
    TERRACE_WATER_TOP: "#4a7f7c",
    TERRACE_WATER_BOTTOM: "#295152",
    TERRACE_BUND_DARK: "#12291f",
    TERRACE_GRASS: ["#224d31", "#2b5f39", "#357141", "#3f8249", "#4b9150"],

    // Decorations & warm brass accents
    PAVILION: "#0e1d1c",
    BRASS_LIGHT: "#f6df9f",
    BRASS_MID: "#e0b868",
    BRASS_DARK: "#8f6a2e",
    LANTERN_GLOW: "rgba(255, 214, 130, 0.42)",
    LANTERN_CORE: "#ffe6a6",

    // Rain & mist
    RAIN_FAR: "rgba(196, 228, 232, 0.2)",
    RAIN_MID: "rgba(214, 238, 240, 0.34)",
    RAIN_NEAR: "rgba(232, 246, 248, 0.48)",
    MIST_BAND: "rgba(186, 222, 222, 0.08)",
  }),
});

/**
 * Game state enumeration.
 */
const GAME_STATE = Object.freeze({
  BOOT: "BOOT",
  READY: "READY",
  RUNNING: "RUNNING",
  PAUSED: "PAUSED",
});

/**
 * Deterministic-feeling helper for random range.
 */
function randRange(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Core HTML5 Canvas game engine (pure JavaScript, no external dependencies).
 */
class GameEngine {
  /**
   * @param {string} containerId
   * @param {string} canvasId
   * @param {typeof GAME_CONFIG} config
   */
  constructor(containerId, canvasId, config) {
    this.config = config;
    this.container = document.getElementById(containerId);
    this.canvas = document.getElementById(canvasId);

    if (!this.container || !this.canvas) {
      throw new Error("Game container or canvas element not found.");
    }

    this.ctx = this.canvas.getContext("2d");
    if (!this.ctx) {
      throw new Error("Could not initialize 2D canvas rendering context.");
    }

    // UI elements
    this.ui = {
      titleOverlay: document.getElementById("title-overlay"),
      hud: document.getElementById("game-hud"),
      hudFooter: document.getElementById("hud-footer"),
      pauseOverlay: document.getElementById("pause-overlay"),
      instructionsModal: document.getElementById("instructions-modal"),
      score: document.getElementById("hud-score"),
      combo: document.getElementById("hud-combo"),
      harmonyFill: document.getElementById("hud-harmony-fill"),
      tempo: document.getElementById("hud-tempo"),
      btnStart: document.getElementById("btn-start"),
      btnLevel2: document.getElementById("btn-level2"),
      btnInstructions: document.getElementById("btn-instructions"),
      btnCloseInstructions: document.getElementById("btn-close-instructions"),
      btnInstructionsOk: document.getElementById("btn-instructions-ok"),
      btnPause: document.getElementById("btn-pause"),
      btnMenu: document.getElementById("btn-menu"),
      btnSound: document.getElementById("btn-sound"),
      btnResume: document.getElementById("btn-resume"),
      btnPauseMenu: document.getElementById("btn-pause-menu"),
      hudFooterText: document.getElementById("hud-footer-text"),
      victoryOverlay: document.getElementById("victory-overlay"),
      victoryEyebrow: document.getElementById("victory-eyebrow"),
      victoryTitle: document.getElementById("victory-title"),
      victorySubtitle: document.getElementById("victory-subtitle"),
      victoryScore: document.getElementById("victory-score"),
      victoryChords: document.getElementById("victory-chords"),
      victoryGates: document.getElementById("victory-gates"),
      victoryHarmony: document.getElementById("victory-harmony"),
      victoryUnlockNote: document.getElementById("victory-unlock-note"),
      btnContinueLevel2: document.getElementById("btn-continue-level2"),
      btnReplayLevel1: document.getElementById("btn-replay-level1"),
      btnVictoryMenu: document.getElementById("btn-victory-menu"),
    };

    this.state = GAME_STATE.BOOT;
    this.dpr = 1;
    this.scaleX = 1;
    this.scaleY = 1;
    this.elapsedTime = 0;
    this.lastTimestamp = 0;
    this.rafId = null;

    // HUD state placeholders
    this.score = 0;
    this.combo = 1;
    this.harmony = 100;

    // Atmosphere & environment data
    this.raindrops = [];
    this.ripples = [];
    this.clouds = [];
    this.terraces = [];
    this.riceTufts = [];
    this.lightningAlpha = 0;
    this.nextLightningIn = randRange(5, 11);

    // Persistent progression (localStorage)
    this.progress = this.loadProgress();
    this.currentLevel = 1;
    this.runToken = 0;

    // Input & player character state
    this.keys = new Set();
    this.player = this.createPlayer();
    this.clickIndicator = null;
    this.chimePulses = [];

    // Terrace-sluice carillon bell system
    this.bells = this.createBells();
    this.hoveredBell = null;
    this.selectedBell = null;
    this.struckSequence = [];
    this.noteParticles = [];

    // Harmonic chord puzzle state
    this.sequenceStep = 0;
    this.activeChordIndex = 0;
    this.chordBuffer = [];
    this.chordsSolved = 0;
    this.chordFeedback = null;
    this.puzzleFlashAlpha = 0;

    // Acoustic sluice gates connected to each chord puzzle
    this.gates = this.createGates();

    // Mechanical interlocking gear chain & Level 2 network
    this.gearLinks = [];
    this.puzzleRings = [];
    this.ringBridges = [];
    this.gears = this.createGears();
    this.momentumPulses = [];
    this.soundArcs = [];
    this.ringRipples = [];
    this.gearSparks = [];
    this.hoveredGear = null;
    this.hoveredBridge = null;
    this.lastCrankAt = 0;
    this.networkAvgEnergy = 0;
    this.lastRippleHopCount = 0;
    this.levelCompleted = false;
    this.victoryParticles = [];
    this.victoryBannerAlpha = 0;

    // Natural guided tutorial state
    this.tutorial = this.createTutorial();

    this.audioCtx = null;
    this.soundEnabled = true;
    this.ambientGain = null;
    this.ambientSource = null;

    this.handleResize = this.handleResize.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerUp = this.handlePointerUp.bind(this);
    this.handleWindowBlur = this.handleWindowBlur.bind(this);
    this.isPointerDragging = false;
    this.loop = this.loop.bind(this);
  }

  /**
   * Returns the active level configuration object (Level 1 or Level 2).
   */
  getLevelConfig() {
    return this.currentLevel === 2 ? this.config.LEVEL_2 : this.config.LEVEL_1;
  }

  /**
   * Creates the tuned terrace-sluice carillon bell objects for the active level.
   */
  createBells() {
    const scale = this.currentLevel === 2 ? this.config.LEVEL_2.BELLS : this.config.LEVEL_1.BELLS;
    return scale.map((def, index) => ({
      index,
      id: def.id,
      note: def.note,
      freq: def.freq,
      x: def.x,
      y: def.y,
      size: def.size,
      key: def.key,
      colorTop: def.top,
      colorBottom: def.bottom,
      ringColor: def.ring,
      radius: 34 * def.size,
      swingAngle: 0,
      swingVel: 0,
      highlight: 0,
      ringTimer: 0,
      lastStruckAt: 0,
      isHovered: false,
      isNearPlayer: false,
      isSelected: false,
    }));
  }

  /**
   * Lazily creates and resumes the Web Audio context when sound is enabled.
   */
  ensureAudioContext() {
    if (!this.soundEnabled) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  /**
   * Toggles all game audio (bell chimes + ambient monsoon rain) ON or OFF.
   */
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;

    if (this.ui.btnSound) {
      this.ui.btnSound.setAttribute("aria-pressed", String(this.soundEnabled));
      this.ui.btnSound.innerHTML = this.soundEnabled ? "&#128266;" : "&#128263;";
      this.ui.btnSound.title = this.soundEnabled ? "Mute Sound (M)" : "Unmute Sound (M)";
    }

    if (this.soundEnabled) {
      if (this.state === GAME_STATE.RUNNING) {
        this.startAmbientRain();
      }
    } else {
      this.stopAmbientRain();
    }
  }

  /**
   * Starts gentle looping monsoon rain ambience using filtered noise.
   */
  startAmbientRain() {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    if (!this.ambientSource) {
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = data[i];
        data[i] *= 2.4;
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1150;
      filter.Q.value = 0.55;

      const gain = ctx.createGain();
      gain.gain.value = 0.0001;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      this.ambientSource = source;
      this.ambientGain = gain;
    }

    const now = ctx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setTargetAtTime(0.085, now, 0.25);
  }

  /**
   * Smoothly fades out ambient monsoon rain.
   */
  stopAmbientRain() {
    if (!this.audioCtx || !this.ambientGain) return;
    const now = this.audioCtx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setTargetAtTime(0.0001, now, 0.12);
  }

  /**
   * Plays a resonant bronze carillon bell tone with a soft mallet strike transient.
   */
  playBellTone(freq) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.22, now + 0.01);
    master.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);
    master.connect(ctx.destination);

    // Metallic bell partials (fundamental + minor overtone + shimmer harmonic)
    const partials = [
      { ratio: 1, gain: 0.7, decay: 2.3 },
      { ratio: 2, gain: 0.28, decay: 1.5 },
      { ratio: 2.756, gain: 0.14, decay: 0.9 },
    ];

    for (const part of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = part.ratio === 1 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq * part.ratio, now);
      g.gain.setValueAtTime(part.gain, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + part.decay);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + part.decay + 0.05);
    }

    // Subtle mallet strike transient
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = "triangle";
    clickOsc.frequency.setValueAtTime(freq * 4.2, now);
    clickOsc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + 0.035);
    clickGain.gain.setValueAtTime(0.09, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.05);
  }

  /**
   * Plays a crisp brass ratchet/crank sound when energizing a gear or puzzle ring.
   */
  playGearCrankSound(intensity = 1) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    const baseFreq = 185 + Math.min(1.5, intensity) * 75;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + 0.055);
    g.gain.setValueAtTime(0.085, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /**
   * Plays a resonant sluice unlock chime + gentle low mechanical lock slide.
   */
  playGateUnlockSound() {
    if (!this.soundEnabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Low bronze latch slide
    const bass = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(110, now);
    bass.frequency.exponentialRampToValueAtTime(196, now + 0.28);
    bassGain.gain.setValueAtTime(0.001, now);
    bassGain.gain.linearRampToValueAtTime(0.14, now + 0.04);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    bass.connect(bassGain);
    bassGain.connect(ctx.destination);
    bass.start(now);
    bass.stop(now + 0.58);
  }

  /**
   * Plays a subtle metallic brake clank when a chord sequence breaks in Level 2.
   */
  playDissonanceSound() {
    if (!this.soundEnabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [155.56, 164.81]; // tight dissonant minor-2nd thud
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 520;
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.22);
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  }

  /**
   * Plays a delicate harmonic shimmer when a neighboring puzzle ring enters alignment.
   */
  playRingAlignSound() {
    if (!this.soundEnabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(784, now);
    osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.16);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  /**
   * Creates the player character state object with position, movement, and collision bounds.
   */
  createPlayer() {
    const p = this.config.PLAYER;
    return {
      x: p.START_X,
      y: p.START_Y,
      vx: 0,
      vy: 0,
      speed: p.SPEED,
      facing: 1, // 1 = right, -1 = left
      targetX: null,
      targetY: null,
      walkCycle: 0,
      bobOffset: 0,
      tilt: 0,
      isMoving: false,
      swingTimer: 0,
      footRippleTimer: 0,
      collider: {
        halfW: p.COLLIDER_HALF_W,
        halfH: p.COLLIDER_HALF_H,
        radius: p.COLLIDER_RADIUS,
      },
    };
  }

  /**
   * Returns the player's current collision boundaries in logical canvas coordinates.
   */
  getPlayerBounds() {
    const { x, y, collider } = this.player;
    return {
      x: x - collider.halfW,
      y: y - collider.halfH * 1.4,
      width: collider.halfW * 2,
      height: collider.halfH * 1.8,
      centerX: x,
      centerY: y - collider.halfH * 0.4,
      radius: collider.radius,
    };
  }

  /**
   * Initializes scene data, canvas scaling, UI bindings, and starts the loop.
   */
  init() {
    this.buildScene();
    this.bindUI();
    this.handleResize();

    window.addEventListener("resize", this.handleResize);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    this.canvas.addEventListener("pointerdown", this.handlePointerDown);
    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pointerup", this.handlePointerUp);
    window.addEventListener("blur", this.handleWindowBlur);

    this.setState(GAME_STATE.READY);
    this.startLoop();
  }

  /**
   * Generates layered clouds, paddy terraces, rice stalks, raindrops, and water ripples.
   */
  buildScene() {
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h } = this.config;

    // Soft layered monsoon clouds
    this.clouds = Array.from({ length: this.config.CLOUD_COUNT }, (_, i) => ({
      x: (i / this.config.CLOUD_COUNT) * (w + 320) - 160,
      y: randRange(42, 195),
      width: randRange(240, 420),
      height: randRange(54, 110),
      speed: randRange(8, 22),
      alpha: randRange(0.26, 0.52),
    }));

    // Stepped hillside paddy terraces (back to front)
    this.terraces = [
      { y: 382, height: 48, curve: -26, slope: 18, grassIdx: 0, waterAlpha: 0.58 },
      { y: 426, height: 56, curve: 22, slope: -20, grassIdx: 1, waterAlpha: 0.64 },
      { y: 478, height: 64, curve: -18, slope: 24, grassIdx: 2, waterAlpha: 0.7 },
      { y: 536, height: 74, curve: 28, slope: -16, grassIdx: 3, waterAlpha: 0.76 },
      { y: 604, height: 92, curve: -22, slope: 14, grassIdx: 4, waterAlpha: 0.82 },
    ];

    // Rice tufts along terrace lips
    this.riceTufts = [];
    for (const terrace of this.terraces) {
      const count = 26 + terrace.grassIdx * 5;
      for (let i = 0; i < count; i++) {
        const t = (i + randRange(0.15, 0.85)) / count;
        const x = t * w;
        const y = this.getTerraceTopY(terrace, x);
        this.riceTufts.push({
          x,
          y,
          height: 8 + terrace.grassIdx * 2.2 + randRange(-2, 4),
          phase: randRange(0, Math.PI * 2),
          tier: terrace.grassIdx,
        });
      }
    }

    // Multi-depth raindrops
    this.raindrops = Array.from({ length: this.config.RAIN_COUNT }, () => {
      const depth = Math.random(); // 0 = far, 1 = near
      return {
        x: randRange(-120, w + 120),
        y: randRange(-h, h),
        length: 10 + depth * 22,
        speed: 360 + depth * 420,
        depth,
      };
    });

    // Expanding rain ripples across flooded paddy pools
    this.ripples = Array.from({ length: this.config.RIPPLE_COUNT }, () =>
      this.createRipple()
    );
  }

  /**
   * Computes the top curve Y coordinate of a paddy terrace at X.
   */
  getTerraceTopY(terrace, x) {
    const t = x / this.config.LOGICAL_WIDTH;
    return (
      terrace.y +
      Math.sin(t * Math.PI) * terrace.curve +
      (t - 0.5) * terrace.slope
    );
  }

  /**
   * Creates a rain ripple positioned inside one of the paddy terrace water pools.
   */
  createRipple() {
    const terrace =
      this.terraces[Math.floor(randRange(0, this.terraces.length))];
    const x = randRange(60, this.config.LOGICAL_WIDTH - 60);
    const topY = this.getTerraceTopY(terrace, x);
    return {
      x,
      y: topY + randRange(12, Math.max(20, terrace.height * 0.58)),
      radius: randRange(1, 4),
      maxRadius: 10 + terrace.grassIdx * 4.5,
      speed: randRange(14, 24),
      alpha: randRange(0.25, 0.55),
    };
  }

  /**
   * Binds DOM buttons and modal interactions.
   */
  bindUI() {
    this.ui.btnStart?.addEventListener("click", () => this.start());
    this.ui.btnLevel2?.addEventListener("click", () => this.continueToLevel2());
    this.ui.btnInstructions?.addEventListener("click", () =>
      this.toggleInstructions(true)
    );
    this.ui.btnCloseInstructions?.addEventListener("click", () =>
      this.toggleInstructions(false)
    );
    this.ui.btnInstructionsOk?.addEventListener("click", () =>
      this.toggleInstructions(false)
    );
    this.ui.instructionsModal?.addEventListener("click", (e) => {
      if (e.target === this.ui.instructionsModal) {
        this.toggleInstructions(false);
      }
    });
    this.ui.btnPause?.addEventListener("click", () => this.pause());
    this.ui.btnSound?.addEventListener("click", () => this.toggleSound());
    this.ui.btnResume?.addEventListener("click", () => this.start());
    this.ui.btnMenu?.addEventListener("click", () => this.returnToMenu());
    this.ui.btnPauseMenu?.addEventListener("click", () => this.returnToMenu());
    this.ui.btnReplayLevel1?.addEventListener("click", () => this.replayLevel1());
    this.ui.btnVictoryMenu?.addEventListener("click", () => this.returnToMenu());
    this.ui.btnContinueLevel2?.addEventListener("click", () => this.continueToLevel2());
  }

  /**
   * Loads saved game progress from localStorage.
   */
  loadProgress() {
    const fallback = {
      unlockedLevel: 1,
      level1Completed: false,
      level1BestScore: 0,
      level2Completed: false,
      level2BestScore: 0,
    };
    try {
      const raw = window.localStorage.getItem(this.config.STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        unlockedLevel: Number(parsed.unlockedLevel) || 1,
        level1Completed: Boolean(parsed.level1Completed),
        level1BestScore: Number(parsed.level1BestScore) || 0,
        level2Completed: Boolean(parsed.level2Completed),
        level2BestScore: Number(parsed.level2BestScore) || 0,
      };
    } catch {
      return fallback;
    }
  }

  /**
   * Saves game progress to localStorage.
   */
  saveProgress() {
    try {
      window.localStorage.setItem(
        this.config.STORAGE_KEY,
        JSON.stringify(this.progress)
      );
    } catch {
      // Ignore storage quota/privacy errors gracefully
    }
  }

  /**
   * Populates and displays the Level 1 Victory Screen overlay.
   */
  showVictoryScreen() {
    if (!this.ui.victoryOverlay) return;
    const isL2 = this.currentLevel === 2;
    this.ui.victoryOverlay.setAttribute(
      "aria-label",
      isL2 ? "Level 2 Complete" : "Level 1 Complete"
    );
    if (this.ui.victoryEyebrow) {
      this.ui.victoryEyebrow.textContent = isL2
        ? "Observatory in Resonance"
        : "Sanctuary in Harmony";
    }
    if (this.ui.victoryTitle) {
      this.ui.victoryTitle.textContent = isL2
        ? "Level 2 Complete"
        : "Level 1 Complete";
    }
    if (this.ui.victorySubtitle) {
      this.ui.victorySubtitle.textContent = isL2
        ? "All 6 interlocking acoustic gates and puzzle rings are harmonized."
        : "All acoustic gates along the hillside paddy sluice have opened.";
    }
    if (this.ui.victoryScore) this.ui.victoryScore.textContent = String(this.score);
    if (this.ui.victoryChords) this.ui.victoryChords.textContent = String(this.chordsSolved);
    if (this.ui.victoryGates) {
      const openCount = this.gates.filter((g) => g.unlocked).length;
      this.ui.victoryGates.textContent = `${openCount} / ${this.gates.length}`;
    }
    if (this.ui.victoryHarmony) {
      this.ui.victoryHarmony.textContent = `${Math.round(this.harmony)}%`;
    }
    if (this.ui.victoryUnlockNote) {
      this.ui.victoryUnlockNote.textContent = isL2
        ? `✦ Monsoon Ridge Mastered  •  Best Score: ${this.progress.level2BestScore}`
        : `✦ Level 2 Unlocked  •  Best Score: ${this.progress.level1BestScore}`;
    }
    if (this.ui.btnContinueLevel2) {
      this.ui.btnContinueLevel2.textContent = isL2
        ? "Replay Level 2"
        : "Continue to Level 2";
    }
    if (this.ui.btnReplayLevel1) {
      this.ui.btnReplayLevel1.textContent = isL2
        ? "Play Level 1"
        : "Replay Level 1";
    }
    this.ui.victoryOverlay.hidden = false;
  }

  hideVictoryScreen() {
    if (this.ui.victoryOverlay) {
      this.ui.victoryOverlay.hidden = true;
    }
  }

  /**
   * Loads the specified level cleanly (1 or 2).
   */
  loadLevel(levelNum) {
    this.hideVictoryScreen();
    this.runToken += 1;
    this.currentLevel = levelNum === 2 ? 2 : 1;
    this.score = 0;
    this.combo = 1;
    this.harmony = 100;
    this.sequenceStep = 0;
    this.activeChordIndex =
      this.currentLevel === 2 ? this.config.LEVEL_2.GATE_SEQUENCE[0] : 0;
    this.chordBuffer = [];
    this.chordsSolved = 0;
    this.chordFeedback = null;
    this.puzzleFlashAlpha = 0;
    this.struckSequence = [];
    this.bells = this.createBells();
    this.hoveredBell = null;
    this.selectedBell = null;
    this.hoveredGear = null;
    this.hoveredBridge = null;
    this.gates = this.createGates();
    this.gears = this.createGears();
    this.momentumPulses = [];
    this.soundArcs = [];
    this.ringRipples = [];
    this.gearSparks = [];
    this.noteParticles = [];
    this.chimePulses = [];
    this.clickIndicator = null;
    this.player = this.createPlayer();
    this.levelCompleted = false;
    this.victoryParticles = [];
    this.victoryBannerAlpha = 0;
    this.networkAvgEnergy = 0;
    this.lastRippleHopCount = 0;
    this.tutorial = this.createTutorial();
    if (this.currentLevel === 2) {
      this.tutorial.active = false;
    }
    this.setState(GAME_STATE.RUNNING);
    if (this.soundEnabled) {
      this.startAmbientRain();
    }
  }

  /**
   * Resets Level 1 state and starts a fresh replay.
   */
  replayLevel1() {
    this.loadLevel(1);
  }

  /**
   * Transitions to Level 2 once unlocked.
   */
  continueToLevel2() {
    if (this.progress.unlockedLevel < 2) return;
    this.loadLevel(2);
    this.showChordFeedback("✦ Level 2: Monsoon Ridge Observatory — 9 Bells & 6 Gates!", "match");
  }

  /**
   * Keyboard shortcuts for pausing, closing dialogs, movement, and chime strike.
   */
  handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (
      ["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key) &&
      this.state === GAME_STATE.RUNNING
    ) {
      event.preventDefault();
    }

    if (event.key === "Escape") {
      if (this.ui.instructionsModal && !this.ui.instructionsModal.hidden) {
        this.toggleInstructions(false);
        return;
      }
      if (this.state === GAME_STATE.RUNNING) {
        this.pause();
      } else if (this.state === GAME_STATE.PAUSED) {
        this.start();
      }
      return;
    }

    if (key === "m" && !event.repeat) {
      this.toggleSound();
      return;
    }

    if (key === "t" && !event.repeat && this.state === GAME_STATE.RUNNING) {
      this.tutorial.dismissed = !this.tutorial.dismissed;
      return;
    }

    if (this.state === GAME_STATE.RUNNING && key === "f" && !event.repeat && this.currentLevel === 2) {
      this.crankActiveMechanism();
      return;
    }

    if (this.state === GAME_STATE.RUNNING && (key === " " || key === "e") && !event.repeat) {
      this.triggerChimeStrike();
      const nearest = this.getNearestBellToPlayer(this.config.PLAYER.INTERACT_RADIUS);
      if (nearest) {
        this.strikeBell(nearest);
      }
    }

    // Number keys 1-9 directly ring the corresponding carillon bell
    if (this.state === GAME_STATE.RUNNING && !event.repeat && key >= "1" && key <= "9") {
      const bellIndex = Number(key) - 1;
      if (this.bells[bellIndex]) {
        this.triggerChimeStrike();
        this.strikeBell(this.bells[bellIndex]);
      }
    }

    this.keys.add(key);
  }

  handleKeyUp(event) {
    this.keys.delete(event.key.toLowerCase());
  }

  /**
   * Converts a pointer event to logical 1280 × 720 canvas coordinates (unclamped).
   */
  getPointerRawLogicalPos(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / Math.max(1, rect.width)) * this.config.LOGICAL_WIDTH,
      y: ((event.clientY - rect.top) / Math.max(1, rect.height)) * this.config.LOGICAL_HEIGHT,
    };
  }

  /**
   * Converts a pointer event to logical 1280 × 720 canvas coordinates (clamped to play bounds).
   */
  getPointerLogicalPos(event) {
    const raw = this.getPointerRawLogicalPos(event);
    return this.clampToPlayBounds(raw.x, raw.y);
  }

  /**
   * Returns the bell under the given logical coordinates, or null.
   */
  getBellAtPoint(x, y) {
    let hit = null;
    let bestDist = Infinity;
    for (const bell of this.bells) {
      const dist = Math.hypot(x - bell.x, y - (bell.y - 16 * bell.size));
      if (dist <= bell.radius && dist < bestDist) {
        bestDist = dist;
        hit = bell;
      }
    }
    return hit;
  }

  /**
   * Returns the closest bell within maxDist of the player, or null.
   */
  getNearestBellToPlayer(maxDist) {
    let closest = null;
    let bestDist = maxDist;
    for (const bell of this.bells) {
      const dist = Math.hypot(this.player.x - bell.x, this.player.y - (bell.y + 8));
      if (dist <= bestDist) {
        bestDist = dist;
        closest = bell;
      }
    }
    return closest;
  }

  /**
   * Clears held input state when the window loses focus to prevent stuck keys.
   */
  handleWindowBlur() {
    this.keys.clear();
    this.isPointerDragging = false;
  }

  /**
   * Strikes and visually selects a tuned carillon bell (with cooldown guard).
   * Returns true if the bell interaction was valid and triggered.
   */
  strikeBell(bell) {
    if (!bell || this.state !== GAME_STATE.RUNNING) return false;

    const now = performance.now();
    if (now - bell.lastStruckAt < this.config.PLAYER.BELL_COOLDOWN_MS) {
      return false;
    }
    bell.lastStruckAt = now;

    for (const b of this.bells) {
      b.isSelected = b === bell;
    }
    this.selectedBell = bell;
    bell.ringTimer = 1;
    bell.swingVel += (this.player.x <= bell.x ? 1 : -1) * 6.8;

    this.playBellTone(bell.freq);

    // Expanding soundwave ring around the bell
    this.chimePulses.push({
      x: bell.x,
      y: bell.y - 14 * bell.size,
      radius: 12 * bell.size,
      maxRadius: 96 * bell.size,
      alpha: 0.9,
      color: bell.ringColor,
    });

    // Water ripple in the terrace sluice below the bell
    this.ripples.push({
      x: bell.x,
      y: bell.y + 22,
      radius: 4,
      maxRadius: 34 * bell.size,
      speed: 36,
      alpha: 0.65,
    });

    // Rising musical note feedback particle
    this.noteParticles.push({
      x: bell.x + randRange(-8, 8),
      y: bell.y - 42 * bell.size,
      vy: -38,
      text: `♪ ${bell.note}`,
      color: bell.ringColor,
      alpha: 1,
      life: 1.25,
      maxLife: 1.25,
    });

    // Gentle score feedback
    this.score += 10 * this.combo;
    this.struckSequence.push({
      id: bell.id,
      note: bell.note,
      key: bell.key,
      color: bell.ringColor,
      time: now,
    });
    if (this.struckSequence.length > 8) {
      this.struckSequence.shift();
    }

    this.evaluateChordStrike(bell);

    // Tutorial progression for striking bells & exploring frequencies
    if (this.tutorial.step === 1) {
      this.tutorial.firstBellId = bell.id;
      this.advanceTutorial(1);
    } else if (
      this.tutorial.step === 2 &&
      this.tutorial.firstBellId &&
      bell.id !== this.tutorial.firstBellId
    ) {
      this.advanceTutorial(2);
    }

    this.updateHUD();
    return true;
  }

  /**
   * Creates multiple acoustic sluice gates linked 1-to-1 with the active level's chords.
   */
  createGates() {
    const chords = this.getLevelConfig().CHORDS;
    const count = chords.length;
    const startX = count > 5 ? 215 : 330;
    const endX = count > 5 ? 1065 : 1070;
    const spacing = count > 1 ? (endX - startX) / (count - 1) : 0;
    return chords.map((chord, index) => ({
      id: `gate-${index + 1}`,
      chordIndex: index,
      chordName: chord.name,
      label: `Gate ${index + 1}`,
      x: startX + index * spacing,
      y: 382 + Math.sin((index / Math.max(1, count - 1)) * Math.PI) * -10,
      width: 56,
      height: 52,
      unlocked: false,
      openProgress: 0, // 0 = closed, 1 = fully open
      glowPulse: 0,
    }));
  }

  /**
   * Creates the 5-step natural guided tutorial tracker.
   */
  createTutorial() {
    return {
      active: true,
      dismissed: false,
      step: 0, // 0..4, 5 = complete
      movedDist: 0,
      firstBellId: null,
      completedTimer: 0,
      steps: [
        {
          title: "Move the Bellkeeper",
          text: "Use WASD / Arrows or click anywhere on the terrace.",
        },
        {
          title: "Strike a Bell",
          text: "Click a bell, press 1–7, or press Space / E near one.",
        },
        {
          title: "Musical Frequencies",
          text: "D4 (294 Hz) is low; E5 (659 Hz) is high. Ring a second bell!",
        },
        {
          title: "Harmonic Chords",
          text: "Strike all notes in the top Chord card to harmonize them.",
        },
        {
          title: "Acoustic Gates",
          text: "Chords spin the sluice gears and unlock gates. Open all 5!",
        },
      ],
    };
  }

  /**
   * Advances the tutorial if the current step matches stepIndex.
   */
  advanceTutorial(stepIndex) {
    const tut = this.tutorial;
    if (!tut || !tut.active || tut.dismissed) return;
    if (tut.step === stepIndex) {
      tut.step += 1;
      if (tut.step >= tut.steps.length) {
        tut.completedTimer = 3.5;
      }
    }
  }

  /**
   * Creates interlocking bronze sluice gears linked to the acoustic gates.
   */
  createGears() {
    const radii = [22, 18, 22, 18, 22];
    const teeth = [10, 8, 10, 8, 10];
    return this.gates.map((gate, i) => ({
      id: `gear-${i + 1}`,
      gateIndex: i,
      x: gate.x,
      y: gate.y + 18,
      radius: radii[i],
      teeth: teeth[i],
      angle: i * 0.35,
      angularVel: 0,
      direction: i % 2 === 0 ? 1 : -1,
      isPowered: false,
      pulse: 0,
    }));
  }

  /**
   * Applies a rotational momentum impulse to a gear and ripples into neighbors.
   */
  impulseGear(index, amount) {
    const gear = this.gears[index];
    if (!gear) return;
    gear.angularVel += gear.direction * amount;
    gear.pulse = 1;
    // Slight immediate ripple to adjacent gears
    if (this.gears[index - 1]) this.gears[index - 1].angularVel += this.gears[index - 1].direction * amount * 0.55;
    if (this.gears[index + 1]) this.gears[index + 1].angularVel += this.gears[index + 1].direction * amount * 0.55;
  }

  /**
   * Triggers Level 1 completion state, victory particles, and celebratory arpeggio.
   */
  triggerVictory() {
    this.levelCompleted = true;
    this.victoryBannerAlpha = 0;
    this.showChordFeedback("✦ Level 1 Complete — Sanctuary in Harmony!", "match");

    // Persist level unlock & best score to localStorage
    this.progress.level1Completed = true;
    this.progress.unlockedLevel = Math.max(this.progress.unlockedLevel, 2);
    this.progress.level1BestScore = Math.max(this.progress.level1BestScore, this.score);
    this.saveProgress();

    // Show the dedicated Level 1 Victory Screen after a short celebratory beat
    window.setTimeout(() => {
      if (this.levelCompleted && this.state === GAME_STATE.RUNNING) {
        this.showVictoryScreen();
      }
    }, 950);

    // Spawn rising golden chime-spark particles across the terraces
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h } = this.config;
    this.victoryParticles = Array.from({ length: 42 }, () => ({
      x: randRange(120, w - 120),
      y: randRange(h * 0.48, h * 0.92),
      vx: randRange(-18, 18),
      vy: randRange(-65, -28),
      radius: randRange(2.2, 5),
      color: Math.random() > 0.45 ? "#f6df9f" : "#7ae8d6",
      alpha: randRange(0.65, 1),
      phase: randRange(0, Math.PI * 2),
    }));

    // Celebratory ascending carillon flourish
    if (this.soundEnabled) {
      this.bells.forEach((bell, i) => {
        window.setTimeout(() => {
          if (this.soundEnabled && this.state === GAME_STATE.RUNNING) {
            this.playBellTone(bell.freq);
          }
        }, 120 + i * 95);
      });
    }
  }

  /**
   * Returns the current target harmonic chord definition for the active level.
   */
  getActiveChord() {
    const chords = this.getLevelConfig().CHORDS;
    return chords[this.activeChordIndex % chords.length];
  }

  /**
   * Displays a temporary chord puzzle feedback banner.
   */
  showChordFeedback(text, type) {
    this.chordFeedback = {
      text,
      type, // "match" | "miss" | "progress"
      timer: type === "match" ? 2.1 : 1.35,
      maxTimer: type === "match" ? 2.1 : 1.35,
    };
  }

  /**
   * Evaluates a struck bell against the active harmonic chord puzzle.
   */
  evaluateChordStrike(bell) {
    const chord = this.getActiveChord();
    if (!chord) return;

    if (chord.notes.includes(bell.note)) {
      if (!this.chordBuffer.includes(bell.note)) {
        this.chordBuffer.push(bell.note);
        this.impulseGear(this.activeChordIndex, 2.2);
        this.showChordFeedback(
          `${bell.note} resonates (${this.chordBuffer.length}/${chord.notes.length})`,
          "progress"
        );
      }

      // Check if all required notes of the chord have been struck
      if (this.chordBuffer.length === chord.notes.length) {
        const solvedIndex = this.activeChordIndex;
        const gate = this.gates[solvedIndex];
        const newlyUnlocked = gate && !gate.unlocked;
        if (newlyUnlocked) {
          gate.unlocked = true;
          gate.glowPulse = 1;
          if (this.gears[solvedIndex]) {
            this.gears[solvedIndex].isPowered = true;
            this.impulseGear(solvedIndex, 4.8);
          }
        }

        // Advance tutorial steps for chord completion & gate unlocking
        if (this.tutorial.step === 3) {
          this.advanceTutorial(3);
        } else if (this.tutorial.step === 4 && newlyUnlocked) {
          this.advanceTutorial(4);
        }

        this.chordsSolved += 1;
        this.combo = Math.min(8, this.combo + 1);
        this.harmony = Math.min(100, this.harmony + 15);
        this.score += 150 * this.combo;
        this.puzzleFlashAlpha = 0.28;

        const allUnlocked = this.gates.every((g) => g.unlocked);
        if (allUnlocked && newlyUnlocked) {
          this.triggerVictory();
        } else if (newlyUnlocked) {
          this.showChordFeedback(`✦ ${chord.name} — ${gate.label} Unlocked!`, "match");
        } else {
          this.showChordFeedback(`✦ ${chord.name} — Harmony Restored!`, "match");
        }

        // Play celebratory chord arpeggio echo
        chord.notes.forEach((noteName, i) => {
          const targetBell = this.bells.find((b) => b.note === noteName);
          if (!targetBell) return;
          window.setTimeout(() => {
            if (this.soundEnabled && this.state === GAME_STATE.RUNNING) {
              this.playBellTone(targetBell.freq);
            }
          }, 90 + i * 70);
        });

        this.chordBuffer = [];
        this.activeChordIndex = (this.activeChordIndex + 1) % this.config.CHORDS.length;
      }
    } else {
      // Incorrect bell for the active chord: reset combination
      this.harmony = Math.max(0, this.harmony - 10);
      this.combo = 1;
      this.chordBuffer = [];
      this.showChordFeedback(`✕ ${bell.note} breaks ${chord.name} — Sequence Reset`, "miss");
    }
  }

  /**
   * Clamps a point strictly inside the playable terrace area accounting for player bounds.
   */
  clampToPlayBounds(x, y) {
    const b = this.config.PLAY_BOUNDS;
    const c = this.player.collider;
    return {
      x: Math.max(b.MIN_X + c.halfW, Math.min(b.MAX_X - c.halfW, x)),
      y: Math.max(b.MIN_Y, Math.min(b.MAX_Y - c.halfH * 0.2, y)),
    };
  }

  handlePointerDown(event) {
    if (this.state !== GAME_STATE.RUNNING || event.button !== 0) return;

    const raw = this.getPointerRawLogicalPos(event);
    const hitBell = this.getBellAtPoint(raw.x, raw.y);

    if (hitBell) {
      this.strikeBell(hitBell);
      this.setPlayerTarget(hitBell.x, hitBell.y + 26);
      this.triggerChimeStrike();
      return;
    }

    this.isPointerDragging = true;
    const pos = this.clampToPlayBounds(raw.x, raw.y);
    this.setPlayerTarget(pos.x, pos.y);
    this.triggerChimeStrike();
  }

  handlePointerMove(event) {
    if (this.state !== GAME_STATE.RUNNING) {
      this.canvas.style.cursor = "default";
      return;
    }

    const raw = this.getPointerRawLogicalPos(event);
    const hitBell = this.getBellAtPoint(raw.x, raw.y);
    this.hoveredBell = hitBell;
    for (const b of this.bells) {
      b.isHovered = b === hitBell;
    }
    this.canvas.style.cursor = hitBell ? "pointer" : "default";

    if (!this.isPointerDragging) return;
    const pos = this.clampToPlayBounds(raw.x, raw.y);
    this.setPlayerTarget(pos.x, pos.y);
  }

  handlePointerUp() {
    this.isPointerDragging = false;
  }

  setPlayerTarget(x, y) {
    const clamped = this.clampToPlayBounds(x, y);
    this.player.targetX = clamped.x;
    this.player.targetY = clamped.y;
    this.clickIndicator = {
      x: clamped.x,
      y: clamped.y,
      radius: 6,
      maxRadius: 28,
      alpha: 0.85,
    };
  }

  /**
   * Triggers the player's mallet swing and emits a warm golden chime pulse.
   */
  triggerChimeStrike() {
    this.player.swingTimer = this.config.PLAYER.SWING_DURATION;
    this.chimePulses.push({
      x: this.player.x + this.player.facing * 24,
      y: this.player.y - 26,
      radius: 10,
      maxRadius: 72,
      alpha: 0.78,
    });
  }

  /**
   * Opens or closes the instructions modal.
   */
  toggleInstructions(show) {
    if (!this.ui.instructionsModal) return;
    this.ui.instructionsModal.hidden = !show;
  }

  /**
   * Updates the current game state and synchronizes UI overlays.
   * @param {string} nextState
   */
  setState(nextState) {
    if (!Object.values(GAME_STATE).includes(nextState)) {
      throw new Error(`Invalid game state: ${nextState}`);
    }
    this.state = nextState;
    this.syncUI();
  }

  /**
   * Shows/hides overlays based on the active game state.
   */
  syncUI() {
    const isReady = this.state === GAME_STATE.READY;
    const isRunning = this.state === GAME_STATE.RUNNING;
    const isPaused = this.state === GAME_STATE.PAUSED;

    if (this.ui.titleOverlay) this.ui.titleOverlay.hidden = !isReady;
    if (this.ui.hud) this.ui.hud.hidden = !(isRunning || isPaused);
    if (this.ui.hudFooter) this.ui.hudFooter.hidden = !isRunning;
    if (this.ui.pauseOverlay) this.ui.pauseOverlay.hidden = !isPaused;

    this.updateHUD();
  }

  /**
   * Updates HUD text and harmony bar.
   */
  updateHUD() {
    if (this.ui.score) {
      this.ui.score.textContent = String(this.score).padStart(5, "0");
    }
    if (this.ui.combo) {
      this.ui.combo.textContent = `×${this.combo}`;
    }
    if (this.ui.harmonyFill) {
      this.ui.harmonyFill.style.width = `${Math.max(0, Math.min(100, this.harmony))}%`;
    }
    if (this.ui.tempo) {
      this.ui.tempo.textContent = this.state === GAME_STATE.PAUSED ? "Still" : "Gentle";
    }
  }

  /**
   * Starts or resumes gameplay.
   */
  start() {
    this.toggleInstructions(false);
    if (this.state === GAME_STATE.READY || this.state === GAME_STATE.PAUSED) {
      this.setState(GAME_STATE.RUNNING);
      if (this.soundEnabled) {
        this.startAmbientRain();
      }
    }
  }

  /**
   * Pauses gameplay.
   */
  pause() {
    if (this.state === GAME_STATE.RUNNING) {
      this.keys.clear();
      this.isPointerDragging = false;
      this.stopAmbientRain();
      this.setState(GAME_STATE.PAUSED);
    }
  }

  /**
   * Returns to the title screen.
   */
  returnToMenu() {
    this.hideVictoryScreen();
    this.score = 0;
    this.combo = 1;
    this.harmony = 100;
    this.keys.clear();
    this.isPointerDragging = false;
    this.stopAmbientRain();
    this.player = this.createPlayer();
    this.bells = this.createBells();
    this.hoveredBell = null;
    this.selectedBell = null;
    this.struckSequence = [];
    this.activeChordIndex = 0;
    this.chordBuffer = [];
    this.chordsSolved = 0;
    this.chordFeedback = null;
    this.puzzleFlashAlpha = 0;
    this.gates = this.createGates();
    this.gears = this.createGears();
    this.levelCompleted = false;
    this.victoryParticles = [];
    this.victoryBannerAlpha = 0;
    this.tutorial = this.createTutorial();
    this.noteParticles = [];
    this.clickIndicator = null;
    this.chimePulses = [];
    this.canvas.style.cursor = "default";
    this.setState(GAME_STATE.READY);
  }

  /**
   * Resizes the canvas backing buffer to match the container with DPR scaling
   * while maintaining a 1280 × 720 logical coordinate space.
   */
  handleResize() {
    const rect = this.container.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));

    this.dpr = Math.min(window.devicePixelRatio || 1, this.config.MAX_DPR);

    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);

    this.scaleX = this.canvas.width / this.config.LOGICAL_WIDTH;
    this.scaleY = this.canvas.height / this.config.LOGICAL_HEIGHT;

    this.ctx.setTransform(this.scaleX, 0, 0, this.scaleY, 0, 0);
  }

  /**
   * Starts the requestAnimationFrame loop.
   */
  startLoop() {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    this.rafId = window.requestAnimationFrame(this.loop);
  }

  /**
   * Stops the requestAnimationFrame loop.
   */
  stopLoop() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  /**
   * Main frame loop with clamped delta time.
   * @param {number} timestamp
   */
  loop(timestamp) {
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    const dt = Math.min(Math.max(rawDt, 0), this.config.MAX_DELTA_TIME);

    this.update(dt);
    this.render();

    this.rafId = window.requestAnimationFrame(this.loop);
  }

  /**
   * Updates animated monsoon atmosphere and terrace elements.
   * @param {number} dt Delta time in seconds.
   */
  update(dt) {
    if (this.state === GAME_STATE.PAUSED) {
      return;
    }

    this.elapsedTime += dt;
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h } = this.config;

    // Drift clouds
    for (const cloud of this.clouds) {
      cloud.x += cloud.speed * dt;
      if (cloud.x - cloud.width * 0.6 > w) {
        cloud.x = -cloud.width * 0.7;
        cloud.y = randRange(42, 195);
      }
    }

    // Update diagonal monsoon rain
    const windSlope = 0.22;
    for (const drop of this.raindrops) {
      drop.y += drop.speed * dt;
      drop.x += drop.speed * windSlope * dt;
      if (drop.y > h + 40 || drop.x > w + 160) {
        drop.y = randRange(-140, -10);
        drop.x = randRange(-180, w + 40);
      }
    }

    // Expand rain ripples in paddy pools
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      r.radius += r.speed * dt;
      if (r.radius >= r.maxRadius) {
        this.ripples[i] = this.createRipple();
      }
    }

    // Subtle periodic cloud lightning
    this.nextLightningIn -= dt;
    if (this.nextLightningIn <= 0) {
      this.lightningAlpha = randRange(0.08, 0.16);
      this.nextLightningIn = randRange(6.5, 14);
    }
    if (this.lightningAlpha > 0) {
      this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 0.45);
    }

    // Update player character when playing
    if (this.state === GAME_STATE.RUNNING) {
      this.updatePlayer(dt);
    } else {
      // Gentle idle breathing bob on title screen
      this.player.bobOffset = Math.sin(this.elapsedTime * 2.2) * 1.5;
    }

    // Update click target indicator
    if (this.clickIndicator) {
      this.clickIndicator.radius += 62 * dt;
      this.clickIndicator.alpha -= 1.65 * dt;
      if (this.clickIndicator.alpha <= 0) {
        this.clickIndicator = null;
      }
    }

    // Update golden chime pulses
    for (let i = this.chimePulses.length - 1; i >= 0; i--) {
      const pulse = this.chimePulses[i];
      pulse.radius += 170 * dt;
      pulse.alpha -= 1.9 * dt;
      if (pulse.alpha <= 0) {
        this.chimePulses.splice(i, 1);
      }
    }

    // Update carillon bells (proximity highlight, swing physics, ring glow)
    const nearestBell =
      this.state === GAME_STATE.RUNNING
        ? this.getNearestBellToPlayer(this.config.PLAYER.INTERACT_RADIUS)
        : null;

    for (const bell of this.bells) {
      bell.isNearPlayer = bell === nearestBell;
      const targetHighlight =
        bell.isHovered || bell.isNearPlayer || bell.ringTimer > 0.15 ? 1 : 0;
      bell.highlight += (targetHighlight - bell.highlight) * Math.min(1, 10 * dt);

      if (bell.ringTimer > 0) {
        bell.ringTimer = Math.max(0, bell.ringTimer - dt * 1.15);
      }

      // Damped harmonic pendulum swing
      const spring = -26 * bell.swingAngle;
      const damping = -3.4 * bell.swingVel;
      bell.swingVel += (spring + damping) * dt;
      bell.swingAngle += bell.swingVel * dt;
    }

    // Update rising musical note particles
    for (let i = this.noteParticles.length - 1; i >= 0; i--) {
      const n = this.noteParticles[i];
      n.y += n.vy * dt;
      n.life -= dt;
      n.alpha = Math.max(0, n.life / n.maxLife);
      if (n.life <= 0) {
        this.noteParticles.splice(i, 1);
      }
    }

    // Update chord feedback banner & golden completion flash
    if (this.chordFeedback) {
      this.chordFeedback.timer -= dt;
      if (this.chordFeedback.timer <= 0) {
        this.chordFeedback = null;
      }
    }
    if (this.puzzleFlashAlpha > 0) {
      this.puzzleFlashAlpha = Math.max(0, this.puzzleFlashAlpha - dt * 0.6);
    }

    // Animate acoustic sluice gates opening
    for (const gate of this.gates) {
      const targetOpen = gate.unlocked ? 1 : 0;
      gate.openProgress += (targetOpen - gate.openProgress) * Math.min(1, 3.2 * dt);
      if (gate.glowPulse > 0) {
        gate.glowPulse = Math.max(0, gate.glowPulse - dt * 0.7);
      }
    }

    // Update mechanical interlocking gear momentum transfer
    for (let i = 0; i < this.gears.length; i++) {
      const gear = this.gears[i];
      if (gear.isPowered) {
        // Flowing sluice water sustains gentle continuous rotation
        const targetVel = gear.direction * 1.15;
        gear.angularVel += (targetVel - gear.angularVel) * Math.min(1, 2.4 * dt);
      } else {
        // Natural bronze friction damping when unpowered
        gear.angularVel *= Math.pow(0.18, dt);
      }
      if (gear.pulse > 0) {
        gear.pulse = Math.max(0, gear.pulse - dt * 1.4);
      }
    }
    // Transfer rotation between neighboring gears (coupled counter-rotation)
    for (let i = 0; i < this.gears.length - 1; i++) {
      const a = this.gears[i];
      const b = this.gears[i + 1];
      const ratio = a.radius / b.radius;
      const transfer = (a.angularVel * -ratio - b.angularVel) * Math.min(1, 2.2 * dt);
      b.angularVel += transfer * 0.35;
      a.angularVel -= transfer * 0.15;
    }
    for (const gear of this.gears) {
      gear.angle += gear.angularVel * dt;
    }

    // Auto-fade tutorial completion banner
    if (this.tutorial && this.tutorial.completedTimer > 0) {
      this.tutorial.completedTimer -= dt;
      if (this.tutorial.completedTimer <= 0) {
        this.tutorial.active = false;
      }
    }

    // Update victory celebration particles & banner fade-in
    if (this.levelCompleted) {
      this.victoryBannerAlpha = Math.min(1, this.victoryBannerAlpha + dt * 1.4);
      for (const vp of this.victoryParticles) {
        vp.x += (vp.vx + Math.sin(this.elapsedTime * 2 + vp.phase) * 14) * dt;
        vp.y += vp.vy * dt;
        if (vp.y < 110) {
          vp.y = this.config.LOGICAL_HEIGHT - 40;
          vp.x = randRange(120, this.config.LOGICAL_WIDTH - 120);
        }
      }
    }
  }

  /**
   * Updates player keyboard/mouse movement, boundary clamping, and animations.
   */
  updatePlayer(dt) {
    const p = this.player;
    const cfg = this.config.PLAYER;

    // 1. Read keyboard directional input
    let ix = 0;
    let iy = 0;
    if (this.keys.has("arrowleft") || this.keys.has("a")) ix -= 1;
    if (this.keys.has("arrowright") || this.keys.has("d")) ix += 1;
    if (this.keys.has("arrowup") || this.keys.has("w")) iy -= 1;
    if (this.keys.has("arrowdown") || this.keys.has("s")) iy += 1;

    let desiredVx = 0;
    let desiredVy = 0;

    if (ix !== 0 || iy !== 0) {
      // Keyboard input takes priority and cancels mouse destination
      p.targetX = null;
      p.targetY = null;
      const len = Math.hypot(ix, iy);
      desiredVx = (ix / len) * p.speed;
      desiredVy = (iy / len) * p.speed * 0.85;
    } else if (p.targetX !== null && p.targetY !== null) {
      // 2. Mouse click/drag target movement
      const dx = p.targetX - p.x;
      const dy = p.targetY - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > cfg.ARRIVE_THRESHOLD) {
        desiredVx = (dx / dist) * p.speed;
        desiredVy = (dy / dist) * p.speed * 0.85;
      } else {
        p.targetX = null;
        p.targetY = null;
      }
    }

    // Smooth acceleration/deceleration
    const blend = Math.min(1, cfg.ACCEL * dt);
    p.vx += (desiredVx - p.vx) * blend;
    p.vy += (desiredVy - p.vy) * blend;

    // Apply position update
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // 3. Restrict strictly inside playable area collision boundaries
    const clamped = this.clampToPlayBounds(p.x, p.y);
    if (clamped.x !== p.x) p.vx = 0;
    if (clamped.y !== p.y) p.vy = 0;
    p.x = clamped.x;
    p.y = clamped.y;

    // 4. Update facing, walking cycle, tilt, and footstep ripples
    const speedMag = Math.hypot(p.vx, p.vy);
    p.isMoving = speedMag > 16;

    if (Math.abs(p.vx) > 10) {
      p.facing = p.vx >= 0 ? 1 : -1;
    }

    if (p.isMoving) {
      if (this.tutorial.step === 0) {
        this.tutorial.movedDist += speedMag * dt;
        if (this.tutorial.movedDist >= 38) {
          this.advanceTutorial(0);
        }
      }
      p.walkCycle += (speedMag / p.speed) * 11 * dt;
      p.bobOffset = Math.abs(Math.sin(p.walkCycle)) * -5.5;
      p.tilt = (p.vx / p.speed) * 0.14;

      p.footRippleTimer -= dt;
      if (p.footRippleTimer <= 0) {
        this.ripples.push({
          x: p.x,
          y: p.y + 4,
          radius: 2,
          maxRadius: 18,
          speed: 28,
          alpha: 0.42,
        });
        if (this.ripples.length > this.config.RIPPLE_COUNT + 10) {
          this.ripples.shift();
        }
        p.footRippleTimer = 0.24;
      }
    } else {
      p.walkCycle = 0;
      p.bobOffset = Math.sin(this.elapsedTime * 2.2) * 1.5;
      p.tilt += (0 - p.tilt) * Math.min(1, 10 * dt);
    }

    if (p.swingTimer > 0) {
      p.swingTimer = Math.max(0, p.swingTimer - dt);
    }
  }

  /**
   * Renders all background layers, paddy terraces, player, decorations, and atmosphere.
   */
  render() {
    const ctx = this.ctx;
    ctx.setTransform(this.scaleX, 0, 0, this.scaleY, 0, 0);

    this.drawSky(ctx);
    this.drawClouds(ctx);
    this.drawMountains(ctx);
    this.drawMistBand(ctx, 290, 95, 0.09);
    this.drawCarillonPavilion(ctx);
    this.drawAcousticGates(ctx);
    this.drawGears(ctx);
    this.drawPaddyTerraces(ctx);
    this.drawRipples(ctx);
    this.drawBells(ctx);
    this.drawClickIndicator(ctx);
    this.drawPlayer(ctx);
    this.drawChimePulses(ctx);
    this.drawNoteParticles(ctx);
    this.drawMistBand(ctx, 455, 85, 0.06);
    this.drawLanterns(ctx);
    this.drawForegroundFoliage(ctx);
    this.drawRain(ctx);
    if (this.puzzleFlashAlpha > 0.002) {
      ctx.fillStyle = `rgba(246, 223, 159, ${this.puzzleFlashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, this.config.LOGICAL_WIDTH, this.config.LOGICAL_HEIGHT);
    }
    this.drawChordPuzzle(ctx);
    this.drawLevelObjective(ctx);
    this.drawTutorialCard(ctx);
    this.drawStruckSequence(ctx);
    this.drawVictoryCelebration(ctx);
  }

  /**
   * Renders rising victory chime-sparks and the Level 1 Complete celebration card.
   */
  drawVictoryCelebration(ctx) {
    if (!this.levelCompleted || this.state !== GAME_STATE.RUNNING) return;

    // Rising golden & teal firefly sparks
    ctx.save();
    for (const vp of this.victoryParticles) {
      const shimmer = 0.65 + 0.35 * Math.sin(this.elapsedTime * 4 + vp.phase);
      ctx.globalAlpha = vp.alpha * shimmer;
      ctx.fillStyle = vp.color;
      ctx.shadowColor = vp.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(vp.x, vp.y, vp.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Subtle victory banner
    const { LOGICAL_WIDTH: w } = this.config;
    const cardW = 340;
    const cardH = 88;
    const x = (w - cardW) / 2;
    const y = 178;

    ctx.save();
    ctx.globalAlpha = this.victoryBannerAlpha;
    ctx.fillStyle = "rgba(9, 24, 30, 0.78)";
    ctx.strokeStyle = "#f0cf84";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#f6df9f";
    ctx.font = '700 20px Georgia, "Palatino Linotype", serif';
    ctx.fillText("✦ Level 1 Complete ✦", w / 2, y + 28);

    ctx.fillStyle = "#e8f4f6";
    ctx.font = '600 12.5px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(
      `Score: ${this.score}   •   Chords: ${this.chordsSolved}   •   Harmony: ${Math.round(this.harmony)}%`,
      w / 2,
      y + 53
    );

    ctx.fillStyle = "rgba(122, 232, 214, 0.85)";
    ctx.font = '500 10.5px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText("Continue ringing freely or return to Menu to replay.", w / 2, y + 73);
    ctx.restore();
  }

  /**
   * Renders the non-blocking guided tutorial card in the top-right corner.
   */
  drawTutorialCard(ctx) {
    if (this.state !== GAME_STATE.RUNNING) return;
    const tut = this.tutorial;
    if (!tut || !tut.active || tut.dismissed) return;

    const { LOGICAL_WIDTH: w } = this.config;
    const cardW = 248;
    const cardH = 68;
    const x = w - cardW - 22;
    const y = 78;

    const isDone = tut.step >= tut.steps.length;
    const alpha = isDone ? Math.min(1, tut.completedTimer / 0.8) : 1;
    const current = isDone
      ? { title: "Tutorial Complete", text: "Enjoy restoring the Monsoon Carillon!" }
      : tut.steps[tut.step];

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(9, 24, 30, 0.68)";
    ctx.strokeStyle = isDone
      ? "rgba(122, 232, 214, 0.55)"
      : "rgba(224, 184, 104, 0.34)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    // Header + step badge
    ctx.fillStyle = isDone ? "#7ae8d6" : "#f6df9f";
    ctx.font = '700 11.5px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(
      isDone ? "✦ " + current.title : `Guide ${tut.step + 1}/${tut.steps.length}  •  ${current.title}`,
      x + 12,
      y + 18
    );

    // Subtle tip text
    ctx.fillStyle = "rgba(218, 236, 240, 0.86)";
    ctx.font = '500 10.5px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(current.text, x + 12, y + 39, cardW - 24);

    // Tiny toggle hint
    if (!isDone) {
      ctx.fillStyle = "rgba(218, 236, 240, 0.48)";
      ctx.font = '500 9.5px system-ui, -apple-system, "Segoe UI", sans-serif';
      ctx.fillText("Press T to hide/show guide", x + 12, y + 56);
    }

    ctx.restore();
  }

  /**
   * Renders the compact Level 1 objective tracker in the top-left corner.
   */
  drawLevelObjective(ctx) {
    if (this.state !== GAME_STATE.RUNNING) return;

    const lvl = this.config.LEVEL_1;
    const unlockedCount = this.gates.filter((g) => g.unlocked).length;
    const total = this.gates.length;
    const ratio = total > 0 ? unlockedCount / total : 0;

    const x = 22;
    const y = 78;
    const w = 212;
    const h = 62;

    ctx.save();
    ctx.fillStyle = "rgba(9, 24, 30, 0.64)";
    ctx.strokeStyle = this.levelCompleted
      ? "rgba(122, 232, 214, 0.55)"
      : "rgba(224, 184, 104, 0.28)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = this.levelCompleted ? "#7ae8d6" : "#f6df9f";
    ctx.font = '700 11.5px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(`${lvl.TITLE}  •  ${lvl.NAME}`, x + 12, y + 17);

    ctx.fillStyle = "rgba(218, 236, 240, 0.85)";
    ctx.font = '500 11px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(
      this.levelCompleted
        ? "✦ All Gates Unlocked!"
        : `Gates: ${unlockedCount} / ${total}`,
      x + 12,
      y + 34
    );

    // Objective progress bar
    const barX = x + 12;
    const barY = y + 46;
    const barW = w - 24;
    const barH = 6;
    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 3);
    ctx.fill();

    if (ratio > 0) {
      const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      grad.addColorStop(0, "#5ca37a");
      grad.addColorStop(1, this.levelCompleted ? "#7ae8d6" : "#f2cf80");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW * ratio, barH, 3);
      ctx.fill();
    }

    ctx.restore();
  }

  /**
   * Renders the acoustic sluice gates along the upper paddy ridge with opening animations.
   */
  drawAcousticGates(ctx) {
    for (const gate of this.gates) {
      const halfW = gate.width / 2;
      const h = gate.height;
      const slide = gate.openProgress * (halfW - 6);
      const isCurrent = gate.chordIndex === this.activeChordIndex % this.config.CHORDS.length;

      ctx.save();
      ctx.translate(gate.x, gate.y);

      // Soft warm glow when unlocked or actively targeted
      if (gate.unlocked || isCurrent) {
        const glowAlpha = gate.unlocked ? 0.34 + gate.glowPulse * 0.4 : 0.16 + 0.08 * Math.sin(this.elapsedTime * 3);
        const halo = ctx.createRadialGradient(0, -h * 0.45, 4, 0, -h * 0.45, 46);
        halo.addColorStop(0, gate.unlocked ? "rgba(122, 232, 214, 0.9)" : "rgba(246, 223, 159, 0.85)");
        halo.addColorStop(1, "rgba(122, 232, 214, 0)");
        ctx.save();
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, -h * 0.45, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Open turquoise sluice water stream behind doors
      if (gate.openProgress > 0.05) {
        const waterGrad = ctx.createLinearGradient(0, -h + 10, 0, 12);
        waterGrad.addColorStop(0, `rgba(118, 224, 212, ${(0.55 * gate.openProgress).toFixed(2)})`);
        waterGrad.addColorStop(1, `rgba(74, 158, 156, ${(0.85 * gate.openProgress).toFixed(2)})`);
        ctx.fillStyle = waterGrad;
        ctx.fillRect(-halfW + 6, -h + 12, gate.width - 12, h - 2);
      }

      // Stone/timber arch pillars
      ctx.fillStyle = gate.unlocked ? "#2b4d49" : "#182825";
      ctx.fillRect(-halfW - 4, -h, 9, h + 10);
      ctx.fillRect(halfW - 5, -h, 9, h + 10);

      // Curved lintel roof
      ctx.strokeStyle = gate.unlocked ? "#f0cf84" : isCurrent ? "#b89652" : "#3b4744";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-halfW - 10, -h + 2);
      ctx.quadraticCurveTo(0, -h - 14, halfW + 10, -h + 2);
      ctx.stroke();

      // Sliding twin acoustic doors
      const doorW = Math.max(4, halfW - 4 - slide);
      ctx.fillStyle = gate.unlocked ? "#5c4a2e" : "#241d15";
      ctx.fillRect(-halfW + 4, -h + 10, doorW, h - 6);
      ctx.fillRect(halfW - 4 - doorW, -h + 10, doorW, h - 6);

      // Bronze lock seal (disappears smoothly as gate opens)
      if (gate.openProgress < 0.7) {
        ctx.globalAlpha = 1 - gate.openProgress / 0.7;
        ctx.fillStyle = isCurrent ? "#f6df9f" : "#9c7433";
        ctx.beginPath();
        ctx.arc(0, -h * 0.45, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Small status dot at lintel apex
      ctx.fillStyle = gate.unlocked ? "#7ae8d6" : isCurrent ? "#f6df9f" : "#4b6160";
      ctx.beginPath();
      ctx.arc(0, -h - 6, 3.8, 0, Math.PI * 2);
      ctx.fill();

      // Compact gate label during gameplay
      if (this.state === GAME_STATE.RUNNING) {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = '700 9.5px system-ui, -apple-system, "Segoe UI", sans-serif';
        ctx.fillStyle = gate.unlocked ? "#7ae8d6" : isCurrent ? "#f6df9f" : "rgba(214,234,236,0.55)";
        ctx.fillText(gate.unlocked ? "OPEN" : gate.label.toUpperCase(), 0, -h - 18);
      }

      ctx.restore();
    }
  }

  /**
   * Renders the interlocking bronze sluice gears and connecting drive chains.
   */
  drawGears(ctx) {
    // Connecting brass drive lines between neighboring gears
    ctx.save();
    for (let i = 0; i < this.gears.length - 1; i++) {
      const a = this.gears[i];
      const b = this.gears[i + 1];
      const active = a.isPowered || b.isPowered || Math.abs(a.angularVel) > 0.25 || Math.abs(b.angularVel) > 0.25;
      ctx.strokeStyle = active ? "rgba(240, 207, 132, 0.52)" : "rgba(120, 108, 84, 0.35)";
      ctx.lineWidth = active ? 2 : 1.4;
      ctx.setLineDash(active ? [] : [4, 4]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // Draw each rotating toothed gear
    for (const gear of this.gears) {
      const r = gear.radius;
      const teeth = gear.teeth;
      const toothDepth = 5;
      const lit = gear.isPowered || gear.pulse > 0.08;

      ctx.save();
      ctx.translate(gear.x, gear.y);

      // Subtle glow when energized
      if (lit) {
        const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, r + 14);
        glow.addColorStop(0, gear.isPowered ? "rgba(122, 232, 214, 0.38)" : "rgba(246, 223, 159, 0.45)");
        glow.addColorStop(1, "rgba(122, 232, 214, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, r + 14, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.rotate(gear.angle);

      // Outer toothed wheel
      ctx.fillStyle = gear.isPowered ? "#c9a45c" : "#5e4d32";
      ctx.strokeStyle = gear.isPowered ? "#f6df9f" : "#2f2618";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < teeth; i++) {
        const step = (Math.PI * 2) / teeth;
        const a0 = i * step;
        const a1 = a0 + step * 0.25;
        const a2 = a0 + step * 0.5;
        const a3 = a0 + step * 0.75;
        if (i === 0) ctx.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
        else ctx.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
        ctx.lineTo(Math.cos(a1) * (r + toothDepth), Math.sin(a1) * (r + toothDepth));
        ctx.lineTo(Math.cos(a2) * (r + toothDepth), Math.sin(a2) * (r + toothDepth));
        ctx.lineTo(Math.cos(a3) * r, Math.sin(a3) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner cutout spokes
      ctx.fillStyle = "#162d2a";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = gear.isPowered ? "#f0cf84" : "#786240";
      ctx.lineWidth = 2.6;
      for (let s = 0; s < 4; s++) {
        const sa = (s * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(sa) * r * 0.62, Math.sin(sa) * r * 0.62);
        ctx.stroke();
      }

      // Center axle rivet
      ctx.fillStyle = gear.isPowered ? "#7ae8d6" : "#b89652";
      ctx.beginPath();
      ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  /**
   * Renders the active harmonic chord target card and feedback banner.
   */
  drawChordPuzzle(ctx) {
    if (this.state !== GAME_STATE.RUNNING) return;
    const chord = this.getActiveChord();
    if (!chord) return;

    const { LOGICAL_WIDTH: w } = this.config;
    const centerX = w / 2;
    const y = 78;
    const slotW = 54;
    const slotH = 28;
    const gap = 8;
    const notesTotalW = chord.notes.length * slotW + (chord.notes.length - 1) * gap;
    const cardW = Math.max(250, notesTotalW + 44);
    const cardH = 66;

    ctx.save();
    // Frosted card background
    ctx.fillStyle = "rgba(9, 24, 30, 0.68)";
    ctx.strokeStyle = "rgba(224, 184, 104, 0.34)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(centerX - cardW / 2, y, cardW, cardH, 14);
    ctx.fill();
    ctx.stroke();

    // Chord name header
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#f6df9f";
    ctx.font = '700 13px Georgia, "Palatino Linotype", serif';
    ctx.fillText(`Chord: ${chord.name}  •  ${chord.subtitle}`, centerX, y + 17);

    // Note slots
    const startX = centerX - notesTotalW / 2;
    const slotY = y + 30;
    ctx.font = '700 12px system-ui, -apple-system, "Segoe UI", sans-serif';

    chord.notes.forEach((noteName, i) => {
      const matched = this.chordBuffer.includes(noteName);
      const sx = startX + i * (slotW + gap);

      ctx.fillStyle = matched ? "#f0cf84" : "rgba(20, 48, 56, 0.85)";
      ctx.beginPath();
      ctx.roundRect(sx, slotY, slotW, slotH, 9);
      ctx.fill();

      ctx.strokeStyle = matched ? "#fff1c7" : "rgba(224, 184, 104, 0.45)";
      ctx.lineWidth = matched ? 1.8 : 1;
      ctx.stroke();

      ctx.fillStyle = matched ? "#132220" : "#e8f4f6";
      ctx.fillText(noteName, sx + slotW / 2, slotY + slotH / 2 + 0.5);
    });

    // Temporary feedback toast below the chord card
    if (this.chordFeedback) {
      const fb = this.chordFeedback;
      const alpha = Math.min(1, fb.timer / Math.min(0.45, fb.maxTimer));
      const color =
        fb.type === "match"
          ? "#ffe6a6"
          : fb.type === "miss"
            ? "#ff9b8f"
            : "#b8ebe4";

      ctx.globalAlpha = alpha;
      ctx.font = '600 13px system-ui, -apple-system, "Segoe UI", sans-serif';
      ctx.fillStyle = color;
      ctx.fillText(fb.text, centerX, y + cardH + 18);
    }

    ctx.restore();
  }

  /**
   * Renders the rolling sequence of recently struck carillon bells.
   */
  drawStruckSequence(ctx) {
    if (this.state !== GAME_STATE.RUNNING || this.struckSequence.length === 0) {
      return;
    }

    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h } = this.config;
    const pillW = 44;
    const pillH = 22;
    const gap = 6;
    const totalW = this.struckSequence.length * pillW + (this.struckSequence.length - 1) * gap;
    const startX = (w - totalW) / 2;
    const y = h - 72;

    ctx.save();
    // Subtle backdrop tray
    ctx.fillStyle = "rgba(9, 24, 30, 0.56)";
    ctx.strokeStyle = "rgba(224, 184, 104, 0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(startX - 12, y - 6, totalW + 24, pillH + 12, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 12px system-ui, -apple-system, "Segoe UI", sans-serif';

    this.struckSequence.forEach((entry, i) => {
      const px = startX + i * (pillW + gap);
      const isLatest = i === this.struckSequence.length - 1;

      ctx.fillStyle = isLatest ? entry.color : "rgba(20, 48, 56, 0.78)";
      ctx.beginPath();
      ctx.roundRect(px, y, pillW, pillH, 10);
      ctx.fill();

      ctx.strokeStyle = entry.color;
      ctx.globalAlpha = isLatest ? 1 : 0.6;
      ctx.lineWidth = isLatest ? 1.8 : 1;
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = isLatest ? "#132220" : entry.color;
      ctx.fillText(entry.note, px + pillW / 2, y + pillH / 2 + 0.5);
    });

    ctx.restore();
  }

  /**
   * Draws all tuned terrace-sluice carillon bells, arches, highlights, and labels.
   */
  drawBells(ctx) {
    for (const bell of this.bells) {
      const s = bell.size;
      const archW = 28 * s;
      const archH = 44 * s;
      const glowStrength = Math.max(bell.highlight * 0.55, bell.ringTimer);

      ctx.save();
      ctx.translate(bell.x, bell.y);

      // Flooded sluice stone base beneath the frame
      ctx.fillStyle = "rgba(18, 38, 36, 0.72)";
      ctx.beginPath();
      ctx.ellipse(0, 12, archW * 0.9, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Highlight halo when hovered, near player, or struck
      if (glowStrength > 0.02) {
        const halo = ctx.createRadialGradient(0, -18 * s, 4, 0, -18 * s, 44 * s);
        halo.addColorStop(0, bell.ringColor);
        halo.addColorStop(1, "rgba(246, 223, 159, 0)");
        ctx.save();
        ctx.globalAlpha = glowStrength * 0.52;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, -18 * s, 44 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Timber/bamboo sluice arch frame
      ctx.strokeStyle = glowStrength > 0.2 ? "#6e522d" : "#2d251b";
      ctx.lineWidth = 4.5 * s;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-archW, 10);
      ctx.lineTo(-archW, -archH + 10);
      ctx.moveTo(archW, 10);
      ctx.lineTo(archW, -archH + 10);
      ctx.stroke();

      // Crossbeam with subtle curved ends
      ctx.strokeStyle = glowStrength > 0.2 ? "#9c7433" : "#3a2e1e";
      ctx.lineWidth = 5 * s;
      ctx.beginPath();
      ctx.moveTo(-archW - 8 * s, -archH + 10);
      ctx.quadraticCurveTo(0, -archH + 2, archW + 8 * s, -archH + 10);
      ctx.stroke();

      // Swinging tuned bronze bell
      ctx.save();
      ctx.translate(0, -archH + 10);
      ctx.rotate(bell.swingAngle);

      // Suspension cord
      ctx.strokeStyle = "#d9be82";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 10 * s);
      ctx.stroke();

      // Bell body
      const topY = 9 * s;
      const bellH = 26 * s;
      const halfTop = 8 * s;
      const halfBot = 17 * s;

      const bodyGrad = ctx.createLinearGradient(-halfBot, topY, halfBot, topY);
      bodyGrad.addColorStop(0, bell.colorBottom);
      bodyGrad.addColorStop(0.38, bell.colorTop);
      bodyGrad.addColorStop(0.75, bell.colorBottom);
      bodyGrad.addColorStop(1, "#3d2a14");

      ctx.fillStyle = bodyGrad;
      if (bell.ringTimer > 0.05) {
        ctx.shadowColor = bell.ringColor;
        ctx.shadowBlur = 18 * bell.ringTimer;
      }

      ctx.beginPath();
      ctx.moveTo(-halfTop, topY);
      ctx.quadraticCurveTo(-halfTop * 1.15, topY + bellH * 0.55, -halfBot, topY + bellH);
      ctx.lineTo(halfBot, topY + bellH);
      ctx.quadraticCurveTo(halfTop * 1.15, topY + bellH * 0.55, halfTop, topY);
      ctx.closePath();
      ctx.fill();

      // Rim highlight band
      ctx.strokeStyle = bell.isSelected || bell.ringTimer > 0.1 ? "#ffffff" : bell.ringColor;
      ctx.lineWidth = (bell.isSelected ? 2.4 : 1.5) * s;
      ctx.beginPath();
      ctx.moveTo(-halfBot + 1, topY + bellH - 1);
      ctx.lineTo(halfBot - 1, topY + bellH - 1);
      ctx.stroke();

      // Clapper sphere peeking below the rim
      ctx.fillStyle = bell.ringColor;
      ctx.beginPath();
      ctx.arc(0, topY + bellH + 2.5 * s, 3.2 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Key & note badge when running
      if (this.state === GAME_STATE.RUNNING) {
        const badgeAlpha = 0.42 + bell.highlight * 0.58;
        ctx.globalAlpha = badgeAlpha;
        ctx.fillStyle = bell.isSelected ? bell.ringColor : "rgba(9, 24, 30, 0.78)";
        ctx.beginPath();
        ctx.roundRect(-22, 16, 44, 18, 9);
        ctx.fill();
        ctx.strokeStyle = bell.ringColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = bell.isSelected ? "#132220" : bell.ringColor;
        ctx.font = '700 10.5px system-ui, -apple-system, "Segoe UI", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${bell.key} · ${bell.note}`, 0, 25);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
    }
  }

  drawNoteParticles(ctx) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const n of this.noteParticles) {
      ctx.globalAlpha = n.alpha;
      ctx.fillStyle = n.color;
      ctx.font = '700 15px Georgia, "Palatino Linotype", serif';
      ctx.fillText(n.text, n.x, n.y);
    }
    ctx.restore();
  }

  drawClickIndicator(ctx) {
    if (!this.clickIndicator) return;
    const c = this.clickIndicator;
    ctx.save();
    ctx.strokeStyle = `rgba(246, 223, 159, ${c.alpha.toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, c.radius * 1.6, c.radius * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  drawChimePulses(ctx) {
    for (const pulse of this.chimePulses) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pulse.alpha);
      ctx.strokeStyle = pulse.color || "#ffe498";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  /**
   * Renders the Monsoon Carillon Bellkeeper sprite using Canvas 2D primitives.
   */
  drawPlayer(ctx) {
    const p = this.player;
    const { COLORS } = this.config;
    const stride = p.isMoving ? Math.sin(p.walkCycle) : 0;
    const cloakWave = Math.sin(this.elapsedTime * 5.2) * (p.isMoving ? 6 : 2.5);
    const swingProgress =
      p.swingTimer > 0 ? 1 - p.swingTimer / this.config.PLAYER.SWING_DURATION : 0;
    const malletAngle =
      p.swingTimer > 0 ? -0.9 + Math.sin(swingProgress * Math.PI) * 1.45 : -0.25;

    ctx.save();
    ctx.translate(p.x, p.y);

    // Subtle warm lantern aura on the wet terrace
    const aura = ctx.createRadialGradient(0, -18, 4, 0, -18, 62);
    aura.addColorStop(0, "rgba(255, 224, 148, 0.28)");
    aura.addColorStop(1, "rgba(255, 224, 148, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -18, 62, 0, Math.PI * 2);
    ctx.fill();

    // Ground contact shadow
    ctx.fillStyle = "rgba(6, 18, 18, 0.45)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Flip horizontally based on facing direction + lean slightly into movement
    ctx.scale(p.facing, 1);
    ctx.rotate(p.tilt * p.facing);
    ctx.translate(0, p.bobOffset);

    // Walking legs
    ctx.strokeStyle = "#162626";
    ctx.lineWidth = 4.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4, -12);
    ctx.lineTo(-4 - stride * 8, 2);
    ctx.moveTo(4, -12);
    ctx.lineTo(4 + stride * 8, 2);
    ctx.stroke();

    // Billowing rain cloak
    const cloakGrad = ctx.createLinearGradient(-16, -42, 16, -8);
    cloakGrad.addColorStop(0, "#1d4e4f");
    cloakGrad.addColorStop(1, "#0f2d2f");
    ctx.fillStyle = cloakGrad;
    ctx.beginPath();
    ctx.moveTo(-8, -40);
    ctx.lineTo(9, -40);
    ctx.quadraticCurveTo(18, -22, 15, -8);
    ctx.quadraticCurveTo(0, -4, -18 - cloakWave * 0.6, -7);
    ctx.quadraticCurveTo(-16, -24, -8, -40);
    ctx.closePath();
    ctx.fill();

    // Brass cloak trim
    ctx.strokeStyle = COLORS.BRASS_MID;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-17 - cloakWave * 0.6, -8);
    ctx.quadraticCurveTo(0, -5, 14, -9);
    ctx.stroke();

    // Head silhouette
    ctx.fillStyle = "#1a2826";
    ctx.beginPath();
    ctx.arc(0, -46, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Woven conical bamboo hat
    const hatGrad = ctx.createLinearGradient(0, -64, 0, -46);
    hatGrad.addColorStop(0, "#e6c37a");
    hatGrad.addColorStop(1, "#8d6832");
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.moveTo(0, -63);
    ctx.lineTo(24, -46);
    ctx.quadraticCurveTo(0, -41, -24, -46);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(42, 28, 12, 0.55)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Bronze chime mallet / lantern arm
    ctx.save();
    ctx.translate(9, -30);
    ctx.rotate(malletAngle);
    ctx.strokeStyle = "#8d6832";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, -6);
    ctx.stroke();

    // Glowing brass mallet head
    ctx.fillStyle = COLORS.LANTERN_CORE;
    ctx.shadowColor = COLORS.BRASS_LIGHT;
    ctx.shadowBlur = p.swingTimer > 0 ? 16 : 8;
    ctx.beginPath();
    ctx.arc(19, -6.5, p.swingTimer > 0 ? 5.2 : 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  drawSky(ctx) {
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h, COLORS } = this.config;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    skyGrad.addColorStop(0, COLORS.SKY_TOP);
    skyGrad.addColorStop(0.52, COLORS.SKY_MID);
    skyGrad.addColorStop(1, COLORS.SKY_HORIZON);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Soft overcast glow behind clouds
    const glow = ctx.createRadialGradient(w * 0.68, h * 0.22, 18, w * 0.68, h * 0.22, 420);
    glow.addColorStop(0, COLORS.SKY_GLOW);
    glow.addColorStop(1, "rgba(182, 224, 222, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Gentle sheet lightning illumination
    if (this.lightningAlpha > 0.002) {
      ctx.fillStyle = `rgba(218, 240, 248, ${this.lightningAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h * 0.75);
    }
  }

  drawClouds(ctx) {
    const { COLORS } = this.config;
    for (const c of this.clouds) {
      ctx.save();
      ctx.translate(c.x, c.y);

      ctx.fillStyle = COLORS.CLOUD_DARK;
      ctx.globalAlpha = c.alpha;
      ctx.beginPath();
      ctx.ellipse(0, 0, c.width * 0.5, c.height * 0.45, 0, 0, Math.PI * 2);
      ctx.ellipse(-c.width * 0.26, c.height * 0.12, c.width * 0.3, c.height * 0.34, 0, 0, Math.PI * 2);
      ctx.ellipse(c.width * 0.28, c.height * 0.1, c.width * 0.32, c.height * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = COLORS.CLOUD_LIGHT;
      ctx.globalAlpha = c.alpha * 0.6;
      ctx.beginPath();
      ctx.ellipse(0, -c.height * 0.12, c.width * 0.36, c.height * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  drawMountains(ctx) {
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h, COLORS } = this.config;

    const layers = [
      {
        color: COLORS.MOUNTAIN_FAR,
        points: [
          [0, 310], [160, 238], [340, 272], [520, 210],
          [720, 255], [910, 198], [1110, 248], [w, 222],
        ],
      },
      {
        color: COLORS.MOUNTAIN_MID,
        points: [
          [0, 340], [190, 286], [390, 318], [600, 268],
          [820, 304], [1040, 258], [w, 290],
        ],
      },
      {
        color: COLORS.MOUNTAIN_NEAR,
        points: [
          [0, 376], [240, 336], [480, 360], [740, 326],
          [980, 356], [w, 332],
        ],
      },
    ];

    for (const layer of layers) {
      ctx.fillStyle = layer.color;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (const [px, py] of layer.points) {
        ctx.lineTo(px, py);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
  }

  drawCarillonPavilion(ctx) {
    const { COLORS } = this.config;
    const baseX = 215;
    const baseY = 362;
    const sway = Math.sin(this.elapsedTime * 1.4) * 0.06;

    ctx.save();
    ctx.translate(baseX, baseY);

    // Pillars
    ctx.fillStyle = COLORS.PAVILION;
    ctx.fillRect(-52, -74, 8, 76);
    ctx.fillRect(44, -74, 8, 76);
    // Crossbeam
    ctx.fillRect(-58, -74, 116, 7);

    // Curved eaves roof
    ctx.beginPath();
    ctx.moveTo(-80, -72);
    ctx.quadraticCurveTo(0, -118, 80, -72);
    ctx.quadraticCurveTo(0, -86, -80, -72);
    ctx.closePath();
    ctx.fill();

    // Spire finial
    ctx.fillStyle = COLORS.BRASS_DARK;
    ctx.beginPath();
    ctx.moveTo(-5, -94);
    ctx.lineTo(0, -116);
    ctx.lineTo(5, -94);
    ctx.closePath();
    ctx.fill();

    // Hanging brass carillon bells
    const bellOffsets = [-28, -10, 10, 28];
    const bellSizes = [9, 12, 11, 8];
    bellOffsets.forEach((bx, i) => {
      const s = bellSizes[i];
      ctx.save();
      ctx.translate(bx, -67);
      ctx.rotate(sway * (i % 2 === 0 ? 1 : -0.8));

      // Rope
      ctx.strokeStyle = COLORS.BRASS_DARK;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 14 + (i === 1 ? 6 : 0));
      ctx.stroke();

      // Bell body
      const by = 14 + (i === 1 ? 6 : 0);
      const bellGrad = ctx.createLinearGradient(-s / 2, by, s / 2, by);
      bellGrad.addColorStop(0, COLORS.BRASS_DARK);
      bellGrad.addColorStop(0.5, COLORS.BRASS_LIGHT);
      bellGrad.addColorStop(1, COLORS.BRASS_DARK);
      ctx.fillStyle = bellGrad;
      ctx.beginPath();
      ctx.moveTo(-s * 0.35, by);
      ctx.lineTo(s * 0.35, by);
      ctx.lineTo(s * 0.58, by + s * 1.15);
      ctx.lineTo(-s * 0.58, by + s * 1.15);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    });

    ctx.restore();
  }

  drawPaddyTerraces(ctx) {
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h, COLORS } = this.config;

    for (const terrace of this.terraces) {
      const steps = 28;

      // Flooded water surface
      const waterGrad = ctx.createLinearGradient(0, terrace.y - 25, 0, terrace.y + terrace.height);
      waterGrad.addColorStop(0, COLORS.TERRACE_WATER_TOP);
      waterGrad.addColorStop(1, COLORS.TERRACE_WATER_BOTTOM);

      ctx.save();
      ctx.fillStyle = waterGrad;
      ctx.globalAlpha = terrace.waterAlpha;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const y = this.getTerraceTopY(terrace, x);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Grassy curved ridge lip (bund)
      ctx.strokeStyle = COLORS.TERRACE_GRASS[terrace.grassIdx];
      ctx.lineWidth = 10 + terrace.grassIdx * 1.5;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const y = this.getTerraceTopY(terrace, x);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Dark underside lip shadow for stepped depth
      ctx.strokeStyle = COLORS.TERRACE_BUND_DARK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const y = this.getTerraceTopY(terrace, x) + 6 + terrace.grassIdx * 0.8;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Swaying rice tufts along each terrace edge
    for (const tuft of this.riceTufts) {
      const sway = Math.sin(this.elapsedTime * 1.8 + tuft.phase) * (2.5 + tuft.tier * 0.6);
      ctx.strokeStyle = COLORS.TERRACE_GRASS[Math.min(4, tuft.tier + 1)];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tuft.x, tuft.y + 2);
      ctx.quadraticCurveTo(tuft.x + sway * 0.4, tuft.y - tuft.height * 0.5, tuft.x + sway, tuft.y - tuft.height);
      ctx.moveTo(tuft.x + 3, tuft.y + 2);
      ctx.quadraticCurveTo(tuft.x + 4 + sway * 0.5, tuft.y - tuft.height * 0.45, tuft.x + 5 + sway, tuft.y - tuft.height * 0.82);
      ctx.stroke();
    }
  }

  drawRipples(ctx) {
    for (const r of this.ripples) {
      const progress = r.radius / r.maxRadius;
      const alpha = r.alpha * (1 - progress);
      ctx.strokeStyle = `rgba(210, 238, 240, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.radius * 1.9, r.radius * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  drawLanterns(ctx) {
    const { COLORS } = this.config;
    const positions = [
      { x: 168, y: 318, r: 22 },
      { x: 262, y: 318, r: 22 },
      { x: 1035, y: 452, r: 18 },
    ];

    for (const p of positions) {
      const pulse = 0.82 + 0.18 * Math.sin(this.elapsedTime * 2.6 + p.x);
      const glow = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * pulse);
      glow.addColorStop(0, COLORS.LANTERN_CORE);
      glow.addColorStop(0.35, COLORS.LANTERN_GLOW);
      glow.addColorStop(1, "rgba(255, 214, 130, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawMistBand(ctx, y, height, alpha) {
    const { LOGICAL_WIDTH: w } = this.config;
    const drift = Math.sin(this.elapsedTime * 0.25 + y) * 35;
    const grad = ctx.createLinearGradient(0, y - height / 2, 0, y + height / 2);
    grad.addColorStop(0, "rgba(186, 222, 222, 0)");
    grad.addColorStop(0.5, `rgba(186, 222, 222, ${alpha})`);
    grad.addColorStop(1, "rgba(186, 222, 222, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(drift - 40, y - height / 2, w + 80, height);
  }

  drawForegroundFoliage(ctx) {
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h } = this.config;
    const sway = Math.sin(this.elapsedTime * 1.1) * 8;

    ctx.fillStyle = "#0a1c17";

    // Left silhouetted frond cluster
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(38 + sway * 0.5, h - 135, 132 + sway, h - 178);
    ctx.quadraticCurveTo(86 + sway * 0.4, h - 98, 92, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(85 + sway * 0.4, h - 85, 215 + sway, h - 76);
    ctx.quadraticCurveTo(135, h - 38, 128, h);
    ctx.closePath();
    ctx.fill();

    // Right silhouetted frond cluster
    ctx.beginPath();
    ctx.moveTo(w, h);
    ctx.quadraticCurveTo(w - 50 - sway * 0.4, h - 140, w - 150 - sway, h - 190);
    ctx.quadraticCurveTo(w - 92 - sway * 0.3, h - 96, w - 98, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w, h);
    ctx.quadraticCurveTo(w - 95 - sway * 0.4, h - 82, w - 228 - sway, h - 70);
    ctx.quadraticCurveTo(w - 138, h - 34, w - 132, h);
    ctx.closePath();
    ctx.fill();
  }

  drawRain(ctx) {
    const { COLORS } = this.config;
    const windSlope = 0.22;

    ctx.lineCap = "round";

    for (const drop of this.raindrops) {
      if (drop.depth < 0.4) {
        ctx.strokeStyle = COLORS.RAIN_FAR;
        ctx.lineWidth = 0.8;
      } else if (drop.depth < 0.78) {
        ctx.strokeStyle = COLORS.RAIN_MID;
        ctx.lineWidth = 1.2;
      } else {
        ctx.strokeStyle = COLORS.RAIN_NEAR;
        ctx.lineWidth = 1.7;
      }

      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x + drop.length * windSlope, drop.y + drop.length);
      ctx.stroke();
    }
  }
}

// Initialize the game engine once the DOM is ready.
window.addEventListener("DOMContentLoaded", () => {
  window.gameEngine = new GameEngine("game-container", "game-canvas", GAME_CONFIG);
  window.gameEngine.init();
});
