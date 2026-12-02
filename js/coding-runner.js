/* Code runners for the Coding lab.
   - Python: Pyodide (CPython compiled to WebAssembly) inside a Web Worker, so long programs don't freeze
     the page and "Stop" can kill infinite loops. Falls back to the main thread if workers are blocked.
   - JavaScript: a sandboxed Web Worker.
   - C / C++: compiled and run by the Compiler Explorer service (godbolt.org) — needs internet.
   - Editor: CodeMirror 5, loaded on demand, with a plain-textarea fallback when offline. */
(function () {
  "use strict";
  const App = window.App, U = App.util;

  const PYODIDE_VERSION = "0.26.4";
  const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

  /* Same helpers as tools/exercise_harness.py (keep the two in sync), plus run/plot helpers. */
  const HARNESS_PY = String.raw`
import sys, io, json, builtins, traceback

def approx(a, b, tol=1e-6):
    try:
        import numpy as np
        if isinstance(a, np.ndarray) or isinstance(b, np.ndarray):
            a_arr = np.asarray(a, dtype=float)
            b_arr = np.asarray(b, dtype=float)
            return a_arr.shape == b_arr.shape and bool(np.allclose(a_arr, b_arr, rtol=tol, atol=tol))
    except ImportError:
        pass
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(approx(x, y, tol) for x, y in zip(a, b))
    return abs(a - b) <= tol * max(1.0, abs(b))

def capture(fn, *args, **kwargs):
    old = sys.stdout
    buf = io.StringIO()
    sys.stdout = buf
    try:
        result = fn(*args, **kwargs)
    finally:
        sys.stdout = old
    return result, buf.getvalue()

def make_run_program(src):
    def run_program(stdin_text=""):
        old_stdin, old_stdout, old_input = sys.stdin, sys.stdout, builtins.input
        buf = io.StringIO()
        sys.stdin = io.StringIO(stdin_text)
        sys.stdout = buf
        def fake_input(prompt=""):
            line = sys.stdin.readline()
            if line == "":
                raise EOFError("input() was called but there is no more input")
            return line.rstrip("\n")
        builtins.input = fake_input
        try:
            exec(compile(src, "<your code>", "exec"), {"__name__": "__main__"})
        finally:
            sys.stdin, sys.stdout, builtins.input = old_stdin, old_stdout, old_input
        return buf.getvalue()
    return run_program

def run_tests(src, tests, mode="function"):
    ns = {"__name__": "__main__", "approx": approx, "capture": capture, "run_program": make_run_program(src)}
    if mode == "function":
        try:
            exec(compile(src, "<your code>", "exec"), ns)
        except Exception:
            return [{"name": "Your code runs without errors", "ok": False, "msg": traceback.format_exc(limit=3)}]
    results = []
    for test in tests:
        try:
            exec(compile(test["code"], "<test>", "exec"), ns)
            results.append({"name": test["name"], "ok": True, "msg": ""})
        except AssertionError as exc:
            results.append({"name": test["name"], "ok": False, "msg": str(exc) or "Assertion failed"})
        except Exception as exc:
            results.append({"name": test["name"], "ok": False, "msg": f"{type(exc).__name__}: {exc}"})
    return results

def _sh_flush_figures():
    if "matplotlib.pyplot" not in sys.modules:
        return
    import base64
    import js
    import matplotlib.pyplot as plt
    for num in plt.get_fignums():
        fig = plt.figure(num)
        buf = io.BytesIO()
        fig.savefig(buf, format="png", dpi=100, bbox_inches="tight")
        js.studyhubEmitImage(base64.b64encode(buf.getvalue()).decode("ascii"))
    plt.close("all")

def _sh_prepare(src):
    if "pandas" in src:
        # pandas 2.2 prints a long, harmless notice about pyarrow on import; hide it from beginners
        import warnings
        warnings.filterwarnings("ignore", message=r"\s*Pyarrow will become a required dependency")
    if "matplotlib" in src:
        import matplotlib
        matplotlib.use("agg")
        import matplotlib.pyplot as plt
        plt.show = lambda *a, **k: _sh_flush_figures()

def _sh_lines(src, filename):
    # lets tracebacks show the offending source line
    import linecache
    linecache.cache[filename] = (len(src), None, src.splitlines(True), filename)

def _sh_run(src, stdin_text):
    _sh_lines(src, "main.py")
    _sh_prepare(src)
    old_stdin, old_input = sys.stdin, builtins.input
    sys.stdin = io.StringIO(stdin_text)
    def _input(prompt=""):
        if prompt:
            sys.stdout.write(str(prompt))
        line = sys.stdin.readline()
        if line == "":
            raise EOFError("input() needs more data. Type it into the Input (stdin) box under the editor, one line per input() call")
        line = line.rstrip("\n")
        sys.stdout.write(line + "\n")
        return line
    builtins.input = _input
    try:
        exec(compile(src, "main.py", "exec"), {"__name__": "__main__"})
    except SystemExit:
        pass
    except BaseException as e:
        frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == "main.py"]
        msg = ""
        if frames:
            msg = "Traceback (most recent call last):\n" + "".join(traceback.format_list(frames))
        msg += "".join(traceback.format_exception_only(type(e), e))
        sys.stderr.write(msg)
    finally:
        sys.stdin, builtins.input = old_stdin, old_input
        try:
            _sh_flush_figures()
        except Exception as e:
            sys.stderr.write("Could not draw the figure: %s\n" % e)
        sys.stdout.flush()
        sys.stderr.flush()

def _sh_test(src, tests_json, mode):
    _sh_lines(src, "<your code>")
    _sh_prepare(src)
    res = run_tests(src, json.loads(tests_json), mode)
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as plt
        plt.close("all")
    sys.stdout.flush()
    sys.stderr.flush()
    return json.dumps(res)
`;

  /* Runs inside the worker (or on the main thread as a fallback). G supplies messaging + script loading. */
  function pyMain(G) {
    let pyodide = null;
    const decOut = new TextDecoder(), decErr = new TextDecoder();
    globalThis.studyhubEmitImage = (b64) => G.post({ type: "image", data: b64 });
    const ready = (async () => {
      G.post({ type: "status", text: "Loading Python… (the first time downloads ~10 MB; later it's cached)" });
      await G.load(G.PYODIDE_URL + "pyodide.js");
      pyodide = await globalThis.loadPyodide({ indexURL: G.PYODIDE_URL });
      pyodide.setStdout({ write: (buf) => { G.post({ type: "stdout", text: decOut.decode(buf, { stream: true }) }); return buf.length; } });
      pyodide.setStderr({ write: (buf) => { G.post({ type: "stderr", text: decErr.decode(buf, { stream: true }) }); return buf.length; } });
      await pyodide.runPythonAsync(G.HARNESS);
      G.post({ type: "ready", version: pyodide.version });
    })();
    ready.catch((e) => G.post({ type: "fatal", text: String((e && e.message) || e) }));

    G.setHandler(async (msg) => {
      try { await ready; } catch (e) { G.post({ type: "done", id: msg.id, error: true }); return; }
      try {
        if (msg.code) {
          await pyodide.loadPackagesFromImports(msg.code, {
            messageCallback: (m) => { if (m && !/^Loaded/.test(m)) G.post({ type: "status", text: m }); },
            errorCallback: (m) => G.post({ type: "stderr", text: m + "\n" }),
          });
        }
        if (msg.scan) await pyodide.loadPackagesFromImports(msg.scan);
        if (msg.packages && msg.packages.length) await pyodide.loadPackage(msg.packages);
        if (msg.cmd === "run") {
          pyodide.globals.set("_sh_src", msg.code);
          pyodide.globals.set("_sh_stdin", msg.stdin || "");
          await pyodide.runPythonAsync("_sh_run(_sh_src, _sh_stdin)");
          G.post({ type: "done", id: msg.id });
        } else if (msg.cmd === "test") {
          pyodide.globals.set("_sh_src", msg.code);
          pyodide.globals.set("_sh_tests", JSON.stringify(msg.tests || []));
          pyodide.globals.set("_sh_mode", msg.mode || "function");
          const res = await pyodide.runPythonAsync("_sh_test(_sh_src, _sh_tests, _sh_mode)");
          G.post({ type: "done", id: msg.id, results: JSON.parse(res) });
        } else {
          G.post({ type: "done", id: msg.id });
        }
      } catch (e) {
        G.post({ type: "stderr", text: String((e && e.message) || e) + "\n" });
        G.post({ type: "done", id: msg.id, error: true });
      }
    });
  }

  const py = (App.py = {
    worker: null, inline: null, mode: null, state: "idle", version: null,
    listeners: new Set(), pending: null, readyPromise: null, seq: 0,
    on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); },
    emit(m) { for (const fn of this.listeners) { try { fn(m); } catch (e) { console.error(e); } } },
    ensure() {
      if (!this.worker && !this.inline) this.spawn();
      return this.readyPromise;
    },
    spawn() {
      this.state = "loading";
      this.readyPromise = new Promise((res, rej) => { this._ready = res; this._fail = rej; });
      this.readyPromise.catch(() => {});
      try {
        const boot = `const G = { PYODIDE_URL: ${JSON.stringify(PYODIDE_URL)}, HARNESS: ${JSON.stringify(HARNESS_PY)},
          post: (m) => self.postMessage(m), load: async (u) => importScripts(u),
          setHandler: (fn) => { self.onmessage = (ev) => fn(ev.data); } };
          (${pyMain.toString()})(G);`;
        const url = URL.createObjectURL(new Blob([boot], { type: "text/javascript" }));
        this.worker = new Worker(url);
        this.mode = "worker";
        this.worker.onmessage = (ev) => this.onMsg(ev.data);
        this.worker.onerror = (e) => {
          console.warn("Python worker error", e);
          if (this.state === "loading") {
            this.worker.terminate();
            this.worker = null;
            this.startInline();
            const p = this.pending;
            if (p && p.msg) { const t = setInterval(() => { if (this.inline) { clearInterval(t); this.inline(p.msg); } }, 100); }
          }
        };
      } catch (e) {
        console.warn("Workers unavailable, running Python on the main thread", e);
        this.startInline();
      }
      this.emit({ type: "state" });
    },
    startInline() {
      this.mode = "inline";
      const G = {
        PYODIDE_URL, HARNESS: HARNESS_PY,
        post: (m) => setTimeout(() => this.onMsg(m), 0),
        load: (u) => U.loadScript(u),
        setHandler: (fn) => { this.inline = fn; },
      };
      pyMain(G);
    },
    onMsg(m) {
      if (m.type === "ready") { this.state = "ready"; this.version = m.version; this._ready(); }
      if (m.type === "fatal") { this.state = "error"; this._fail(new Error(m.text)); }
      if (m.type === "done" && this.pending && this.pending.id === m.id) {
        const p = this.pending;
        this.pending = null;
        clearTimeout(p.timer);
        this.state = "ready";
        p.resolve(m);
      }
      this.emit(m);
    },
    send(msg, timeoutMs) {
      if (this.pending) return Promise.resolve({ type: "done", busy: true });
      this.ensure();
      const id = ++this.seq;
      return new Promise((resolve) => {
        this.pending = { id, resolve, timer: null };
        // the time limit starts once Python is loaded, so a slow first download isn't mistaken for a hang
        if (timeoutMs && this.readyPromise) {
          this.readyPromise.then(() => {
            if (this.pending && this.pending.id === id) this.pending.timer = setTimeout(() => { this.stop("timeout"); }, timeoutMs);
          }, () => {});
        }
        this.state = this.state === "ready" ? "busy" : this.state;
        this.emit({ type: "state" });
        const full = { ...msg, id };
        this.pending.msg = full;
        if (this.worker) this.worker.postMessage(full);
        else if (this.inline) this.inline(full);
        else {
          // inline fallback still booting: wait until its handler is registered
          const t = setInterval(() => { if (this.inline) { clearInterval(t); this.inline(full); } }, 100);
        }
      });
    },
    run(code, stdin) { return this.send({ cmd: "run", code, stdin }); },
    test(code, tests, mode, packages) {
      const scan = (tests || []).map((t) => t.code).join("\n");
      return this.send({ cmd: "test", code, tests, mode, packages, scan }, 30000);
    },
    stop(reason) {
      if (this.mode === "inline") {
        this.emit({ type: "stderr", text: "Can't interrupt Python in this browser mode — reload the page if it's stuck.\n" });
        return;
      }
      if (this.worker) { this.worker.terminate(); this.worker = null; }
      const p = this.pending;
      this.pending = null;
      this.state = "idle";
      this.readyPromise = null;
      if (p) { clearTimeout(p.timer); p.resolve({ type: "done", stopped: true, reason: reason || "stopped" }); }
      this.emit({ type: "state" });
    },
  });

  /* ---------------- JavaScript runner ---------------- */
  function jsMain() {
    const fmt = (x) => {
      if (typeof x === "string") return x;
      if (x instanceof Error) return x.stack || String(x);
      try { return JSON.stringify(x, (k, v) => (typeof v === "bigint" ? v.toString() + "n" : v)); } catch (e) { return String(x); }
    };
    const send = (type, args) => self.postMessage({ type, text: args.map(fmt).join(" ") + "\n" });
    console.log = (...a) => send("stdout", a);
    console.info = console.log;
    console.debug = console.log;
    console.warn = (...a) => send("stderr", a);
    console.error = (...a) => send("stderr", a);
    console.table = (d) => send("stdout", [d]);
    self.onmessage = (ev) => {
      try {
        const url = URL.createObjectURL(new Blob([ev.data], { type: "text/javascript" }));
        importScripts(url);
      } catch (e) {
        const m = String(e && e.stack || e).match(/blob:[^\s)]*:(\d+):(\d+)/);
        self.postMessage({ type: "stderr", text: `${e && e.name ? e.name : "Error"}: ${e && e.message ? e.message : e}${m ? ` (line ${m[1]})` : ""}\n` });
      }
      self.postMessage({ type: "done" });
    };
  }
  let jsWorker = null, jsTimer = null;
  App.jsRun = function (code, onMsg) {
    if (jsWorker) jsWorker.terminate();
    clearTimeout(jsTimer);
    return new Promise((resolve) => {
      try {
        jsWorker = new Worker(URL.createObjectURL(new Blob([`(${jsMain.toString()})();`], { type: "text/javascript" })));
      } catch (e) {
        onMsg({ type: "stderr", text: "This browser blocked the JavaScript sandbox: " + e.message + "\n" });
        resolve();
        return;
      }
      let finished = false;
      jsWorker.onmessage = (ev) => {
        if (ev.data.type === "done") { if (!finished) { finished = true; resolve(); } return; }
        onMsg(ev.data);
      };
      jsWorker.onerror = (e) => { onMsg({ type: "stderr", text: (e.message || "Error") + "\n" }); e.preventDefault(); if (!finished) { finished = true; resolve(); } };
      jsWorker.postMessage(code);
      // keep timers/promises alive for a while, then clean up
      jsTimer = setTimeout(() => { if (jsWorker) { jsWorker.terminate(); jsWorker = null; } if (!finished) { finished = true; onMsg({ type: "stderr", text: "Stopped after 10 s.\n" }); resolve(); } }, 10000);
    });
  };
  App.jsStop = function () { if (jsWorker) { jsWorker.terminate(); jsWorker = null; } clearTimeout(jsTimer); };

  /* ---------------- C / C++ via Compiler Explorer ---------------- */
  App.cRun = async function (code, stdin, lang) {
    const compiler = lang === "c" ? "cg132" : "g132";
    const body = {
      source: code, compiler, lang: lang === "c" ? "c" : "c++", allowStoreCodeDebug: false,
      options: {
        userArguments: lang === "c" ? "-O2 -std=c17" : "-O2 -std=c++17",
        executeParameters: { args: [], stdin: stdin || "" },
        compilerOptions: { executorRequest: true, skipAsm: true },
        filters: { execute: true }, tools: [], libraries: [],
      },
    };
    const res = await fetch(`https://godbolt.org/api/compiler/${compiler}/compile`, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Compiler service returned HTTP ${res.status}`);
    const j = await res.json();
    const ex = j.execResult || j;
    const build = ex.buildResult || j.buildResult || {};
    const join = (arr) => (arr || []).map((x) => x.text).join("\n");
    return { compileOut: join(build.stderr) || join(build.stdout), buildCode: build.code, stdout: join(ex.stdout), stderr: join(ex.stderr), code: ex.code, didExecute: ex.didExecute, timedOut: ex.timedOut };
  };

  /* ---------------- editor ---------------- */
  const CM = "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/";
  let cmPromise = null;
  function loadCM() {
    if (!cmPromise) {
      U.loadCSS(CM + "codemirror.min.css");
      cmPromise = U.loadScript(CM + "codemirror.min.js").then(() => Promise.all([
        "mode/python/python.min.js", "mode/javascript/javascript.min.js", "mode/clike/clike.min.js",
        "addon/edit/matchbrackets.min.js", "addon/edit/closebrackets.min.js", "addon/comment/comment.min.js", "addon/selection/active-line.min.js",
      ].map((p) => U.loadScript(CM + p)))).catch((e) => { cmPromise = null; throw e; });
    }
    return cmPromise;
  }
  const MODES = { python: "python", javascript: "javascript", cpp: "text/x-c++src", c: "text/x-csrc" };
  App.createEditor = async function (host, { value = "", lang = "python", onChange, onRun, fontSize = 14 }) {
    try {
      await loadCM();
      if (!document.body.contains(host)) return null;
      host.innerHTML = "";
      const cm = window.CodeMirror(host, {
        value, mode: MODES[lang] || "python", lineNumbers: true, indentUnit: 4, tabSize: 4, indentWithTabs: false,
        matchBrackets: true, autoCloseBrackets: true, styleActiveLine: true, lineWrapping: false, viewportMargin: 50,
        extraKeys: {
          "Ctrl-Enter": () => onRun && onRun(), "Cmd-Enter": () => onRun && onRun(),
          "Ctrl-/": "toggleComment", "Cmd-/": "toggleComment",
          Tab: (c) => (c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection(" ".repeat(c.getOption("indentUnit")), "end")),
          "Shift-Tab": (c) => c.indentSelection("subtract"),
        },
      });
      cm.getWrapperElement().style.fontSize = fontSize + "px";
      cm.on("change", () => onChange && onChange(cm.getValue()));
      setTimeout(() => cm.refresh(), 30);
      return {
        kind: "cm",
        getValue: () => cm.getValue(),
        setValue: (v) => cm.setValue(v),
        setLang: (l) => cm.setOption("mode", MODES[l] || "python"),
        setFontSize: (px) => { cm.getWrapperElement().style.fontSize = px + "px"; cm.refresh(); },
        focus: () => cm.focus(),
        refresh: () => cm.refresh(),
      };
    } catch (e) {
      console.warn("CodeMirror unavailable, using a plain text box", e);
      if (!document.body.contains(host)) return null;
      host.innerHTML = `<textarea class="fallback-editor" spellcheck="false"></textarea>`;
      const ta = host.querySelector("textarea");
      ta.value = value;
      ta.style.fontSize = fontSize + "px";
      ta.addEventListener("input", () => onChange && onChange(ta.value));
      ta.addEventListener("keydown", (ev) => {
        if (ev.key === "Tab") { ev.preventDefault(); const s = ta.selectionStart; ta.setRangeText("    ", s, ta.selectionEnd, "end"); onChange && onChange(ta.value); }
        if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") { ev.preventDefault(); onRun && onRun(); }
      });
      return {
        kind: "textarea",
        getValue: () => ta.value, setValue: (v) => { ta.value = v; }, setLang: () => {},
        setFontSize: (px) => { ta.style.fontSize = px + "px"; }, focus: () => ta.focus(), refresh: () => {},
      };
    }
  };
})();
