/*! Tekhyat N11 — Full Gamepad / Controller Support Engine */

const BINDINGS_KEY = 'tekhyat.gp.bindings';
const DEADZONE_VALUES = { '0.06': 0.06, '0.10': 0.1, '0.15': 0.15, '0.20': 0.2 };
const SENS_VALUES = {
  soft: { exp: 1.85, rate: 0.88 },
  normal: { exp: 1.45, rate: 1.0 },
  sharp: { exp: 1.12, rate: 1.18 },
};
const RUMBLE_SCALE = { strong: 1.0, medium: 0.55, off: 0 };

export const GP_SETTINGS = [
  {
    id: 'gpLayout',
    ar: 'أيقونات اليد',
    fr: 'Icônes manette',
    def: 'auto',
    options: [
      { id: 'auto', ar: 'تلقائي', fr: 'Auto', tip: 'تتبدل وحدها حسب اليد (Xbox / PS) · Détection automatique Xbox / PlayStation' },
      { id: 'xbox', ar: 'Xbox', fr: 'Xbox', tip: 'أزرار A B X Y و LT RT · Boutons Xbox (A, B, X, Y, LB, RB)' },
      { id: 'ps', ar: 'PlayStation', fr: 'PS', tip: 'أزرار ✕ ○ □ △ و L1 R1 · Boutons PlayStation (✕, ○, □, △)' },
      { id: 'pc', ar: 'عادية', fr: 'PC', tip: 'أرقام 1 2 3 4 للـ USB العادية · Manette USB générique (1, 2, 3, 4)' },
    ],
  },
  {
    id: 'gpPreset',
    ar: 'نمط الأزرار',
    fr: 'Style touches',
    def: 'standard',
    options: [
      { id: 'standard', ar: 'عادي', fr: 'Gâchettes', tip: 'السرعة في RT/R2 والفران في LT/L2 · Accélérer RT/R2, Freiner LT/L2' },
      { id: 'arcade', ar: 'كلاسيك', fr: 'Classique', tip: 'السرعة في A/✕ والفران في X/□ بحال بلايستيشن · Gaz A/✕, Frein X/□' },
      { id: 'custom', ar: 'مخصص', fr: 'Perso', tip: 'تعديلاتك الخاصة للأزرار · Tes touches personnalisées' },
    ],
  },
  {
    id: 'gpDeadzone',
    ar: 'منطقة الميت',
    fr: 'Zone morte',
    def: '0.10',
    options: [
      { id: '0.06', ar: '6%', fr: 'Précis', tip: 'لليد الجديدة بلا ارتعاش · Stick neuf sans dérive' },
      { id: '0.10', ar: '10%', fr: 'Normal', tip: 'متوازن لأغلب أيادي التحكم · Équilibré (recommandé)' },
      { id: '0.15', ar: '15%', fr: 'Large', tip: 'يمنع انحراف الأنالوج الخفيف · Corrige un léger drift du stick' },
      { id: '0.20', ar: '20%', fr: 'Max', tip: 'لليد القديمة لي كيميل فيها الستيك · Stick usé avec fort drift' },
    ],
  },
  {
    id: 'gpSens',
    ar: 'حساسية الفولون',
    fr: 'Sensibilité',
    def: 'normal',
    options: [
      { id: 'soft', ar: 'ناعم', fr: 'Souple', tip: 'توجيه هادئ في السرعات العالية · Direction douce à haute vitesse' },
      { id: 'normal', ar: 'عادي', fr: 'Normal', tip: 'استجابة متوازنة للتخياط · Réponse équilibrée' },
      { id: 'sharp', ar: 'سريع', fr: 'Réactif', tip: 'ردة فعل سريعة بزاف · Virages très vifs' },
    ],
  },
  {
    id: 'gpDpadSteer',
    ar: 'الأسهم للدوران',
    fr: 'D-Pad volant',
    def: 'on',
    options: [
      { id: 'on', ar: 'نعم', fr: 'Oui', tip: 'تقدر تدور بالأسهم ← → والأنالوج · Tourner aussi avec la croix ← →' },
      { id: 'off', ar: 'لا', fr: 'Non', tip: 'الستيك فقط للدوران · Stick gauche uniquement' },
    ],
  },
  {
    id: 'gpRumble',
    ar: 'الاهتزاز',
    fr: 'Vibrations',
    def: 'strong',
    options: [
      { id: 'strong', ar: 'قوي', fr: 'Fort', tip: 'اهتزاز كامل في الحفر والتخياط والحوادث · Retour complet' },
      { id: 'medium', ar: 'متوسط', fr: 'Moyen', tip: 'اهتزاز خفيف ومريح · Retour modéré' },
      { id: 'off', ar: 'مغلق', fr: 'Off', tip: 'بلا اهتزاز · Aucune vibration' },
    ],
  },
];

export const ACTION_META = [
  { id: 'throttle', ar: 'عطيها (الأكسيلير)', fr: 'Accélérer', group: 'drive' },
  { id: 'brake', ar: 'فراني (الفران)', fr: 'Freiner', group: 'drive' },
  { id: 'steerLeft', ar: 'دور يسار', fr: 'Tourner à gauche', group: 'drive' },
  { id: 'steerRight', ar: 'دور يمين', fr: 'Tourner à droite', group: 'drive' },
  { id: 'handbrake', ar: 'فران ا مان', fr: 'Frein à main', group: 'drive' },
  { id: 'horn', ar: 'كلاكسون', fr: 'Klaxon', group: 'drive' },
  { id: 'flash', ar: 'سينيال (الضو)', fr: 'Appel de phares', group: 'drive' },
  { id: 'myhorn', ar: 'كلاكسونك الخاص', fr: 'Mon klaxon', group: 'drive' },
  { id: 'camera', ar: 'بدّل الكاميرا', fr: 'Caméra', group: 'drive' },
  { id: 'hazard', ar: 'الوارنينغ (صحيت)', fr: 'Warnings', group: 'drive' },
  { id: 'lookBack', ar: 'شوف اللور', fr: 'Regarder derrière', group: 'drive' },
  { id: 'radio', ar: 'الراديو', fr: 'Radio', group: 'extra' },
  { id: 'mute', ar: 'كتم الصوت', fr: 'Couper le son', group: 'extra' },
  { id: 'map', ar: 'الكارطة (الخريطة)', fr: 'Carte', group: 'extra' },
  { id: 'photo', ar: 'مود تصويرة', fr: 'Mode Photo', group: 'extra' },
  { id: 'pause', ar: 'توقف / قائمة', fr: 'Pause', group: 'extra' },
  { id: 'restart', ar: 'عاود من الأول', fr: 'Recommencer', group: 'extra' },
];

export const PRESET_BINDINGS = {
  standard: {
    throttle: { type: 'btn', index: 7 },
    brake: { type: 'btn', index: 6 },
    steerLeft: { type: 'axis', index: 0, dir: -1 },
    steerRight: { type: 'axis', index: 0, dir: 1 },
    handbrake: { type: 'btn', index: 0 },
    horn: { type: 'btn', index: 1 },
    flash: { type: 'btn', index: 5 },
    myhorn: { type: 'btn', index: 2 },
    camera: { type: 'btn', index: 3 },
    hazard: { type: 'btn', index: 4 },
    lookBack: { type: 'btn', index: 11 },
    radio: { type: 'btn', index: 12 },
    mute: { type: 'btn', index: 13 },
    map: { type: 'btn', index: 8 },
    photo: { type: 'btn', index: 10 },
    pause: { type: 'btn', index: 9 },
    restart: null,
  },
  arcade: {
    throttle: { type: 'btn', index: 0 },
    brake: { type: 'btn', index: 2 },
    steerLeft: { type: 'axis', index: 0, dir: -1 },
    steerRight: { type: 'axis', index: 0, dir: 1 },
    handbrake: { type: 'btn', index: 1 },
    horn: { type: 'btn', index: 6 },
    flash: { type: 'btn', index: 7 },
    myhorn: { type: 'btn', index: 5 },
    camera: { type: 'btn', index: 3 },
    hazard: { type: 'btn', index: 4 },
    lookBack: { type: 'btn', index: 11 },
    radio: { type: 'btn', index: 12 },
    mute: { type: 'btn', index: 13 },
    map: { type: 'btn', index: 8 },
    photo: { type: 'btn', index: 10 },
    pause: { type: 'btn', index: 9 },
    restart: null,
  },
};

const LABELS = {
  xbox: {
    0: 'A', 1: 'B', 2: 'X', 3: 'Y',
    4: 'LB', 5: 'RB', 6: 'LT', 7: 'RT',
    8: 'View', 9: 'Menu', 10: 'LS', 11: 'RS',
    12: '↑', 13: '↓', 14: '←', 15: '→', 16: 'Xbox',
  },
  ps: {
    0: '✕', 1: '○', 2: '□', 3: '△',
    4: 'L1', 5: 'R1', 6: 'L2', 7: 'R2',
    8: 'Share', 9: 'Options', 10: 'L3', 11: 'R3',
    12: '↑', 13: '↓', 14: '←', 15: '→', 16: 'PS',
  },
  pc: {
    0: '1', 1: '2', 2: '3', 3: '4',
    4: 'L1', 5: 'R1', 6: 'L2', 7: 'R2',
    8: 'Select', 9: 'Start', 10: 'L3', 11: 'R3',
    12: '↑', 13: '↓', 14: '←', 15: '→', 16: 'Home',
  },
};

const BTN_TONE = {
  0: 'a', 1: 'b', 2: 'x', 3: 'y',
  4: 'bumper', 5: 'bumper', 6: 'trigger', 7: 'trigger',
  8: 'meta', 9: 'meta', 10: 'stick', 11: 'stick',
  12: 'dpad', 13: 'dpad', 14: 'dpad', 15: 'dpad',
};

export function detectStyleFromId(id) {
  const s = String(id || '').toLowerCase();
  if (/045e|xbox|xinput|x-box|microsoft/.test(s)) return 'xbox';
  if (/054c|sony|dualshock|dualsense|playstation|\bps[345]\b|wireless controller/.test(s)) return 'ps';
  if (/generic|usb joystick|twin usb|dragonrise|microntek|0079|0810/.test(s)) return 'pc';
  return 'xbox';
}

/**
 * Decode Chromium Windows DirectInput POV hat on axis 9 (when centered > 1.2).
 * Angles go clockwise from -1.0 (Up) through +1.0 (Up-Left).
 */
export function decodePovHat(ax) {
  if (typeof ax !== 'number' || !Number.isFinite(ax) || Math.abs(ax) > 1.15) {
    return { up: false, down: false, left: false, right: false };
  }
  const near = (target) => Math.abs(ax - target) < 0.16;
  return {
    up: near(-1.0) || near(-0.714) || near(1.0),
    right: near(-0.714) || near(-0.429) || near(-0.143),
    down: near(-0.143) || near(0.143) || near(0.429),
    left: near(0.429) || near(0.714) || near(1.0),
  };
}

export function normalizeGamepad(gp) {
  if (!gp || !gp.connected) return null;
  const axes = gp.axes ? Array.from(gp.axes) : [];
  const rawBtns = gp.buttons ? Array.from(gp.buttons) : [];
  const btn = new Array(Math.max(17, rawBtns.length)).fill(0);
  const pressed = new Array(Math.max(17, rawBtns.length)).fill(false);

  for (let i = 0; i < rawBtns.length; i++) {
    const b = rawBtns[i];
    const v = typeof b === 'number' ? b : Number(b?.value ?? 0);
    const p = typeof b === 'object' ? !!b?.pressed || v > 0.35 : v > 0.35;
    btn[i] = Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0;
    pressed[i] = p;
  }

  // Synthesize D-pad from POV hat axis 9 if standard D-pad buttons are absent/idle
  const hat = axes.length >= 10 ? decodePovHat(axes[9]) : null;
  if (hat) {
    if (hat.up && !pressed[12]) { pressed[12] = true; btn[12] = 1; }
    if (hat.down && !pressed[13]) { pressed[13] = true; btn[13] = 1; }
    if (hat.left && !pressed[14]) { pressed[14] = true; btn[14] = 1; }
    if (hat.right && !pressed[15]) { pressed[15] = true; btn[15] = 1; }
  }

  // Right stick fallback for common DirectInput controllers where RY is on axis 5
  const lx = axes[0] ?? 0;
  const ly = axes[1] ?? 0;
  let rx = axes[2] ?? 0;
  let ry = axes[3] ?? 0;
  if (gp.mapping !== 'standard' && axes.length >= 6 && Math.abs(ry) < 0.05 && Math.abs(axes[5]) > 0.1) {
    ry = axes[5];
  }

  return {
    index: gp.index ?? 0,
    id: gp.id || 'Controller',
    mapping: gp.mapping || 'generic',
    axes,
    lx, ly, rx, ry,
    btn,
    pressed,
    raw: gp,
  };
}

function applyDeadzone(val, dz, exp = 1) {
  const av = Math.abs(val);
  if (av <= dz) return 0;
  const norm = Math.min(1, (av - dz) / Math.max(0.05, 1 - dz));
  return Math.sign(val) * Math.pow(norm, exp);
}

function applyTriggerDeadzone(val) {
  if (val <= 0.04) return 0;
  return Math.min(1, (val - 0.04) / 0.96);
}

function isVisibleElement(el) {
  if (!el || el.disabled) return false;
  if (el.closest('.hide')) return false;
  const cs = getComputedStyle(el);
  if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
  const r = el.getBoundingClientRect();
  return r.width > 2 && r.height > 2;
}

function pickSpatialNeighbor(current, list, dir) {
  if (!list.length) return null;
  if (!current || !list.includes(current)) return list[0];
  const cur = current.getBoundingClientRect();
  const cx = cur.left + cur.width / 2;
  const cy = cur.top + cur.height / 2;

  let best = null;
  let bestScore = Infinity;
  for (const el of list) {
    if (el === current) continue;
    const r = el.getBoundingClientRect();
    const ex = r.left + r.width / 2;
    const ey = r.top + r.height / 2;
    const dx = ex - cx;
    const dy = ey - cy;

    let primary = 0;
    let secondary = 0;
    if (dir === 'up') {
      if (dy >= -4) continue;
      primary = -dy;
      secondary = Math.abs(dx);
    } else if (dir === 'down') {
      if (dy <= 4) continue;
      primary = dy;
      secondary = Math.abs(dx);
    } else if (dir === 'left') {
      if (dx >= -4) continue;
      primary = -dx;
      secondary = Math.abs(dy);
    } else if (dir === 'right') {
      if (dx <= 4) continue;
      primary = dx;
      secondary = Math.abs(dy);
    }

    // Prefer aligned neighbors; allow lateral jump if no direct column/row match
    const aligned = secondary <= (dir === 'up' || dir === 'down' ? Math.max(cur.width, r.width) * 0.9 + 24 : Math.max(cur.height, r.height) * 0.9 + 24);
    const score = primary + secondary * (aligned ? 1.35 : 3.4);
    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }
  return best;
}

export class GamepadEngine {
  game = null;
  hud = null;
  settings = null;
  openingRef = null;
  keysModal = null;
  setsModal = null;

  inputMode = 'keyboard';
  activeIndex = -1;
  connectedId = '';
  connectedMapping = '';
  snap = null;
  prevSnap = null;
  hornPressed = false;
  lookBackHeld = false;

  bindings = { ...PRESET_BINDINGS.standard };
  customBindings = null;

  // UI Focus & Navigation
  focusedEl = null;
  lastScopeKey = '';
  navHold = { dir: null, nextAt: 0 };
  barEl = null;
  lastBarText = '';
  keysMode = 'gamepad';
  keysDom = null;
  setsStatusEl = null;

  // Remap modal
  remapEl = null;
  remapListEl = null;
  remapDiagEl = null;
  remapCaptureAction = null;
  remapCaptureDeadline = 0;
  remapBaselineAxes = [];
  remapStatusEl = null;

  // Haptics
  lastRumbleUntil = 0;
  lastSlipRumble = 0;
  lastShiftCount = 0;

  // State transition lock so held buttons don't re-fire in newly opened state
  rafId = 0;
  lastFrameTime = 0;
  prevModalId = '';

  constructor() {
    this.customBindings = this.loadCustomBindings();
    this.syncBindingsFromPreset('standard');
    this.bindGlobalListeners();
    this.startLoop();
  }

  loadCustomBindings() {
    try {
      const raw = localStorage.getItem(BINDINGS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {}
    return null;
  }

  saveCustomBindings(map) {
    this.customBindings = { ...map };
    try {
      localStorage.setItem(BINDINGS_KEY, JSON.stringify(this.customBindings));
    } catch {}
  }

  syncBindingsFromPreset(preset) {
    if (preset === 'custom' && this.customBindings) {
      this.bindings = { ...PRESET_BINDINGS.standard, ...this.customBindings };
    } else if (preset === 'arcade') {
      this.bindings = { ...PRESET_BINDINGS.arcade };
    } else {
      this.bindings = { ...PRESET_BINDINGS.standard };
    }
    this.refreshDynamicPrompts();
  }

  attachSettings(settings) {
    this.settings = settings;
    settings.watch('gpPreset', (val) => this.syncBindingsFromPreset(val));
    settings.watch('gpLayout', () => this.refreshDynamicPrompts());
    settings.watch('gpDpadSteer', () => this.refreshDynamicPrompts());
  }

  attachHud(hud) {
    this.hud = hud;
    this.ensureBar();
    this.ensureRemapModal();
    this.enhanceEnterModal();
    this.refreshDynamicPrompts();
  }

  enhanceEnterModal() {
    const enter = document.getElementById('enter');
    if (!enter || enter.querySelector('#epaste')) return;
    const row = enter.querySelector('.row');
    const txt = enter.querySelector('#etext');
    if (!row || !txt) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'epaste';
    btn.innerHTML = '<span lang="ar">لصق</span> <small>Coller</small>';
    btn.onclick = async () => {
      btn.blur();
      try {
        const clip = window.tekhyatDesktop?.paste
          ? await window.tekhyatDesktop.paste()
          : await navigator.clipboard.readText();
        if (clip) txt.value = clip.trim();
        else this.hud?.toast('الحافظة فارغة · Presse-papiers vide', 1800);
      } catch {
        this.hud?.toast('انسخ الكود ثم الصقه هنا · Coller impossible ici', 2000);
      }
    };
    row.insertBefore(btn, row.children[1] || null);
  }

  attachGame(game) {
    this.game = game;
  }

  setOpening(opening) {
    this.openingRef = opening;
  }

  getSetting(id, fallback) {
    return this.settings?.get(id) ?? fallback;
  }

  get style() {
    const pref = this.getSetting('gpLayout', 'auto');
    if (pref !== 'auto') return pref;
    return detectStyleFromId(this.connectedId);
  }

  get deadzone() {
    return DEADZONE_VALUES[this.getSetting('gpDeadzone', '0.10')] ?? 0.1;
  }

  get sens() {
    return SENS_VALUES[this.getSetting('gpSens', 'normal')] ?? SENS_VALUES.normal;
  }

  get dpadSteer() {
    return this.getSetting('gpDpadSteer', 'on') !== 'off';
  }

  get rumbleScale() {
    return RUMBLE_SCALE[this.getSetting('gpRumble', 'strong')] ?? 1.0;
  }

  bindGlobalListeners() {
    window.addEventListener('gamepadconnected', (e) => {
      const gp = e.gamepad;
      this.activeIndex = gp.index;
      this.connectedId = gp.id || '';
      this.connectedMapping = gp.mapping || 'generic';
      this.setInputMode('gamepad');
      this.updateSetsStatus();
      const label = this.shortControllerName(gp.id);
      this.hud?.toast(`تم توصيل المنيطا (${label}) · Manette connectée`, 2800);
      this.rumblePulse(0.25, 0.5, 90);
    });

    window.addEventListener('gamepaddisconnected', (e) => {
      if (e.gamepad.index === this.activeIndex) {
        this.activeIndex = -1;
        this.connectedId = '';
        this.connectedMapping = '';
        this.hornPressed = false;
        this.lookBackHeld = false;
        this.snap = null;
        this.prevSnap = null;
        this.updateSetsStatus();
        this.hud?.toast(`تم فصل المنيطا · Manette déconnectée`, 2400);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (this.remapCaptureAction && e.code === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.cancelRemapCapture();
        return;
      }
      if (!e.isTrusted) return;
      this.setInputMode('keyboard');
    }, { capture: true, passive: false });

    window.addEventListener('pointerdown', (e) => {
      if (!e.isTrusted) return;
      this.setInputMode('keyboard');
    }, { capture: true, passive: true });
  }

  shortControllerName(id) {
    const style = detectStyleFromId(id);
    if (style === 'ps') return 'PlayStation';
    if (/xbox|045e/i.test(id || '')) return 'Xbox';
    return (id || 'Manette').replace(/\s*\(.*?\)\s*/g, '').slice(0, 26) || 'Manette';
  }

  setInputMode(mode) {
    const changed = this.inputMode !== mode;
    this.inputMode = mode;
    if (document.body) {
      document.body.dataset.input = mode;
      document.body.dataset.gpStyle = this.style;
    }
    if (mode === 'keyboard') {
      this.clearFocus();
    }
    if (changed) {
      this.refreshDynamicPrompts();
    }
  }

  readBindingValue(snap, binding) {
    if (!snap || !binding) return 0;
    if (binding.type === 'btn') {
      return snap.btn[binding.index] ?? 0;
    }
    if (binding.type === 'axis') {
      const v = snap.axes[binding.index] ?? 0;
      if (binding.rest === -1) {
        return Math.max(0, Math.min(1, (v + 1) * 0.5));
      }
      const d = v * binding.dir;
      return d > 0 ? d : 0;
    }
    if (binding.type === 'hat') {
      const hat = decodePovHat(snap.axes[binding.index ?? 9]);
      return hat[binding.dir] ? 1 : 0;
    }
    return 0;
  }

  readBindingPressed(snap, binding) {
    if (!snap || !binding) return false;
    if (binding.type === 'btn') return !!snap.pressed[binding.index];
    if (binding.type === 'axis') {
      const v = snap.axes[binding.index] ?? 0;
      if (binding.rest === -1) return (v + 1) * 0.5 > 0.4;
      return v * binding.dir > 0.45;
    }
    if (binding.type === 'hat') return !!decodePovHat(snap.axes[binding.index ?? 9])[binding.dir];
    return false;
  }

  justPressed(actionId) {
    const b = this.bindings[actionId];
    if (!b) return false;
    return this.readBindingPressed(this.snap, b) && !this.readBindingPressed(this.prevSnap, b);
  }

  rawJustPressed(btnIdx) {
    return !!this.snap?.pressed[btnIdx] && !this.prevSnap?.pressed[btnIdx];
  }

  getButtonLabel(btnIdx) {
    const st = this.style;
    return LABELS[st]?.[btnIdx] ?? LABELS.pc[btnIdx] ?? `B${btnIdx + 1}`;
  }

  formatBinding(binding, withHtml = false) {
    if (!binding) return withHtml ? `<span class="gp-kbd gp-empty">—</span>` : '—';
    if (binding.type === 'btn') {
      const lbl = this.getButtonLabel(binding.index);
      if (!withHtml) return lbl;
      const tone = BTN_TONE[binding.index] ?? 'meta';
      const st = this.style;
      return `<span class="gp-kbd gp-${st} gp-t-${tone}">${lbl}</span>`;
    }
    if (binding.type === 'axis') {
      const axNames = { 0: 'LS', 1: 'LS', 2: 'RS', 3: 'RS' };
      const arrow = binding.index % 2 === 0
        ? (binding.dir < 0 ? '←' : '→')
        : (binding.dir < 0 ? '↑' : '↓');
      const txt = `${axNames[binding.index] ?? `AX${binding.index}`} ${arrow}`;
      return withHtml ? `<span class="gp-kbd gp-axis">${txt}</span>` : txt;
    }
    if (binding.type === 'hat') {
      const arrows = { up: '↑', down: '↓', left: '←', right: '→' };
      const txt = `D-${arrows[binding.dir] ?? binding.dir}`;
      return withHtml ? `<span class="gp-kbd gp-t-dpad">${txt}</span>` : txt;
    }
    return '';
  }

  badgeForBtn(btnIdx) {
    return this.formatBinding({ type: 'btn', index: btnIdx }, true);
  }

  badgeForAction(actionId) {
    return this.formatBinding(this.bindings[actionId], true);
  }

  textForAction(actionId) {
    return this.formatBinding(this.bindings[actionId], false);
  }

  /**
   * Poll all connected gamepads and keep activeIndex locked onto whichever
   * device the player is actually touching.
   */
  pollRaw() {
    const pads = navigator.getGamepads?.();
    if (!pads) return null;

    let list = [];
    for (let i = 0; i < pads.length; i++) {
      const n = normalizeGamepad(pads[i]);
      if (n) list.push(n);
    }
    if (!list.length) {
      this.hornPressed = false;
      this.lookBackHeld = false;
      this.snap = null;
      this.prevSnap = null;
      if (this.activeIndex !== -1) {
        this.activeIndex = -1;
        this.connectedId = '';
        this.connectedMapping = '';
        this.updateSetsStatus();
      }
      return null;
    }

    // Switch activeIndex if any controller has real user input
    let touched = null;
    for (const p of list) {
      const hasBtn = p.pressed.some(Boolean);
      const hasAxis = Math.abs(p.lx) > 0.25 || Math.abs(p.ly) > 0.25 || Math.abs(p.rx) > 0.25 || Math.abs(p.ry) > 0.25 || p.btn[6] > 0.2 || p.btn[7] > 0.2;
      if (hasBtn || hasAxis) {
        touched = p;
        if (p.index === this.activeIndex) break;
      }
    }

    let chosen = touched || list.find((p) => p.index === this.activeIndex) || list[0];
    if (chosen.index !== this.activeIndex || chosen.id !== this.connectedId) {
      this.activeIndex = chosen.index;
      this.connectedId = chosen.id;
      this.connectedMapping = chosen.mapping;
      this.updateSetsStatus();
    }

    if (touched) {
      this.setInputMode('gamepad');
      if (this.game) {
        this.game.touched = performance.now();
        this.game.input?.onGesture?.();
      }
    }
    return chosen;
  }

  startLoop() {
    const step = (now) => {
      this.rafId = requestAnimationFrame(step);
      const dt = this.lastFrameTime ? Math.min(0.05, (now - this.lastFrameTime) / 1000) : 0.016;
      this.lastFrameTime = now;
      this.prevSnap = this.snap;
      this.snap = this.pollRaw();
      this.tick(now, dt);
    };
    this.rafId = requestAnimationFrame(step);
  }

  // --- Driving Input Interface (called at 120Hz by Cz.read() & eQ) ---

  readDriving() {
    const s = this.snap;
    if (!s) {
      this.hornPressed = false;
      this.lookBackHeld = false;
      return { throttle: 0, brake: 0, steer: 0, handbrake: false };
    }

    const dz = this.deadzone;
    const { exp, rate } = this.sens;

    const b = this.bindings;
    const rawThrottle = this.readBindingValue(s, b.throttle);
    const rawBrake = this.readBindingValue(s, b.brake);
    const shapeTrigger = (v) => (v > 0 ? Math.pow(Math.max(0, Math.min(1, v)), 1.18) : 0);
    const rawT = b.throttle?.type === 'btn' && b.throttle.index >= 6
      ? applyTriggerDeadzone(rawThrottle)
      : b.throttle?.type === 'axis'
        ? applyDeadzone(rawThrottle, 0.08)
        : rawThrottle;
    const rawB = b.brake?.type === 'btn' && b.brake.index >= 6
      ? applyTriggerDeadzone(rawBrake)
      : b.brake?.type === 'axis'
        ? applyDeadzone(rawBrake, 0.08)
        : rawBrake;
    const throttle = shapeTrigger(rawT);
    const brake = shapeTrigger(rawB);

    let steer = 0;
    const sl = b.steerLeft;
    const sr = b.steerRight;
    if (sl?.type === 'axis' && sr?.type === 'axis' && sl.index === sr.index) {
      const ax = s.axes[sl.index] ?? 0;
      const norm = applyDeadzone(ax, dz, exp);
      // steer > 0 = left, steer < 0 = right
      steer = -norm * sr.dir * rate;
    } else {
      const lv = sl?.type === 'axis' ? applyDeadzone(this.readBindingValue(s, sl), dz, exp) : this.readBindingValue(s, sl);
      const rv = sr?.type === 'axis' ? applyDeadzone(this.readBindingValue(s, sr), dz, exp) : this.readBindingValue(s, sr);
      steer = (lv - rv) * rate;
    }

    if (this.dpadSteer) {
      const dLeft = s.pressed[14] ? 1 : 0;
      const dRight = s.pressed[15] ? 1 : 0;
      if (dLeft || dRight) {
        steer += (dLeft - dRight) * 0.92;
      }
    }

    // High-speed steering stability damping above 120 km/h
    const speedKmh = Math.abs(this.game?.phys?.u ?? 0) * 3.6;
    if (speedKmh > 120) {
      const tSpeed = Math.min(1, (speedKmh - 120) / 120);
      steer *= 1 - tSpeed * 0.38;
    }

    const handbrake = this.readBindingPressed(s, b.handbrake);
    this.hornPressed = this.readBindingPressed(s, b.horn);
    this.lookBackHeld = this.readBindingPressed(s, b.lookBack);

    const clampedSteer = Math.max(-1, Math.min(1, steer));
    return {
      throttle: Math.max(0, Math.min(1, throttle)),
      brake: Math.max(0, Math.min(1, brake)),
      steer: clampedSteer === 0 ? 0 : clampedSteer,
      handbrake,
    };
  }

  getDrivingLook() {
    const s = this.snap;
    if (!s || !this.game || this.game.state !== 'driving') {
      return { yaw: 0, pitch: 0, rear: false };
    }
    const dz = Math.max(0.14, this.deadzone);
    const rx = applyDeadzone(s.rx, dz, 1.2);
    const ry = applyDeadzone(s.ry, dz, 1.2);
    const rearBtn = this.readBindingPressed(s, this.bindings.lookBack);
    const rearStick = ry > 0.78 && Math.abs(rx) < 0.4;
    if (rearBtn || rearStick) {
      return { yaw: Math.PI, pitch: 0.06, rear: true };
    }
    return {
      yaw: -rx * Math.PI * 0.85,
      pitch: ry * 0.42,
      rear: Math.abs(rx) > 0.72,
    };
  }

  // --- Showroom & 3D Map Continuous Controls ---

  driveShowroom(showroom, dt) {
    if (!showroom?.active || !this.snap) return;
    if (this.getActiveModalEl()) return;
    const s = this.snap;
    const dz = Math.max(0.1, this.deadzone);
    const rx = applyDeadzone(s.rx, dz, 1.2);
    const ry = applyDeadzone(s.ry, dz, 1.2);
    if (rx !== 0 || ry !== 0) {
      showroom.idle = 0;
      showroom.yaw -= rx * 2.4 * dt;
      showroom.vy = -rx * 0.015;
      showroom.pitch = Math.max(0.02, Math.min(0.95, showroom.pitch + ry * 1.4 * dt));
    }
    const zIn = applyTriggerDeadzone(s.btn[7] ?? 0);
    const zOut = applyTriggerDeadzone(s.btn[6] ?? 0);
    if (zIn > 0) showroom.zoom(1 - zIn * dt * 1.35);
    if (zOut > 0) showroom.zoom(1 + zOut * dt * 1.35);
  }

  driveMap(city, dt) {
    if (!city?.on || !this.snap) return;
    const s = this.snap;
    const dz = Math.max(0.1, this.deadzone);
    const lx = applyDeadzone(s.lx, dz, 1.25);
    const ly = applyDeadzone(s.ly, dz, 1.25);
    const rx = applyDeadzone(s.rx, dz, 1.2);
    const ry = applyDeadzone(s.ry, dz, 1.2);

    const panSpeed = dt * 880;
    if (lx !== 0 || ly !== 0) {
      city.pan(lx * panSpeed, ly * panSpeed);
    }
    if (rx !== 0) {
      city.goal.yaw += rx * dt * 2.1;
    }
    if (ry !== 0) {
      city.goal.pitch = Math.max(0.32, Math.min(1.45, city.goal.pitch + ry * dt * 1.3));
    }
    const zIn = applyTriggerDeadzone(s.btn[7] ?? 0) + (s.pressed[5] ? 0.8 : 0);
    const zOut = applyTriggerDeadzone(s.btn[6] ?? 0) + (s.pressed[4] ? 0.8 : 0);
    if (zIn > 0) city.zoom(Math.max(0.4, 1 - zIn * dt * 1.5));
    if (zOut > 0) city.zoom(Math.min(1.8, 1 + zOut * dt * 1.5));
  }

  // --- Context Router & UI Spatial Navigation ---

  getActiveModalEl() {
    const order = [
      '#gp-remap',
      '#sets',
      '#keys',
      '#cred',
      '#shop',
      '#look',
      '#wb',
      '#klax',
      '#dare',
      '#enter',
      '#shcard',
      '#shfilm',
      '#pause',
      '#crash',
    ];
    for (const sel of order) {
      const el = document.querySelector(sel);
      if (el && !el.classList.contains('hide')) return el;
    }
    return null;
  }

  tick(now, dt) {
    if (!this.snap) {
      this.updateBar('');
      return;
    }

    // View/Select (8) + Menu/Start (9) toggles fullscreen without firing single-button actions
    if (
      this.snap.pressed[8] &&
      this.snap.pressed[9] &&
      (!this.prevSnap?.pressed[8] || !this.prevSnap?.pressed[9]) &&
      now - (this._lastFsToggleAt || 0) > 450
    ) {
      this._lastFsToggleAt = now;
      if (window.tekhyatDesktop?.fullscreen) {
        window.tekhyatDesktop.fullscreen();
      } else if (document.fullscreenElement) {
        document.exitFullscreen?.();
      } else {
        document.documentElement?.requestFullscreen?.();
      }
      return;
    }

    // 1. Remap Capture Mode
    if (this.remapCaptureAction) {
      this.tickRemapCapture();
      this.updateBar('remap');
      return;
    }

    // 2. Opening story disclaimer
    if (this.openingRef && !this.openingRef.over) {
      const anyBtn = this.snap.pressed.some((v, idx) => v && !this.prevSnap?.pressed[idx]);
      if (anyBtn && this.openingRef.free) {
        this.openingRef.end();
      }
      this.updateBar('');
      return;
    }

    const g = this.game;
    if (!g) {
      this.updateBar('');
      return;
    }

    // 3. Loading screen eager start
    if (g.state === 'loading') {
      const lgo = document.getElementById('lgo');
      if (lgo && lgo.classList.contains('on') && (this.rawJustPressed(0) || this.rawJustPressed(9))) {
        lgo.click();
      }
      this.updateBar('loading');
      return;
    }

    // 4. Photo mode
    if (g.photoOn) {
      this.tickPhotoMode(dt);
      this.updateBar('photo');
      return;
    }

    // 5. 3D City Map
    if (g.mapOpen) {
      this.tickMapOverlay();
      this.updateBar('map');
      return;
    }

    // 6. Modals (Settings, Keys, Pause, Crash, Garage Panels, Remapper)
    const modal = this.getActiveModalEl();
    if (modal) {
      this.tickModal(modal, now, dt);
      this.updateBar(modal.id);
      return;
    } else if (this.prevModalId) {
      this.prevModalId = '';
      this.clearFocus();
    }

    // 7. Sky Time-of-Day Picker
    if (g.sky) {
      this.tickSkyPicker(now, dt);
      this.updateBar('sky');
      return;
    }

    // 8. Showroom / Garage
    if (g.state === 'showroom') {
      this.tickShowroom(now);
      this.updateBar('showroom');
      return;
    }

    // 9. Replay
    if (g.state === 'replay') {
      if (this.rawJustPressed(1) || this.rawJustPressed(9) || this.justPressed('pause')) {
        g.action('pause');
      }
      this.updateBar('replay');
      return;
    }

    // 10. Driving
    if (g.state === 'driving') {
      this.tickDrivingActions(now);
      this.updateBar('');
      return;
    }

    this.updateBar('');
  }

  tickPhotoMode(dt) {
    const g = this.game;
    const sh = this.hud?.sh;
    if (!sh) return;
    const s = this.snap;
    const dz = Math.max(0.1, this.deadzone);
    const rx = applyDeadzone(s.rx || s.lx, dz, 1.2);
    const ry = applyDeadzone(s.ry || s.ly, dz, 1.2);
    if (rx !== 0 || ry !== 0) {
      sh.on.turn(-rx * 320 * dt, ry * 240 * dt);
    }
    const zIn = applyTriggerDeadzone(s.btn[7] ?? 0) + (s.pressed[5] ? 0.8 : 0);
    const zOut = applyTriggerDeadzone(s.btn[6] ?? 0) + (s.pressed[4] ? 0.8 : 0);
    if (zIn > 0) sh.on.zoom(Math.max(0.85, 1 - zIn * dt * 1.4));
    if (zOut > 0) sh.on.zoom(Math.min(1.15, 1 + zOut * dt * 1.4));

    if (this.rawJustPressed(0)) sh.on.snap();
    if (this.rawJustPressed(3)) sh.on.badge();
    if (this.rawJustPressed(1) || this.rawJustPressed(9) || this.justPressed('photo') || this.justPressed('pause')) {
      g.photo();
    }
  }

  tickMapOverlay() {
    const g = this.game;
    if (this.rawJustPressed(1) || this.rawJustPressed(8) || this.rawJustPressed(9) || this.justPressed('map') || this.justPressed('pause')) {
      g.closeCity();
      return;
    }
    if (this.rawJustPressed(3)) g.city?.toMe(2600);
    if (this.rawJustPressed(2)) g.city?.all();
    // D-pad navigation among map buttons & visible pins
    const dir = this.readNavDir(true); // dpad only so Left Stick pans cleanly
    if (dir) {
      const scope = g.city?.el;
      if (scope) {
        const items = this.getFocusable(scope);
        const next = pickSpatialNeighbor(this.focusedEl, items, dir);
        if (next) this.setFocus(next);
      }
    }
    if (this.rawJustPressed(0) && this.focusedEl && isVisibleElement(this.focusedEl)) {
      this.activateElement(this.focusedEl);
    }
  }

  tickSkyPicker(now, dt) {
    const g = this.game;
    const sky = this.hud?.sky;
    if (!sky) return;
    const s = this.snap;
    const dz = this.deadzone;
    const ax = applyDeadzone(Math.abs(s.lx) > Math.abs(s.rx) ? s.lx : s.rx, dz, 1.2);
    const dStep = (s.pressed[15] || s.pressed[5] ? 1 : 0) - (s.pressed[14] || s.pressed[4] ? 1 : 0);
    const delta = ax * dt * 5.2 + dStep * dt * 4.2;
    if (delta !== 0) {
      const cur = g.skyTo ?? g.env?.hour ?? 12;
      const next = Math.max(5.5, Math.min(23.5, cur + delta));
      sky.on.hour(next);
    }
    if (this.rawJustPressed(0) || this.rawJustPressed(9)) {
      sky.on.go();
      return;
    }
    if (this.rawJustPressed(1) || this.justPressed('pause')) {
      sky.on.back();
    }
  }

  tickShowroom(now) {
    const g = this.game;
    if (this.rawJustPressed(4)) {
      document.getElementById('bprev')?.click();
      return;
    }
    if (this.rawJustPressed(5)) {
      document.getElementById('bnext')?.click();
      return;
    }
    if (this.rawJustPressed(3)) {
      document.getElementById('bdrive')?.click();
      return;
    }
    if (this.rawJustPressed(9) || this.justPressed('pause')) {
      document.getElementById('bsets')?.click();
      return;
    }

    const garage = document.getElementById('garage');
    if (!garage) return;
    const items = this.getFocusable(garage);
    if (!this.focusedEl || !items.includes(this.focusedEl)) {
      const def = document.getElementById('bdrive');
      if (def && items.includes(def)) this.setFocus(def);
      else if (items[0]) this.setFocus(items[0]);
    }

    const dir = this.readNavDir(false, now);
    if (dir) {
      const next = pickSpatialNeighbor(this.focusedEl, items, dir);
      if (next) this.setFocus(next);
    }

    if (this.rawJustPressed(0) && this.focusedEl && isVisibleElement(this.focusedEl)) {
      this.activateElement(this.focusedEl);
    }
  }

  tickModal(modal, now, dt) {
    const id = modal.id || 'modal';
    const items = this.getFocusable(modal);

    if (this.prevModalId !== id || !this.focusedEl || !items.includes(this.focusedEl)) {
      const newlyOpened = this.prevModalId !== id;
      this.prevModalId = id;
      if (newlyOpened && id === 'keys' && (this.inputMode === 'gamepad' || this.activeIndex >= 0)) {
        this.setKeysMode('gamepad');
      }
      const preferred =
        (id === 'pause' && document.getElementById('bresume')) ||
        (id === 'crash' && document.getElementById('crestart')) ||
        (id === 'klax' && this.game?.taking && document.getElementById('kpress')) ||
        modal.querySelector('button.primary:not(.hide):not(:disabled)') ||
        items[0];
      if (preferred && items.includes(preferred)) {
        this.setFocus(preferred);
      } else if (items[0]) {
        this.setFocus(items[0]);
      }
    }

    // Update live stick visualizer inside #gp-remap
    if (id === 'gp-remap') {
      this.updateRemapVisualizer();
    }

    // Special: #klax recording mode — allow tapping/holding horn directly
    if (id === 'klax' && this.game?.taking) {
      const kp = document.getElementById('kpress');
      if (kp && !kp.classList.contains('hide') && this.focusedEl !== kp && this.rawJustPressed(14) === false && this.rawJustPressed(15) === false) {
        // Keep user ability to navigate to krec/kclose, while X (2) or RB (5) or A on kpress records horn
      }
      const hornNow =
        (this.focusedEl === kp && !!this.snap.pressed[0]) ||
        !!this.snap.pressed[2] ||
        !!this.snap.pressed[5];
      this.hornPressed = hornNow;
    } else if (id !== 'klax') {
      this.hornPressed = false;
    }

    // Right Stick Y scrolls scrollable containers inside modals
    const ry = applyDeadzone(this.snap.ry, Math.max(0.15, this.deadzone), 1.2);
    if (ry !== 0) {
      const scroller = modal.querySelector('.setrows, .lookbox, .wruns, .gp-remap-list') || modal;
      if (scroller && scroller.scrollHeight > scroller.clientHeight) {
        scroller.scrollTop += ry * 420 * dt;
      }
    }

    // Keys modal tab toggle with LB/RB
    if (id === 'keys' && (this.rawJustPressed(4) || this.rawJustPressed(5))) {
      this.setKeysMode(this.keysMode === 'gamepad' ? 'keyboard' : 'gamepad');
      return;
    }

    // Crash modal quick shortcuts
    if (id === 'crash') {
      if (this.rawJustPressed(2)) { document.getElementById('creplay')?.click(); return; }
      if (this.rawJustPressed(3)) { document.getElementById('ccard')?.click(); return; }
      if (this.rawJustPressed(1)) { document.getElementById('cgarage')?.click(); return; }
    }

    // Handle volume / range slider on Left/Right
    const dir = this.readNavDir(false, now);
    if (dir) {
      if (this.focusedEl?.tagName === 'INPUT' && this.focusedEl.type === 'range' && (dir === 'left' || dir === 'right')) {
        const el = this.focusedEl;
        const step = Number(el.step || 5);
        const min = Number(el.min || 0);
        const max = Number(el.max || 100);
        const nextVal = Math.max(min, Math.min(max, Number(el.value) + (dir === 'right' ? step : -step)));
        el.value = String(nextVal);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      const next = pickSpatialNeighbor(this.focusedEl, items, dir);
      if (next) this.setFocus(next);
    }

    // Activate (A)
    if (this.rawJustPressed(0) && this.focusedEl && isVisibleElement(this.focusedEl)) {
      if (id === 'klax' && this.game?.taking && this.focusedEl.id === 'kpress') {
        // Handled continuously above while held
      } else {
        this.activateElement(this.focusedEl);
      }
      return;
    }

    // Cancel / Back (B or Start on Pause/Keys)
    const startClose = (id === 'pause' || id === 'keys' || id === 'sets' || id === 'gp-remap') && (this.rawJustPressed(9) || this.justPressed('pause'));
    if (this.rawJustPressed(1) || startClose) {
      if (id === 'klax' && this.game?.taking) {
        document.getElementById('krec')?.click();
        return;
      }
      this.closeModal(modal);
    }
  }

  closeModal(modal) {
    const id = modal.id;
    if (id === 'gp-remap') { this.closeRemapModal(); return; }
    if (id === 'sets') { this.setsModal?.close(); return; }
    if (id === 'keys') { this.keysModal?.close(); return; }
    if (id === 'pause') { document.getElementById('bresume')?.click(); return; }
    if (id === 'cred') { document.getElementById('ccred')?.click(); return; }
    if (id === 'shop') { document.getElementById('shopclose')?.click(); return; }
    if (id === 'look') { this.hud?.look?.show(false); return; }
    if (id === 'wb') { this.hud?.wb?.show(false); return; }
    if (id === 'klax') { document.getElementById('kclose')?.click(); return; }
    if (id === 'dare') { document.getElementById('dclose')?.click(); return; }
    if (id === 'enter') { document.getElementById('eclose')?.click(); return; }
    if (id === 'shcard' || id === 'shfilm') {
      modal.querySelector('button:last-child')?.click();
      return;
    }
  }

  tickDrivingActions() {
    const g = this.game;
    const serveEl = document.getElementById('serve');
    const serveVisible = serveEl && !serveEl.classList.contains('hide');

    // When stopped at Naftal service station, D-Pad Up = Wash (1), D-Pad Down = Coffee (2)
    if (serveVisible) {
      if (this.rawJustPressed(12)) {
        const btn = serveEl.querySelector('[data-v="wash"]');
        if (btn && !btn.classList.contains('hide')) { g.action('one'); return; }
      }
      if (this.rawJustPressed(13)) {
        const btn = serveEl.querySelector('[data-v="coffee"]');
        if (btn && !btn.classList.contains('hide')) { g.action('two'); return; }
      }
    }

    const edgeActions = ['flash', 'myhorn', 'camera', 'hazard', 'radio', 'mute', 'map', 'photo', 'pause', 'restart'];
    for (const act of edgeActions) {
      if (this.justPressed(act)) {
        g.action(act);
        if (g.state !== 'driving') return;
      }
    }
  }

  // --- Spatial Focus Helpers ---

  getFocusable(root) {
    const els = Array.from(root.querySelectorAll('button, input[type="range"], textarea, a[href]'));
    return els.filter(isVisibleElement);
  }

  setFocus(el) {
    if (this.focusedEl && this.focusedEl !== el) {
      this.focusedEl.classList.remove('gp-focus');
    }
    this.focusedEl = el;
    if (el) {
      el.classList.add('gp-focus');
      try {
        el.focus({ preventScroll: true });
      } catch {}
      try {
        el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      } catch {}
    }
  }

  clearFocus() {
    if (this.focusedEl) {
      this.focusedEl.classList.remove('gp-focus');
      this.focusedEl = null;
    }
  }

  activateElement(el) {
    if (!el) return;
    if (el.tagName === 'TEXTAREA') {
      el.focus();
      return;
    }
    const parentId = el.parentElement?.id || '';
    const buyId = el.dataset?.buy || '';
    const childIdx = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : -1;
    const wasKrec = el.id === 'krec';

    el.click();

    requestAnimationFrame(() => {
      if (this.inputMode !== 'gamepad') return;
      if (wasKrec && this.game?.taking) {
        const kp = document.getElementById('kpress');
        if (kp && isVisibleElement(kp)) {
          this.setFocus(kp);
          return;
        }
      }
      if (el.isConnected && isVisibleElement(el)) {
        this.setFocus(el);
        return;
      }
      if (parentId) {
        const parent = document.getElementById(parentId);
        if (parent) {
          if (buyId) {
            const match = parent.querySelector(`[data-buy="${buyId}"]`);
            if (match && isVisibleElement(match)) { this.setFocus(match); return; }
          }
          const siblings = Array.from(parent.children).filter(isVisibleElement);
          if (siblings.length) {
            this.setFocus(siblings[Math.min(Math.max(0, childIdx), siblings.length - 1)]);
            return;
          }
        }
      }
    });
  }

  readNavDir(dpadOnly = false, now = performance.now()) {
    const s = this.snap;
    if (!s) return null;
    const dz = Math.max(0.45, this.deadzone + 0.25);
    let dir = null;
    if (s.pressed[12] || (!dpadOnly && s.ly < -dz)) dir = 'up';
    else if (s.pressed[13] || (!dpadOnly && s.ly > dz)) dir = 'down';
    else if (s.pressed[14] || (!dpadOnly && s.lx < -dz)) dir = 'left';
    else if (s.pressed[15] || (!dpadOnly && s.lx > dz)) dir = 'right';

    if (!dir) {
      this.navHold.dir = null;
      return null;
    }
    if (dir !== this.navHold.dir) {
      this.navHold.dir = dir;
      this.navHold.nextAt = now + 340;
      return dir;
    }
    if (now >= this.navHold.nextAt) {
      this.navHold.nextAt = now + 105;
      return dir;
    }
    return null;
  }

  // --- Dual-Rumble Haptics Engine ---

  rumblePulse(strong, weak, durationMs, priority = false) {
    const scale = this.rumbleScale;
    if (scale <= 0 || !this.snap?.raw) return;
    const gp = this.snap.raw;
    const act = gp.vibrationActuator;
    if (!act || typeof act.playEffect !== 'function') return;

    const now = performance.now();
    if (!priority && now < this.lastRumbleUntil) return;
    const s = Math.max(0, Math.min(1, strong * scale));
    const w = Math.max(0, Math.min(1, weak * scale));
    if (s < 0.02 && w < 0.02) return;

    this.lastRumbleUntil = now + Math.min(durationMs, 180);
    try {
      const p = act.playEffect(act.type || 'dual-rumble', {
        startDelay: 0,
        duration: Math.max(20, Math.min(900, Math.round(durationMs))),
        weakMagnitude: w,
        strongMagnitude: s,
      });
      p?.catch?.(() => {});
    } catch {}
  }

  onCrash(intensity) {
    this.rumblePulse(1.0, 0.85, 360 + Math.round(intensity * 180), true);
  }

  onPothole(k, type) {
    if (k <= 0.1) return;
    const s = type === 'hump' ? k * 0.55 : k * 0.72;
    const w = k * 0.85;
    this.rumblePulse(s, w, type === 'joint' ? 45 : 95, k > 0.6);
  }

  onScrape(intensity = 0.5) {
    this.rumblePulse(0.45 * intensity, 0.75 * intensity, 110, true);
  }

  onNearMiss(tier = 1) {
    const w = tier >= 3 ? 0.45 : tier === 2 ? 0.28 : 0.15;
    this.rumblePulse(0.08 * tier, w, 55, false);
  }

  onObstacleHit(heavy = false) {
    this.rumblePulse(heavy ? 0.7 : 0.28, heavy ? 0.8 : 0.45, heavy ? 160 : 75, heavy);
  }

  onDrivingTick(dt, game) {
    if (!game || game.state !== 'driving' || !this.snap || this.rumbleScale <= 0) return;
    const p = game.phys;
    if (!p) return;

    // Upshift tactile thump at high load
    if (p.shiftCount !== this.lastShiftCount) {
      if (p.shiftDir > 0 && p.throttle > 0.65 && this.lastShiftCount > 0) {
        this.rumblePulse(0.16, 0.22, 48, false);
      }
      this.lastShiftCount = p.shiftCount;
    }

    // Subtle ABS / high-slip surface feedback
    const now = performance.now();
    if (now - this.lastSlipRumble > 95) {
      const rumbleAmt = Math.max(
        p.abs > 0.2 ? p.abs * 0.32 : 0,
        p.slip > 0.38 && p.u > 8 ? (p.slip - 0.38) * 0.45 : 0
      );
      if (rumbleAmt > 0.06) {
        this.lastSlipRumble = now;
        this.rumblePulse(rumbleAmt * 0.4, rumbleAmt, 75, false);
      }
    }
  }

  // --- Dynamic Prompts, Hints, Settings & Remapper UI ---

  ensureBar() {
    const root = document.getElementById('ui');
    if (!root || this.barEl) return;
    const bar = document.createElement('div');
    bar.className = 'gp-bar hide';
    bar.id = 'gp-bar';
    root.append(bar);
    this.barEl = bar;
  }

  updateBar(ctx) {
    if (!this.barEl) return;
    if (this.inputMode !== 'gamepad' || !ctx) {
      if (!this.barEl.classList.contains('hide')) this.barEl.classList.add('hide');
      return;
    }
    let html = '';
    if (ctx === 'showroom') {
      html = `${this.badgeForBtn(4)} ${this.badgeForBtn(5)} <span>تبديل السيارة</span> <b>·</b> ${this.badgeForBtn(0)} <span>اختيار</span> <b>·</b> ${this.badgeForBtn(3)} <span>يلا نسوقو</span> <b>·</b> ${this.badgeForBtn(9)} <span>إعدادات</span>`;
    } else if (ctx === 'sky') {
      html = `${this.formatBinding({ type: 'axis', index: 0, dir: 1 }, true)} <span>تغيير الوقت</span> <b>·</b> ${this.badgeForBtn(0)} <span>يلا نسوقو</span> <b>·</b> ${this.badgeForBtn(1)} <span>رجوع</span>`;
    } else if (ctx === 'map') {
      html = `<span class="gp-kbd gp-axis">LS</span> <span>تحريك</span> <b>·</b> <span class="gp-kbd gp-axis">RS</span> <span>تدوير</span> <b>·</b> ${this.badgeForBtn(6)} ${this.badgeForBtn(7)} <span>زوم</span> <b>·</b> ${this.badgeForBtn(3)} <span>وين راني</span> <b>·</b> ${this.badgeForBtn(1)} <span>إغلاق</span>`;
    } else if (ctx === 'photo') {
      html = `<span class="gp-kbd gp-axis">RS</span> <span>الكاميرا</span> <b>·</b> ${this.badgeForBtn(6)} ${this.badgeForBtn(7)} <span>زوم</span> <b>·</b> ${this.badgeForBtn(0)} <span>تصويرة</span> <b>·</b> ${this.badgeForBtn(3)} <span>الشعار</span> <b>·</b> ${this.badgeForBtn(1)} <span>خروج</span>`;
    } else if (ctx === 'pause') {
      html = `${this.badgeForBtn(0)} <span>اختيار</span> <b>·</b> ${this.badgeForBtn(1)} / ${this.badgeForBtn(9)} <span>كمّل اللعب</span>`;
    } else if (ctx === 'crash') {
      html = `${this.badgeForBtn(0)} <span>اختيار</span> <b>·</b> ${this.badgeForBtn(2)} <span>إعادة العرض</span> <b>·</b> ${this.badgeForBtn(3)} <span>الكارطة</span> <b>·</b> ${this.badgeForBtn(1)} <span>الكراج</span>`;
    } else if (ctx === 'replay') {
      html = `${this.badgeForBtn(1)} / ${this.badgeForBtn(9)} <span>رجوع</span>`;
    } else if (ctx === 'keys') {
      html = `${this.badgeForBtn(4)} ${this.badgeForBtn(5)} <span>تبديل يد التحكم / الكيبورد</span> <b>·</b> ${this.badgeForBtn(0)} <span>موافق</span>`;
    } else if (ctx === 'remap') {
      html = `<span>اضغط أي زر في المنيطا للتعيين... · Appuie sur un bouton</span>`;
    } else if (ctx === 'loading') {
      html = `${this.badgeForBtn(0)} <span>ديماري طول</span>`;
    } else {
      html = `<span class="gp-kbd gp-t-dpad">D-Pad</span> <span>تنقّل</span> <b>·</b> ${this.badgeForBtn(0)} <span>موافق</span> <b>·</b> ${this.badgeForBtn(1)} <span>رجوع</span>`;
    }

    if (html !== this.lastBarText) {
      this.lastBarText = html;
      this.barEl.innerHTML = html;
    }
    this.barEl.classList.remove('hide');
  }

  refreshDynamicPrompts() {
    if (document.body) {
      document.body.dataset.input = this.inputMode;
      document.body.dataset.gpStyle = this.style;
    }
    const gp = this.inputMode === 'gamepad';

    // #sell vendor prompt
    const sellKbd = document.querySelector('#sell kbd');
    if (sellKbd) {
      sellKbd.innerHTML = gp ? this.badgeForAction('horn') : 'H';
    }

    // #serve Naftal wash/coffee buttons
    const washKbd = document.querySelector('#serve [data-v="wash"] kbd');
    const coffeeKbd = document.querySelector('#serve [data-v="coffee"] kbd');
    if (washKbd) washKbd.innerHTML = gp ? this.badgeForBtn(12) : '1';
    if (coffeeKbd) coffeeKbd.innerHTML = gp ? this.badgeForBtn(13) : '2';

    // #lgo loading skip button
    const lgoSmall = document.querySelector('#lgo small');
    if (lgoSmall) {
      lgoSmall.innerHTML = gp
        ? `Droit sur la route (${this.badgeForBtn(0)})`
        : 'Droit sur la route (Entrée)';
    }

    // #rep replay back prompt
    const repSmall = document.querySelector('#rep small');
    if (repSmall && repSmall.tagName === 'SMALL') {
      repSmall.innerHTML = gp
        ? `${this.badgeForBtn(1)} / ${this.badgeForBtn(9)} pour revenir`
        : 'Échap pour revenir';
    }

    // #kpress klaxon pad
    const kpress = document.getElementById('kpress');
    if (kpress && !kpress.classList.contains('w8')) {
      kpress.innerHTML = gp ? this.badgeForBtn(0) : 'H';
    }

    // #keys modal gamepad grid
    this.renderKeysGamepadGrid();

    // Update active hint banner if visible
    const hintBox = this.hud?.hints;
    if (hintBox && hintBox.at) {
      const cur = hintBox.at;
      hintBox.at = null;
      hintBox.show(cur);
    }

    // Update #gp-remap rows if open
    if (this.remapEl && !this.remapEl.classList.contains('hide')) {
      this.renderRemapRows();
    }
  }

  formatHintKbd(hintGroup, index, defaultKey) {
    if (this.inputMode !== 'gamepad') {
      return `<kbd>${defaultKey}</kbd>`;
    }
    if (hintGroup === 'drive' && index === 0) return this.badgeForAction('throttle');
    if (hintGroup === 'drive' && index === 1) {
      return `${this.formatBinding({ type: 'axis', index: 0, dir: -1 }, true)} ${this.formatBinding({ type: 'axis', index: 0, dir: 1 }, true)}`;
    }
    if (hintGroup === 'flash') return this.badgeForAction('flash');
    if (hintGroup === 'horn') return this.badgeForAction('horn');
    if (hintGroup === 'map') return this.badgeForAction('map');
    if (hintGroup === 'gate' && index === 0) return this.badgeForAction('brake');
    if (hintGroup === 'gate' && index === 1) return this.badgeForAction('throttle');
    return `<kbd>${defaultKey}</kbd>`;
  }

  formatCrewWaitKbd(keyChar) {
    if (this.inputMode !== 'gamepad') return keyChar;
    if (keyChar === 'F') return this.textForAction('flash');
    if (keyChar === 'H') return this.textForAction('horn');
    return keyChar;
  }

  formatCallPrompt(duet, open) {
    if (this.inputMode !== 'gamepad') {
      return duet
        ? (open ? 'À toi, H : bip bip bip bip biiiip !' : 'Duo : écoute le rythme...')
        : (open ? 'À toi : H' : 'Écoute...');
    }
    const h = this.textForAction('horn');
    return duet
      ? (open ? `À toi, ${h} : bip bip bip bip biiiip !` : 'Duo : écoute le rythme...')
      : (open ? `À toi : ${h}` : 'Écoute...');
  }

  // --- Settings & Remapper Integration ---

  enhanceSettings(setsModal) {
    this.setsModal = setsModal;
    const rows = setsModal.rows;
    if (!rows || rows.querySelector('.gp-setrow-actions')) return;

    const row = document.createElement('div');
    row.className = 'setrow gp-setrow-actions';
    row.innerHTML = `
      <div><b lang="ar" dir="rtl">يد التحكم (المنيطا)</b><small>Manette &amp; touches</small></div>
      <div class="chips">
        <button type="button" id="gp-open-remap" class="primary"><span lang="ar" dir="rtl">تخصيص الأزرار واختبار اليد</span><small>Configurer &amp; Tester</small></button>
      </div>
      <p class="gp-conn-status" dir="auto"></p>
    `;
    rows.append(row);

    this.setsStatusEl = row.querySelector('.gp-conn-status');
    row.querySelector('#gp-open-remap').addEventListener('click', (e) => {
      e.currentTarget.blur();
      this.openRemapModal();
    });
    this.updateSetsStatus();
  }

  updateSetsStatus() {
    if (!this.setsStatusEl) return;
    if (this.activeIndex >= 0) {
      const m = this.connectedMapping === 'standard' ? 'Standard' : 'USB / DirectInput';
      this.setsStatusEl.innerHTML = `<span class="gp-dot on"></span> متصل: <b>${this.connectedId}</b> (${m})`;
    } else {
      this.setsStatusEl.innerHTML = `<span class="gp-dot"></span> ماكانش يد تحكم متصلة دابا — وصل المنيطا واضغط على أي زر · Aucune manette détectée`;
    }
  }

  ensureRemapModal() {
    const root = document.getElementById('ui');
    if (!root || this.remapEl) return;

    const modal = document.createElement('div');
    modal.className = 'panel gp-remap hide';
    modal.id = 'gp-remap';
    modal.innerHTML = `
      <h2 lang="ar">تخصيص المنيطا</h2>
      <p class="sub">Configuration &amp; Test de la manette</p>
      <div class="gp-diag" id="gp-diag"></div>
      <div class="gp-remap-status" id="gp-remap-status"></div>
      <div class="gp-remap-list" id="gp-remap-list"></div>
      <div class="row">
        <button type="button" id="gp-remap-reset"><span lang="ar">إرجاع الافتراضي</span> <small>Réinitialiser</small></button>
        <button type="button" id="gp-remap-test"><span lang="ar">اختبار الاهتزاز</span> <small>Tester vibration</small></button>
        <button type="button" class="primary" id="gp-remap-close">Fermer</button>
      </div>
    `;
    root.append(modal);
    this.remapEl = modal;
    this.remapListEl = modal.querySelector('#gp-remap-list');
    this.remapDiagEl = modal.querySelector('#gp-diag');
    this.remapStatusEl = modal.querySelector('#gp-remap-status');

    modal.querySelector('#gp-remap-close').addEventListener('click', () => this.closeRemapModal());
    modal.querySelector('#gp-remap-reset').addEventListener('click', () => {
      const preset = this.getSetting('gpPreset', 'standard') === 'arcade' ? 'arcade' : 'standard';
      this.bindings = { ...PRESET_BINDINGS[preset] };
      this.saveCustomBindings(this.bindings);
      if (this.settings && this.getSetting('gpPreset', 'standard') === 'custom') {
        this.settings.set('gpPreset', preset);
      }
      this.renderRemapRows();
      this.refreshDynamicPrompts();
      this.hud?.toast('تم إرجاع الأزرار الافتراضية · Touches réinitialisées', 2000);
    });
    modal.querySelector('#gp-remap-test').addEventListener('click', () => {
      if (this.activeIndex < 0) {
        this.hud?.toast('وصل المنيطا أولا · Branche ta manette', 2000);
        return;
      }
      this.rumblePulse(0.85, 0.85, 320, true);
    });

    this.renderRemapRows();
  }

  openRemapModal() {
    this.ensureRemapModal();
    this.remapCaptureAction = null;
    this.renderRemapRows();
    this.setsModal?.el?.classList.add('hide');
    this.remapEl.classList.remove('hide');
    this.updateRemapVisualizer();
    if (this.inputMode === 'gamepad') {
      const first = this.remapEl.querySelector('.gp-remap-btn');
      if (first) this.setFocus(first);
    }
  }

  closeRemapModal() {
    this.remapCaptureAction = null;
    this.remapEl?.classList.add('hide');
    this.setsModal?.el?.classList.remove('hide');
    if (this.inputMode === 'gamepad') {
      const btn = document.getElementById('gp-open-remap');
      if (btn) this.setFocus(btn);
    }
  }

  renderRemapRows() {
    if (!this.remapListEl) return;
    this.remapListEl.innerHTML = '';
    for (const meta of ACTION_META) {
      const row = document.createElement('div');
      row.className = 'gp-remap-row';
      const label = document.createElement('div');
      label.className = 'gp-remap-lbl';
      label.innerHTML = `<b lang="ar" dir="rtl">${meta.ar}</b><small>${meta.fr}</small>`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gp-remap-btn';
      btn.dataset.act = meta.id;
      const isCap = this.remapCaptureAction === meta.id;
      btn.classList.toggle('capturing', isCap);
      btn.innerHTML = isCap
        ? '<span class="gp-cap-txt">اضغط زر... / Appuie...</span>'
        : this.formatBinding(this.bindings[meta.id], true);
      btn.addEventListener('click', (e) => {
        e.currentTarget.blur();
        this.startRemapCapture(meta.id);
      });

      const clr = document.createElement('button');
      clr.type = 'button';
      clr.className = 'gp-remap-clr';
      clr.title = 'Effacer';
      clr.setAttribute('aria-label', `Effacer ${meta.fr}`);
      clr.textContent = '×';
      clr.addEventListener('click', (e) => {
        e.currentTarget.blur();
        this.bindings[meta.id] = null;
        this.saveCustomBindings(this.bindings);
        this.settings?.set('gpPreset', 'custom');
        this.renderRemapRows();
        this.refreshDynamicPrompts();
      });

      row.append(label, btn, clr);
      this.remapListEl.append(row);
    }
  }

  startRemapCapture(actionId) {
    if (this.remapCaptureAction === actionId) {
      this.cancelRemapCapture();
      return;
    }
    if (this.activeIndex < 0 || !this.snap) {
      this.hud?.toast('وصل يد التحكم واضغط زر · Connecte une manette d’abord', 2400);
      return;
    }
    this.remapCaptureAction = actionId;
    this.remapCaptureDeadline = performance.now() + 7000;
    this.remapBaselineAxes = [...(this.snap.axes || [])];
    this.renderRemapRows();
    if (this.remapStatusEl) {
      this.remapStatusEl.innerHTML = 'اضغط أي زر أو حرّك العصا لتعيينه (Échap للإلغاء)...';
    }
  }

  cancelRemapCapture() {
    if (!this.remapCaptureAction) return;
    const act = this.remapCaptureAction;
    this.remapCaptureAction = null;
    this.renderRemapRows();
    if (this.remapStatusEl) {
      this.remapStatusEl.textContent = 'تم الإلغاء · Annulé';
    }
    if (this.inputMode === 'gamepad') {
      const btn = this.remapListEl?.querySelector(`.gp-remap-btn[data-act="${act}"]`);
      if (btn) this.setFocus(btn);
    }
  }

  tickRemapCapture() {
    const s = this.snap;
    if (!s || !this.remapCaptureAction) return;
    if (performance.now() > this.remapCaptureDeadline) {
      this.cancelRemapCapture();
      return;
    }

    // Check raw buttons rising edge
    for (let i = 0; i < s.pressed.length; i++) {
      if (s.pressed[i] && !this.prevSnap?.pressed[i]) {
        this.commitRemapCapture({ type: 'btn', index: i });
        return;
      }
    }

    // Check POV hat on axis 9
    if (s.axes.length >= 10) {
      const hatNow = decodePovHat(s.axes[9]);
      const hatPrev = decodePovHat(this.prevSnap?.axes?.[9]);
      for (const dir of ['up', 'down', 'left', 'right']) {
        if (hatNow[dir] && !hatPrev[dir]) {
          this.commitRemapCapture({ type: 'hat', index: 9, dir });
          return;
        }
      }
    }

    // Check analog axes against capture-start baseline (supports Linux triggers resting at -1)
    for (let i = 0; i < s.axes.length; i++) {
      if (i === 9) continue;
      const base = this.remapBaselineAxes[i] ?? 0;
      const val = s.axes[i] ?? 0;
      if (Math.abs(base + 1) < 0.2 && val - base > 0.45) {
        this.commitRemapCapture({ type: 'axis', index: i, dir: 1, rest: -1 });
        return;
      }
      if (Math.abs(val - base) > 0.58 && Math.abs(val) > 0.55) {
        this.commitRemapCapture({ type: 'axis', index: i, dir: val > 0 ? 1 : -1 });
        return;
      }
    }
  }

  commitRemapCapture(binding) {
    const act = this.remapCaptureAction;
    this.remapCaptureAction = null;
    this.bindings[act] = binding;
    this.saveCustomBindings(this.bindings);
    this.settings?.set('gpPreset', 'custom');
    this.renderRemapRows();
    this.refreshDynamicPrompts();
    if (this.remapStatusEl) {
      this.remapStatusEl.innerHTML = `تم التعيين: ${this.formatBinding(binding, true)}`;
    }
    this.rumblePulse(0.2, 0.35, 65, true);
    if (this.inputMode === 'gamepad') {
      const btn = this.remapListEl?.querySelector(`.gp-remap-btn[data-act="${act}"]`);
      if (btn) this.setFocus(btn);
    }
  }

  updateRemapVisualizer() {
    if (!this.remapDiagEl) return;
    const s = this.snap;
    if (!s) {
      this.remapDiagEl.innerHTML = `<span class="gp-diag-empty">ماكانش منيطا متصلة · Aucune manette connectée</span>`;
      return;
    }
    const lx = (s.lx * 50 + 50).toFixed(1);
    const ly = (s.ly * 50 + 50).toFixed(1);
    const rx = (s.rx * 50 + 50).toFixed(1);
    const ry = (s.ry * 50 + 50).toFixed(1);
    const lt = Math.round((s.btn[6] ?? 0) * 100);
    const rt = Math.round((s.btn[7] ?? 0) * 100);
    const activeBtns = [];
    for (let i = 0; i < Math.min(17, s.pressed.length); i++) {
      if (s.pressed[i]) activeBtns.push(this.getButtonLabel(i));
    }
    this.remapDiagEl.innerHTML = `
      <div class="gp-diag-id"><b>${this.shortControllerName(s.id)}</b> <small>${s.mapping === 'standard' ? 'Standard' : 'Generic USB'}</small></div>
      <div class="gp-diag-meters">
        <div class="gp-stick" title="Stick Gauche"><i style="left:${lx}%;top:${ly}%"></i><span>LS</span></div>
        <div class="gp-stick" title="Stick Droit"><i style="left:${rx}%;top:${ry}%"></i><span>RS</span></div>
        <div class="gp-trigs">
          <div><small>LT</small><b><i style="width:${lt}%"></i></b></div>
          <div><small>RT</small><b><i style="width:${rt}%"></i></b></div>
        </div>
        <div class="gp-pressed">${activeBtns.length ? activeBtns.join(' + ') : '—'}</div>
      </div>
    `;
  }

  // --- Dual-Mode Keys / Controls Modal (#keys) ---

  enhanceKeysModal(keysModal) {
    this.keysModal = keysModal;
    const el = keysModal.el;
    if (!el || el.querySelector('.gp-keys-tabs')) return;

    const kmain = el.querySelector('.kmain');
    const kmore = el.querySelector('.kmore');
    const sub = el.querySelector('.sub');
    if (!kmain || !kmore || !sub) return;

    const tabs = document.createElement('div');
    tabs.className = 'chips gp-keys-tabs';
    const bGp = document.createElement('button');
    bGp.type = 'button';
    bGp.dataset.tab = 'gamepad';
    bGp.innerHTML = '<span lang="ar">يد التحكم</span> <small>Manette</small>';
    const bKb = document.createElement('button');
    bKb.type = 'button';
    bKb.dataset.tab = 'keyboard';
    bKb.innerHTML = '<span lang="ar">لوحة المفاتيح</span> <small>Clavier</small>';
    tabs.append(bGp, bKb);

    const gpMain = document.createElement('div');
    gpMain.className = 'kmain gp-kmain';
    const gpMore = document.createElement('div');
    gpMore.className = 'kmore gp-kmore';

    sub.after(tabs);
    kmain.after(gpMain);
    kmore.after(gpMore);

    this.keysDom = { tabs, bGp, bKb, kmain, kmore, gpMain, gpMore };
    bGp.onclick = () => { bGp.blur(); this.setKeysMode('gamepad'); };
    bKb.onclick = () => { bKb.blur(); this.setKeysMode('keyboard'); };

    this.renderKeysGamepadGrid();
    this.setKeysMode(this.activeIndex >= 0 || this.inputMode === 'gamepad' ? 'gamepad' : 'keyboard');
  }

  setKeysMode(mode) {
    this.keysMode = mode;
    if (!this.keysDom) return;
    const { bGp, bKb, kmain, kmore, gpMain, gpMore } = this.keysDom;
    const isGp = mode === 'gamepad';
    bGp.classList.toggle('on', isGp);
    bKb.classList.toggle('on', !isGp);
    kmain.classList.toggle('hide', isGp);
    kmore.classList.toggle('hide', isGp);
    gpMain.classList.toggle('hide', !isGp);
    gpMore.classList.toggle('hide', !isGp);
  }

  renderKeysGamepadGrid() {
    if (!this.keysDom) return;
    const { gpMain, gpMore } = this.keysDom;
    const mainRows = [
      { key: this.badgeForAction('throttle'), ar: 'عطيها', fr: 'Accélérer' },
      { key: this.badgeForAction('brake'), ar: 'فراني', fr: 'Freiner' },
      {
        key: `${this.formatBinding({ type: 'axis', index: 0, dir: -1 }, true)} ${this.formatBinding({ type: 'axis', index: 0, dir: 1 }, true)}`,
        ar: 'دور',
        fr: this.dpadSteer ? 'Stick ou D-Pad ← →' : 'Stick gauche',
      },
      { key: this.badgeForAction('handbrake'), ar: 'فران ا مان', fr: 'Frein à main' },
    ];
    const extraRows = [
      { key: this.badgeForAction('flash'), ar: 'ابعت الضو', fr: 'Appel de phares' },
      { key: this.badgeForAction('horn'), ar: 'كلاكسون', fr: 'Klaxon' },
      { key: this.badgeForAction('myhorn'), ar: 'كلاكسونك', fr: 'Mon klaxon' },
      { key: this.badgeForAction('camera'), ar: 'بدّل الكاميرا', fr: 'Caméra' },
      { key: this.badgeForAction('hazard'), ar: 'الوارنينغ', fr: 'Warnings' },
      { key: '<span class="gp-kbd gp-axis">RS</span>', ar: 'شوف حوليك', fr: 'Regarder autour' },
      { key: this.badgeForAction('lookBack'), ar: 'شوف اللور', fr: 'Rétroviseur / Arrière' },
      { key: this.badgeForAction('radio'), ar: 'الراديو', fr: 'Radio' },
      { key: this.badgeForAction('map'), ar: 'الخريطة', fr: 'Carte' },
      { key: this.badgeForAction('pause'), ar: 'حبّس شوية', fr: 'Pause' },
    ];

    gpMain.innerHTML = mainRows.map((r) => `<div><span>${r.key}</span><b lang="ar" dir="rtl">${r.ar}</b><small>${r.fr}</small></div>`).join('');
    gpMore.innerHTML = extraRows.map((r) => `<div><span>${r.key}</span><b lang="ar" dir="rtl">${r.ar}</b><small>${r.fr}</small></div>`).join('');
  }
}

export const gp = new GamepadEngine();
window.__tekhyatGamepad = gp;
