/* Coding lab: a workspace with an editor that runs Python (in the browser), JavaScript and C/C++,
   plus auto-checked lessons, runnable examples, a learning roadmap and a cheatsheet. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui;
  const esc = U.esc;
  const S = () => App.store.state;
  const LANGS = { python: { label: "Python", ext: "py" }, javascript: { label: "JavaScript", ext: "js" }, cpp: { label: "C++", ext: "cpp" }, c: { label: "C", ext: "c" } };
  const extLang = (name) => { const e = (name.split(".").pop() || "").toLowerCase(); return e === "js" ? "javascript" : e === "cpp" || e === "cc" || e === "cxx" ? "cpp" : e === "c" ? "c" : "python"; };

  const WELCOME = `# Welcome to the Coding lab!
# Press Run (or Ctrl+Enter). Python runs right here in your browser.

name = "IISc"
print(f"Hello, {name}!")

import math
for n in range(1, 6):
    print(n, "squared is", n**2, "and its square root is", round(math.sqrt(n), 3))

# input() reads from the "Input (stdin)" box under the editor:
# city = input("Where are you from? ")
# print("Nice,", city)
`;
  const PLOT_DEMO = `import numpy as np
import matplotlib.pyplot as plt

# Damped harmonic oscillator: x(t) = e^(-γt) cos(ωt)
t = np.linspace(0, 10, 500)
for gamma in [0.1, 0.3, 0.6]:
    plt.plot(t, np.exp(-gamma * t) * np.cos(2 * t), label=f"γ = {gamma}")

plt.xlabel("time t")
plt.ylabel("displacement x")
plt.title("Damped oscillations")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
`;

  let editor = null, consoleEl = null, unsub = null, running = false, runningLang = null;
  const hintShown = {};

  /* ---------- files ---------- */
  function files() {
    const c = S().coding;
    if (!c.files.length) {
      c.files.push({ id: U.uid("file"), name: "hello.py", lang: "python", code: WELCOME, updatedAt: new Date().toISOString() });
      c.files.push({ id: U.uid("file"), name: "plot_demo.py", lang: "python", code: PLOT_DEMO, updatedAt: new Date().toISOString() });
      c.activeFile = c.files[0].id;
      App.store.save();
    }
    return c.files;
  }
  function activeFile() {
    const c = S().coding;
    const list = files();
    return list.find((f) => f.id === c.activeFile) || list[0];
  }
  const saveSoon = U.debounce(() => App.store.save(), 500);

  /* ---------- console ---------- */
  function out(type, text) {
    if (!consoleEl) return;
    if (type === "image") {
      const img = document.createElement("img");
      img.src = "data:image/png;base64," + text;
      img.alt = "Figure";
      consoleEl.appendChild(img);
    } else {
      const span = document.createElement("span");
      span.className = type === "stderr" ? "err" : type === "sys" ? "sys" : type === "ok" ? "ok" : "";
      span.textContent = text;
      consoleEl.appendChild(span);
    }
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }
  const sys = (t) => out("sys", t + "\n");
  function setRunning(on, lang) {
    running = on;
    runningLang = on ? lang : null;
    const rb = document.getElementById("run-btn"), sb = document.getElementById("stop-btn"), cb = document.getElementById("check-btn");
    if (rb) rb.disabled = on;
    if (cb) cb.disabled = on;
    if (sb) sb.disabled = !on;
  }
  function pyStatus() {
    const el = document.getElementById("py-status");
    if (!el) return;
    const s = App.py.state;
    el.innerHTML = s === "ready" ? `<span class="dot" style="background:var(--success)"></span> Python ${esc(App.py.version || "")}` : s === "busy" ? "Running…" : s === "loading" ? "Loading Python…" : s === "error" ? `<span style="color:var(--danger)">Python failed to load</span>` : "Python sleeps until you run";
  }
  function subscribe() {
    if (unsub) unsub();
    unsub = App.py.on((m) => {
      if (m.type === "stdout" || m.type === "stderr") out(m.type, m.text);
      else if (m.type === "image") out("image", m.data);
      else if (m.type === "status") { if (App.py.state === "loading" || /Loading/.test(m.text)) sys(m.text); }
      else if (m.type === "fatal") out("stderr", "Python couldn't start: " + m.text + "\nCheck your internet connection (the first load downloads Python), then reload the page.\n");
      pyStatus();
    });
  }

  async function runCode(code, lang, stdin, label) {
    if (running) return;
    if (lang === "c" || lang === "cpp") {
      if (!S().dismissed.godbolt) {
        const ok = await ui.confirm("C and C++ programs are compiled and run on <b>Compiler Explorer</b> (godbolt.org), a free online service, so your code is sent to their servers and you need internet. Python and JavaScript run privately in your browser.", { title: "Run C/C++ online?", okLabel: "OK, run it" });
        if (!ok) return;
        App.store.update((st) => { st.dismissed.godbolt = U.today(); }, { render: false });
      }
    }
    setRunning(true, lang);
    sys(`▶ ${label || "Running"}…`);
    const t0 = performance.now();
    const done = (msg) => { setRunning(false); sys(msg || `✓ Done in ${((performance.now() - t0) / 1000).toFixed(2)} s`); };
    try {
      if (lang === "python") {
        const r = await App.py.run(code, stdin);
        if (r.busy) { setRunning(false); sys("Python is busy with another run — press Stop first."); return; }
        done(r.stopped ? `■ Stopped${r.reason === "timeout" ? " (time limit)" : ""}. Python will restart on the next run.` : undefined);
      } else if (lang === "javascript") {
        await App.jsRun(code, (m) => out(m.type, m.text));
        done();
      } else {
        const r = await App.cRun(code, stdin, lang);
        if (r.buildCode && r.buildCode !== 0) { out("stderr", r.compileOut + "\n"); done("✗ Compilation failed"); return; }
        if (r.compileOut) out("sys", r.compileOut + "\n");
        if (r.stdout) out("stdout", r.stdout + (r.stdout.endsWith("\n") ? "" : "\n"));
        if (r.stderr) out("stderr", r.stderr + "\n");
        done(r.timedOut ? "■ Timed out on the server" : r.didExecute === false ? "✗ The program didn't run" : `✓ Exit code ${r.code} · ${((performance.now() - t0) / 1000).toFixed(1)} s (online)`);
      }
    } catch (e) {
      out("stderr", String(e.message || e) + "\n");
      done(lang === "c" || lang === "cpp" ? "✗ Couldn't reach Compiler Explorer (offline or blocked?)" : "✗ Error");
    }
  }
  function stopRun() {
    if (!running) return;
    if (runningLang === "python") App.py.stop("stopped");
    else if (runningLang === "javascript") { App.jsStop(); setRunning(false); sys("■ Stopped"); }
  }

  /* ---------- workspace ---------- */
  function workspaceTab() {
    const c = S().coding;
    const f = activeFile();
    return `<div class="code-layout">
      <div class="card" style="padding:10px;align-self:start">
        <div class="row between mb-1"><span class="strong small">My files</span><button class="icon-btn sm" data-act="newFile" title="New file">${ui.icon("plus", 16)}</button></div>
        <div class="file-list">${files().map((x) => `<div class="file-item ${x.id === f.id ? "active" : ""}" data-act="openFile" data-id="${x.id}">${ui.icon("file-text", 14)}<span class="truncate">${esc(x.name)}</span>
          <span class="actions"><button class="icon-btn sm" data-act="dupFile" data-id="${x.id}" title="Duplicate">${ui.icon("copy", 13)}</button><button class="icon-btn sm danger" data-act="delFile" data-id="${x.id}" title="Delete">${ui.icon("trash", 13)}</button></span></div>`).join("")}</div>
        <hr><p class="tiny muted mb-0">Files are saved in this browser. Python &amp; JavaScript run privately on your computer; C/C++ compile online.</p>
      </div>
      <div class="editor-shell">
        <div class="editor-toolbar">
          <input type="text" value="${esc(f.name)}" data-change="renameFile" aria-label="File name" style="width:170px;height:30px">
          <select data-change="setLang" aria-label="Language" style="width:auto;height:30px">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" ${k === f.lang ? "selected" : ""}>${v.label}</option>`).join("")}</select>
          <span class="grow"></span>
          <span id="py-status" class="small muted hide-sm"></span>
          <button class="btn sm" data-act="fontDown" title="Smaller text">A−</button><button class="btn sm" data-act="fontUp" title="Bigger text">A+</button>
          <button class="btn sm" data-act="downloadFile" title="Download file">${ui.icon("download", 14)}</button>
          <button class="btn sm danger" id="stop-btn" data-act="stopRun" disabled>${ui.icon("square", 13)} Stop</button>
          <button class="btn sm primary" id="run-btn" data-act="runFile">${ui.icon("play", 14)} Run <kbd style="background:transparent;color:inherit;border-color:currentColor">Ctrl ↵</kbd></button>
        </div>
        <div class="editor-host" id="editor-host"><textarea class="fallback-editor" disabled>Loading editor…</textarea></div>
        <details class="stdin-box" ${c.stdin ? "open" : ""}><summary class="small" style="padding:6px 10px;cursor:pointer;background:var(--surface-2);border-top:1px solid var(--border)">Input (stdin) — one line per <code>input()</code> call</summary><textarea id="stdin-box" rows="3" data-input="setStdin" placeholder="e.g.\n5\n3 4 7">${esc(c.stdin || "")}</textarea></details>
        <div class="console-head"><span>Output</span><button class="btn sm ghost" data-act="clearConsole" style="color:#8b949e;height:24px">Clear</button></div>
        <div class="console" id="console"></div>
      </div>
    </div>`;
  }

  /* ---------- lessons ---------- */
  function progress() { return S().coding.progress || (S().coding.progress = {}); }
  function learnTab() {
    const { tracks, lessons } = App.data.coding;
    if (!lessons.length) return `<div class="card">${ui.empty("code", "Lessons not loaded yet", "The lesson file (data/coding.js) wasn't found. Run <code>python tools/build_data.py</code> in the app folder and reload. The workspace works meanwhile.")}</div>`;
    const prog = progress();
    const next = lessons.find((l) => !(prog[l.id] && prog[l.id].passed));
    const dots = (d) => `<span class="tiny" title="Difficulty ${d}/3" style="letter-spacing:1px;color:var(--warn)">${"●".repeat(d || 1)}<span style="color:var(--border-strong)">${"●".repeat(3 - (d || 1))}</span></span>`;
    return `${next ? `<div class="callout mb-3">${ui.icon("play")}<div class="grow">Up next: <b>${esc(next.title)}</b> <span class="muted">· ${esc((tracks.find((t) => t.id === next.track) || {}).title || "")}</span></div><a class="btn sm primary" href="${App.link("coding", "lesson", next.id)}">Continue</a></div>` : `<div class="callout success mb-3">${ui.icon("award")}<div>You've solved every lesson. Build a project in the workspace next!</div></div>`}
      <div class="grid cols-2">${tracks.map((t) => {
        const ls = lessons.filter((l) => l.track === t.id);
        const done = ls.filter((l) => prog[l.id] && prog[l.id].passed).length;
        return `<div class="card">
          <div class="row between"><h3 class="mb-0">${esc(t.title)}</h3><span class="badge">${esc(t.level || "")}</span></div>
          <p class="small muted mt-1">${esc(t.description || "")}</p>
          <div class="row between small mb-1"><span>${done}/${ls.length} solved</span></div>${ui.progress(ls.length ? done / ls.length : 0, done === ls.length && ls.length ? "success" : "")}
          <div class="list mt-1">${ls.map((l, i) => {
            const p = prog[l.id];
            return `<a class="list-item" href="${App.link("coding", "lesson", l.id)}" style="color:inherit;text-decoration:none;padding:7px 2px">
              <span style="width:20px;text-align:center">${p && p.passed ? `<span class="pass">${ui.icon("check-circle", 16)}</span>` : p && p.attempts ? `<span style="color:var(--warn)">${ui.icon("circle", 16)}</span>` : `<span class="muted">${ui.icon("circle", 16)}</span>`}</span>
              <span class="small muted" style="width:22px">${i + 1}.</span><span class="grow small truncate">${esc(l.title)}</span>${dots(l.difficulty)}</a>`;
          }).join("")}</div></div>`;
      }).join("")}</div>`;
  }
  function lessonView(id) {
    const { tracks, lessons } = App.data.coding;
    const l = App.data.lessonMap.get(id);
    if (!l) return `<a href="#/coding/learn" class="small">← All lessons</a><div class="card mt-2">${ui.empty("code", "Lesson not found")}</div>`;
    const track = tracks.find((t) => t.id === l.track) || {};
    const inTrack = lessons.filter((x) => x.track === l.track);
    const idx = lessons.indexOf(l);
    const prev = lessons[idx - 1], next = lessons[idx + 1];
    const p = progress()[l.id];
    return `<div class="row between mb-2"><a href="#/coding/learn" class="small">← All lessons</a><div class="row">${prev ? `<a class="btn sm" href="${App.link("coding", "lesson", prev.id)}">${ui.icon("chevron-left", 14)} Previous</a>` : ""}${next ? `<a class="btn sm" href="${App.link("coding", "lesson", next.id)}">Next ${ui.icon("chevron-right", 14)}</a>` : ""}</div></div>
      <div class="code-layout lesson">
        <div class="card lesson-pane">
          <div class="small muted">${esc(track.title || "")} · lesson ${inTrack.indexOf(l) + 1} of ${inTrack.length}</div>
          <div class="row between"><h2 class="mt-1 mb-1">${esc(l.title)}</h2>${p && p.passed ? `<span class="badge success">${ui.icon("check", 11)} solved</span>` : ""}</div>
          <div class="chips mb-2">${(l.concepts || []).map((c) => `<span class="badge">${esc(c)}</span>`).join("")}${l.mode === "program" ? `<span class="badge info">reads input()</span>` : ""}${(l.packages || []).map((pk) => `<span class="badge accent">${esc(pk)}</span>`).join("")}</div>
          <div class="md">${App.md(l.theory || "")}</div>
          <h3 class="mt-3">${ui.icon("target", 16)} Your task</h3>
          <div class="md">${App.md(l.task || "")}</div>
          <div id="hint-box" class="mt-2">${hintsHTML(l)}</div>
          <div id="solution-box" class="mt-2"><button class="btn sm ghost" data-act="showSolution">${ui.icon("eye", 14)} Show solution</button></div>
        </div>
        <div class="stack">
          <div class="editor-shell">
            <div class="editor-toolbar">
              <span class="small strong">solution.py</span><span class="grow"></span>
              <span id="py-status" class="small muted hide-sm"></span>
              <button class="btn sm" data-act="resetLesson" title="Restore the starter code">${ui.icon("refresh", 13)} Reset</button>
              <button class="btn sm danger" id="stop-btn" data-act="stopRun" disabled>${ui.icon("square", 13)}</button>
              <button class="btn sm" id="run-btn" data-act="runLesson">${ui.icon("play", 14)} Run</button>
              <button class="btn sm primary" id="check-btn" data-act="checkLesson">${ui.icon("check", 14)} Check</button>
            </div>
            <div class="editor-host" id="editor-host"><textarea class="fallback-editor" disabled>Loading editor…</textarea></div>
            <details class="stdin-box" ${l.mode === "program" ? "open" : ""}><summary class="small" style="padding:6px 10px;cursor:pointer;background:var(--surface-2);border-top:1px solid var(--border)">Input (stdin) for Run</summary><textarea id="stdin-box" rows="3" placeholder="Type test input here, one line per input() call"></textarea></details>
            <div class="console-head"><span>Output</span><button class="btn sm ghost" data-act="clearConsole" style="color:#8b949e;height:24px">Clear</button></div>
            <div class="console" id="console" style="min-height:90px"></div>
          </div>
          <div class="card" id="test-results"><div class="small muted">Press <b>Check</b> to run the hidden tests on your code. ${p && p.attempts ? `Attempts so far: ${p.attempts}.` : ""}</div></div>
        </div>
      </div>`;
  }
  function hintsHTML(l) {
    const hints = l.hints || [];
    if (!hints.length) return "";
    const n = hintShown[l.id] || 0;
    return `${hints.slice(0, n).map((h, i) => `<div class="callout mb-1">${ui.icon("lightbulb")}<div><b>Hint ${i + 1}.</b> ${App.mdInline(h)}</div></div>`).join("")}
      ${n < hints.length ? `<button class="btn sm" data-act="nextHint">${ui.icon("lightbulb", 14)} ${n ? "Another hint" : "Need a hint?"} (${n}/${hints.length})</button>` : ""}`;
  }
  function renderTests(results, lesson) {
    const box = document.getElementById("test-results");
    if (!box) return;
    const ok = results.length && results.every((r) => r.ok);
    const passN = results.filter((r) => r.ok).length;
    const idx = App.data.coding.lessons.indexOf(lesson);
    const next = App.data.coding.lessons[idx + 1];
    box.innerHTML = `<div class="row between mb-1"><div class="strong ${ok ? "pass" : "fail"}">${ok ? "All tests passed 🎉" : `${passN}/${results.length} tests passed`}</div>${ok && next ? `<a class="btn sm primary" href="${App.link("coding", "lesson", next.id)}">Next lesson ${ui.icon("chevron-right", 14)}</a>` : ""}</div>
      ${results.map((r) => `<div class="test-row"><span class="${r.ok ? "pass" : "fail"}">${ui.icon(r.ok ? "check-circle" : "x-circle", 16)}</span><div class="grow"><div>${esc(r.name)}</div>${r.ok ? "" : `<div class="msg">${esc(r.msg)}</div>`}</div></div>`).join("")}`;
  }

  /* ---------- examples, roadmap, cheatsheet ---------- */
  function examplesTab() {
    const ex = App.data.coding.examples;
    if (!ex.length) return `<div class="card">${ui.empty("code", "No examples loaded")}</div>`;
    return `<p class="muted">Runnable demo programs. Open one in the workspace, run it, then change things and see what happens.</p>
      <div class="grid auto">${ex.map((e) => `<div class="card"><div class="strong">${esc(e.title)}</div><p class="small muted">${esc(e.description || "")}</p>
        <pre class="console" style="max-height:130px;overflow:hidden;font-size:11.5px;border-radius:8px">${esc(e.code.split("\n").slice(0, 8).join("\n"))}</pre>
        <button class="btn sm primary mt-2" data-act="openExample" data-id="${esc(e.id)}">${ui.icon("play", 13)} Open in workspace</button></div>`).join("")}</div>`;
  }
  function roadmapTab() {
    const rm = App.data.coding.roadmap;
    if (!rm.length) return `<div class="card">${ui.empty("map", "No roadmap loaded")}</div>`;
    return `<p class="muted">A path from your first program to research-grade computing. Work through it alongside your courses.</p>
      <div class="stack">${rm.map((s) => `<div class="card"><div class="row between"><h3 class="mb-0">${esc(s.stage)}. ${esc(s.title)}</h3><span class="badge accent">${esc(s.when || "")}</span></div>
        <ul class="small mt-1" style="padding-left:18px">${(s.goals || []).map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
        ${(s.resources || []).length ? `<div class="chips">${s.resources.map((r) => `<a class="chip" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ${ui.icon("external", 11)}</a>`).join("")}</div>` : ""}</div>`).join("")}</div>`;
  }
  function cheatTab() {
    const cs = App.data.coding.cheatsheet;
    if (!cs.length) return `<div class="card">${ui.empty("file-text", "No cheatsheet loaded")}</div>`;
    return `<div class="grid auto">${cs.map((c, i) => `<div class="card"><div class="row between mb-1"><span class="strong">${esc(c.title)}</span><button class="btn sm ghost" data-act="copyText" data-copy-from="#cs-${i}">${ui.icon("copy", 13)}</button></div><pre class="console" id="cs-${i}" style="font-size:12px;border-radius:8px;max-height:none">${esc(c.code)}</pre></div>`).join("")}</div>`;
  }

  const TABS = [
    { id: "workspace", label: "Workspace", icon: "terminal" },
    { id: "learn", label: "Lessons", icon: "award" },
    { id: "examples", label: "Examples", icon: "play" },
    { id: "roadmap", label: "Roadmap", icon: "map" },
    { id: "cheatsheet", label: "Cheatsheet", icon: "file-text" },
  ];

  async function mountEditor(value, lang, onChange, onRun) {
    const host = document.getElementById("editor-host");
    if (!host) return;
    const ed = await App.createEditor(host, { value, lang, onChange, onRun, fontSize: S().coding.fontSize || 14 });
    if (ed && document.getElementById("editor-host") === host) editor = ed;
  }

  App.pages.coding = {
    title: "Coding lab",
    render(params) {
      if (params[0] === "lesson") return lessonView(params[1]);
      const tab = TABS.some((t) => t.id === params[0]) ? params[0] : "workspace";
      const solved = Object.values(progress()).filter((p) => p.passed).length;
      const body = tab === "learn" ? learnTab() : tab === "examples" ? examplesTab() : tab === "roadmap" ? roadmapTab() : tab === "cheatsheet" ? cheatTab() : workspaceTab();
      return `<div class="page-head"><div><h1>Coding lab</h1><p>Write and run Python, JavaScript and C/C++ right here, and learn with auto-checked lessons.</p></div></div>
        ${ui.tabs(TABS.map((t) => ({ ...t, count: t.id === "learn" ? `${solved}/${App.data.coding.lessons.length}` : 0 })), tab, "codeTab")}${body}`;
    },
    mount(params) {
      clearTimeout(App.py._idleTimer);
      editor = null;
      consoleEl = document.getElementById("console");
      running = false;
      if (!consoleEl) return;
      subscribe();
      pyStatus();
      if (params[0] === "lesson") {
        const l = App.data.lessonMap.get(params[1]);
        if (!l) return;
        const p = progress()[l.id];
        mountEditor(p && p.code ? p.code : l.starter || "", "python", (v) => {
          const pr = progress();
          pr[l.id] = Object.assign(pr[l.id] || { attempts: 0, passed: false }, { code: v });
          saveSoon();
        }, () => App.pages.coding.actions.runLesson());
        App.py.ensure();
      } else {
        const f = activeFile();
        mountEditor(f.code, f.lang, (v) => { f.code = v; f.updatedAt = new Date().toISOString(); saveSoon(); }, () => App.pages.coding.actions.runFile());
        if (f.lang === "python") App.py.ensure();
        sys(f.lang === "python" ? "Ready. Python loads the first time you run (needs internet once, then cached)." : "Ready.");
      }
    },
    unmount() {
      if (unsub) { unsub(); unsub = null; }
      if (editor) { const v = editor.getValue(); editor = null; void v; }
      App.store.saveNow();
      consoleEl = null;
      // low-RAM: Python (Pyodide) holds ~100-200 MB; release it if you stay away from the Coding lab
      clearTimeout(App.py._idleTimer);
      App.py._idleTimer = setTimeout(() => {
        const onCoding = App.current && App.current.page === "coding";
        if (!onCoding && App.py.mode === "worker" && App.py.worker && !App.py.pending) App.py.stop("idle");
      }, 180000);
      App.jsStop();
    },
    actions: {
      codeTab(el) { App.go("coding", el.dataset.tab); },
      runFile() {
        const f = activeFile();
        if (editor) f.code = editor.getValue();
        App.store.save();
        runCode(f.code, f.lang, S().coding.stdin || "", `Running ${f.name}`);
      },
      stopRun() { stopRun(); },
      clearConsole() { if (consoleEl) consoleEl.innerHTML = ""; },
      setStdin(el) { S().coding.stdin = el.value; saveSoon(); },
      async newFile() {
        const v = await ui.form({
          title: "New file",
          fields: [
            { name: "name", label: "File name", value: "untitled.py", required: true, hint: "The extension picks the language: .py, .js, .cpp, .c" },
          ],
          submitLabel: "Create",
        });
        if (!v) return;
        const name = v.name.trim();
        const lang = extLang(name);
        const starter = { python: "", javascript: 'console.log("Hello from JavaScript!");\n', cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello from C++!" << endl;\n    return 0;\n}\n', c: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello from C!\\n");\n    return 0;\n}\n' }[lang];
        App.store.update((st) => {
          const f = { id: U.uid("file"), name, lang, code: starter, updatedAt: new Date().toISOString() };
          st.coding.files.push(f);
          st.coding.activeFile = f.id;
        });
      },
      openFile(el, ev) {
        if (ev.target.closest(".actions")) return;
        if (editor) activeFile().code = editor.getValue();
        App.store.update((st) => { st.coding.activeFile = el.dataset.id; });
      },
      dupFile(el, ev) {
        ev.stopPropagation();
        const src = files().find((f) => f.id === el.dataset.id);
        if (!src) return;
        App.store.update((st) => {
          const parts = src.name.split(".");
          const ext = parts.length > 1 ? "." + parts.pop() : "";
          const f = { ...src, id: U.uid("file"), name: parts.join(".") + "_copy" + ext, updatedAt: new Date().toISOString() };
          st.coding.files.push(f);
          st.coding.activeFile = f.id;
        });
      },
      async delFile(el, ev) {
        ev.stopPropagation();
        const f = files().find((x) => x.id === el.dataset.id);
        if (!f) return;
        if (!(await ui.confirm(`Delete <b>${esc(f.name)}</b>? This can't be undone.`, { danger: true, okLabel: "Delete" }))) return;
        App.store.update((st) => {
          st.coding.files = st.coding.files.filter((x) => x.id !== f.id);
          if (st.coding.activeFile === f.id) st.coding.activeFile = st.coding.files.length ? st.coding.files[0].id : null;
        });
      },
      renameFile(el) {
        const name = el.value.trim();
        if (!name) return;
        if (editor) activeFile().code = editor.getValue();
        App.store.update(() => { const f = activeFile(); f.name = name; f.lang = extLang(name); });
      },
      setLang(el) {
        if (editor) activeFile().code = editor.getValue();
        App.store.update(() => {
          const f = activeFile();
          f.lang = el.value;
          f.name = f.name.replace(/\.[^.]*$/, "") + "." + LANGS[el.value].ext;
        });
      },
      fontUp() { const c = S().coding; c.fontSize = Math.min(24, (c.fontSize || 14) + 1); if (editor) editor.setFontSize(c.fontSize); App.store.save(); },
      fontDown() { const c = S().coding; c.fontSize = Math.max(10, (c.fontSize || 14) - 1); if (editor) editor.setFontSize(c.fontSize); App.store.save(); },
      downloadFile() { const f = activeFile(); if (editor) f.code = editor.getValue(); U.download(f.name, f.code, "text/plain"); },
      openExample(el) {
        const e = App.data.coding.examples.find((x) => x.id === el.dataset.id);
        if (!e) return;
        App.store.update((st) => {
          const f = { id: U.uid("file"), name: (e.id || "example").replace(/[^\w-]+/g, "_") + ".py", lang: "python", code: e.code, updatedAt: new Date().toISOString() };
          st.coding.files.push(f);
          st.coding.activeFile = f.id;
        }, { render: false });
        App.go("coding", "workspace");
      },
      /* lesson actions */
      runLesson() {
        const l = App.data.lessonMap.get(App.current.params[1]);
        if (!l || !editor) return;
        const stdin = (document.getElementById("stdin-box") || {}).value || "";
        runCode(editor.getValue(), "python", stdin, "Running your code");
      },
      async checkLesson() {
        const l = App.data.lessonMap.get(App.current.params[1]);
        if (!l || !editor || running) return;
        const code = editor.getValue();
        const box = document.getElementById("test-results");
        if (box) box.innerHTML = `<div class="small muted">${App.py.state === "ready" ? "Running tests…" : "Starting Python and running tests… (first time takes a few seconds)"}</div>`;
        setRunning(true, "python");
        const r = await App.py.test(code, l.tests || [], l.mode || "function", l.packages || []);
        setRunning(false);
        if (r.busy) { if (box) box.innerHTML = `<div class="small fail">Python is busy — press Stop and try again.</div>`; return; }
        if (r.stopped) { if (box) box.innerHTML = `<div class="small fail">${r.reason === "timeout" ? "Tests took longer than 30 s — is there an infinite loop?" : "Stopped."} Python will restart on the next run.</div>`; return; }
        const results = r.results || [{ name: "Tests ran", ok: false, msg: "Something went wrong while running the tests — see the output panel." }];
        const pr = progress();
        const rec = pr[l.id] = Object.assign(pr[l.id] || { attempts: 0, passed: false }, { code });
        rec.attempts = (rec.attempts || 0) + 1;
        const ok = results.length && results.every((x) => x.ok);
        if (ok && !rec.passed) { rec.passed = true; rec.passedAt = new Date().toISOString(); ui.toast("Solved! 🎉 Progress saved.", "success"); }
        App.store.save();
        renderTests(results, l);
      },
      async resetLesson() {
        const l = App.data.lessonMap.get(App.current.params[1]);
        if (!l || !editor) return;
        if (!(await ui.confirm("Replace your code with the starter code?", { okLabel: "Reset" }))) return;
        editor.setValue(l.starter || "");
      },
      nextHint() {
        const l = App.data.lessonMap.get(App.current.params[1]);
        if (!l) return;
        hintShown[l.id] = (hintShown[l.id] || 0) + 1;
        const box = document.getElementById("hint-box");
        if (box) box.innerHTML = hintsHTML(l);
      },
      async showSolution() {
        const l = App.data.lessonMap.get(App.current.params[1]);
        if (!l) return;
        const p = progress()[l.id];
        if (!(p && p.passed) && !(await ui.confirm("Looking at the solution too early skips the learning. Have you tried for at least 15–20 minutes and used the hints?", { title: "Show solution?", okLabel: "Show it" }))) return;
        const box = document.getElementById("solution-box");
        if (box) box.innerHTML = `<div class="small strong mb-1">Reference solution</div><pre class="console" style="border-radius:8px;max-height:none">${esc(l.solution || "")}</pre><p class="tiny muted mt-1 mb-0">Read it, close it, then write your own version from memory.</p>`;
      },
    },
  };
})();
