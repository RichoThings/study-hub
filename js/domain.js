/* Shared domain logic used by several pages: courses, tasks, exams, revision, semesters. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui;
  const S = () => App.store.state;

  const TASK_TYPES = [
    { value: "assignment", label: "Assignment / problem set" },
    { value: "quiz", label: "Quiz" },
    { value: "exam", label: "Exam" },
    { value: "reading", label: "Reading / prep" },
    { value: "lab", label: "Lab report" },
    { value: "revision", label: "Revision" },
    { value: "application", label: "Application" },
    { value: "other", label: "Other" },
  ];
  const REVIEW_STEPS = [1, 3, 7, 14, 30, 60];

  const D = (App.dom = {
    TASK_TYPES,
    REVIEW_STEPS,
    taskTypeLabel(v) { const t = TASK_TYPES.find((x) => x.value === v); return t ? t.label : "Other"; },

    /* ---------- timetable & courses ---------- */
    activeTimetable() {
      const st = S();
      let tt = st.timetables.find((t) => t.id === st.activeTimetable);
      if (!tt) {
        tt = st.timetables[0];
        if (!tt) { tt = { id: U.uid("tt"), label: `Semester ${st.profile.currentSem}`, sem: st.profile.currentSem, slots: [] }; st.timetables.push(tt); }
        st.activeTimetable = tt.id;
      }
      return tt;
    },
    currentCourses() {
      const st = S();
      const sem = Number(st.profile.currentSem);
      const codes = st.myCourses.filter((m) => Number(m.sem) === sem && m.status !== "dropped").map((m) => m.code);
      for (const s of D.activeTimetable().slots) if (s.course) codes.push(U.normCode(s.course));
      return U.uniq(codes.filter(Boolean));
    },
    ensureMyCourse(code, sem, extra = {}) {
      code = U.normCode(code);
      if (!code) return null;
      const st = S();
      let m = st.myCourses.find((x) => x.code === code && Number(x.sem) === Number(sem));
      if (!m) {
        const c = App.data.course(code);
        const cur = Number(st.profile.currentSem);
        m = {
          code, sem: Number(sem), status: Number(sem) < cur ? "completed" : Number(sem) === cur ? "current" : "planned",
          grade: "", credits: c ? c.creditTotal : 3, title: c ? c.title : extra.title || "", doneTopics: [], addedAt: U.today(),
        };
        st.myCourses.push(m);
      }
      Object.assign(m, extra);
      return m;
    },
    slotsOn(iso) {
      const d = U.dow(iso);
      return U.sortBy(D.activeTimetable().slots.filter((s) => Number(s.day) === d), (s) => s.start);
    },
    blocksOn(iso) {
      const d = U.dow(iso);
      return U.sortBy((S().plan.blocks || []).filter((b) => Number(b.day) === d), (b) => b.start);
    },
    blockDone(iso, id) { return (S().planDone[iso] || []).includes(id); },
    toggleBlock(iso, id) {
      const st = S();
      const arr = st.planDone[iso] || (st.planDone[iso] = []);
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      // keep only the last ~60 days of block history
      const cutoff = U.addDays(U.today(), -60);
      for (const k of Object.keys(st.planDone)) if (k < cutoff) delete st.planDone[k];
    },

    /* ---------- tasks ---------- */
    openTasks() { return S().tasks.filter((t) => !t.done); },
    sortTasks(arr) {
      return [...arr].sort((a, b) => (a.due || "9999") < (b.due || "9999") ? -1 : (a.due || "9999") > (b.due || "9999") ? 1 : (a.priority || 2) - (b.priority || 2));
    },
    toggleTask(id) {
      const t = S().tasks.find((x) => x.id === id);
      if (!t) return;
      t.done = !t.done;
      t.doneAt = t.done ? new Date().toISOString() : null;
      if (t.done) ui.toast("Nice — task done ✓", "success", 1600);
    },
    async openTaskForm(task, preset = {}) {
      const t = task || {};
      const courses = D.currentCourses();
      const v = await ui.form({
        title: task ? "Edit task" : "New task",
        submitLabel: task ? "Save" : "Add task",
        fields: [
          { name: "title", label: "What needs doing?", value: t.title || preset.title || "", required: true, full: true, placeholder: "e.g. UMA 102 problem set 3" },
          { name: "course", label: "Course (optional)", type: "course", value: t.course || preset.course || (courses.length === 1 ? courses[0] : "") },
          { name: "type", label: "Type", type: "select", value: t.type || preset.type || "assignment", options: TASK_TYPES },
          { name: "due", label: "Due date", type: "date", value: t.due || preset.due || "" },
          { name: "time", label: "Time (optional)", type: "time", value: t.time || preset.time || "" },
          { name: "priority", label: "Priority", type: "select", value: t.priority || preset.priority || 2, options: [{ value: 1, label: "High" }, { value: 2, label: "Normal" }, { value: 3, label: "Low" }] },
          { name: "estimate", label: "Estimated time (min)", type: "number", value: t.estimate || "", min: 0, step: 5 },
          { name: "notes", label: "Notes", type: "textarea", value: t.notes || preset.notes || "", full: true, rows: 3 },
        ],
        extraActions: task ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => { App.store.update((st) => { st.tasks = st.tasks.filter((x) => x.id !== task.id); }); ui.toast("Task deleted"); } }] : [],
      });
      if (!v) return null;
      let saved;
      App.store.update((st) => {
        const data = { title: v.title.trim(), course: U.normCode(v.course), type: v.type, due: v.due, time: v.time, priority: Number(v.priority) || 2, estimate: Number(v.estimate) || null, notes: v.notes };
        if (task) { saved = st.tasks.find((x) => x.id === task.id); Object.assign(saved, data); }
        else { saved = { id: U.uid("task"), done: false, createdAt: new Date().toISOString(), ...preset, ...data }; st.tasks.push(saved); }
      });
      App.data.refreshDatalist();
      if (!task) ui.toast("Task added", "success", 1500);
      return saved;
    },

    /* ---------- exams ---------- */
    upcomingExams() {
      const today = U.today();
      return U.sortBy(S().exams.filter((e) => e.date && e.date >= today), (e) => e.date + (e.time || ""));
    },

    /* ---------- spaced revision of topics ---------- */
    addRevision(course, topic, silent) {
      const st = S();
      const code = U.normCode(course);
      if (st.revision.some((r) => r.course === code && r.topic === topic && r.stage < REVIEW_STEPS.length)) {
        if (!silent) ui.toast("Already in your revision queue");
        return;
      }
      st.revision.push({ id: U.uid("rev"), course: code, topic, stage: 0, next: U.addDays(U.today(), REVIEW_STEPS[0]), history: [U.today()], createdAt: U.today() });
      if (!silent) ui.toast("Added to revision — first review tomorrow", "success");
    },
    revisionDue(iso = U.today()) {
      return U.sortBy(S().revision.filter((r) => r.stage < REVIEW_STEPS.length && r.next <= iso), (r) => r.next);
    },
    review(id, ok) {
      const r = S().revision.find((x) => x.id === id);
      if (!r) return;
      r.history.push(U.today());
      if (ok) {
        r.stage += 1;
        r.next = r.stage < REVIEW_STEPS.length ? U.addDays(U.today(), REVIEW_STEPS[r.stage]) : null;
      } else {
        r.stage = Math.max(0, r.stage - 1);
        r.next = U.addDays(U.today(), 1);
      }
    },

    /* ---------- semesters ---------- */
    semesterDatesFromCalendar(sem) {
      // Find the first/last day of classes for the coming semester in the academic-calendar data.
      const ev = (App.data.calendar && App.data.calendar.events) || [];
      const even = sem % 2 === 0;
      const startMonths = even ? ["01"] : ["07", "08"];
      const endMonths = even ? ["03", "04", "05"] : ["11", "12"];
      const earliest = U.addDays(U.today(), -150);
      const isStart = (e) => /first day of (class|instruction)|(classes|instruction|term|semester|session)\s+(begin|start|commence)/i.test(e.label);
      const isEnd = (e) => /last day of (class|instruction)/i.test(e.label);
      const byDate = (a, b) => (a.date < b.date ? -1 : 1);
      const start = ev.filter((e) => isStart(e) && startMonths.includes(e.date.slice(5, 7)) && e.date >= earliest).sort(byDate)[0];
      const end = ev.filter((e) => isEnd(e) && endMonths.includes(e.date.slice(5, 7)) && e.date >= (start ? start.date : earliest)).sort(byDate)[0];
      return { start: start ? start.date : "", end: end ? (end.endDate || end.date) : "" };
    },
    async startNextSemester() {
      const st = S();
      const next = Math.min(10, Number(st.profile.currentSem) + 1);
      const even = next % 2 === 0;
      const now = new Date();
      const year = even ? (now.getMonth() >= 7 ? now.getFullYear() + 1 : now.getFullYear()) : now.getFullYear();
      const label = `Semester ${next} (${even ? "Jan–Apr" : "Aug–Dec"} ${year})`;
      const ok = await ui.confirm(`Move to <b>Semester ${next}</b>? This creates a fresh timetable called “${U.esc(label)}”, marks this semester's courses as completed (add grades on the Grades page), and keeps all your old data.`, { title: "Start next semester", okLabel: `Start Semester ${next}` });
      if (!ok) return;
      App.store.update((s) => {
        for (const m of s.myCourses) if (Number(m.sem) === Number(s.profile.currentSem) && m.status === "current") m.status = "completed";
        s.profile.currentSem = next;
        const dates = D.semesterDatesFromCalendar(next);
        s.profile.semStart = dates.start || "";
        s.profile.semEnd = dates.end || "";
        const tt = { id: U.uid("tt"), label, sem: next, slots: [] };
        s.timetables.push(tt);
        s.activeTimetable = tt.id;
        for (const m of s.myCourses) if (Number(m.sem) === next && m.status === "planned") m.status = "current";
        s.plan.blocks = [];
      });
      ui.toast(`Welcome to Semester ${next}! Add your timetable next.`, "success", 4000);
      App.go("timetable");
    },
  });
})();
