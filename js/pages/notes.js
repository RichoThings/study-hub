/* Notes (Markdown + LaTeX maths, per course) and flashcards with spaced repetition (SM-2 style). */
(function () {
  "use strict";
  const App = window.App, U = App.util, ui = App.ui;
  const esc = U.esc;
  const S = () => App.store.state;
  let session = null; // flashcard review session

  /* ---------- notes ---------- */
  App.newNote = function (course) {
    const n = { id: U.uid("note"), title: "", course: course ? U.normCode(course) : "", body: "", pinned: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    App.store.update((st) => { st.notes.push(n); }, { render: false });
    App.go("notes", n.id);
  };
  function noteFilter() { return Object.assign({ q: "", course: "" }, S().ui.notes || {}); }
  function noteList(activeId) {
    const f = noteFilter();
    const q = f.q.toLowerCase();
    const list = U.sortBy(S().notes.filter((n) => (!f.course || n.course === f.course) && (!q || (n.title + " " + n.body).toLowerCase().includes(q))), (n) => (n.pinned ? "0" : "1") + (9e15 - new Date(n.updatedAt).getTime()));
    if (!list.length) return `<p class="small muted" style="padding:8px">No notes${f.q || f.course ? " match" : " yet"}.</p>`;
    return list.map((n) => `<a class="note-item ${n.id === activeId ? "active" : ""}" href="${App.link("notes", n.id)}" style="display:block;color:inherit;text-decoration:none">
      <div class="row between nowrap"><span class="strong truncate">${n.pinned ? "📌 " : ""}${esc(n.title || "Untitled note")}</span>${n.course ? ui.courseChip(n.course, false) : ""}</div>
      <div class="tiny muted truncate">${esc(n.body.replace(/[#*`$>\-]/g, "").slice(0, 80)) || "Empty"}</div>
      <div class="tiny muted">${U.rel(n.updatedAt.slice(0, 10))}</div></a>`).join("");
  }
  function notesTab(id) {
    const st = S();
    const note = st.notes.find((n) => n.id === id) || null;
    const f = noteFilter();
    const courses = U.uniq(st.notes.map((n) => n.course).filter(Boolean)).sort();
    return `<div class="notes-layout">
      <div class="card" style="padding:10px">
        <button class="btn primary" style="width:100%" data-act="newNote">${ui.icon("plus", 16)} New note</button>
        <div class="search-box mt-2">${ui.icon("search", 15)}<input type="search" value="${esc(f.q)}" data-input="noteSearch" placeholder="Search notes"></div>
        <select class="mt-1" data-change="noteCourse" aria-label="Filter by course"><option value="">All courses</option>${courses.map((c) => `<option ${c === f.course ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <div id="note-list" class="stack tight mt-2" style="max-height:62vh;overflow:auto">${noteList(id)}</div>
      </div>
      <div>${note ? `
        <div class="card">
          <div class="row mb-2">
            <input type="text" id="note-title" value="${esc(note.title)}" placeholder="Title" data-input="noteTitle" data-id="${note.id}" style="flex:2 1 220px;font-size:1.05rem;font-weight:600">
            <input type="text" value="${esc(note.course)}" list="dl-courses" placeholder="Course" data-change="noteSetCourse" data-id="${note.id}" style="flex:1 1 110px">
            <button class="icon-btn" data-act="notePin" data-id="${note.id}" title="${note.pinned ? "Unpin" : "Pin to top"}">${ui.icon("star", 17)}</button>
            <button class="icon-btn" data-act="noteExport" data-id="${note.id}" title="Download as Markdown">${ui.icon("download", 17)}</button>
            <button class="icon-btn danger" data-act="noteDelete" data-id="${note.id}" title="Delete note">${ui.icon("trash", 17)}</button>
          </div>
          <div class="note-editor">
            <textarea id="note-body" data-input="noteBody" data-id="${note.id}" placeholder="Write in Markdown. Maths with LaTeX: $E = mc^2$ inline, or $$\\int_0^1 x^2\\,dx$$ on its own line.\n\n# Heading\n- bullet\n**bold**, *italic*, \`code\`">${esc(note.body)}</textarea>
            <div class="note-preview md" id="note-preview">${App.md(note.body) || `<p class="muted">Preview appears here.</p>`}</div>
          </div>
          <p class="tiny muted mt-1 mb-0">Saved automatically · Markdown + LaTeX maths (KaTeX loads from the internet the first time).</p>
        </div>` : `<div class="card">${ui.empty("file-text", st.notes.length ? "Pick a note" : "Your notes live here", "Lecture notes, summaries, formula sheets — with LaTeX maths. Tag them with a course so they show up on the course page.", `<button class="btn primary" data-act="newNote">${ui.icon("plus", 16)} New note</button>`)}</div>`}
      </div></div>`;
  }

  /* ---------- flashcards ---------- */
  function schedule(card, q) {
    const today = U.today();
    card.ease = card.ease || 2.5;
    card.reps = card.reps || 0;
    card.interval = card.interval || 0;
    if (q === 0) {
      card.reps = 0; card.interval = 0; card.due = today; card.lapses = (card.lapses || 0) + 1;
      card.ease = Math.max(1.3, card.ease - 0.2);
    } else {
      if (card.reps === 0) card.interval = q === 3 ? 3 : 1;
      else if (card.reps === 1) card.interval = q === 1 ? 2 : q === 3 ? 7 : 4;
      else card.interval = Math.max(card.interval + 1, Math.round(card.interval * (q === 1 ? 1.2 : q === 3 ? card.ease * 1.3 : card.ease)));
      card.ease = Math.max(1.3, card.ease + (q === 1 ? -0.15 : q === 3 ? 0.15 : 0));
      card.reps += 1;
      card.due = U.addDays(today, card.interval);
    }
    card.lastReview = today;
  }
  const deckName = (d) => d || "General";
  function cardsTab() {
    const st = S(), today = U.today();
    if (session) return reviewView();
    const decks = U.groupBy(st.cards, (c) => c.deck || "");
    const names = Object.keys(decks).sort();
    const dueAll = st.cards.filter((c) => !c.due || c.due <= today).length;
    const openDeck = (st.ui.cards && st.ui.cards.deck) ?? null;
    return `
      <div class="row between mb-2"><p class="muted mb-0">Flashcards for definitions, formulas, reactions, pathways. Review the due ones daily — a few minutes is enough.</p>
        <div class="row"><button class="btn" data-act="importCards">${ui.icon("upload", 15)} Import</button><button class="btn primary" data-act="addCard">${ui.icon("plus", 16)} New card</button></div></div>
      ${st.cards.length ? `<div class="card mb-2 row between"><div><div class="strong">${dueAll} card${dueAll === 1 ? "" : "s"} due today</div><div class="small muted">${st.cards.length} cards in ${names.length} deck${names.length === 1 ? "" : "s"}</div></div>
        <button class="btn primary" data-act="startReview" data-deck="*" ${dueAll ? "" : "disabled"}>${ui.icon("play", 16)} Review all due</button></div>
        <div class="grid auto">${names.map((d) => {
          const list = decks[d];
          const due = list.filter((c) => !c.due || c.due <= today).length;
          return `<div class="card"><div class="row between"><div class="strong">${d ? ui.courseChip(d, false) + " " + esc(App.data.courseTitle(d)).slice(0, 30) : "General"}</div><span class="badge ${due ? "accent" : ""}">${due} due</span></div>
            <div class="small muted mt-1">${list.length} card${list.length === 1 ? "" : "s"} · ${list.filter((c) => (c.interval || 0) >= 21).length} mature</div>
            <div class="row mt-2"><button class="btn sm primary" data-act="startReview" data-deck="${esc(d)}" ${due ? "" : "disabled"}>Review</button><button class="btn sm" data-act="showDeck" data-deck="${esc(d)}">${openDeck === d ? "Hide" : "Browse"}</button><button class="btn sm ghost" data-act="addCard" data-deck="${esc(d)}">${ui.icon("plus", 13)} Card</button></div></div>`;
        }).join("")}</div>
        ${openDeck !== null && decks[openDeck] ? `<div class="card mt-3"><div class="card-title mb-1">${esc(deckName(openDeck))} · all cards</div><div class="list">${decks[openDeck].map((c) => `<div class="list-item"><div class="grow small" style="min-width:0"><div class="truncate"><b>Q:</b> ${esc(c.front)}</div><div class="truncate muted"><b>A:</b> ${esc(c.back)}</div></div><span class="tiny muted nowrap">${c.due && c.due > today ? "next " + U.rel(c.due) : "due"}</span><button class="icon-btn sm" data-act="editCard" data-id="${c.id}">${ui.icon("edit", 14)}</button></div>`).join("")}</div></div>` : ""}` :
        `<div class="card">${ui.empty("layers", "No flashcards yet", "Make 5–10 cards after each lecture for terms and formulas. Maths works too, e.g. $\\frac{d}{dx}\\sin x = \\cos x$.", `<button class="btn primary" data-act="addCard">${ui.icon("plus", 16)} New card</button>`)}</div>`}`;
  }
  function reviewView() {
    const st = S();
    const id = session.queue[0];
    const card = st.cards.find((c) => c.id === id);
    if (!card) {
      const n = session.reviewed;
      session = null;
      return `<div class="card center" style="padding:40px">${ui.icon("check-circle", 40)}<h2 class="mt-2">Session complete</h2><p class="muted">${n} review${n === 1 ? "" : "s"} done. See you tomorrow!</p><button class="btn primary" data-act="endReview">Back to decks</button></div>`;
    }
    return `<div style="max-width:720px;margin:0 auto">
      <div class="row between mb-2"><span class="small muted">${esc(deckName(card.deck))} · ${session.queue.length} left · ${session.reviewed} done</span><button class="btn sm ghost" data-act="endReview">End session</button></div>
      <div class="flashcard"><div class="md" id="fc-front">${App.md(card.front)}</div></div>
      ${session.show ? `<div class="flashcard mt-2" style="background:var(--surface-2)"><div class="md" id="fc-back">${App.md(card.back)}</div></div>
        <div class="row mt-3" style="justify-content:center">
          <button class="btn lg danger" data-act="rate" data-q="0">Again</button><button class="btn lg" data-act="rate" data-q="1">Hard</button><button class="btn lg primary" data-act="rate" data-q="2">Good</button><button class="btn lg success" data-act="rate" data-q="3">Easy</button></div>
        <p class="tiny muted center mt-1">Keys: 1 Again · 2 Hard · 3 Good · 4 Easy</p>` :
        `<div class="row mt-3" style="justify-content:center"><button class="btn lg primary" data-act="flip">Show answer <kbd>Space</kbd></button></div>`}
    </div>`;
  }
  async function cardForm(card, deck) {
    const c = card || { deck: deck || "" };
    const v = await ui.form({
      title: card ? "Edit flashcard" : "New flashcard",
      wide: true,
      fields: [
        { name: "deck", label: "Deck (course code, or blank for General)", type: "course", value: c.deck || "", full: true },
        { name: "front", label: "Front (question)", type: "textarea", rows: 3, value: c.front || "", required: true, full: true },
        { name: "back", label: "Back (answer) — Markdown & $maths$ work", type: "textarea", rows: 4, value: c.back || "", required: true, full: true },
        ...(card ? [] : [{ name: "another", label: "Add another after saving", type: "checkbox", value: true, full: true }]),
      ],
      extraActions: card ? [{ label: "Delete", kind: "danger", icon: "trash", style: "margin-right:auto", onClick: () => App.store.update((st) => { st.cards = st.cards.filter((x) => x.id !== card.id); }) }] : [],
    });
    if (!v) return;
    App.store.update((st) => {
      const data = { deck: U.normCode(v.deck), front: v.front.trim(), back: v.back.trim() };
      if (card) Object.assign(st.cards.find((x) => x.id === card.id), data);
      else st.cards.push({ id: U.uid("card"), ...data, due: U.today(), ease: 2.5, reps: 0, interval: 0, createdAt: U.today() });
    });
    if (!card && v.another) cardForm(null, U.normCode(v.deck));
  }

  function onKey(e) {
    if (!session || document.querySelector(".modal-backdrop")) return;
    if (/input|textarea|select/i.test(e.target.tagName)) return;
    if (e.code === "Space" && !session.show) { e.preventDefault(); App.pages.notes.actions.flip(); }
    else if (session.show && ["1", "2", "3", "4"].includes(e.key)) { e.preventDefault(); App.pages.notes.actions.rate({ dataset: { q: String(Number(e.key) - 1) } }); }
  }

  const saveBody = U.debounce(() => App.store.save(), 400);

  App.pages.notes = {
    title: "Notes & flashcards",
    render(params) {
      const tab = params[0] === "cards" ? "cards" : "notes";
      const st = S();
      const due = st.cards.filter((c) => !c.due || c.due <= U.today()).length;
      return `<div class="page-head"><div><h1>Notes & flashcards</h1><p>Course notes with maths, and flashcards that schedule themselves.</p></div></div>
        ${ui.tabs([{ id: "notes", label: "Notes", icon: "file-text", count: st.notes.length }, { id: "cards", label: "Flashcards", icon: "layers", count: due }], tab, "notesTab")}
        ${tab === "cards" ? cardsTab() : notesTab(params[0])}`;
    },
    mount() {
      const pv = document.getElementById("note-preview");
      if (pv) App.renderMath(pv);
      ["fc-front", "fc-back"].forEach((id) => { const el = document.getElementById(id); if (el) App.renderMath(el); });
      document.addEventListener("keydown", onKey);
    },
    unmount() { document.removeEventListener("keydown", onKey); },
    actions: {
      notesTab(el) { session = null; App.go("notes", el.dataset.tab === "cards" ? "cards" : ""); },
      newNote() { App.newNote(noteFilter().course); },
      noteSearch(el) {
        S().ui.notes = { ...noteFilter(), q: el.value };
        const box = document.getElementById("note-list");
        if (box) box.innerHTML = noteList(App.current.params[0]);
      },
      noteCourse(el) { App.store.update((st) => { st.ui.notes = { ...noteFilter(), course: el.value }; }); },
      noteTitle(el) {
        const n = S().notes.find((x) => x.id === el.dataset.id);
        if (!n) return;
        n.title = el.value;
        n.updatedAt = new Date().toISOString();
        saveBody();
        const box = document.getElementById("note-list");
        if (box) box.innerHTML = noteList(n.id);
      },
      noteBody(el) {
        const n = S().notes.find((x) => x.id === el.dataset.id);
        if (!n) return;
        n.body = el.value;
        n.updatedAt = new Date().toISOString();
        saveBody();
        const pv = document.getElementById("note-preview");
        if (pv) { pv.innerHTML = App.md(n.body) || `<p class="muted">Preview appears here.</p>`; App.renderMath(pv); }
      },
      noteSetCourse(el) { App.store.update((st) => { const n = st.notes.find((x) => x.id === el.dataset.id); if (n) { n.course = U.normCode(el.value); n.updatedAt = new Date().toISOString(); } }); },
      notePin(el) { App.store.update((st) => { const n = st.notes.find((x) => x.id === el.dataset.id); if (n) n.pinned = !n.pinned; }); },
      noteExport(el) {
        const n = S().notes.find((x) => x.id === el.dataset.id);
        if (n) U.download(`${(n.title || "note").replace(/[^\w\- ]+/g, "").trim() || "note"}.md`, `# ${n.title || "Untitled"}\n\n${n.body}\n`, "text/markdown");
      },
      async noteDelete(el) {
        if (!(await ui.confirm("Delete this note? This can't be undone.", { danger: true, okLabel: "Delete" }))) return;
        App.store.update((st) => { st.notes = st.notes.filter((x) => x.id !== el.dataset.id); }, { render: false });
        App.go("notes");
      },
      addCard(el) { cardForm(null, el && el.dataset ? el.dataset.deck : ""); },
      editCard(el) { const c = S().cards.find((x) => x.id === el.dataset.id); if (c) cardForm(c); },
      showDeck(el) { App.store.update((st) => { const cur = st.ui.cards && st.ui.cards.deck; st.ui.cards = { deck: cur === el.dataset.deck ? null : el.dataset.deck }; }); },
      startReview(el) {
        const today = U.today();
        const deck = el.dataset.deck;
        const due = S().cards.filter((c) => (deck === "*" || (c.deck || "") === deck) && (!c.due || c.due <= today));
        if (!due.length) return;
        session = { queue: due.map((c) => c.id).sort(() => Math.random() - 0.5), show: false, reviewed: 0 };
        App.refresh();
      },
      flip() { if (session) { session.show = true; App.refresh(); } },
      rate(el) {
        if (!session) return;
        const q = Number(el.dataset.q);
        const id = session.queue.shift();
        App.store.update((st) => { const c = st.cards.find((x) => x.id === id); if (c) schedule(c, q); }, { render: false });
        if (q === 0) session.queue.push(id);
        session.reviewed++;
        session.show = false;
        App.refresh();
      },
      endReview() { session = null; App.refresh(); },
      async importCards() {
        const v = await ui.form({
          title: "Import flashcards",
          wide: true,
          intro: "One card per line: <code>front :: back</code> (or front and back separated by a Tab, as exported from Anki/Quizlet).",
          fields: [
            { name: "deck", label: "Deck (course code)", type: "course", value: "", full: true },
            { name: "text", label: "Cards", type: "textarea", rows: 10, value: "", full: true, placeholder: "Mitochondria :: Site of aerobic respiration (ATP synthesis)\nAvogadro's number :: 6.022 × 10^23 per mol" },
          ],
          submitLabel: "Import",
        });
        if (!v) return;
        const rows = v.text.split("\n").map((l) => l.split(/\s*::\s*|\t/)).filter((p) => p.length >= 2 && p[0].trim() && p[1].trim());
        if (!rows.length) { ui.toast("No cards found — use “front :: back” per line", "danger"); return; }
        App.store.update((st) => {
          for (const [f, ...b] of rows) st.cards.push({ id: U.uid("card"), deck: U.normCode(v.deck), front: f.trim(), back: b.join(" ").trim(), due: U.today(), ease: 2.5, reps: 0, interval: 0, createdAt: U.today() });
        });
        ui.toast(`Imported ${rows.length} cards`, "success");
      },
    },
  };
})();
