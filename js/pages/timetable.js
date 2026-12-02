/* Timetable: weekly grid, add/edit classes, paste a whole timetable, export to phone calendar (.ics). */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const H = 54; // pixels per hour in the grid
  let geom = { startH: 8 };
  const TYPES = ["Lecture", "Tutorial", "Lab", "Discussion", "Seminar", "Other"];
  const DAY_OPTS = [1, 2, 3, 4, 5, 6, 0].map((d) => ({ value: d, label: U.DAYS[d] }));

  /* ---------- parsing pasted timetables ---------- */
  const DAY_WORDS = { sun: 0, sunday: 0, mon: 1, monday: 1, tue: 2, tues: 2, tuesday: 2, wed: 3, wednesday: 3, thu: 4, thur: 4, thurs: 4, thursday: 4, fri: 5, friday: 5, sat: 6, saturday: 6 };
  function parseDays(tok) {
    const t = tok.toLowerCase();
    const parts = t.split(/[\/,&+]|-(?=[a-z])/).filter(Boolean);
    if (parts.length && parts.every((p) => p in DAY_WORDS)) return parts.map((p) => DAY_WORDS[p]);
    // compact letters like MWF, TTh, TuTh
    const m = tok.match(/^(M|Tu|Th|T|W|F|Sa|Su|S)+$/);
    if (m) {
      const out = [];
      const re = /(Tu|Th|Sa|Su|M|T|W|F|S)/g;
      let x;
      while ((x = re.exec(tok))) out.push({ M: 1, T: 2, Tu: 2, W: 3, Th: 4, F: 5, S: 6, Sa: 6, Su: 0 }[x[1]]);
      return out.length ? out : null;
    }
    return null;
  }
  function parseTime(s, isEnd, startMin) {
    const m = String(s).trim().toLowerCase().match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?$/);
    if (!m) return null;
    let h = Number(m[1]);
    const min = Number(m[2] || 0);
    if (m[3] === "pm" && h < 12) h += 12;
    if (m[3] === "am" && h === 12) h = 0;
    if (!m[3] && h >= 1 && h <= 7) h += 12; // "2-3" means afternoon
    let total = h * 60 + min;
    if (isEnd && startMin !== undefined && total <= startMin && total + 720 > startMin) total += 720;
    return total;
  }
  function parseLine(line) {
    const raw = line.trim();
    if (!raw || raw.startsWith("#")) return null;
    const tokens = raw.replace(/\s*[–—]\s*/g, "-").split(/\s+/);
    const days = parseDays(tokens[0]);
    if (!days) return { error: "Couldn't read the day(s) — start the line with e.g. Mon, Tue/Thu or MWF", raw };
    const rest = tokens.slice(1).join(" ");
    const tm = rest.match(/^(\d{1,2}(?:[:.]\d{2})?\s*(?:am|pm)?)\s*(?:-|to)\s*(\d{1,2}(?:[:.]\d{2})?\s*(?:am|pm)?)\s*(.*)$/i);
    if (!tm) return { error: "Couldn't read the time — use e.g. 09:00-10:00 or 2pm-3pm", raw };
    const s = parseTime(tm[1]);
    const e = parseTime(tm[2], true, s);
    if (s === null || e === null || e <= s) return { error: "The end time must be after the start time", raw };
    let tail = tm[3].trim();
    const cm = tail.match(/^([A-Za-z]{1,4})\s?(\d{3}[A-Za-z]?)\b/);
    const course = cm ? U.normCode(cm[1] + " " + cm[2]) : "";
    if (cm) tail = tail.slice(cm[0].length).trim();
    let type = "Lecture";
    const ty = tail.match(/^(lecture|lec|l|tutorial|tut|t|lab|practical|p|discussion|seminar)\b[,:]?\s*/i);
    if (ty) {
      const w = ty[1].toLowerCase();
      type = w.startsWith("tu") || w === "t" ? "Tutorial" : w.startsWith("lab") || w.startsWith("p") ? "Lab" : w.startsWith("d") ? "Discussion" : w.startsWith("s") ? "Seminar" : "Lecture";
      tail = tail.slice(ty[0].length).trim();
    }
    return { days, start: U.m2t(s), end: U.m2t(e), course, type, room: tail.replace(/^[,;\-]\s*/, ""), raw };
  }

  /* ---------- calendar export ---------- */
  const icsEsc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  function buildICS(tt, start, end) {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const BYDAY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//IISc Study Hub//Timetable//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:" + icsEsc(tt.label),
      "BEGIN:VTIMEZONE", "TZID:Asia/Kolkata", "BEGIN:STANDARD", "DTSTART:19700101T000000", "TZOFFSETFROM:+0530", "TZOFFSETTO:+0530", "TZNAME:IST", "END:STANDARD", "END:VTIMEZONE"];
    let n = 0;
    for (const s of tt.slots) {
      let d = start;
      for (let i = 0; i < 7 && U.dow(d) !== Number(s.day); i++) d = U.addDays(d, 1);
      if (d > end) continue;
      const ds = d.replace(/-/g, "");
      L.push("BEGIN:VEVENT", `UID:${s.id}@iisc-study-hub`, `DTSTAMP:${stamp}`,
        `DTSTART;TZID=Asia/Kolkata:${ds}T${s.start.replace(":", "")}00`, `DTEND;TZID=Asia/Kolkata:${ds}T${s.end.replace(":", "")}00`,
        `RRULE:FREQ=WEEKLY;BYDAY=${BYDAY[s.day]};UNTIL=${end.replace(/-/g, "")}T182959Z`,
        `SUMMARY:${icsEsc([s.course, s.type].filter(Boolean).join(" ") || "Class")}`,
        ...(s.room ? [`LOCATION:${icsEsc(s.room)}`] : []),
        `DESCRIPTION:${icsEsc(s.title || App.data.courseTitle(s.course) || "")}`, "END:VEVENT");
      n++;
    }
    L.push("END:VCALENDAR");
    return { text: L.map(foldLine).join("\r\n"), count: n };
  }
  // RFC 5545: lines longer than 75 octets are folded with CRLF + one space
  function foldLine(line) {
    const enc = new TextEncoder();
    if (enc.encode(line).length <= 75) return line;
    const parts = [];
    let cur = "", bytes = 0;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      if (bytes + b > (parts.length ? 74 : 75)) { parts.push(cur); cur = ""; bytes = 0; }
      cur += ch;
      bytes += b;
    }
    parts.push(cur);
    return parts.join("\r\n ");
  }

  /* ---------- forms ---------- */
  async function slotForm(tt, slot, preset = {}) {
    const s = slot || preset;
    const v = await ui.form({
      title: slot ? "Edit class" : "Add a class",
      submitLabel: slot ? "Save" : "Add",
      fields: [
        { name: "course", label: "Course code", type: "course", value: s.course || "", hint: "Pick from the list or type any code" },
        { name: "title", label: "Title (optional)", value: s.title || "", placeholder: "Filled from the course list if blank" },
        { name: "type", label: "Type", type: "select", value: s.type || "Lecture", options: TYPES },
        { name: "room", label: "Room / venue", value: s.room || "", placeholder: "e.g. LH-1, UG lab" },
        slot
          ? { name: "day", label: "Day", type: "select", value: s.day, options: DAY_OPTS }
          : { name: "days", label: "Days (tick all that apply)", type: "checkboxes", value: preset.day !== undefined ? [String(preset.day)] : [], options: DAY_OPTS, full: true },
        { name: "start", label: "Starts", type: "time", value: s.start || "09:00", required: true },
        { name: "end", label: "Ends", type: "time", value: s.end || "10:00", required: true },
        { name: "instructor", label: "Instructor (optional)", value: s.instructor || "" },
      ],
      extraActions: slot ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update(() => { tt.slots = tt.slots.filter((x) => x.id !== slot.id); }) }] : [],
    });
    if (!v) return;
    if (U.t2m(v.end) <= U.t2m(v.start)) { ui.toast("End time must be after start time", "danger"); return; }
    const days = slot ? [Number(v.day)] : (v.days || []).map(Number);
    if (!days.length) { ui.toast("Pick at least one day", "danger"); return; }
    App.store.update((st) => {
      const code = U.normCode(v.course);
      const base = { course: code, title: v.title.trim(), type: v.type, room: v.room.trim(), start: v.start, end: v.end, instructor: v.instructor.trim() };
      if (slot) Object.assign(tt.slots.find((x) => x.id === slot.id), base, { day: days[0] });
      else for (const d of days) tt.slots.push({ id: U.uid("slot"), day: d, ...base });
      if (code) D.ensureMyCourse(code, tt.sem || st.profile.currentSem);
    });
    App.data.refreshDatalist();
  }

  async function pasteDialog(tt) {
    const example = "Mon/Wed/Fri 09:00-10:00 UMA 102 Lecture LH-1\nTue/Thu 11:30-13:00 UPH 102 Lecture LH-3\nThu 2pm-5pm UCY 102 Lab Chemistry UG lab\nFri 16:00-17:00 UMA 102 Tutorial";
    const m = ui.modal({
      title: "Paste your timetable",
      wide: true,
      body: `<p class="small muted">One class per line: <b>day(s) &nbsp;time &nbsp;course code &nbsp;[type] &nbsp;[room]</b>. Days can be <code>Mon</code>, <code>Tue/Thu</code> or <code>MWF</code>. Times like <code>09:00-10:00</code> or <code>2pm-3pm</code>.</p>
        <textarea id="tt-paste" rows="9" placeholder="${esc(example)}" style="font-family:var(--mono);font-size:13px"></textarea>
        <div id="tt-preview" class="mt-2"></div>`,
      actions: [
        { label: "Cancel", kind: "ghost" },
        {
          label: "Add classes", kind: "primary", onClick: () => {
            const parsed = parseAll(m.el.querySelector("#tt-paste").value).filter((p) => !p.error);
            if (!parsed.length) { ui.toast("Nothing to add yet", "danger"); return false; }
            App.store.update((st) => {
              for (const p of parsed) {
                for (const d of p.days) tt.slots.push({ id: U.uid("slot"), day: d, start: p.start, end: p.end, course: p.course, title: "", type: p.type, room: p.room, instructor: "" });
                if (p.course) D.ensureMyCourse(p.course, tt.sem || st.profile.currentSem);
              }
            });
            App.data.refreshDatalist();
            ui.toast(`Added ${U.sum(parsed, (p) => p.days.length)} classes`, "success");
          },
        },
      ],
    });
    const ta = m.el.querySelector("#tt-paste"), pv = m.el.querySelector("#tt-preview");
    const parseAll = (text) => text.split(/\n/).map(parseLine).filter(Boolean);
    ta.addEventListener("input", () => {
      const rows = parseAll(ta.value);
      pv.innerHTML = rows.length ? `<div class="table-wrap"><table class="table"><thead><tr><th></th><th>Days</th><th>Time</th><th>Course</th><th>Type</th><th>Room</th></tr></thead><tbody>${rows.map((r) => r.error
        ? `<tr><td class="fail">✗</td><td colspan="5"><span class="small fail">${esc(r.error)}</span><div class="tiny muted mono">${esc(r.raw)}</div></td></tr>`
        : `<tr><td class="pass">✓</td><td>${r.days.map((d) => U.DAYS[d]).join(", ")}</td><td>${U.fmtTime(r.start)}–${U.fmtTime(r.end)}</td><td>${r.course ? ui.courseChip(r.course, false) : "—"} <span class="small muted">${esc(App.data.courseTitle(r.course))}</span></td><td>${esc(r.type)}</td><td>${esc(r.room)}</td></tr>`).join("")}</tbody></table></div>` : "";
    });
  }

  /* ---------- rendering ---------- */
  function gridHTML(tt) {
    const days = [1, 2, 3, 4, 5, 6];
    if (tt.slots.some((s) => Number(s.day) === 0)) days.push(0);
    const startH = Math.min(8, ...tt.slots.map((s) => Math.floor(U.t2m(s.start) / 60)));
    const endH = Math.max(18, ...tt.slots.map((s) => Math.ceil(U.t2m(s.end) / 60)));
    geom = { startH };
    const height = (endH - startH) * H;
    const todayDow = new Date().getDay();
    const hours = [];
    for (let h = startH; h <= endH; h++) hours.push(h);
    let html = `<div class="tt" style="grid-template-columns:58px repeat(${days.length}, minmax(105px, 1fr))">`;
    html += `<div class="tt-head"></div>` + days.map((d) => `<div class="tt-head ${d === todayDow ? "today" : ""}">${U.DAYS[d]}</div>`).join("");
    html += `<div class="tt-times" style="height:${height}px">${hours.slice(0, -1).map((h) => `<div class="tt-time" style="top:${(h - startH) * H + 7}px">${U.fmtTime(String(h).padStart(2, "0") + ":00").replace(":00", "")}</div>`).join("")}</div>`;
    const now = U.nowMin();
    for (const d of days) {
      html += `<div class="tt-col ${d === todayDow ? "today" : ""}" style="height:${height}px" data-act="addSlotAt" data-day="${d}" title="Click an empty spot to add a class">`;
      html += hours.map((h) => `<div class="tt-line" style="top:${(h - startH) * H}px"></div>`).join("");
      for (const s of tt.slots.filter((x) => Number(x.day) === d)) {
        const top = ((U.t2m(s.start) - startH * 60) / 60) * H;
        const hgt = Math.max(22, ((U.t2m(s.end) - U.t2m(s.start)) / 60) * H - 3);
        html += `<div class="tt-slot" style="top:${top + 1}px;height:${hgt}px;--c:${s.course ? ui.hue(s.course) : 230}" data-act="editSlot" data-id="${s.id}" title="${esc([s.course, s.title || App.data.courseTitle(s.course), s.type, s.room].filter(Boolean).join(" · "))}">
          <b>${esc(s.course || s.title || s.type)}</b><span>${esc(s.type)}${s.room ? " · " + esc(s.room) : ""}</span>${hgt > 44 ? `<div class="tiny">${U.fmtTime(s.start)}–${U.fmtTime(s.end)}</div>` : ""}</div>`;
      }
      if (d === todayDow && now >= startH * 60 && now <= endH * 60) html += `<div class="tt-now" style="top:${((now - startH * 60) / 60) * H}px"></div>`;
      html += `</div>`;
    }
    return html + `</div>`;
  }

  function coursesSummary(tt) {
    const by = U.groupBy(tt.slots.filter((s) => s.course), (s) => s.course);
    const codes = Object.keys(by).sort();
    if (!codes.length) return "";
    const rows = codes.map((code) => {
      const mins = U.sum(by[code], (s) => U.t2m(s.end) - U.t2m(s.start));
      const types = U.uniq(by[code].map((s) => s.type)).join(", ");
      const c = App.data.course(code);
      return `<tr><td>${ui.courseChip(code)}</td><td>${esc(c ? c.title : by[code][0].title || "")}</td><td>${esc(types)}</td><td class="num">${(mins / 60).toFixed(1).replace(/\.0$/, "")} h</td><td class="num">${c ? esc(c.credits || c.creditTotal) : "—"}</td></tr>`;
    }).join("");
    const total = U.sum(tt.slots, (s) => U.t2m(s.end) - U.t2m(s.start)) / 60;
    return `<div class="card mt-3"><div class="card-head"><div class="card-title">${ui.icon("book-open")} Courses in this timetable</div><span class="small muted">${total.toFixed(1).replace(/\.0$/, "")} contact hours / week</span></div>
      <div class="table-wrap"><table class="table"><thead><tr><th>Code</th><th>Title</th><th>Sessions</th><th class="num">Hours/wk</th><th class="num">Credits</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }

  App.pages.timetable = {
    title: "Timetable",
    render() {
      const st = App.store.state;
      const tt = D.activeTimetable();
      const p = st.profile;
      return `
        <div class="page-head">
          <div><h1>Timetable</h1><p>Your weekly classes. Click an empty spot to add a class, or a class to edit it.</p></div>
          <div class="row">
            <select data-change="switchTT" style="width:auto;min-width:220px" aria-label="Choose timetable">${st.timetables.map((t) => `<option value="${t.id}" ${t.id === tt.id ? "selected" : ""}>${esc(t.label)}</option>`).join("")}</select>
            <button class="icon-btn" data-act="ttMenu" title="Rename / new / delete timetable">${ui.icon("sliders")}</button>
          </div>
        </div>
        <div class="row mb-2">
          <button class="btn primary" data-act="addSlot">${ui.icon("plus", 16)} Add class</button>
          <button class="btn" data-act="pasteTT">${ui.icon("copy", 16)} Paste timetable</button>
          <button class="btn" data-act="exportICS" ${tt.slots.length ? "" : "disabled"}>${ui.icon("download", 16)} Export to phone calendar</button>
          <div class="spacer grow"></div>
          <span class="small muted">Semester dates:</span>
          <input type="date" value="${esc(p.semStart)}" data-change="semStart" style="width:auto" aria-label="Semester start date">
          <span class="small muted">to</span>
          <input type="date" value="${esc(p.semEnd)}" data-change="semEnd" style="width:auto" aria-label="Semester end date">
        </div>
        ${tt.slots.length ? "" : D.callout("info", "info", `<b>No classes yet.</b> When you get your Semester ${esc(tt.sem || p.currentSem)} timetable, use <b>Paste timetable</b> to add everything at once (one line per class, like <code>Mon/Wed 09:00-10:00 UMA 102 Lecture LH-1</code>), or add classes one by one.`, "")}
        <div class="card pad-0"><div class="tt-wrap">${gridHTML(tt)}</div></div>
        ${coursesSummary(tt)}
        <p class="tiny muted mt-2">Tip: <b>Export to phone calendar</b> downloads an .ics file. Import it into Google Calendar (Settings → Import) to get class reminders on your phone. Set the semester dates first so classes repeat until the right week.</p>`;
    },
    actions: {
      addSlot() { slotForm(D.activeTimetable(), null, {}); },
      addSlotAt(el, ev) {
        const rect = el.getBoundingClientRect();
        const y = ev.clientY - rect.top;
        const startMin = geom.startH * 60 + Math.max(0, Math.floor((y / H) * 2)) * 30;
        slotForm(D.activeTimetable(), null, { day: Number(el.dataset.day), start: U.m2t(startMin), end: U.m2t(startMin + 60) });
      },
      editSlot(el) {
        const tt = D.activeTimetable();
        const s = tt.slots.find((x) => x.id === el.dataset.id);
        if (s) slotForm(tt, s);
      },
      pasteTT() { pasteDialog(D.activeTimetable()); },
      switchTT(el) { App.store.update((st) => { st.activeTimetable = el.value; }); },
      semStart(el) { App.store.update((st) => { st.profile.semStart = el.value; }); },
      semEnd(el) { App.store.update((st) => { st.profile.semEnd = el.value; }); },
      async exportICS() {
        const tt = D.activeTimetable();
        const p = App.store.state.profile;
        let start = p.semStart, end = p.semEnd;
        if (!start || !end) {
          const v = await ui.form({
            title: "Semester dates", submitLabel: "Export",
            intro: "Classes will repeat every week between these dates.",
            fields: [
              { name: "start", label: "First day of classes", type: "date", value: start || U.today(), required: true },
              { name: "end", label: "Last day of classes", type: "date", value: end || U.addDays(U.today(), 110), required: true },
            ],
          });
          if (!v) return;
          start = v.start; end = v.end;
          App.store.update((st) => { st.profile.semStart = start; st.profile.semEnd = end; });
        }
        const { text, count } = buildICS(tt, start, end);
        U.download(tt.label.replace(/[^\w\- ()]+/g, "-") + ".ics", text, "text/calendar");
        ui.toast(`Exported ${count} weekly classes`, "success");
      },
      async ttMenu() {
        const st = App.store.state;
        const tt = D.activeTimetable();
        const v = await ui.form({
          title: "Timetable settings",
          fields: [
            { name: "label", label: "Name", value: tt.label, required: true, full: true },
            { name: "sem", label: "Semester", type: "select", value: tt.sem || st.profile.currentSem, options: Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: `Semester ${i + 1}` })) },
            { name: "html", type: "html", html: `<div class="small muted" style="padding-top:22px">${st.timetables.length} timetable${st.timetables.length === 1 ? "" : "s"} saved</div>` },
          ],
          extraActions: [
            { label: "New timetable", icon: "plus", style: "margin-right:auto", onClick: () => {
              App.store.update((s) => {
                const n = { id: U.uid("tt"), label: `Semester ${s.profile.currentSem} (new)`, sem: Number(s.profile.currentSem), slots: [] };
                s.timetables.push(n);
                s.activeTimetable = n.id;
              });
              ui.toast("New empty timetable created");
            } },
            ...(st.timetables.length > 1 ? [{ label: "Delete", kind: "danger", icon: "trash", onClick: async () => {
              const ok = await ui.confirm(`Delete <b>${esc(tt.label)}</b> and its ${tt.slots.length} classes?`, { danger: true, okLabel: "Delete" });
              if (ok) App.store.update((s) => { s.timetables = s.timetables.filter((x) => x.id !== tt.id); s.activeTimetable = s.timetables[0].id; });
            } }] : []),
          ],
        });
        if (v) App.store.update(() => { tt.label = v.label.trim(); tt.sem = Number(v.sem); });
      },
    },
  };

  App.timetableParse = parseLine; // exposed for testing
})();
