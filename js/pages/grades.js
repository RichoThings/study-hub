/* Grades & CGPA: per-semester SGPA, overall CGPA (credit-weighted; scale from the curriculum data, 10-point), target calculator. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  function calc(courses) {
    let cr = 0, pts = 0, earned = 0;
    for (const m of courses) {
      if (m.status === "dropped" || !m.grade) continue;
      const p = App.data.gradePoints(m.grade);
      if (p === null) continue;
      const c = Number(m.credits) || 0;
      cr += c;
      pts += c * p;
      if (p > 0) earned += c;
    }
    return { credits: cr, points: pts, earned, gpa: cr ? pts / cr : null };
  }
  const fmt = (x) => (x === null || x === undefined || isNaN(x) ? "—" : x.toFixed(2));

  App.pages.grades = {
    title: "Grades & CGPA",
    render() {
      const st = S();
      const max = App.data.maxPoints();
      const grading = App.data.grading();
      const bySem = U.groupBy(st.myCourses, (m) => m.sem);
      const sems = Object.keys(bySem).map(Number).sort((a, b) => a - b);
      const all = calc(st.myCourses);
      const ui_ = st.ui.grades || {};
      const target = ui_.target !== undefined ? Number(ui_.target) : 7;
      const nextCr = ui_.nextCredits !== undefined ? Number(ui_.nextCredits) : 20;
      const need = nextCr > 0 ? (target * (all.credits + nextCr) - all.points) / nextCr : null;
      const gradeOpts = (cur) => `<option value="">—</option>` + grading.map((g) => `<option value="${esc(g.grade)}" ${g.grade === cur ? "selected" : ""}>${esc(g.grade)} · ${g.points}</option>`).join("");
      return `
        <div class="page-head"><div><h1>Grades & CGPA</h1><p>IISc grades on a ${max}-point scale. Enter grades as results come in, or try expected grades to see where you'll land.</p></div>
          <button class="btn primary" data-act="addGradeCourse">${ui.icon("plus", 16)} Add course</button></div>
        <div class="grid cols-4 mb-3">
          <div class="card"><div class="stat"><span class="stat-label">${ui.icon("award", 14)} CGPA</span><span class="stat-value">${fmt(all.gpa)}</span><span class="stat-sub">out of ${max}</span></div></div>
          <div class="card"><div class="stat"><span class="stat-label">Graded credits</span><span class="stat-value">${all.credits}</span><span class="stat-sub">${all.earned} earned (passed)</span></div></div>
          <div class="card"><div class="stat"><span class="stat-label">Semesters graded</span><span class="stat-value">${sems.filter((s) => calc(bySem[s]).gpa !== null).length}</span><span class="stat-sub">of ${sems.length} with courses</span></div></div>
          <div class="card"><div class="stat"><span class="stat-label">Approx. percentage</span><span class="stat-value">${all.gpa !== null ? Math.round((all.gpa / max) * 100) + "%" : "—"}</span><span class="stat-sub">simple ratio, not an official conversion</span></div></div>
        </div>
        <div class="split">
          <div class="stack">
            ${sems.length ? sems.map((sem) => {
              const list = U.sortBy(bySem[sem], (m) => m.code);
              const r = calc(list);
              return `<div class="card">
                <div class="card-head"><div class="card-title">Semester ${sem}</div><div class="row"><span class="small muted">SGPA</span><span class="strong" style="font-size:1.15rem">${fmt(r.gpa)}</span></div></div>
                <div class="table-wrap"><table class="table"><thead><tr><th>Course</th><th>Title</th><th class="num">Credits</th><th>Grade</th><th></th></tr></thead><tbody>
                ${list.map((m) => `<tr style="${m.status === "dropped" ? "opacity:.5" : ""}"><td>${ui.courseChip(m.code)}</td><td class="small">${esc(App.data.courseTitle(m.code) || m.title || "")}${m.status === "dropped" ? " (dropped)" : m.status === "current" ? ` <span class="badge accent">now</span>` : ""}</td>
                  <td class="num"><input type="number" min="0" max="30" step="0.5" value="${esc(m.credits)}" data-change="setCredits" data-code="${esc(m.code)}" data-sem="${m.sem}" style="width:70px;height:30px;text-align:right"></td>
                  <td><select data-change="setGrade" data-code="${esc(m.code)}" data-sem="${m.sem}" style="width:100px;height:30px">${gradeOpts(m.grade)}</select></td>
                  <td><button class="icon-btn sm danger" data-act="removeGradeCourse" data-code="${esc(m.code)}" data-sem="${m.sem}" title="Remove from my courses">${ui.icon("trash", 14)}</button></td></tr>`).join("")}
                </tbody></table></div>
                <div class="row between mt-1"><button class="btn sm ghost" data-act="addGradeCourse" data-sem="${sem}">${ui.icon("plus", 14)} Add course to Sem ${sem}</button><span class="small muted">${r.credits} graded credits</span></div>
              </div>`;
            }).join("") : `<div class="card">${ui.empty("award", "No courses yet", "Add your Semester 1 courses with their grades to compute your CGPA.", `<button class="btn primary" data-act="addGradeCourse">${ui.icon("plus", 16)} Add course</button>`)}</div>`}
          </div>
          <div class="stack">
            <div class="card">
              <div class="card-title mb-2">${ui.icon("target")} What do I need?</div>
              <div class="form-grid">
                <label class="field">Target CGPA<input type="number" min="0" max="${max}" step="0.1" value="${target}" data-change="setTarget"></label>
                <label class="field">Credits next semester<input type="number" min="1" max="40" step="1" value="${nextCr}" data-change="setNextCredits"></label>
              </div>
              <div class="mt-2">${all.credits === 0 ? `<p class="small muted mb-0">Enter some grades first.</p>` :
                need === null ? "" : need > max ? `<div class="callout warn">${ui.icon("alert")}<div>You'd need an SGPA of <b>${fmt(need)}</b>, above the maximum ${max}. Aim for it over two semesters instead.</div></div>` :
                need <= 0 ? `<div class="callout success">${ui.icon("check-circle")}<div>You're already above ${fmt(target)}. Any passing grades keep you there.</div></div>` :
                `<div class="callout">${ui.icon("info")}<div>You need an SGPA of <b>${fmt(need)}</b> next semester to reach a CGPA of <b>${fmt(target)}</b>.</div></div>`}</div>
            </div>
            <div class="card">
              <div class="card-title mb-2">${ui.icon("info")} Grade scale</div>
              <div class="chips">${grading.map((g) => `<span class="badge outline" title="${esc(g.meaning || "")}">${esc(g.grade)} = ${g.points}</span>`).join("")}</div>
              <p class="small muted mt-2 mb-0">CGPA = Σ(credits × grade points) ÷ Σ(credits) over graded courses. This is an estimate: check the UG rules for how repeated, audit or failed courses are counted.</p>
            </div>
          </div>
        </div>`;
    },
    actions: {
      setGrade(el) {
        App.store.update((st) => {
          const m = st.myCourses.find((x) => x.code === el.dataset.code && String(x.sem) === el.dataset.sem);
          if (m) { m.grade = el.value; if (el.value && m.status === "planned") m.status = "completed"; }
        });
      },
      setCredits(el) {
        App.store.update((st) => {
          const m = st.myCourses.find((x) => x.code === el.dataset.code && String(x.sem) === el.dataset.sem);
          if (m) m.credits = Number(el.value) || 0;
        });
      },
      async removeGradeCourse(el) {
        if (!(await ui.confirm(`Remove ${esc(el.dataset.code)} (Semester ${esc(el.dataset.sem)}) from your courses?`, { danger: true, okLabel: "Remove" }))) return;
        App.store.update((st) => { st.myCourses = st.myCourses.filter((x) => !(x.code === el.dataset.code && String(x.sem) === el.dataset.sem)); });
      },
      async addGradeCourse(el) {
        const r = await D.pickCourse({ title: "Add a course", sem: el && el.dataset && el.dataset.sem ? Number(el.dataset.sem) : undefined });
        if (r) { App.store.update(() => D.ensureMyCourse(r.code, r.sem)); App.data.refreshDatalist(); }
      },
      setTarget(el) { App.store.update((st) => { st.ui.grades = { ...(st.ui.grades || {}), target: Number(el.value) }; }); },
      setNextCredits(el) { App.store.update((st) => { st.ui.grades = { ...(st.ui.grades || {}), nextCredits: Number(el.value) }; }); },
    },
  };
})();
