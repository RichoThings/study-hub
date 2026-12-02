/* Today: agenda (classes + study blocks + deadlines), stats, due tasks, revision, opportunities, tip. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;

  /* ---------- shared row renderer (also used by Planner) ---------- */
  D.taskRow = function (t) {
    const today = U.today();
    const overdue = t.due && t.due < today && !t.done;
    return `<div class="list-item ${t.done ? "done" : ""}">
      <input type="checkbox" data-act="toggleTask" data-id="${t.id}" ${t.done ? "checked" : ""} aria-label="Mark done">
      <div class="grow" style="min-width:0">
        <div class="li-title truncate">${esc(t.title)}</div>
        <div class="li-meta">
          ${t.course ? ui.courseChip(t.course) : ""}
          <span>${esc(D.taskTypeLabel(t.type))}</span>
          ${t.due ? `<span style="${overdue ? "color:var(--danger);font-weight:650" : ""}">${overdue ? "Overdue · " : "Due "}${U.rel(t.due)}${t.time ? " · " + U.fmtTime(t.time) : ""}</span>` : `<span>No date</span>`}
          ${t.estimate ? `<span>~${U.fmtMin(t.estimate)}</span>` : ""}
          ${t.priority === 1 ? `<span class="badge danger">High</span>` : ""}
        </div>
      </div>
      ${t.done ? "" : `<button class="icon-btn sm" data-act="focusTask" data-id="${t.id}" title="Start a focus session for this">${ui.icon("play", 15)}</button>`}
      <button class="icon-btn sm" data-act="editTask" data-id="${t.id}" title="Edit">${ui.icon("edit", 15)}</button>
    </div>`;
  };

  D.callout = function (kind, icon, html, actions) {
    return `<div class="callout ${kind} mb-2">${ui.icon(icon)}<div class="grow"><div>${html}</div>${actions ? `<div class="row mt-1">${actions}</div>` : ""}</div></div>`;
  };

  /* ---------- global actions used across pages ---------- */
  Object.assign(App.actions, {
    quickTask() { D.openTaskForm(); },
    startNextSemester() { D.startNextSemester(); },
    toggleTask(el) { App.store.update(() => D.toggleTask(el.dataset.id)); },
    editTask(el) {
      const t = App.store.state.tasks.find((x) => x.id === el.dataset.id);
      if (t) D.openTaskForm(t);
    },
    focusTask(el) {
      const t = App.store.state.tasks.find((x) => x.id === el.dataset.id);
      if (!t) return;
      App.timer.start({ course: t.course || "", label: t.title, taskId: t.id });
      ui.toast("Focus session started");
      App.go("focus");
    },
    reviewRev(el) { App.store.update(() => D.review(el.dataset.id, el.dataset.ok === "1")); },
    startBlock(el) {
      App.timer.start({ minutes: Number(el.dataset.min) || 50, course: el.dataset.course || "", label: el.dataset.label || "" });
      ui.toast("Focus session started");
      App.go("focus");
    },
    toggleBlock(el) { App.store.update(() => D.toggleBlock(el.dataset.date, el.dataset.id)); },
    dismiss(el) { App.store.update((st) => { st.dismissed[el.dataset.key] = U.today(); }); },
    exportBackup() { App.backup.exportFile(); App.refresh(); },
    chooseBackup() { App.backup.choose(); },
    inboxReconnect() { App.inbox.reconnect(); },
  });

  /* ---------- agenda ---------- */
  function blockTitle(b) {
    if (b.course === "CODING") return "Coding practice";
    if (b.course === "REVIEW") return "Weekly review & plan next week";
    return `${b.course} — ${b.activity || "Study"}`;
  }
  D.agendaItems = function (iso) {
    const st = App.store.state;
    const items = [];
    for (const s of D.slotsOn(iso)) {
      items.push({
        kind: "class", start: s.start, end: s.end, id: s.id, course: s.course,
        title: [s.course, s.title || App.data.courseTitle(s.course)].filter(Boolean).join(" · ") || s.type || "Class",
        sub: [s.type, s.room].filter(Boolean).join(" · "),
      });
    }
    for (const b of D.blocksOn(iso)) {
      items.push({ kind: "study", start: b.start, end: b.end, id: b.id, course: b.course, title: blockTitle(b), sub: "Study block", done: D.blockDone(iso, b.id), activity: b.activity || "" });
    }
    for (const t of st.tasks) {
      if (!t.done && t.due === iso && t.time) items.push({ kind: "task", start: t.time, end: U.m2t(U.t2m(t.time) + 30), id: t.id, course: t.course, title: t.title, sub: D.taskTypeLabel(t.type) + " due" });
    }
    for (const e of st.exams) {
      if (e.date === iso) {
        const start = e.time || "09:00";
        items.push({ kind: "exam", start, end: U.m2t(U.t2m(start) + (Number(e.duration) || 180)), id: e.id, course: e.course, title: `${e.course || ""} ${e.title || "Exam"}`.trim(), sub: e.venue || "Exam" });
      }
    }
    return U.sortBy(items, (x) => x.start);
  };
  D.agendaRow = function (it, iso) {
    const isToday = iso === U.today();
    const now = U.nowMin(), s = U.t2m(it.start), e = U.t2m(it.end);
    const cls = [it.kind, isToday && now >= s && now < e ? "now" : "", isToday && now >= e ? "past" : "", it.done ? "done" : ""].join(" ");
    let right;
    if (it.kind === "study") {
      const isCode = it.course === "CODING", isRev = it.course === "REVIEW";
      right = `<div class="row nowrap" style="gap:6px">
        <button class="icon-btn sm" title="Start the focus timer for this block" data-act="startBlock" data-min="${Math.max(5, e - s)}" data-course="${isCode || isRev ? "" : esc(it.course)}" data-label="${esc(isCode ? "Coding practice" : it.activity)}">${ui.icon("play", 15)}</button>
        <input type="checkbox" title="Mark done" data-act="toggleBlock" data-date="${iso}" data-id="${it.id}" ${it.done ? "checked" : ""}></div>`;
    } else if (it.kind === "task") right = `<input type="checkbox" title="Mark done" data-act="toggleTask" data-id="${it.id}">`;
    else if (it.kind === "exam") right = `<span class="badge danger">Exam</span>`;
    else right = `<span class="badge">${esc((it.sub || "Class").split(" · ")[0])}</span>`;
    const hue = it.course && !["CODING", "REVIEW"].includes(it.course) ? ui.hue(it.course) : it.course === "CODING" ? 182 : 230;
    return `<div class="agenda-item ${cls}" style="--c:${hue}">
      <div class="ag-time">${U.fmtTime(it.start)}<br><span class="tiny">${U.fmtTime(it.end)}</span></div>
      <div class="bar"></div>
      <div style="min-width:0"><div class="ag-title truncate">${esc(it.title)}</div><div class="ag-sub truncate">${esc(it.sub)}</div></div>
      ${right}</div>`;
  };

  /* ---------- sections ---------- */
  function banners() {
    const st = App.store.state;
    const out = [];
    const sem = Number(st.profile.currentSem);
    const month = new Date().getMonth();
    const switchSeason = (sem % 2 === 1 && (month === 11 || month === 0)) || (sem % 2 === 0 && month >= 4 && month <= 7);
    if (switchSeason && sem < 10 && !st.dismissed["nextsem-" + sem]) {
      out.push(D.callout("info", "calendar",
        `<b>Semester ${sem + 1} starts ${sem % 2 ? "in January" : "in August"}.</b> When you're ready, switch semesters: your Semester ${sem} data stays, you get a fresh timetable, and you can enter grades for this semester.`,
        `<button class="btn sm primary" data-act="startNextSemester">Start Semester ${sem + 1}</button><button class="btn sm ghost" data-act="dismiss" data-key="nextsem-${sem}">Later</button>`));
    }
    const tt = D.activeTimetable();
    if (!tt.slots.length && !st.dismissed["tt-empty-" + tt.id]) {
      out.push(D.callout("info", "grid",
        `<b>Your timetable for ${esc(tt.label)} is empty.</b> Add your classes (or paste them in one go) and the app will build a daily study plan around them.`,
        `<a class="btn sm primary" href="#/timetable">Add timetable</a><button class="btn sm ghost" data-act="dismiss" data-key="tt-empty-${tt.id}">Hide</button>`));
    }
    const hasData = st.tasks.length + st.sessions.length + st.notes.length + st.myCourses.length > 3;
    const lastSafe = st.lastBackup || st.lastExport;
    const wk = "backup-" + U.weekStart(U.today());
    if (hasData && App.backup.status !== "on" && (!lastSafe || U.daysBetween(lastSafe.slice(0, 10), U.today()) > 14) && !st.dismissed[wk]) {
      out.push(D.callout("warn", "save",
        `<b>Back up your data.</b> Everything is stored in this browser, so clearing browser data would erase it. Turn on auto-backup to a file in your OneDrive folder, or download a backup.`,
        `${App.backup.supported ? `<button class="btn sm primary" data-act="chooseBackup">Turn on auto-backup</button>` : ""}<button class="btn sm" data-act="exportBackup">Download backup</button><button class="btn sm ghost" data-act="dismiss" data-key="${wk}">Not now</button>`));
    }
    if (!App.data.loaded.courses) {
      out.push(D.callout("warn", "alert", `Course data didn't load (<code>data/courses.js</code> is missing). Run <code>python tools/build_data.py</code> in the app folder, then reload.`, ""));
    }
    return out.join("");
  }

  function statTiles(today) {
    const st = App.store.state;
    const focus = App.timer.minutesOn(today), goal = App.timer.goalFor(today);
    const open = D.openTasks();
    const dueToday = open.filter((t) => t.due === today).length;
    const overdue = open.filter((t) => t.due && t.due < today).length;
    const streak = App.timer.streak();
    const exam = D.upcomingExams()[0];
    const weekStart = U.weekStart(today);
    const weekMin = U.sum(st.sessions.filter((s) => s.date >= weekStart && s.date <= today), (s) => s.minutes);
    return `<div class="grid cols-4 mb-3">
      <div class="card row nowrap" style="gap:14px">${ui.ring(goal ? focus / goal : 0, 62, 7, `<span class="tiny strong">${goal ? Math.round((100 * focus) / goal) : 0}%</span>`)}
        <div class="stat"><span class="stat-label">${ui.icon("clock", 14)}Focus today</span><span class="stat-value">${U.fmtMin(focus)}</span><span class="stat-sub">goal ${U.fmtMin(goal)} · week ${U.fmtMin(weekMin)}</span></div></div>
      <a class="card clickable" href="#/planner" style="color:inherit;text-decoration:none"><div class="stat"><span class="stat-label">${ui.icon("check-square", 14)}Tasks</span><span class="stat-value">${dueToday} <span class="small muted" style="font-weight:500">due today</span></span><span class="stat-sub" style="${overdue ? "color:var(--danger);font-weight:600" : ""}">${overdue ? `${overdue} overdue` : `${open.length} open in total`}</span></div></a>
      <div class="card"><div class="stat"><span class="stat-label">${ui.icon("zap", 14)}Study streak</span><span class="stat-value">${streak} ${streak === 1 ? "day" : "days"} ${streak >= 3 ? "🔥" : ""}</span><span class="stat-sub">days with 25+ focus minutes</span></div></div>
      <a class="card clickable" href="#/planner/exams" style="color:inherit;text-decoration:none"><div class="stat"><span class="stat-label">${ui.icon("target", 14)}Next exam</span>${exam ? `<span class="stat-value" style="font-size:1.2rem">${esc(exam.course || "")} ${esc(exam.title || "")}</span><span class="stat-sub">${U.fmtDate(exam.date)} · <b>${U.rel(exam.date)}</b></span>` : `<span class="stat-value" style="font-size:1.1rem">None scheduled</span><span class="stat-sub">Add quizzes & exams in Planner</span>`}</div></a>
    </div>`;
  }

  function agendaCard(today) {
    const items = D.agendaItems(today);
    const tomorrow = U.addDays(today, 1);
    const tItems = D.agendaItems(tomorrow);
    const late = U.nowMin() > 20 * 60;
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("calendar")} Today's schedule</div><div class="row"><a class="btn sm ghost" href="#/planner/plan">Study plan</a><a class="btn sm ghost" href="#/timetable">Timetable</a></div></div>
      ${items.length ? `<div class="agenda">${items.map((it) => D.agendaRow(it, today)).join("")}</div>` :
        ui.empty("calendar", "Nothing scheduled today", "Add your timetable and generate a study plan to see classes and study blocks here.", `<div class="row" style="justify-content:center"><a class="btn sm" href="#/timetable">Timetable</a><a class="btn sm primary" href="#/planner/plan">Generate study plan</a></div>`)}
      ${late && tItems.length ? `<hr><div class="small strong mb-1">Tomorrow · ${U.fmtDate(tomorrow)}</div><div class="agenda">${tItems.slice(0, 6).map((it) => D.agendaRow(it, tomorrow)).join("")}</div>` : ""}
    </div>`;
  }

  function dueCard(today) {
    const soon = D.sortTasks(D.openTasks().filter((t) => t.due && t.due <= U.addDays(today, 7)));
    const later = D.openTasks().length - soon.length;
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("check-square")} Due in the next 7 days</div><div class="row"><button class="btn sm" data-act="quickTask">${ui.icon("plus", 14)} Add</button><a class="btn sm ghost" href="#/planner">All tasks</a></div></div>
      ${soon.length ? `<div class="list">${soon.slice(0, 8).map(D.taskRow).join("")}</div>` : ui.empty("check-circle", "You're all clear", "Nothing due this week. Add assignments, quizzes and readings as you get them.")}
      ${soon.length > 8 ? `<div class="small muted mt-1">+ ${soon.length - 8} more this week</div>` : ""}
      ${later > 0 ? `<div class="small muted mt-1">${later} more open task${later === 1 ? "" : "s"} later or without a date.</div>` : ""}
    </div>`;
  }

  function reviseCard(today) {
    const due = D.revisionDue(today);
    const cards = App.store.state.cards.filter((c) => !c.due || c.due <= today).length;
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("repeat")} Revise today</div>${cards ? `<a class="btn sm" href="#/notes/cards">${ui.icon("layers", 14)} ${cards} card${cards === 1 ? "" : "s"} due</a>` : ""}</div>
      ${due.length ? `<div class="list">${due.slice(0, 7).map((r) => `
        <div class="list-item"><div class="grow" style="min-width:0"><div class="li-title truncate">${esc(r.topic)}</div>
          <div class="li-meta">${r.course ? ui.courseChip(r.course) : ""}<span>Review ${r.stage + 1} of ${D.REVIEW_STEPS.length}</span>${r.next < today ? `<span style="color:var(--warn)">since ${U.rel(r.next)}</span>` : ""}</div></div>
          <button class="btn sm success" data-act="reviewRev" data-id="${r.id}" data-ok="1" title="I remembered it">${ui.icon("check", 14)} Got it</button>
          <button class="btn sm" data-act="reviewRev" data-id="${r.id}" data-ok="0" title="Review again tomorrow">Again</button></div>`).join("")}</div>
        ${due.length > 7 ? `<a class="small" href="#/planner/revision">+ ${due.length - 7} more</a>` : ""}` :
        `<p class="small muted mb-0">Nothing due. After you study a topic, tick it on its course page and add it to revision. It comes back after 1, 3, 7, 14, 30 and 60 days.</p>`}
    </div>`;
  }

  function oppsCard() {
    const st = App.store.state;
    const year = App.yearOfStudy();
    const today = U.today(), horizon = U.addDays(today, 60);
    const rows = [];
    for (const o of App.data.opps.concat(st.opps.custom || [])) {
      const tr = st.opps.tracked[o.id];
      if (!tr && !App.data.oppEligible(o, year)) continue;
      if (tr && ["applied", "interview", "accepted", "rejected"].includes(tr.stage)) continue;
      const dl = App.data.oppDeadline(o);
      if (!dl.date || dl.date < today || dl.date > horizon) continue;
      rows.push({ o, dl, tr });
    }
    const top = U.sortBy(rows, (r) => r.dl.date).slice(0, 5);
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("briefcase")} Deadlines coming up</div><a class="btn sm ghost" href="#/opps">Internships</a></div>
      ${top.length ? `<div class="list">${top.map(({ o, dl, tr }) => {
        const days = U.daysBetween(today, dl.date);
        return `<a class="list-item" href="${App.link("opps", "item", o.id)}" style="color:inherit;text-decoration:none">
          <div class="grow" style="min-width:0"><div class="li-title truncate">${esc(o.name)}</div><div class="li-meta"><span>${esc(o.org || o.location || "")}</span>${tr ? `<span class="badge accent">${esc(tr.stage)}</span>` : ""}</div></div>
          <span class="deadline ${days <= 14 ? "soon" : "later"}">${dl.exact ? "" : "~"}${U.fmtShort(dl.date)}</span></a>`;
      }).join("")}</div><p class="tiny muted mt-1 mb-0">~ means an estimate from last year's dates. Always confirm on the official site.</p>` :
        `<p class="small muted mb-0">No deadlines for your year in the next 60 days${App.data.loaded.opps ? "" : " (internship data not loaded yet)"}. Browse the Internships page to plan ahead.</p>`}
    </div>`;
  }

  function inboxCard() {
    if (!App.inbox) return "";
    const fresh = App.inbox.newImportant();
    const st = App.store.state;
    if (!fresh.length) {
      if (App.inbox.status === "paused" && (st.inbox.items || []).length) {
        return `<div class="card"><div class="card-head"><div class="card-title">${ui.icon("mail")} College inbox</div></div><p class="small muted mb-1">Paused after a browser restart. One click lets the app read new emails again.</p><button class="btn sm primary" data-act="inboxReconnect">Reconnect</button></div>`;
      }
      return "";
    }
    return `<div class="card" style="border-color:var(--warn)">
      <div class="card-head"><div class="card-title">${ui.icon("mail")} ${fresh.length} important email${fresh.length === 1 ? "" : "s"}</div><a class="btn sm ghost" href="#/inbox">Open inbox</a></div>
      <div class="list">${fresh.slice(0, 4).map((m) => `<a class="list-item" href="#/inbox" style="color:inherit;text-decoration:none"><div class="grow" style="min-width:0"><div class="li-title truncate">${esc(m.subject)}</div>
        <div class="li-meta"><span class="truncate" style="max-width:200px">${esc(m.from)}</span>${m.tags.slice(0, 2).map((t) => `<span class="badge warn">${esc(t)}</span>`).join("")}${m.due ? `<span class="badge accent">${U.fmtShort(m.due)}</span>` : ""}</div></div></a>`).join("")}</div>
    </div>`;
  }

  function codingCard() {
    const lessons = App.data.coding.lessons;
    if (!lessons.length) return "";
    const prog = App.store.state.coding.progress || {};
    const done = lessons.filter((l) => prog[l.id] && prog[l.id].passed).length;
    const next = lessons.find((l) => !(prog[l.id] && prog[l.id].passed));
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("code")} Learn to code</div><span class="small muted">${done}/${lessons.length} solved</span></div>
      ${ui.progress(done / lessons.length, "success")}
      ${next ? `<div class="row between mt-2"><div style="min-width:0"><div class="small muted">Up next</div><div class="strong truncate">${esc(next.title)}</div></div><a class="btn sm primary" href="${App.link("coding", "lesson", next.id)}">Continue</a></div>` : `<p class="small mt-2 mb-0">All lessons solved. Try a project in the workspace! 🎉</p>`}
    </div>`;
  }

  function startCard() {
    const st = App.store.state;
    if (st.dismissed.gettingStarted) return "";
    const tt = D.activeTimetable();
    const steps = [
      [!!st.profile.name, "Fill in your profile", "#/settings"],
      [st.exams.length > 0 || st.tasks.length > 0, "Add your exams or tasks (end-sems?)", "#/planner/exams"],
      [tt.slots.length > 0, "Add your timetable (paste it in one go)", "#/timetable"],
      [(st.plan.blocks || []).length > 0, "Generate your weekly study plan", "#/planner/plan"],
      [App.backup.status === "on" || !!st.lastExport, "Turn on auto-backup", "#/settings"],
      [!!(App.inbox && App.inbox.status !== "off" && App.inbox.status !== "unsupported") || (st.inbox.items || []).length > 0, "Connect your IISc email", "#/inbox"],
      [Object.values(st.coding.progress || {}).some((p) => p.passed), "Solve your first coding lesson", "#/coding/learn"],
      [Object.keys(st.opps.tracked).length > 0, "Track an internship or scholarship", "#/opps"],
    ];
    const done = steps.filter((s) => s[0]).length;
    if (done === steps.length) return "";
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("flag")} Getting started · ${done}/${steps.length}</div><button class="btn sm ghost" data-act="dismiss" data-key="gettingStarted">Hide</button></div>
      ${ui.progress(done / steps.length, "success sm")}
      <div class="stack tight mt-2">${steps.map(([ok, label, href]) => `<a href="${href}" class="row nowrap small" style="color:${ok ? "var(--muted)" : "var(--text)"};text-decoration:${ok ? "line-through" : "none"}"><span style="color:${ok ? "var(--success)" : "var(--border-strong)"}">${ui.icon(ok ? "check-circle" : "circle", 16)}</span>${esc(label)}</a>`).join("")}</div>
    </div>`;
  }

  function tipCard(today) {
    const tips = App.data.guides.tips || [];
    if (!tips.length) return "";
    const idx = Math.abs(U.daysBetween("2026-01-01", today)) % tips.length;
    return `<div class="card tinted"><div class="card-title mb-1">${ui.icon("lightbulb")} Tip of the day</div><p class="mb-1">${esc(tips[idx])}</p><a class="small" href="#/guide">Open the study guide →</a></div>`;
  }

  App.pages.dashboard = {
    title: "Today",
    render() {
      const st = App.store.state, p = st.profile;
      const today = U.today();
      const h = new Date().getHours();
      const greet = h < 5 ? "Burning the midnight oil" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
      const wk = App.semWeek();
      return `
        <div class="hero">
          <div><h1>${greet}${p.name ? ", " + esc(p.name) : ""}</h1>
            <div class="sub">${U.fmtDate(today, true)} · Semester ${esc(p.currentSem)}${wk ? ` · Week ${wk}` : ""}${p.intendedMajor ? ` · leaning ${esc(App.data.majorName(p.intendedMajor))}` : ""}</div></div>
          <div class="row"><a class="btn" href="#/focus">${ui.icon("play", 16)} Focus session</a><button class="btn primary" data-act="quickTask">${ui.icon("plus", 16)} Add task</button></div>
        </div>
        ${banners()}
        ${statTiles(today)}
        <div class="split">
          <div class="stack">${agendaCard(today)}${dueCard(today)}</div>
          <div class="stack">${inboxCard()}${startCard()}${reviseCard(today)}${oppsCard()}${codingCard()}${tipCard(today)}</div>
        </div>`;
    },
  };
})();
