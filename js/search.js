/* Global search (Ctrl+K): pages, courses, internships, coding lessons, notes, guide sections. */
(function () {
  "use strict";
  const App = window.App, U = App.util;

  function query(q) {
    const res = [];
    const qq = q.toLowerCase();
    const flat = qq.replace(/\s+/g, "");
    const has = (s) => !!s && String(s).toLowerCase().includes(qq);
    for (const n of App.nav) if (n.id && (!qq || has(n.label))) res.push({ kind: "Page", title: n.label, href: "#/" + n.id });
    if (!qq) return res;
    for (const c of App.data.courses) {
      if (has(c.code) || c.code.replace(/\s/g, "").toLowerCase().includes(flat) || has(c.title) || c.topics.some(has)) {
        res.push({ kind: "Course", title: `${c.code} — ${c.title}`, sub: App.data.SUBJECTS[c.subject].label, href: App.link("courses", c.code) });
      }
    }
    for (const m of App.store.state.myCourses) {
      if (App.data.course(m.code)) continue; // already listed from the catalog
      if (has(m.code) || m.code.replace(/\s/g, "").toLowerCase().includes(flat) || has(m.title)) {
        res.push({ kind: "Course", title: `${m.code} — ${m.title || "my course"}`, sub: `Semester ${m.sem}`, href: App.link("courses", m.code) });
      }
    }
    for (const o of App.data.opps.concat(App.store.state.opps.custom)) {
      if (has(o.name) || has(o.org) || has(o.location)) res.push({ kind: "Opportunity", title: o.name, sub: o.org || "", href: App.link("opps", "item", o.id) });
    }
    for (const l of App.data.coding.lessons) {
      if (has(l.title) || (l.concepts || []).some(has)) res.push({ kind: "Lesson", title: l.title, sub: (l.concepts || []).join(", "), href: App.link("coding", "lesson", l.id) });
    }
    for (const n of App.store.state.notes) {
      if (has(n.title) || has(n.body)) res.push({ kind: "Note", title: n.title || "Untitled note", sub: n.course || "", href: App.link("notes", n.id) });
    }
    for (const s of App.data.guides.sections || []) {
      if (has(s.title) || has(s.body)) res.push({ kind: "Guide", title: s.title, href: App.link("guide", s.id) });
    }
    return res.slice(0, 80);
  }

  App.actions.openSearch = function () {
    const m = App.ui.modal({
      title: "Search",
      wide: true,
      body: `<div class="search-box">${App.ui.icon("search", 16)}<input type="search" id="gsearch" placeholder="Courses, internships, lessons, notes, pages…  (try “UMA 102”, “DAAD”, “recursion”)" autocomplete="off"></div>
             <div id="gresults" class="list mt-2" style="max-height:56vh;overflow:auto"></div>`,
    });
    const input = m.el.querySelector("#gsearch");
    const out = m.el.querySelector("#gresults");
    let items = [], sel = 0;
    const paint = () => {
      out.innerHTML = items.length ? items.map((it, i) => `
        <a class="list-item" href="${it.href}" data-i="${i}" style="border-radius:8px;padding:8px 10px;color:inherit;text-decoration:none;${i === sel ? "background:var(--accent-soft);" : ""}">
          <span class="badge" style="min-width:86px;justify-content:center">${it.kind}</span>
          <span class="li-title grow truncate">${U.esc(it.title)}</span>
          <span class="small muted truncate" style="max-width:40%">${U.esc(it.sub || "")}</span>
        </a>`).join("") : `<div class="empty small">No matches</div>`;
      const cur = out.querySelector(`[data-i="${sel}"]`);
      if (cur) cur.scrollIntoView({ block: "nearest" });
    };
    const run = () => { items = query(input.value.trim()); sel = 0; paint(); };
    input.addEventListener("input", run);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { sel = Math.min(items.length - 1, sel + 1); paint(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); paint(); e.preventDefault(); }
      else if (e.key === "Enter" && items[sel]) { location.hash = items[sel].href; m.close(true); }
    });
    out.addEventListener("click", (e) => { if (e.target.closest("a")) m.close(true); });
    run();
  };
})();
