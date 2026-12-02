/* Scholarships: money for the degree. Uses the scholarship/fellowship entries of the opportunities
   data, matches them against a small "about you" profile (kept only on this device), and adds the
   rules for combining scholarships, a documents checklist and the yearly application calendar.
   Tracking and the detail view are shared with the Internships page (#/opps/item/<id>). */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui;
  const esc = U.esc;
  const S = () => App.store.state;

  const STAGE_TABS = [
    { id: "during", label: "During your BS", icon: "award", intro: "Paid while you study: government, IISc and private scholarships. Most need a fresh application or renewal every year." },
    { id: "summer", label: "Summer research", icon: "briefcase", intro: "Fellowships that pay for a summer research project in India or abroad." },
    { id: "after", label: "After your BS", icon: "globe", intro: "PhD fellowships and scholarships for a master's or PhD abroad. Plan these from year 3." },
  ];
  // existing entries that predate the "stage" field
  const STAGE_OF = {
    "iisc-travel-competition-support": "during",
    "ias-srfp": "summer", "jncasr-srfp": "summer", "icts-sn-bhatt-summer": "summer", "caltech-surf": "summer",
    "ligo-india-caltech-surf": "summer", "eth-ssrf": "summer", "charpak-summer-training": "summer",
    "ntu-global-connect-fellowship": "summer", "anu-future-research-talent-india": "summer",
    "pmrf": "after", "inlaks": "after", "rhodes-india": "after", "erasmus-mundus": "after",
    "jn-tata-endowment": "after", "kc-mahindra-pg-abroad": "after",
  };
  const stageOf = (o) => o.stage || STAGE_OF[o.id] || (o.type === "fellowship" ? "summer" : "during");
  const isScholarship = (o) => o.type === "scholarship" || o.type === "fellowship" || !!o.stage;

  const BASIS = { merit: "Merit", need: "Need-based", "merit-cum-means": "Merit + income", category: "Category-based", women: "For women" };
  const CATEGORIES = [["", "Choose…"], ["general", "General"], ["EWS", "EWS"], ["OBC", "OBC (non-creamy layer)"], ["SC", "SC"], ["ST", "ST"], ["minority", "Minority community"]];
  const GENDERS = [["", "Prefer not to say"], ["female", "Woman"], ["male", "Man"], ["other", "Other"]];
  const STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];
  const DOCUMENTS = [
    "Aadhaar card",
    "Bank account in your own name, linked to Aadhaar (DBT-enabled)",
    "Family income certificate for the current year (from the tahsildar or competent authority)",
    "Category / caste certificate (if you apply under a category)",
    "Domicile (residence) certificate of your home state",
    "Class 10 and Class 12 marksheets",
    "IISc bonafide certificate (request it from the UG Office through AdSer)",
    "Fee receipt for the current semester",
    "Latest grade card (needed for every renewal)",
    "Passport-size photo and a scanned signature",
    "Disability certificate (if applicable)",
  ];

  const me = () => Object.assign({ income: "", category: "", gender: "", state: "", pwd: false, docs: {} }, S().scholar || {});
  const scholarships = () => App.data.opps.concat(S().opps.custom || []).filter(isScholarship);
  const rupees = (n) => "₹" + Number(n).toLocaleString("en-IN");

  /* does this scholarship fit the student? yes / check / no / later, with reasons */
  function match(o, p, year) {
    const no = [], check = [];
    if (o.gender === "female") {
      if (p.gender === "male") no.push("for women only");
      else if (!p.gender) check.push("for women only");
    }
    const cats = o.categories && o.categories.length ? o.categories : null;
    if (cats) {
      const label = cats.join(" / ");
      const fits = cats.includes(p.category) || (p.pwd && cats.includes("PwD"));
      if (!fits) (p.category ? no : check).push(`only for ${label}`);
    }
    const states = o.states && o.states.length ? o.states : null;
    if (states) {
      const label = states.length > 3 ? `${states.length} states` : states.join(", ");
      if (!states.includes(p.state)) (p.state ? no : check).push(`only for students from ${label}`);
    }
    if (o.incomeMaxLakh != null && o.incomeMaxLakh !== "") {
      const cap = Number(o.incomeMaxLakh);
      if (p.income === "" || p.income == null) check.push(`family income up to ₹${cap} lakh a year`);
      else if (Number(p.income) > cap) no.push(`family income must be ₹${cap} lakh a year or less`);
    }
    if (o.checkNote) check.push(o.checkNote);
    if (no.length) return { level: "no", reasons: no };
    // only open up to this year of study, and this academic year's round (Aug–Jul) has already closed
    const dl = App.data.oppDeadline(o);
    const today = U.today();
    const ayEnd = `${Number(today.slice(0, 4)) + (Number(today.slice(5, 7)) >= 8 ? 1 : 0)}-07-31`;
    if ((Number(o.maxYear) || 5) === year && dl.date && dl.date > ayEnd && App.data.oppEligible(o, year)) {
      return { level: "missed", reasons: [`only up to year ${year}, and this year's round has closed`] };
    }
    if (!App.data.oppEligible(o, year)) {
      const min = Number(o.minYear) || 1;
      if (min > year) return { level: "later", reasons: [`you can apply from year ${min}`].concat(check) };
      return { level: "no", reasons: [`only for years ${min}–${Number(o.maxYear) || 5}`] };
    }
    if (check.length) return { level: "check", reasons: check };
    return { level: "yes", reasons: [] };
  }
  const LEVEL = {
    yes: { cls: "success", label: "Matches you", icon: "check" },
    check: { cls: "warn", label: "Check eligibility", icon: "info" },
    later: { cls: "outline", label: "Later years", icon: "clock" },
    missed: { cls: "", label: "Missed this year", icon: "x" },
    no: { cls: "", label: "Not for you", icon: "x" },
  };

  function filters() { return Object.assign({ stage: "during", onlyMine: false, sort: "deadline" }, S().ui.scholar || {}); }

  function rows() {
    const f = filters(), p = me(), year = App.yearOfStudy();
    const list = scholarships().filter((o) => stageOf(o) === f.stage).map((o) => ({ o, m: match(o, p, year), dl: App.data.oppDeadline(o) }));
    const rank = { yes: 0, check: 1, later: 2, missed: 3, no: 4 };
    const key = f.sort === "amount" ? (r) => -(Number(r.o.amountPerYear) || 0)
      : f.sort === "name" ? (r) => r.o.name.toLowerCase()
      : (r) => r.dl.date || "9999";
    return list.sort((a, b) => (rank[a.m.level] - rank[b.m.level]) || (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
  }

  function card({ o, m }) {
    const tr = S().opps.tracked[o.id];
    const L = LEVEL[m.level];
    const OU = App.oppsUI;
    const stageLabel = tr && OU ? (OU.STAGES.find((s) => s.id === tr.stage) || {}).label : "";
    return `<div class="card opp-card${m.level === "no" || m.level === "missed" ? " dim" : ""}">
      <div class="opp-top"><a href="${App.link("opps", "item", o.id)}" style="color:inherit;min-width:0"><div class="opp-name">${esc(o.name)}</div><div class="opp-org">${esc(o.org || "")}</div></a>
        ${tr ? `<span class="badge accent nowrap">${esc(stageLabel || "Tracking")}</span>` : ""}</div>
      <div class="chips"><span class="badge ${L.cls}">${ui.icon(L.icon, 11)} ${L.label}</span>${o.basis && BASIS[o.basis] ? `<span class="badge info">${esc(BASIS[o.basis])}</span>` : ""}${o.amountPerYear ? `<span class="badge outline">~${esc(rupees(o.amountPerYear))}/yr</span>` : ""}${o.verified === false ? `<span class="badge warn" title="Couldn't be fully confirmed on the official site">unverified</span>` : ""}</div>
      ${m.reasons.length ? `<div class="tiny muted">${esc((s => s.charAt(0).toUpperCase() + s.slice(1))(m.reasons.join("; ")))}</div>` : ""}
      ${OU ? OU.deadlineHTML(o) : ""}
      ${o.funding ? `<div class="small muted truncate" title="${esc(o.funding)}">${ui.icon("award", 13)} ${esc(o.funding)}</div>` : ""}
      <div class="row mt-1">
        <a class="btn sm" href="${App.link("opps", "item", o.id)}">Details</a>
        ${tr ? "" : `<button class="btn sm primary" data-act="schTrack" data-id="${esc(o.id)}">${ui.icon("plus", 13)} Track</button>`}
        ${o.link ? `<a class="btn sm ghost" href="${esc(o.link)}" target="_blank" rel="noopener noreferrer">Official site ${ui.icon("external", 12)}</a>` : ""}
      </div></div>`;
  }

  function results() {
    const f = filters();
    if (!App.data.loaded.opps) return `<div class="card">${ui.empty("award", "Scholarship data not loaded", "Run <code>python tools/build_data.py</code> in the app folder and reload.")}</div>`;
    let list = rows();
    const n = { yes: 0, check: 0, later: 0, missed: 0, no: 0 };
    list.forEach((r) => n[r.m.level]++);
    if (f.onlyMine) list = list.filter((r) => r.m.level === "yes" || r.m.level === "check");
    const summary = `<p class="small muted">${n.yes} match you · ${n.check} to check${n.later ? ` · ${n.later} for later years` : ""}${n.missed ? ` · ${n.missed} missed this year` : ""} · ${n.no} not for you${!me().income && !me().category ? " · <b>fill in “About you” for better matches</b>" : ""}</p>`;
    if (!list.length) return summary + `<div class="card">${ui.empty("search", "Nothing to show", "Turn off “Only ones I can apply for” or change your details.")}</div>`;
    return summary + `<div class="grid auto">${list.map(card).join("")}</div>`;
  }

  function aboutCard() {
    const p = me();
    const opt = (list, v) => list.map(([val, l]) => `<option value="${esc(val)}" ${val === v ? "selected" : ""}>${esc(l)}</option>`).join("");
    return `<details class="card" ${!p.income && !p.category && !p.state ? "open" : ""}>
      <summary class="card-title" style="cursor:pointer">${ui.icon("user")} About you <span class="tiny muted" style="font-weight:400">(used only to match scholarships; stays on this device)</span></summary>
      <div class="form-grid mt-2">
        <label class="field">Family income (₹ lakh a year)<input type="number" min="0" step="0.5" inputmode="decimal" value="${esc(p.income)}" data-change="schSet" data-key="income" placeholder="e.g. 4.5"></label>
        <label class="field">Category<select data-change="schSet" data-key="category">${opt(CATEGORIES, p.category)}</select></label>
        <label class="field">Gender<select data-change="schSet" data-key="gender">${opt(GENDERS, p.gender)}</select></label>
        <label class="field">Home state (domicile)<select data-change="schSet" data-key="state">${opt([["", "Choose…"]].concat(STATES.map((s) => [s, s])), p.state)}</select></label>
      </div>
      <label class="check small mt-2"><input type="checkbox" data-change="schSet" data-key="pwd" ${p.pwd ? "checked" : ""}> I have a disability certificate (PwD)</label>
    </details>`;
  }

  function rulesCard() {
    const O = window.IISC_DATA_OPPS || {};
    const rules = O.scholarshipRules || [];
    if (!rules.length) return "";
    return `<div class="card tinted"><div class="card-title mb-1">${ui.icon("alert")} Combining scholarships</div>
      <ul class="small" style="margin:0;padding-left:18px">${rules.map((r) => `<li class="mb-1">${esc(r)}</li>`).join("")}</ul></div>`;
  }

  function docsCard() {
    const d = me().docs || {};
    const done = DOCUMENTS.filter((x) => d[x]).length;
    return `<div class="card"><div class="row between mb-1"><div class="card-title">${ui.icon("check-square")} Documents to keep ready</div><span class="tiny muted">${done}/${DOCUMENTS.length}</span></div>
      <p class="tiny muted">Most portals ask for the same papers. Keep scans (PDF, under 200 KB each) in one OneDrive folder so applying takes minutes.</p>
      <div class="stack tight">${DOCUMENTS.map((x) => `<label class="check small"><input type="checkbox" data-change="schDoc" data-item="${esc(x)}" ${d[x] ? "checked" : ""}> ${esc(x)}</label>`).join("")}</div></div>`;
  }

  function calendarCard() {
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const p = me(), year = App.yearOfStudy();
    const list = scholarships().filter((o) => stageOf(o) === "during" && (o.opens || o.closes)).map((o) => ({ o, m: match(o, p, year) })).filter((r) => r.m.level !== "no" && r.m.level !== "missed");
    if (!list.length) return "";
    const monthOf = (mmdd) => (mmdd && /^\d{2}-\d{2}$/.test(mmdd) ? Number(mmdd.slice(0, 2)) - 1 : null);
    const sorted = list.sort((a, b) => ((a.o.opens || a.o.closes) < (b.o.opens || b.o.closes) ? -1 : 1));
    return `<div class="card"><div class="card-title mb-1">${ui.icon("calendar")} When applications open</div>
      <p class="tiny muted">Typical yearly windows (from the last cycle) for scholarships that could fit you. Dates shift a little each year.</p>
      <div class="stack tight small">${sorted.map(({ o }) => {
        const a = monthOf(o.opens), b = monthOf(o.closes);
        const when = a != null && b != null ? `${MONTHS[a]} → ${MONTHS[b]}` : a != null ? `opens ${MONTHS[a]}` : `closes ${MONTHS[b]}`;
        return `<div class="row between nowrap" style="gap:8px"><a href="${App.link("opps", "item", o.id)}" class="truncate" style="min-width:0">${esc(o.name)}</a><span class="badge outline nowrap">${when}</span></div>`;
      }).join("")}</div></div>`;
  }

  App.pages.scholarships = {
    title: "Scholarships",
    render() {
      const f = filters();
      const all = scholarships();
      const tabs = STAGE_TABS.map((t) => ({ id: t.id, label: t.label, icon: t.icon, count: all.filter((o) => stageOf(o) === t.id).length }));
      const intro = STAGE_TABS.find((t) => t.id === f.stage).intro;
      return `<div class="page-head"><div><h1>Scholarships</h1><p>Money for your degree, matched to you, with the yearly deadlines and the papers you'll need.</p></div></div>
        ${ui.tabs(tabs, f.stage, "schStage")}
        <div class="split">
          <div class="stack" style="min-width:0">
            ${aboutCard()}
            <p class="small mb-0">${esc(intro)}</p>
            <div class="row">
              <label class="check small"><input type="checkbox" data-change="schOnly" ${f.onlyMine ? "checked" : ""}> Only ones I can apply for</label>
              <select data-change="schSort" style="width:auto" aria-label="Sort">${[["deadline", "Next deadline"], ["amount", "Highest amount"], ["name", "Name"]].map(([v, l]) => `<option value="${v}" ${f.sort === v ? "selected" : ""}>Sort: ${l}</option>`).join("")}</select>
            </div>
            <div id="sch-results">${results()}</div>
            <p class="tiny muted">Amounts, income limits and dates change every year; always confirm on the official page before applying. Tracked scholarships show up on your Today page as their deadlines near, and in Internships → My applications.</p>
          </div>
          <div class="stack" style="min-width:0">
            ${rulesCard()}
            ${f.stage === "during" ? calendarCard() : ""}
            ${docsCard()}
          </div>
        </div>`;
    },
    actions: {
      schStage(el) { App.store.update((st) => { st.ui.scholar = { ...filters(), stage: el.dataset.tab }; }); },
      schOnly(el) { App.store.update((st) => { st.ui.scholar = { ...filters(), onlyMine: el.checked }; }); },
      schSort(el) { App.store.update((st) => { st.ui.scholar = { ...filters(), sort: el.value }; }); },
      schSet(el) {
        const key = el.dataset.key;
        const val = key === "pwd" ? el.checked : key === "income" ? (el.value === "" ? "" : Math.max(0, Number(el.value))) : el.value;
        App.store.update((st) => { st.scholar = { ...me(), [key]: val }; });
      },
      schDoc(el) {
        App.store.update((st) => { const p = me(); p.docs = { ...p.docs, [el.dataset.item]: el.checked }; st.scholar = p; });
      },
      schTrack(el) {
        App.store.update((st) => { st.opps.tracked[el.dataset.id] = { stage: "interested", notes: "", deadline: "", checklist: {}, addedAt: U.today() }; });
        ui.toast("Tracking: it's now on your Today page and in Internships → My applications", "success");
      },
    },
  };
})();
