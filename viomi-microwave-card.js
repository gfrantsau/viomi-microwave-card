/*!
 * Viomi Microwave Card  v1.6.9
 * Lovelace card for the viomi_microwave integration (viomi.microwave.v1)
 * Single file, photo embedded, no dependencies.
 */
const VERSION = "1.6.9";
const TAG = "viomi-microwave-card";
const IMG = "data:image/webp;base64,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";

/* ---------- texts and integration constants ---------- */

const T = {
  title: "Viomi Microwave",
  start: "Start", pause: "Pause", resume: "Resume", cancel: "Cancel",
  extend: "+30 sec", locked: "Panel lock", power: "Power", g: "g",
  door: "Door Open", turn: "Time to Flip the Food", fault: "Microwave Error", code: "Code",
};

// Option names as defined by the integration (spec.py). Lists of modes, power
// levels, recipes and numeric limits are read from the entities at runtime;
// only "which control belongs to which mode" has to live here.
const QUICK = "Quick Start";
const QUICK_DEFAULT_TIME = 30; // integration DEFAULT_TARGET_TIME
const TIME_MODES = ["Microwave", "Roast", "Combo 1", "Combo 2", "Defrost By Time"];

const MODE_ICON = {
  [QUICK]: "mdi:lightning-bolt",
  Recipe: "mdi:chef-hat", Microwave: "mdi:microwave", Roast: "mdi:grill",
  "Combo 1": "mdi:layers-triple", "Combo 2": "mdi:layers-plus",
  "Defrost By Time": "mdi:snowflake-melt", "Defrost By Weight": "mdi:scale",
};
const MENU_EMOJI = { Potato: "🥔", Pasta: "🍝", Pizza: "🍕", Popcorn: "🍿", Vegetable: "🥦", Beverage: "🥤", Meat: "🥩", Fish: "🐟" };

const ENTITY_ALIASES = {
  left_time: ["left_time", "time_left"],
  door_state: ["door_state", "door"],
  heat_level: ["heat_level", "power_level", "power"],
  menu_order: ["menu_order", "recipe", "menu"],
  target_cooking_measure: ["target_cooking_measure", "beverage_quantity", "quantity"],
};
const NO_VALUE = ["unavailable", "unknown", undefined, null, ""];
const NO_FAULT = ["0", "none", "no_fault", "off"];
const NOTICE_PRIORITY = ["fault", "turn", "door"];
const CARD_STATES = ["idle", "busy", "paused", "completed"];

/* ---------- timings and sizes ---------- */

const DEFAULT_HEIGHT = 624; // px
const ROW = 34; // wheel row height, px (keep in sync with CSS .wi)
const OVERRIDE_TTL = 10000; // optimistic value lifetime without confirmation
const MODE_HOLD = 3000; // ignore integration echoes right after a tap
const START_SYNC_TTL = 5000; // show the target time until left_time updates

/* ---------- helpers ---------- */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const range = (length, from, step = 1) => Array.from({ length }, (_, i) => from + i * step);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const formatTime = (seconds) => {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

// Console only: the card itself shows nothing but the microwave's own messages.
const warn = (error) => console.warn(`${TAG}:`, error);

/* ---------- seven-segment display ---------- */

// Digits traced from a close-up of the appliance's own display, segments a–g.
const SEGMENTS = {
  a: "53,10 67,25 150,26 158,23 174,6 170,2 64,1",
  b: "186,21 164,39 154,117 161,126 178,112 190,31",
  c: "161,152 145,165 135,239 148,254 157,245 169,161",
  d: "16,268 20,272 124,273 134,264 121,250 36,250",
  e: "32,152 16,165 0,247 2,255 26,237 40,166",
  f: "54,21 43,30 27,119 34,127 51,112 66,36",
  g: "40,141 48,150 135,151 149,137 139,127 53,127",
};
const DIGITS = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g" };
const PITCH = 297; // digit spacing; the colon sits inside the normal gap
const DIGIT_WIDTH = 191;

const segmentSvg = (text) => {
  let x = 0;
  const parts = [...text].map((ch) => {
    if (ch === ":") {
      const at = x - PITCH; // digit to the left of the colon
      return `<g class="colon"><circle cx="${at + 248}" cy="86" r="17"/><circle cx="${at + 232}" cy="190" r="17"/></g>`;
    }
    const polygons = [...(DIGITS[ch] || "")].map((s) => `<polygon points="${SEGMENTS[s]}"/>`).join("");
    const group = `<g transform="translate(${x})">${polygons}</g>`;
    x += PITCH;
    return group;
  }).join("");
  return `<svg viewBox="0 0 ${x - PITCH + DIGIT_WIDTH} 275" aria-hidden="true">${parts}</svg>`;
};

/* ---------- styles ---------- */

const CSS = `
:host{display:block}
*{box-sizing:border-box}
ha-card{
  --accent:#8a97b3; --h:${DEFAULT_HEIGHT}px;
  position:relative; display:flex; flex-direction:column; height:var(--h); overflow:hidden; padding:0;
  border-radius:28px; color:#eef0f5;
  background:linear-gradient(165deg,#1d2026 0%,#111317 60%,#0d0e11 100%);
  border:1px solid rgba(255,255,255,.07);
  box-shadow:0 20px 50px -24px rgba(0,0,0,.8), inset 0 1px 0 rgba(255,255,255,.05);
  font-family:var(--paper-font-body1_-_font-family, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
}
ha-card.busy{--accent:#ff8f3a} ha-card.paused{--accent:#f6c945} ha-card.completed{--accent:#3fdc9b}
ha-card.offline{opacity:.6}
ha-card.offline .hero img{filter:grayscale(.9) brightness(.75) drop-shadow(0 16px 22px rgba(0,0,0,.6))}
.blob{position:absolute; left:-10%; top:-14%; width:75%; height:55%; border-radius:50%; pointer-events:none;
  background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 34%,transparent),transparent); opacity:.55; transition:opacity .6s}
.idle .blob,.offline .blob{opacity:.18}

/* header */
.head{position:relative;display:flex;align-items:center;justify-content:space-between;padding:16px 20px 0;flex:0 0 auto}
.title{font-size:15px;font-weight:500;letter-spacing:.02em;opacity:.92;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-right:10px}
.chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;padding:5px 12px 5px 10px;border-radius:999px;font-size:12px;font-weight:500;letter-spacing:.02em;
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.10)}
.chip .dot{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 10px var(--accent)}
.busy .chip .dot{animation:blink 1.2s infinite} @keyframes blink{50%{opacity:.3}}

/* appliance photo */
.stage{position:relative;display:flex;justify-content:center;align-items:center;margin:10px 14px 0;flex:1 1 0;min-height:0;container-type:size}
.hero{position:relative;flex:0 0 auto;width:min(100cqw,332px,100cqh * 635 / 411);aspect-ratio:635/411;isolation:isolate}
.hero img{border-radius:1.6%;display:block;width:100%;height:auto;filter:drop-shadow(0 16px 22px rgba(0,0,0,.6));user-select:none;-webkit-user-drag:none}
.win{position:absolute;left:18.90%;top:29.44%;width:47.24%;height:41.36%;pointer-events:none;opacity:0;transition:opacity .6s;
  background:radial-gradient(60% 55% at 50% 62%,rgba(255,170,70,.78),rgba(255,110,20,.3) 55%,transparent 80%)}
.busy .win{opacity:1;animation:glow 2.8s ease-in-out infinite}
.paused .win{opacity:.35}
.completed .win{opacity:.55;background:radial-gradient(60% 55% at 50% 62%,rgba(70,255,170,.5),transparent 75%)}
.dooropen .win{opacity:.9;animation:none;background:radial-gradient(70% 70% at 50% 50%,rgba(255,247,220,.8),rgba(255,240,200,.2) 70%,transparent)}
@keyframes glow{0%,100%{opacity:.7}50%{opacity:1}}
.led{position:absolute;left:83.31%;top:21.65%;width:11.65%;height:4.62%;color:#f5f8ff;pointer-events:none}
.led.colon-off .colon{visibility:hidden}
.led svg{display:block;width:100%;height:100%;overflow:visible;fill:currentColor;stroke:currentColor;stroke-width:4;stroke-linejoin:round;filter:drop-shadow(0 0 .7px #9db8ff) drop-shadow(0 0 3px rgba(72,112,255,.95))}
.paused .led,.completed .led{animation:blink 1.2s infinite}
.dooropen .led{animation:none}

/* status message: fixed slot, never shifts the layout */
.notice{--tone:#e9edf8;flex:0 0 36px;height:36px;display:flex;align-items:center;justify-content:center;gap:12px;padding:0 24px;color:var(--tone);visibility:hidden;opacity:0;transition:opacity .25s ease,visibility .25s}
.notice.show{visibility:visible;opacity:1}
.notice::before,.notice::after{content:"";flex:1 1 0;min-width:12px;height:1px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--tone) 40%,transparent))}
.notice::after{transform:scaleX(-1)}
.notice i{flex:0 0 auto;width:6px;height:6px;border-radius:50%;background:currentColor;box-shadow:0 0 8px 1px currentColor;animation:notice-pulse 1.8s ease-in-out infinite}
.notice span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px;font-weight:500;letter-spacing:.04em}
.notice[data-kind="turn"]{--tone:#f6c945}
.notice[data-kind="fault"]{--tone:#ff8080}
@keyframes notice-pulse{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.notice i{animation:none}}

/* mode strip */
.modes-viewport{position:relative;flex:0 0 59px;height:59px;overflow:hidden;contain:paint}
.modes{height:88px;display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding:12px 20px 38px;flex:0 0 auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-x;scroll-behavior:smooth}
.modes::-webkit-scrollbar{width:0;height:0}
.modes::-webkit-scrollbar-track,.modes::-webkit-scrollbar-thumb{background:transparent;border:0}
.modes[data-dragging]{cursor:grabbing;user-select:none;scroll-behavior:auto}
.modes[data-dragging] .mode{cursor:grabbing}
.mode{all:unset;cursor:pointer;flex:0 0 auto;display:flex;align-items:center;gap:6px;min-height:20px;padding:9px 14px;border-radius:999px;font-size:12.5px;white-space:nowrap;
  background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.06);color:rgba(238,240,245,.72);transition:.2s}
.mode ha-icon{--mdc-icon-size:16px}
.mode:hover{background:rgba(255,255,255,.09)}
.mode.on{color:#fff;background:color-mix(in srgb,var(--accent) 22%,transparent);border-color:color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 0 14px -5px var(--accent)}
.mode.on ha-icon{color:var(--accent)}

/* controls panel: fixed height */
.panel{flex:0 0 172px;height:172px;overflow:hidden;overflow:clip;padding:4px 20px;display:flex;flex-direction:column}
.panel>*+*{margin-top:12px}
.panel>*{flex:0 0 auto}

/* power */
.cap{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-bottom:7px}
.cap b{font-weight:500;letter-spacing:.04em;text-transform:none;opacity:1;color:var(--accent)}
.seg{display:flex;gap:6px}
.seg button{all:unset;cursor:pointer;flex:1;height:30px;position:relative}
.seg button::after{content:"";position:absolute;left:0;right:0;top:9px;height:12px;border-radius:6px;background:rgba(255,255,255,.09);transition:.2s}
.seg button.on::after{background:var(--accent);box-shadow:0 0 10px -2px var(--accent)}
.full-power{pointer-events:none}

/* recipes */
.menu{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:54px;gap:6px}
.menu button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:0;height:54px;overflow:hidden;padding:4px 2px;border-radius:14px;font-size:10.5px;
  background:rgba(255,255,255,.045);border:1px solid transparent;transition:.18s}
.menu button span{font-size:20px;line-height:1.1}
.menu button:hover{background:rgba(255,255,255,.09)}
.menu button.on{background:color-mix(in srgb,var(--accent) 20%,transparent);border-color:color-mix(in srgb,var(--accent) 50%,transparent)}
.pills{display:flex;justify-content:center;gap:6px}
.pill{all:unset;cursor:pointer;flex:1 1 0;min-width:0;max-width:104px;text-align:center;padding:8px 0;border-radius:999px;font-size:12.5px;background:rgba(255,255,255,.05);border:1px solid transparent;transition:.15s}
.pill:hover{background:rgba(255,255,255,.1)}
.pill.on{color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,transparent);border-color:color-mix(in srgb,var(--accent) 40%,transparent)}

/* scroll wheels */
.wheel{position:relative;display:flex;justify-content:center;align-items:center;gap:6px;height:102px;flex:0 0 auto;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 30%,#000 70%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 30%,#000 70%,transparent 100%)}
.wheel[data-ready="0"]{visibility:hidden}
.wheel::before{content:"";position:absolute;left:50%;top:${ROW}px;height:${ROW}px;width:min(240px,calc(100% - 8px));transform:translateX(-50%);border-radius:12px;
  background:color-mix(in srgb,var(--accent) 14%,transparent);border:1px solid color-mix(in srgb,var(--accent) 38%,transparent);pointer-events:none}
.wcol{position:relative;z-index:1;width:64px;height:102px;overflow-y:auto;overflow-x:hidden;padding:${ROW}px 0;scroll-snap-type:y mandatory;scrollbar-width:none;
  overscroll-behavior:contain;touch-action:pan-y;cursor:grab}
.wcol::-webkit-scrollbar{display:none}
.wi{height:${ROW}px;line-height:${ROW}px;text-align:center;font-size:22px;font-weight:300;font-variant-numeric:tabular-nums;scroll-snap-align:center;user-select:none}
.wu{z-index:1;width:28px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;opacity:.55}
.wheel.off,.pills.off{opacity:.34;filter:saturate(.15);pointer-events:none}

/* action buttons */
.actions{position:relative;z-index:2;display:flex;gap:10px;padding:10px 20px 18px;flex:0 0 auto;min-height:80px;overflow:visible}
.act{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:26px;font-weight:600;font-size:15px;transition:.18s}
.act ha-icon{--mdc-icon-size:21px}
.act.primary{flex:1;min-width:0;white-space:nowrap;overflow:hidden;color:#17120a;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 85%,#fff),var(--accent));box-shadow:0 10px 26px -10px var(--accent)}
.act.primary:hover{filter:brightness(1.08)} .act:active{transform:scale(.97)}
.act.round{flex:0 0 52px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.act.round:hover{background:rgba(255,255,255,.12)}
.act.danger{color:#ff8585}
.act.lock.on{color:var(--accent);background:color-mix(in srgb,var(--accent) 18%,transparent);border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.act.extend{flex:0 0 auto;padding:0 14px;font-size:13px;white-space:nowrap;background:color-mix(in srgb,var(--accent) 18%,transparent);border:1px solid color-mix(in srgb,var(--accent) 45%,transparent)}
.act.extend[hidden]{display:none}
.act:disabled{opacity:.34;cursor:default;filter:saturate(.2);box-shadow:none;transform:none}

/* shared button reset: must stay after the "all:unset" rules above */
.mode,.pill,.seg button,.menu button,.act{box-sizing:border-box;-webkit-tap-highlight-color:transparent;-webkit-appearance:none;appearance:none}
:is(.mode,.pill,.seg button,.menu button,.act):focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.mode.on:focus-visible{box-shadow:0 0 14px -5px var(--accent),0 0 0 2px var(--accent)}
.act.primary:focus-visible{box-shadow:0 10px 26px -10px var(--accent),0 0 0 2px var(--accent)}

/* states */
.offline .panel,.offline .modes{pointer-events:none;opacity:.65}
.locked-while-cooking{pointer-events:none;opacity:.45}
.mode.on.locked-while-cooking{opacity:1}
`;

/* ---------- mode strip: mouse wheel and drag-to-scroll ---------- */

function enableHorizontalScroll(el) {
  let drag = null;

  el.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    const next = clamp(el.scrollLeft + e.deltaY, 0, max);
    if (next === el.scrollLeft) return;
    e.preventDefault();
    el.scrollLeft = next;
  }, { passive: false });

  el.addEventListener("pointerdown", (e) => {
    // Touch scrolls natively.
    if (e.pointerType !== "mouse" || e.button !== 0 || el.scrollWidth <= el.clientWidth) return;
    drag = { id: e.pointerId, x: e.clientX, left: el.scrollLeft, moved: false };
  });

  el.addEventListener("pointermove", (e) => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 5) return;
      drag.moved = true;
      el.setPointerCapture(e.pointerId);
      el.toggleAttribute("data-dragging", true);
    }
    e.preventDefault();
    el.scrollLeft = drag.left - dx;
  });

  const release = (e) => {
    if (drag?.id !== e.pointerId) return;
    const { moved } = drag;
    drag = null;
    el.removeAttribute("data-dragging");
    if (!moved) return;
    // Swallow the click that follows a drag.
    const swallow = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    el.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);
  };
  el.addEventListener("pointerup", release);
  el.addEventListener("pointercancel", release);
}

/* ---------- card ---------- */

class ViomiMicrowaveCard extends HTMLElement {
  static getStubConfig() {
    return { type: `custom:${TAG}` };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._resetState();
    this._bindRootEvents(); // once: setConfig() may run many times
  }

  _resetState() {
    this._prefix = null;    this._els = null; // cached DOM references; null until built
    this._runtime = null;
    this._overrides = {};
    this._inFlight = {}; // service calls in progress, by button
    this._mode = QUICK; // mode shown by the card
    this._modeKnown = false; // true after the first online state
    this._lastReal = null; // last cook_mode reported by the integration
    this._modeHoldUntil = 0;
    this._modeRequest = 0; // number of the latest mode selection
    this._modeOptionsSig = "";
    this._pendingModeReveal = null;
    this._sawCompleted = false;
    this._completionDismissed = false;
    this._startSync = null;
    this._countdown = null;
    this._panelSig = "";
    this._timeLimits = null;
    this._wheelDrag = null;
    this._wheelHeld = false;
    this._wheelIgnoreUntil = 0;
    this._wheelUsedAt = 0;
  }

  /* ---------- Lovelace lifecycle ---------- */

  setConfig(config) {
    this._clearTimers();
    this._config = { ...config };
    this._resetState();
    if (this._hass) this.hass = this._hass;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;

    this._prefix ||= this._findPrefix();
    if (!this._prefix) {
      this._renderNotFound();
      return;
    }

    if (!this._els) this._build();
    this._update();
  }

  connectedCallback() {
    this._renderDisplay();
    // A card built while hidden has no layout, so the wheels need re-positioning.
    if (!this._resizeObserver) {
      this._resizeObserver = new ResizeObserver(() => this._els && this._syncWheel(false));
      this._resizeObserver.observe(this);
    }
  }

  disconnectedCallback() {
    this._clearTimers();
    this._resizeObserver?.disconnect();
    this._resizeObserver = null;
  }

  getCardSize() {
    return 9;
  }

  _clearTimers() {
    clearTimeout(this._ticker);
    clearTimeout(this._wheelTimer);
    cancelAnimationFrame(this._revealFrame);
  }

  /* ---------- entities ---------- */

  _findPrefix() {
    const { prefix, entities = {} } = this._config;
    if (prefix) return prefix;

    const states = this._hass.states;
    const configured = [entities.status, entities.cook_mode, entities.start_cook].find((id) => id && states[id]);
    const match = configured?.match(/^[^.]+\.(.+)_(?:status|cook_mode|start_cook)$/);
    if (match) return match[1];

    // "Extend cooking" is unique to this integration, so try it first.
    const ids = Object.keys(states);
    const button = ids.find((id) => /^button\..+_extend_cooking$/.test(id))
      || ids.find((id) => /^button\..+_start_cook$/.test(id));
    if (button) return button.replace(/^button\./, "").replace(/_(extend_cooking|start_cook)$/, "");

    // Every entity may be listed explicitly; the prefix is then only a placeholder.
    return Object.keys(entities).length ? "_custom" : null;
  }

  _id(domain, key) {
    const explicit = this._config.entities?.[key];
    if (explicit) return explicit;
    const ids = (ENTITY_ALIASES[key] || [key]).map((alias) => `${domain}.${this._prefix}_${alias}`);
    return ids.find((id) => this._hass.states[id]) || ids[0];
  }

  _stateObj(domain, key) {
    return this._hass.states[this._id(domain, key)];
  }

  _value(domain, key) {
    const state = this._stateObj(domain, key)?.state;
    return NO_VALUE.includes(state) ? undefined : state;
  }

  /* A button's state is "unknown" until first pressed, so only "unavailable" counts. */
  _isAvailable(domain, key) {
    const stateObj = this._stateObj(domain, key);
    return Boolean(stateObj) && stateObj.state !== "unavailable";
  }

  _options(key) {
    return this._stateObj("select", key)?.attributes?.options || [];
  }

  _limits(key, min, max, step) {
    const attributes = this._stateObj("number", key)?.attributes || {};
    const pick = (v, fallback) => (v !== null && v !== "" && Number.isFinite(Number(v)) ? Number(v) : fallback);
    return { min: pick(attributes.min, min), max: pick(attributes.max, max), step: pick(attributes.step, step) || step };
  }

  _values({ min, max, step }) {
    return range(clamp(Math.floor((max - min) / step) + 1, 1, 100), min, step);
  }

  _isLocked() {
    const real = this._stateObj("switch", "physical_controls_locked")?.state === "on";
    return Boolean(this._optimistic("lock", real));
  }

  _targetTime() {
    return Number(this._optimistic("target_time", this._value("number", "target_time")));
  }

  /* ---------- service calls ---------- */

  _call(domain, service, key, data) {
    const payload = { entity_id: this._id(domain, key), ...data };
    // notifyOnError = false: only messages from the microwave are shown.
    return Promise.resolve(this._hass.callService(domain, service, payload, undefined, false));
  }

  _press(key) {
    return this._call("button", "press", key);
  }

  _select(key, option) {
    return this._call("select", "select_option", key, { option });
  }

  /* One request at a time per button: protects against double taps. */
  _runExclusive(name, job) {
    if (this._inFlight[name]) return;
    this._inFlight[name] = true;
    this._update();
    job()
      .catch((error) => {
        warn(error);
        this._startSync = null;
      })
      .finally(() => {
        this._inFlight[name] = false;
        if (this._els) this._update();
      });
  }

  /* ---------- optimistic values ---------- */

  // Keep the locally selected value visible until Home Assistant confirms it.
  _setOverride(key, value) {
    this._overrides[key] = { value, until: Date.now() + OVERRIDE_TTL };
  }

  _optimistic(key, real) {
    const override = this._overrides[key];
    if (!override) return real;

    const a = Number(real);
    const b = Number(override.value);
    const confirmed = Number.isFinite(a) && Number.isFinite(b)
      ? a === b
      : String(real ?? "") === String(override.value ?? "");

    if (!confirmed && Date.now() <= override.until) return override.value;
    delete this._overrides[key];
    return real;
  }

  /* Show the value at once, roll back if the service call fails. */
  _applyOptimistic(key, value, send) {
    this._setOverride(key, value);
    const override = this._overrides[key];
    this._update();
    send().catch((error) => {
      warn(error);
      if (this._overrides[key] !== override) return; // replaced or already dropped
      delete this._overrides[key];
      this._update();
    });
  }

  _setNumber(key, value) {
    this._applyOptimistic(key, value, () => this._call("number", "set_value", key, { value }));
  }

  _setOption(key, option) {
    this._applyOptimistic(key, option, () => this._select(key, option));
  }

  /* ---------- build ---------- */

  _query(selector) {
    return this.shadowRoot.querySelector(selector);
  }

  _renderNotFound() {
    this._els = null;
    this._clearTimers();
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card style="padding:20px;height:auto">${T.title}: entities not found. Set <code>prefix</code> in the card config (e.g. <code>viomi_microwave</code>).</ha-card>`;
  }

  _bindRootEvents() {
    const root = this.shadowRoot;
    root.addEventListener("click", (e) => this._onClick(e));
    root.addEventListener("scroll", (e) => this._onWheelScroll(e), true); // scroll does not bubble
    root.addEventListener("pointerdown", (e) => this._onWheelPointerDown(e));
    root.addEventListener("pointermove", (e) => this._onWheelPointerMove(e));
    root.addEventListener("pointerup", (e) => this._onWheelPointerUp(e));
    root.addEventListener("pointercancel", (e) => this._onWheelPointerUp(e));
  }

  _build() {
    const height = this._config.height ?? DEFAULT_HEIGHT;

    this.shadowRoot.innerHTML = `
      <style>${CSS}</style>
      <ha-card class="idle">
        <div class="blob"></div>
        <div class="head">
          <div class="title"></div>
          <div class="chip"><span class="dot"></span><span class="chip-t"></span></div>
        </div>
        <div class="stage">
          <div class="hero">
            <img src="${IMG}" alt="Viomi microwave" draggable="false">
            <div class="win"></div>
            <div class="led" role="timer"></div>
          </div>
        </div>
        <div class="notice" role="status" aria-live="polite"><i></i><span></span></div>
        <div class="modes-viewport"><div class="modes"></div></div>
        <div class="panel"></div>
        <div class="actions">
          <button class="act primary" data-a="primary" type="button"><ha-icon icon="mdi:play"></ha-icon><span>${T.start}</span></button>
          <button class="act extend" data-a="extend" type="button" disabled hidden>${T.extend}</button>
          <button class="act round" data-a="stop" title="${T.cancel}" aria-label="${T.cancel}" type="button"><ha-icon icon="mdi:stop"></ha-icon></button>
          <button class="act round lock" data-a="lock" title="${T.locked}" aria-label="${T.locked}" type="button"><ha-icon icon="mdi:lock-open-variant"></ha-icon></button>
        </div>
      </ha-card>`;

    this._els = {
      card: this._query("ha-card"),
      title: this._query(".title"),
      chip: this._query(".chip-t"),
      led: this._query(".led"),
      notice: this._query(".notice"),
      noticeText: this._query(".notice span"),
      modes: this._query(".modes"),
      panel: this._query(".panel"),
      primary: this._query('[data-a="primary"]'),
      extend: this._query('[data-a="extend"]'),
      stop: this._query('[data-a="stop"]'),
      lock: this._query('[data-a="lock"]'),
    };
    this._els.card.style.setProperty("--h", typeof height === "number" ? `${height}px` : height);
    enableHorizontalScroll(this._els.modes);
    this._panelSig = "";
    this._modeOptionsSig = "";
  }

  /* ---------- actions ---------- */

  _onClick(e) {
    const el = e.target.closest("[data-a]");
    if (!el || el.disabled) return;

    const { a: action, v: value, p: param } = el.dataset;
    const status = this._runtime?.status;
    const active = Boolean(this._runtime?.active);

    switch (action) {
      case "mode":
        if (!active && value !== this._mode) this._chooseMode(value);
        break;

      case "heat":
        if (this._mode === "Microwave") this._setOption("heat_level", value);        break;

      case "menu":
        if (active) return;
        delete this._overrides.cooking_weight;
        delete this._overrides.target_cooking_measure;
        this._setOption("menu_order", value);
        break;

      case "recipe-val":
        if (!active) this._setNumber(param, Number(value));
        break;

      case "primary":
        if (status === "Busy") {
          this._runExclusive("primary", () => this._press("pause"));
        } else if (status === "Paused") {
          // In Quick Start the integration disables resume_cook and resumes via start_cook.
          this._runExclusive("primary", () => this._press(this._lastReal === QUICK ? "start_cook" : "resume_cook"));
        } else {
          this._start();
        }
        break;

      case "extend":
        delete this._overrides.target_time;
        this._runExclusive("extend", () => this._press("extend_cooking"));
        break;

      case "stop":
        this._cancel();
        break;

      case "lock": {
        const locked = this._isLocked();
        this._applyOptimistic("lock", !locked, () =>
          this._call("switch", locked ? "turn_off" : "turn_on", "physical_controls_locked"));
        break;
      }
    }
  }

  _chooseMode(mode) {
    const previous = this._mode;
    this._mode = mode;
    this._modeHoldUntil = Date.now() + MODE_HOLD;
    this._pendingModeReveal = mode;
    this._startSync = null;
    this._setOverride("cook_mode", mode);
    this._update();
    const request = ++this._modeRequest;
    this._select("cook_mode", mode).catch((error) => {
      warn(error);
      // A newer choice must not be rolled back by an older failure.
      if (request !== this._modeRequest || this._mode !== mode) return;
      delete this._overrides.cook_mode;
      this._modeHoldUntil = 0;
      this._mode = previous;
      this._update();
    });
  }

  _start() {
    const previousLeft = Number(this._value("sensor", "left_time"));
    const target = this._targetTime();
    this._startSync = {
      previousLeft: Number.isFinite(previousLeft) ? previousLeft : null,
      target: this._mode !== QUICK && Number.isFinite(target) ? target : QUICK_DEFAULT_TIME,
      until: Date.now() + START_SYNC_TTL,
    };
    this._countdown = null;

    this._runExclusive("primary", async () => {
      // The card may show Quick Start while the integration still holds another
      // mode (first load, door opened after cooking). Sync it before starting.
      if (this._mode === QUICK && this._value("select", "cook_mode") !== QUICK) {
        this._modeHoldUntil = Date.now() + MODE_HOLD;
        await this._select("cook_mode", QUICK);
      }
      await this._press("start_cook");
    });
  }

  _cancel() {
    this._sawCompleted = false;
    this._completionDismissed = true;
    clearTimeout(this._wheelTimer);
    this._showQuickStart();
    this._overrides = {};
    this._startSync = null;
    this._countdown = null;
    this._runExclusive("stop", () => this._press("cancel_cooking"));
  }

  _showQuickStart() {
    this._mode = QUICK;
    this._modeHoldUntil = Date.now() + MODE_HOLD;
    this._pendingModeReveal = QUICK;
  }

  /* ---------- state ---------- */

  _syncMode(status, offline, active, doorOpen) {
    if (offline) return;
    const real = this._value("select", "cook_mode") ?? null;
    const held = Date.now() < this._modeHoldUntil;
    this._optimistic("cook_mode", real); // drops the override once confirmed

    if (!this._modeKnown) {
      // First load: Quick Start, unless something is already cooking.
      this._mode = active && real ? real : QUICK;
      this._pendingModeReveal = this._mode;
      this._modeKnown = true;
    } else if (real && !held && !this._overrides.cook_mode && (active || real !== this._lastReal)) {
      // Follow the integration (cooking, physical panel, another dashboard).
      if (real !== this._mode) this._pendingModeReveal = real;
      this._mode = real;
    }
    if (!held || real === this._mode) this._lastReal = real;

    if (active) {
      this._sawCompleted = false;
      this._completionDismissed = false;
    } else if (status !== "Completed") {
      this._completionDismissed = false; // the next "Completed" is a new one
    } else if (!this._completionDismissed) {
      this._sawCompleted = true;
    }
    if (this._sawCompleted && doorOpen) {
      this._sawCompleted = false;
      this._completionDismissed = true;
      this._showQuickStart();
    }
  }

  /* Keeps a local deadline so seconds tick evenly despite polling jitter.
     It is moved only when the device value really differs (e.g. +30 sec). */
  _syncCountdown(status, left) {
    const value = Math.max(0, Number(left) || 0);
    const now = Date.now();
    const countdown = this._countdown;
    if (status !== "Busy") {
      this._countdown = null;
    } else if (!countdown) {
      this._countdown = { value, endAt: now + value * 1000 };
    } else if (value !== countdown.value) {
      countdown.value = value;
      if (Math.abs((countdown.endAt - now) / 1000 - value) > 1.5) countdown.endAt = now + value * 1000;
    }
  }

  _update() {
    if (!this._els) return;

    const reported = this._value("sensor", "status");
    const offline = reported === undefined;
    const status = reported || "Idle";
    const active = status === "Busy" || status === "Paused";
    const door = String(this._value("sensor", "door_state") || "").toLowerCase();
    const doorOpen = door === "open" || door === "1";

    this._syncMode(status, offline, active, doorOpen);
    const completedLatched = this._sawCompleted && !doorOpen && !this._completionDismissed;
    // A dismissed completion is shown as Idle even while the sensor still reports it.
    let visualStatus = status;
    if (completedLatched) visualStatus = "Completed";
    else if (status === "Completed" && this._completionDismissed) visualStatus = "Idle";

    const left = Number(this._value("sensor", "left_time"));
    const sync = this._startSync;
    if (sync && (Date.now() > sync.until || (active && Number.isFinite(left) && left !== sync.previousLeft))) {
      this._startSync = null;
    }
    let shownLeft = Number.isFinite(left) ? Math.max(0, left) : 0;
    if (active && this._startSync) shownLeft = this._startSync.target;

    this._runtime = { status: visualStatus, active, left: shownLeft, offline };
    this._syncCountdown(status, shownLeft);

    const { card, title, chip } = this._els;
    const cardState = visualStatus.toLowerCase();
    CARD_STATES.forEach((name) => card.classList.toggle(name, name === cardState));
    card.classList.toggle("offline", offline);
    card.classList.toggle("dooropen", doorOpen);
    title.textContent = this._config.name || T.title;
    chip.textContent = offline ? "—" : visualStatus;

    this._syncNotice(doorOpen);
    this._syncModeStrip(active);
    this._syncPanel(active);
    this._syncActions(visualStatus, offline, active || completedLatched);
    this._renderDisplay();
  }

  /* ---------- rendering ---------- */

  /* One message at a time, most important first. The slot keeps its height,
     so nothing on the card moves when a message appears or disappears. */
  _syncNotice(doorOpen) {
    const fault = this._value("sensor", "fault");
    const faulty = fault !== undefined && !NO_FAULT.includes(String(fault).toLowerCase());
    const messages = {
      fault: faulty && `${T.fault} · ${T.code} ${fault}`,
      turn: this._value("sensor", "turn_reminder") === "Need Turn Over" && T.turn,
      door: doorOpen && T.door,
    };

    const { notice, noticeText } = this._els;
    const kind = NOTICE_PRIORITY.find((k) => messages[k]);
    notice.classList.toggle("show", Boolean(kind));
    if (!kind) return; // keep the old text while it fades out
    notice.dataset.kind = kind;
    if (noticeText.textContent !== messages[kind]) noticeText.textContent = messages[kind];
  }

  _syncModeStrip(active) {
    const strip = this._els.modes;
    const mode = this._mode;
    const options = this._options("cook_mode");
    const signature = JSON.stringify(options);
    const rebuilt = signature !== this._modeOptionsSig;
    const scrollLeft = rebuilt ? strip.scrollLeft : 0;

    if (rebuilt) {
      this._modeOptionsSig = signature;
      strip.innerHTML = options.map((o) => `
        <button class="mode" data-a="mode" data-v="${escapeHtml(o)}" type="button">
          <ha-icon icon="${MODE_ICON[o] || "mdi:circle-outline"}"></ha-icon>${escapeHtml(o)}
        </button>`).join("");
    }

    strip.querySelectorAll(".mode").forEach((el) => {
      const on = el.dataset.v === mode;
      el.classList.toggle("on", on);
      el.classList.toggle("locked-while-cooking", active);
      el.setAttribute("aria-pressed", String(on));
    });

    const reveal = () => {
      if (this._pendingModeReveal !== mode) return;
      this._pendingModeReveal = null;
      cancelAnimationFrame(this._revealFrame);
      this._revealFrame = requestAnimationFrame(() => this._ensureModeVisible(mode));
    };

    if (!rebuilt) {
      reveal();
      return;
    }
    // New buttons need a frame for layout before scrolling.
    requestAnimationFrame(() => {
      strip.scrollLeft = Math.min(scrollLeft, Math.max(0, strip.scrollWidth - strip.clientWidth));
      reveal();
    });
  }

  _ensureModeVisible(mode) {
    const strip = this._els?.modes;
    const button = strip && [...strip.querySelectorAll(".mode")].find((el) => el.dataset.v === mode);
    if (!button) return;

    const stripRect = strip.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const style = getComputedStyle(strip);
    const visibleLeft = stripRect.left + (parseFloat(style.paddingLeft) || 0);
    const visibleRight = stripRect.right - (parseFloat(style.paddingRight) || 0);
    const current = strip.scrollLeft;

    let target = current;
    if (buttonRect.left < visibleLeft) target += buttonRect.left - visibleLeft;
    else if (buttonRect.right > visibleRight) target += buttonRect.right - visibleRight;
    target = clamp(target, 0, Math.max(0, strip.scrollWidth - strip.clientWidth));
    if (Math.abs(target - current) < 1) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left: target, behavior: reducedMotion ? "auto" : "smooth" });
  }

  /* Everything the panel depends on; it is rebuilt only when this changes. */
  _panelModel(active) {
    const mode = this._mode;
    // Quick Start: the time wheel works only while cooking (or paused).
    const quickLive = mode === QUICK && active && this._value("number", "target_time") !== undefined;
    const model = { mode, active, quickLive };

    if (mode === "Microwave") model.heat = this._optimistic("heat_level", this._value("select", "heat_level"));
    if (mode === QUICK || mode === "Microwave") model.heats = this._options("heat_level");
    if (mode === QUICK || TIME_MODES.includes(mode)) model.time = this._limits("target_time", 10, 3600, 1);
    if (mode === "Defrost By Weight") {
      const confirmed = this._value("select", "cook_mode") === mode && this._isAvailable("number", "cooking_weight");
      const fallback = { min: 100, max: 1500, step: 100 };
      model.grams = confirmed ? this._limits("cooking_weight", fallback.min, fallback.max, fallback.step) : fallback;
    }
    if (mode === "Recipe") {
      model.menus = this._options("menu_order");
      const real = this._value("select", "menu_order");
      model.menu = this._optimistic("menu_order", real);
      // The integration exposes exactly one of the two numbers for a recipe.
      const param = model.menu && model.menu === real
        && ["cooking_weight", "target_cooking_measure"].find((k) => this._isAvailable("number", k));      if (param) {
        model.param = param;
        model.choices = this._values(this._limits(param, 1, 1, 1));
        model.choice = Number(this._optimistic(param, this._value("number", param)));
      }
    }
    return model;
  }

  _syncPanel(active) {
    const model = this._panelModel(active);
    const signature = JSON.stringify(model);
    const rebuilt = signature !== this._panelSig;
    if (rebuilt) {
      this._panelSig = signature;
      clearTimeout(this._wheelTimer);
      this._wheelHeld = false;
      this._wheelDrag = null;
      this._els.panel.innerHTML = this._panelHtml(model);
    }
    this._syncWheel(rebuilt);
  }

  _panelHtml(model) {
    const { mode } = model;
    if (mode === QUICK) {
      const levels = model.heats.length ? model.heats : ["High"];
      const high = levels.includes("High") ? "High" : levels[levels.length - 1];
      return this._timeWheelHtml(model.time, !model.quickLive) + this._powerHtml(levels, high, true);
    }

    let html = "";
    if (model.time) html += this._timeWheelHtml(model.time, false);
    if (model.grams) html += this._weightWheelHtml(model.grams);
    if (mode === "Microwave") html += this._powerHtml(model.heats, model.heat, false);
    if (mode === "Recipe") html += this._recipeHtml(model);
    return html;
  }

  _powerHtml(options, current, fixed) {
    const index = options.indexOf(current);
    const buttons = options.map((o, i) => {
      const name = escapeHtml(o);
      const action = fixed ? "disabled" : `data-a="heat" data-v="${name}"`;
      return `<button class="${i <= index ? "on" : ""}" ${action} title="${name}" type="button"></button>`;
    }).join("");
    return `
      <div class="${fixed ? "full-power" : ""}">
        <div class="cap"><span>${T.power}</span><b>${escapeHtml(current || "—")}</b></div>
        <div class="seg">${buttons}</div>
      </div>`;
  }

  _recipeHtml({ active, menus, menu, param, choices, choice }) {
    const locked = active ? "locked-while-cooking" : "";
    const recipes = menus.map((o) => `
      <button class="${o === menu ? "on" : ""}" data-a="menu" data-v="${escapeHtml(o)}" type="button">
        <span>${MENU_EMOJI[o] || "🍽️"}</span>${escapeHtml(o)}
      </button>`).join("");

    const label = (v) => (param === "target_cooking_measure" ? `${v} ${v === 1 ? "cup" : "cups"}` : `${v} ${T.g}`);
    const amounts = param
      ? `<div class="pills ${locked}">${choices.map((v) => `
          <button class="pill ${v === choice ? "on" : ""}" data-a="recipe-val" data-p="${param}" data-v="${v}" type="button">${label(v)}</button>`).join("")}</div>`
      : `<div class="pills off">${'<button class="pill" type="button">—</button>'.repeat(3)}</div>`;

    return `<div class="menu ${locked}">${recipes}</div>${amounts}`;
  }

  _syncActions(status, offline, cancellable) {
    const { primary, extend, stop, lock } = this._els;
    const setIcon = (button, icon) => button.querySelector("ha-icon").setAttribute("icon", icon);

    setIcon(primary, status === "Busy" ? "mdi:pause" : "mdi:play");
    primary.querySelector("span").textContent = status === "Busy" ? T.pause : status === "Paused" ? T.resume : T.start;
    primary.disabled = offline || Boolean(this._inFlight.primary);

    extend.hidden = this._mode !== QUICK;
    extend.disabled = offline || status !== "Busy" || Boolean(this._inFlight.extend)
      || !this._isAvailable("button", "extend_cooking");

    stop.disabled = offline;
    stop.classList.toggle("danger", cancellable);
    setIcon(stop, status === "Completed" ? "mdi:close" : "mdi:stop");

    const locked = this._isLocked();
    lock.disabled = offline;
    lock.classList.toggle("on", locked);
    setIcon(lock, locked ? "mdi:lock" : "mdi:lock-open-variant");
  }

  /* ---------- appliance display ---------- */

  /* Wall clock of the Home Assistant time zone, 24h like the appliance. */
  _clockText(now) {
    const timeZone = this._hass?.config?.time_zone;
    if (!this._clockFormat || timeZone !== this._clockZone) {
      const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
      this._clockZone = timeZone;
      try {
        this._clockFormat = new Intl.DateTimeFormat("en-GB", { ...options, timeZone });
      } catch {
        this._clockFormat = new Intl.DateTimeFormat("en-GB", options); // unknown time zone
      }
    }
    return this._clockFormat.format(now);
  }

  /* Draws the display and re-arms one timer for the next half-second boundary. */
  _renderDisplay() {
    if (!this._runtime || !this._els) return;

    const { status, active, left, offline } = this._runtime;
    const now = Date.now();
    let phase = now % 1000; // ms since the current second began
    let text = "00:00";
    if (status === "Busy" && this._countdown) {
      // While cooking, "second" means a second of the countdown.
      const remaining = Math.max(0, this._countdown.endAt - now);
      phase = (1000 - (remaining % 1000)) % 1000;
      text = formatTime(Math.ceil(remaining / 1000));
    } else if (active) {
      text = formatTime(left);
    } else if (status === "Idle") {
      text = this._clockText(now);
    }
    if (offline) text = "--:--";

    const { led } = this._els;
    if (led.dataset.text !== text) {
      led.dataset.text = text;
      led.setAttribute("aria-label", text);
      led.innerHTML = segmentSvg(text);
    }
    // Paused and Completed already blink the whole display, so the colon stays lit.
    const steadyColon = offline || status === "Paused" || status === "Completed";
    led.classList.toggle("colon-off", !steadyColon && phase >= 500);

    clearTimeout(this._ticker);
    if (this.isConnected) this._ticker = setTimeout(() => this._renderDisplay(), 500 - (phase % 500) + 5);
  }

  /* ---------- scroll wheels (time: mm:ss, defrost weight: g) ---------- */

  _wheelItems(values) {
    return values.map((v) => `<div class="wi" data-value="${v}">${String(v).padStart(2, "0")}</div>`).join("");
  }

  _timeWheelHtml(limits, off) {
    this._timeLimits = limits;
    const minutes = this._values({ min: Math.floor(limits.min / 60), max: Math.floor(limits.max / 60), step: 1 });
    const style = off ? ' style="scroll-snap-type:none"' : "";
    return `<div class="wheel ${off ? "off" : ""}" data-kind="time" data-ready="0">
      <div class="wcol" data-col="m"${style}>${this._wheelItems(minutes)}</div><span class="wu">min</span>
      <div class="wcol" data-col="s"${style}></div><span class="wu">sec</span></div>`;
  }

  _weightWheelHtml(limits) {
    return `<div class="wheel" data-kind="weight">
      <div class="wcol" data-col="w">${this._wheelItems(this._values(limits))}</div><span class="wu">${T.g}</span></div>`;
  }

  _wheelIndex(column) {
    return clamp(Math.round(column.scrollTop / ROW), 0, Math.max(0, column.children.length - 1));
  }

  _wheelValue(column) {
    return Number(column.children[this._wheelIndex(column)]?.dataset.value);
  }

  /* Scrolls the column to the item closest to the value. */
  _placeWheel(column, value) {
    const values = [...column.children].map((item) => Number(item.dataset.value));
    const index = values.reduce((best, v, i) => (Math.abs(v - value) < Math.abs(values[best] - value) ? i : best), 0);
    if (Math.abs(column.scrollTop - index * ROW) > 1) {
      this._wheelIgnoreUntil = Date.now() + 120; // our own scroll, not the user's
      column.scrollTop = index * ROW;
    }
  }

  /* The seconds range depends on the selected minute. */
  _fillSeconds(wheel, minute) {
    const column = wheel.querySelector('[data-col="s"]');
    const { min, max } = this._timeLimits;
    const from = Math.max(0, min - minute * 60);
    const to = Math.min(59, max - minute * 60);
    const values = range(Math.max(1, to - from + 1), from);
    const signature = values.join(",");
    if (column.dataset.values !== signature) {
      this._wheelIgnoreUntil = Date.now() + 120;
      column.dataset.values = signature;
      column.innerHTML = this._wheelItems(values);
    }
    return column;
  }

  _syncWheel(force) {
    const wheel = this._query(".wheel");
    if (!wheel) return;
    const off = wheel.classList.contains("off");
    // Do not fight the user's finger.
    if (!off && !force && (this._wheelHeld || Date.now() - this._wheelUsedAt < 900)) return;

    if (wheel.dataset.kind === "weight") {
      const grams = Number(this._optimistic("cooking_weight", this._value("number", "cooking_weight")));
      this._placeWheel(wheel.querySelector('[data-col="w"]'), Number.isFinite(grams) ? grams : 0);
      return;
    }

    const raw = off && this._mode === QUICK ? QUICK_DEFAULT_TIME : this._targetTime();
    if (!Number.isFinite(raw)) {
      wheel.dataset.ready = "0";
      return;
    }
    const total = clamp(Math.round(raw), this._timeLimits.min, this._timeLimits.max);
    const minute = Math.floor(total / 60);
    this._placeWheel(wheel.querySelector('[data-col="m"]'), minute);
    this._placeWheel(this._fillSeconds(wheel, minute), total % 60);
    wheel.dataset.ready = "1";
  }

  _scheduleWheelCommit(delay) {
    clearTimeout(this._wheelTimer);
    this._wheelTimer = setTimeout(() => this._commitWheel(), delay);
  }

  _onWheelScroll(e) {
    if (!e.target.classList?.contains("wcol") || Date.now() < this._wheelIgnoreUntil) return;
    this._wheelUsedAt = Date.now();
    this._scheduleWheelCommit(160);
  }

  _onWheelPointerDown(e) {
    const column = e.target.closest(".wcol");
    if (!column) return;
    this._wheelHeld = true;
    if (e.pointerType !== "mouse" || e.button !== 0) return; // touch scrolls natively
    this._wheelDrag = { column, y: e.clientY, top: column.scrollTop, id: e.pointerId };
    column.style.scrollSnapType = "none";
    column.setPointerCapture(e.pointerId);
  }

  _onWheelPointerMove(e) {
    const drag = this._wheelDrag;
    if (drag?.id !== e.pointerId) return;
    drag.column.scrollTop = drag.top - (e.clientY - drag.y);
  }

  _onWheelPointerUp(e) {
    this._wheelHeld = false;
    const drag = this._wheelDrag;
    if (drag?.id !== e.pointerId) return;
    this._wheelDrag = null;
    drag.column.style.scrollSnapType = "";
    drag.column.scrollTo({ top: this._wheelIndex(drag.column) * ROW, behavior: "smooth" });
    this._wheelUsedAt = Date.now();
    this._scheduleWheelCommit(200);
  }

  _commitWheel() {
    const wheel = this._query(".wheel");
    if (!wheel || wheel.classList.contains("off")) return;

    const column = (name) => wheel.querySelector(`[data-col="${name}"]`);
    let key = "cooking_weight";
    let value;
    if (wheel.dataset.kind === "time") {
      key = "target_time";
      const minute = this._wheelValue(column("m"));
      const second = this._wheelValue(column("s"));
      if (!Number.isFinite(minute) || !Number.isFinite(second)) return;
      value = clamp(minute * 60 + second, this._timeLimits.min, this._timeLimits.max);
      this._placeWheel(this._fillSeconds(wheel, Math.floor(value / 60)), value % 60);
    } else {
      value = this._wheelValue(column("w"));
    }

    if (!Number.isFinite(value)) return;
    if (Number(this._optimistic(key, this._value("number", key))) === value) return;
    this._setNumber(key, value);
  }
}

/* ---------- registration ---------- */

if (!customElements.get(TAG)) {
  customElements.define(TAG, ViomiMicrowaveCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG,
    name: "Viomi Microwave Card",
    description: "Control card for the Viomi microwave (viomi_microwave integration)",
    preview: false,
  });
  console.info(`%c VIOMI-MICROWAVE-CARD %c v${VERSION} `, "background:#ff8f3a;color:#17120a", "background:#1d2026;color:#eef0f5");
}