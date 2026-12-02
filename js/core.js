/* IISc Study Hub — core: utilities, storage, router, events, UI helpers, app shell.
   Plain browser JavaScript (no build step) so the app runs by opening index.html. */
(function () {
  "use strict";
  const App = (window.App = window.App || {});
  App.pages = App.pages || {};
  App.actions = App.actions || {};
  App.VERSION = "1.1.0";
  /* the public web address of the app (GitHub Pages), shown in Settings → Phone & tablet */
  App.SITE_URL = "https://richothings.github.io/study-hub/";

  /* ======================= utilities ======================= */
  const pad = (n) => String(n).padStart(2, "0");
  const U = (App.util = {
    esc(v) {
      if (v === null || v === undefined) return "";
      return String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },
    uid(prefix = "id") {
      return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    },
    iso(d = new Date()) {
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    },
    today() { return U.iso(new Date()); },
    parse(iso) {
      if (!iso) return null;
      const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
      return new Date(y, (m || 1) - 1, d || 1);
    },
    addDays(iso, n) { const d = U.parse(iso); d.setDate(d.getDate() + n); return U.iso(d); },
    daysBetween(a, b) { return Math.round((U.parse(b) - U.parse(a)) / 86400000); },
    dow(iso) { return U.parse(iso).getDay(); },
    weekStart(iso) { const d = U.parse(iso); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return U.iso(d); },
    DAYS: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    DAYS_LONG: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    MONTHS: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    fmtDate(iso, withYear) {
      const d = U.parse(iso);
      if (!d || isNaN(d)) return "";
      return `${U.DAYS[d.getDay()]}, ${d.getDate()} ${U.MONTHS[d.getMonth()]}` + (withYear ? ` ${d.getFullYear()}` : "");
    },
    fmtShort(iso, withYear) {
      const d = U.parse(iso);
      if (!d || isNaN(d)) return "";
      return `${d.getDate()} ${U.MONTHS[d.getMonth()]}` + (withYear ? ` ${d.getFullYear()}` : "");
    },
    rel(iso) {
      const n = U.daysBetween(U.today(), iso);
      if (n === 0) return "today";
      if (n === 1) return "tomorrow";
      if (n === -1) return "yesterday";
      if (n > 0 && n < 60) return `in ${n} days`;
      if (n < 0 && n > -60) return `${-n} days ago`;
      return U.fmtShort(iso, true);
    },
    t2m(t) { if (!t) return 0; const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); },
    m2t(m) { m = Math.max(0, Math.round(m)); return pad(Math.floor(m / 60) % 24) + ":" + pad(m % 60); },
    fmtTime(t) {
      if (!t) return "";
      const fmt = (App.store && App.store.state && App.store.state.profile.timeFormat) || "12h";
      if (fmt === "24h") return t;
      let [h, m] = String(t).split(":").map(Number);
      const ap = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      return `${h}:${pad(m || 0)} ${ap}`;
    },
    fmtMin(min) {
      min = Math.round(min || 0);
      if (min < 60) return min + "m";
      const h = Math.floor(min / 60), m = min % 60;
      return m ? `${h}h ${m}m` : `${h}h`;
    },
    nowMin() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); },
    clamp(x, a, b) { return Math.min(b, Math.max(a, x)); },
    sum(arr, f = (x) => x) { return arr.reduce((s, x) => s + (Number(f(x)) || 0), 0); },
    groupBy(arr, f) { const o = {}; for (const x of arr) { const k = f(x); (o[k] = o[k] || []).push(x); } return o; },
    sortBy(arr, f) {
      return [...arr].sort((a, b) => { const x = f(a), y = f(b); return x < y ? -1 : x > y ? 1 : 0; });
    },
    uniq(arr) { return [...new Set(arr)]; },
    debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; },
    hash(str) { let h = 0; str = String(str || ""); for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); },
    normCode(code) {
      return String(code || "").toUpperCase().replace(/\s+/g, " ").trim().replace(/^([A-Z]+)\s*(\d)/, "$1 $2");
    },
    plural(n, w, many) { return `${n} ${n === 1 ? w : many || w + "s"}`; },
    download(name, text, mime = "text/plain") {
      const blob = new Blob([text], { type: mime });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
    },
    async copy(text) {
      try { await navigator.clipboard.writeText(text); return true; } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        let ok = false; try { ok = document.execCommand("copy"); } catch (e2) { /* ignore */ }
        ta.remove();
        return ok;
      }
    },
    _scripts: {},
    loadScript(src) {
      if (!U._scripts[src]) {
        U._scripts[src] = new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = src; s.async = true;
          s.onload = () => resolve();
          s.onerror = () => { delete U._scripts[src]; reject(new Error("Could not load " + src)); };
          document.head.appendChild(s);
        });
      }
      return U._scripts[src];
    },
    loadCSS(href) {
      if (document.querySelector(`link[data-href="${href}"]`)) return;
      const l = document.createElement("link");
      l.rel = "stylesheet"; l.href = href; l.dataset.href = href;
      document.head.appendChild(l);
    },
  });

  /* ======================= storage ======================= */
  const KEY = "iiscStudyHub.v1";
  function defaults() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      onboarded: false,
      profile: {
        name: "", programme: "BS (Research)", batch: 2026, currentSem: 1, intendedMajor: "",
        semStart: "", semEnd: "", timeFormat: "12h", theme: "auto",
        dailyGoalMin: 240, weekendGoalMin: 300,
      },
      timetables: [{ id: "tt_sem1", label: "Semester 1 (Aug–Dec 2026)", sem: 1, slots: [] }],
      activeTimetable: "tt_sem1",
      myCourses: [],
      customCourses: [],
      tasks: [],
      exams: [],
      plan: {
        settings: {
          blockMin: 50, breakMin: 10, weekdayTargetMin: 180, weekendTargetMin: 300,
          weekdayWindows: [["06:30", "08:00"], ["17:30", "19:30"], ["20:30", "23:00"]],
          weekendWindows: [["09:00", "12:30"], ["15:00", "18:00"], ["20:00", "22:30"]],
          codingPerWeek: 3, weights: {}, includeSunday: true,
        },
        blocks: [], generatedAt: null,
      },
      planDone: {},
      revision: [],
      sessions: [],
      focusSettings: { focus: 25, short: 5, long: 15, longEvery: 4, autoBreak: true, sound: true },
      notes: [],
      cards: [],
      opps: { tracked: {}, custom: [] },
      inbox: { items: [], state: {}, lastSync: null },
      outreach: [],
      scholar: { income: "", category: "", gender: "", state: "", pwd: false, docs: {} },
      cv: null,
      coding: { files: [], activeFile: null, progress: {}, stdin: "", fontSize: 14 },
      ui: {},
      dismissed: {},
      lastExport: null,
      lastBackup: null,
    };
  }
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  function merge(base, saved) {
    if (!isObj(saved)) return base;
    const out = { ...saved };
    for (const k of Object.keys(base)) {
      if (!(k in saved)) out[k] = base[k];
      else if (isObj(base[k]) && isObj(saved[k]) && Object.keys(base[k]).length) out[k] = merge(base[k], saved[k]);
    }
    return out;
  }

  const store = (App.store = {
    state: null,
    load() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { console.warn("Bad saved state", e); }
      this.state = merge(defaults(), saved || {});
      return this.state;
    },
    saveNow(skipBackup) {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.state));
      } catch (e) {
        console.error(e);
        App.ui && App.ui.toast("Couldn't save — browser storage may be full. Export a backup in Settings.", "danger", 5000);
      }
      if (!skipBackup && App.backup) App.backup.queue();
    },
    update(fn, opts = {}) {
      fn(this.state);
      this.save();
      if (opts.render !== false) App.refresh();
      if (opts.shell !== false) App.refreshShell && App.refreshShell();
    },
    exportJSON() {
      return JSON.stringify({ app: "iisc-study-hub", version: App.VERSION, exportedAt: new Date().toISOString(), state: this.state }, null, 1);
    },
    importJSON(text) {
      const obj = JSON.parse(text);
      const st = obj && obj.state ? obj.state : obj;
      if (!isObj(st) || !isObj(st.profile)) throw new Error("This file doesn't look like a Study Hub backup.");
      this.state = merge(defaults(), st);
      this.saveNow();
    },
    reset() {
      this.state = defaults();
      this.saveNow();
    },
    defaults,
  });
  const saveSoon = U.debounce(() => store.saveNow(), 250);
  // every real change stamps the time, so restoring a backup from another device can tell which copy is newer
  store.save = () => { if (store.state) store.state.updatedAt = new Date().toISOString(); saveSoon(); };
  window.addEventListener("beforeunload", () => store.state && store.saveNow(true));

  /* ======================= UI helpers ======================= */
  const ICONS = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    "check-square": '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    "book-open": '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    edit: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    square: '<rect x="4" y="4" width="16" height="16" rx="2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    "chevron-right": '<polyline points="9 18 15 12 9 6"/>',
    "chevron-left": '<polyline points="15 18 9 12 15 6"/>',
    "chevron-down": '<polyline points="6 9 12 15 18 9"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    trending: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    coffee: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    circle: '<circle cx="12" cy="12" r="9"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    "x-circle": '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  };

  const ui = (App.ui = {
    icon(name, size = 18, cls = "") {
      return `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.circle}</svg>`;
    },
    toast(msg, kind = "", ms = 2600) {
      const root = document.getElementById("toast-root");
      if (!root) return;
      const t = document.createElement("div");
      t.className = "toast " + kind;
      t.textContent = msg;
      root.appendChild(t);
      setTimeout(() => { t.style.transition = "opacity .2s"; t.style.opacity = "0"; setTimeout(() => t.remove(), 220); }, ms);
    },
    modal({ title, body, actions = [], wide = false, onOpen, onClose, dismissable = true }) {
      const root = document.getElementById("modal-root");
      const wrap = document.createElement("div");
      wrap.className = "modal-backdrop";
      wrap.innerHTML = `<div class="modal ${wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${U.esc(title)}">
        <div class="modal-head"><h3>${U.esc(title)}</h3><button class="icon-btn" type="button" data-close aria-label="Close">${ui.icon("x")}</button></div>
        <div class="modal-body">${body}</div>
        ${actions.length ? `<div class="modal-foot">${actions.map((a, i) => `<button type="button" class="btn ${a.kind || ""}" data-modal-action="${i}" ${a.style ? `style="${a.style}"` : ""}>${a.icon ? ui.icon(a.icon, 16) : ""}${U.esc(a.label)}</button>`).join("")}</div>` : ""}
      </div>`;
      root.appendChild(wrap);
      let closed = false;
      const prevFocus = document.activeElement;
      function close(silent) {
        if (closed) return;
        closed = true;
        wrap.remove();
        document.removeEventListener("keydown", onKey, true);
        if (!silent && onClose) onClose();
        if (prevFocus && prevFocus.focus && document.body.contains(prevFocus)) prevFocus.focus();
      }
      function onKey(e) {
        if (e.key === "Escape" && dismissable && root.lastElementChild === wrap) { e.stopPropagation(); close(); }
      }
      document.addEventListener("keydown", onKey, true);
      wrap.addEventListener("mousedown", (e) => { if (e.target === wrap && dismissable) close(); });
      wrap.querySelector("[data-close]").addEventListener("click", () => close());
      wrap.querySelectorAll("[data-modal-action]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const a = actions[+btn.dataset.modalAction];
          if (a.submit) {
            const f = wrap.querySelector("form");
            if (f) { f.requestSubmit(); return; }
          }
          const r = a.onClick ? await a.onClick(wrap, handle) : undefined;
          if (r !== false) close(true);
        });
      });
      const handle = { el: wrap, close };
      if (onOpen) onOpen(wrap, handle);
      setTimeout(() => {
        const f = wrap.querySelector("[autofocus]") || wrap.querySelector(".modal-body input:not([type=hidden]):not([type=checkbox]):not([type=radio]), .modal-body textarea, .modal-body select");
        if (f) f.focus();
      }, 30);
      return handle;
    },
    confirm(message, { title = "Are you sure?", okLabel = "OK", danger = false } = {}) {
      return new Promise((resolve) => {
        ui.modal({
          title,
          body: `<p>${message}</p>`,
          actions: [
            { label: "Cancel", kind: "ghost", onClick: () => resolve(false) },
            { label: okLabel, kind: danger ? "danger" : "primary", onClick: () => resolve(true) },
          ],
          onClose: () => resolve(false),
        });
      });
    },
    fieldHTML(f) {
      const id = "f_" + f.name + "_" + Math.random().toString(36).slice(2, 6);
      const req = f.required ? "required" : "";
      const full = f.full ? "full" : "";
      const hint = f.hint ? `<span class="hint">${f.hint}</span>` : "";
      const val = f.value === undefined || f.value === null ? "" : f.value;
      const label = U.esc(f.label || "");
      switch (f.type) {
        case "textarea":
          return `<label class="field ${full}" for="${id}">${label}<textarea id="${id}" name="${f.name}" rows="${f.rows || 4}" placeholder="${U.esc(f.placeholder || "")}" ${req}>${U.esc(val)}</textarea>${hint}</label>`;
        case "select": {
          const opts = (f.options || []).map((o) => {
            const v = typeof o === "object" ? o.value : o;
            const l = typeof o === "object" ? o.label : o;
            return `<option value="${U.esc(v)}" ${String(v) === String(val) ? "selected" : ""}>${U.esc(l)}</option>`;
          }).join("");
          return `<label class="field ${full}" for="${id}">${label}<select id="${id}" name="${f.name}" ${req}>${opts}</select>${hint}</label>`;
        }
        case "checkbox":
          return `<label class="check ${full}" style="${f.full ? "grid-column:1/-1" : ""}"><input type="checkbox" name="${f.name}" ${val ? "checked" : ""}> ${label}</label>`;
        case "checkboxes": {
          const sel = (Array.isArray(val) ? val : []).map(String);
          return `<div class="field ${full}" style="display:flex;flex-direction:column;gap:6px"><span style="font-size:13px;font-weight:550;color:var(--text-2)">${label}</span><div class="checks">${(f.options || []).map((o) => {
            const v = typeof o === "object" ? o.value : o;
            const l = typeof o === "object" ? o.label : o;
            return `<label class="check"><input type="checkbox" name="${f.name}" value="${U.esc(v)}" ${sel.includes(String(v)) ? "checked" : ""}> ${U.esc(l)}</label>`;
          }).join("")}</div>${hint}</div>`;
        }
        case "html":
          return `<div class="${full}">${f.html}</div>`;
        case "course":
          return `<label class="field ${full}" for="${id}">${label}<input id="${id}" type="text" name="${f.name}" value="${U.esc(val)}" list="dl-courses" placeholder="${U.esc(f.placeholder || "e.g. UMA 102")}" ${req}>${hint}</label>`;
        default:
          return `<label class="field ${full}" for="${id}">${label}<input id="${id}" type="${f.type || "text"}" name="${f.name}" value="${U.esc(val)}" placeholder="${U.esc(f.placeholder || "")}" ${f.min !== undefined ? `min="${f.min}"` : ""} ${f.max !== undefined ? `max="${f.max}"` : ""} ${f.step !== undefined ? `step="${f.step}"` : ""} ${req}>${hint}</label>`;
      }
    },
    form({ title, fields, submitLabel = "Save", wide = false, intro = "", extraActions = [] }) {
      return new Promise((resolve) => {
        let done = false;
        const finish = (v) => { if (!done) { done = true; resolve(v); } };
        const body = `${intro ? `<p class="muted">${intro}</p>` : ""}<form class="form-grid" autocomplete="off">${fields.map(ui.fieldHTML).join("")}<button type="submit" hidden></button></form>`;
        const m = ui.modal({
          title, body, wide,
          actions: [
            ...extraActions.map((a) => ({ ...a, onClick: async (el, h) => { const r = await a.onClick(el, h); if (r !== false) finish(null); return r; } })),
            { label: "Cancel", kind: "ghost", onClick: () => finish(null) },
            { label: submitLabel, kind: "primary", submit: true },
          ],
          onClose: () => finish(null),
        });
        const form = m.el.querySelector("form");
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (!form.reportValidity()) return;
          const values = App.readForm(form);
          for (const f of fields) if (f.type === "number" && values[f.name] !== "" && values[f.name] !== undefined) values[f.name] = Number(values[f.name]);
          finish(values);
          m.close(true);
        });
      });
    },
    empty(icon, title, text = "", action = "") {
      return `<div class="empty">${ui.icon(icon, 34)}<h3>${U.esc(title)}</h3>${text ? `<p class="small">${text}</p>` : ""}${action}</div>`;
    },
    tabs(items, active, act) {
      return `<div class="tabs" role="tablist">${items.map((t) => `<button type="button" role="tab" class="tab ${t.id === active ? "active" : ""}" data-act="${act}" data-tab="${t.id}">${t.icon ? ui.icon(t.icon, 16) : ""}${U.esc(t.label)}${t.count ? ` <span class="badge">${t.count}</span>` : ""}</button>`).join("")}</div>`;
    },
    ring(pct, size = 64, stroke = 7, inner = "") {
      const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = U.clamp(pct || 0, 0, 1);
      return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p >= 1 ? "var(--success)" : "var(--accent)"}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - p)).toFixed(2)}"/></svg><div class="ring-label">${inner}</div></div>`;
    },
    progress(pct, cls = "") {
      return `<div class="progress ${cls}"><span style="width:${(U.clamp(pct || 0, 0, 1) * 100).toFixed(1)}%"></span></div>`;
    },
    HUES: [226, 262, 290, 328, 6, 24, 40, 140, 166, 188, 204, 96, 246, 350, 60, 176],
    hue(code) { return ui.HUES[U.hash(U.normCode(code)) % ui.HUES.length]; },
    courseChip(code, link = true) {
      if (!code) return "";
      const c = U.normCode(code);
      const inner = `<span class="course-chip" style="--c:${ui.hue(c)}">${U.esc(c)}</span>`;
      return link && App.data && App.data.course(c) ? `<a href="#/courses/${encodeURIComponent(c)}" title="${U.esc(App.data.courseTitle(c))}" style="text-decoration:none">${inner}</a>` : inner;
    },
    extLink(url, label) {
      if (!url) return "";
      return `<a href="${U.esc(url)}" target="_blank" rel="noopener noreferrer">${U.esc(label || url)} ${ui.icon("external", 13)}</a>`;
    },
  });

  App.readForm = function (form) {
    const out = {};
    for (const el of form.elements) {
      if (!el.name || el.disabled) continue;
      if (el.type === "checkbox") {
        const group = form.querySelectorAll(`input[type=checkbox][name="${el.name}"]`);
        if (group.length > 1 || el.hasAttribute("value")) {
          out[el.name] = out[el.name] || [];
          if (el.checked) out[el.name].push(el.value);
        } else out[el.name] = el.checked;
      } else if (el.type === "radio") {
        if (el.checked) out[el.name] = el.value;
      } else if (el.tagName === "SELECT" && el.multiple) {
        out[el.name] = [...el.selectedOptions].map((o) => o.value);
      } else if (el.type !== "submit" && el.type !== "button") {
        out[el.name] = el.value;
      }
    }
    return out;
  };

  /* ======================= theme ======================= */
  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  App.theme = {
    apply() {
      const pref = store.state.profile.theme || "auto";
      const dark = pref === "dark" || (pref === "auto" && mq && mq.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      try { localStorage.setItem("iiscStudyHub.theme", pref); } catch (e) { /* ignore */ }
    },
    toggle() {
      const cur = document.documentElement.dataset.theme;
      store.state.profile.theme = cur === "dark" ? "light" : "dark";
      store.save();
      this.apply();
      App.refreshShell();
      if (App.onThemeChange) App.onThemeChange();
    },
  };
  if (mq && mq.addEventListener) mq.addEventListener("change", () => store.state && App.theme.apply());

  /* ======================= router ======================= */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    return { page: parts[0] || "dashboard", params: parts.slice(1) };
  }
  App.link = (...parts) => "#/" + parts.map((p) => encodeURIComponent(p)).join("/");
  App.go = (...parts) => {
    const target = App.link(...parts);
    if (location.hash === target) App.renderView();
    else location.hash = target;
  };
  App.current = null;
  App.renderView = function (keepScroll) {
    const { page, params } = parseHash();
    const mod = App.pages[page] || App.pages.dashboard;
    const pageId = App.pages[page] ? page : "dashboard";
    const main = document.getElementById("main");
    const view = document.getElementById("view");
    const same = App.current && App.current.key === location.hash;
    const scroll = keepScroll && same ? main.scrollTop : 0;
    if (App.current && App.current.mod.unmount) {
      try { App.current.mod.unmount(); } catch (e) { console.error(e); }
    }
    App.current = { mod, page: pageId, params, key: location.hash };
    let html;
    try {
      html = mod.render(params);
    } catch (e) {
      console.error(e);
      html = `<div class="card error-card"><h3>Something went wrong on this page</h3><p>Your data is safe. Try another page, or reload.</p><pre>${U.esc(e && e.stack ? e.stack : e)}</pre></div>`;
    }
    view.className = "view" + (mod.wide ? " wide" : "");
    view.innerHTML = html;
    try { if (mod.mount) mod.mount(params, view); } catch (e) { console.error(e); }
    main.scrollTop = scroll;
    document.title = (mod.title ? mod.title + " · " : "") + "IISc Study Hub";
    const tt = document.getElementById("topbar-title");
    if (tt) tt.textContent = mod.title || "";
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.page === pageId));
    if (!same) document.getElementById("app").classList.remove("nav-open");
  };
  App.refresh = () => { if (App.current) App.renderView(true); };

  /* ======================= events (delegation) ======================= */
  function findAction(name) {
    const mod = App.current && App.current.mod;
    return (mod && mod.actions && mod.actions[name]) || App.actions[name];
  }
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act]");
    if (!el || el.disabled) return;
    const fn = findAction(el.dataset.act);
    if (!fn) { console.warn("No action for", el.dataset.act); return; }
    if (el.tagName !== "INPUT") ev.preventDefault();
    try { fn(el, ev); } catch (e) { console.error(e); ui.toast("Oops: " + e.message, "danger"); }
  });
  document.addEventListener("change", (ev) => {
    const el = ev.target.closest("[data-change]");
    if (!el) return;
    const fn = findAction(el.dataset.change);
    if (fn) fn(el, ev);
  });
  document.addEventListener("input", (ev) => {
    const el = ev.target.closest("[data-input]");
    if (!el) return;
    const fn = findAction(el.dataset.input);
    if (fn) fn(el, ev);
  });
  document.addEventListener("submit", (ev) => {
    const form = ev.target.closest("form[data-submit]");
    if (!form) return;
    ev.preventDefault();
    const fn = findAction(form.dataset.submit);
    if (fn) fn(form, App.readForm(form), ev);
  });
  document.addEventListener("keydown", (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      App.actions.openSearch && App.actions.openSearch();
    }
  });

  /* ======================= shell ======================= */
  App.nav = [
    { id: "dashboard", label: "Today", icon: "home" },
    { id: "timetable", label: "Timetable", icon: "calendar" },
    { id: "planner", label: "Planner", icon: "check-square" },
    { id: "inbox", label: "College inbox", icon: "mail" },
    { id: "focus", label: "Focus timer", icon: "clock" },
    { section: "Academics" },
    { id: "courses", label: "Courses", icon: "book-open" },
    { id: "programme", label: "Programme & majors", icon: "map" },
    { id: "grades", label: "Grades & CGPA", icon: "award" },
    { id: "notes", label: "Notes & flashcards", icon: "file-text" },
    { id: "guide", label: "Study guide", icon: "compass" },
    { section: "Career" },
    { id: "opps", label: "Internships", icon: "briefcase" },
    { id: "scholarships", label: "Scholarships", icon: "star" },
    { id: "cv", label: "CV builder", icon: "user" },
    { section: "Skills" },
    { id: "coding", label: "Coding lab", icon: "code" },
    { section: " " },
    { id: "settings", label: "Settings & backup", icon: "sliders" },
  ];

  App.yearOfStudy = () => Math.max(1, Math.ceil((Number(store.state.profile.currentSem) || 1) / 2));
  App.semWeek = function () {
    const p = store.state.profile;
    if (!p.semStart) return null;
    const d = U.daysBetween(p.semStart, U.today());
    if (d < 0) return null;
    if (p.semEnd && U.daysBetween(U.today(), p.semEnd) < 0) return null;
    return Math.floor(d / 7) + 1;
  };

  App.buildShell = function () {
    document.getElementById("app").innerHTML = `
      <aside class="sidebar" id="sidebar" aria-label="Main navigation">
        <div class="brand"><div class="brand-logo">SH</div><div><div class="brand-name">IISc Study Hub</div><div class="brand-sub" id="brand-sub"></div></div></div>
        <nav class="nav" id="nav"></nav>
        <div class="sidebar-foot" id="sidebar-foot"></div>
      </aside>
      <div class="scrim" data-act="closeNav"></div>
      <div class="main-wrap">
        <header class="topbar">
          <button class="icon-btn menu-btn" data-act="openNav" aria-label="Open menu">${ui.icon("menu")}</button>
          <div class="topbar-title" id="topbar-title"></div>
          <div class="spacer"></div>
          <span id="timer-pill-slot"></span>
          <button class="btn sm hide-sm" data-act="openSearch" title="Search courses, internships, lessons, notes">${ui.icon("search", 15)} Search <kbd>Ctrl K</kbd></button>
          <button class="icon-btn show-sm" data-act="openSearch" aria-label="Search">${ui.icon("search")}</button>
          <button class="btn sm primary" data-act="quickTask" title="Add a task">${ui.icon("plus", 15)}<span class="hide-sm">Task</span></button>
          <button class="icon-btn" data-act="toggleTheme" aria-label="Toggle dark mode" id="theme-btn"></button>
        </header>
        <main class="main" id="main"><div class="view" id="view"></div></main>
      </div>`;
    App.refreshShell();
  };

  App.refreshShell = function () {
    const st = store.state;
    const nav = document.getElementById("nav");
    if (!nav) return;
    const today = U.today();
    const overdue = st.tasks.filter((t) => !t.done && t.due && t.due <= today).length;
    const inboxNew = (st.inbox.items || []).filter((m) => m.important && !(st.inbox.state[m.id] && st.inbox.state[m.id].status)).length;
    const badges = { planner: overdue, inbox: inboxNew };
    const cur = App.current ? App.current.page : "";
    nav.innerHTML = App.nav.map((n) => {
      if (n.section !== undefined) return `<div class="nav-section">${U.esc(n.section)}</div>`;
      const b = badges[n.id] ? `<span class="badge danger">${badges[n.id]}</span>` : "";
      return `<a href="#/${n.id}" data-page="${n.id}" class="${cur === n.id ? "active" : ""}">${ui.icon(n.icon)}<span>${U.esc(n.label)}</span>${b}</a>`;
    }).join("");
    const p = st.profile;
    const wk = App.semWeek();
    document.getElementById("brand-sub").textContent = `${p.programme || "BS (Research)"} · Sem ${p.currentSem}${wk ? ` · Wk ${wk}` : ""}`;
    const tb = document.getElementById("theme-btn");
    if (tb) tb.innerHTML = ui.icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon");
    const foot = document.getElementById("sidebar-foot");
    if (foot) {
      const b = App.backup ? App.backup.statusLine() : "";
      foot.innerHTML = `${b}<div class="mt-1">Data is saved in this browser.</div>`;
    }
    if (App.timer) App.timer.renderPill();
  };

  /* global actions */
  Object.assign(App.actions, {
    openNav() { document.getElementById("app").classList.add("nav-open"); },
    closeNav() { document.getElementById("app").classList.remove("nav-open"); },
    toggleTheme() { App.theme.toggle(); },
    go(el) { App.go(...String(el.dataset.to).split("/")); },
    openUrl(el) { window.open(el.dataset.url, "_blank", "noopener"); },
    copyText(el) {
      const src = el.dataset.copyFrom ? document.querySelector(el.dataset.copyFrom) : null;
      const text = src ? (src.value !== undefined ? src.value : src.textContent) : el.dataset.copy || "";
      U.copy(text).then((ok) => ui.toast(ok ? "Copied to clipboard" : "Couldn't copy", ok ? "success" : "danger"));
    },
  });
})();
