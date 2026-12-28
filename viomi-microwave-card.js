/*!
 * Viomi Microwave Card  v1.6.4
 * Lovelace card for the viomi_microwave integration (viomi.microwave.v1)
 * Single file, photo embedded, no dependencies.
 */
const IMG = "data:image/webp;base64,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";

const T = {
  title: "Viomi Microwave",
  start: "Start", pause: "Pause", resume: "Resume", cancel: "Cancel",
  extend: "+30 sec", locked: "Panel lock", power: "Power", g: "g",
  door: "Door Open", turn: "Time to Flip the Food", fault: "Microwave Error", code: "Code",
};

const MODE_ICON = {
  "Quick Start": "mdi:lightning-bolt",
  "Recipe": "mdi:chef-hat", "Microwave": "mdi:microwave", "Roast": "mdi:grill",
  "Combo 1": "mdi:layers-triple", "Combo 2": "mdi:layers-plus",
  "Defrost By Time": "mdi:snowflake-melt", "Defrost By Weight": "mdi:scale",
};
const MENU_EMOJI = { Potato: "🥔", Pasta: "🍝", Pizza: "🍕", Popcorn: "🍿", Vegetable: "🥦", Beverage: "🥤", Meat: "🥩", Fish: "🐟" };

// Option names as defined by the integration (spec.py). Lists of modes, power
// levels, recipes and all numeric limits are read from the entities at runtime;
// only "which control belongs to which mode" has to live here.
const QUICK = "Quick Start";
const QUICK_DEFAULT_TIME = 30; // integration DEFAULT_TARGET_TIME
const TIME_MODES = ["Microwave", "Roast", "Combo 1", "Combo 2", "Defrost By Time"];
const ROW = 34; // wheel row height, px (keep in sync with CSS .wi)

const BAD = ["unavailable", "unknown", undefined, null, ""];
const ENTITY_ALIASES = {
  left_time: ["left_time", "time_left"],
  door_state: ["door_state", "door"],
  heat_level: ["heat_level", "power_level", "power"],
  menu_order: ["menu_order", "recipe", "menu"],
  target_cooking_measure: ["target_cooking_measure", "beverage_quantity", "quantity"],
};
// Seven-segment digits traced from a close-up of the appliance's own display.
const SEGMENTS = [
  "53,10 67,25 150,26 158,23 174,6 170,2 64,1", // a
  "186,21 164,39 154,117 161,126 178,112 190,31", // b
  "161,152 145,165 135,239 148,254 157,245 169,161", // c
  "16,268 20,272 124,273 134,264 121,250 36,250", // d
  "32,152 16,165 0,247 2,255 26,237 40,166", // e
  "54,21 43,30 27,119 34,127 51,112 66,36", // f
  "40,141 48,150 135,151 149,137 139,127 53,127", // g
];
const DIGITS = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g" };
const PITCH = 297; // digit spacing; the colon sits inside the normal gap
const segmentSvg = (text) => {
  let x = 0;
  const parts = [...text].map((ch) => {
    if (ch === ":") {
      const at = x - PITCH; // digit to the left of the colon
      return `<g class="colon"><circle cx="${at + 248}" cy="86" r="17"/><circle cx="${at + 232}" cy="190" r="17"/></g>`;
    }
    const digit = [...(DIGITS[ch] || "")]
      .map((seg) => `<polygon points="${SEGMENTS["abcdefg".indexOf(seg)]}"/>`)
      .join("");
    const group = `<g transform="translate(${x})">${digit}</g>`;
    x += PITCH;
    return group;
  }).join("");
  return `<svg viewBox="0 0 ${x - PITCH + 191} 275" aria-hidden="true">${parts}</svg>`;
};
const fmt = (s) => {
  s = Math.max(0, Math.round(Number(s) || 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

const CSS = `
:host{display:block}
*{box-sizing:border-box}
button{font-family:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
ha-card{
  --accent:#8a97b3; --h:624px;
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

.head{position:relative;display:flex;align-items:center;justify-content:space-between;padding:16px 20px 0;flex:0 0 auto}
.title{font-size:15px;font-weight:500;letter-spacing:.02em;opacity:.92;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-right:10px}
.chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;padding:5px 12px 5px 10px;border-radius:999px;font-size:12px;font-weight:500;letter-spacing:.02em;
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.10)}
.chip .dot{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 10px var(--accent)}
.busy .chip .dot{animation:blink 1.2s infinite} @keyframes blink{50%{opacity:.3}}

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

.modes{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding:12px 20px 9px;flex:0 0 auto;overscroll-behavior:contain;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;touch-action:pan-x;scroll-behavior:smooth}
.modes::-webkit-scrollbar{display:none}
.modes[data-dragging]{cursor:grabbing;user-select:none;scroll-behavior:auto}
.modes[data-dragging] .mode{cursor:grabbing}
.mode{all:unset;cursor:pointer;flex:0 0 auto;display:flex;align-items:center;gap:6px;min-height:20px;padding:9px 14px;border-radius:999px;font-size:12.5px;white-space:nowrap;
  background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.06);color:rgba(238,240,245,.72);transition:.2s}
.mode ha-icon{--mdc-icon-size:16px}
.mode:hover{background:rgba(255,255,255,.09)}
.mode.on{color:#fff;background:color-mix(in srgb,var(--accent) 22%,transparent);border-color:color-mix(in srgb,var(--accent) 55%,transparent);box-shadow:0 0 18px -6px var(--accent)}
.mode.on ha-icon{color:var(--accent)}

.panel{flex:0 0 172px;height:172px;overflow:hidden;overflow:clip;padding:4px 20px;display:flex;flex-direction:column}
.panel>*+*{margin-top:12px}
.panel>*{flex:0 0 auto}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.val{flex:1;text-align:center;font-size:34px;font-weight:200;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1}
.val small{font-size:12px;font-weight:400;opacity:.5;margin-left:4px;letter-spacing:0}
.rb{all:unset;cursor:pointer;flex:0 0 auto;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:300;
  background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);transition:.15s}
.rb:hover{background:rgba(255,255,255,.12)} .rb:active{transform:scale(.92)}
.pills{display:flex;gap:6px}
.pill{all:unset;cursor:pointer;flex:1 1 0;min-width:0;text-align:center;padding:8px 0;border-radius:999px;font-size:12.5px;background:rgba(255,255,255,.05);border:1px solid transparent;transition:.15s}
.pill:hover{background:rgba(255,255,255,.1)}
.pill.on{color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,transparent);border-color:color-mix(in srgb,var(--accent) 40%,transparent)}
.cap{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;margin-bottom:7px}
.cap b{font-weight:500;letter-spacing:.04em;text-transform:none;opacity:1;color:var(--accent)}
.seg{display:flex;gap:6px}
.seg button{all:unset;cursor:pointer;flex:1;height:30px;position:relative}
.seg button::after{content:"";position:absolute;left:0;right:0;top:9px;height:12px;border-radius:6px;background:rgba(255,255,255,.09);transition:.2s}
.seg button.on::after{background:var(--accent);box-shadow:0 0 10px -2px var(--accent)}
.menu{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:54px;gap:6px}
.menu button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;height:54px;padding:4px 2px;border-radius:14px;font-size:10.5px;
  background:rgba(255,255,255,.045);border:1px solid transparent;transition:.18s}
.menu button span{font-size:20px;line-height:1.1}
.menu button:hover{background:rgba(255,255,255,.09)}
.menu button.on{background:color-mix(in srgb,var(--accent) 20%,transparent);border-color:color-mix(in srgb,var(--accent) 50%,transparent)}
.mini{display:flex;align-items:center;gap:10px;font-size:12.5px}
.mini .rb{width:36px;height:36px;font-size:17px}
.mini b{min-width:14px;text-align:center;font-weight:500;font-size:15px}

.actions{position:relative;z-index:2;display:flex;gap:10px;padding:10px 20px 18px;flex:0 0 auto;min-height:80px;overflow:visible}
.act{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:26px;font-weight:600;font-size:15px;transition:.18s}
.act ha-icon{--mdc-icon-size:21px}
.act.primary{flex:1;color:#17120a;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 85%,#fff),var(--accent));box-shadow:0 10px 26px -10px var(--accent)}
.act.primary:hover{filter:brightness(1.08)} .act:active{transform:scale(.97)}
.act.round{flex:0 0 52px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.act.round.slot-hidden{visibility:hidden;pointer-events:none}
.act.round:hover{background:rgba(255,255,255,.12)}
.act.danger{color:#ff8585}
.act.lock.on{color:var(--accent);background:color-mix(in srgb,var(--accent) 18%,transparent);border-color:color-mix(in srgb,var(--accent) 45%,transparent)}
.offline .panel,.offline .modes{pointer-events:none;opacity:.65}
.mode,.rb,.pill,.seg button,.menu button,.act{box-sizing:border-box}
.menu button{min-width:0;overflow:hidden}
.disabled{display:flex;flex-direction:column;gap:12px;opacity:.34;filter:saturate(.15);pointer-events:none;user-select:none}
.disabled .val,.disabled .cap b{color:inherit}
.disabled .seg button::after{background:rgba(255,255,255,.07);box-shadow:none}
.full-power{pointer-events:none}
.wheel{position:relative;display:flex;justify-content:center;align-items:center;gap:6px;height:102px;flex:0 0 auto;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 30%,#000 70%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 30%,#000 70%,transparent 100%)}
.wheel[data-ready="0"]{visibility:hidden}
.wheel::before{content:"";position:absolute;left:50%;top:34px;height:34px;width:min(240px,calc(100% - 8px));transform:translateX(-50%);border-radius:12px;
  background:color-mix(in srgb,var(--accent) 14%,transparent);border:1px solid color-mix(in srgb,var(--accent) 38%,transparent);pointer-events:none}
.wcol{position:relative;z-index:1;width:64px;height:102px;overflow-y:auto;overflow-x:hidden;padding:34px 0;scroll-snap-type:y mandatory;scrollbar-width:none;
  overscroll-behavior:contain;touch-action:pan-y;cursor:grab;}
.wcol::-webkit-scrollbar{display:none}
.wi{height:34px;line-height:34px;text-align:center;font-size:22px;font-weight:300;font-variant-numeric:tabular-nums;scroll-snap-align:center;user-select:none}
.wu{z-index:1;width:28px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;opacity:.55}
.wheel.off,.pills.off{opacity:.34;filter:saturate(.15);pointer-events:none}
.pills{justify-content:center}
.pill{max-width:104px}
.act.primary{min-width:0;white-space:nowrap;overflow:hidden}
.act.extend{flex:0 0 auto;padding:0 14px;font-size:13px;white-space:nowrap;background:color-mix(in srgb,var(--accent) 18%,transparent);border:1px solid color-mix(in srgb,var(--accent) 45%,transparent)}
.act.extend[hidden]{display:none}
.act:disabled{opacity:.34;cursor:default;filter:saturate(.2);box-shadow:none;transform:none}
.mode,.rb,.seg button,.menu button,.act{
  -webkit-tap-highlight-color:transparent;
  -webkit-appearance:none;
  appearance:none;
  outline:none !important;
}
.mode:focus,.mode:focus-visible,
.rb:focus,.rb:focus-visible,
.seg button:focus,.seg button:focus-visible,
.menu button:focus,.menu button:focus-visible,
.act:focus,.act:focus-visible{
  outline:none !important;
  box-shadow:none !important;
}
.locked-while-cooking{pointer-events:none;opacity:.45}
.mode.on.locked-while-cooking{opacity:1}
`;

class ViomiMicrowaveCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._resetState();
    this._bindRootEvents(); // once: setConfig() may run many times
  }

  _resetState() {
    this._p = null;
    this._built = false;
    this._ov = {};
    this._busy = {};          // service calls in flight
    this._mode = QUICK;       // mode shown by the card
    this._modeKnown = false;  // becomes true after the first online state
    this._lastReal = null;    // last cook_mode reported by the integration
    this._modeHoldUntil = 0;  // ignore integration echoes right after a tap
    this._sawCompleted = false;
    this._completionDismissed = false;
    this._startSync = null;
    this._runtime = null;
    this._sig = "";
    this._modeOptionsSig = "";
    this._pendingModeReveal = null;
    this._modeDrag = null;
    this._wheelIgnore = 0;
    this._wheelUser = 0;
    this._wheelHold = false;
    this._wheelDrag = null;
    this._countdown = null;
  }

  setConfig(config) {
    this._stopTicker();
    clearTimeout(this._wheelT);
    this._config = { ...config };
    this._resetState();
    if (this._hass) this.hass = this._hass;
  }

  connectedCallback() {
    if (this._built) this._renderDynamic();
    // A card built while hidden has no layout, so the wheels need re-positioning.
    if (window.ResizeObserver && !this._resize) {
      this._resize = new ResizeObserver(() => this._built && this._syncWheel(false));
      this._resize.observe(this);
    }
  }

  disconnectedCallback() {
    this._stopTicker();
    clearTimeout(this._wheelT);
    this._resize?.disconnect();
    this._resize = null;
  }

  getCardSize() { return 9; }
  static getStubConfig() { return { type: "custom:viomi-microwave-card" }; }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;

    this._resolve();

    if (!this._p) {
      this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card style="padding:20px;height:auto">Viomi Microwave: entities not found. Set <code>prefix</code> in the card config (e.g. <code>viomi_microwave</code>).</ha-card>`;
      this._built = false;
      this._stopTicker();
      return;
    }

    if (!this._built) this._build();
    this._update();
  }

  /* ---------- entities ---------- */

  _resolve() {
    if (this._p) return;

    const cfgEnt = this._config.entities || {};
    if (this._config.prefix) {
      this._p = this._config.prefix;
      return;
    }

    const st = this._hass.states;
    const configuredHit = [cfgEnt.status, cfgEnt.cook_mode, cfgEnt.start_cook]
      .filter(Boolean)
      .find((entityId) => st[entityId]);
    const match = configuredHit?.match(/^[^.]+\.(.+)_(?:status|cook_mode|start_cook)$/);
    if (match) {
      this._p = match[1];
      return;
    }

    // Extend cooking is unique to this integration, so try it first.
    const keys = Object.keys(st);
    const hit = keys.find((k) => /^button\..+_extend_cooking$/.test(k))
      || keys.find((k) => /^button\..+_start_cook$/.test(k));
    if (hit) this._p = hit.replace(/^button\./, "").replace(/_(extend_cooking|start_cook)$/, "");
    else if (Object.keys(cfgEnt).length) this._p = "_custom";
  }

  _entityIds(domain, key) {
    const explicit = this._config.entities?.[key];
    if (explicit) return [explicit];
    return (ENTITY_ALIASES[key] || [key]).map((alias) => `${domain}.${this._p}_${alias}`);
  }

  _id(domain, key) {
    const ids = this._entityIds(domain, key);
    return ids.find((id) => this._hass?.states?.[id]) || ids[0];
  }

  _s(domain, key) {
    return this._hass.states[this._id(domain, key)];
  }

  _v(domain, key) {
    const s = this._s(domain, key);
    return s && !BAD.includes(s.state) ? s.state : undefined;
  }

  /* A button's state is "unknown" until first pressed, so only "unavailable" counts. */
  _isAvailable(domain, key) {
    const s = this._s(domain, key);
    return Boolean(s) && s.state !== "unavailable";
  }

  _opts(key) {
    return this._s("select", key)?.attributes?.options || [];
  }

  _limits(key, min, max, step) {
    const a = this._s("number", key)?.attributes || {};
    const pick = (v, d) => (Number.isFinite(Number(v)) && v !== null && v !== "" ? Number(v) : d);
    return { min: pick(a.min, min), max: pick(a.max, max), step: pick(a.step, step) || step };
  }

  _values({ min, max, step }) {
    const count = Math.min(100, Math.floor((max - min) / step) + 1);
    return Array.from({ length: Math.max(1, count) }, (_, i) => min + i * step);
  }

  _call(domain, service, data) {
    // notifyOnError = false: only messages from the microwave are shown.
    return Promise.resolve(this._hass.callService(domain, service, data, undefined, false));
  }

  _press(key) {
    return this._call("button", "press", { entity_id: this._id("button", key) });
  }

  _select(key, option) {
    return this._call("select", "select_option", { entity_id: this._id("select", key), option });
  }

  _override(key, val) {
    // Keep the locally selected value visible until Home Assistant confirms it.
    this._ov[key] = { val, until: Date.now() + 10000 };
  }

  _ovGet(key, real) {
    const o = this._ov[key];
    if (!o) return real;

    const a = Number(real), b = Number(o.val);
    const confirmed = Number.isFinite(a) && Number.isFinite(b)
      ? a === b
      : String(real ?? "") === String(o.val ?? "");

    if (!confirmed && Date.now() <= o.until) return o.val;
    delete this._ov[key];
    return real;
  }

  _set(domain, service, key, value, data) {
    this._override(key, value);
    this._update();
    this._call(domain, service, { entity_id: this._id(domain, key), ...data }).catch(() => {
      delete this._ov[key];
      this._update();
    });
  }

  _setNumber(key, value) {
    this._set("number", "set_value", key, value, { value });
  }

  /* ---------- build ---------- */

  $(selector) { return this.shadowRoot.querySelector(selector); }

  _bindRootEvents() {
    const r = this.shadowRoot;
    r.addEventListener("click", (e) => this._onClick(e));
    r.addEventListener("scroll", (e) => this._onWheelScroll(e), true);
    r.addEventListener("pointerdown", (e) => this._onWheelPointerDown(e));
    r.addEventListener("pointermove", (e) => this._onWheelPointerMove(e));
    r.addEventListener("pointerup", (e) => this._onWheelPointerUp(e));
    r.addEventListener("pointercancel", (e) => this._onWheelPointerUp(e));
  }

  _build() {
    const r = this.shadowRoot;
    const h = this._config.height ?? 624;

    r.innerHTML = `
      <style>${CSS}</style>
      <ha-card class="idle" style="--h:${typeof h === "number" ? h + "px" : h}">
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
        <div class="modes"></div>
        <div class="panel"></div>
        <div class="actions">
          <button class="act primary" data-a="primary" type="button"><ha-icon icon="mdi:play"></ha-icon><span>${T.start}</span></button>
          <button class="act extend" data-a="extend" type="button" disabled hidden>${T.extend}</button>
          <button class="act round" data-a="stop" title="${T.cancel}" aria-label="${T.cancel}" type="button"><ha-icon icon="mdi:stop"></ha-icon></button>
          <button class="act round lock" data-a="lock" title="${T.locked}" aria-label="${T.locked}" type="button"><ha-icon icon="mdi:lock-open-variant"></ha-icon></button>
        </div>
      </ha-card>`;

    const modes = this.$(".modes");
    modes.addEventListener("wheel", (e) => this._onModesWheel(e), { passive: false });
    modes.addEventListener("pointerdown", (e) => this._onModesPointerDown(e));
    modes.addEventListener("pointermove", (e) => this._onModesPointerMove(e));
    modes.addEventListener("pointerup", (e) => this._onModesPointerUp(e));
    modes.addEventListener("pointercancel", (e) => this._onModesPointerUp(e));

    this._built = true;
    this._sig = "";
    this._modeOptionsSig = "";
  }

  _onModesWheel(e) {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    const next = Math.max(0, Math.min(max, el.scrollLeft + e.deltaY));
    if (next === el.scrollLeft) return;
    e.preventDefault();
    el.scrollLeft = next;
  }

  _onModesPointerDown(e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    if (el.scrollWidth <= el.clientWidth) return;
    this._modeDrag = { pointerId: e.pointerId, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  }

  _onModesPointerMove(e) {
    const drag = this._modeDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const el = e.currentTarget;
    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < 5) return;
      drag.moved = true;
      el.setPointerCapture?.(e.pointerId);
      el.setAttribute("data-dragging", "");
    }
    e.preventDefault();
    el.scrollLeft = drag.startLeft - dx;
  }

  _onModesPointerUp(e) {
    const drag = this._modeDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const el = e.currentTarget;
    this._modeDrag = null;
    el.removeAttribute("data-dragging");
    if (!drag.moved) return;
    const swallow = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    el.addEventListener("click", swallow, { capture: true, once: true });
    window.setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);
  }

  _syncModeStrip(mode) {
    const strip = this.$?.(".modes");
    if (!strip) return;

    const options = this._opts("cook_mode");
    const optionsSig = JSON.stringify(options);

    if (optionsSig !== this._modeOptionsSig) {
      const previousLeft = strip.scrollLeft;
      strip.innerHTML = this._modesHtml({ mode, options });
      this._modeOptionsSig = optionsSig;

      requestAnimationFrame(() => {
        const max = Math.max(0, strip.scrollWidth - strip.clientWidth);
        strip.scrollLeft = Math.min(previousLeft, max);
        this._syncModeSelection(mode);

        if (this._pendingModeReveal === mode) {
          this._pendingModeReveal = null;
          this._scheduleModeReveal(mode);
        }
      });
    } else {
      this._syncModeSelection(mode);
      if (this._pendingModeReveal === mode) {
        this._pendingModeReveal = null;
        this._scheduleModeReveal(mode);
      }
    }
  }

  _syncModeSelection(mode) {
    const strip = this.$?.(".modes");
    if (!strip) return;
    strip.querySelectorAll(".mode").forEach((el) => {
      const on = el.dataset.v === mode;
      el.classList.toggle("on", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  _scheduleModeReveal(mode) {
    window.cancelAnimationFrame?.(this._modeRevealRaf);
    this._modeRevealRaf = window.requestAnimationFrame(() => this._ensureModeVisible(mode));
  }

  _ensureModeVisible(mode) {
    const strip = this.$?.(".modes");
    if (!strip) return;

    const active = [...strip.querySelectorAll(".mode")].find((el) => el.dataset.v === mode);
    if (!active) return;

    const stripRect = strip.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const styles = getComputedStyle(strip);
    const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
    const paddingRight = Number.parseFloat(styles.paddingRight) || 0;
    const visibleLeft = stripRect.left + paddingLeft;
    const visibleRight = stripRect.right - paddingRight;
    const current = strip.scrollLeft;
    const max = Math.max(0, strip.scrollWidth - strip.clientWidth);

    let target = current;
    if (activeRect.left < visibleLeft) {
      target += activeRect.left - visibleLeft;
    } else if (activeRect.right > visibleRight) {
      target += activeRect.right - visibleRight;
    }

    target = Math.max(0, Math.min(max, target));
    if (Math.abs(target - current) < 1) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({ left: target, behavior: reducedMotion ? "auto" : "smooth" });
  }

  _modesHtml({ mode, options }) {
        return options
      .map((o) => `
        <button class="mode ${o === mode ? "on" : ""}" data-a="mode" data-v="${o}" type="button" aria-selected="${o === mode ? "true" : "false"}">
          <ha-icon icon="${MODE_ICON[o] || "mdi:circle-outline"}"></ha-icon>${o}
        </button>
      `)
      .join("");
  }


  /* ---------- actions ---------- */

  _onClick(e) {
    const el = e.target.closest?.("[data-a]");
    if (!el || el.disabled) return;

    const { a, v } = el.dataset;
    const status = this._runtime?.status;
    const active = Boolean(this._runtime?.active);

    switch (a) {
      case "mode": {
        if (active || v === this._mode) return;
        const previous = this._mode;
        this._mode = v;
        this._modeHoldUntil = Date.now() + 3000;
        this._pendingModeReveal = v;
        this._startSync = null;
        this._override("cook_mode", v);
        this._update();
        this._select("cook_mode", v).catch(() => {
          delete this._ov.cook_mode;
          this._modeHoldUntil = 0;
          this._mode = previous;
          this._update();
        });
        break;
      }

      case "heat":
        if (this._mode !== "Microwave") return;
        this._set("select", "select_option", "heat_level", v, { option: v });
        break;

      case "menu":
        if (active) return;
        delete this._ov.cooking_weight;
        delete this._ov.target_cooking_measure;
        this._set("select", "select_option", "menu_order", v, { option: v });
        break;

      case "recipe-val":
        if (active) return;
        this._setNumber(el.dataset.p, Number(v));
        break;

      case "primary":
        if (status === "Busy") this._run("primary", () => this._press("pause"));
        // In Quick Start the integration disables resume_cook and resumes via start_cook.
        else if (status === "Paused") this._run("primary", () => this._press(this._lastReal === QUICK ? "start_cook" : "resume_cook"));
        else this._start();
        break;

      case "extend":
        delete this._ov.target_time;
        this._run("extend", () => this._press("extend_cooking"));
        break;

      case "stop":
        this._sawCompleted = false;
        this._completionDismissed = true;
        clearTimeout(this._wheelT);
        this._showQuickStart();
        this._ov = {};
        this._startSync = null;
        this._resetCountdown();
        this._run("stop", () => this._press("cancel_cooking"));
        break;

      case "lock": {
        const on = Boolean(this._ovGet("lock", this._s("switch", "physical_controls_locked")?.state === "on"));
        this._override("lock", !on);
        this._update();
        this._call("switch", on ? "turn_off" : "turn_on", {
          entity_id: this._id("switch", "physical_controls_locked"),
        }).catch(() => {
          delete this._ov.lock;
          this._update();
        });
        break;
      }
    }
  }

  /* One request at a time per button: protects against double taps. */
  _run(name, job) {
    if (this._busy[name]) return;
    this._busy[name] = true;
    this._update();
    job()
      .catch(() => { this._startSync = null; })
      .finally(() => {
        this._busy[name] = false;
        if (this._built) this._update();
      });
  }

  _start() {
    const previousLeft = Number(this._v("sensor", "left_time"));
    const target = Number(this._ovGet("target_time", this._v("number", "target_time")));
    this._completionDismissed = false;
    this._startSync = {
      previousLeft: Number.isFinite(previousLeft) ? previousLeft : null,
      target: this._mode !== QUICK && Number.isFinite(target) ? target : QUICK_DEFAULT_TIME,
      until: Date.now() + 5000,
    };
    this._resetCountdown();

    this._run("primary", async () => {
      // The card may show Quick Start while the integration still holds another
      // mode (first load, door opened after cooking). Sync it before starting.
      if (this._mode === QUICK && this._v("select", "cook_mode") !== QUICK) {
        this._modeHoldUntil = Date.now() + 3000;
        await this._select("cook_mode", QUICK);
      }
      await this._press("start_cook");
    });
  }

  _showQuickStart() {
    this._mode = QUICK;
    this._modeHoldUntil = Date.now() + 3000;
    this._pendingModeReveal = QUICK;
  }

  /* ---------- state ---------- */

  _syncMode(status, offline, active, doorOpen) {
    if (offline) return;
    const real = this._v("select", "cook_mode") ?? null;
    const held = Date.now() < this._modeHoldUntil;
    this._ovGet("cook_mode", real); // drops the override once confirmed

    if (!this._modeKnown) {
      // First load: Quick Start, unless something is already cooking.
      this._mode = active && real ? real : QUICK;
      this._pendingModeReveal = this._mode;
      this._modeKnown = true;
    } else if (real && !held && !this._ov.cook_mode && (active || real !== this._lastReal)) {
      // Follow the integration (cooking, physical panel, another dashboard).
      if (real !== this._mode) this._pendingModeReveal = real;
      this._mode = real;
    }
    if (!held) this._lastReal = real;
    else if (real === this._mode) this._lastReal = real;

    if (active) {
      this._sawCompleted = false;
      this._completionDismissed = false;
    } else if (status === "Completed" && !this._completionDismissed) {
      this._sawCompleted = true;
    }
    if (this._sawCompleted && doorOpen) {
      this._sawCompleted = false;
      this._completionDismissed = true;
      this._showQuickStart();
    }
  }

  _resetCountdown() {
    this._countdown = null;
  }

  /* Keeps a local deadline so seconds tick evenly despite polling jitter.
     It is moved only when the device value really differs (e.g. +30 sec). */
  _syncCountdown(status, rawLeft) {
    const value = Math.max(0, Number(rawLeft) || 0);
    const now = Date.now();
    const c = this._countdown;
    if (status !== "Busy") {
      this._countdown = null;
    } else if (!c) {
      this._countdown = { value, endAt: now + value * 1000 };
    } else if (value !== c.value) {
      c.value = value;
      if (Math.abs((c.endAt - now) / 1000 - value) > 1.5) c.endAt = now + value * 1000;
    }
  }

  /* Wall clock of the Home Assistant time zone, 24h like the appliance. */
  _clockText(now) {
    const timeZone = this._hass?.config?.time_zone;
    if (timeZone !== this._clockZone || !this._clockFormat) {
      const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
      this._clockZone = timeZone;
      try {
        this._clockFormat = new Intl.DateTimeFormat("en-GB", { ...options, timeZone });
      } catch (err) {
        this._clockFormat = new Intl.DateTimeFormat("en-GB", options);
      }
    }
    return this._clockFormat.format(now);
  }

  /* One timer, woken exactly at the next half-second boundary. */
  _scheduleTick(delay) {
    this._stopTicker();
    if (!this.isConnected) return;
    this._ticker = window.setTimeout(() => this._renderDynamic(), delay);
  }

  _stopTicker() {
    window.clearTimeout(this._ticker);
    this._ticker = null;
  }

  _renderDynamic() {
    if (!this._runtime || !this._built) return;

    const { status, active, rawLeft, offline } = this._runtime;
    const now = Date.now();
    let phase = now % 1000; // ms since the current second began
    let led = "00:00";

    if (status === "Busy" && this._countdown) {
      // While cooking, "second" means a second of the countdown.
      const remaining = Math.max(0, this._countdown.endAt - now);
      phase = (1000 - (remaining % 1000)) % 1000;
      led = fmt(Math.ceil(remaining / 1000));
    } else if (active) {
      led = fmt(rawLeft);
    } else if (status === "Idle") {
      led = this._clockText(now);
    }
    if (offline) led = "--:--";

    const ledEl = this.$(".led");
    if (ledEl.dataset.text !== led) {
      ledEl.dataset.text = led;
      ledEl.setAttribute("aria-label", led);
      ledEl.innerHTML = segmentSvg(led);
    }
    ledEl.classList.toggle("colon-off", !offline && phase >= 500);

    this._scheduleTick(500 - (phase % 500) + 5);
  }

  _update() {
    if (!this._built) return;

    const statusRaw = this._v("sensor", "status");
    const offline = statusRaw === undefined;
    const status = statusRaw || "Idle";
    const active = status === "Busy" || status === "Paused";
    const door = String(this._v("sensor", "door_state") || "").toLowerCase();
    const doorOpen = door === "open" || door === "1";

    this._syncMode(status, offline, active, doorOpen);
    const mode = this._mode;
    const completedLatched = this._sawCompleted && !doorOpen && !this._completionDismissed;
    const visualStatus = (status === "Completed" && !this._completionDismissed) || completedLatched
      ? "Completed"
      : status;

    const left = Number(this._v("sensor", "left_time"));
    const target = Number(this._ovGet("target_time", this._v("number", "target_time")));

    const sync = this._startSync;
    if (sync && (Date.now() > sync.until || (active && Number.isFinite(left) && left !== sync.previousLeft))) {
      this._startSync = null;
    }
    const effectiveLeft = active && this._startSync
      ? this._startSync.target
      : Number.isFinite(left) ? Math.max(0, left) : 0;

    this._runtime = { status: visualStatus, active, rawLeft: effectiveLeft, offline };
    this._syncCountdown(status, effectiveLeft);

    const card = this.$("ha-card");
    card.classList.remove("idle", "busy", "paused", "completed", "offline", "dooropen");
    card.classList.add(visualStatus.toLowerCase());
    card.classList.toggle("offline", offline);
    card.classList.toggle("dooropen", doorOpen);

    this.$(".title").textContent = this._config.name || T.title;
    this.$(".chip-t").textContent = offline ? "—" : visualStatus;

    const fault = this._v("sensor", "fault");
    const faulty = fault !== undefined && !["0", "none", "no_fault", "off"].includes(String(fault).toLowerCase());
    this._syncNotice({
      fault: faulty && `${T.fault} · ${T.code} ${fault}`,
      turn: this._v("sensor", "turn_reminder") === "Need Turn Over" && T.turn,
      door: doorOpen && T.door,
    });

    this._syncModeStrip(mode);
    this.shadowRoot.querySelectorAll(".mode").forEach((el) => el.classList.toggle("locked-while-cooking", active));
    this._syncPanel(mode, active);
    this._syncActions(visualStatus, offline, active || completedLatched);
    this._renderDynamic();

  }

  _syncPanel(mode, active) {
    // Quick Start: the time wheel works only while cooking (or paused).
    const quickLive = mode === QUICK && active && this._v("number", "target_time") !== undefined;
    const m = { mode, active, quickLive };

    if (mode === "Microwave") {
      m.heat = this._ovGet("heat_level", this._v("select", "heat_level"));
    }
    if (mode === QUICK || mode === "Microwave") m.heats = this._opts("heat_level");
    if (mode === QUICK || TIME_MODES.includes(mode)) {
      m.time = this._limits("target_time", 10, 3600, 1);
    }
    if (mode === "Defrost By Weight") {
      const confirmed = this._v("select", "cook_mode") === mode && this._isAvailable("number", "cooking_weight");
      m.grams = confirmed ? this._limits("cooking_weight", 100, 1500, 100) : { min: 100, max: 1500, step: 100 };
    }
    if (mode === "Recipe") {
      m.menus = this._opts("menu_order");
      const real = this._v("select", "menu_order");
      m.menu = this._ovGet("menu_order", real);
      // The integration exposes exactly one of the two numbers for a recipe.
      if (m.menu && m.menu === real) {
        const key = ["cooking_weight", "target_cooking_measure"].find((k) => this._isAvailable("number", k));
        if (key) {
          m.param = key;
          m.choices = this._values(this._limits(key, 1, 1, 1));
          m.choice = Number(this._ovGet(key, this._v("number", key)));
        }
      }
    }

    const sig = JSON.stringify(m);
    const rebuilt = sig !== this._sig;
    if (rebuilt) {
      this._sig = sig;
      clearTimeout(this._wheelT);
      this._wheelHold = false;
      this._wheelDrag = null;
      this.$(".panel").innerHTML = this._panelHtml(m);
    }
    this._syncWheel(rebuilt);
  }

  /* One message at a time, most important first. The slot keeps its height,
     so nothing on the card moves when a message appears or disappears. */
  _syncNotice(messages) {
    const box = this.$(".notice");
    const kind = ["fault", "turn", "door"].find((k) => messages[k]);
    box.classList.toggle("show", Boolean(kind));
    if (!kind) return; // keep the old text while it fades out
    box.dataset.kind = kind;
    const text = box.querySelector("span");
    if (text.textContent !== messages[kind]) text.textContent = messages[kind];
  }

  _syncActions(status, offline, active) {
    const primary = this.$('[data-a="primary"]');
    const extend = this.$('[data-a="extend"]');
    const stop = this.$('[data-a="stop"]');
    const lock = this.$('[data-a="lock"]');

    const label = status === "Busy" ? T.pause : status === "Paused" ? T.resume : T.start;
    primary.querySelector("ha-icon").setAttribute("icon", status === "Busy" ? "mdi:pause" : "mdi:play");
    primary.querySelector("span").textContent = label;
    primary.disabled = offline || Boolean(this._busy.primary);

    extend.hidden = this._mode !== QUICK;
    extend.disabled = offline || status !== "Busy" || Boolean(this._busy.extend)
      || !this._isAvailable("button", "extend_cooking");

    stop.disabled = offline;
    stop.classList.toggle("danger", active);
    stop.querySelector("ha-icon").setAttribute("icon", status === "Completed" ? "mdi:close" : "mdi:stop");

    const locked = Boolean(this._ovGet("lock", this._s("switch", "physical_controls_locked")?.state === "on"));
    lock.disabled = offline;
    lock.classList.toggle("on", locked);
    lock.querySelector("ha-icon").setAttribute("icon", `mdi:lock${locked ? "" : "-open-variant"}`);
  }

  /* ---------- scroll wheels (time: mm:ss, defrost weight: g) ---------- */

  _wheelItems(values) {
    return values.map((v) => `<div class="wi" data-value="${v}">${String(v).padStart(2, "0")}</div>`).join("");
  }

  _timeSecondValues(minute, { min, max }) {
    const from = Math.max(0, min - minute * 60);
    const to = Math.min(59, max - minute * 60);
    return Array.from({ length: Math.max(1, to - from + 1) }, (_, i) => from + i);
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

  _wheelIdx(col) {
    return Math.max(0, Math.min(col.children.length - 1, Math.round(col.scrollTop / ROW)));
  }

  _wheelValue(col) {
    return Number(col.children[this._wheelIdx(col)]?.dataset.value);
  }

  _place(col, value) {
    const values = [...col.children].map((c) => Number(c.dataset.value));
    const index = values.reduce((best, v, i) => (Math.abs(v - value) < Math.abs(values[best] - value) ? i : best), 0);
    if (Math.abs(col.scrollTop - index * ROW) > 1) {
      this._wheelIgnore = Date.now() + 120;
      col.scrollTop = index * ROW;
    }
  }

  _fillSeconds(box, minute) {
    const col = box.querySelector('[data-col="s"]');
    const values = this._timeSecondValues(minute, this._timeLimits);
    const key = values.join(",");
    if (col.dataset.values !== key) {
      this._wheelIgnore = Date.now() + 120;
      col.dataset.values = key;
      col.innerHTML = this._wheelItems(values);
    }
    return col;
  }

  _syncWheel(force = false) {
    const box = this.$(".wheel");
    if (!box) return;
    const off = box.classList.contains("off");
    if (!off && !force && (this._wheelHold || Date.now() - this._wheelUser < 900)) return;

    if (box.dataset.kind === "weight") {
      const raw = Number(this._ovGet("cooking_weight", this._v("number", "cooking_weight")));
      this._place(box.querySelector('[data-col="w"]'), Number.isFinite(raw) ? raw : 0);
      return;
    }

    const raw = off && this._mode === QUICK
      ? QUICK_DEFAULT_TIME
      : Number(this._ovGet("target_time", this._v("number", "target_time")));
    if (!Number.isFinite(raw)) {
      box.dataset.ready = "0";
      return;
    }
    const { min, max } = this._timeLimits;
    const total = Math.min(max, Math.max(min, Math.round(raw)));
    const minute = Math.floor(total / 60);
    this._place(box.querySelector('[data-col="m"]'), minute);
    this._place(this._fillSeconds(box, minute), total % 60);
    box.dataset.ready = "1";
  }

  _onWheelScroll(e) {
    if (!e.target?.classList?.contains("wcol")) return;
    if (Date.now() < this._wheelIgnore) return;
    this._wheelUser = Date.now();
    clearTimeout(this._wheelT);
    this._wheelT = setTimeout(() => this._wheelCommit(), 160);
  }

  _onWheelPointerDown(e) {
    const col = e.target?.closest?.(".wcol");
    if (!col) return;
    this._wheelHold = true;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    this._wheelDrag = { col, y: e.clientY, top: col.scrollTop, id: e.pointerId };
    col.style.scrollSnapType = "none";
    col.setPointerCapture?.(e.pointerId);
  }

  _onWheelPointerMove(e) {
    const d = this._wheelDrag;
    if (!d || d.id !== e.pointerId) return;
    d.col.scrollTop = d.top - (e.clientY - d.y);
  }

  _onWheelPointerUp(e) {
    this._wheelHold = false;
    const d = this._wheelDrag;
    if (!d || d.id !== e.pointerId) return;
    this._wheelDrag = null;
    d.col.style.scrollSnapType = "";
    d.col.scrollTo?.({ top: this._wheelIdx(d.col) * ROW, behavior: "smooth" });
    this._wheelUser = Date.now();
    clearTimeout(this._wheelT);
    this._wheelT = setTimeout(() => this._wheelCommit(), 200);
  }

  _wheelCommit() {
    const box = this.$(".wheel");
    if (!box || box.classList.contains("off")) return;

    let key = "cooking_weight";
    let value;
    if (box.dataset.kind === "time") {
      key = "target_time";
      const minuteCol = box.querySelector('[data-col="m"]');
      const minute = this._wheelValue(minuteCol);
      const second = this._wheelValue(box.querySelector('[data-col="s"]'));
      if (!Number.isFinite(minute) || !Number.isFinite(second)) return;
      const { min, max } = this._timeLimits;
      value = Math.min(max, Math.max(min, minute * 60 + second));
      this._place(this._fillSeconds(box, Math.floor(value / 60)), value % 60);
    } else {
      value = this._wheelValue(box.querySelector('[data-col="w"]'));
    }

    if (!Number.isFinite(value)) return;
    if (Number(this._ovGet(key, this._v("number", key))) === value) return;
    this._setNumber(key, value);
  }

  /* ---------- panel ---------- */

  _powerHtml(options, current, fixed) {
    const index = options.indexOf(current);
    return `
      <div class="${fixed ? "full-power" : ""}">
        <div class="cap"><span>${T.power}</span><b>${current || "—"}</b></div>
        <div class="seg">
          ${options.map((o, i) => `<button class="${i <= index ? "on" : ""}" ${fixed ? "disabled" : `data-a="heat" data-v="${o}"`} title="${o}" type="button"></button>`).join("")}
        </div>
      </div>`;
  }

  _panelHtml(m) {
    if (m.mode === QUICK) {
      const levels = m.heats.length ? m.heats : ["High"];
      const high = levels.includes("High") ? "High" : levels[levels.length - 1];
      return this._timeWheelHtml(m.time, !m.quickLive) + this._powerHtml(levels, high, true);
    }

    let h = "";
    if (m.time) h += this._timeWheelHtml(m.time, false);
    if (m.grams) h += this._weightWheelHtml(m.grams);
    if (m.mode === "Microwave") h += this._powerHtml(m.heats, m.heat, false);

    if (m.mode === "Recipe") {
      const locked = m.active ? "locked-while-cooking" : "";
      h += `
        <div class="menu ${locked}">
          ${m.menus.map((o) => `
            <button class="${o === m.menu ? "on" : ""}" data-a="menu" data-v="${o}" type="button">
              <span>${MENU_EMOJI[o] || "🍽️"}</span>${o}
            </button>`).join("")}
        </div>`;
      h += m.param
        ? `<div class="pills ${locked}">${m.choices.map((v) => `
            <button class="pill ${v === m.choice ? "on" : ""}" data-a="recipe-val" data-p="${m.param}" data-v="${v}" type="button">
              ${m.param === "target_cooking_measure" ? `${v} ${v === 1 ? "cup" : "cups"}` : `${v} ${T.g}`}
            </button>`).join("")}</div>`
        : `<div class="pills off">${[1, 2, 3].map(() => `<button class="pill" type="button">—</button>`).join("")}</div>`;
    }
    return h;
  }
}

if (!customElements.get("viomi-microwave-card")) customElements.define("viomi-microwave-card", ViomiMicrowaveCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "viomi-microwave-card",
  name: "Viomi Microwave Card",
  description: "Control card for the Viomi microwave (viomi_microwave integration)",
  preview: false,
});