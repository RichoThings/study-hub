/* Programme & majors: BS (Research) structure, majors, a semester-by-semester course plan, academic calendar. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  function missingData() {
    return `<div class="card">${ui.empty("map", "Programme data not loaded yet", "The curriculum file (data/courses.js) wasn't found. Run <code>python tools/build_data.py</code> in the app folder and reload.")}</div>`;
  }

  function overviewTab() {
    const p = App.data.program;
    if (!p) return missingData();
    const grading = App.data.grading();
    return `
      <div class="split">
        <div class="stack">
          <div class="card">
            <h2 class="mb-1">${esc(p.name || "Bachelor of Science (Research)")}</h2>
            <p>${esc(p.summary || "")}</p>
            <div class="grid cols-3 mt-2">
              <div class="stat"><span class="stat-label">Duration</span><span class="stat-value" style="font-size:1.2rem">${esc(p.durationYears || 4)} years</span></div>
              <div class="stat"><span class="stat-label">Total credits</span><span class="stat-value" style="font-size:1.05rem">${esc(p.totalCredits || "—")}</span></div>
              <div class="stat"><span class="stat-label">Your semester</span><span class="stat-value" style="font-size:1.2rem">${esc(S().profile.currentSem)} of 8</span></div>
            </div>
          </div>
          ${(p.semesterPlan || []).length ? `<div class="card"><div class="card-title mb-2">${ui.icon("layers")} Semester by semester</div>
            <div class="table-wrap"><table class="table"><thead><tr><th>Sem</th><th>Term</th><th>Focus</th><th class="num">Credits</th></tr></thead><tbody>
            ${p.semesterPlan.map((r) => `<tr style="${Number(r.semester) === Number(S().profile.currentSem) ? "background:var(--accent-soft)" : ""}"><td class="strong">${esc(r.semester)}</td><td class="nowrap small">${esc(r.term || "")}</td><td class="small">${esc(r.focus || "")}</td><td class="num small">${esc(r.credits || "")}</td></tr>`).join("")}
            </tbody></table></div></div>` : ""}
          ${[["Choosing your major", p.majorSelection, "compass"], ["Minors & interdisciplinary courses", p.minors, "grid"], ["The research project", p.project, "lightbulb"], ["Optional MS (5th year)", p.msOption, "award"]].filter((x) => x[1]).map(([h, t, ic]) => `<div class="card"><div class="card-title mb-1">${ui.icon(ic)} ${h}</div><p class="mb-0">${esc(t)}</p></div>`).join("")}
        </div>
        <div class="stack">
          <div class="card"><div class="card-title mb-2">${ui.icon("award")} Grading</div>
            <table class="table"><thead><tr><th>Grade</th><th class="num">Points</th><th>Meaning</th></tr></thead><tbody>${grading.map((g) => `<tr><td class="strong">${esc(g.grade)}</td><td class="num">${esc(g.points)}</td><td class="small">${esc(g.meaning || "")}</td></tr>`).join("")}</tbody></table>
            <p class="small muted mt-2 mb-0">${esc(p.creditNotation || "")}</p>
            <a class="btn sm mt-2" href="#/grades">Open CGPA calculator</a></div>
          ${(p.rules || []).length ? `<div class="card"><div class="card-title mb-1">${ui.icon("info")} Rules worth knowing</div><ul class="small" style="margin:0;padding-left:18px">${p.rules.map((r) => `<li class="mb-1">${esc(r)}</li>`).join("")}</ul></div>` : ""}
          ${App.data.meta.courses && (App.data.meta.courses.sources || []).length ? `<div class="card tinted"><div class="small strong mb-1">Sources</div><div class="stack tight tiny">${App.data.meta.courses.sources.slice(0, 10).map((s) => `<div>${ui.extLink(s.url, s.title)}</div>`).join("")}</div><p class="tiny muted mt-1 mb-0">Rules change. The official UG handbook and your department have the final word.</p></div>` : ""}
        </div>
      </div>`;
  }

  function majorsTab() {
    const majors = App.data.majors;
    if (!majors.length) return missingData();
    const pref = S().profile.intendedMajor;
    const sorted = [...majors].sort((a, b) => (a.id === pref ? -1 : b.id === pref ? 1 : 0));
    const chips = (codes) => (codes || []).map((c) => ui.courseChip(c)).join("");
    return `<p class="muted">Compare the majors. Click a course to see its syllabus. ${pref ? "" : `Set the major you're leaning towards in <a href="#/settings">Settings</a> to pin it first.`}</p>
      <div class="grid cols-2">${sorted.map((m) => `
        <div class="card" style="${m.id === pref ? "border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)" : ""}">
          <div class="row between"><h2 class="mb-0">${esc(m.name)}</h2>${m.id === pref ? `<span class="badge accent">your pick</span>` : `<button class="btn sm ghost" data-act="pickMajor" data-id="${esc(m.id)}">Set as my major</button>`}</div>
          <div class="small muted mb-2">${esc(m.department || "")}</div>
          <p class="small">${esc(m.summary || "")}</p>
          ${m.requirements ? `<p class="small"><b>Requirements:</b> ${esc(m.requirements)}</p>` : ""}
          ${(m.coreCourses || []).length ? `<div class="small strong mb-1">Core courses</div><div class="chips mb-2">${chips(m.coreCourses)}</div>` : ""}
          ${(m.electiveCourses || []).length ? `<details><summary class="small strong" style="cursor:pointer">Electives (${m.electiveCourses.length})</summary><div class="chips mt-1">${chips(m.electiveCourses)}</div></details>` : ""}
          ${(m.careerPaths || []).length ? `<div class="small strong mt-2 mb-1">Where it leads</div><div class="small muted">${esc(m.careerPaths.join(" · "))}</div>` : ""}
          <div class="row mt-2">${m.website ? ui.extLink(m.website, "Department website") : ""}<button class="btn sm" data-act="addMajorCore" data-id="${esc(m.id)}">${ui.icon("plus", 14)} Add core courses to my plan</button></div>
        </div>`).join("")}</div>`;
  }

  function planTab() {
    const st = S();
    const cur = Number(st.profile.currentSem);
    const showMS = !!(st.ui.programme && st.ui.programme.showMS);
    const n = showMS ? 10 : 8;
    const placed = {};
    for (const m of st.myCourses) if (m.status !== "dropped") placed[m.code] = Math.min(placed[m.code] || 99, Number(m.sem));
    const totalCredits = U.sum(st.myCourses.filter((m) => m.status !== "dropped" && Number(m.sem) <= n), (m) => m.credits);
    let cols = "";
    for (let sem = 1; sem <= n; sem++) {
      const list = U.sortBy(st.myCourses.filter((m) => Number(m.sem) === sem), (m) => m.code);
      const credits = U.sum(list.filter((m) => m.status !== "dropped"), (m) => m.credits);
      cols += `<div class="sem-col ${sem === cur ? "current" : ""}">
        <div class="row between mb-1"><div class="strong">Semester ${sem} ${sem === cur ? `<span class="badge accent">now</span>` : sem < cur ? `<span class="badge success">done</span>` : ""}</div><span class="small muted">${credits} cr</span></div>
        <div class="tiny muted mb-1">${sem % 2 ? "Aug–Dec" : "Jan–Apr"}</div>
        ${list.length ? list.map((m) => {
          const c = App.data.course(m.code);
          const missing = c ? c.prerequisites.filter((p) => !(placed[p] && placed[p] < sem)) : [];
          return `<div class="sem-course">${ui.courseChip(m.code)}<span class="grow truncate small" title="${esc(App.data.courseTitle(m.code))}">${esc(App.data.courseTitle(m.code) || m.title || "")}</span>
            ${missing.length ? `<span title="Prerequisite not in an earlier semester: ${esc(missing.join(", "))}" style="color:var(--warn)">${ui.icon("alert", 14)}</span>` : ""}
            ${m.grade ? `<span class="badge success">${esc(m.grade)}</span>` : ""}
            <button class="icon-btn sm" data-act="editMine" data-code="${esc(m.code)}" data-sem="${m.sem}" title="Edit">${ui.icon("edit", 13)}</button></div>`;
        }).join("") : `<div class="small muted" style="padding:6px 0">Nothing planned</div>`}
        <button class="btn sm ghost mt-1" data-act="planAdd" data-sem="${sem}">${ui.icon("plus", 14)} Add</button>
      </div>`;
    }
    return `
      <div class="row between mb-2">
        <p class="muted mb-0">Plan every semester of your degree. ⚠ marks a course whose prerequisite isn't placed in an earlier semester.</p>
        <div class="row">
          <label class="check small"><input type="checkbox" data-change="toggleMS" ${showMS ? "checked" : ""}> Show MS year (Sem 9–10)</label>
          <button class="btn sm" data-act="fillCore">${ui.icon("layers", 14)} Add common-core courses</button>
          <span class="small muted">Total: <b>${totalCredits}</b> credits${App.data.program && App.data.program.totalCredits ? ` (required: ${esc(App.data.program.totalCredits)})` : ""}</span>
        </div>
      </div>
      <div class="sem-board">${cols}</div>`;
  }

  function calendarTab() {
    const cal = App.data.calendar || { events: [] };
    const ev = U.sortBy(cal.events || [], (e) => e.date);
    const today = U.today();
    if (!ev.length) return `<div class="card">${ui.empty("calendar", "No calendar events in the data", "Check the official IISc academic calendar for this year's dates.")}</div>`;
    const added = new Set(S().tasks.map((t) => t.calKey).filter(Boolean));
    return `<div class="card">
      <div class="card-head"><div class="card-title">${ui.icon("calendar")} Academic calendar ${esc(cal.year || "")}</div>${cal.source ? ui.extLink(cal.source, "Official calendar") : ""}</div>
      <div class="list">${ev.map((e) => {
        const key = e.date + "|" + e.label;
        const past = (e.endDate || e.date) < today;
        return `<div class="list-item" style="${past ? "opacity:.55" : ""}"><div style="width:150px" class="small strong nowrap">${U.fmtShort(e.date, true)}${e.endDate && e.endDate !== e.date ? ` – ${U.fmtShort(e.endDate)}` : ""}</div>
          <div class="grow small">${esc(e.label)} ${e.verified ? "" : `<span class="badge warn" title="Not confirmed on the official calendar">tentative</span>`}</div>
          ${past ? "" : added.has(key) ? `<span class="small muted">in planner</span>` : `<button class="btn sm ghost" data-act="calToTask" data-date="${e.date}" data-label="${esc(e.label)}">${ui.icon("plus", 13)} Add to planner</button>`}
          ${past ? "" : `<span class="small muted nowrap" style="width:90px;text-align:right">${U.rel(e.date)}</span>`}</div>`;
      }).join("")}</div>
      <p class="tiny muted mt-2 mb-0">Dates as published when this data was compiled. Confirm on the official calendar before relying on them.</p></div>`;
  }

  const TABS = [
    { id: "overview", label: "Overview", icon: "map" },
    { id: "majors", label: "Majors", icon: "compass" },
    { id: "plan", label: "My degree plan", icon: "layers" },
    { id: "calendar", label: "Academic calendar", icon: "calendar" },
  ];

  App.pages.programme = {
    title: "Programme & majors",
    render(params) {
      const tab = TABS.some((t) => t.id === params[0]) ? params[0] : "overview";
      const body = tab === "majors" ? majorsTab() : tab === "plan" ? planTab() : tab === "calendar" ? calendarTab() : overviewTab();
      return `<div class="page-head"><div><h1>Programme & majors</h1><p>How the IISc BS (Research) degree is structured, what each major involves, and your plan to graduation.</p></div></div>
        ${ui.tabs(TABS, tab, "progTab")}${body}`;
    },
    actions: {
      progTab(el) { App.go("programme", el.dataset.tab); },
      pickMajor(el) { App.store.update((st) => { st.profile.intendedMajor = el.dataset.id; }); ui.toast("Saved as your intended major", "success"); },
      toggleMS(el) { App.store.update((st) => { st.ui.programme = { ...(st.ui.programme || {}), showMS: el.checked }; }); },
      async planAdd(el) {
        const r = await D.pickCourse({ title: `Add a course to Semester ${el.dataset.sem}`, sem: Number(el.dataset.sem) });
        if (r) { App.store.update(() => D.ensureMyCourse(r.code, r.sem)); App.data.refreshDatalist(); }
      },
      editMine(el) { App.pages.courses.actions.editMine(el); },
      async fillCore() {
        const core = App.data.courses.filter((c) => c.category === "core" && c.semester);
        const todo = core.filter((c) => !D.myEntry(c.code));
        if (!todo.length) { ui.toast("All common-core courses are already in your plan"); return; }
        const ok = await ui.confirm(`Add ${todo.length} common-core course${todo.length === 1 ? "" : "s"} at their typical semesters?<br><span class="small muted">${todo.map((c) => esc(c.code)).join(", ")}</span><br><span class="small">Note: in semesters 2 and 3 you take <b>three of the four</b> basic science courses (maths, physics, chemistry, biology). Remove the one you drop, and check which ones your intended major requires.</span>`, { okLabel: "Add" });
        if (!ok) return;
        App.store.update(() => { for (const c of todo) D.ensureMyCourse(c.code, c.semester); });
        App.data.refreshDatalist();
      },
      async addMajorCore(el) {
        const m = App.data.majors.find((x) => x.id === el.dataset.id);
        if (!m) return;
        const todo = (m.coreCourses || []).filter((code) => !D.myEntry(code));
        if (!todo.length) { ui.toast("Those core courses are already in your plan"); return; }
        const cur = Number(S().profile.currentSem);
        const ok = await ui.confirm(`Add ${todo.length} ${esc(m.name)} core course${todo.length === 1 ? "" : "s"} to your degree plan at their typical semesters?`, { okLabel: "Add" });
        if (!ok) return;
        App.store.update(() => {
          for (const code of todo) {
            const c = App.data.course(code);
            D.ensureMyCourse(code, Math.max(cur, (c && c.semester) || cur + 1));
          }
        });
        App.data.refreshDatalist();
        App.go("programme", "plan");
      },
      calToTask(el) {
        App.store.update((st) => {
          st.tasks.push({ id: U.uid("task"), title: el.dataset.label, course: "", type: "other", due: el.dataset.date, priority: 2, done: false, calKey: el.dataset.date + "|" + el.dataset.label, createdAt: new Date().toISOString() });
        });
        ui.toast("Added to planner", "success");
      },
    },
  };
})();
