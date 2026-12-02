/* Settings: profile, goals, semester, backup/restore, about. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  /* how to use the app on a phone or tablet, and how to move data between devices */
  function devicesCard() {
    const url = App.SITE_URL;
    const here = /^https?:/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname);
    return `<div class="card">
      <div class="card-title mb-2">${ui.icon("phone", 16)} Phone & tablet</div>
      ${url ? `<p class="small mb-1">Open this address on your phone or tablet:</p>
      <div class="row nowrap mb-2"><input type="text" id="site-url" readonly value="${esc(url)}" style="font-family:var(--mono);font-size:12px"><button class="btn sm" data-act="copyText" data-copy-from="#site-url">${ui.icon("copy", 13)} Copy</button></div>` : ""}
      <div class="md small">
        <p><b>Install it like an app</b></p>
        <ul>
          <li><b>Android (Chrome):</b> ⋮ menu → <i>Add to Home screen</i> → <i>Install</i>.</li>
          <li><b>iPhone / iPad (Safari):</b> Share button → <i>Add to Home Screen</i>. Always open it from the home-screen icon: Safari clears data of websites you don't open for a week, but not of installed apps.</li>
        </ul>
        <p>It then opens full-screen and works offline. Each device keeps its own copy of your data.</p>
        <p><b>Move your data to another device</b></p>
        <ol>
          <li>On the device with the newest data: <b>Download backup</b> above${App.backup.canShareFile() ? " (choose <i>OneDrive</i> in the share sheet)" : ""}. Save it in your OneDrive.</li>
          <li>On the other device: <b>Restore from file</b> and pick that backup from OneDrive.</li>
        </ol>
        <p class="tiny muted mb-0">The app tells you if the backup is older than the data already on that device.${here ? "" : " The laptop app opened from the OneDrive folder keeps its data separate from the website version."}</p>
      </div></div>`;
  }

  App.pages.settings = {
    title: "Settings & backup",
    render() {
      const st = S(), p = st.profile;
      const bytes = new Blob([JSON.stringify(st)]).size;
      const B = App.backup;
      const majors = App.data.majorOptions().map((o) => [o.value, o.label]);
      const cm = App.data.meta.courses, om = App.data.meta.opps;
      return `<div class="page-head"><div><h1>Settings & backup</h1><p>Your profile, goals and data. Everything stays on this device unless you export it.</p></div></div>
        <div class="grid cols-2">
          <form class="card" data-submit="saveProfile">
            <div class="card-title mb-2">${ui.icon("user")} Profile</div>
            <div class="form-grid">
              <label class="field">First name<input type="text" name="name" value="${esc(p.name)}"></label>
              <label class="field">Programme<input type="text" name="programme" value="${esc(p.programme)}"></label>
              <label class="field">Current semester<select name="currentSem">${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}" ${Number(p.currentSem) === i + 1 ? "selected" : ""}>Semester ${i + 1}</option>`).join("")}</select></label>
              <label class="field">Year you joined<input type="number" name="batch" min="2015" max="2035" value="${esc(p.batch)}"></label>
              <label class="field">Intended major<select name="intendedMajor">${majors.map(([v, l]) => `<option value="${v}" ${v === p.intendedMajor ? "selected" : ""}>${l}</option>`).join("")}</select></label>
              <label class="field">Time format<select name="timeFormat"><option value="12h" ${p.timeFormat === "12h" ? "selected" : ""}>12-hour</option><option value="24h" ${p.timeFormat === "24h" ? "selected" : ""}>24-hour</option></select></label>
              <label class="field">Semester starts<input type="date" name="semStart" value="${esc(p.semStart)}"></label>
              <label class="field">Semester ends<input type="date" name="semEnd" value="${esc(p.semEnd)}"></label>
              <label class="field">Weekday study goal (hours)<input type="number" name="dailyH" min="0" max="14" step="0.5" value="${p.dailyGoalMin / 60}"></label>
              <label class="field">Weekend study goal (hours)<input type="number" name="weekendH" min="0" max="14" step="0.5" value="${p.weekendGoalMin / 60}"></label>
              <label class="field">Theme<select name="theme">${[["auto", "Match system"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) => `<option value="${v}" ${p.theme === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
            </div>
            <div class="row mt-2"><button class="btn primary" type="submit">Save profile</button>${Number(p.currentSem) < 10 ? `<button class="btn" type="button" data-act="startNextSemester">${ui.icon("chevron-right", 15)} Start Semester ${Number(p.currentSem) + 1}</button>` : ""}</div>
            <p class="tiny muted mt-2 mb-0">Semester dates drive the week number and the calendar export. The study goal drives the daily focus ring.</p>
          </form>
          <div class="stack">
            <div class="card">
              <div class="card-title mb-2">${ui.icon("save")} Backup</div>
              <p class="small">Your data lives in this browser's storage (${(bytes / 1024).toFixed(0)} KB). Clearing browsing data, or opening the app in a different browser, won't show it. Keep a backup.</p>
              ${B.supported ? `<div class="callout ${B.status === "on" ? "success" : B.status === "paused" ? "warn" : ""} mb-2">${ui.icon(B.status === "on" ? "check-circle" : "info")}<div class="grow">
                  <b>Auto-backup to a file:</b> ${B.status === "on" ? `on${B.handle ? ` → <code>${esc(B.handle.name)}</code>` : ""}. Every change is saved within a few seconds${st.lastBackup ? ` (last: ${new Date(st.lastBackup).toLocaleString()})` : ""}.` : B.status === "paused" ? "paused. The browser needs your permission again after a restart." : "off. Pick a file inside your OneDrive folder and the app will keep it updated, so your data syncs to the cloud."}
                  <div class="row mt-1">${B.status === "on" ? `<button class="btn sm" data-act="bkChoose">Change file</button><button class="btn sm ghost" data-act="bkOff">Turn off</button>` : B.status === "paused" ? `<button class="btn sm primary" data-act="bkReconnect">Reconnect</button><button class="btn sm ghost" data-act="bkOff">Turn off</button>` : `<button class="btn sm primary" data-act="bkChoose">Choose backup file…</button>`}</div>
                  ${B.lastError ? `<div class="tiny fail mt-1">Last error: ${esc(B.lastError)}</div>` : ""}</div></div>` : `<p class="small muted">This browser doesn't support auto-backup to a file (Edge or Chrome do). Use the download button regularly.</p>`}
              <div class="row"><button class="btn" data-act="bkExport">${ui.icon("download", 15)} Download backup</button><button class="btn" data-act="bkImport">${ui.icon("upload", 15)} Restore from file</button></div>
              <p class="tiny muted mt-2 mb-0">${st.lastExport ? `Last download: ${new Date(st.lastExport).toLocaleString()}` : "No downloaded backup yet."}</p>
            </div>
            ${devicesCard()}
            <div class="card">
              <div class="card-title mb-2">${ui.icon("info")} About the data</div>
              <div class="small stack tight">
                <div><b>Courses & programme:</b> ${App.data.loaded.courses ? `${App.data.baseCourses.length} courses${cm && cm.lastUpdated ? `, compiled ${esc(cm.lastUpdated)}` : ""}` : `<span class="fail">not loaded</span>`}</div>
                <div><b>Internships & scholarships:</b> ${App.data.loaded.opps ? `${App.data.opps.length} entries${om && om.lastUpdated ? `, compiled ${esc(om.lastUpdated)}` : ""}` : `<span class="fail">not loaded</span>`}</div>
                <div><b>Coding lessons:</b> ${App.data.loaded.coding ? `${App.data.coding.lessons.length} lessons, ${App.data.coding.examples.length} examples` : `<span class="fail">not loaded</span>`}</div>
              </div>
              <p class="tiny muted mt-2">Reference data is in <code>data/src/*.json</code>. Edit it and run <code>python tools/build_data.py</code>, then reload. Official IISc pages and programme websites always take precedence over this app.</p>
              <p class="tiny muted mb-0">Privacy: your data is stored only in this browser. The app downloads libraries (editor, maths rendering, Python) from public CDNs, and C/C++ code is sent to Compiler Explorer only when you run it.</p>
            </div>
            <div class="card" style="border-color:color-mix(in srgb, var(--danger) 35%, var(--border))">
              <div class="card-title mb-1">${ui.icon("alert")} Danger zone</div>
              <p class="small muted">Erase everything in this browser and start fresh. Download a backup first.</p>
              <button class="btn danger" data-act="resetAll">${ui.icon("trash", 15)} Erase all my data</button>
            </div>
          </div>
        </div>
        <p class="tiny muted mt-3 center">IISc Study Hub v${App.VERSION} · a personal study app, not an official IISc service.</p>`;
    },
    actions: {
      saveProfile(form, v) {
        App.store.update((st) => {
          Object.assign(st.profile, {
            name: v.name.trim(), programme: v.programme.trim() || "BS (Research)", currentSem: Number(v.currentSem) || 1, batch: Number(v.batch) || st.profile.batch,
            intendedMajor: v.intendedMajor, timeFormat: v.timeFormat, semStart: v.semStart, semEnd: v.semEnd, theme: v.theme,
            dailyGoalMin: Math.round((Number(v.dailyH) || 0) * 60), weekendGoalMin: Math.round((Number(v.weekendH) || 0) * 60),
          });
        });
        App.theme.apply();
        App.refreshShell();
        ui.toast("Profile saved", "success");
      },
      bkChoose() { App.backup.choose(); },
      bkReconnect() { App.backup.reconnect(); },
      bkOff() { App.backup.disconnect(); },
      bkExport() { App.backup.exportFile(); App.refresh(); },
      bkImport() { App.backup.importFile(); },
      async resetAll() {
        const ok = await ui.confirm("This permanently erases all your timetables, tasks, notes, grades, progress and settings stored in this browser. It cannot be undone (unless you have a backup file).", { title: "Erase all data?", okLabel: "Erase everything", danger: true });
        if (!ok) return;
        const ok2 = await ui.confirm("Really erase everything?", { title: "Last check", okLabel: "Yes, erase", danger: true });
        if (!ok2) return;
        App.store.reset();
        try { localStorage.removeItem("iiscStudyHub.timer"); } catch (e) { /* ignore */ }
        location.hash = "#/dashboard";
        location.reload();
      },
    },
  };
})();
