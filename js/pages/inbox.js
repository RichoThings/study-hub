/* College inbox: shows emails from your IISc Outlook account.
   A Power Automate flow (set up once in your IISc Microsoft 365 account) saves each new email as a small
   .json file in the "inbox" folder next to this app (in OneDrive). OneDrive syncs it to your laptop and the
   app reads that folder (Edge/Chrome File System Access API; the folder handle is remembered in IndexedDB).
   Nothing is sent anywhere: the app only reads files in that folder. */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui, D = App.dom;
  const esc = U.esc;
  const S = () => App.store.state;

  const KEYWORDS = [
    ["exam", /\b(exam|examination|mid-?sem|end-?sem|quiz|test|viva)\b/i],
    ["assignment", /\b(assignment|homework|problem set|submission|submit|report due|lab report)\b/i],
    ["deadline", /\b(deadline|due (date|on|by)|last date|before \d|extended|extension)\b/i],
    ["registration", /\b(registration|register|enrol|enroll|course drop|add\/drop|fee|fees)\b/i],
    ["change", /\b(rescheduled?|postponed|cancel(l)?ed|venue change|class (is )?(off|cancelled))\b/i],
    ["opportunity", /\b(internship|scholarship|fellowship|summer (research|project)|applications? (invited|open)|call for)\b/i],
    ["urgent", /\b(urgent|important|mandatory|compulsory|immediately|reminder)\b/i],
  ];
  const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

  /* the first date in the text that lies in the next ~8 months (Indian dd/mm order) */
  function guessDate(text) {
    const today = U.today();
    const now = new Date();
    const found = [];
    const add = (y, m, d) => {
      if (m < 0 || m > 11 || d < 1 || d > 31) return;
      if (y === null) { y = now.getFullYear(); if (U.iso(new Date(y, m, d)) < today) y++; }
      if (y < 100) y += 2000;
      const iso = U.iso(new Date(y, m, d));
      const n = U.daysBetween(today, iso);
      if (n >= 0 && n <= 240) found.push(iso);
    };
    let m;
    const re1 = /\b(\d{1,2})(?:st|nd|rd|th)?\s*(?:of\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?,?\s*(\d{4})?/gi;
    while ((m = re1.exec(text))) add(m[3] ? Number(m[3]) : null, MONTHS[m[2].toLowerCase()], Number(m[1]));
    const re2 = /\b(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?/gi;
    while ((m = re2.exec(text))) add(m[3] ? Number(m[3]) : null, MONTHS[m[1].toLowerCase()], Number(m[2]));
    const re3 = /\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/g;
    while ((m = re3.exec(text))) add(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    return found.sort()[0] || "";
  }

  function normalize(fileName, o, modified) {
    const pick = (...keys) => { for (const k of keys) { if (o[k] !== undefined && o[k] !== null && o[k] !== "") return o[k]; } return ""; };
    let from = pick("from", "sender", "From");
    if (from && typeof from === "object") from = (from.emailAddress && (from.emailAddress.address || from.emailAddress.name)) || from.address || "";
    const source = /teams/i.test(String(pick("source"))) ? "teams" : "outlook";
    const strip = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    const preview = strip(pick("preview", "bodyPreview", "body")).replace(/\s+/g, " ").trim().slice(0, 600);
    const subject = strip(pick("subject", "Subject")).trim() || (source === "teams" ? (preview.slice(0, 80) || "Teams message") : "(no subject)");
    const received = String(pick("received", "receivedDateTime", "date") || new Date(modified).toISOString());
    const importance = String(pick("importance", "Importance") || "normal").toLowerCase();
    const text = subject + " " + preview;
    const tags = KEYWORDS.filter(([, re]) => re.test(text)).map(([k]) => k);
    const fromIISc = /iisc\.(ac|ernet)\.in/i.test(String(from));
    return {
      id: fileName, source, subject, from: String(from), preview, received, importance, tags, fromIISc,
      msgId: String(pick("id", "messageId") || ""), link: String(pick("link", "webLink") || ""),
      important: importance === "high" || tags.length > 0,
      due: guessDate(text),
    };
  }

  const IB = (App.inbox = {
    supported: typeof window.showDirectoryPicker === "function",
    dir: null,
    status: "off", // off | on | paused | unsupported
    error: "",
    syncing: false,
    async init() {
      if (!this.supported) { this.status = "unsupported"; return; }
      try {
        this.dir = await App.idb.get("inboxDir");
        if (this.dir) {
          const p = await this.dir.queryPermission({ mode: "read" });
          this.status = p === "granted" ? "on" : "paused";
        }
      } catch (e) { console.warn("Inbox init", e); }
      if (this.status === "on") this.sync(true);
      setInterval(() => { if (this.status === "on" && !document.hidden) this.sync(true); }, 120000);
      App.refreshShell();
    },
    async choose() {
      try {
        const dir = await window.showDirectoryPicker({ id: "study-hub-inbox", mode: "read" });
        this.dir = dir;
        await App.idb.set("inboxDir", dir);
        this.status = "on";
        await this.sync(false);
      } catch (e) {
        if (e.name !== "AbortError") ui.toast("Couldn't open that folder: " + e.message, "danger", 5000);
      }
      App.refresh();
    },
    async reconnect() {
      if (!this.dir) return this.choose();
      try {
        const p = await this.dir.requestPermission({ mode: "read" });
        this.status = p === "granted" ? "on" : "paused";
        if (this.status === "on") await this.sync(false);
      } catch (e) { ui.toast(e.message, "danger"); }
      App.refresh();
    },
    async disconnect() {
      try { await App.idb.del("inboxDir"); } catch (e) { /* ignore */ }
      this.dir = null;
      this.status = this.supported ? "off" : "unsupported";
      App.refresh();
      App.refreshShell();
    },
    /* read one flow file (a File object) into an inbox item, or null */
    async readFile(f) {
      if (!f || !/\.json$/i.test(f.name) || f.size > 300000) return null;
      try {
        let o = JSON.parse((await f.text()).replace(/^﻿/, ""));
        if (typeof o === "string") o = JSON.parse(o);
        return o && typeof o === "object" ? normalize(f.name, o, f.lastModified) : null;
      } catch (e) { return null; /* skip unreadable or half-synced files */ }
    },
    /* store items; replace = the folder is the full truth, otherwise merge (phone imports) */
    ingest(items, { replace, silent }) {
      const st = S();
      const old = st.inbox.items || [];
      const before = new Set(old.map((m) => m.id));
      if (!replace) {
        const byId = new Map(old.map((m) => [m.id, m]));
        items.forEach((m) => byId.set(m.id, m));
        items = [...byId.values()];
      }
      items.sort((a, b) => (a.received < b.received ? 1 : -1));
      const fresh = items.filter((m) => m.important && !before.has(m.id));
      const added = items.filter((m) => !before.has(m.id)).length;
      st.inbox.items = items.slice(0, 400);
      st.inbox.lastSync = new Date().toISOString();
      App.store.save();
      this.error = "";
      if (fresh.length && before.size) ui.toast(`📬 ${fresh.length} new important email${fresh.length === 1 ? "" : "s"}: ${fresh[0].subject.slice(0, 60)}`, "success", 6000);
      else if (!silent) ui.toast(replace ? `Inbox synced · ${items.length} email${items.length === 1 ? "" : "s"}` : `Imported · ${added} new email${added === 1 ? "" : "s"}`, "success", 2200);
      App.refreshShell();
      if (App.current && (App.current.page === "inbox" || App.current.page === "dashboard") && !document.querySelector(".modal-backdrop")) App.refresh();
    },
    /* phones and tablets can't watch a folder: pick the flow's .json files by hand
       (from the OneDrive app → Claude things → Study app → inbox) */
    importFiles() {
      const input = document.createElement("input");
      input.type = "file";
      input.multiple = true;
      input.accept = ".json,application/json";
      input.onchange = async () => {
        const files = [...(input.files || [])];
        if (!files.length) return;
        const items = (await Promise.all(files.map((f) => this.readFile(f)))).filter(Boolean);
        if (!items.length) { ui.toast("Those files aren't emails from the Study Hub flows.", "danger", 5000); return; }
        this.ingest(items, { replace: false, silent: false });
      };
      input.click();
    },
    async sync(silent) {
      if (this.status !== "on" || !this.dir || this.syncing) return;
      this.syncing = true;
      try {
        const items = [];
        for await (const [name, h] of this.dir.entries()) {
          if (h.kind !== "file" || !/\.json$/i.test(name)) continue;
          try {
            const m = await this.readFile(await h.getFile());
            if (m) items.push(m);
          } catch (e) { /* skip */ }
        }
        this.ingest(items, { replace: true, silent });
      } catch (e) {
        console.warn("Inbox sync failed", e);
        this.error = e.message;
        if (e.name === "NotAllowedError" || e.name === "SecurityError") this.status = "paused";
        else if (e.name === "NotFoundError") this.status = "paused";
        App.refreshShell();
      } finally {
        this.syncing = false;
      }
    },
    stateOf(id) { return S().inbox.state[id] || {}; },
    setState(id, patch) { const st = S(); st.inbox.state[id] = Object.assign({}, st.inbox.state[id] || {}, patch); },
    newImportant() { return (S().inbox.items || []).filter((m) => m.important && !this.stateOf(m.id).status); },
    outlookLink(m) {
      if (m.link) return m.link;
      if (m.source === "teams") return "https://teams.microsoft.com/";
      if (m.msgId) return "https://outlook.office.com/mail/deeplink/read/" + encodeURIComponent(m.msgId);
      return "https://outlook.office.com/mail/inbox";
    },
    normalize, guessDate,
  });

  /* ---------- page ---------- */
  const COMPOSE = `{
  "subject": "@{triggerOutputs()?['body/subject']}",
  "from": "@{triggerOutputs()?['body/from']}",
  "received": "@{triggerOutputs()?['body/receivedDateTime']}",
  "importance": "@{triggerOutputs()?['body/importance']}",
  "preview": "@{triggerOutputs()?['body/bodyPreview']}",
  "id": "@{triggerOutputs()?['body/id']}"
}`;
  const FILENAME = `concat(formatDateTime(utcNow(),'yyyyMMdd-HHmmss'),'-',rand(1000,9999),'.json')`;

  function setupGuide(open) {
    return `<details class="card" ${open ? "open" : ""}>
      <summary class="card-title" style="cursor:pointer">${ui.icon("sliders")} One-time setup: connect your IISc Outlook (about 10 minutes)</summary>
      <div class="md small mt-2">
        <p>Your IISc email is a Microsoft 365 account, and Microsoft 365 includes <b>Power Automate</b>. A small flow there copies each new email's subject, sender, date and preview into a file in the <code>inbox</code> folder of this app. OneDrive syncs it here, and this page reads it. Your password never touches the app.</p>
        <ol>
          <li>Open <a href="https://make.powerautomate.com" target="_blank" rel="noopener noreferrer">make.powerautomate.com</a> and sign in with your <b>@iisc.ac.in</b> account.</li>
          <li><b>Create → Automated cloud flow</b>. Name it <i>Study Hub – college mail</i>, choose the trigger <b>When a new email arrives (V3)</b> (Office 365 Outlook), then <b>Create</b>. Leave the folder as <b>Inbox</b>.</li>
          <li>Add an action <b>Compose</b> (Data Operation). Paste this into <b>Inputs</b>:</li>
        </ol>
      </div>
      <div class="row between mt-1"><span class="tiny muted">Compose → Inputs</span><button class="btn sm" data-act="copyText" data-copy-from="#ib-compose">${ui.icon("copy", 13)} Copy</button></div>
      <textarea id="ib-compose" rows="8" readonly style="font-family:var(--mono);font-size:12px">${esc(COMPOSE)}</textarea>
      <div class="md small mt-2"><ol start="4">
        <li>Add an action <b>Create file</b> (OneDrive for Business):
          <ul>
            <li><b>Folder Path</b>: <code>/Claude things/Study app/inbox</code></li>
            <li><b>File Name</b>: click the <i>fx</i> (expression) button and paste the expression below</li>
            <li><b>File Content</b>: choose <b>Outputs</b> of the Compose step</li>
          </ul></li>
      </ol></div>
      <div class="row between mt-1"><span class="tiny muted">File Name expression</span><button class="btn sm" data-act="copyText" data-copy-from="#ib-filename">${ui.icon("copy", 13)} Copy</button></div>
      <input type="text" id="ib-filename" readonly value="${esc(FILENAME)}" style="font-family:var(--mono);font-size:12px">
      <div class="md small mt-2"><ol start="5">
        <li><b>Save</b> the flow, then send yourself a test email. Within a minute or two a <code>.json</code> file appears in the <code>Study app\\inbox</code> folder on your laptop.</li>
        <li>Back here, press <b>Choose inbox folder</b> and pick that <code>inbox</code> folder. The app then checks it every 2 minutes while it's open.</li>
      </ol>
      <p class="muted">Optional: to keep only IISc mail, add a <b>Condition</b> before Compose: <i>From</i> contains <code>iisc.ac.in</code>. The files only hold a short preview, and you can delete old ones from the folder at any time.</p></div>
    </details>`;
  }

  function filters() { return Object.assign({ view: "important", q: "" }, S().ui.inbox || {}); }
  function listHTML() {
    const f = filters();
    const q = f.q.toLowerCase();
    const items = (S().inbox.items || []).filter((m) => {
      const s = IB.stateOf(m.id);
      if (s.status === "hidden" && f.view !== "hidden") return false;
      if (f.view === "important" && (!m.important || s.status === "done")) return false;
      if (f.view === "all" && s.status === "done") return false;
      if (f.view === "done" && s.status !== "done") return false;
      if (f.view === "hidden" && s.status !== "hidden") return false;
      return !q || (m.subject + " " + m.from + " " + m.preview).toLowerCase().includes(q);
    });
    if (!items.length) return `<div class="card">${ui.empty("mail", (S().inbox.items || []).length ? "Nothing here" : "No emails yet", (S().inbox.items || []).length ? "Try another filter." : "Once the Power Automate flow runs and you've chosen the inbox folder, emails appear here.")}</div>`;
    return `<div class="card pad-0"><div class="list">${items.slice(0, 150).map((m) => {
      const s = IB.stateOf(m.id);
      const isNew = !s.status;
      const when = m.received ? new Date(m.received) : null;
      return `<div class="list-item top" style="padding:12px 16px;align-items:flex-start">
        <span style="margin-top:3px;color:${m.important ? "var(--warn)" : "var(--border-strong)"}">${ui.icon(m.important ? "star" : "mail", 16)}</span>
        <div class="grow" style="min-width:0">
          <div class="row between nowrap"><span class="truncate" style="font-weight:${isNew ? 700 : 500}">${esc(m.subject)}</span><span class="tiny muted nowrap">${when && !isNaN(when) ? esc(U.rel(U.iso(when))) + " · " + when.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : ""}</span></div>
          <div class="li-meta">${m.source === "teams" ? `<span class="badge accent">Teams</span>` : ""}<span class="truncate" style="max-width:280px">${esc(m.from)}</span>${m.fromIISc ? `<span class="badge info">IISc</span>` : ""}${m.importance === "high" ? `<span class="badge danger">high importance</span>` : ""}${m.tags.map((t) => `<span class="badge warn">${esc(t)}</span>`).join("")}${m.due ? `<span class="badge accent">${ui.icon("calendar", 11)} mentions ${U.fmtShort(m.due)}</span>` : ""}${s.taskId ? `<span class="badge success">task added</span>` : ""}</div>
          <div class="small muted mt-1" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(m.preview)}</div>
          <div class="row mt-1" style="gap:6px">
            <button class="btn sm" data-act="mailTask" data-id="${esc(m.id)}">${ui.icon("plus", 13)} Add as task</button>
            <a class="btn sm ghost" href="${esc(IB.outlookLink(m))}" target="_blank" rel="noopener noreferrer" data-act="mailOpen" data-id="${esc(m.id)}">Open in ${m.source === "teams" ? "Teams" : "Outlook"} ${ui.icon("external", 12)}</a>
            ${s.status === "done" ? `<button class="btn sm ghost" data-act="mailState" data-id="${esc(m.id)}" data-status="">Undo</button>` : `<button class="btn sm ghost" data-act="mailState" data-id="${esc(m.id)}" data-status="done">${ui.icon("check", 13)} Done</button>`}
            ${s.status === "hidden" ? `<button class="btn sm ghost" data-act="mailState" data-id="${esc(m.id)}" data-status="">Unhide</button>` : `<button class="btn sm ghost" data-act="mailState" data-id="${esc(m.id)}" data-status="hidden" title="Hide this email">${ui.icon("x", 13)}</button>`}
          </div>
        </div></div>`;
    }).join("")}</div></div>`;
  }

  function statusCard() {
    const st = S();
    if (IB.status === "unsupported") {
      const last = st.inbox.lastSync ? ` <span class="muted">Last updated ${esc(new Date(st.inbox.lastSync).toLocaleString([], { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }))}.</span>` : "";
      return `<div class="callout mb-2">${ui.icon("mail")}<div class="grow"><b>On a phone or tablet</b> the app can't watch the inbox folder by itself. Tap <b>Import email files</b> and pick the new files from <b>OneDrive → Claude things → Study app → inbox</b> (you can select many at once). Restoring a backup from your laptop also brings its inbox along.${last}
        <div class="row mt-1"><button class="btn sm primary" data-act="mailImport">${ui.icon("upload", 13)} Import email files</button></div></div></div>`;
    }
    const last = st.inbox.lastSync ? `Last checked ${new Date(st.inbox.lastSync).toLocaleString([], { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}` : "Not synced yet";
    if (IB.status === "on") return `<div class="callout success mb-2">${ui.icon("check-circle")}<div class="grow"><b>Connected</b> to the folder <code>${esc(IB.dir ? IB.dir.name : "inbox")}</code>. Checking every 2 minutes while the app is open. <span class="muted">${esc(last)}</span>${IB.error ? `<div class="tiny fail">${esc(IB.error)}</div>` : ""}
      <div class="row mt-1"><button class="btn sm primary" data-act="mailSync">${ui.icon("refresh", 13)} Check now</button><button class="btn sm ghost" data-act="mailChoose">Change folder</button><button class="btn sm ghost" data-act="mailOff">Disconnect</button></div></div></div>`;
    if (IB.status === "paused") return `<div class="callout warn mb-2">${ui.icon("alert")}<div class="grow"><b>Paused.</b> After the browser restarts, it needs your OK once to read the inbox folder again. <span class="muted">${esc(last)}</span>
      <div class="row mt-1"><button class="btn sm primary" data-act="mailReconnect">Reconnect</button><button class="btn sm ghost" data-act="mailOff">Disconnect</button></div></div></div>`;
    return `<div class="callout mb-2">${ui.icon("mail")}<div class="grow"><b>Not connected yet.</b> Do the one-time setup below, then pick the <code>inbox</code> folder inside the Study app folder.
      <div class="row mt-1"><button class="btn sm primary" data-act="mailChoose">${ui.icon("folder", 13)} Choose inbox folder</button></div></div></div>`;
  }

  App.pages.inbox = {
    title: "College inbox",
    render() {
      const f = filters();
      const items = S().inbox.items || [];
      const counts = { important: items.filter((m) => m.important && IB.stateOf(m.id).status !== "done" && IB.stateOf(m.id).status !== "hidden").length };
      const chip = (v, label) => `<button class="chip ${f.view === v ? "active" : ""}" data-act="mailView" data-view="${v}">${label}</button>`;
      return `<div class="page-head"><div><h1>College inbox</h1><p>Important emails from your IISc Outlook, turned into tasks in one click.</p></div></div>
        ${statusCard()}
        <div class="row mb-2">
          <div class="chips">${chip("important", `Important${counts.important ? " · " + counts.important : ""}`)}${chip("all", "All")}${chip("done", "Done")}${chip("hidden", "Hidden")}</div>
          <div class="search-box grow" style="min-width:200px">${ui.icon("search", 15)}<input type="search" value="${esc(f.q)}" data-input="mailSearch" placeholder="Search subject, sender, text…"></div>
        </div>
        <div id="mail-list">${listHTML()}</div>
        <div class="mt-3">${setupGuide(!items.length)}</div>
        <p class="tiny muted mt-2">“Important” means marked high-importance in Outlook, or mentions exams, assignments, deadlines, registration, schedule changes or opportunities. Dates in an email are suggested as the task's due date.</p>`;
    },
    actions: {
      mailChoose() { IB.choose(); },
      mailReconnect() { IB.reconnect(); },
      mailOff() { IB.disconnect(); },
      mailSync() { IB.sync(false); },
      mailImport() { IB.importFiles(); },
      mailView(el) { App.store.update((st) => { st.ui.inbox = { ...filters(), view: el.dataset.view }; }); },
      mailSearch(el) {
        S().ui.inbox = { ...filters(), q: el.value };
        const box = document.getElementById("mail-list");
        if (box) box.innerHTML = listHTML();
      },
      mailState(el) { App.store.update(() => IB.setState(el.dataset.id, { status: el.dataset.status || null })); },
      mailOpen(el) {
        // follow the link normally, and mark the email as read
        if (!IB.stateOf(el.dataset.id).status) { IB.setState(el.dataset.id, { status: "read" }); App.store.save(); setTimeout(() => { App.refresh(); App.refreshShell(); }, 300); }
        window.open(el.getAttribute("href"), "_blank", "noopener");
      },
      async mailTask(el) {
        const m = (S().inbox.items || []).find((x) => x.id === el.dataset.id);
        if (!m) return;
        const type = m.tags.includes("exam") ? "exam" : m.tags.includes("assignment") ? "assignment" : m.tags.includes("opportunity") || m.tags.includes("registration") ? "application" : "other";
        const t = await D.openTaskForm(null, { title: m.subject.slice(0, 140), due: m.due || "", type, priority: m.importance === "high" ? 1 : 2, notes: `From: ${m.from}\n${m.preview}` });
        if (t) App.store.update(() => IB.setState(m.id, { status: "done", taskId: t.id }));
      },
    },
  };
})();
