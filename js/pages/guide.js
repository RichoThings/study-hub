/* Study guide: how to study, routines, exams, subjects, research, wellbeing (content in data/guides.js). */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui;
  const esc = U.esc;

  function routinesView() {
    const routines = App.data.guides.routines || [];
    return `<h1>Daily routines</h1>
      <p class="muted">Templates to adapt, not rules. Build your real schedule in the Timetable and Planner; these show the shape of a good day.</p>
      <div class="grid cols-2">${routines.map((r) => `<div class="card">
        <div class="card-title mb-1">${esc(r.name)}</div>
        <p class="small muted">${esc(r.note || "")}</p>
        <div class="routine">${r.rows.map(([t, a]) => `<div class="routine-row"><span class="t">${esc(t)}</span><span class="small">${esc(a)}</span></div>`).join("")}</div>
      </div>`).join("")}</div>
      <div class="callout mt-3">${ui.icon("lightbulb")}<div>Turn a routine into reality: set your study windows in <a href="#/planner/plan">Planner → Study plan</a> to match, then press <b>Generate my plan</b>. The plan fits study blocks around your classes.</div></div>`;
  }

  function tipsView() {
    const tips = App.data.guides.tips || [];
    return `<h1>All tips</h1><p class="muted">One shows on your Today page each day.</p>
      <div class="card"><ol class="md" style="margin:0">${tips.map((t) => `<li class="mb-1">${esc(t)}</li>`).join("")}</ol></div>`;
  }

  App.pages.guide = {
    title: "Study guide",
    render(params) {
      const sections = App.data.guides.sections || [];
      const id = params[0] || (sections[0] && sections[0].id) || "routines";
      const sec = sections.find((s) => s.id === id);
      const nav = sections.map((s) => [s.id, s.title, s.icon]).concat([["routines", "Daily routines", "clock"], ["tips", "All tips", "star"]]);
      const body = id === "routines" ? routinesView() : id === "tips" ? tipsView() : sec ? `<h1>${esc(sec.title)}</h1><div class="card md mt-2" id="guide-body">${App.md(sec.body)}</div>` : `<p>Section not found.</p>`;
      const idx = nav.findIndex((n) => n[0] === id);
      const prev = nav[idx - 1], next = nav[idx + 1];
      return `<div class="guide-layout">
        <nav class="guide-nav card" style="padding:8px">${nav.map(([sid, title, icon]) => `<a href="${App.link("guide", sid)}" class="${sid === id ? "active" : ""}">${ui.icon(icon || "book-open", 15)} ${esc(title)}</a>`).join("")}</nav>
        <div style="min-width:0">${body}
          <div class="row between mt-3">${prev ? `<a class="btn" href="${App.link("guide", prev[0])}">${ui.icon("chevron-left", 15)} ${esc(prev[1])}</a>` : "<span></span>"}${next ? `<a class="btn" href="${App.link("guide", next[0])}">${esc(next[1])} ${ui.icon("chevron-right", 15)}</a>` : ""}</div>
        </div></div>`;
    },
  };
})();
