/* Planner: tasks, auto-generated weekly study plan, exams with revision schedules, spaced revision. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  const ACTIVITIES = {
    math: ["Problem set / exercises", "Re-prove the theorems from lectures", "Read ahead in the textbook", "Revise definitions & examples (recall)"],
    physics: ["Practice problems", "Re-derive key results", "Read ahead in the textbook", "Revise past topics (recall)"],
    chemistry: ["Numericals / problem set", "Mechanisms & concept maps", "Read ahead in the textbook", "Revise with flashcards"],
    biology: ["Read & draw the processes", "Flashcards + recall", "Read a related review or paper", "Revise past topics"],
    default: ["Assignments / problems", "Read ahead", "Revise past topics (recall)", "Practice questions"],
  };

  /* ---------- study plan generation ---------- */
  function subtract(windows, busy) {
    let free = windows.map((w) => [...w]);
    for (const [bs, be] of busy) {
      const next = [];
      for (const [a, b] of free) {
        if (be <= a || bs >= b) next.push([a, b]);
        else { if (bs > a) next.push([a, bs]); if (be < b) next.push([be, b]); }
      }
      free = next;
    }
    return free.filter(([a, b]) => b - a >= 20).sort((x, y) => x[0] - y[0]);
  }
  function defaultWeight(code) {
    const c = App.data.course(code);
    if (!c) return 2;
    if (c.category === "lab") return 1;
    return c.creditTotal >= 4 ? 3 : 2;
  }
  function parseWindows(text) {
    const out = [];
    const re = /(\d{1,2}:\d{2})\s*[-–to]+\s*(\d{1,2}:\d{2})/g;
    let m;
    while ((m = re.exec(text))) {
      const a = U.m2t(U.t2m(m[1])), b = U.m2t(U.t2m(m[2]));
      if (U.t2m(b) > U.t2m(a)) out.push([a, b]);
    }
    return out;
  }
  const windowsText = (w) => (w || []).map(([a, b]) => `${a}-${b}`).join(", ");

  function applyPlanSettings(v) {
    const wd = parseWindows(v.weekdayWindows || ""), we = parseWindows(v.weekendWindows || "");
    if (!wd.length || !we.length) { ui.toast("Write study windows like 06:30-08:00, 17:30-19:30", "danger", 4000); return false; }
    App.store.update((st) => {
      Object.assign(st.plan.settings, {
        blockMin: Number(v.blockMin) || 50, breakMin: Number(v.breakMin) || 10,
        weekdayTargetMin: Math.round(Number(v.weekdayH) * 60) || 0, weekendTargetMin: Math.round(Number(v.weekendH) * 60) || 0,
        weekdayWindows: wd, weekendWindows: we, codingPerWeek: Number(v.codingPerWeek) || 0, includeSunday: !!v.includeSunday,
      });
    }, { render: false });
    return true;
  }

  function generatePlan() {
    const st = S(), s = st.plan.settings, tt = D.activeTimetable();
    const courses = D.currentCourses();
    if (!courses.length) { ui.toast("Add your courses first — via the Timetable or the Courses page", "danger", 4000); return false; }
    const weights = {};
    for (const c of courses) weights[c] = Number(s.weights[c]) || defaultWeight(c);
    const block = Number(s.blockMin) || 50, brk = Number(s.breakMin) || 10;
    const lectureDays = {};
    for (const sl of tt.slots) if (sl.course) (lectureDays[U.normCode(sl.course)] = lectureDays[U.normCode(sl.course)] || []).push(sl);

    const order = [1, 2, 3, 4, 5, 6, 0];
    const slots = [];
    for (const d of order) {
      const weekend = d === 0 || d === 6;
      const wins = (weekend ? s.weekendWindows : s.weekdayWindows).map(([a, b]) => [U.t2m(a), U.t2m(b)]);
      const busy = tt.slots.filter((x) => Number(x.day) === d).map((x) => [U.t2m(x.start) - 10, U.t2m(x.end) + 10]);
      const target = Number(weekend ? s.weekendTargetMin : s.weekdayTargetMin) || 0;
      let acc = 0;
      for (const [a, b] of subtract(wins, busy)) {
        let t = a;
        while (t + block <= b && acc < target) { slots.push({ d, a: t, b: t + block }); acc += block; t += block + brk; }
      }
    }
    if (!slots.length) { ui.toast("No free time found inside your study windows — widen the windows or lower the break length", "danger", 5000); return false; }

    const blocks = [];
    const used = new Set();
    // weekly review: last Sunday slot
    if (s.includeSunday) {
      const sun = slots.filter((x) => x.d === 0);
      if (sun.length) { const x = sun[sun.length - 1]; used.add(x); blocks.push({ id: U.uid("blk"), day: 0, start: U.m2t(x.a), end: U.m2t(Math.min(x.b, x.a + 30)), course: "REVIEW", activity: "Weekly review & plan next week" }); }
    }
    // coding practice: spread across the week, last slot of the chosen days
    const nCode = Math.max(0, Math.min(7, Number(s.codingPerWeek) || 0));
    for (let k = 0; k < nCode; k++) {
      const d = order[Math.floor((k * 7) / nCode)];
      const cand = slots.filter((x) => x.d === d && !used.has(x));
      if (cand.length) { const x = cand[cand.length - 1]; used.add(x); blocks.push({ id: U.uid("blk"), day: d, start: U.m2t(x.a), end: U.m2t(x.b), course: "CODING", activity: "Coding practice (Coding lab)" }); }
    }
    // courses: weighted deficit, with a bonus for reviewing a lecture the same day
    const rest = slots.filter((x) => !used.has(x));
    const totalW = U.sum(courses, (c) => weights[c]);
    const quota = {}, assigned = {}, actIdx = {};
    for (const c of courses) { quota[c] = (rest.length * weights[c]) / totalW; assigned[c] = 0; actIdx[c] = 0; }
    let curDay = null, prev = null, reviewed = new Set();
    const lectureBefore = (c, d, a) => (lectureDays[c] || []).some((sl) => Number(sl.day) === d && U.t2m(sl.end) <= a);
    const lectureLater = (c, d, a) => (lectureDays[c] || []).some((sl) => Number(sl.day) === d && U.t2m(sl.start) >= a);
    for (const x of rest) {
      if (x.d !== curDay) { curDay = x.d; prev = null; reviewed = new Set(); }
      let best = courses[0], bestScore = -Infinity;
      for (const c of courses) {
        let score = quota[c] - assigned[c];
        if (lectureBefore(c, x.d, x.a) && !reviewed.has(c)) score += 1.5;
        if (c === prev) score -= 2;
        if (score > bestScore) { bestScore = score; best = c; }
      }
      let activity;
      if (lectureBefore(best, x.d, x.a) && !reviewed.has(best)) { activity = "Review today's lecture + practice problems"; reviewed.add(best); }
      else if (lectureLater(best, x.d, x.a)) activity = "Preview the next lecture, then practice";
      else {
        const c = App.data.course(best);
        const list = ACTIVITIES[c && ACTIVITIES[c.subject] ? c.subject : "default"];
        activity = list[actIdx[best]++ % list.length];
      }
      assigned[best]++;
      prev = best;
      blocks.push({ id: U.uid("blk"), day: x.d, start: U.m2t(x.a), end: U.m2t(x.b), course: best, activity });
    }
    App.store.update((st2) => { st2.plan.blocks = blocks; st2.plan.generatedAt = new Date().toISOString(); });
    ui.toast(`Plan ready: ${blocks.length} study blocks this week`, "success");
    return true;
  }

  /* ---------- exam revision schedule ---------- */
  async function makeRevisionPlan(exam) {
    const today = U.today();
    if (exam.date < today) { ui.toast("This exam is in the past", "danger"); return; }
    const topics = (exam.topics || []).filter((t) => !t.done).map((t) => t.text);
    const lastStudyDay = U.addDays(exam.date, -2);
    const days = [];
    for (let d = today; d <= lastStudyDay; d = U.addDays(d, 1)) days.push(d);
    if (!days.length) days.push(today);
    const ok = await ui.confirm(`Create a revision schedule for <b>${esc(exam.course)} ${esc(exam.title)}</b>: ${topics.length} remaining topic${topics.length === 1 ? "" : "s"} spread over ${days.length} day${days.length === 1 ? "" : "s"}, plus full-revision / past-paper tasks for the last two days. Unfinished tasks from an earlier schedule for this exam will be replaced.`, { title: "Revision schedule", okLabel: "Create tasks" });
    if (!ok) return;
    App.store.update((st) => {
      st.tasks = st.tasks.filter((t) => !(t.examId === exam.id && !t.done));
      const per = Math.ceil(topics.length / days.length) || 0;
      topics.forEach((topic, i) => {
        const d = days[Math.min(days.length - 1, Math.floor(i / Math.max(1, per)))];
        st.tasks.push({ id: U.uid("task"), title: `Revise: ${topic}`, course: exam.course, type: "revision", due: d, priority: 2, done: false, examId: exam.id, createdAt: new Date().toISOString() });
      });
      for (const [offset, title] of [[-2, "Timed past paper + fix weak spots"], [-1, "Full revision: summaries, formula sheet, error log"]]) {
        const d = U.addDays(exam.date, offset);
        if (d >= today) st.tasks.push({ id: U.uid("task"), title: `${title} (${exam.title})`, course: exam.course, type: "revision", due: d, priority: 1, done: false, examId: exam.id, createdAt: new Date().toISOString() });
      }
    });
    ui.toast("Revision tasks added — see Tasks and Today", "success");
  }

  async function examForm(exam, preset = {}) {
    const e = exam || preset;
    const v = await ui.form({
      title: exam ? "Edit exam" : "Add an exam or quiz",
      wide: true,
      fields: [
        { name: "course", label: "Course", type: "course", value: e.course || "", required: true },
        { name: "title", label: "Name", type: "select", value: e.title || "End-sem", options: ["Quiz", "Quiz 1", "Quiz 2", "Midsem", "End-sem", "Lab exam", "Viva", "Other"] },
        { name: "date", label: "Date", type: "date", value: e.date || "", required: true },
        { name: "time", label: "Start time", type: "time", value: e.time || "09:00" },
        { name: "duration", label: "Duration (min)", type: "number", value: e.duration || 180, min: 10, step: 10 },
        { name: "venue", label: "Venue", value: e.venue || "" },
        { name: "topics", label: "Syllabus topics (one per line)", type: "textarea", rows: 7, full: true, value: (e.topics || []).map((t) => t.text).join("\n"), hint: "Leave empty and tick “Import topics” to copy the course's syllabus." },
        { name: "importTopics", label: "Import topics from the course syllabus (if the box above is empty)", type: "checkbox", value: !exam, full: true },
      ],
      extraActions: exam ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update((st) => { st.exams = st.exams.filter((x) => x.id !== exam.id); }) }] : [],
    });
    if (!v) return;
    const code = U.normCode(v.course);
    let lines = v.topics.split("\n").map((x) => x.trim()).filter(Boolean);
    if (!lines.length && v.importTopics) { const c = App.data.course(code); if (c) lines = c.topics.slice(); }
    App.store.update((st) => {
      const old = exam ? st.exams.find((x) => x.id === exam.id) : null;
      const prevDone = new Set(((old && old.topics) || []).filter((t) => t.done).map((t) => t.text));
      const data = { course: code, title: v.title, date: v.date, time: v.time, duration: Number(v.duration) || 180, venue: v.venue.trim(), topics: lines.map((text) => ({ text, done: prevDone.has(text) })) };
      if (old) Object.assign(old, data); else st.exams.push({ id: U.uid("exam"), createdAt: U.today(), ...data });
    });
  }

  /* ---------- rendering: tasks ---------- */
  function tasksTab() {
    const st = S(), ui_ = st.ui.planner || {};
    const fCourse = ui_.course || "", fType = ui_.type || "";
    const today = U.today(), tomorrow = U.addDays(today, 1), week = U.addDays(today, 7);
    const match = (t) => (!fCourse || t.course === fCourse) && (!fType || t.type === fType);
    const open = D.sortTasks(st.tasks.filter((t) => !t.done && match(t)));
    const groups = [
      ["Overdue", open.filter((t) => t.due && t.due < today), "danger"],
      ["Today", open.filter((t) => t.due === today)],
      ["Tomorrow", open.filter((t) => t.due === tomorrow)],
      ["Next 7 days", open.filter((t) => t.due > tomorrow && t.due <= week)],
      ["Later", open.filter((t) => t.due > week)],
      ["No date", open.filter((t) => !t.due)],
    ];
    const done = U.sortBy(st.tasks.filter((t) => t.done && match(t)), (t) => t.doneAt || "").reverse();
    const courses = U.uniq(st.tasks.map((t) => t.course).filter(Boolean).concat(D.currentCourses())).sort();
    return `
      <form class="card mb-2 inline-form" data-submit="quickAdd" autocomplete="off">
        <input type="text" name="title" placeholder="Add a task… e.g. “UPH 102 assignment 4”" required style="flex:3 1 260px">
        <input type="text" name="course" list="dl-courses" placeholder="Course" style="flex:1 1 110px">
        <input type="date" name="due" style="flex:1 1 140px" aria-label="Due date">
        <select name="type" style="flex:1 1 150px" aria-label="Type">${D.TASK_TYPES.map((t) => `<option value="${t.value}">${t.label}</option>`).join("")}</select>
        <button class="btn primary" type="submit">${ui.icon("plus", 16)} Add</button>
      </form>
      <div class="row mb-2">
        <select data-change="filterCourse" style="width:auto" aria-label="Filter by course"><option value="">All courses</option>${courses.map((c) => `<option ${c === fCourse ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <select data-change="filterType" style="width:auto" aria-label="Filter by type"><option value="">All types</option>${D.TASK_TYPES.map((t) => `<option value="${t.value}" ${t.value === fType ? "selected" : ""}>${t.label}</option>`).join("")}</select>
        <span class="small muted">${open.length} open · ${done.length} done</span>
      </div>
      <div class="card">
        ${open.length ? groups.filter((g) => g[1].length).map(([label, list, cls]) => `<div class="list-head ${cls || ""}">${label} · ${list.length}</div><div class="list">${list.map(D.taskRow).join("")}</div>`).join("") :
          ui.empty("check-circle", "No open tasks", "Add assignments, quizzes, readings and applications as soon as you hear about them.")}
      </div>
      ${done.length ? `<details class="card mt-2"><summary class="strong" style="cursor:pointer">Completed (${done.length})</summary><div class="list mt-1">${done.slice(0, 40).map(D.taskRow).join("")}</div>
        <button class="btn sm danger mt-2" data-act="clearDone">${ui.icon("trash", 14)} Clear completed</button></details>` : ""}`;
  }

  /* ---------- rendering: study plan ---------- */
  function planGrid(blocks, tt) {
    const days = [1, 2, 3, 4, 5, 6, 0];
    const all = tt.slots.map((s) => [U.t2m(s.start), U.t2m(s.end)]).concat(blocks.map((b) => [U.t2m(b.start), U.t2m(b.end)]));
    const startH = Math.min(7, ...all.map((x) => Math.floor(x[0] / 60)));
    const endH = Math.max(21, ...all.map((x) => Math.ceil(x[1] / 60)));
    const H = 40, height = (endH - startH) * H, todayDow = new Date().getDay();
    const hours = [];
    for (let h = startH; h <= endH; h++) hours.push(h);
    let html = `<div class="tt" style="grid-template-columns:52px repeat(7, minmax(96px, 1fr))"><div class="tt-head"></div>${days.map((d) => `<div class="tt-head ${d === todayDow ? "today" : ""}">${U.DAYS[d]}</div>`).join("")}`;
    html += `<div class="tt-times" style="height:${height}px">${hours.slice(0, -1).map((h) => `<div class="tt-time" style="top:${(h - startH) * H + 7}px">${U.fmtTime(String(h).padStart(2, "0") + ":00").replace(":00", "")}</div>`).join("")}</div>`;
    const pos = (a, b) => `top:${((U.t2m(a) - startH * 60) / 60) * H + 1}px;height:${Math.max(18, ((U.t2m(b) - U.t2m(a)) / 60) * H - 3)}px`;
    for (const d of days) {
      html += `<div class="tt-col ${d === todayDow ? "today" : ""}" style="height:${height}px">${hours.map((h) => `<div class="tt-line" style="top:${(h - startH) * H}px"></div>`).join("")}`;
      for (const s of tt.slots.filter((x) => Number(x.day) === d)) html += `<div class="tt-slot" style="${pos(s.start, s.end)};--c:${s.course ? ui.hue(s.course) : 230};cursor:default" title="${esc(s.course + " " + s.type)}"><b>${esc(s.course || s.type)}</b></div>`;
      for (const b of blocks.filter((x) => Number(x.day) === d)) {
        const name = b.course === "CODING" ? "Coding" : b.course === "REVIEW" ? "Weekly review" : b.course;
        html += `<div class="tt-slot study" style="${pos(b.start, b.end)};--c:${b.course === "CODING" ? 182 : b.course === "REVIEW" ? 230 : ui.hue(b.course)}" data-act="editBlock" data-id="${b.id}" title="${esc(name + " — " + (b.activity || ""))}"><b>${esc(name)}</b><span class="tiny">${esc(b.activity || "")}</span></div>`;
      }
      html += `</div>`;
    }
    return html + `</div>`;
  }

  function planTab() {
    const st = S(), s = st.plan.settings, tt = D.activeTimetable();
    const courses = D.currentCourses();
    const blocks = st.plan.blocks || [];
    const perCourse = U.groupBy(blocks, (b) => b.course);
    const totalMin = U.sum(blocks, (b) => U.t2m(b.end) - U.t2m(b.start));
    const weightSel = (c) => {
      const w = Number(s.weights[c]) || defaultWeight(c);
      return `<select data-change="setWeight" data-course="${esc(c)}" style="width:auto;height:30px">${[[1, "Light"], [2, "Normal"], [3, "Heavy"], [4, "Very heavy"]].map(([v, l]) => `<option value="${v}" ${v === w ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    };
    return `
      <div class="grid cols-2 mb-3">
        <form class="card" data-submit="savePlanSettings">
          <div class="card-title mb-2">${ui.icon("sliders")} Plan settings</div>
          <div class="form-grid">
            <label class="field">Block length<select name="blockMin">${[25, 45, 50, 60, 90].map((m) => `<option value="${m}" ${m === Number(s.blockMin) ? "selected" : ""}>${m} min</option>`).join("")}</select></label>
            <label class="field">Break between blocks<select name="breakMin">${[5, 10, 15].map((m) => `<option value="${m}" ${m === Number(s.breakMin) ? "selected" : ""}>${m} min</option>`).join("")}</select></label>
            <label class="field">Weekday study target (hours)<input type="number" name="weekdayH" min="0" max="12" step="0.5" value="${s.weekdayTargetMin / 60}"></label>
            <label class="field">Weekend study target (hours)<input type="number" name="weekendH" min="0" max="14" step="0.5" value="${s.weekendTargetMin / 60}"></label>
            <label class="field full">Weekday study windows<input type="text" name="weekdayWindows" value="${esc(windowsText(s.weekdayWindows))}"><span class="hint">Times you're willing to study, e.g. 06:30-08:00, 17:30-19:30, 20:30-23:00. Classes are skipped automatically.</span></label>
            <label class="field full">Weekend study windows<input type="text" name="weekendWindows" value="${esc(windowsText(s.weekendWindows))}"></label>
            <label class="field">Coding practice blocks / week<input type="number" name="codingPerWeek" min="0" max="7" value="${Number(s.codingPerWeek) || 0}"></label>
            <label class="check" style="padding-top:22px"><input type="checkbox" name="includeSunday" ${s.includeSunday ? "checked" : ""}> Sunday weekly review</label>
          </div>
          <div class="row mt-2"><button class="btn" type="submit">Save settings</button><button class="btn primary" type="button" data-act="generate">${ui.icon("refresh", 16)} ${blocks.length ? "Regenerate plan" : "Generate my plan"}</button></div>
        </form>
        <div class="card">
          <div class="card-title mb-2">${ui.icon("book-open")} Courses & workload</div>
          ${courses.length ? `<div class="list">${courses.map((c) => {
            const mins = U.sum(perCourse[c] || [], (b) => U.t2m(b.end) - U.t2m(b.start));
            return `<div class="list-item">${ui.courseChip(c)}<span class="grow small truncate">${esc(App.data.courseTitle(c))}</span><span class="small muted nowrap">${U.fmtMin(mins)}/wk</span>${weightSel(c)}</div>`;
          }).join("")}</div><p class="small muted mt-2 mb-0">Heavier courses get more blocks. After a lecture, the plan schedules a same-day review of it.</p>` :
            ui.empty("book-open", "No courses for this semester yet", "Add classes to your timetable or add courses from the catalog.", `<div class="row" style="justify-content:center"><a class="btn sm" href="#/timetable">Timetable</a><a class="btn sm" href="#/courses">Courses</a></div>`)}
          ${blocks.length ? `<hr><div class="row between"><span class="small">Total planned: <b>${U.fmtMin(totalMin)}</b> / week</span><span class="small muted">Generated ${U.rel((st.plan.generatedAt || "").slice(0, 10))}</span></div>` : ""}
        </div>
      </div>
      ${blocks.length || tt.slots.length ? `<div class="card pad-0"><div class="tt-wrap">${planGrid(blocks, tt)}</div></div>
        <p class="tiny muted mt-1">Solid = classes, striped = study blocks. Click a study block to change or remove it. Today's blocks show on the Today page with a ▶ button to start the focus timer.</p>` : ""}`;
  }

  /* ---------- rendering: exams ---------- */
  function examsTab() {
    const st = S(), today = U.today();
    const upcoming = U.sortBy(st.exams.filter((e) => e.date >= today), (e) => e.date + (e.time || ""));
    const past = U.sortBy(st.exams.filter((e) => e.date < today), (e) => e.date).reverse();
    const card = (e) => {
      const n = U.daysBetween(today, e.date);
      const topics = e.topics || [];
      const doneN = topics.filter((t) => t.done).length;
      const tasks = st.tasks.filter((t) => t.examId === e.id);
      return `<div class="card">
        <div class="row between top"><div><div class="row" style="gap:8px">${ui.courseChip(e.course)}<span class="strong">${esc(e.title)}</span></div>
          <div class="small muted mt-1">${U.fmtDate(e.date, true)}${e.time ? " · " + U.fmtTime(e.time) : ""}${e.venue ? " · " + esc(e.venue) : ""}</div></div>
          <div class="center"><div class="stat-value" style="color:${n <= 3 ? "var(--danger)" : n <= 10 ? "var(--warn)" : "var(--text)"}">${n}</div><div class="tiny muted">day${n === 1 ? "" : "s"} left</div></div></div>
        ${topics.length ? `<div class="row between mt-2 small"><span>Syllabus ${doneN}/${topics.length} revised</span><span class="muted">${Math.round((100 * doneN) / topics.length)}%</span></div>${ui.progress(doneN / topics.length, doneN === topics.length ? "success" : "")}
          <details class="mt-2"><summary class="small" style="cursor:pointer">Topic checklist</summary><div class="stack tight mt-1">${topics.map((t, i) => `<label class="check small"><input type="checkbox" data-act="toggleTopic" data-id="${e.id}" data-i="${i}" ${t.done ? "checked" : ""}> ${esc(t.text)}</label>`).join("")}</div></details>` : `<p class="small muted mt-2 mb-0">No topics listed — edit to add the syllabus.</p>`}
        <div class="row mt-2"><button class="btn sm primary" data-act="revPlan" data-id="${e.id}">${ui.icon("calendar", 14)} ${tasks.length ? "Rebuild" : "Make"} revision schedule</button><button class="btn sm" data-act="editExam" data-id="${e.id}">${ui.icon("edit", 14)} Edit</button>${tasks.length ? `<span class="small muted">${tasks.filter((t) => t.done).length}/${tasks.length} revision tasks done</span>` : ""}</div>
      </div>`;
    };
    return `
      <div class="row between mb-2"><p class="muted mb-0">Add quizzes, midsems and end-sems. The app counts down, tracks syllabus coverage and can spread revision over the days you have.</p><button class="btn primary" data-act="addExam">${ui.icon("plus", 16)} Add exam</button></div>
      ${upcoming.length ? `<div class="grid auto">${upcoming.map(card).join("")}</div>` : `<div class="card">${ui.empty("target", "No upcoming exams", "End-sems going on? Add each paper with its date and topics, then press “Make revision schedule”.", `<button class="btn primary" data-act="addExam">${ui.icon("plus", 16)} Add exam</button>`)}</div>`}
      ${past.length ? `<details class="card mt-3"><summary class="strong" style="cursor:pointer">Past exams (${past.length})</summary><div class="list mt-1">${past.map((e) => `<div class="list-item">${ui.courseChip(e.course)}<span class="grow">${esc(e.title)}</span><span class="small muted">${U.fmtShort(e.date, true)}</span><button class="icon-btn sm" data-act="editExam" data-id="${e.id}">${ui.icon("edit", 15)}</button></div>`).join("")}</div></details>` : ""}`;
  }

  /* ---------- rendering: revision ---------- */
  function revisionTab() {
    const st = S(), today = U.today();
    const active = st.revision.filter((r) => r.stage < D.REVIEW_STEPS.length);
    const due = active.filter((r) => r.next <= today);
    const upcoming = U.sortBy(active.filter((r) => r.next > today), (r) => r.next);
    const mastered = st.revision.filter((r) => r.stage >= D.REVIEW_STEPS.length);
    const row = (r, showBtns) => `<div class="list-item"><div class="grow" style="min-width:0"><div class="li-title truncate">${esc(r.topic)}</div>
      <div class="li-meta">${r.course ? ui.courseChip(r.course) : ""}<span>Stage ${Math.min(r.stage + 1, D.REVIEW_STEPS.length)}/${D.REVIEW_STEPS.length}</span>${r.next ? `<span>${showBtns ? "due" : "next"} ${U.rel(r.next)}</span>` : "<span>mastered</span>"}</div></div>
      ${showBtns ? `<button class="btn sm success" data-act="reviewRev" data-id="${r.id}" data-ok="1">${ui.icon("check", 14)} Got it</button><button class="btn sm" data-act="reviewRev" data-id="${r.id}" data-ok="0">Again</button>` : ""}
      <button class="icon-btn sm danger" data-act="delRev" data-id="${r.id}" title="Remove">${ui.icon("trash", 15)}</button></div>`;
    return `
      <form class="card mb-2 inline-form" data-submit="addRev" autocomplete="off">
        <input type="text" name="topic" placeholder="Topic you studied today, e.g. “Cauchy sequences”" required style="flex:3 1 260px">
        <input type="text" name="course" list="dl-courses" placeholder="Course" style="flex:1 1 120px">
        <button class="btn primary" type="submit">${ui.icon("plus", 16)} Add to revision</button>
      </form>
      <p class="small muted">Spaced repetition: each topic comes back after ${D.REVIEW_STEPS.join(", ")} days. Answer from memory first (write or say it), then check your notes. “Again” brings it back tomorrow.</p>
      <div class="grid cols-2">
        <div class="card"><div class="card-title mb-1">${ui.icon("repeat")} Due now · ${due.length}</div>${due.length ? `<div class="list">${due.map((r) => row(r, true)).join("")}</div>` : `<p class="small muted mb-0">Nothing due. 🎉</p>`}</div>
        <div class="card"><div class="card-title mb-1">${ui.icon("calendar")} Coming up · ${upcoming.length}</div>${upcoming.length ? `<div class="list">${upcoming.slice(0, 30).map((r) => row(r, false)).join("")}</div>` : `<p class="small muted mb-0">Add topics after each study session.</p>`}
          ${mastered.length ? `<p class="small muted mt-2 mb-0">${mastered.length} topic${mastered.length === 1 ? "" : "s"} mastered (all ${D.REVIEW_STEPS.length} reviews done).</p>` : ""}</div>
      </div>`;
  }

  const TABS = [
    { id: "tasks", label: "Tasks", icon: "check-square" },
    { id: "plan", label: "Study plan", icon: "calendar" },
    { id: "exams", label: "Exams", icon: "target" },
    { id: "revision", label: "Revision", icon: "repeat" },
  ];

  App.pages.planner = {
    title: "Planner",
    render(params) {
      const tab = TABS.some((t) => t.id === params[0]) ? params[0] : "tasks";
      const st = S();
      const counts = { tasks: D.openTasks().length, exams: D.upcomingExams().length, revision: D.revisionDue().length };
      const body = tab === "plan" ? planTab() : tab === "exams" ? examsTab() : tab === "revision" ? revisionTab() : tasksTab();
      return `<div class="page-head"><div><h1>Planner</h1><p>Tasks, a weekly study plan built around your timetable, exam countdowns and spaced revision.</p></div></div>
        ${ui.tabs(TABS.map((t) => ({ ...t, count: counts[t.id] || 0 })), tab, "plannerTab")}${body}`;
    },
    actions: {
      plannerTab(el) { App.go("planner", el.dataset.tab); },
      quickAdd(form, v) {
        App.store.update((st) => {
          st.tasks.push({ id: U.uid("task"), title: v.title.trim(), course: U.normCode(v.course), due: v.due, type: v.type, priority: 2, done: false, createdAt: new Date().toISOString() });
        });
        App.data.refreshDatalist();
        ui.toast("Task added", "success", 1400);
        setTimeout(() => { const i = document.querySelector('form[data-submit="quickAdd"] input[name=title]'); if (i) i.focus(); }, 50);
      },
      filterCourse(el) { App.store.update((st) => { st.ui.planner = { ...(st.ui.planner || {}), course: el.value }; }); },
      filterType(el) { App.store.update((st) => { st.ui.planner = { ...(st.ui.planner || {}), type: el.value }; }); },
      async clearDone() {
        if (await ui.confirm("Delete all completed tasks? This can't be undone.", { danger: true, okLabel: "Delete" })) App.store.update((st) => { st.tasks = st.tasks.filter((t) => !t.done); });
      },
      savePlanSettings(form, v) {
        if (applyPlanSettings(v)) ui.toast("Settings saved — press Regenerate to apply them", "success", 2500);
      },
      generate() {
        const form = document.querySelector('form[data-submit="savePlanSettings"]');
        if (form && !applyPlanSettings(App.readForm(form))) return;
        generatePlan();
      },
      setWeight(el) { App.store.update((st) => { st.plan.settings.weights[el.dataset.course] = Number(el.value); }); },
      async editBlock(el) {
        const st = S();
        const b = st.plan.blocks.find((x) => x.id === el.dataset.id);
        if (!b) return;
        const opts = D.currentCourses().map((c) => ({ value: c, label: `${c} — ${App.data.courseTitle(c)}` })).concat([{ value: "CODING", label: "Coding practice" }, { value: "REVIEW", label: "Weekly review" }]);
        const v = await ui.form({
          title: `Study block · ${U.DAYS_LONG[b.day]}`,
          fields: [
            { name: "course", label: "Course", type: "select", value: b.course, options: opts, full: true },
            { name: "activity", label: "What to do", value: b.activity || "", full: true },
            { name: "start", label: "Start", type: "time", value: b.start },
            { name: "end", label: "End", type: "time", value: b.end },
          ],
          extraActions: [{ label: "Remove block", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update((s) => { s.plan.blocks = s.plan.blocks.filter((x) => x.id !== b.id); }) }],
        });
        if (v) App.store.update(() => Object.assign(b, { course: v.course, activity: v.activity, start: v.start, end: v.end }));
      },
      addExam() { examForm(null); },
      editExam(el) { const e = S().exams.find((x) => x.id === el.dataset.id); if (e) examForm(e); },
      toggleTopic(el) {
        App.store.update((st) => {
          const e = st.exams.find((x) => x.id === el.dataset.id);
          if (e && e.topics[+el.dataset.i]) e.topics[+el.dataset.i].done = el.checked;
        });
      },
      revPlan(el) { const e = S().exams.find((x) => x.id === el.dataset.id); if (e) makeRevisionPlan(e); },
      addRev(form, v) { App.store.update(() => D.addRevision(v.course, v.topic.trim())); },
      delRev(el) { App.store.update((st) => { st.revision = st.revision.filter((r) => r.id !== el.dataset.id); }); },
    },
  };

  App.generatePlan = generatePlan;
  App.openExamForm = (preset) => examForm(null, preset || {});
})();
