/* Backups: manual export/import, plus optional auto-backup to a JSON file you pick
   (e.g. inside your OneDrive folder) using the browser's File System Access API
   (Edge / Chrome). The file handle is remembered in IndexedDB. */
(function () {
  "use strict";
  const App = window.App, U = App.util;
  const DB = "iiscStudyHub", STORE = "kv";

  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function idbDo(mode, fn) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => res(req && req.result);
      tx.onerror = () => rej(tx.error);
    });
  }
  const idbGet = (k) => idbDo("readonly", (s) => s.get(k));
  const idbSet = (k, v) => idbDo("readwrite", (s) => s.put(v, k));
  const idbDel = (k) => idbDo("readwrite", (s) => s.delete(k));
  App.idb = { get: idbGet, set: idbSet, del: idbDel };

  const B = (App.backup = {
    supported: typeof window.showSaveFilePicker === "function",
    handle: null,
    status: "off", // off | on | paused | unsupported
    lastError: "",
    async init() {
      if (!this.supported) { this.status = "unsupported"; App.refreshShell(); return; }
      try {
        this.handle = await idbGet("backupHandle");
        if (this.handle) {
          const p = await this.handle.queryPermission({ mode: "readwrite" });
          this.status = p === "granted" ? "on" : "paused";
        }
      } catch (e) { console.warn("Backup init:", e); this.status = "off"; }
      App.refreshShell();
    },
    async choose() {
      try {
        const h = await window.showSaveFilePicker({
          suggestedName: "study-hub-data.json",
          types: [{ description: "Study Hub backup", accept: { "application/json": [".json"] } }],
        });
        this.handle = h;
        await idbSet("backupHandle", h);
        this.status = "on";
        await this.writeNow();
        App.ui.toast("Auto-backup is on → " + h.name, "success");
      } catch (e) {
        if (e.name !== "AbortError") App.ui.toast("Couldn't set up the backup file: " + e.message, "danger", 5000);
      }
      App.refreshShell();
      App.refresh();
    },
    async reconnect() {
      if (!this.handle) return this.choose();
      try {
        const p = await this.handle.requestPermission({ mode: "readwrite" });
        this.status = p === "granted" ? "on" : "paused";
        if (this.status === "on") { await this.writeNow(); App.ui.toast("Auto-backup resumed", "success"); }
      } catch (e) { App.ui.toast(e.message, "danger"); }
      App.refreshShell();
      App.refresh();
    },
    async disconnect() {
      try { await idbDel("backupHandle"); } catch (e) { /* ignore */ }
      this.handle = null;
      this.status = this.supported ? "off" : "unsupported";
      App.refreshShell();
      App.refresh();
    },
    async writeNow() {
      if (this.status !== "on" || !this.handle) return;
      try {
        const w = await this.handle.createWritable();
        await w.write(App.store.exportJSON());
        await w.close();
        App.store.state.lastBackup = new Date().toISOString();
        App.store.saveNow(true);
        this.lastError = "";
      } catch (e) {
        console.warn("Backup write failed", e);
        this.lastError = e.message;
        if (e.name === "NotAllowedError" || e.name === "SecurityError") this.status = "paused";
        App.refreshShell();
      }
    },
    /* phones/tablets: the share sheet can save straight into the OneDrive app */
    canShareFile() {
      try {
        return !this.supported && typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [new File(["{}"], "t.json", { type: "application/json" })] });
      } catch (e) { return false; }
    },
    async exportFile() {
      const name = `study-hub-backup-${U.today()}.json`;
      const text = App.store.exportJSON();
      const done = (msg) => {
        App.store.state.lastExport = new Date().toISOString();
        App.store.saveNow(true);
        App.ui.toast(msg, "success");
      };
      if (this.canShareFile()) {
        try {
          await navigator.share({ files: [new File([text], name, { type: "application/json" })], title: "Study Hub backup" });
          return done("Backup saved");
        } catch (e) {
          if (e.name === "AbortError") return;
          /* share failed: fall back to a normal download */
        }
      }
      U.download(name, text, "application/json");
      done("Backup downloaded");
    },
    importFile() {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".json,application/json";
      input.onchange = async () => {
        const f = input.files && input.files[0];
        if (!f) return;
        try {
          const text = await f.text();
          let theirs = "";
          try { const o = JSON.parse(text); theirs = (o.state && o.state.updatedAt) || o.exportedAt || ""; } catch (e) { /* importJSON reports it */ }
          // a fresh device (nothing entered yet) has nothing to lose, so don't warn there
          const s0 = App.store.state;
          const hasData = (s0.tasks || []).length + (s0.notes || []).length + (s0.sessions || []).length + (s0.exams || []).length +
            (s0.timetables || []).reduce((n, t) => n + (t.slots || []).length, 0) > 0;
          const mine = hasData ? s0.updatedAt || "" : "";
          const when = (iso) => (iso ? new Date(iso).toLocaleString([], { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "unknown");
          const older = theirs && mine && theirs < mine;
          const ok = await App.ui.confirm(`Replace everything on this device with <b>${U.esc(f.name)}</b>?<br><br>
            Backup last changed: <b>${U.esc(when(theirs))}</b><br>This device last changed: <b>${U.esc(when(mine))}</b>
            ${older ? `<br><br><b style="color:var(--danger)">This backup is older than the data here.</b> Changes made on this device since then will be lost.` : ""}`, { title: "Restore backup", okLabel: "Restore", danger: true });
          if (!ok) return;
          App.store.importJSON(text);
          App.ui.toast("Backup restored", "success");
          setTimeout(() => location.reload(), 400);
        } catch (e) {
          App.ui.toast("Couldn't restore: " + e.message, "danger", 5000);
        }
      };
      input.click();
    },
    statusLine() {
      if (this.status === "on") return `<span class="row nowrap" style="gap:6px"><span class="dot" style="background:var(--success)"></span>Auto-backup on</span>`;
      if (this.status === "paused") return `<a href="#/settings" class="row nowrap" style="gap:6px"><span class="dot" style="background:var(--warn)"></span>Backup paused — reconnect</a>`;
      return `<a href="#/settings" class="row nowrap" style="gap:6px"><span class="dot"></span>Set up a backup</a>`;
    },
  });
  B.queue = U.debounce(() => B.writeNow(), 2500);
})();
