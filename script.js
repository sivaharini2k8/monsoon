"use strict";

/**
 * Global game configuration variables for Monsoon Carillon.
 */
const GAME_CONFIG = Object.freeze({
  TITLE: "Monsoon Carillon",
  LOGICAL_WIDTH: 1280,
  LOGICAL_HEIGHT: 720,
  MAX_DPR: 2,
  MAX_DELTA_TIME: 0.05, // seconds (prevents large jumps on tab switch)
  TARGET_FPS: 60,
  COLORS: Object.freeze({
    SKY_TOP: "#0d1b24",
    SKY_BOTTOM: "#1d3847",
    MIST: "rgba(182, 224, 232, 0.08)",
    ACCENT: "#e5c17b",
    TEXT_PRIMARY: "#edf6f7",
    TEXT_MUTED: "rgba(218, 236, 240, 0.72)",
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

    this.state = GAME_STATE.BOOT;
    this.dpr = 1;
    this.scaleX = 1;
    this.scaleY = 1;
    this.elapsedTime = 0;
    this.lastTimestamp = 0;
    this.rafId = null;

    this.handleResize = this.handleResize.bind(this);
    this.loop = this.loop.bind(this);
  }

  /**
   * Initializes canvas scaling, event listeners, and starts the loop.
   */
  init() {
    this.handleResize();
    window.addEventListener("resize", this.handleResize);
    this.setState(GAME_STATE.READY);
    this.startLoop();
  }

  /**
   * Updates the current game state if valid.
   * @param {string} nextState
   */
  setState(nextState) {
    if (!Object.values(GAME_STATE).includes(nextState)) {
      throw new Error(`Invalid game state: ${nextState}`);
    }
    this.state = nextState;
  }

  /**
   * Transitions the engine to RUNNING.
   */
  start() {
    if (this.state === GAME_STATE.READY || this.state === GAME_STATE.PAUSED) {
      this.setState(GAME_STATE.RUNNING);
    }
  }

  /**
   * Transitions the engine to PAUSED.
   */
  pause() {
    if (this.state === GAME_STATE.RUNNING) {
      this.setState(GAME_STATE.PAUSED);
    }
  }

  /**
   * Resizes the canvas backing buffer to match the container with DPR scaling
   * while maintaining a 1280 x 720 logical coordinate space.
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
    if (this.rafId !== null) {
      return;
    }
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
   * Updates engine timing and state.
   * @param {number} dt Delta time in seconds.
   */
  update(dt) {
    if (this.state !== GAME_STATE.PAUSED) {
      this.elapsedTime += dt;
    }
  }

  /**
   * Renders the initial placeholder frame in logical canvas coordinates.
   */
  render() {
    const { LOGICAL_WIDTH: w, LOGICAL_HEIGHT: h, COLORS } = this.config;
    const ctx = this.ctx;

    ctx.setTransform(this.scaleX, 0, 0, this.scaleY, 0, 0);

    // Background gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, COLORS.SKY_TOP);
    sky.addColorStop(1, COLORS.SKY_BOTTOM);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Subtle horizon band
    ctx.fillStyle = COLORS.MIST;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    // Minimal engine status display
    const pulse = 0.5 + 0.5 * Math.sin(this.elapsedTime * 1.2);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = COLORS.TEXT_PRIMARY;
    ctx.font = '600 56px Georgia, "Times New Roman", serif';
    ctx.fillText(this.config.TITLE, w / 2, h * 0.44);

    ctx.fillStyle = COLORS.ACCENT;
    ctx.globalAlpha = 0.65 + pulse * 0.35;
    ctx.fillRect(w / 2 - 90, h * 0.51, 180, 2);
    ctx.globalAlpha = 1;

    ctx.fillStyle = COLORS.TEXT_MUTED;
    ctx.font = '400 18px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(
      `Engine Initialized  •  ${w} × ${h} logical  •  State: ${this.state}`,
      w / 2,
      h * 0.57
    );
  }
}

// Initialize the game engine once the DOM is ready.
window.addEventListener("DOMContentLoaded", () => {
  window.gameEngine = new GameEngine("game-container", "game-canvas", GAME_CONFIG);
  window.gameEngine.init();
});
