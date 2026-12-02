/* IISc Study Hub — read-only reference data (courses, programme, internships, coding).
   The big datasets live in data/*.js (generated from data/src/*.json by tools/build_data.py). */
(function () {
  "use strict";
  const App = window.App, U = App.util;

  const SUBJECTS = {
    math: { label: "Mathematics", hue: 252 },
    physics: { label: "Physics", hue: 205 },
    chemistry: { label: "Chemistry", hue: 150 },
    biology: { label: "Biology", hue: 100 },
    engineering: { label: "Engineering", hue: 25 },
    cs: { label: "Computing", hue: 182 },
    humanities: { label: "Humanities", hue: 330 },
    earth: { label: "Earth & Environment", hue: 42 },
    materials: { label: "Materials", hue: 290 },
    interdisciplinary: { label: "Interdisciplinary", hue: 0 },
  };
  const CATEGORIES = {
    core: "Common core",
    "major-core": "Major core",
    "major-elective": "Major elective",
    elective: "Elective",
    hss: "Humanities / social science",
    lab: "Lab",
    project: "Project / thesis",
    "pg-elective": "PG-level elective",
  };
  // Used only if the curriculum data file is missing. IISc uses a 10-point scale (UG handbook).
  const DEFAULT_GRADING = [
    { grade: "A+", points: 10, meaning: "Outstanding" },
    { grade: "A", points: 9, meaning: "Excellent" },
    { grade: "B+", points: 8, meaning: "Very good" },
    { grade: "B", points: 7, meaning: "Good" },
    { grade: "C", points: 6, meaning: "Average" },
    { grade: "D", points: 5, meaning: "Pass" },
    { grade: "F", points: 0, meaning: "Fail" },
  ];
  const MAJOR_NAMES = {
    biology: "Biology", chemistry: "Chemistry", earth: "Earth & Environmental Science",
    materials: "Materials", math: "Mathematics", physics: "Physics",
  };

  function parseCredits(c) {
    if (c === null || c === undefined) return 0;
    const parts = String(c).split(/[:+]/).map(Number).filter((x) => !isNaN(x));
    return parts.reduce((a, b) => a + b, 0);
  }

  function normalizeCourse(c, custom) {
    return {
      code: U.normCode(c.code),
      title: c.title || "(untitled course)",
      credits: c.credits || (c.creditTotal ? String(c.creditTotal) : ""),
      creditTotal: Number(c.creditTotal) || parseCredits(c.credits) || 0,
      subject: SUBJECTS[c.subject] ? c.subject : "interdisciplinary",
      semester: c.semester === undefined || c.semester === null || c.semester === "" ? null : Number(c.semester),
      term: c.term || null,
      category: CATEGORIES[c.category] ? c.category : "elective",
      majors: Array.isArray(c.majors) ? c.majors : [],
      prerequisites: (c.prerequisites || []).map(U.normCode),
      description: c.description || "",
      topics: Array.isArray(c.topics) ? c.topics : [],
      books: Array.isArray(c.books) ? c.books : [],
      resources: Array.isArray(c.resources) ? c.resources.filter((r) => r && r.url) : [],
      verified: !!c.verified,
      source: c.source || null,
      custom: !!custom,
    };
  }

  const D = (App.data = {
    SUBJECTS, CATEGORIES, MAJOR_NAMES,
    program: null, majors: [], calendar: { events: [] }, meta: {},
    baseCourses: [], courses: [], courseMap: new Map(),
    opps: [], oppMap: new Map(), timeline: [],
    coding: { tracks: [], lessons: [], examples: [], roadmap: [], cheatsheet: [] }, lessonMap: new Map(),
    guides: { tips: [], sections: [], subjects: {}, routines: [] },
    loaded: { courses: false, opps: false, coding: false, guides: false },

    init() {
      const C = window.IISC_DATA_COURSES;
      this.loaded.courses = !!(C && Array.isArray(C.courses));
      this.program = (C && C.program) || null;
      this.majors = (C && C.majors) || [];
      this.calendar = (C && C.calendar) || { events: [] };
      this.meta.courses = (C && C.meta) || null;
      this.baseCourses = ((C && C.courses) || []).map((c) => normalizeCourse(c, false));
      this.rebuildCourses();

      const O = window.IISC_DATA_OPPS;
      this.loaded.opps = !!(O && Array.isArray(O.opportunities));
      this.opps = ((O && O.opportunities) || []).map((o) => ({ fields: [], ...o }));
      this.oppMap = new Map(this.opps.map((o) => [o.id, o]));
      this.timeline = (O && O.timeline) || [];
      this.meta.opps = (O && O.meta) || null;

      const K = window.IISC_DATA_CODING;
      this.loaded.coding = !!(K && Array.isArray(K.lessons));
      this.coding = {
        tracks: (K && K.tracks) || [], lessons: (K && K.lessons) || [], examples: (K && K.examples) || [],
        roadmap: (K && K.roadmap) || [], cheatsheet: (K && K.cheatsheet) || [],
      };
      this.lessonMap = new Map(this.coding.lessons.map((l) => [l.id, l]));

      const G = window.IISC_GUIDES;
      this.loaded.guides = !!G;
      if (G) this.guides = Object.assign({ tips: [], sections: [], subjects: {}, routines: [] }, G);
      this.refreshDatalist();
    },

    rebuildCourses() {
      const map = new Map();
      for (const c of this.baseCourses) if (!map.has(c.code)) map.set(c.code, c);
      const custom = (App.store.state.customCourses || []).map((c) => normalizeCourse(c, true));
      for (const c of custom) map.set(c.code, c);
      this.courseMap = map;
      this.courses = [...map.values()];
    },

    refreshDatalist() {
      let dl = document.getElementById("dl-courses");
      if (!dl) { dl = document.createElement("datalist"); dl.id = "dl-courses"; document.body.appendChild(dl); }
      const codes = new Map();
      for (const c of this.courses) codes.set(c.code, c.title);
      for (const m of App.store.state.myCourses) if (!codes.has(m.code)) codes.set(m.code, m.title || "");
      dl.innerHTML = [...codes.entries()].sort().map(([code, title]) => `<option value="${U.esc(code)}">${U.esc(title)}</option>`).join("");
    },

    course(code) { return this.courseMap.get(U.normCode(code)) || null; },
    courseTitle(code) {
      const c = this.course(code);
      if (c) return c.title;
      const m = App.store.state.myCourses.find((x) => x.code === U.normCode(code));
      return (m && m.title) || "";
    },
    courseCredits(code) {
      const m = App.store.state.myCourses.find((x) => x.code === U.normCode(code));
      if (m && Number(m.credits)) return Number(m.credits);
      const c = this.course(code);
      return c ? c.creditTotal : 3;
    },
    majorName(id) {
      if (!id) return "";
      const m = this.majors.find((x) => x.id === id);
      return ((m && m.name) || MAJOR_NAMES[id] || id).replace(/\s*\(.*\)\s*$/, "");
    },
    majorOptions() {
      const list = this.majors.length ? this.majors.map((m) => ({ value: m.id, label: m.name })) : Object.entries(MAJOR_NAMES).map(([value, label]) => ({ value, label }));
      return [{ value: "", label: "Undecided" }].concat(list);
    },
    grading() {
      const g = this.program && Array.isArray(this.program.grading) && this.program.grading.length ? this.program.grading : DEFAULT_GRADING;
      return g.filter((x) => typeof x.points === "number");
    },
    gradePoints(grade) {
      const g = this.grading().find((x) => x.grade === grade);
      return g ? g.points : null;
    },
    maxPoints() { return Math.max(...this.grading().map((g) => g.points)); },

    /* ---- opportunities: deadline maths ---- */
    oppDeadline(o, fromISO) {
      const today = fromISO || U.today();
      const tracked = App.store.state.opps.tracked[o.id];
      if (tracked && tracked.deadline && tracked.deadline >= today) return { date: tracked.deadline, exact: true, mine: true, status: "open" };
      if (o.deadline2027 && o.deadline2027 >= today) {
        return { date: o.deadline2027, exact: true, status: this._status(o, o.deadline2027, today) };
      }
      if (o.closes && /^\d{2}-\d{2}$/.test(o.closes)) {
        let y = Number(today.slice(0, 4));
        let d = `${y}-${o.closes}`;
        if (d < today) d = `${y + 1}-${o.closes}`;
        if (o.deadline2027 && d <= o.deadline2027) d = `${Number(d.slice(0, 4)) + 1}-${o.closes}`;
        return { date: d, exact: false, status: this._status(o, d, today) };
      }
      return { date: null, exact: false, status: "unknown" };
    },
    _status(o, closeISO, today) {
      if (!o.opens || !/^\d{2}-\d{2}$/.test(o.opens)) return today <= closeISO ? "check" : "closed";
      const cy = Number(closeISO.slice(0, 4));
      let open = `${cy}-${o.opens}`;
      if (open > closeISO) open = `${cy - 1}-${o.opens}`;
      if (today < open) return "upcoming:" + open;
      return today <= closeISO ? "open" : "closed";
    },
    oppEligible(o, year) {
      const min = Number(o.minYear) || 1, max = Number(o.maxYear) || 5;
      return year >= min && year <= max;
    },
  });

  D.parseCredits = parseCredits;
  D.normalizeCourse = normalizeCourse;
  D.DEFAULT_GRADING = DEFAULT_GRADING;
})();
