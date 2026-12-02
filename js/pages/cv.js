/* CV builder: keep a living one-page academic CV and print it to PDF. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui;
  const esc = U.esc;
  const S = () => App.store.state;

  function defaultCV() {
    const p = S().profile;
    return {
      name: p.name || "", email: "", phone: "", links: "", headline: "BS (Research) student, Indian Institute of Science, Bengaluru",
      sections: [
        { id: U.uid("sec"), title: "Education", entries: [
          { id: U.uid("ent"), title: "Bachelor of Science (Research)", org: "Indian Institute of Science, Bengaluru", date: `${p.batch || 2026} – present`, bullets: `CGPA: — / ${App.data.maxPoints()}\nIntended major: ` + (App.data.majorName(p.intendedMajor) || "undecided") },
          { id: U.uid("ent"), title: "Class XII", org: "[School], [Board]", date: `${(p.batch || 2026)}`, bullets: "[Percentage / grade]" },
        ] },
        { id: U.uid("sec"), title: "Research experience & projects", entries: [] },
        { id: U.uid("sec"), title: "Scholarships & awards", entries: [] },
        { id: U.uid("sec"), title: "Relevant coursework", entries: [] },
        { id: U.uid("sec"), title: "Technical skills", entries: [{ id: U.uid("ent"), title: "Programming & tools", org: "", date: "", bullets: "Python (NumPy, Matplotlib), LaTeX, Git" }] },
        { id: U.uid("sec"), title: "Workshops, schools & talks", entries: [] },
        { id: U.uid("sec"), title: "Positions & activities", entries: [] },
      ],
    };
  }
  function cv() {
    if (!S().cv) { S().cv = defaultCV(); App.store.save(); }
    return S().cv;
  }

  function paper(c) {
    const links = c.links ? c.links.split(/[\n,]+/).map((x) => x.trim()).filter(Boolean) : [];
    const contact = [c.email, c.phone, ...links].filter(Boolean).map((x) => esc(x)).join(" · ");
    return `<div class="cv-paper">
      <h1>${esc(c.name || "Your Name")}</h1>
      ${c.headline ? `<div style="font-size:14px;margin-top:2px">${esc(c.headline)}</div>` : ""}
      ${contact ? `<div class="cv-contact">${contact}</div>` : ""}
      ${c.sections.filter((s) => s.entries.length).map((s) => `<h2>${esc(s.title)}</h2>${s.entries.map((e) => {
        const bullets = (e.bullets || "").split("\n").map((b) => b.trim()).filter(Boolean);
        return `<div class="cv-entry"><div class="cv-row"><span><span class="cv-title">${esc(e.title)}</span>${e.org ? `, <span class="cv-sub">${esc(e.org)}</span>` : ""}</span><span class="nowrap">${esc(e.date || "")}</span></div>
          ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}</div>`;
      }).join("")}`).join("")}
    </div>`;
  }

  async function entryForm(sec, entry) {
    const e = entry || {};
    const v = await ui.form({
      title: `${entry ? "Edit" : "Add"} · ${sec.title}`,
      wide: true,
      fields: [
        { name: "title", label: "Title", value: e.title || "", required: true, placeholder: "e.g. Summer research intern / KVPY Fellowship / Python" },
        { name: "org", label: "Where / with whom", value: e.org || "", placeholder: "e.g. Prof. X's lab, IISc" },
        { name: "date", label: "Dates", value: e.date || "", placeholder: "e.g. May–Jul 2027" },
        { name: "bullets", label: "Details (one bullet per line)", type: "textarea", rows: 5, value: e.bullets || "", full: true, placeholder: "Implemented … in Python to …\nPresented a poster at …" },
      ],
      extraActions: entry ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update(() => { sec.entries = sec.entries.filter((x) => x.id !== entry.id); }) }] : [],
    });
    if (!v) return;
    App.store.update(() => {
      const data = { title: v.title.trim(), org: v.org.trim(), date: v.date.trim(), bullets: v.bullets };
      if (entry) Object.assign(sec.entries.find((x) => x.id === entry.id), data);
      else sec.entries.push({ id: U.uid("ent"), ...data });
    });
  }

  App.pages.cv = {
    title: "CV builder",
    render() {
      const c = cv();
      return `<div class="page-head no-print"><div><h1>CV builder</h1><p>A living one-page academic CV. Add things as they happen; print to PDF when an application needs it.</p></div>
          <div class="row"><button class="btn" data-act="cvCoursework">${ui.icon("book-open", 15)} Fill coursework from my courses</button><button class="btn primary" data-act="cvPrint">${ui.icon("printer", 15)} Print / save as PDF</button></div></div>
        <div class="split">
          <div class="stack no-print">
            <form class="card" data-submit="cvHeader">
              <div class="card-title mb-2">${ui.icon("user")} Header</div>
              <div class="form-grid">
                <label class="field">Full name<input type="text" name="name" value="${esc(c.name)}"></label>
                <label class="field">Headline<input type="text" name="headline" value="${esc(c.headline)}"></label>
                <label class="field">Email<input type="email" name="email" value="${esc(c.email)}" placeholder="you@iisc.ac.in"></label>
                <label class="field">Phone (optional)<input type="text" name="phone" value="${esc(c.phone)}"></label>
                <label class="field full">Links (comma separated)<input type="text" name="links" value="${esc(c.links)}" placeholder="github.com/you, linkedin.com/in/you"></label>
              </div>
              <button class="btn mt-2" type="submit">Save header</button>
            </form>
            ${c.sections.map((s, si) => `<div class="card">
              <div class="card-head"><div class="card-title">${esc(s.title)} <span class="small muted" style="font-weight:400">· ${s.entries.length}</span></div>
                <div class="row nowrap"><button class="icon-btn sm" data-act="secMove" data-i="${si}" data-dir="-1" title="Move up" ${si === 0 ? "disabled" : ""}>${ui.icon("chevron-left", 14)}</button><button class="icon-btn sm" data-act="secMove" data-i="${si}" data-dir="1" title="Move down" ${si === c.sections.length - 1 ? "disabled" : ""}>${ui.icon("chevron-right", 14)}</button><button class="icon-btn sm" data-act="secEdit" data-id="${s.id}" title="Rename / delete section">${ui.icon("edit", 14)}</button></div></div>
              ${s.entries.length ? `<div class="list">${s.entries.map((e, ei) => `<div class="list-item"><div class="grow" style="min-width:0"><div class="li-title truncate">${esc(e.title)}</div><div class="li-meta">${esc([e.org, e.date].filter(Boolean).join(" · "))}</div></div>
                <button class="icon-btn sm" data-act="entMove" data-sec="${s.id}" data-i="${ei}" data-dir="-1" ${ei === 0 ? "disabled" : ""} title="Up">↑</button><button class="icon-btn sm" data-act="entEdit" data-sec="${s.id}" data-id="${e.id}">${ui.icon("edit", 14)}</button></div>`).join("")}</div>` : `<p class="small muted mb-1">Empty sections are hidden on the CV.</p>`}
              <button class="btn sm ghost mt-1" data-act="entAdd" data-sec="${s.id}">${ui.icon("plus", 13)} Add entry</button></div>`).join("")}
            <button class="btn" data-act="secAdd">${ui.icon("plus", 15)} Add section</button>
            <button class="btn ghost danger" data-act="cvReset">Reset CV to template</button>
          </div>
          <div class="cv-print-area" style="position:sticky;top:0">${paper(c)}</div>
        </div>`;
    },
    actions: {
      cvHeader(form, v) { App.store.update(() => Object.assign(cv(), { name: v.name.trim(), headline: v.headline.trim(), email: v.email.trim(), phone: v.phone.trim(), links: v.links.trim() })); ui.toast("Saved", "success", 1200); },
      cvPrint() {
        document.body.classList.add("print-only-cv");
        const done = () => { document.body.classList.remove("print-only-cv"); window.removeEventListener("afterprint", done); };
        window.addEventListener("afterprint", done);
        setTimeout(() => window.print(), 50);
      },
      entAdd(el) { const s = cv().sections.find((x) => x.id === el.dataset.sec); if (s) entryForm(s, null); },
      entEdit(el) { const s = cv().sections.find((x) => x.id === el.dataset.sec); const e = s && s.entries.find((x) => x.id === el.dataset.id); if (e) entryForm(s, e); },
      entMove(el) {
        App.store.update(() => {
          const s = cv().sections.find((x) => x.id === el.dataset.sec);
          const i = Number(el.dataset.i), j = i + Number(el.dataset.dir);
          if (s && j >= 0 && j < s.entries.length) [s.entries[i], s.entries[j]] = [s.entries[j], s.entries[i]];
        });
      },
      secMove(el) {
        App.store.update(() => {
          const a = cv().sections, i = Number(el.dataset.i), j = i + Number(el.dataset.dir);
          if (j >= 0 && j < a.length) [a[i], a[j]] = [a[j], a[i]];
        });
      },
      async secAdd() {
        const v = await ui.form({ title: "New section", fields: [{ name: "title", label: "Section title", required: true, full: true, placeholder: "e.g. Publications, Languages" }] });
        if (v) App.store.update(() => cv().sections.push({ id: U.uid("sec"), title: v.title.trim(), entries: [] }));
      },
      async secEdit(el) {
        const s = cv().sections.find((x) => x.id === el.dataset.id);
        if (!s) return;
        const v = await ui.form({
          title: "Edit section", fields: [{ name: "title", label: "Section title", value: s.title, required: true, full: true }],
          extraActions: [{ label: "Delete section", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update(() => { cv().sections = cv().sections.filter((x) => x.id !== s.id); }) }],
        });
        if (v) App.store.update(() => { s.title = v.title.trim(); });
      },
      cvCoursework() {
        const st = S();
        const done = st.myCourses.filter((m) => m.status === "completed" || m.status === "current");
        if (!done.length) { ui.toast("Add your courses first (Courses → My courses)", "danger"); return; }
        App.store.update(() => {
          const c = cv();
          let sec = c.sections.find((x) => /coursework/i.test(x.title));
          if (!sec) { sec = { id: U.uid("sec"), title: "Relevant coursework", entries: [] }; c.sections.splice(1, 0, sec); }
          const bySubject = U.groupBy(done, (m) => { const cc = App.data.course(m.code); return cc ? App.data.SUBJECTS[cc.subject].label : "Other"; });
          sec.entries = Object.entries(bySubject).map(([subj, list]) => ({
            id: U.uid("ent"), title: subj, org: "", date: "",
            bullets: list.map((m) => `${App.data.courseTitle(m.code) || m.code}${m.grade ? ` (${m.grade})` : m.status === "current" ? " (ongoing)" : ""}`).join("; "),
          }));
        });
        ui.toast("Coursework section updated", "success");
      },
      async cvReset() {
        if (!(await ui.confirm("Replace your CV with the starter template? Your current CV content will be lost.", { danger: true, okLabel: "Reset" }))) return;
        App.store.update((st) => { st.cv = defaultCV(); });
      },
    },
  };
})();
