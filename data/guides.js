/* Study guide content (hand-written). Edit freely — it's plain Markdown inside JS strings. */
window.IISC_GUIDES = {
  tips: [
    "Review today's lectures today. Twenty minutes the same evening saves two hours before the exam.",
    "Close the notes and write down everything you remember from a lecture. Recall beats rereading every time.",
    "Start problem sets the day they're released. The first attempt is where the learning happens; the deadline rush is just typing.",
    "Stuck on a problem for 25 minutes? Write down exactly where you're stuck, then ask a friend, TA or professor.",
    "For every definition in Analysis or Linear Algebra, find one example and one non-example.",
    "Sleep is when memories consolidate. An all-nighter before an exam costs more than it gains.",
    "Plan tomorrow in 5 minutes tonight: top 3 tasks, in order. Decide once, then just execute.",
    "Phone in another room during focus blocks. Willpower is a bad strategy; distance is a good one.",
    "Mix problem types when you practise (interleaving). It feels harder and works better.",
    "Explain a concept out loud as if teaching a first-year friend. Where you stumble is what you don't know yet.",
    "Keep an 'error log': every mistake you made in a quiz or problem set, and the fix. Read it before exams.",
    "Office hours are underused. Professors at IISc usually enjoy questions from curious undergrads.",
    "Do past papers under timed conditions at least twice before every end-sem.",
    "Physics problem? Draw the diagram first, check units at every step, test limiting cases at the end.",
    "Biology terms pile up fast. Make 10 flashcards after each lecture and review them for 5 minutes a day.",
    "Code a little every day. 30 focused minutes daily beats a 5-hour weekend binge.",
    "Read one research abstract a day in a field you like. In a year, that's 365 ideas.",
    "A 10-minute walk between study blocks resets attention better than scrolling.",
    "When you finish a chapter, write a one-page summary from memory. That page becomes your revision sheet.",
    "Big assignment? Break it into tasks under 1 hour each and put them in the planner.",
    "Study with friends for problem-solving, alone for first learning. Both matter.",
    "Track your hours honestly. What gets measured gets managed.",
    "The best time to email a professor about a summer project is 4–6 months before summer.",
    "Your CV starts now: note every project, course project, talk, award and workshop as it happens.",
    "Hard subject first, when your energy is highest. Admin and easy tasks after dinner.",
    "Before a lecture, skim the topic for 10 minutes. You'll understand twice as much in class.",
    "Don't just highlight. Turn each highlighted line into a question you can answer later.",
    "Start each week by looking at all deadlines for the next 14 days.",
    "Learn LaTeX early. Lab reports, assignments and your thesis will all thank you.",
    "Exercise is a study tool: 30 minutes of sport improves focus for hours afterwards.",
    "If you missed a class, get the notes within 48 hours, while it's still fixable.",
    "Re-derive the key formulas instead of memorising them. Derivations survive exam stress.",
    "When you feel overwhelmed, write every pending task on paper. The list is always shorter than the feeling.",
    "Keep weekends for one long deep-work block, and genuine rest. Both are part of the plan.",
    "Ask seniors which courses, professors and electives suit your goals. Their two minutes can save you a semester.",
    "Use Git for every coding project, even small ones. Future-you will want the history.",
    "Celebrate small wins: a solved problem, a clean proof, a working program.",
    "A wrong answer you understand is worth more than a right answer you copied.",
    "Revise in the morning what you learned yesterday; it doubles retention for almost no time.",
    "Read the textbook, not just the slides. Slides are an outline; the book is the course.",
  ],

  routines: [
    {
      id: "class-day",
      name: "Class day (Mon–Fri)",
      note: "Adjust times to your real timetable. The idea: review early, classes, sport in the evening, two deep-work blocks at night.",
      rows: [
        ["06:30", "Wake up, water, 15–20 min walk or stretching"],
        ["07:00", "Spaced review: 30 min recalling yesterday's lectures (closed book), then check notes"],
        ["07:40", "Breakfast"],
        ["08:00–13:00", "Classes. In gaps: 10-min recap of the lecture you just had"],
        ["13:00", "Lunch + 20-min rest"],
        ["14:00–17:00", "Labs / tutorials, or Block 1: problem set for today's hardest course"],
        ["17:00–18:30", "Sport, gym or a walk. Non-negotiable"],
        ["18:30", "Snack, call home, free time"],
        ["19:00–20:30", "Block 2 (deep work): review today's lectures + practice problems"],
        ["20:30", "Dinner"],
        ["21:15–22:30", "Block 3: assignments / reading ahead / coding practice"],
        ["22:30", "Plan tomorrow (5 min), light reading, screens off"],
        ["23:00", "Sleep (7–8 hours)"],
      ],
    },
    {
      id: "weekend",
      name: "Weekend",
      note: "One long focused morning, a weekly review, real rest. Sunday evening sets up the week.",
      rows: [
        ["07:30", "Wake up, breakfast"],
        ["08:30–11:30", "Long deep-work block: weekly problem set or assignment"],
        ["11:30–13:00", "Laundry, errands, room"],
        ["14:00–16:00", "Weekly revision: active recall across every course, update flashcards"],
        ["16:00–18:00", "Coding practice, a project, or a club"],
        ["Evening", "Free: friends, sport, a film. Rest is part of the plan"],
        ["Sun 20:00", "Weekly review (30 min): what worked, deadlines for the next 14 days, plan next week"],
      ],
    },
    {
      id: "exam-week",
      name: "Exam week",
      note: "Protect sleep. Shift from learning to recall and timed practice.",
      rows: [
        ["06:30", "Wake up at your exam-time rhythm"],
        ["07:00–09:30", "Timed past paper or mixed problem set (exam conditions)"],
        ["09:30", "Breakfast, short walk"],
        ["10:00–13:00", "Fix weak topics found in the paper; update your error log"],
        ["13:00", "Lunch + rest"],
        ["14:00–17:00", "Second subject: recall summaries, then problems"],
        ["17:00–18:00", "Exercise / walk. Don't skip it this week"],
        ["19:00–21:30", "Flashcards + formula sheet + error log review"],
        ["22:00", "Pack for tomorrow, stop studying"],
        ["22:30", "Sleep"],
      ],
    },
    {
      id: "break",
      name: "Semester break",
      note: "A break is for recharging and for building things the semester leaves no time for.",
      rows: [
        ["Week 1", "Rest properly. Sleep, family, friends, hobbies"],
        ["Daily", "1–2 h coding (finish a track in the Coding lab)"],
        ["Daily", "45 min previewing next semester's toughest course (first 2–3 chapters)"],
        ["2× / week", "Internships: shortlist programmes, update CV, draft one email or SOP"],
        ["Weekly", "Read 2–3 research articles or popular-science pieces in a field you like"],
        ["Last week", "Set up the new timetable in the app, generate a study plan, buy books"],
      ],
    },
  ],

  sections: [
    {
      id: "core-loop",
      title: "The study loop that works",
      icon: "repeat",
      body: `IISc courses move fast and the first-year core is broad. What separates students who cope from students who thrive is usually a **system**, not hours. Here is a simple loop.

### Before class (10 min)
- Skim the section of the textbook or slides for the next lecture.
- Note 1–2 questions you want answered.

### In class
- Write ideas, not transcripts: definitions, key steps, the professor's emphasis, and anything flagged as "important for the exam".
- Mark confusing points with a **?** in the margin.

### Same day (20–40 min per lecture)
- **Close your notes and recall**: write the main ideas from memory, then check.
- Clear every **?** using the textbook or a friend, or ask in the next office hour.
- Solve 2–3 problems on the topic. Understanding is proved by solving, not reading.
- In the app: tick the topic in *Courses → your course*, and add it to **Revision** so it comes back at +1, +3, +7, +14 and +30 days.

### Weekly
- Finish problem sets early in the week and leave time for a second attempt.
- Weekend: one block of **mixed** recall across all courses.
- Sunday: the 30-minute weekly review in the Planner.

### Before exams
- Past papers under timed conditions, your error log, your one-page summaries.

### The principles behind it
- **Active recall**: retrieving information strengthens memory far more than rereading.
- **Spaced repetition**: reviewing at growing intervals beats cramming.
- **Interleaving**: mixing problem types trains you to pick the right method.
- **Elaboration**: ask "why?" and "how does this connect to …?"
- **The Feynman technique**: explain it simply; the gaps show what to relearn.`,
    },
    {
      id: "time",
      title: "Time management & planning",
      icon: "calendar",
      body: `### Three levels of planning
1. **Semester**: put every quiz, midsem, end-sem, assignment and application deadline into the Planner as soon as you hear about it.
2. **Week** (Sunday, 30 min): look 14 days ahead, choose the week's 3 big outcomes, then generate or adjust your study plan around the timetable.
3. **Day** (night before, 5 min): pick the top 3 tasks for tomorrow, in order.

### Deep-work blocks
- Work in 50-minute blocks with 10-minute breaks, or 25/5 Pomodoros if starting is hard. The Focus timer logs both.
- Do the **hardest** subject when your energy peaks (for most people, morning or early evening).
- Phone in another room, notifications off, one tab.

### How much to study?
A common rule of thumb for demanding programmes is **1.5–2 hours of self-study per lecture hour** across the week. With ~20 contact hours, that is 3–4 hours a day on weekdays plus a longer weekend block. Start with the defaults in Settings, track honestly for two weeks, then adjust.

### When you fall behind
- Don't try to catch up on everything at once. List the backlog, sort by **next deadline**, and clear one item per day alongside current work.
- Talk to your faculty advisor or professors early. Problems get much harder to fix after the midsem.`,
    },
    {
      id: "exams",
      title: "Quizzes, midsems & end-sems",
      icon: "target",
      body: `### 3 weeks before
- Collect the syllabus, past papers and all assignments. Add the exam in **Planner → Exams** with its topic list (it can import topics from the course page).
- Generate a revision schedule. It spreads topics over the days you have and keeps the last two days for full revision.

### 1–2 weeks before
- One-page summary per chapter, **from memory**, then fill gaps from your notes.
- Solve problems topic by topic, then mixed sets.
- Flashcards daily for definitions, reactions, formulas and dates.

### Last 3 days
- At least one or two **timed past papers** per course.
- Read your error log and formula sheet. No new topics the night before.
- Sleep at least 7 hours. Memory consolidation happens during sleep.

### In the exam hall
- Read the whole paper first (2–3 min). Start with the question you're most confident about.
- Budget time by marks. Stuck for more than ~5 minutes? Move on and come back.
- Show your reasoning: partial credit is real.
- Keep 10 minutes at the end to check units, signs and that you answered what was asked.

### After results
- Go through every mistake and add it to your error log.
- Look at the trend, not one grade. Ask: method, understanding, or time pressure?`,
    },
    {
      id: "subjects",
      title: "Subject-by-subject strategy",
      icon: "book-open",
      body: `### Mathematics (analysis, linear algebra, probability)
- Proof-based maths is a new language. Learn the **exact** definitions, then for each one find an example and a non-example.
- Prove theorems yourself before reading the proof; then compare.
- Do many exercises. Struggling for 30 minutes on one problem is normal.
- Classic texts: Apostol (*Calculus*), Spivak (*Calculus*), Axler (*Linear Algebra Done Right*), Strang (*Introduction to Linear Algebra*).

### Physics
- Use a problem framework: **diagram → known/unknown → principles → equations → solve symbolically → numbers → check units and limiting cases**.
- Re-derive key results (oscillator solutions, Gauss's law applications) until you can do them cold.
- Good companions: Kleppner & Kolenkow (mechanics), Purcell & Morin (E&M), Feynman Lectures (intuition), Irodov (hard practice).

### Chemistry
- Physical chemistry is applied maths: practise numericals and keep units explicit.
- Organic: understand mechanisms (electron flow) instead of memorising reactions; draw them repeatedly.
- Inorganic: build tables (periodic trends, coordination chemistry patterns) and use flashcards.

### Biology
- Start from the big picture (what problem does this process solve for the cell or organism?) before details.
- Draw pathways and processes from memory.
- Flashcards are ideal for terminology. Review them for 5 minutes daily.
- Read one short paper or review a week in a topic you like. It makes lectures come alive.

### Engineering & computing
- Work through examples by hand before coding them.
- For programming: type code, don't copy-paste. Practise daily in the **Coding lab**.

### Humanities
- Read actively: summarise each reading in 5 lines and write one question or objection.
- Essays: outline first (thesis → 3 arguments → counter-argument → conclusion).

### Labs
- Read the experiment before the lab and write the aim, principle and expected observations in your notebook.
- Record raw data immediately, with units and uncertainties. Write the report within 48 hours.`,
    },
    {
      id: "research",
      title: "Getting into research early",
      icon: "lightbulb",
      body: `The BS (Research) programme ends with a research project, and IISc is a research institute. Starting early pays off hugely.

### Year 1
- Attend departmental colloquia and seminars that sound interesting, even if you understand 30%.
- Note which professors' work excites you (faculty pages, lab websites, Google Scholar).
- Learn the tools: **LaTeX** (Overleaf), **Python**, **Git**, a reference manager (Zotero).
- Consider a summer project on campus after year 1. Email professors 3–5 months in advance (see *Internships → Toolkit*).

### How to read a paper (three passes)
1. **5–10 min**: title, abstract, figures, conclusion. What is the claim?
2. **1 hour**: introduction, methods overview, results. Mark what you don't understand.
3. **Deep**: re-derive or re-implement key parts. Only for papers that really matter to you.

### Writing to professors
- Short (≤ 150 words), specific (mention a paper or project of theirs and why it interests you), honest about your level, with your CV attached.
- Follow up once after 7–10 days if there's no reply. Busy is normal, not a rejection.

### Build a research CV over time
- Courses with grades, projects (even course projects), coding skills, workshops and schools, talks or posters, awards and scholarships.
- Keep a running list in the **CV builder** so applications take minutes, not days.`,
    },
    {
      id: "wellbeing",
      title: "Health, sleep & balance",
      icon: "coffee",
      body: `High performance is sustainable only if you are well.

- **Sleep 7–8 hours.** Consistent sleep and wake times matter more than total hours on any single night.
- **Move every day.** Sport, gym, cycling or a walk around campus. Exercise improves mood, memory and focus.
- **Eat regularly.** Skipping breakfast before morning classes hurts attention.
- **Breaks are productive.** Step away from the screen between blocks.
- **Stay connected.** Call family, make friends across programmes, join a club.
- **Know the warning signs** of burnout: constant fatigue, losing interest in things you enjoy, sleep problems, feeling hopeless. If they last more than two weeks, talk to someone you trust and reach out to the **Institute's health centre and counselling services**. Asking for help early is a strength.
- **Comparison is a trap.** Everyone at IISc was a topper somewhere. Measure your progress against your own last month.`,
    },
    {
      id: "campus",
      title: "Making the most of IISc",
      icon: "map",
      body: `- **Library**: the main library (JRD Tata Memorial Library) gives you textbooks, quiet study space and online access to journals. Learn how to use its e-resources from campus.
- **Professors & TAs**: office hours, tutorials and short questions after class. Use them.
- **Seniors**: ask about courses, electives, majors and summer projects. Most are happy to help.
- **Seminars & colloquia**: across departments every week. A great way to discover what you might want to work on.
- **Clubs & sport**: balance and friendships, and they look good on applications.
- **NPTEL & OCW**: free lecture series (IISc is one of NPTEL's founding institutes). Useful when you want a second explanation of a topic. Course pages in this app link matching ones where available.
- **Peer study groups**: 3–4 people, problem sets attempted individually first, then discussed together.
- **Choosing a major**: by the end of year 1, list what you enjoyed and did well in, talk to seniors in each major, and look at what each major's third and fourth years contain (*Programme & majors* page).`,
    },
    {
      id: "tools",
      title: "Tools every science student should learn",
      icon: "terminal",
      body: `### LaTeX
Write assignments, lab reports and eventually your thesis. Start with Overleaf and a simple article template. Learn equations, figures, tables and BibTeX.

### Python (start in the Coding lab)
For data analysis, simulations and plots: NumPy, SciPy, Matplotlib, pandas. Every major uses it.

### Git & GitHub
Version control for code and even for LaTeX documents. Learn \`init\`, \`add\`, \`commit\`, \`push\`, \`branch\`.

### Command line
Basic shell (cd, ls, grep, pipes) makes HPC clusters and research servers much less scary.

### Reference manager
Zotero (free): save papers from the browser, cite them in LaTeX or Word.

### Spreadsheets
Quick lab calculations and plots. Know formulas, charts and basic statistics.`,
    },
  ],

  /* shown on each course page, keyed by the course's subject */
  subjects: {
    math: {
      approach: ["Learn definitions word-for-word; write one example and one counterexample for each.", "Try to prove each theorem yourself before reading the proof.", "Solve the textbook exercises, not just the solved examples."],
      weekly: ["Finish the problem set early; attempt the hard problems twice.", "Write a one-page summary of the week's definitions and theorems from memory."],
      exam: ["List all theorems with hypotheses. Exams often test whether you know when a theorem applies.", "Practise writing complete, rigorous proofs under time pressure."],
      pitfalls: ["Reading proofs passively.", "Ignoring the exact hypotheses of theorems.", "Skipping epsilon-delta practice."],
    },
    physics: {
      approach: ["Diagram first, then principles, then equations. Solve symbolically before plugging in numbers.", "Check units and limiting cases for every answer.", "Re-derive key results until you can do them without notes."],
      weekly: ["10–15 problems a week beyond the assignment (Kleppner, Purcell, Irodov).", "Revisit one derivation from an earlier week."],
      exam: ["Make a formula sheet you could re-derive, and know where each formula comes from.", "Timed problem sets with mixed topics."],
      pitfalls: ["Memorising formulas without derivations.", "Plugging numbers in too early.", "Skipping the diagram."],
    },
    chemistry: {
      approach: ["For physical chemistry, treat it like maths: derivations plus numericals.", "For organic, learn mechanisms (arrow pushing), not lists of reactions.", "Build summary tables for trends and reagents."],
      weekly: ["Draw 5 mechanisms from memory.", "Solve numericals with units throughout."],
      exam: ["Flashcards for reagents and conditions.", "Practise mixed numerical problems with a timer."],
      pitfalls: ["Rote-learning reactions without mechanism.", "Unit and sign errors in thermodynamics."],
    },
    biology: {
      approach: ["Start with the big question each process answers, then the details.", "Draw pathways and structures from memory.", "Make ~10 flashcards after each lecture."],
      weekly: ["Five minutes of flashcards daily; full deck review on the weekend.", "Read one short paper or review in a topic from class."],
      exam: ["Explain each process aloud from start to end.", "Practise data-interpretation and experimental-design questions."],
      pitfalls: ["Memorising without understanding the experiments behind the facts.", "Leaving terminology to the last week."],
    },
    engineering: {
      approach: ["Work through every example by hand.", "Connect each method to a real system you can picture."],
      weekly: ["Do the tutorial sheet before the tutorial.", "Build a small project or simulation for one concept."],
      exam: ["Practise standard problem types until they are automatic.", "Keep units consistent."],
      pitfalls: ["Only reading solutions.", "Ignoring assumptions behind formulas."],
    },
    cs: {
      approach: ["Type code yourself; never copy-paste while learning.", "Trace programs by hand on small inputs.", "Practise a little every day in the Coding lab."],
      weekly: ["Solve 5–10 problems; re-implement one algorithm from scratch.", "Keep your code in Git."],
      exam: ["Write code on paper under time limits.", "Know the complexities of standard algorithms."],
      pitfalls: ["Watching tutorials without coding.", "Not testing edge cases."],
    },
    humanities: {
      approach: ["Summarise each reading in 5 lines and note one question or objection.", "Discuss readings with classmates."],
      weekly: ["Write 300 words a week on a course theme.", "Keep a quotes and ideas file."],
      exam: ["Outline essays before writing: thesis → arguments → counter-argument → conclusion."],
      pitfalls: ["Leaving readings to the end.", "Summaries with no argument."],
    },
    earth: {
      approach: ["Link each process to maps, data and real places.", "Practise quantitative problems (rates, budgets, fluxes)."],
      weekly: ["Read one news story or paper on climate, oceans or geology and connect it to class."],
      exam: ["Draw the process diagrams from memory.", "Revise the key numbers and orders of magnitude."],
      pitfalls: ["Treating it as pure memorisation."],
    },
    materials: {
      approach: ["Connect structure → properties → processing → performance for every topic.", "Practise crystallography and phase-diagram problems by hand."],
      weekly: ["Solve numerical problems; sketch phase diagrams from memory."],
      exam: ["Know the derivations behind standard results (diffusion, defects)."],
      pitfalls: ["Memorising diagrams without being able to read them."],
    },
    interdisciplinary: {
      approach: ["Identify the core methods of the course and practise them.", "Connect topics to your major."],
      weekly: ["Review notes the same day; do the assigned problems early."],
      exam: ["Past papers and a one-page summary per topic."],
      pitfalls: ["Cramming at the end."],
    },
  },
};
