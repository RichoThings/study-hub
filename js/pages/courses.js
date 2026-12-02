/* Courses: catalog of IISc UG courses (sem 1–10), course pages with syllabus tracking & study guide, "My courses". */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  /* ---------- helpers shared with other pages ---------- */
  D.myEntry = (code) => {
    const list = S().myCourses.filter((m) => m.code === U.normCode(code));
    return list.length ? list.reduce((a, b) => (Number(b.sem) > Number(a.sem) ? b : a)) : null;
  };
  D.courseTopics = (code) => {
    const m = D.myEntry(code);
    if (m && Array.isArray(m.topicsOverride)) return m.topicsOverride;
    const c = App.data.course(code);
    return c ? c.topics : [];
  };
  D.pickCourse = function ({ title = "Add a course", sem } = {}) {
    return new Promise((resolve) => {
      const cur = Number(S().profile.currentSem);
      let chosen = null;
      const m = ui.modal({
        title, wide: true,
        body: `<div class="row mb-2"><div class="search-box grow">${ui.icon("search", 16)}<input type="search" id="pc-q" placeholder="Search by code or title…" autocomplete="off"></div>
          <select id="pc-sem" style="width:auto" aria-label="Semester">${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}" ${(sem || cur) === i + 1 ? "selected" : ""}>Semester ${i + 1}</option>`).join("")}</select></div>
          <div id="pc-list" class="list" style="max-height:50vh;overflow:auto"></div>`,
        actions: [{ label: "Cancel", kind: "ghost", onClick: () => resolve(null) }],
        onClose: () => resolve(null),
      });
      const q = m.el.querySelector("#pc-q"), list = m.el.querySelector("#pc-list"), semSel = m.el.querySelector("#pc-sem");
      const paint = () => {
        const s = q.value.trim().toLowerCase(), flat = s.replace(/\s+/g, "");
        const rows = App.data.courses.filter((c) => !s || c.code.toLowerCase().replace(/\s/g, "").includes(flat) || c.title.toLowerCase().includes(s)).slice(0, 80);
        list.innerHTML = rows.map((c) => `<div class="list-item" style="cursor:pointer" data-code="${esc(c.code)}">${ui.courseChip(c.code, false)}<span class="grow truncate">${esc(c.title)}</span><span class="small muted nowrap">${c.semester ? "Sem " + c.semester : ""} · ${esc(c.credits || c.creditTotal)} cr</span></div>`).join("") || `<div class="empty small">No match. You can add a missing course from the Courses page.</div>`;
      };
      q.addEventListener("input", paint);
      list.addEventListener("click", (e) => {
        const row = e.target.closest("[data-code]");
        if (!row) return;
        chosen = { code: row.dataset.code, sem: Number(semSel.value) };
        resolve(chosen);
        m.close(true);
      });
      paint();
    });
  };

  async function customCourseForm(existing) {
    const c = existing || {};
    const v = await ui.form({
      title: existing ? "Edit custom course" : "Add a missing course",
      wide: true,
      intro: existing ? "" : "If a course you're taking isn't in the catalog (new elective, renamed course), add it here.",
      fields: [
        { name: "code", label: "Course code", value: c.code || "", required: true, placeholder: "e.g. UM 205" },
        { name: "title", label: "Title", value: c.title || "", required: true },
        { name: "credits", label: "Credits (IISc notation)", value: c.credits || "3:0", hint: "e.g. 3:0 (lecture:lab) or just 3" },
        { name: "semester", label: "Typical semester", type: "select", value: c.semester || S().profile.currentSem, options: Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: `Semester ${i + 1}` })) },
        { name: "subject", label: "Subject", type: "select", value: c.subject || "math", options: Object.entries(App.data.SUBJECTS).map(([value, s]) => ({ value, label: s.label })) },
        { name: "category", label: "Category", type: "select", value: c.category || "core", options: Object.entries(App.data.CATEGORIES).map(([value, label]) => ({ value, label })) },
        { name: "description", label: "Description", type: "textarea", rows: 2, value: c.description || "", full: true },
        { name: "topics", label: "Syllabus topics (one per line)", type: "textarea", rows: 6, value: (c.topics || []).join("\n"), full: true },
      ],
      extraActions: existing ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => { App.store.update((st) => { st.customCourses = st.customCourses.filter((x) => x.code !== existing.code); }); App.data.rebuildCourses(); App.data.refreshDatalist(); } }] : [],
    });
    if (!v) return;
    const code = U.normCode(v.code);
    const obj = { code, title: v.title.trim(), credits: v.credits.trim(), creditTotal: App.data.parseCredits(v.credits), semester: Number(v.semester), subject: v.subject, category: v.category, description: v.description.trim(), topics: v.topics.split("\n").map((x) => x.trim()).filter(Boolean), majors: [], prerequisites: [], books: [], resources: [] };
    App.store.update((st) => {
      st.customCourses = st.customCourses.filter((x) => x.code !== (existing ? existing.code : code));
      st.customCourses.push(obj);
    }, { render: false });
    App.data.rebuildCourses();
    App.data.refreshDatalist();
    App.go("courses", code);
  }

  /* ---------- catalog ---------- */
  function filters() { return Object.assign({ q: "", sem: "", subject: "", category: "", major: "" }, S().ui.courses || {}); }
  function filtered() {
    const f = filters();
    const q = f.q.trim().toLowerCase(), flat = q.replace(/\s+/g, "");
    return App.data.courses.filter((c) =>
      (!f.sem || String(c.semester) === f.sem || (f.sem === "none" && !c.semester)) &&
      (!f.subject || c.subject === f.subject) &&
      (!f.category || c.category === f.category) &&
      (!f.major || c.majors.includes(f.major) || (f.major === "common" && c.category === "core")) &&
      (!q || c.code.toLowerCase().replace(/\s/g, "").includes(flat) || c.title.toLowerCase().includes(q) || c.topics.some((t) => t.toLowerCase().includes(q))));
  }
  function courseCard(c) {
    const mine = D.myEntry(c.code);
    return `<a class="card clickable" href="${App.link("courses", c.code)}" style="color:inherit;text-decoration:none;padding:13px 15px">
      <div class="row between nowrap">${ui.courseChip(c.code, false)}<span class="row nowrap" style="gap:6px">${mine ? `<span class="badge accent" title="In my courses">${ui.icon("star", 11)} Sem ${mine.sem}</span>` : ""}<span class="badge outline">${esc(c.credits || c.creditTotal)} cr</span></span></div>
      <div class="strong mt-1" style="line-height:1.3">${esc(c.title)}</div>
      <div class="li-meta mt-1"><span>${esc(App.data.CATEGORIES[c.category])}</span>${c.term ? `<span>· ${c.term === "Aug" ? "Aug–Dec" : c.term === "Jan" ? "Jan–Apr" : esc(c.term)}</span>` : ""}${c.custom ? `<span class="badge info">custom</span>` : ""}</div>
    </a>`;
  }
  function resultsHTML() {
    const list = filtered();
    if (!App.data.courses.length) return `<div class="card">${ui.empty("book-open", "Course data not loaded", "The catalog lives in data/courses.js. Run <code>python tools/build_data.py</code> and reload.")}</div>`;
    if (!list.length) return `<div class="card">${ui.empty("search", "No courses match", "Try clearing a filter.")}</div>`;
    const groups = U.groupBy(list, (c) => c.semester || 99);
    return `<p class="small muted">${list.length} course${list.length === 1 ? "" : "s"}${list.length !== App.data.courses.length ? ` of ${App.data.courses.length}` : ""}</p>` +
      Object.keys(groups).map(Number).sort((a, b) => a - b).map((sem) => `
        <h3 class="mt-3">${sem === 99 ? "Electives & flexible timing" : `Semester ${sem}`} <span class="small muted" style="font-weight:400">· ${groups[sem].length}</span></h3>
        <div class="grid auto-sm">${U.sortBy(groups[sem], (c) => c.code).map(courseCard).join("")}</div>`).join("");
  }
  function catalogTab() {
    const f = filters();
    const majors = App.data.majors.length ? App.data.majors.map((m) => [m.id, m.name]) : Object.entries(App.data.MAJOR_NAMES);
    const sel = (name, value, opts, label) => `<select data-change="courseFilter" data-key="${name}" style="width:auto" aria-label="${label}"><option value="">${label}</option>${opts.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === value ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
    const meta = App.data.meta.courses;
    return `
      <div class="row mb-2">
        <div class="search-box grow" style="min-width:220px">${ui.icon("search", 16)}<input type="search" value="${esc(f.q)}" data-input="courseSearch" placeholder="Search code, title or topic… (e.g. UMA 102, quantum, enzymes)"></div>
        ${sel("sem", f.sem, Array.from({ length: 10 }, (_, i) => [String(i + 1), `Semester ${i + 1}`]).concat([["none", "Flexible"]]), "All semesters")}
        ${sel("subject", f.subject, Object.entries(App.data.SUBJECTS).map(([k, v]) => [k, v.label]), "All subjects")}
        ${sel("category", f.category, Object.entries(App.data.CATEGORIES), "All categories")}
        ${sel("major", f.major, [["common", "Common core"]].concat(majors), "All majors")}
        <button class="btn" data-act="addCustomCourse">${ui.icon("plus", 15)} Missing course</button>
      </div>
      <div id="course-results">${resultsHTML()}</div>
      ${meta ? `<p class="tiny muted mt-3">Catalog compiled ${esc(meta.lastUpdated || "")} from IISc's official UG pages and Scheme of Instruction${meta.notes ? ` — ${esc(meta.notes)}` : ""}. Courses, credits and offerings change; always check the current scheme and your department.</p>` : ""}`;
  }

  /* ---------- my courses ---------- */
  function mineTab() {
    const st = S();
    const cur = Number(st.profile.currentSem);
    const bySem = U.groupBy(st.myCourses, (m) => m.sem);
    const sems = Object.keys(bySem).map(Number).sort((a, b) => a - b);
    const statusBadge = (m) => m.status === "current" ? `<span class="badge accent">current</span>` : m.status === "completed" ? `<span class="badge success">done</span>` : m.status === "dropped" ? `<span class="badge">dropped</span>` : `<span class="badge outline">planned</span>`;
    return `
      <div class="row between mb-2"><p class="muted mb-0">Courses you're taking, have taken or plan to take. Syllabus progress and grades are tracked per course.</p>
        <button class="btn primary" data-act="addMine">${ui.icon("plus", 16)} Add course</button></div>
      ${sems.length ? sems.map((sem) => {
        const list = U.sortBy(bySem[sem], (m) => m.code);
        const credits = U.sum(list.filter((m) => m.status !== "dropped"), (m) => m.credits);
        return `<div class="card mb-2 ${sem === cur ? "" : ""}" style="${sem === cur ? "border-color:var(--accent)" : ""}">
          <div class="card-head"><div class="card-title">Semester ${sem} ${sem === cur ? `<span class="badge accent">now</span>` : ""}</div><span class="small muted">${credits} credits</span></div>
          <div class="list">${list.map((m) => {
            const topics = D.courseTopics(m.code);
            const done = (m.doneTopics || []).filter((t) => topics.includes(t)).length;
            return `<div class="list-item">${ui.courseChip(m.code)}<a class="grow truncate" href="${App.link("courses", m.code)}" style="color:inherit">${esc(App.data.courseTitle(m.code) || m.title || "")}</a>
              ${topics.length ? `<div style="width:110px" title="${done}/${topics.length} topics">${ui.progress(done / topics.length, done === topics.length ? "success" : "")}</div>` : ""}
              <span class="small muted nowrap">${esc(m.credits)} cr</span>${m.grade ? `<span class="badge success">${esc(m.grade)}</span>` : ""}${statusBadge(m)}
              <button class="icon-btn sm" data-act="editMine" data-code="${esc(m.code)}" data-sem="${m.sem}" title="Edit">${ui.icon("edit", 15)}</button></div>`;
          }).join("")}</div></div>`;
      }).join("") : `<div class="card">${ui.empty("book-open", "No courses yet", "Add your current courses (or add classes to your timetable — courses are added automatically).", `<button class="btn primary" data-act="addMine">${ui.icon("plus", 16)} Add course</button>`)}</div>`}`;
  }

  /* ---------- course page ---------- */
  function detail(code) {
    const st = S();
    const c = App.data.course(code);
    const mine = D.myEntry(code);
    if (!c && !mine) return `<a href="#/courses" class="small">← All courses</a><div class="card mt-2">${ui.empty("book-open", `Course ${esc(code)} not found`, "It may not be in the catalog yet.", `<button class="btn primary" data-act="addCustomCourse">Add it as a custom course</button>`)}</div>`;
    const cc = c || { code: U.normCode(code), title: mine.title || "", credits: String(mine.credits || ""), creditTotal: mine.credits, subject: "interdisciplinary", category: "elective", majors: [], prerequisites: [], topics: [], books: [], resources: [], description: "", verified: false };
    const topics = D.courseTopics(cc.code);
    const doneSet = new Set((mine && mine.doneTopics) || []);
    const doneN = topics.filter((t) => doneSet.has(t)).length;
    const requiredFor = App.data.courses.filter((x) => x.prerequisites.includes(cc.code));
    const guide = App.data.guides.subjects[cc.subject] || App.data.guides.subjects.interdisciplinary;
    const tasks = D.sortTasks(st.tasks.filter((t) => t.course === cc.code && !t.done));
    const exams = st.exams.filter((e) => e.course === cc.code && e.date >= U.today());
    const notes = st.notes.filter((n) => n.course === cc.code);
    const mins = U.sum(st.sessions.filter((s) => s.course === cc.code), (s) => s.minutes);
    const majorNames = cc.majors.map((m) => App.data.MAJOR_NAMES[m] || (App.data.majors.find((x) => x.id === m) || {}).name || m);
    return `
      <a href="#/courses" class="small">← All courses</a>
      <div class="page-head mt-1">
        <div style="min-width:0"><div class="row" style="gap:8px">${ui.courseChip(cc.code, false)}${cc.verified ? `<span class="badge success" title="Code, title and credits seen on an official IISc page">${ui.icon("check", 11)} verified</span>` : `<span class="badge warn" title="Some details are from secondary sources or general knowledge — check the official syllabus">check details</span>`}${cc.custom ? `<span class="badge info">custom</span>` : ""}</div>
          <h1 class="mt-1">${esc(cc.title)}</h1>
          <div class="li-meta mt-1"><span><b>${esc(cc.credits || cc.creditTotal || "?")}</b> credits</span>${cc.semester ? `<span>· typically Semester ${cc.semester}</span>` : ""}${cc.term ? `<span>· ${cc.term === "Aug" ? "Aug–Dec term" : cc.term === "Jan" ? "Jan–Apr term" : esc(cc.term)}</span>` : ""}<span>· ${esc(App.data.CATEGORIES[cc.category] || "")}</span><span>· ${esc((App.data.SUBJECTS[cc.subject] || {}).label || "")}</span>${majorNames.length ? `<span>· ${esc(majorNames.join(", "))}</span>` : ""}</div></div>
        <div class="row">
          ${mine ? `<span class="badge accent" style="height:28px">${ui.icon("star", 12)} My course · Sem ${mine.sem}</span><button class="btn sm" data-act="editMine" data-code="${esc(cc.code)}" data-sem="${mine.sem}">${ui.icon("edit", 14)} Edit</button>` : `<button class="btn primary" data-act="addThis" data-code="${esc(cc.code)}">${ui.icon("plus", 16)} Add to my courses</button>`}
          ${cc.custom ? `<button class="btn sm" data-act="editCustom" data-code="${esc(cc.code)}">Edit course</button>` : ""}
        </div>
      </div>
      <div class="split">
        <div class="stack">
          ${cc.description ? `<div class="card"><p class="mb-0">${esc(cc.description)}</p></div>` : ""}
          <div class="card">
            <div class="card-head"><div class="card-title">${ui.icon("check-square")} Syllabus ${topics.length ? `<span class="small muted" style="font-weight:400">· ${doneN}/${topics.length} studied</span>` : ""}</div>
              <button class="btn sm ghost" data-act="editTopics" data-code="${esc(cc.code)}">${ui.icon("edit", 14)} Edit topics</button></div>
            ${topics.length ? `${mine ? ui.progress(doneN / topics.length, doneN === topics.length ? "success" : "") : `<p class="small muted">Add this course to <b>My courses</b> to tick topics off as you study them.</p>`}
              <div class="list mt-1">${topics.map((t) => `<div class="list-item" style="padding:7px 2px">
                ${mine ? `<input type="checkbox" data-act="toggleCourseTopic" data-code="${esc(cc.code)}" data-topic="${esc(t)}" ${doneSet.has(t) ? "checked" : ""} aria-label="Studied">` : `<span class="dot"></span>`}
                <span class="grow small" style="${doneSet.has(t) ? "color:var(--muted)" : ""}">${esc(t)}</span>
                <button class="btn sm ghost" data-act="reviseTopic" data-code="${esc(cc.code)}" data-topic="${esc(t)}" title="Add to spaced revision">${ui.icon("repeat", 13)} Revise</button></div>`).join("")}</div>` :
              `<p class="small muted mb-0">No topics listed. Use “Edit topics” to paste the syllabus from the course page or first lecture.</p>`}
          </div>
          <div class="card">
            <div class="card-title mb-2">${ui.icon("lightbulb")} How to study this course</div>
            <div class="grid cols-2">
              ${[["Approach", guide.approach], ["Every week", guide.weekly], ["Before exams", guide.exam], ["Common pitfalls", guide.pitfalls]].map(([h, items]) => items && items.length ? `<div><div class="small strong mb-1">${h}</div><ul class="small" style="margin:0;padding-left:18px">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "").join("")}
            </div>
            <p class="small mt-2 mb-0"><a href="#/guide/subjects">More in the study guide →</a></p>
          </div>
        </div>
        <div class="stack">
          <div class="card">
            <div class="card-title mb-2">${ui.icon("zap")} Quick actions</div>
            <div class="row"><button class="btn sm" data-act="courseTask" data-code="${esc(cc.code)}">${ui.icon("plus", 14)} Task</button><button class="btn sm" data-act="courseExam" data-code="${esc(cc.code)}">${ui.icon("target", 14)} Exam</button><button class="btn sm" data-act="courseNote" data-code="${esc(cc.code)}">${ui.icon("file-text", 14)} Note</button><button class="btn sm" data-act="courseFocus" data-code="${esc(cc.code)}">${ui.icon("play", 14)} Focus</button></div>
            <div class="small muted mt-2">Time logged: <b>${U.fmtMin(mins)}</b>${notes.length ? ` · <a href="#/notes">${notes.length} note${notes.length === 1 ? "" : "s"}</a>` : ""}</div>
            ${exams.length ? `<div class="mt-2">${exams.map((e) => `<div class="small">${ui.icon("target", 13)} ${esc(e.title)} — ${U.fmtDate(e.date)} (<b>${U.rel(e.date)}</b>)</div>`).join("")}</div>` : ""}
            ${tasks.length ? `<div class="list mt-1">${tasks.slice(0, 5).map(D.taskRow).join("")}</div>` : ""}
          </div>
          ${cc.prerequisites.length || requiredFor.length ? `<div class="card">
            ${cc.prerequisites.length ? `<div class="small strong mb-1">Prerequisites</div><div class="chips mb-2">${cc.prerequisites.map((p) => ui.courseChip(p)).join("")}</div>` : ""}
            ${requiredFor.length ? `<div class="small strong mb-1">Leads to</div><div class="chips">${requiredFor.slice(0, 16).map((x) => ui.courseChip(x.code)).join("")}</div>` : ""}
          </div>` : ""}
          ${cc.books.length ? `<div class="card"><div class="card-title mb-1">${ui.icon("book-open")} Textbooks</div><ul class="small" style="margin:0;padding-left:18px">${cc.books.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>` : ""}
          ${cc.resources.length ? `<div class="card"><div class="card-title mb-1">${ui.icon("globe")} Free online resources</div><div class="stack tight small">${cc.resources.map((r) => `<div>${ui.extLink(r.url, r.title)}</div>`).join("")}</div><p class="tiny muted mt-1 mb-0">Matched by topic — useful as a second explanation, not a replacement for the IISc course.</p></div>` : ""}
          ${cc.source ? `<p class="tiny muted">Source: ${ui.extLink(cc.source, cc.source.replace(/^https?:\/\//, "").slice(0, 60))}</p>` : ""}
        </div>
      </div>`;
  }

  App.pages.courses = {
    title: "Courses",
    render(params) {
      const p0 = params[0];
      if (p0 && p0 !== "mine" && p0 !== "catalog") return detail(p0);
      const tab = p0 === "mine" ? "mine" : "catalog";
      return `<div class="page-head"><div><h1>Courses</h1><p>The IISc BS (Research) catalog from Semester 1 to 10, with syllabi, textbooks, resources and study strategies.</p></div></div>
        ${ui.tabs([{ id: "catalog", label: "Catalog", icon: "grid", count: App.data.courses.length }, { id: "mine", label: "My courses", icon: "star", count: S().myCourses.length }], tab, "coursesTab")}
        ${tab === "mine" ? mineTab() : catalogTab()}`;
    },
    actions: {
      coursesTab(el) { App.go("courses", el.dataset.tab); },
      courseSearch(el) {
        const st = S();
        st.ui.courses = { ...filters(), q: el.value };
        App.store.save();
        const box = document.getElementById("course-results");
        if (box) box.innerHTML = resultsHTML();
      },
      courseFilter(el) { App.store.update((st) => { st.ui.courses = { ...filters(), [el.dataset.key]: el.value }; }); },
      addCustomCourse() { customCourseForm(null); },
      editCustom(el) { const c = S().customCourses.find((x) => x.code === el.dataset.code); if (c) customCourseForm(c); },
      async addThis(el) {
        const c = App.data.course(el.dataset.code);
        const cur = Number(S().profile.currentSem);
        const v = await ui.form({
          title: `Add ${el.dataset.code} to my courses`,
          fields: [{ name: "sem", label: "Semester", type: "select", value: c && c.semester && c.semester >= cur ? c.semester : cur, options: Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: `Semester ${i + 1}${i + 1 === cur ? " (current)" : ""}` })) }],
          submitLabel: "Add",
        });
        if (!v) return;
        App.store.update(() => D.ensureMyCourse(el.dataset.code, Number(v.sem)));
        App.data.refreshDatalist();
        ui.toast("Added to My courses", "success");
      },
      async addMine() {
        const r = await D.pickCourse({ title: "Add a course to My courses" });
        if (!r) return;
        App.store.update(() => D.ensureMyCourse(r.code, r.sem));
        App.data.refreshDatalist();
        ui.toast(`${r.code} added to Semester ${r.sem}`, "success");
      },
      async editMine(el) {
        const st = S();
        const m = st.myCourses.find((x) => x.code === el.dataset.code && String(x.sem) === el.dataset.sem);
        if (!m) return;
        const grades = App.data.grading().map((g) => ({ value: g.grade, label: `${g.grade} (${g.points})` }));
        const v = await ui.form({
          title: `${m.code} · ${App.data.courseTitle(m.code) || m.title}`,
          fields: [
            { name: "sem", label: "Semester", type: "select", value: m.sem, options: Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: `Semester ${i + 1}` })) },
            { name: "status", label: "Status", type: "select", value: m.status, options: [{ value: "current", label: "Taking now" }, { value: "planned", label: "Planned" }, { value: "completed", label: "Completed" }, { value: "dropped", label: "Dropped" }] },
            { name: "credits", label: "Credits", type: "number", value: m.credits, min: 0, max: 30, step: 0.5 },
            { name: "grade", label: "Grade", type: "select", value: m.grade || "", options: [{ value: "", label: "— not yet —" }].concat(grades) },
          ],
          extraActions: [{ label: "Remove", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update((s) => { s.myCourses = s.myCourses.filter((x) => x !== m); }) }],
        });
        if (v) App.store.update(() => Object.assign(m, { sem: Number(v.sem), status: v.status, credits: Number(v.credits) || 0, grade: v.grade }));
      },
      toggleCourseTopic(el) {
        App.store.update(() => {
          const m = D.myEntry(el.dataset.code);
          if (!m) return;
          const set = new Set(m.doneTopics || []);
          if (el.checked) set.add(el.dataset.topic); else set.delete(el.dataset.topic);
          m.doneTopics = [...set];
        });
        if (el.checked) ui.toast("Studied ✓ — tap “Revise” to schedule spaced reviews", "", 2200);
      },
      reviseTopic(el) { App.store.update(() => D.addRevision(el.dataset.code, el.dataset.topic)); },
      async editTopics(el) {
        const code = el.dataset.code;
        const topics = D.courseTopics(code);
        const v = await ui.form({
          title: `Syllabus topics · ${code}`,
          intro: "One topic per line. Your edits are saved for you only (the catalog stays unchanged). Clear the box to go back to the catalog's list.",
          fields: [{ name: "topics", label: "Topics", type: "textarea", rows: 14, value: topics.join("\n"), full: true }],
        });
        if (!v) return;
        const lines = v.topics.split("\n").map((x) => x.trim()).filter(Boolean);
        App.store.update((st) => {
          let m = D.myEntry(code);
          if (!m) m = D.ensureMyCourse(code, st.profile.currentSem);
          if (lines.length) m.topicsOverride = lines; else delete m.topicsOverride;
        });
      },
      courseTask(el) { D.openTaskForm(null, { course: el.dataset.code }); },
      courseExam(el) { const code = el.dataset.code; App.go("planner", "exams"); setTimeout(() => App.openExamForm({ course: code }), 120); },
      courseNote(el) { App.newNote && App.newNote(el.dataset.code); },
      courseFocus(el) { App.timer.start({ course: el.dataset.code, label: "" }); App.go("focus"); },
    },
  };
})();
