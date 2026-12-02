/* Focus timer page: Pomodoro controls, session log, and study statistics. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;
  const MODES = [{ id: "focus", label: "Focus" }, { id: "short", label: "Short break" }, { id: "long", label: "Long break" }];

  function timerCard() {
    const T = App.timer, st = T.st;
    const size = 230, stroke = 10, r = (size - stroke) / 2, c = 2 * Math.PI * r;
    const p = 1 - T.remaining() / st.durationMs;
    const courses = D.currentCourses();
    const isBreak = st.mode !== "focus";
    return `<div class="card">
      <div class="row between mb-1">
        <div class="btn-group">${MODES.map((m) => `<button class="btn sm ${st.mode === m.id ? "active" : ""}" data-act="setMode" data-mode="${m.id}" ${st.running ? "disabled" : ""}>${m.label}</button>`).join("")}</div>
        <button class="icon-btn" data-act="timerSettings" title="Timer settings">${ui.icon("sliders")}</button>
      </div>
      <div class="timer-face">
        <div class="ring" style="width:${size}px;height:${size}px">
          <svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${stroke}"/>
          <circle id="timer-ring-fg" data-c="${c.toFixed(2)}" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${isBreak ? "var(--success)" : "var(--accent)"}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - p)).toFixed(2)}"/></svg>
          <div class="ring-label"><div class="timer-mode">${isBreak ? "Break" : "Focus"}${st.cycle ? ` · #${st.cycle + (isBreak ? 0 : 1)}` : ""}</div><div class="timer-time" id="timer-time">${App.timer.fmt(T.remaining())}</div>
            <div class="small muted mt-1">${st.course ? esc(st.course) : isBreak ? "Stretch, water, walk" : "No course selected"}</div></div>
        </div>
      </div>
      ${isBreak ? "" : `<div class="form-grid mt-2">
        <label class="field">Course<select data-change="timerCourse"><option value="">— none —</option>${courses.map((cc) => `<option value="${esc(cc)}" ${cc === st.course ? "selected" : ""}>${esc(cc)} · ${esc(App.data.courseTitle(cc)).slice(0, 34)}</option>`).join("")}${st.course && !courses.includes(st.course) ? `<option selected>${esc(st.course)}</option>` : ""}</select></label>
        <label class="field">Working on<input type="text" value="${esc(st.label)}" data-change="timerLabel" placeholder="e.g. Problem set 3, Q1–Q4"></label>
      </div>`}
      <div class="row mt-3" style="justify-content:center">
        ${st.running ? `<button class="btn lg" data-act="timerPause">${ui.icon("pause", 18)} Pause</button>` : `<button class="btn lg primary" data-act="timerStart">${ui.icon("play", 18)} ${T.isActive() ? "Resume" : "Start"}</button>`}
        <button class="btn lg" data-act="timerReset" title="Reset this timer">${ui.icon("refresh", 18)}</button>
        ${!isBreak && T.isActive() ? `<button class="btn lg" data-act="timerStop" title="Stop now and log the minutes so far">${ui.icon("square", 18)} Stop & log</button>` : ""}
        ${isBreak ? `<button class="btn lg" data-act="skipBreak">Skip break</button>` : ""}
      </div>
      <p class="tiny muted center mt-2 mb-0">The timer keeps running when you switch pages. Finished focus sessions are logged automatically.</p>
    </div>`;
  }

  function niceStep(maxMin) {
    const h = maxMin / 60;
    return h <= 4 ? 60 : h <= 8 ? 120 : 240;
  }
  function barChart(days) {
    const W = 600, Hh = 190, padL = 36, padR = 6, padT = 12, padB = 26;
    const max = Math.max(60, ...days.map((d) => Math.max(d.min, d.goal)));
    const step = niceStep(max);
    const top = Math.ceil(max / step) * step;
    const pw = W - padL - padR, ph = Hh - padT - padB;
    const slot = pw / days.length, bw = Math.max(6, slot - 8);
    const y = (m) => padT + ph - (m / top) * ph;
    let g = "";
    for (let m = 0; m <= top; m += step) g += `<line class="grid-line" x1="${padL}" x2="${W - padR}" y1="${y(m)}" y2="${y(m)}"/><text x="${padL - 6}" y="${y(m) + 4}" text-anchor="end">${m / 60}h</text>`;
    const today = U.today();
    days.forEach((d, i) => {
      const x = padL + i * slot + (slot - bw) / 2;
      const hgt = (d.min / top) * ph;
      const base = padT + ph;
      if (hgt > 0) {
        const r = Math.min(4, hgt, bw / 2);
        const yt = base - hgt;
        g += `<path class="bar" d="M${x},${base} L${x},${yt + r} Q${x},${yt} ${x + r},${yt} L${x + bw - r},${yt} Q${x + bw},${yt} ${x + bw},${yt + r} L${x + bw},${base} Z"><title>${U.fmtDate(d.date)}: ${U.fmtMin(d.min)} (goal ${U.fmtMin(d.goal)})</title></path>`;
      }
      g += `<rect x="${padL + i * slot}" y="${padT}" width="${slot}" height="${ph}" fill="transparent"><title>${U.fmtDate(d.date)}: ${U.fmtMin(d.min)} (goal ${U.fmtMin(d.goal)})</title></rect>`;
      if (d.goal) g += `<line x1="${x - 2}" x2="${x + bw + 2}" y1="${y(d.goal)}" y2="${y(d.goal)}" stroke="var(--text-2)" stroke-width="1.5" stroke-dasharray="3 2" pointer-events="none"/>`;
      g += `<text x="${x + bw / 2}" y="${Hh - 9}" text-anchor="middle" style="${d.date === today ? "font-weight:700;fill:var(--text)" : ""}">${U.DAYS[U.dow(d.date)][0]}${U.parse(d.date).getDate()}</text>`;
    });
    return `<svg class="chart" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Focus minutes per day for the last ${days.length} days">${g}</svg>`;
  }

  function heatmap() {
    const weeks = 18;
    const today = U.today();
    const start = U.addDays(U.weekStart(today), -7 * (weeks - 1));
    const byDay = {};
    for (const s of S().sessions) byDay[s.date] = (byDay[s.date] || 0) + s.minutes;
    let cells = "";
    for (let w = 0; w < weeks; w++) {
      for (let k = 0; k < 7; k++) {
        const d = U.addDays(start, w * 7 + k);
        if (d > today) { cells += `<div class="heat" style="visibility:hidden"></div>`; continue; }
        const m = byDay[d] || 0;
        const lvl = m === 0 ? "" : m <= 30 ? "l1" : m <= 90 ? "l2" : m <= 180 ? "l3" : "l4";
        cells += `<div class="heat ${lvl}" title="${U.fmtDate(d, true)}: ${U.fmtMin(m)}"></div>`;
      }
    }
    return `<div class="heatmap">${cells}</div>
      <div class="row small muted mt-1" style="gap:5px">Less <span class="heat"></span><span class="heat l1"></span><span class="heat l2"></span><span class="heat l3"></span><span class="heat l4"></span> More <span class="tiny" style="margin-left:8px">(rows Mon→Sun)</span></div>`;
  }

  function statsCard() {
    const st = S(), today = U.today();
    const days = [];
    for (let i = 13; i >= 0; i--) { const d = U.addDays(today, -i); days.push({ date: d, min: App.timer.minutesOn(d), goal: App.timer.goalFor(d) }); }
    const wk = U.weekStart(today);
    const weekSessions = st.sessions.filter((s) => s.date >= wk && s.date <= today);
    const weekMin = U.sum(weekSessions, (s) => s.minutes);
    const monthKey = today.slice(0, 7);
    const monthMin = U.sum(st.sessions.filter((s) => s.date.startsWith(monthKey)), (s) => s.minutes);
    const allMin = U.sum(st.sessions, (s) => s.minutes);
    const perCourse = U.groupBy(weekSessions, (s) => s.course || "Other");
    const rows = U.sortBy(Object.entries(perCourse).map(([c, list]) => [c, U.sum(list, (s) => s.minutes)]), (x) => -x[1]);
    const maxC = rows.length ? rows[0][1] : 1;
    return `<div class="card">
      <div class="card-title mb-2">${ui.icon("chart")} Your study stats</div>
      <div class="grid cols-4 mb-2">
        <div class="stat"><span class="stat-label">Today</span><span class="stat-value" style="font-size:1.25rem">${U.fmtMin(App.timer.minutesOn(today))}</span></div>
        <div class="stat"><span class="stat-label">This week</span><span class="stat-value" style="font-size:1.25rem">${U.fmtMin(weekMin)}</span></div>
        <div class="stat"><span class="stat-label">This month</span><span class="stat-value" style="font-size:1.25rem">${U.fmtMin(monthMin)}</span></div>
        <div class="stat"><span class="stat-label">All time</span><span class="stat-value" style="font-size:1.25rem">${U.fmtMin(allMin)}</span></div>
      </div>
      <div class="small strong mb-1">Focus minutes, last 14 days <span class="muted" style="font-weight:400">· dashed line = daily goal</span></div>
      ${barChart(days)}
      <div class="small strong mt-2 mb-1">This week by course</div>
      ${rows.length ? rows.map(([c, m]) => `<div class="hbar"><span class="truncate">${c === "Other" ? `<span class="small muted">No course</span>` : ui.courseChip(c)}</span><div class="track"><div class="fill" style="width:${((100 * m) / maxC).toFixed(1)}%;background:var(--accent)"></div></div><span class="small" style="text-align:right">${U.fmtMin(m)}</span></div>`).join("") : `<p class="small muted mb-0">No sessions this week yet.</p>`}
      <div class="small strong mt-3 mb-1">Consistency</div>
      ${heatmap()}
    </div>`;
  }

  function logCard() {
    const st = S(), today = U.today();
    const todays = st.sessions.filter((s) => s.date === today).slice().reverse();
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("clock")} Today's sessions</div><button class="btn sm" data-act="manualLog">${ui.icon("plus", 14)} Log time manually</button></div>
      ${todays.length ? `<div class="list">${todays.map((s) => `<div class="list-item"><span class="small muted nowrap">${new Date(s.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>${s.course ? ui.courseChip(s.course) : ""}<span class="grow small truncate">${esc(s.note || "")}</span><span class="strong nowrap">${U.fmtMin(s.minutes)}</span><button class="icon-btn sm danger" data-act="delSession" data-id="${s.id}" title="Delete">${ui.icon("trash", 14)}</button></div>`).join("")}</div>` :
        `<p class="small muted mb-0">No sessions yet today. Start the timer, or log time you studied offline (library, group study).</p>`}
    </div>`;
  }

  App.pages.focus = {
    title: "Focus timer",
    render() {
      return `<div class="page-head"><div><h1>Focus timer</h1><p>Pomodoro-style deep work. Pick a course, start, and let the app keep the log.</p></div></div>
        <div class="focus-wrap"><div class="stack">${timerCard()}${logCard()}</div><div>${statsCard()}</div></div>`;
    },
    actions: {
      setMode(el) { App.timer.reset(el.dataset.mode); App.refresh(); },
      timerStart() { App.timer.start(); App.refresh(); },
      timerPause() { App.timer.pause(); App.refresh(); },
      timerReset() { App.timer.reset(); App.refresh(); },
      timerStop() { App.timer.stopAndLog(); App.refresh(); App.refreshShell(); },
      skipBreak() { App.timer.reset("focus"); App.refresh(); },
      timerCourse(el) { App.timer.st.course = el.value; App.timer.persist(); App.refresh(); },
      timerLabel(el) { App.timer.st.label = el.value; App.timer.persist(); },
      delSession(el) { App.store.update((st) => { st.sessions = st.sessions.filter((s) => s.id !== el.dataset.id); }); },
      async manualLog() {
        const courses = D.currentCourses();
        const v = await ui.form({
          title: "Log study time",
          fields: [
            { name: "minutes", label: "Minutes", type: "number", value: 60, min: 1, max: 900, required: true },
            { name: "date", label: "Date", type: "date", value: U.today(), required: true },
            { name: "course", label: "Course", type: "select", value: "", options: [{ value: "", label: "— none —" }].concat(courses.map((c) => ({ value: c, label: c }))) },
            { name: "note", label: "What did you do?", value: "" },
          ],
        });
        if (!v) return;
        App.timer.log(Number(v.minutes), { date: v.date, course: v.course, note: v.note, taskId: "" });
        App.refresh();
        ui.toast("Logged", "success");
      },
      async timerSettings() {
        const fs = S().focusSettings;
        const v = await ui.form({
          title: "Timer settings",
          fields: [
            { name: "focus", label: "Focus (min)", type: "number", value: fs.focus, min: 5, max: 180 },
            { name: "short", label: "Short break (min)", type: "number", value: fs.short, min: 1, max: 30 },
            { name: "long", label: "Long break (min)", type: "number", value: fs.long, min: 5, max: 60 },
            { name: "longEvery", label: "Long break after every … sessions", type: "number", value: fs.longEvery, min: 2, max: 8 },
            { name: "autoBreak", label: "Start breaks automatically", type: "checkbox", value: fs.autoBreak },
            { name: "sound", label: "Play a sound when a timer ends", type: "checkbox", value: fs.sound },
          ],
        });
        if (!v) return;
        App.store.update((st) => {
          Object.assign(st.focusSettings, { focus: v.focus || 25, short: v.short || 5, long: v.long || 15, longEvery: v.longEvery || 4, autoBreak: !!v.autoBreak, sound: !!v.sound });
        }, { render: false });
        if (!App.timer.st.running) App.timer.reset();
        App.refresh();
      },
    },
  };
})();
