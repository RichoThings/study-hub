/* Internships & opportunities: explore (with deadline countdowns), application tracker, professor outreach,
   email templates & guides, and a year-by-year roadmap. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  const STAGES = [
    { id: "interested", label: "Interested" },
    { id: "preparing", label: "Preparing" },
    { id: "applied", label: "Applied" },
    { id: "interview", label: "Shortlisted / interview" },
    { id: "accepted", label: "Offer 🎉" },
    { id: "rejected", label: "Not this time" },
  ];
  const CHECKLIST = ["Read eligibility & rules", "Shortlist labs / professors", "Update CV", "Statement of purpose", "Recommendation letter 1", "Recommendation letter 2", "Transcript / grade card", "Fill the application form", "Submit & save confirmation"];
  const TYPES = { internship: "Internship", scholarship: "Scholarship", fellowship: "Fellowship", competition: "Competition", program: "Programme / school", exam: "Exam", "grad-school": "Grad school" };
  const REGIONS = { india: "India", abroad: "Abroad", online: "Online", iisc: "At IISc" };
  const FIELDS = { physics: "Physics", chemistry: "Chemistry", biology: "Biology", math: "Maths", earth: "Earth & env.", materials: "Materials", cs: "Computing", engineering: "Engineering", all: "All fields" };
  const OUT_STATUS = [["draft", "To write"], ["sent", "Sent"], ["followed", "Followed up"], ["replied", "Replied"], ["positive", "Positive 🎉"], ["declined", "Declined / no"]];

  const allOpps = () => App.data.opps.concat(S().opps.custom || []);
  const findOpp = (id) => App.data.oppMap.get(id) || (S().opps.custom || []).find((o) => o.id === id) || null;

  function deadlineHTML(o) {
    const dl = App.data.oppDeadline(o);
    const today = U.today();
    if (!dl.date) return `<span class="deadline later">${ui.icon("clock", 13)} Dates vary — check the site</span>`;
    const n = U.daysBetween(today, dl.date);
    const st = dl.status || "";
    let pre = "";
    if (st.startsWith("upcoming:")) pre = `Opens ~${U.fmtShort(st.split(":")[1])} · `;
    const cls = n <= 14 ? "soon" : st === "open" ? "open" : "later";
    return `<span class="deadline ${cls}" title="${dl.exact ? "Published deadline" : "Estimated from last year's cycle — confirm on the official site"}">${ui.icon("clock", 13)} ${pre}${dl.exact ? "Closes" : "Usually closes ~"} ${U.fmtShort(dl.date, true)} · ${n === 0 ? "today" : `${n} day${n === 1 ? "" : "s"}`}</span>`;
  }
  function yearsText(o) {
    const a = Number(o.minYear) || 1, b = Number(o.maxYear) || 5;
    return a === b ? `Year ${a}` : `Years ${a}–${b}`;
  }
  function eligBadge(o) {
    const y = App.yearOfStudy();
    if (App.data.oppEligible(o, y)) return `<span class="badge success">${ui.icon("check", 11)} You can apply now</span>`;
    if ((Number(o.minYear) || 1) > y) return `<span class="badge outline">From year ${Number(o.minYear)}</span>`;
    return `<span class="badge">${yearsText(o)}</span>`;
  }

  /* ---------- explore ---------- */
  function filters() { return Object.assign({ q: "", type: "", region: "", field: "", eligible: false, hideClosed: true }, S().ui.opps || {}); }
  function filteredOpps() {
    const f = filters();
    const q = f.q.toLowerCase();
    const y = App.yearOfStudy();
    const rows = allOpps().filter((o) =>
      (!f.type || o.type === f.type) && (!f.region || o.region === f.region) &&
      (!f.field || (o.fields || []).includes(f.field) || (o.fields || []).includes("all")) &&
      (!f.eligible || App.data.oppEligible(o, y)) &&
      (!q || [o.name, o.org, o.location, o.description, o.eligibility].some((s) => s && String(s).toLowerCase().includes(q))));
    return U.sortBy(rows.map((o) => ({ o, dl: App.data.oppDeadline(o) })), (r) => r.dl.date || "9999");
  }
  function oppCard({ o }) {
    const tr = S().opps.tracked[o.id];
    return `<div class="card opp-card">
      <div class="opp-top"><a href="${App.link("opps", "item", o.id)}" style="color:inherit;min-width:0"><div class="opp-name">${esc(o.name)}</div><div class="opp-org">${esc(o.org || "")}${o.location ? " · " + esc(o.location) : ""}</div></a>
        ${tr ? `<span class="badge accent nowrap">${esc(STAGES.find((s) => s.id === tr.stage).label)}</span>` : ""}</div>
      <div class="chips"><span class="badge info">${esc(TYPES[o.type] || o.type || "")}</span><span class="badge outline">${esc(REGIONS[o.region] || o.region || "")}</span>${eligBadge(o)}${o.verified === false ? `<span class="badge warn" title="Couldn't be fully confirmed on the official site">unverified</span>` : ""}${o.custom ? `<span class="badge">mine</span>` : ""}</div>
      ${deadlineHTML(o)}
      ${o.funding ? `<div class="small muted truncate" title="${esc(o.funding)}">${ui.icon("award", 13)} ${esc(o.funding)}</div>` : ""}
      <div class="row mt-1">
        <a class="btn sm" href="${App.link("opps", "item", o.id)}">Details</a>
        ${tr ? "" : `<button class="btn sm primary" data-act="track" data-id="${esc(o.id)}">${ui.icon("plus", 13)} Track</button>`}
        ${o.link ? `<a class="btn sm ghost" href="${esc(o.link)}" target="_blank" rel="noopener noreferrer">Official site ${ui.icon("external", 12)}</a>` : ""}
      </div></div>`;
  }
  function exploreResults() {
    const f = filters();
    let rows = filteredOpps();
    const today = U.today();
    if (f.hideClosed) rows = rows.filter((r) => !(r.o.deadline2027 && r.o.deadline2027 < today && !r.o.closes));
    if (!App.data.loaded.opps && !(S().opps.custom || []).length) return `<div class="card">${ui.empty("briefcase", "Opportunity data not loaded", "Run <code>python tools/build_data.py</code> in the app folder and reload.")}</div>`;
    if (!rows.length) return `<div class="card">${ui.empty("search", "Nothing matches", "Clear a filter or search term.")}</div>`;
    return `<p class="small muted">${rows.length} opportunit${rows.length === 1 ? "y" : "ies"} · sorted by next deadline · you're in <b>year ${App.yearOfStudy()}</b></p><div class="grid auto">${rows.map(oppCard).join("")}</div>`;
  }
  function exploreTab() {
    const f = filters();
    const sel = (key, map, label) => `<select data-change="oppFilter" data-key="${key}" style="width:auto" aria-label="${label}"><option value="">${label}</option>${Object.entries(map).map(([v, l]) => `<option value="${v}" ${f[key] === v ? "selected" : ""}>${l}</option>`).join("")}</select>`;
    const meta = App.data.meta.opps;
    return `
      <div class="row mb-2">
        <div class="search-box grow" style="min-width:220px">${ui.icon("search", 16)}<input type="search" value="${esc(f.q)}" data-input="oppSearch" placeholder="Search programmes, institutes, countries…"></div>
        ${sel("type", TYPES, "All types")}${sel("region", REGIONS, "Anywhere")}${sel("field", FIELDS, "All fields")}
        <label class="check small"><input type="checkbox" data-change="oppToggle" data-key="eligible" ${f.eligible ? "checked" : ""}> Eligible for me now</label>
        <button class="btn" data-act="addCustomOpp">${ui.icon("plus", 15)} Add my own</button>
      </div>
      <div id="opp-results">${exploreResults()}</div>
      <p class="tiny muted mt-3">${meta ? `Compiled ${esc(meta.lastUpdated || "")}. ${esc(meta.notes || "")} ` : ""}Deadlines marked “~” are estimates from the previous cycle. Programmes change every year — always confirm dates and eligibility on the official page before applying.</p>`;
  }

  /* ---------- detail ---------- */
  function detail(id) {
    const o = findOpp(id);
    if (!o) return `<a href="#/opps" class="small">← All opportunities</a><div class="card mt-2">${ui.empty("briefcase", "Not found", "This opportunity may have been removed.")}</div>`;
    const tr = S().opps.tracked[o.id];
    const check = (tr && tr.checklist) || {};
    const isSch = o.type === "scholarship" || o.type === "fellowship" || !!o.stage;
    const back = isSch ? `<a href="#/scholarships" class="small">← Scholarships</a>` : `<a href="#/opps" class="small">← All opportunities</a>`;
    const schFacts = [
      o.incomeMaxLakh != null && o.incomeMaxLakh !== "" ? ["Family income limit", `₹${o.incomeMaxLakh} lakh a year`] : null,
      o.gender === "female" ? ["Who", "Women students only"] : null,
      o.categories && o.categories.length ? ["Categories", o.categories.join(", ")] : null,
      o.states && o.states.length ? ["Home state", o.states.join(", ")] : null,
      o.renewal ? ["Renewal", o.renewal] : null,
    ].filter(Boolean);
    return `${back}
      <div class="page-head mt-1"><div style="min-width:0"><h1>${esc(o.name)}</h1><p>${esc(o.org || "")}${o.location ? " · " + esc(o.location) : ""}</p>
        <div class="chips mt-1"><span class="badge info">${esc(TYPES[o.type] || o.type || "")}</span><span class="badge outline">${esc(REGIONS[o.region] || "")}</span>${eligBadge(o)}${(o.fields || []).map((f) => `<span class="badge">${esc(FIELDS[f] || f)}</span>`).join("")}</div></div>
        <div class="row">${o.link ? `<a class="btn primary" href="${esc(o.link)}" target="_blank" rel="noopener noreferrer">Official page ${ui.icon("external", 14)}</a>` : ""}${tr ? "" : `<button class="btn" data-act="track" data-id="${esc(o.id)}">${ui.icon("plus", 15)} Track</button>`}${o.custom ? `<button class="btn danger" data-act="delCustomOpp" data-id="${esc(o.id)}">${ui.icon("trash", 14)}</button>` : ""}</div></div>
      <div class="split">
        <div class="stack">
          <div class="card">
            <div class="mb-2">${deadlineHTML(o)}</div>
            ${o.cycleNote ? `<p class="small">${esc(o.cycleNote)}</p>` : ""}
            ${o.description ? `<p>${esc(o.description)}</p>` : ""}
            <div class="grid cols-2 mt-2 small">
              <div><div class="strong">Who can apply</div><div class="muted">${esc(o.eligibility || yearsText(o))}</div></div>
              <div><div class="strong">Duration</div><div class="muted">${esc(o.duration || "—")}</div></div>
              <div><div class="strong">Funding</div><div class="muted">${esc(o.funding || "—")}</div></div>
              <div><div class="strong">Typical window</div><div class="muted">${o.opens ? "opens ~" + esc(o.opens) : "—"}${o.closes ? " · closes ~" + esc(o.closes) : ""} <span class="tiny">(MM-DD)</span></div></div>
            </div>
          </div>
          ${(o.howToApply || []).length ? `<div class="card"><div class="card-title mb-1">${ui.icon("check-square")} How to apply</div><ol class="small" style="margin:0;padding-left:20px">${o.howToApply.map((s) => `<li class="mb-1">${esc(s)}</li>`).join("")}</ol></div>` : ""}
          ${schFacts.length ? `<div class="card"><div class="card-title mb-1">${ui.icon("star")} Scholarship rules</div><div class="grid cols-2 small">${schFacts.map(([k, v]) => `<div><div class="strong">${esc(k)}</div><div class="muted">${esc(v)}</div></div>`).join("")}</div></div>` : ""}
          ${(o.documents || []).length ? `<div class="card"><div class="card-title mb-1">${ui.icon("file-text")} Documents usually needed</div><ul class="small" style="margin:0;padding-left:20px">${o.documents.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>` : ""}
          ${o.tips ? `<div class="card tinted"><div class="card-title mb-1">${ui.icon("lightbulb")} Tips</div><p class="small mb-0">${esc(o.tips)}</p></div>` : ""}
          ${o.source ? `<p class="tiny muted">Source: ${ui.extLink(o.source, o.source.replace(/^https?:\/\//, "").slice(0, 70))} ${o.verified ? "· verified" : "· not fully verified — double-check"}</p>` : ""}
        </div>
        <div class="stack">
          ${tr ? `<div class="card">
            <div class="card-title mb-2">${ui.icon("flag")} My application</div>
            <label class="field">Stage<select data-change="setStage" data-id="${esc(o.id)}">${STAGES.map((s) => `<option value="${s.id}" ${s.id === tr.stage ? "selected" : ""}>${s.label}</option>`).join("")}</select></label>
            <label class="field mt-2">My deadline (overrides the estimate)<input type="date" value="${esc(tr.deadline || "")}" data-change="setOppDeadline" data-id="${esc(o.id)}"></label>
            <div class="small strong mt-2 mb-1">Checklist</div>
            <div class="stack tight">${CHECKLIST.map((c) => `<label class="check small"><input type="checkbox" data-act="oppCheck" data-id="${esc(o.id)}" data-item="${esc(c)}" ${check[c] ? "checked" : ""}> ${esc(c)}</label>`).join("")}</div>
            <label class="field mt-2">Notes<textarea rows="4" data-change="setOppNotes" data-id="${esc(o.id)}" placeholder="Professors contacted, documents, login details location (not passwords!)…">${esc(tr.notes || "")}</textarea></label>
            <div class="row mt-2"><button class="btn sm" data-act="oppToPlanner" data-id="${esc(o.id)}">${ui.icon("calendar", 14)} Add deadline to planner</button><button class="btn sm ghost danger" data-act="untrack" data-id="${esc(o.id)}">Stop tracking</button></div>
          </div>` : `<div class="card">${ui.empty("flag", "Not tracking yet", "Track it to get a checklist, notes and a deadline reminder on your Today page.", `<button class="btn primary" data-act="track" data-id="${esc(o.id)}">${ui.icon("plus", 15)} Track this</button>`)}</div>`}
        </div>
      </div>`;
  }

  /* ---------- tracker ---------- */
  function trackerTab() {
    const st = S();
    const ids = Object.keys(st.opps.tracked).filter((id) => findOpp(id));
    if (!ids.length) return `<div class="card">${ui.empty("flag", "Nothing tracked yet", "Open Explore and press “Track” on programmes you're interested in. Each gets a checklist and shows up on your Today page as its deadline nears.", `<a class="btn primary" href="#/opps">Explore opportunities</a>`)}</div>`;
    const today = U.today();
    return `<div class="kanban">${STAGES.map((s, si) => {
      const list = U.sortBy(ids.filter((id) => st.opps.tracked[id].stage === s.id).map((id) => ({ o: findOpp(id), tr: st.opps.tracked[id], dl: App.data.oppDeadline(findOpp(id)) })), (r) => r.dl.date || "9999");
      return `<div class="kan-col"><h4>${s.label}<span class="badge">${list.length}</span></h4>
        ${list.map(({ o, tr, dl }) => {
          const done = CHECKLIST.filter((c) => tr.checklist && tr.checklist[c]).length;
          const n = dl.date ? U.daysBetween(today, dl.date) : null;
          return `<div class="kan-card"><a class="title" href="${App.link("opps", "item", o.id)}" style="color:inherit">${esc(o.name)}</a>
            <div class="tiny muted">${esc(o.org || "")}</div>
            ${dl.date ? `<div class="tiny mt-1" style="${n !== null && n <= 14 && !["applied", "interview", "accepted", "rejected"].includes(s.id) ? "color:var(--danger);font-weight:650" : "color:var(--muted)"}">${dl.exact ? "Due" : "~Due"} ${U.fmtShort(dl.date)} (${n} d)</div>` : ""}
            <div class="mt-1">${ui.progress(done / CHECKLIST.length, done === CHECKLIST.length ? "success sm" : "sm")}</div>
            <div class="row between mt-1"><button class="icon-btn sm" data-act="moveStage" data-id="${esc(o.id)}" data-dir="-1" ${si === 0 ? "disabled" : ""} title="Move left">${ui.icon("chevron-left", 15)}</button><span class="tiny muted">${done}/${CHECKLIST.length}</span><button class="icon-btn sm" data-act="moveStage" data-id="${esc(o.id)}" data-dir="1" ${si === STAGES.length - 1 ? "disabled" : ""} title="Move right">${ui.icon("chevron-right", 15)}</button></div>
          </div>`;
        }).join("") || `<div class="tiny muted" style="padding:4px">—</div>`}</div>`;
    }).join("")}</div>`;
  }

  /* ---------- professor outreach ---------- */
  function profsTab() {
    const list = U.sortBy(S().outreach, (r) => (r.status === "draft" ? "0" : "1") + (r.followUp || "9999"));
    const today = U.today();
    return `
      <div class="row between mb-2"><p class="muted mb-0">Keep track of professors you email for projects. The app suggests a polite follow-up 10 days after sending.</p>
        <div class="row"><button class="btn" data-act="emailWriter">${ui.icon("mail", 15)} Write an email</button><button class="btn primary" data-act="addProf">${ui.icon("plus", 15)} Add professor</button></div></div>
      ${list.length ? `<div class="card pad-0"><div class="table-wrap"><table class="table"><thead><tr><th>Professor</th><th>Institute</th><th>Area</th><th>Status</th><th>Sent</th><th>Follow up</th><th></th></tr></thead><tbody>
        ${list.map((r) => {
          const due = r.followUp && r.followUp <= today && ["sent"].includes(r.status);
          return `<tr><td class="strong">${esc(r.name)}${r.email ? `<div class="tiny"><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></div>` : ""}</td><td class="small">${esc(r.institute || "")}</td><td class="small">${esc(r.area || "")}</td>
            <td><select data-change="profStatus" data-id="${r.id}" style="height:30px;width:auto">${OUT_STATUS.map(([v, l]) => `<option value="${v}" ${v === r.status ? "selected" : ""}>${l}</option>`).join("")}</select></td>
            <td class="small nowrap">${r.sentOn ? U.fmtShort(r.sentOn) : "—"}</td>
            <td class="small nowrap" style="${due ? "color:var(--danger);font-weight:650" : ""}">${r.followUp && ["sent"].includes(r.status) ? (due ? "Due " : "") + U.fmtShort(r.followUp) : "—"}</td>
            <td class="nowrap"><button class="icon-btn sm" data-act="draftFor" data-id="${r.id}" title="Draft email">${ui.icon("mail", 15)}</button><button class="icon-btn sm" data-act="editProf" data-id="${r.id}" title="Edit">${ui.icon("edit", 15)}</button></td></tr>`;
        }).join("")}</tbody></table></div></div>` :
        `<div class="card">${ui.empty("mail", "No professors yet", "Research a few labs whose work excites you (faculty pages, Google Scholar), then add them here and draft a short, specific email.", `<button class="btn primary" data-act="addProf">${ui.icon("plus", 15)} Add professor</button>`)}</div>`}`;
  }
  async function profForm(r) {
    const x = r || {};
    const v = await ui.form({
      title: r ? "Edit professor" : "Add a professor",
      fields: [
        { name: "name", label: "Name", value: x.name || "", required: true, placeholder: "Prof. A. B. Sharma" },
        { name: "institute", label: "Institute / department", value: x.institute || "" },
        { name: "email", label: "Email", type: "email", value: x.email || "" },
        { name: "area", label: "Research area", value: x.area || "" },
        { name: "paper", label: "A paper/project of theirs you read", value: x.paper || "", full: true },
        { name: "status", label: "Status", type: "select", value: x.status || "draft", options: OUT_STATUS.map(([value, label]) => ({ value, label })) },
        { name: "sentOn", label: "Date sent", type: "date", value: x.sentOn || "" },
        { name: "notes", label: "Notes", type: "textarea", rows: 3, value: x.notes || "", full: true },
      ],
      extraActions: r ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update((st) => { st.outreach = st.outreach.filter((y) => y.id !== r.id); }) }] : [],
    });
    if (!v) return;
    App.store.update((st) => {
      const data = { name: v.name.trim(), institute: v.institute.trim(), email: v.email.trim(), area: v.area.trim(), paper: v.paper.trim(), status: v.status, sentOn: v.sentOn, notes: v.notes, followUp: v.sentOn ? U.addDays(v.sentOn, 10) : "" };
      if (r) Object.assign(st.outreach.find((y) => y.id === r.id), data);
      else st.outreach.push({ id: U.uid("prof"), ...data });
    });
  }

  /* ---------- email writer ---------- */
  function emailText(v) {
    const p = S().profile;
    const name = v.myName || p.name || "[Your name]";
    const yr = ["first", "second", "third", "fourth", "fifth"][App.yearOfStudy() - 1] || "";
    const subject = `Summer research internship${v.dates ? ` (${v.dates})` : ""}: ${yr}-year BS (Research) student, IISc`;
    const body = `Dear ${v.prof || "Prof. [Name]"},

I am ${name}, a ${yr}-year BS (Research) student at the Indian Institute of Science, Bengaluru${p.intendedMajor ? `, planning to major in ${App.data.majorName(p.intendedMajor)}` : ""}. I recently read your work on ${v.paper || "[paper / project title]"}${v.interest ? `, and I was especially interested in ${v.interest}` : " [one sentence, in your own words, on what interested you and why]"}.

I would be grateful for the opportunity to work in your group as a summer research intern${v.dates ? ` during ${v.dates}` : ""}. ${v.background || "[Your relevant background: courses such as …; skills such as Python/NumPy, lab techniques; any project.]"} I am keen to learn${v.learn ? ` ${v.learn}` : " [what you hope to learn]"} and would be happy to start with any background reading you suggest.

I have attached my CV${v.transcript ? " and transcript" : ""}. Thank you very much for your time and consideration.

Best regards,
${name}
BS (Research), Indian Institute of Science, Bengaluru${v.myEmail ? `\n${v.myEmail}` : ""}`;
    return { subject, body };
  }
  function openEmailWriter(prof) {
    const pr = prof || {};
    const p = S().profile;
    const m = ui.modal({
      title: "Write an email to a professor",
      wide: true,
      body: `<div class="grid cols-2">
        <form id="ew-form" class="stack tight" autocomplete="off">
          <label class="field">Professor's name<input type="text" name="prof" value="${esc(pr.name || "")}" placeholder="Prof. A. B. Sharma"></label>
          <label class="field">Their paper / project you read<input type="text" name="paper" value="${esc(pr.paper || "")}" placeholder="title or topic"></label>
          <label class="field">What interested you (your words)<input type="text" name="interest" placeholder="how they used … to show …"></label>
          <label class="field">Your background (1–2 sentences)<textarea name="background" rows="3" placeholder="I have completed courses in … and I program in Python (NumPy, Matplotlib)."></textarea></label>
          <label class="field">What you hope to learn<input type="text" name="learn" placeholder="experimental techniques in …"></label>
          <label class="field">Dates<input type="text" name="dates" value="May–July ${new Date().getFullYear() + (new Date().getMonth() >= 6 ? 1 : 0)}"></label>
          <div class="form-grid"><label class="field">Your name<input type="text" name="myName" value="${esc(p.name)}"></label><label class="field">Your email<input type="text" name="myEmail" placeholder="you@iisc.ac.in"></label></div>
          <label class="check small"><input type="checkbox" name="transcript" checked> Mention attached transcript</label>
        </form>
        <div class="stack tight"><label class="field">Subject<input id="ew-subject" readonly></label><label class="field">Email<textarea id="ew-body" rows="17" style="font-size:13px"></textarea></label>
          <p class="tiny muted mb-0">Keep it under ~150 words, specific, and personal. Replace every [bracket]. Send from your IISc email with your CV attached.</p></div>
      </div>`,
      actions: [
        { label: "Copy subject", kind: "ghost", onClick: () => { U.copy(m.el.querySelector("#ew-subject").value).then(() => ui.toast("Subject copied", "success")); return false; } },
        { label: "Copy email", icon: "copy", onClick: () => { U.copy(m.el.querySelector("#ew-body").value).then(() => ui.toast("Email copied", "success")); return false; } },
        { label: "Open in mail app", icon: "send", kind: "primary", onClick: () => {
          const s = m.el.querySelector("#ew-subject").value, b = m.el.querySelector("#ew-body").value;
          window.location.href = `mailto:${encodeURIComponent(pr.email || "")}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
          if (prof) App.store.update((st) => { const r = st.outreach.find((x) => x.id === prof.id); if (r && r.status === "draft") { r.status = "sent"; r.sentOn = U.today(); r.followUp = U.addDays(U.today(), 10); } });
          return false;
        } },
      ],
    });
    const form = m.el.querySelector("#ew-form");
    const update = () => { const t = emailText(App.readForm(form)); m.el.querySelector("#ew-subject").value = t.subject; m.el.querySelector("#ew-body").value = t.body; };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    update();
  }

  /* ---------- toolkit ---------- */
  const TEMPLATES = [
    { id: "followup", title: "Polite follow-up (after 7–10 days)", text: `Subject: Re: Summer research internship — [Your name]

Dear Prof. [Name],

I hope you are well. I am writing to follow up on my email of [date] about a possible summer internship in your group. I understand you are very busy. I remain very interested in [topic] and would be happy to share anything else that would help.

Thank you again for your time.

Best regards,
[Your name]
BS (Research), Indian Institute of Science` },
    { id: "lor", title: "Asking for a recommendation letter", text: `Subject: Request for a letter of recommendation — [Programme name]

Dear Prof. [Name],

I hope you are doing well. I am applying to [programme] (deadline: [date]) and would be honoured if you could write a letter of recommendation for me. I took your course [code and name] in [semester] [and/or worked with you on …], and I believe you know my work well.

To make this easier, I have attached my CV, a draft of my statement of purpose, and a short note on what I did in your course/project. The letter is submitted through [portal]; you should receive a link from them directly.

Please let me know if you need anything else. Thank you very much for considering this.

Best regards,
[Your name]` },
    { id: "thanks", title: "Thank-you at the end of an internship", text: `Subject: Thank you

Dear Prof. [Name],

As my internship comes to an end, I want to thank you for the opportunity to work in your group this summer. I learned a great deal about [skills/topics], and working with [mentor's name] on [project] was a highlight.

I would be glad to stay in touch, and I would welcome any chance to continue contributing to the project.

With thanks and best regards,
[Your name]` },
  ];
  const GUIDES = [
    { title: "Finding the right lab", icon: "search", md: `- Start from what you **enjoyed** in courses, then browse faculty pages of IISc departments and other institutes.
- For each professor: read the lab website (current projects, people), skim 1–2 recent papers (abstract, figures, conclusion) and check Google Scholar.
- Ask seniors where they interned and how it went.
- Shortlist 8–15 professors. Write individually; never mass-mail the same text.
- Apply early: **4–6 months** before summer for direct emails; programme deadlines are often Nov–Feb.` },
    { title: "Statement of purpose (SOP) outline", icon: "file-text", md: `1. **Opening (2–3 lines)**: what draws you to this area. Concrete, no clichés like "since childhood…".
2. **Academic preparation**: relevant courses and specific things you learned or enjoyed.
3. **Experience**: projects, coding, lab work, reading. What you did and what came of it.
4. **Why this programme / lab**: specific professors, projects, facilities, and how they fit you.
5. **Goals**: what you want to learn this summer and how it connects to your longer plans.
6. **Close**: one or two lines on what you'll bring.

Aim for one page (≈ 500–800 words) unless the programme says otherwise, and tailor it for each application.` },
    { title: "CV for first- and second-years", icon: "user", md: `- **One page**, clean, PDF. No photo, no "objective" paragraph.
- Sections: Education (IISc BS (Research), CGPA once you have it, school & board), Scholarships & awards, Research / projects (course projects count!), Relevant coursework, Skills (Python, LaTeX, lab techniques), Workshops & schools, Positions & activities.
- Start bullets with verbs ("Implemented…", "Analysed…"), and quantify where you can.
- Keep it updated in the **CV builder** page as things happen.` },
    { title: "Interviews & calls", icon: "user", md: `- Know every line of your CV; explain each project in 2 minutes.
- Revise the fundamentals behind the lab's work and read one or two of its recent papers.
- It's fine to say "I don't know yet, but here's how I'd think about it".
- Prepare 2–3 questions (what would a summer student work on? who would mentor you?).` },
    { title: "Going abroad: checklist", icon: "globe", md: `- Passport valid at least 6 months beyond your return date.
- Visa: book appointments early, since waiting times can be long. Get the host's invitation letter.
- Funding, travel and health insurance; accommodation; a forex card.
- Any approvals or leave your department/the UG office requires for the internship period.
- Agree the project plan and start date with your host in writing.` },
  ];
  function toolkitTab() {
    return `<div class="grid cols-2">
      <div class="stack">
        <div class="card"><div class="card-title mb-1">${ui.icon("mail")} Cold email to a professor</div><p class="small muted">Generate a short, personal first email for a summer project, then copy it or open it in your mail app.</p><button class="btn primary" data-act="emailWriter">${ui.icon("edit", 15)} Open email writer</button></div>
        ${TEMPLATES.map((t) => `<div class="card"><div class="row between mb-1"><div class="card-title">${ui.icon("copy")} ${esc(t.title)}</div><button class="btn sm" data-act="copyText" data-copy-from="#tpl-${t.id}">${ui.icon("copy", 13)} Copy</button></div><textarea id="tpl-${t.id}" rows="9" style="font-size:12.5px">${esc(t.text)}</textarea></div>`).join("")}
      </div>
      <div class="stack">${GUIDES.map((g) => `<div class="card"><div class="card-title mb-1">${ui.icon(g.icon)} ${esc(g.title)}</div><div class="md small">${App.md(g.md)}</div></div>`).join("")}
        <div class="card tinted"><div class="card-title mb-1">${ui.icon("user")} Your CV</div><p class="small">Keep a living CV so every application takes minutes.</p><a class="btn" href="#/cv">Open CV builder</a></div>
      </div></div>`;
  }

  /* ---------- roadmap ---------- */
  function roadmapTab() {
    const y = App.yearOfStudy();
    const tl = App.data.timeline.length ? App.data.timeline : [
      { year: 1, title: "Year 1 — explore & build foundations", focus: "Grades, coding, curiosity", items: ["Do well in the core courses", "Learn Python and LaTeX", "Attend seminars; note professors whose work excites you", "Summer: a project with an IISc professor, or self-study + coding"] },
      { year: 2, title: "Year 2 — first research experience", focus: "Indian summer programmes", items: ["Apply to Indian summer research fellowships (e.g. IASc–INSA–NASI SRFP, JNCASR SRFP)", "Choose your major", "Build a 1-page CV"] },
      { year: 3, title: "Year 3 — international internships", focus: "Abroad programmes", items: ["Apply to DAAD WISE, Mitacs Globalink, Caltech SURF, ETH SSRF, EPFL, Charpak and similar", "Find a thesis advisor"] },
      { year: 4, title: "Year 4 — thesis & next steps", focus: "Thesis, grad school, jobs", items: ["Research project / thesis", "Apply for PhD/MS programmes or jobs; GRE/JAM/GATE as needed"] },
    ];
    return `<p class="muted">What to aim for each year. You're in <b>year ${y}</b>.</p>
      <div class="stack">${tl.map((t) => `<div class="card" style="${Number(t.year) === y ? "border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)" : Number(t.year) < y ? "opacity:.7" : ""}">
        <div class="row between"><h3 class="mb-0">${esc(t.title)}</h3>${Number(t.year) === y ? `<span class="badge accent">you are here</span>` : ""}</div>
        ${t.focus ? `<div class="small muted mb-1">${esc(t.focus)}</div>` : ""}
        <ul class="small" style="margin:6px 0 0;padding-left:18px">${(t.items || []).map((i) => `<li class="mb-1">${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  }

  const TABS = [
    { id: "explore", label: "Explore", icon: "search" },
    { id: "tracker", label: "My applications", icon: "flag" },
    { id: "profs", label: "Professors", icon: "mail" },
    { id: "toolkit", label: "Templates & guides", icon: "copy" },
    { id: "roadmap", label: "Year-by-year", icon: "map" },
  ];

  App.oppsUI = { deadlineHTML, eligBadge, STAGES };

  App.pages.opps = {
    title: "Internships & opportunities",
    render(params) {
      if (params[0] === "item") return detail(params[1]);
      const tab = TABS.some((t) => t.id === params[0]) ? params[0] : "explore";
      const st = S();
      const counts = { tracker: Object.keys(st.opps.tracked).length, profs: st.outreach.length };
      const body = tab === "tracker" ? trackerTab() : tab === "profs" ? profsTab() : tab === "toolkit" ? toolkitTab() : tab === "roadmap" ? roadmapTab() : exploreTab();
      return `<div class="page-head"><div><h1>Internships & opportunities</h1><p>Research internships, scholarships, programmes and competitions, with deadlines, eligibility by year, and tools to apply.</p></div></div>
        ${ui.tabs(TABS.map((t) => ({ ...t, count: counts[t.id] || 0 })), tab, "oppTab")}${body}`;
    },
    actions: {
      oppTab(el) { App.go("opps", el.dataset.tab); },
      oppSearch(el) {
        S().ui.opps = { ...filters(), q: el.value };
        App.store.save();
        const box = document.getElementById("opp-results");
        if (box) box.innerHTML = exploreResults();
      },
      oppFilter(el) { App.store.update((st) => { st.ui.opps = { ...filters(), [el.dataset.key]: el.value }; }); },
      oppToggle(el) { App.store.update((st) => { st.ui.opps = { ...filters(), [el.dataset.key]: el.checked }; }); },
      track(el) {
        App.store.update((st) => { st.opps.tracked[el.dataset.id] = { stage: "interested", notes: "", deadline: "", checklist: {}, addedAt: U.today() }; });
        ui.toast("Tracking — see My applications", "success");
      },
      async untrack(el) {
        if (!(await ui.confirm("Stop tracking this? Your notes and checklist for it will be removed.", { danger: true, okLabel: "Stop tracking" }))) return;
        App.store.update((st) => { delete st.opps.tracked[el.dataset.id]; });
      },
      setStage(el) { App.store.update((st) => { const t = st.opps.tracked[el.dataset.id]; t.stage = el.value; if (el.value === "applied" && !t.appliedOn) t.appliedOn = U.today(); }); },
      moveStage(el) {
        App.store.update((st) => {
          const t = st.opps.tracked[el.dataset.id];
          const i = STAGES.findIndex((s) => s.id === t.stage);
          const j = U.clamp(i + Number(el.dataset.dir), 0, STAGES.length - 1);
          t.stage = STAGES[j].id;
          if (t.stage === "applied" && !t.appliedOn) t.appliedOn = U.today();
        });
      },
      setOppDeadline(el) { App.store.update((st) => { st.opps.tracked[el.dataset.id].deadline = el.value; }); },
      setOppNotes(el) { App.store.update((st) => { st.opps.tracked[el.dataset.id].notes = el.value; }, { render: false }); ui.toast("Notes saved", "", 1200); },
      oppCheck(el) { App.store.update((st) => { const t = st.opps.tracked[el.dataset.id]; t.checklist = t.checklist || {}; t.checklist[el.dataset.item] = el.checked; }); },
      oppToPlanner(el) {
        const o = findOpp(el.dataset.id);
        const dl = App.data.oppDeadline(o);
        D.openTaskForm(null, { title: `Apply: ${o.name}`, type: "application", due: dl.date || "", priority: 1 });
      },
      async addCustomOpp() {
        const v = await ui.form({
          title: "Add your own opportunity",
          intro: "A programme, a professor's project or a competition you found yourself.",
          fields: [
            { name: "name", label: "Name", required: true, full: true },
            { name: "org", label: "Organisation / professor" },
            { name: "location", label: "Location" },
            { name: "type", label: "Type", type: "select", value: "internship", options: Object.entries(TYPES).map(([value, label]) => ({ value, label })) },
            { name: "region", label: "Region", type: "select", value: "india", options: Object.entries(REGIONS).map(([value, label]) => ({ value, label })) },
            { name: "deadline", label: "Deadline", type: "date" },
            { name: "link", label: "Link", type: "url", placeholder: "https://…" },
            { name: "description", label: "Notes", type: "textarea", rows: 3, full: true },
          ],
        });
        if (!v) return;
        const id = U.uid("mine");
        App.store.update((st) => {
          st.opps.custom.push({ id, custom: true, name: v.name.trim(), org: v.org.trim(), location: v.location.trim(), type: v.type, region: v.region, deadline2027: v.deadline || null, link: v.link.trim(), description: v.description.trim(), fields: ["all"], minYear: 1, maxYear: 5, verified: true });
          st.opps.tracked[id] = { stage: "interested", notes: "", deadline: v.deadline || "", checklist: {}, addedAt: U.today() };
        }, { render: false });
        App.go("opps", "item", id);
      },
      async delCustomOpp(el) {
        if (!(await ui.confirm("Delete this opportunity?", { danger: true, okLabel: "Delete" }))) return;
        App.store.update((st) => { st.opps.custom = st.opps.custom.filter((o) => o.id !== el.dataset.id); delete st.opps.tracked[el.dataset.id]; }, { render: false });
        App.go("opps");
      },
      addProf() { profForm(null); },
      editProf(el) { const r = S().outreach.find((x) => x.id === el.dataset.id); if (r) profForm(r); },
      profStatus(el) {
        App.store.update((st) => {
          const r = st.outreach.find((x) => x.id === el.dataset.id);
          if (!r) return;
          r.status = el.value;
          if (el.value === "sent" && !r.sentOn) { r.sentOn = U.today(); r.followUp = U.addDays(U.today(), 10); }
        });
      },
      emailWriter() { openEmailWriter(null); },
      draftFor(el) { const r = S().outreach.find((x) => x.id === el.dataset.id); openEmailWriter(r); },
    },
  };
})();
