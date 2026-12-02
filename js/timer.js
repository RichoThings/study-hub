/* Focus (Pomodoro) timer engine. Keeps running while you move between pages,
   survives a reload (state in localStorage), and logs finished sessions. */
(function () {
  "use strict";
  const App = window.App, U = App.util;
  const KEY = "iiscStudyHub.timer";

  const T = (App.timer = {
    st: null,
    settings() { return App.store.state.focusSettings; },
    load() {
      try { this.st = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { this.st = null; }
      if (!this.st || !this.st.mode) this.st = this.fresh("focus");
      if (this.st.running) this.ensureTick();
      this.renderAll();
    },
    fresh(mode, keep = {}) {
      const s = this.settings();
      const min = mode === "focus" ? s.focus : mode === "long" ? s.long : s.short;
      return {
        mode, running: false, durationMs: min * 60000, remainingMs: min * 60000, endsAt: null, startedAt: null,
        course: keep.course || "", taskId: keep.taskId || "", label: keep.label || "", cycle: keep.cycle || 0,
      };
    },
    persist() { try { localStorage.setItem(KEY, JSON.stringify(this.st)); } catch (e) { /* ignore */ } },
    remaining() { return this.st.running ? Math.max(0, this.st.endsAt - Date.now()) : this.st.remainingMs; },
    elapsedMin() { return Math.floor((this.st.durationMs - this.remaining()) / 60000); },
    isActive() { return !!this.st && (this.st.running || this.st.remainingMs < this.st.durationMs); },

    start(opts = {}) {
      if (opts.minutes) {
        this.st = this.fresh("focus", this.st);
        this.st.durationMs = this.st.remainingMs = opts.minutes * 60000;
      }
      if (opts.course !== undefined) this.st.course = opts.course;
      if (opts.taskId !== undefined) this.st.taskId = opts.taskId;
      if (opts.label !== undefined) this.st.label = opts.label;
      if (!this.st.running) {
        this.st.running = true;
        this.st.endsAt = Date.now() + this.st.remainingMs;
        this.st.startedAt = this.st.startedAt || new Date().toISOString();
      }
      this.persist();
      this.ensureTick();
      this.renderAll();
    },
    pause() {
      if (!this.st.running) return;
      this.st.remainingMs = this.remaining();
      this.st.running = false;
      this.st.endsAt = null;
      this.persist();
      this.renderAll();
    },
    reset(mode) { this.st = this.fresh(mode || this.st.mode, this.st); this.persist(); this.renderAll(); },
    stopAndLog() {
      if (this.st.mode === "focus") {
        const m = this.elapsedMin();
        if (m >= 1) { this.log(m); App.ui.toast(`Logged ${U.fmtMin(m)} of focus`, "success"); }
      }
      this.st = this.fresh("focus", this.st);
      this.persist();
      this.renderAll();
    },
    log(minutes, extra = {}) {
      const st = App.store.state;
      st.sessions.push({
        id: U.uid("ses"), date: extra.date || U.today(), at: new Date().toISOString(), minutes: Math.round(minutes),
        course: extra.course !== undefined ? extra.course : this.st.course || "",
        note: extra.note !== undefined ? extra.note : this.st.label || "",
        taskId: extra.taskId !== undefined ? extra.taskId : this.st.taskId || "",
      });
      App.store.save();
    },
    complete() {
      const s = this.settings();
      if (this.st.mode === "focus") {
        const min = Math.round(this.st.durationMs / 60000);
        this.log(min);
        const cycle = (this.st.cycle || 0) + 1;
        const next = cycle % (s.longEvery || 4) === 0 ? "long" : "short";
        this.st = this.fresh(next, { ...this.st, cycle });
        this.notify("Focus session complete", `${min} minutes logged — take a ${next === "long" ? "long" : "short"} break.`);
        if (s.autoBreak) { this.st.running = true; this.st.endsAt = Date.now() + this.st.remainingMs; }
      } else {
        this.st = this.fresh("focus", this.st);
        this.notify("Break over", "Ready for the next focus session?");
      }
      this.persist();
      App.refreshShell();
      if (App.current && (App.current.page === "focus" || App.current.page === "dashboard")) App.refresh();
    },
    notify(title, body) {
      if (this.settings().sound) this.beep();
      App.ui.toast(`${title} — ${body}`, "success", 6000);
      try {
        if ("Notification" in window && Notification.permission === "granted") new Notification(title, { body });
      } catch (e) { /* ignore */ }
    },
    beep() {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        [880, 660, 990].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          const t0 = ctx.currentTime + i * 0.28;
          o.type = "sine"; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
          o.connect(g).connect(ctx.destination);
          o.start(t0); o.stop(t0 + 0.27);
        });
        setTimeout(() => ctx.close(), 1500);
      } catch (e) { /* audio not available */ }
    },
    ensureTick() { if (!this._iv) this._iv = setInterval(() => this.tick(), 1000); },
    tick() {
      if (this.st.running && this.remaining() <= 0) this.complete();
      this.renderAll();
      if (!this.st.running && this._iv) { clearInterval(this._iv); this._iv = null; }
    },
    fmt(ms) {
      const s = Math.ceil(ms / 1000);
      return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    },
    renderAll() { this.renderPill(); this.renderFace(); this.renderTitle(); },
    renderPill() {
      const slot = document.getElementById("timer-pill-slot");
      if (!slot || !this.st) return;
      if (!this.isActive()) { slot.innerHTML = ""; return; }
      const brk = this.st.mode !== "focus";
      const icon = this.st.running ? (brk ? "coffee" : "clock") : "pause";
      const key = icon + (brk ? "b" : "f");
      const btn = slot.querySelector(".timer-pill");
      if (btn && btn.dataset.key === key) {
        btn.querySelector(".tp-time").textContent = this.fmt(this.remaining()); // update in place so clicks aren't lost
        return;
      }
      slot.innerHTML = `<button class="timer-pill ${brk ? "break" : ""}" data-key="${key}" data-act="go" data-to="focus" title="Open the focus timer">${App.ui.icon(icon, 14)} <span class="tp-time">${this.fmt(this.remaining())}</span></button>`;
    },
    renderFace() {
      const el = document.getElementById("timer-time");
      if (!el) return;
      el.textContent = this.fmt(this.remaining());
      const ring = document.getElementById("timer-ring-fg");
      if (ring) {
        const c = Number(ring.dataset.c);
        const p = 1 - this.remaining() / this.st.durationMs;
        ring.setAttribute("stroke-dashoffset", (c * (1 - p)).toFixed(2));
      }
    },
    renderTitle() {
      if (this.st.running) document.title = `${this.fmt(this.remaining())} ${this.st.mode === "focus" ? "Focus" : "Break"} · IISc Study Hub`;
      else if (App.current) document.title = (App.current.mod.title ? App.current.mod.title + " · " : "") + "IISc Study Hub";
    },
  });

  /* minutes studied per day / per course, used by dashboard + focus pages */
  T.minutesOn = (iso) => U.sum(App.store.state.sessions.filter((s) => s.date === iso), (s) => s.minutes);
  T.goalFor = (iso) => {
    const p = App.store.state.profile;
    const d = U.dow(iso);
    return d === 0 || d === 6 ? Number(p.weekendGoalMin) || 0 : Number(p.dailyGoalMin) || 0;
  };
  T.streak = () => {
    // consecutive days (ending today, or yesterday if today has nothing yet) with >= 25 focus minutes
    let n = 0;
    let d = U.today();
    if (T.minutesOn(d) < 25) d = U.addDays(d, -1);
    while (T.minutesOn(d) >= 25) { n++; d = U.addDays(d, -1); }
    return n;
  };
})();
