/* Boot: load saved data, build the shell, show the first page. */
(function () {
  "use strict";
  const App = window.App, U = App.util;

  App.onboarding = async function () {
    const majors = App.data.majorOptions();
    const p = App.store.state.profile;
    const v = await App.ui.form({
      title: "Welcome to your IISc Study Hub 👋",
      intro: "A few quick details so the app can tailor your plan. You can change all of this later in Settings.",
      submitLabel: "Let's go",
      fields: [
        { name: "name", label: "Your first name", value: p.name, placeholder: "e.g. Asha" },
        { name: "currentSem", label: "Current semester", type: "select", value: p.currentSem, options: Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: `Semester ${i + 1}` })) },
        { name: "batch", label: "Year you joined IISc", type: "number", value: p.batch, min: 2015, max: 2035 },
        { name: "intendedMajor", label: "Major you're leaning towards", type: "select", value: p.intendedMajor, options: majors },
        { name: "dailyHours", label: "Self-study goal on weekdays (hours)", type: "number", value: (p.dailyGoalMin / 60).toFixed(1).replace(/\.0$/, ""), min: 0.5, max: 12, step: 0.5 },
        { name: "timeFormat", label: "Time format", type: "select", value: p.timeFormat, options: [{ value: "12h", label: "12-hour (2:30 PM)" }, { value: "24h", label: "24-hour (14:30)" }] },
      ],
    });
    App.store.update((st) => {
      st.onboarded = true;
      if (v) {
        st.profile.name = (v.name || "").trim();
        st.profile.currentSem = Number(v.currentSem) || 1;
        st.profile.batch = Number(v.batch) || st.profile.batch;
        st.profile.intendedMajor = v.intendedMajor || "";
        st.profile.dailyGoalMin = Math.round((Number(v.dailyHours) || 4) * 60);
        st.profile.timeFormat = v.timeFormat || "12h";
        const d = App.dom.semesterDatesFromCalendar(st.profile.currentSem);
        st.profile.semStart = d.start || "";
        st.profile.semEnd = d.end || "";
        if (st.timetables.length === 1 && !st.timetables[0].slots.length && st.profile.currentSem !== 1) {
          st.timetables[0].sem = st.profile.currentSem;
          st.timetables[0].label = `Semester ${st.profile.currentSem}`;
        }
      }
    });
    if (!v) App.ui.toast("No problem — you can fill this in later in Settings.");
  };

  function boot() {
    App.store.load();
    App.theme.apply();
    App.data.init();
    const p = App.store.state.profile;
    if (!p.semStart && !p.semEnd) {
      // pre-fill this semester's dates from the academic calendar (used for week numbers and calendar export)
      const d = App.dom.semesterDatesFromCalendar(Number(p.currentSem) || 1);
      if (d.start) { p.semStart = d.start; p.semEnd = d.end; App.store.save(); }
    }
    App.buildShell();
    App.timer.load();
    window.addEventListener("hashchange", () => App.renderView());
    App.renderView();
    App.backup.init();
    App.inbox.init();
    // website version (phone/tablet install): work offline, and pick up new versions on the next launch
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Offline mode unavailable:", e));
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (hadController) App.ui.toast("Study Hub was updated. Close and reopen it to use the new version.", "success", 6000);
      });
      // ask the browser not to clear this app's data when the device runs low on space
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    }
    if (!App.store.state.onboarded) setTimeout(() => App.onboarding(), 250);
    // refresh the dashboard clock/agenda every minute so "now" markers stay right
    setInterval(() => {
      if (App.current && App.current.page === "dashboard" && !document.querySelector(".modal-backdrop")) App.refresh();
    }, 60000);
  }

  try {
    boot();
  } catch (e) {
    console.error(e);
    document.getElementById("app").innerHTML = `<div style="padding:24px"><h2>Study Hub couldn't start</h2><pre style="white-space:pre-wrap">${U.esc(e.stack || e)}</pre></div>`;
  }
})();
