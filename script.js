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
      btnInstructions: document.getElementById("btn-instructions"),
      btnCloseInstructions: document.getElementById("btn-close-instructions"),
      btnInstructionsOk: document.getElementById("btn-instructions-ok"),
      btnPause: document.getElementById("btn-pause"),
      btnMenu: document.getElementById("btn-menu"),
      btnResume: document.getElementById("btn-resume"),
      btnPauseMenu: document.getElementById("btn-pause-menu"),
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

    this.handleResize = this.handleResize.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.loop = this.loop.bind(this);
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
    this.ui.btnResume?.addEventListener("click", () => this.start());
    this.ui.btnMenu?.addEventListener("click", () => this.returnToMenu());
    this.ui.btnPauseMenu?.addEventListener("click", () => this.returnToMenu());
  }

  /**
   * Keyboard shortcuts for pausing and closing dialogs.
   */
  handleKeyDown(event) {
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
    }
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
    }
  }

  /**
   * Pauses gameplay.
   */
  pause() {
    if (this.state === GAME_STATE.RUNNING) {
      this.setState(GAME_STATE.PAUSED);
    }
  }

  /**
   * Returns to the title screen.
   */
  returnToMenu() {
    this.score = 0;
    this.combo = 1;
    this.harmony = 100;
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
  }

  /**
   * Renders all background layers, paddy terraces, decorations, and monsoon atmosphere.
   */
  render() {
    const ctx = this.ctx;
    ctx.setTransform(this.scaleX, 0, 0, this.scaleY, 0, 0);

    this.drawSky(ctx);
    this.drawClouds(ctx);
    this.drawMountains(ctx);
    this.drawMistBand(ctx, 290, 95, 0.09);
    this.drawCarillonPavilion(ctx);
    this.drawPaddyTerraces(ctx);
    this.drawRipples(ctx);
    this.drawMistBand(ctx, 455, 85, 0.06);
    this.drawLanterns(ctx);
    this.drawForegroundFoliage(ctx);
    this.drawRain(ctx);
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
