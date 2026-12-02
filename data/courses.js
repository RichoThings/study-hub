/* Generated from data/src/courses.json by tools/build_data.py. Edit the JSON file, then re-run the script. */
window.IISC_DATA_COURSES = {
 "meta": {
  "lastUpdated": "2026-11-28",
  "sources": [
   {
    "title": "IISc Student Information Handbook - Undergraduate Programmes (updated Oct 2026, signed Nov 2026)",
    "url": "https://www.iisc.ac.in/wp-content/uploads/2026/11/SIH-2026-UG-Programs-signed-Nov-2026.pdf"
   },
   {
    "title": "IISc Student Information Handbook and Scheme of Instructions, UG Programmes, AY 2025-26 (course syllabi)",
    "url": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
   },
   {
    "title": "IISc Scheme of Instruction, Aug-Dec 2026 term (PG courses)",
    "url": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
   },
   {
    "title": "IISc Scheme of Instruction, Jan-Apr 2026 term file (PG courses, full 2025-26 year)",
    "url": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
   },
   {
    "title": "IISc Department of Mathematics course pages (MA 242, MA 218)",
    "url": "https://math.iisc.ac.in/all-courses/ma242.html"
   },
   {
    "title": "IISc Academic Section calendar, Aug-Dec 2026 term (copy hosted by the Mechanical Engineering dept)",
    "url": "https://mecheng.iisc.ac.in/wp-content/uploads/2026/08/IISc_Academic-Calendar-2026-27-August-term-part-1.pdf"
   },
   {
    "title": "IISc Academic Section calendar, Jan-Apr 2026 and summer 2026 terms (pattern for 2027 estimates)",
    "url": "https://mecheng.iisc.ac.in/wp-content/uploads/2026/01/Jan-Apr-2026-and-Summer-2026-term-calendars.pdf"
   },
   {
    "title": "IISc list of holidays for 2027 (Holidays Committee, 25 Nov 2026)",
    "url": "https://www.iisc.ac.in/wp-content/uploads/2026/11/Holidays-2027-1.pdf"
   },
   {
    "title": "IISc important dates (commencement of the January 2027 session)",
    "url": "https://www.iisc.ac.in/important-dates/"
   },
   {
    "title": "IISc notification on equivalence of BS (Research) in Materials (Sep 2026)",
    "url": "https://www.iisc.ac.in/wp-content/uploads/2026/10/Equivalence-of-Bachelor-of-ScienceResearch-in-materials.pdf"
   },
   {
    "title": "IISc Scheme of Instruction page",
    "url": "https://www.iisc.ac.in/scheme-of-instruction/"
   }
  ],
  "notes": "Built from official IISc documents current on 2026-11-28. Course codes: from batch 2022 the basic courses use UMA/UBL/UCY/UPH/UENG codes (older batches used UM/UB/UC/UP/UE); many major courses keep older U-codes, and some major requirements are PG courses (CD, PH, MA). Courses with separate theory and lab registrations (T and L) are listed once under the base code with combined credits. verified = true means the code, title and credits appear in an official IISc handbook or SoI (the URL is in source) and the topics are condensed from that official syllabus; verified = false means some topics are a general summary (UES 204). Books are as listed in the syllabus; where the SoI lists none, standard references are given. semester is the typical semester for a BS student; prerequisites list official ones where stated, otherwise the natural sequence or the basic courses needed for major eligibility. Grading is on a 10-point scale (not 8). The Materials major is closed to batches from 2026 (separate B.Tech in Materials Science and Engineering). Humanities offerings and instructors change each term; check the current SoI. The UG programme site bs-ug.iisc.ac.in could not be fetched (HTTP 502), so the 2026-27 per-major SoI pages there were not checked; the Jan-Apr 2027 academic calendar was not yet published, so those events are estimates (verified = false) from the Jan-Apr 2026 calendar; UG mid-term exams are scheduled within each term by the UG office and are not in the institute calendar. The PG-elective list is a curated selection (about 40). Online resources are NPTEL course pages and MIT OpenCourseWare pages; every link returned HTTP 200 when checked on 2026-11-28 and a sample was opened to confirm the course title."
 },
 "program": {
  "name": "Bachelor of Science (Research)",
  "summary": "IISc's four-year, eight-semester research-oriented undergraduate science programme. Semesters 1-3 are a shared foundation in mathematics, physics, chemistry, biology, engineering and humanities; at the end of semester 3 each student is assigned a Major based on preferences and CGPA. Later semesters combine major core courses, electives and an optional minor, and the final year centres on a research project, with an optional fifth year leading to an MS.",
  "durationYears": 4,
  "msOption": "Students who finish all BS requirements by 31 July of year 4 may continue to a fifth year (semesters 9-10) for a Master of Science in the same Major: usually 12 course credits plus a 20-credit project (Mathematics: 32 credits of courses, seminars and optional reading projects UM 501/UM 502). Up to 12 credits earned beyond 131 in the Major's subject area can be carried over. Semester 9 load is 0-18 credits and semester 10 load is 20-26 credits. Separate BS and MS degrees are awarded with the same date; the MS must be completed within 6 years from admission (2 years from continuation).",
  "totalCredits": "131 credits with a minimum CGPA of 5.0. Batch 2022 onwards: basic courses 40 (semesters 1-3), engineering 6 (UENG 103 + UENG 201), humanities 9 (semesters 1-6), major core + major electives + project 51, optional minor 15, assortment/institute electives 10-25 (25 if no minor).",
  "creditNotation": "Credits are written L:P, e.g. 3:1 = 3 lecture credits + 1 laboratory credit. One lecture credit is one lecture hour per week; one lab credit is one 3-hour lab session per week. Courses with theory and lab parts are registered as separate T and L components (e.g. UPH 102T 3:0 + UPH 102L 0:1); this app lists them together under the base code with the combined credits.",
  "semesterPlan": [
   {
    "semester": 1,
    "term": "Aug–Dec",
    "focus": "Fixed common core: UMA 101, UBL 101, UCY 101, UPH 101 plus one humanities course (UHS pool).",
    "credits": "18"
   },
   {
    "semester": 2,
    "term": "Jan–Apr",
    "focus": "UENG 103 (mandatory) plus three of UBL 102, UCY 102, UMA 102 and UPH 102; optional humanities course and optional elective UENG 102. Dropping a subject here rules out that Major.",
    "credits": "15–21"
   },
   {
    "semester": 3,
    "term": "Aug–Dec",
    "focus": "UENG 201 (mandatory) plus three of UBL 201, UCY 201, UMA 201 and UPH 201; optional humanities course (not skippable in both semesters 2 and 3) and optional elective UENG 101. Submit up to three Major preferences in SLCM before semester 4.",
    "credits": "15–21"
   },
   {
    "semester": 4,
    "term": "Jan–Apr",
    "focus": "Major begins: first major core courses, humanities, electives; faculty advisor (major coordinator) assigned; a minor can be declared from now until the start of semester 7.",
    "credits": "15–17 (CGPA < 8) or 15–21 (CGPA >= 8)"
   },
   {
    "semester": 5,
    "term": "Aug–Dec",
    "focus": "Major core (often PG-level 200-series courses) and electives or minor courses; humanities cannot be skipped in both semesters 4 and 5.",
    "credits": "16–18, or 16–21 if CGPA or previous TGPA >= 8"
   },
   {
    "semester": 6,
    "term": "Jan–Apr",
    "focus": "Remaining major core, electives and minor; finish the 9 humanities credits; project work can start at the end of this semester (summer).",
    "credits": "16–18, or 16–21 if CGPA or previous TGPA >= 8"
   },
   {
    "semester": 7,
    "term": "Aug–Dec",
    "focus": "Electives and any remaining core (e.g. UC 402 for Chemistry); groundwork for the project; an internship is possible only if all core courses are done and pending credits are within the limit.",
    "credits": "16–18, or 16–21 if CGPA or previous TGPA >= 8"
   },
   {
    "semester": 8,
    "term": "Jan–Apr",
    "focus": "Bachelor's research project (12-16 credits depending on the Major) plus any remaining courses.",
    "credits": "16–18, or 16–21 if CGPA or previous TGPA >= 8"
   },
   {
    "semester": 9,
    "term": "Aug–Dec",
    "focus": "Optional MS year: coursework (typically 12 credits; 32 for Mathematics) and start of the MS project.",
    "credits": "0–18"
   },
   {
    "semester": 10,
    "term": "Jan–Apr",
    "focus": "Optional MS year: 20-credit MS project (Mathematics: courses and optional reading project UM 502).",
    "credits": "20–26"
   }
  ],
  "majorSelection": "Before semester 4, students list up to three Majors in order of preference in SLCM and the Dean UG assigns one based on preferences and CGPA. Eligibility: Biology, Chemistry and Physics need all three basic courses in that subject passed by the end of semester 3; Mathematics needs the three mathematics basic courses passed with at least two B grades and one C grade; Earth and Environmental Sciences is open to everyone. The Materials Major (open to all) is available only to batches admitted up to 2025, because from AY 2026-27 IISc offers a separate B.Tech in Materials Science and Engineering. So a student who drops Physics in semester 2 or 3 can no longer major in Physics.",
  "minors": "Optional. A minor can be chosen before semester 4 and until the start of semester 7 (up to three preferences, approved by the Dean UG) and needs 15 credits from the minor pool; without a minor those credits go to the assortment pool. Minors: Biology, Chemistry, Mathematics and Physics (each needs that subject's basic courses completed by the end of semester 6), and Earth and Environmental Science, Materials, Bioengineering (core BE 213 + BE 214, then 11 elective credits) and Quantum Technology (core QT 207, QT 209, QT 202, QT 204, then 3 elective credits), which are open to all.",
  "project": "Every Major ends with a research project: Biology 16, Chemistry 12, EES 15, Materials 13, Mathematics 13 and Physics 15 credits (batch 2022 onwards). Work may start at the end of semester 6 (for example over the summer) and must be registered at the start of semester 8; the project advisor then becomes the faculty advisor. Minimum pass grade is D. An extension needs Dean UG approval by 15 April and summer-term registration, and caps the grade at B. Optional 1-credit in-semester projects (one of UI 202, UI 301, UI 302) are available in semesters 4-6.",
  "grading": [
   {
    "grade": "A+",
    "points": 10,
    "meaning": "Highest grade"
   },
   {
    "grade": "A",
    "points": 9,
    "meaning": "Pass"
   },
   {
    "grade": "B+",
    "points": 8,
    "meaning": "Pass"
   },
   {
    "grade": "B",
    "points": 7,
    "meaning": "Pass"
   },
   {
    "grade": "C",
    "points": 6,
    "meaning": "Pass (also the best grade possible after a summer make-up exam)"
   },
   {
    "grade": "D",
    "points": 5,
    "meaning": "Lowest passing grade (minimum pass for the final project)"
   },
   {
    "grade": "F",
    "points": 0,
    "meaning": "Fail: repeat the course (core) or take a substitute (elective); counts in TGPA/CGPA until cleared"
   }
  ],
  "rules": [
   "IISc uses a 10-point grade scale (since 2016-17), not the older 8-point scale: A+ 10, A 9, B+ 8, B 7, C 6, D 5, F 0. TGPA and CGPA are credit-weighted averages rounded to one decimal; CGPA x 10 gives a notional percentage.",
   "Degree: 131 credits with CGPA at least 5.0. Normal duration 8 terms, maximum 12 terms (6 years, summer terms excluded); the semester 1-3 core courses must be cleared within 6 terms.",
   "Credit limits per semester (batch 2022 onwards): semester 1 fixed at 18; semesters 2-3: 15-21; semester 4: 15-17, or 15-21 with CGPA at least 8; semesters 5-8: 16-18, or 16-21 if CGPA or previous-term TGPA is at least 8.",
   "Humanities: 9 credits must be completed within the first six semesters, at most one humanities course per semester, and you may skip humanities in semester 2 or 3 (not both) and in semester 4 or 5 (not both). Extra humanities credits count as electives.",
   "Attendance: at least 80% in every course (lectures, tutorials and labs). Below 80% at mid-term means you cannot sit the mid-term exam; below 80% for the semester means you are debarred from the end-term exam. Only medical leave (with a Health Centre certificate, applied for in SLCM within 7 days of recovery) is condoned.",
   "Course registration happens in SAP/SLCM within the calendar window; late registration costs Rs 2,500 per course the first time and Rs 5,000 the second time, a third late request is refused, and requests must reach the UG office within 15 days.",
   "Dropping a course needs instructor and advisor/Dean UG approval and must keep you above the minimum credits. Early drops leave no trace; drops in the 'with mention' window show W on the transcript; drop requests after that deadline are not accepted.",
   "An F grade must be cleared by repeating the course (core) or taking a substitute (elective); only one chance is allowed, and a second F ends studentship. Courses cannot be retaken to improve any other grade.",
   "Registration is cancelled for more than four active F grades, a TGPA below 4.5 in the first term, a CGPA below 5.0 in any later term, or an F in a repeated course; you can appeal for reinstatement within 7 days.",
   "Summer make-up exams are held for U-coded courses failed in the current academic year (maximum grade C, up to 10 credits). They are not available for humanities or lab courses, or for an F caused by attendance or discipline.",
   "Missing an end-term exam for medical reasons (certified by the Chief Medical Officer) gives an X grade and a retest, normally within 15 days of results; an X not cleared in time becomes F. Mid-term absences are handled by the instructor (retest, alternative assessment or pro-rating).",
   "You may see your corrected answer scripts: August-term courses before 14 January, January-term courses before 25 May.",
   "Leave: 30 days of personal leave per year (not condoned for attendance) and up to 30 days of medical leave; up to 5 working days per semester may be spent at conferences while registered for courses.",
   "Summer internships are allowed (apply for internship leave first; report back by 31 July). A final-year internship in semester 7 requires all core courses done and pending course plus project credits within 21 (CGPA at least 8) or 18; in semester 8 only project credits may remain.",
   "Classification: First Class with Distinction for CGPA 8.5 and above; First Class for CGPA 6.0 to 8.4.",
   "Semesters 1-3 are advised by the Dean and Associate Deans UG; a faculty advisor (major discipline coordinator) is assigned at the start of semester 4."
  ]
 },
 "majors": [
  {
   "id": "biology",
   "name": "Biology",
   "department": "Division of Biological Sciences (Biochemistry, Microbiology and Cell Biology, Centre for Neuroscience, Centre for Ecological Sciences, Molecular Biophysics Unit, Developmental Biology and Genetics) with the Department of Bioengineering",
   "summary": "Physiology, biochemistry, microbiology, ecology and evolution, genetics, developmental biology and biophysics, with substantial lab work and a 16-credit research project. Eligibility: pass UBL 101, UBL 102 and UBL 201 by the end of semester 3.",
   "requirements": "Batch 2022 onwards (131 credits): basic courses 40, engineering 6, humanities 9, Biology core 12, major electives 23, project 16 (UB 400), assortment/institute electives 25 (10 if you take a minor). Major electives can be any courses of BC, MCB, CNS, CES, MBU, DBG, the DB/LS Integrated PhD courses or Bioengineering, plus CH 248, CH 242 and DS 201. MS year: 12 course credits from the same departments plus UB 500 (20 credits).",
   "coreCourses": [
    "UB 205",
    "UB 206",
    "UB 207",
    "UB 301L",
    "UB 307L",
    "UB 302",
    "UB 303"
   ],
   "electiveCourses": [
    "UB 309",
    "UB 304",
    "CH 248",
    "CH 242",
    "DS 201",
    "NS 202",
    "EC 202",
    "EC 204",
    "MC 208",
    "BE 213",
    "BE 214"
   ],
   "careerPaths": [
    "PhD and academic research in the life sciences",
    "Biotech and pharmaceutical R&D",
    "Computational biology and bioinformatics",
    "Neuroscience, ecology and conservation research",
    "Science communication, policy and teaching"
   ],
   "website": "https://bs-ug.iisc.ac.in/course-structure/biology"
  },
  {
   "id": "chemistry",
   "name": "Chemistry",
   "department": "Division of Chemical Sciences (Inorganic and Physical Chemistry, Organic Chemistry, Solid State and Structural Chemistry Unit, Materials Research Centre)",
   "summary": "A largely prescribed sequence through physical, inorganic, organic and analytical chemistry with heavy lab components, ending in a 12-credit research project. Eligibility: pass UCY 101, UCY 102 and UCY 201 by the end of semester 3.",
   "requirements": "Batch 2022 onwards (131 credits): basic courses 40, engineering 6, humanities 9, Chemistry core 39, major electives 0, project 12 (UCY 400), assortment/institute electives 25 (10 with a minor). CD 222 is an elective from batch 2022 (core earlier). Electives may come from IPC, OC, SSCU, MRC, CD and CY courses. MS year: 12 course credits at 200/300 level (at least 6 within the Chemical Sciences Division, or all 12) plus UC 500 (20 credits).",
   "coreCourses": [
    "UCY 204",
    "UCY 205",
    "UCY 206",
    "UC 207",
    "UCY 301",
    "CD 211",
    "CD 212",
    "CD 213",
    "UCY 302",
    "CY 303",
    "CD 221",
    "CD 223",
    "UC 402"
   ],
   "electiveCourses": [
    "CD 222",
    "CD 224",
    "CY 225",
    "MR 222"
   ],
   "careerPaths": [
    "PhD in chemistry or materials science",
    "Chemical, pharmaceutical and materials industry R&D",
    "Computational and theoretical chemistry",
    "Analytical and quality-control laboratories",
    "Energy, catalysis and sustainability research"
   ],
   "website": "https://bs-ug.iisc.ac.in/course-structure/chemistry"
  },
  {
   "id": "earth",
   "name": "Earth and Environmental Sciences",
   "department": "Centre for Earth Sciences, Centre for Atmospheric and Oceanic Sciences, Centre for Sustainable Technologies and Department of Civil Engineering (with ICWaR)",
   "summary": "Interdisciplinary major spanning geology, geophysics, geochemistry, climate and environmental engineering. Open to every student, whatever basic courses they dropped.",
   "requirements": "Batch 2022 onwards (131 credits): basic courses 40, engineering 6, humanities 9, EES core 18, major electives 18 (six courses from CEaS, CST, CiE, CAOS or selected ICWaR courses, chosen with the EES coordinators), project 15 (UEES 400), assortment/institute electives 25. EES minor: 15 credits including at least 3 of the 6 core courses. MS year: 4 courses (12 credits) from the participating departments plus UES 500 (20 credits).",
   "coreCourses": [
    "UEES 206",
    "UEES 207",
    "UEES 208",
    "UEES 301",
    "UES 314",
    "UEES 313"
   ],
   "electiveCourses": [
    "UES 204",
    "ES 204",
    "AS 216",
    "ES 218",
    "ES 213"
   ],
   "careerPaths": [
    "PhD in earth, climate or environmental science",
    "Climate and weather modelling",
    "Environmental consulting and engineering",
    "Water resources and sustainability",
    "Geoscience industry and natural-hazard assessment"
   ],
   "website": null
  },
  {
   "id": "materials",
   "name": "Materials (batches admitted up to 2025)",
   "department": "Department of Materials Engineering and Materials Research Centre",
   "summary": "Structure, thermodynamics, kinetics, mechanical and functional properties and processing of materials. Open to all, but only for batches admitted up to 2025: from AY 2026-27 IISc runs a separate B.Tech in Materials Science and Engineering instead (a Materials minor is still listed). IISc has notified that the BS (Research) Materials degree is equivalent to a B.E./B.Tech in Materials or Metallurgical Engineering.",
   "requirements": "Batches 2022-2025 (131 credits): basic courses 40, engineering 6, humanities 9, Materials core 28, major electives 10 (listed PG MT/MR courses such as MT 209, MT 260, MR 303, MR 306, MT 201, MT 307, MR 308, or approved non-MTE courses), project 13 (UMT 400), assortment/institute electives 25. Minor core: UMT 202. MS year: MT 202 and MT 204 (core), one MT soft core, one PG MT/MRC course, plus UMT 500 (20 credits).",
   "coreCourses": [
    "UMT 202",
    "UMT 203",
    "UMT 205",
    "UMT 301",
    "UMT 302",
    "UMT 309",
    "UMT 312",
    "UMT 310",
    "UMT 311",
    "UMT 401"
   ],
   "electiveCourses": [
    "MT 202",
    "MT 204",
    "MT 209",
    "MR 222",
    "IN 232",
    "QT 204"
   ],
   "careerPaths": [
    "PhD in materials science",
    "Metals, semiconductor and energy-materials industry",
    "Materials characterisation and testing",
    "Computational materials science",
    "Manufacturing and process engineering"
   ],
   "website": null
  },
  {
   "id": "math",
   "name": "Mathematics",
   "department": "Department of Mathematics",
   "summary": "Rigorous training in analysis, algebra, topology, complex analysis and differential equations, then graduate-level electives and a 13-credit project. Eligibility: pass UMA 101, UMA 102 and UMA 201 with at least two B grades and one C grade.",
   "requirements": "Batch 2022 onwards (131 credits): basic courses 40, engineering 6, humanities 9, core 31 (UM 204, UM 205, MA 200, MA 212, MA 219, MA 231, MA 224, MA 241), soft core 4 (MA 213 or MA 222), major electives 3, project 13 (UM 400), assortment/institute electives 25. Minor: UM 204, UM 205, MA 212 and either MA 200 or MA 219. MS year (32 credits): MA 389A and MA 389B seminars, MA 213 and MA 222 if not already done, 3 of the 10 soft cores (MA 223, 232, 242, 361, 235, 220, 312, 313, 262, 321), optional reading projects UM 501/UM 502, rest from any department.",
   "coreCourses": [
    "UM 204",
    "UM 205",
    "MA 200",
    "MA 212",
    "MA 219",
    "MA 231",
    "MA 213",
    "MA 222",
    "MA 224",
    "MA 241"
   ],
   "electiveCourses": [
    "MA 223",
    "MA 232",
    "MA 242",
    "MA 361",
    "MA 235",
    "MA 220",
    "MA 312",
    "MA 313",
    "MA 262",
    "MA 321",
    "MA 218",
    "E0 225"
   ],
   "careerPaths": [
    "PhD in pure or applied mathematics",
    "Theoretical computer science",
    "Quantitative finance and data science",
    "Statistics and actuarial work",
    "Teaching and research"
   ],
   "website": null
  },
  {
   "id": "physics",
   "name": "Physics",
   "department": "Department of Physics, Centre for High Energy Physics and Department of Instrumentation and Applied Physics",
   "summary": "Intermediate mechanics, electromagnetism, optics and thermal physics in semester 4, then graduate-level classical and quantum mechanics, mathematical methods and statistical mechanics with labs, and a 15-credit project. Eligibility: pass UPH 101, UPH 102 and UPH 201 by the end of semester 3.",
   "requirements": "Batch 2022 onwards (131 credits): basic courses 40, engineering 6, humanities 9, core 27 (UP 202, UP 203, UP 204, PH 201, PH 203, PH 205, PH 211, PH 202, PH 204), major electives 9 (any Physics, CHEP or IAP course, with instructor consent), project 15 (UPH 400), assortment/institute electives 25. MS year: 12 course credits including PH 206, PH 208 (or IN 232), PH 217 and HE 215 if not done in the BS, plus UP 500 (20 credits).",
   "coreCourses": [
    "UP 202",
    "UP 203",
    "UP 204",
    "PH 201",
    "PH 203",
    "PH 205",
    "PH 211",
    "PH 202",
    "PH 204"
   ],
   "electiveCourses": [
    "PH 206",
    "PH 208",
    "HE 215",
    "PH 217",
    "PH 207",
    "PH 354",
    "IN 232",
    "QT 207",
    "QT 209",
    "QT 202",
    "QT 204"
   ],
   "careerPaths": [
    "PhD in physics or astrophysics",
    "Quantum technology and photonics",
    "Data science and scientific computing",
    "Instrumentation and semiconductor industry",
    "Teaching and research"
   ],
   "website": "https://bs-ug.iisc.ac.in/course-structure/physics"
  }
 ],
 "courses": [
  {
   "code": "UMA 101",
   "title": "Analysis and Linear Algebra I",
   "credits": "4:0",
   "creditTotal": 4,
   "subject": "math",
   "semester": 1,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [],
   "description": "First of the three basic mathematics courses: rigorous one-variable calculus plus an introduction to linear algebra. Replaced UM 101 (3:0) from batch 2022.",
   "topics": [
    "Real and complex numbers",
    "Convergence of sequences and series",
    "Continuity, intermediate value theorem, existence of maxima and minima",
    "Differentiation and the mean value theorem",
    "Taylor series",
    "Riemann integration and the fundamental theorem of calculus",
    "Improper integrals",
    "Vector spaces over R and C; basis and dimension",
    "Linear transformations and matrices"
   ],
   "books": [
    "T. M. Apostol, Calculus, Vol. I (2nd ed.)",
    "G. Strang, Linear Algebra and its Applications (4th ed.)"
   ],
   "resources": [
    {
     "title": "NPTEL: Real Analysis (IIT Madras)",
     "url": "https://nptel.ac.in/courses/111106053"
    },
    {
     "title": "MIT OCW 18.100A Real Analysis",
     "url": "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/"
    },
    {
     "title": "MIT OCW 18.06SC Linear Algebra",
     "url": "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UBL 101",
   "title": "Introductory Biology I",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "biology",
   "semester": 1,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [],
   "description": "Organismal biology and the molecular basis of life: evolution, ecology and behaviour, then biomolecules and the cell, with a lab. Registered as UBL 101T (3:0) + UBL 101L (0:1); replaced UB 101 from batch 2022.",
   "topics": [
    "Levels of biological organisation; scientific method and causation in biology",
    "Diversity and history of life; mechanisms of and evidence for evolution",
    "Natural selection, adaptation, speciation and phylogenetics",
    "Sex and sexual selection; classical experiments in ethology",
    "Species interactions, trophic cascades, ecosystems and global change",
    "Chemical evolution; thermodynamics and biological macromolecules",
    "The cell as the unit of life; elementary enzymology",
    "Lab: titration of amino acids; estimation of sugars, proteins, DNA, RNA and lipids",
    "Lab: TLC of lipids, DNA melting curves, SDS-PAGE of proteins"
   ],
   "books": [
    "J. B. Reece et al., Campbell Biology (10th/11th ed.)",
    "E. Mayr, This is Biology",
    "J. A. Coyne, Why Evolution is True",
    "D. L. Nelson and M. M. Cox, Lehninger Principles of Biochemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Basic Biology (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/122103039"
    },
    {
     "title": "MIT OCW 7.016 Introductory Biology",
     "url": "https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 101",
   "title": "Introductory Chemistry I",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "chemistry",
   "semester": 1,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [],
   "description": "Physical-chemistry foundations: bonding, an introduction to quantum mechanics, thermodynamics, equilibrium and kinetics, with a lab. Registered as UCY 101T (3:0) + UCY 101L (0:1); replaced UC 101 from batch 2022.",
   "topics": [
    "Atoms, molecules and chemical bonding",
    "Intermolecular forces and interaction potentials",
    "Introduction to quantum mechanics: postulates and exactly solvable examples",
    "Chemical thermodynamics: state functions and spontaneity",
    "Reaction thermodynamics",
    "Chemical equilibrium",
    "Chemical kinetics and reaction coordinate diagrams",
    "Properties of solutions and colligative properties"
   ],
   "books": [
    "D. A. McQuarrie and J. D. Simon, Physical Chemistry: A Molecular Approach",
    "R. J. Silbey, R. A. Alberty and M. G. Bawendi, Physical Chemistry",
    "R. S. Berry, S. A. Rice and J. Ross, Physical Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Chemical Thermodynamics and Kinetics (IISER Mohali)",
     "url": "https://nptel.ac.in/courses/104106089"
    },
    {
     "title": "NPTEL: Quantum Chemistry of Atoms and Molecules (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101124"
    },
    {
     "title": "MIT OCW 5.111SC Principles of Chemical Science",
     "url": "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UPH 101",
   "title": "Introductory Physics I: Mechanics, Oscillations and Waves",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "physics",
   "semester": 1,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [],
   "description": "Newtonian mechanics through oscillations and waves, with a lab. Registered as UPH 101T (3:0) + UPH 101L (0:1); replaced UP 101 from batch 2022.",
   "topics": [
    "Kinematics, laws of motion, circular motion and work",
    "Kinetic and potential energy; line integrals and conservative forces",
    "Friction and terminal velocity",
    "Systems of particles, momentum conservation and scattering",
    "Angular momentum, moment of inertia and gyroscope precession",
    "Central forces, reduction of the two-body problem and Kepler's laws",
    "Damped and forced oscillations; resonance",
    "Coupled oscillators and normal modes",
    "Waves on a string, superposition, interference and beats",
    "Fourier series, sound waves and the Doppler effect"
   ],
   "books": [
    "D. Kleppner and R. J. Kolenkow, An Introduction to Mechanics",
    "C. Kittel et al., Mechanics (Berkeley Physics Course Vol. 1)",
    "D. Halliday, R. Resnick and J. Walker, Fundamentals of Physics",
    "N. C. Rana and P. S. Joag, Classical Mechanics"
   ],
   "resources": [
    {
     "title": "NPTEL: Mechanics, Heat, Oscillations and Waves (IIT Madras)",
     "url": "https://nptel.ac.in/courses/115106090"
    },
    {
     "title": "MIT OCW 8.01SC Classical Mechanics",
     "url": "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/"
    },
    {
     "title": "MIT OCW 8.03SC Physics III: Vibrations and Waves",
     "url": "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UENG 103",
   "title": "Introduction to Earth and its Environment",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 2,
   "term": "Jan",
   "category": "core",
   "majors": [],
   "prerequisites": [],
   "description": "Mandatory engineering-pool course for every BS student in semester 2 (replaced UE 200, 2:0, from batch 2022): how the Earth formed and how its geochemical cycles, oceans and climate work.",
   "topics": [
    "Nucleosynthesis, formation of planets, minerals, rocks and bulk Earth composition",
    "Radioactivity and the age of the Earth",
    "Mantle convection and plate tectonics",
    "Stable isotope geochemistry and its applications",
    "Carbon, sulfur and nitrogen cycles",
    "Chemical weathering and the global thermostat",
    "Short-term climate variation; wind and ocean circulation",
    "Thermohaline circulation and its role in climate change",
    "Surficial water cycle; aqueous, redox and carbonate chemistry",
    "Instrumentation in environmental and low-temperature geochemistry"
   ],
   "books": [
    "P. Ryan, Environmental and Low-Temperature Geochemistry",
    "C. H. Langmuir and W. Broecker, How to Build a Habitable Planet"
   ],
   "resources": [
    {
     "title": "NPTEL: Aquatic Geochemistry (IISc)",
     "url": "https://nptel.ac.in/courses/105108822"
    },
    {
     "title": "NPTEL: Tectonics and Geodynamics (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/105105567"
    },
    {
     "title": "MIT OCW 12.340 Global Warming Science",
     "url": "https://ocw.mit.edu/courses/12-340-global-warming-science-spring-2012/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UBL 102",
   "title": "Introductory Biology II",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "biology",
   "semester": 2,
   "term": "Jan",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UBL 101"
   ],
   "description": "Microbes, cells and genes, with a lab. One of the four semester-2 basic courses (choose three); passing UBL 101, UBL 102 and UBL 201 is required for a Biology major. Registered as UBL 102T (3:0) + UBL 102L (0:1).",
   "topics": [
    "The microbial world; bacterial growth and its modulation by nutrients",
    "Structure and function of the bacterial cell and cell wall; isolation of auxotrophs",
    "Viruses: lytic and temperate bacteriophage life cycles",
    "Extra-chromosomal elements and their use in molecular microbiology",
    "Eukaryotic cell organisation; light microscopy and other methods",
    "ER, Golgi, lysosomes, mitochondria, nucleus and plasma membrane",
    "The cytoskeleton and the cell cycle",
    "Mendelian genetics, sex determination, sex linkage and cytoplasmic inheritance",
    "Pedigrees, markers, mapping, genetic disorders and Hardy-Weinberg",
    "Lab: staining, plating, antibiotic resistance, immunostaining, Drosophila crosses, karyotyping"
   ],
   "books": [
    "B. Alberts et al., Molecular Biology of the Cell",
    "R. Y. Stanier et al., General Microbiology",
    "M. W. Strickberger, Genetics",
    "J. M. Berg, J. L. Tymoczko and L. Stryer, Biochemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Cell Biology (IISER Pune)",
     "url": "https://nptel.ac.in/courses/102106096"
    },
    {
     "title": "MIT OCW 7.012 Introduction to Biology",
     "url": "https://ocw.mit.edu/courses/7-012-introduction-to-biology-fall-2004/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 102",
   "title": "Introductory Chemistry II",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "chemistry",
   "semester": 2,
   "term": "Jan",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UCY 101"
   ],
   "description": "Inorganic chemistry and bonding, with a lab. One of the four semester-2 basic courses (choose three); passing UCY 101, UCY 102 and UCY 201 is required for a Chemistry major. Registered as UCY 102T (3:0) + UCY 102L (0:1); replaced UC 103.",
   "topics": [
    "Multi-electron atoms and periodic trends",
    "Ionic solids",
    "Crystal field theory: octahedral, tetrahedral, square-planar and cubic splitting",
    "Covalent bonding: Lewis structures, VSEPR and hybridisation",
    "Molecular orbital theory for heteronuclear diatomics and triatomics",
    "Shapes of main-group compounds",
    "Acid-base concepts, measures of strength and HSAB",
    "Main-group chemistry: carbon-group compounds and noble gases"
   ],
   "books": [
    "J. D. Lee, Concise Inorganic Chemistry",
    "G. L. Miessler and D. A. Tarr, Inorganic Chemistry",
    "D. F. Shriver, P. W. Atkins and C. H. Langford, Inorganic Chemistry",
    "J. E. Huheey, E. A. Keiter and R. L. Keiter, Inorganic Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Basics in Inorganic Chemistry (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101121"
    },
    {
     "title": "MIT OCW 5.112 Principles of Chemical Science",
     "url": "https://ocw.mit.edu/courses/5-112-principles-of-chemical-science-fall-2005/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMA 102",
   "title": "Analysis and Linear Algebra II",
   "credits": "4:0",
   "creditTotal": 4,
   "subject": "math",
   "semester": 2,
   "term": "Jan",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UMA 101"
   ],
   "description": "Second basic mathematics course: more linear algebra, multivariable calculus and an introduction to ODEs. One of the four semester-2 basic courses (choose three); a Mathematics major needs all three maths basic courses with at least two B grades and one C grade. Replaced UM 102 (3:0).",
   "topics": [
    "Inner products and orthogonality",
    "Determinants",
    "Eigenvalues, eigenvectors and diagonalisation of symmetric matrices",
    "Functions on R^n: partial and total derivatives, chain rule",
    "Maxima, minima, saddle points and Lagrange multipliers",
    "Integration in R^n, change of variables and Fubini's theorem",
    "Gradient, divergence and curl",
    "Line and surface integrals; Green's, Stokes' and divergence theorems",
    "Introduction to ordinary differential equations",
    "Linear ODEs and canonical forms for linear transformations"
   ],
   "books": [
    "T. M. Apostol, Calculus, Vol. II",
    "G. Strang, Linear Algebra and its Applications",
    "M. Artin, Algebra",
    "M. Hirsch, S. Smale and R. L. Devaney, Differential Equations, Dynamical Systems, and an Introduction to Chaos"
   ],
   "resources": [
    {
     "title": "NPTEL: Calculus of Several Real Variables (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/111104125"
    },
    {
     "title": "MIT OCW 18.02SC Multivariable Calculus",
     "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"
    },
    {
     "title": "MIT OCW 18.06SC Linear Algebra",
     "url": "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UPH 102",
   "title": "Introductory Physics II: Electricity, Magnetism and Optics",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "physics",
   "semester": 2,
   "term": "Jan",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UPH 101"
   ],
   "description": "Vector calculus, electrostatics, magnetostatics and Maxwell's equations, with a lab. One of the four semester-2 basic courses (choose three); passing all three physics basic courses is required for a Physics major. Registered as UPH 102T (3:0) + UPH 102L (0:1); replaced UP 102.",
   "topics": [
    "Vector algebra and calculus: gradient, divergence, curl, Gauss and Stokes theorems, Laplacian",
    "Coulomb's law, electric field, electrostatic potential and the uniqueness theorem",
    "Conductors, capacitance and the method of images",
    "Bound charges, dipole moment density and energy in electric fields",
    "Biot-Savart and Ampere's laws; fields of wires, loops and solenoids",
    "Vector potential, magnetic dipole moment and bound currents",
    "Lorentz force, Faraday's law, inductance and magnetic energy",
    "Linear dielectric and magnetic materials",
    "Charge conservation, displacement current and Maxwell's equations"
   ],
   "books": [
    "E. M. Purcell, Electricity and Magnetism (Berkeley Physics Course Vol. 2)",
    "D. J. Griffiths, Introduction to Electrodynamics"
   ],
   "resources": [
    {
     "title": "MIT OCW 8.02 Physics II: Electricity and Magnetism",
     "url": "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UENG 102",
   "title": "Introduction to Electrical and Electronics Engineering",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "engineering",
   "semester": 2,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [],
   "description": "Optional semester-2 elective for BS students (counts toward the assortment/elective pool; core for B.Tech programmes): circuits, analog electronics and digital logic, using SPICE and Verilog. Registered as UENG 102T (3:0) + UENG 102L (0:1); replaced UE 102.",
   "topics": [
    "KVL, KCL, dependent sources, mesh and nodal analysis",
    "Thevenin and Norton equivalents and network theorems",
    "Laplace transform; transients in first- and second-order RLC circuits",
    "Sinusoidal steady state: phasors, impedance, active and reactive power",
    "Fourier series, Bode plots and passive filters",
    "p-n junctions, diodes, rectifiers, clippers, clampers and Zener supplies",
    "MOSFET models, biasing, single-stage and differential amplifiers",
    "Op-amps: non-idealities, negative and positive feedback circuits, oscillators, ADC and DAC",
    "Combinational logic, Karnaugh maps, adders, multiplexers and decoders",
    "Sequential circuits: latches, flip-flops, counters and finite state machines",
    "Introduction to microprocessors and microcontrollers"
   ],
   "books": [
    "A. R. Hambley, Electrical Engineering: Principles and Applications",
    "A. S. Sedra, K. C. Smith and A. N. Chandorkar, Microelectronic Circuits",
    "S. Brown and Z. Vranesic, Fundamentals of Digital Logic with Verilog Design"
   ],
   "resources": [
    {
     "title": "MIT OCW 6.002 Circuits and Electronics",
     "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
    },
    {
     "title": "MIT OCW 6.004 Computation Structures",
     "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UENG 201",
   "title": "Introduction to Materials Science",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 3,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [],
   "description": "Mandatory engineering-pool course in semester 3 (replaced UE 202, 2:0): bonding, structure, thermodynamics and properties of engineering materials.",
   "topics": [
    "Bonding, types of materials, crystal structures and crystallography",
    "Thermodynamics, thermochemistry and unary systems",
    "Methods of structural characterisation",
    "Solid solutions, phase diagrams, defects and diffusion",
    "Solidification and solid-solid phase transformations",
    "Mechanical behaviour: elasticity, plasticity and fracture",
    "Electrochemistry and corrosion",
    "Band structure; electrical, magnetic and optical materials",
    "Practical materials: metallic alloys, ceramics, semiconductors, composites"
   ],
   "books": [
    "W. D. Callister, Materials Science and Engineering"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Materials Science and Engineering (IIT Madras)",
     "url": "https://nptel.ac.in/courses/113106032"
    },
    {
     "title": "MIT OCW 3.091 Introduction to Solid-State Chemistry",
     "url": "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UBL 201",
   "title": "Introductory Biology III",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "biology",
   "semester": 3,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UBL 102"
   ],
   "description": "Molecular biology, immunology and neuroscience, with a lab. One of the four semester-3 basic courses (choose three); completes the Biology basic core. Registered as UBL 201T (3:0) + UBL 201L (0:1).",
   "topics": [
    "Central dogma: replication, DNA repair, transcription, genetic code and translation",
    "Post-transcriptional and post-translational modifications",
    "Gene transfer in bacteria",
    "Innate and adaptive immunity; B-cell receptors and immunoglobulins",
    "T-cell activation and differentiation; MHC molecules",
    "Nervous system overview; ionic basis of resting and action potentials",
    "Neurodevelopment, neurotransmitters, sensory and motor systems",
    "Learning, memory, attention and decision making",
    "Lab: M13 plaque assay, transformation, transduction, conjugation, beta-galactosidase assay",
    "Lab: lymphocyte and macrophage activation, ELISA, brain anatomy, action-potential experiments"
   ],
   "books": [
    "H. Lodish et al., Molecular Cell Biology",
    "T. Kindt, R. Goldsby and B. Osborne, Kuby Immunology",
    "M. Bear, B. Connors and M. Paradiso, Neuroscience: Exploring the Brain"
   ],
   "resources": [
    {
     "title": "NPTEL: Immunology (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/102105083"
    },
    {
     "title": "MIT OCW 7.013 Introductory Biology",
     "url": "https://ocw.mit.edu/courses/7-013-introductory-biology-spring-2018/"
    },
    {
     "title": "MIT OCW 9.01 Introduction to Neuroscience",
     "url": "https://ocw.mit.edu/courses/9-01-introduction-to-neuroscience-fall-2007/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 201",
   "title": "Introductory Chemistry III",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "chemistry",
   "semester": 3,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UCY 102"
   ],
   "description": "Organic chemistry: structure, mechanisms and stereochemistry, with a lab. One of the four semester-3 basic courses (choose three); completes the Chemistry basic core. Registered as UCY 201T (3:0) + UCY 201L (0:1); replaced UC 206.",
   "topics": [
    "Nomenclature of organic compounds",
    "Orbital picture of molecular structure; aromaticity",
    "Acids and bases",
    "Substitution, aromatic substitution, elimination and addition mechanisms",
    "Rearrangements and oxidation-reduction",
    "Chirality, symmetry elements and configurational nomenclature",
    "Optical activity; chiral and kinetic resolution",
    "Stereospecific and stereoselective reactions",
    "Conformations of acyclic and cyclic systems"
   ],
   "books": [
    "T. W. G. Solomons and C. Fryhle, Organic Chemistry",
    "J. McMurry, Organic Chemistry",
    "P. Y. Bruice, Organic Chemistry",
    "E. L. Eliel, Stereochemistry of Carbon Compounds"
   ],
   "resources": [
    {
     "title": "NPTEL: Basic Organic Chemistry (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/104103071"
    },
    {
     "title": "MIT OCW 5.12 Organic Chemistry I",
     "url": "https://ocw.mit.edu/courses/5-12-organic-chemistry-i-spring-2005/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMA 201",
   "title": "Probability and Statistics",
   "credits": "4:0",
   "creditTotal": 4,
   "subject": "math",
   "semester": 3,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UMA 102"
   ],
   "description": "Third basic mathematics course: probability and statistical inference (replaced UM 201, 3:0). One of the four semester-3 basic courses (choose three).",
   "topics": [
    "Basic notions of probability; conditional probability and independence",
    "Bayes' theorem",
    "Random variables and distributions",
    "Expectation, variance and conditional expectation",
    "Moment generating functions",
    "Limit theorems",
    "Samples and sampling distributions",
    "Estimation of parameters",
    "Testing of hypotheses",
    "Regression, correlation and analysis of variance"
   ],
   "books": [
    "S. Ross, Introduction to Probability and Statistics for Engineers and Scientists",
    "D. Freedman, R. Pisani and R. Purves, Statistics",
    "W. Feller, An Introduction to Probability Theory and its Applications, Vol. 1",
    "S. Ross, A First Course in Probability"
   ],
   "resources": [
    {
     "title": "NPTEL: Probability and Statistics (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/111105041"
    },
    {
     "title": "MIT OCW 18.05 Introduction to Probability and Statistics",
     "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/"
    },
    {
     "title": "MIT OCW 6.041 Probabilistic Systems Analysis and Applied Probability",
     "url": "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UPH 201",
   "title": "Introductory Physics III: Thermal and Modern Physics",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "physics",
   "semester": 3,
   "term": "Aug",
   "category": "core",
   "majors": [],
   "prerequisites": [
    "UPH 102"
   ],
   "description": "Thermodynamics, kinetic theory, relativity and an introduction to quantum, atomic, nuclear and particle physics, with a lab. One of the four semester-3 basic courses (choose three); completes the Physics basic core. Registered as UPH 201T (3:0) + UPH 201L (0:1).",
   "topics": [
    "Temperature and the first law of thermodynamics",
    "Kinetic theory of gases and Maxwell-Boltzmann statistics",
    "Heat engines, entropy and the second law",
    "Special relativity",
    "Introduction to quantum physics and basics of quantum mechanics",
    "Atomic, molecular and solid-state physics",
    "Nuclear physics",
    "Particle physics and cosmology"
   ],
   "books": [
    "R. A. Serway and J. W. Jewett, Physics for Scientists and Engineers",
    "H. D. Young and R. A. Freedman, University Physics",
    "K. Krane, Modern Physics",
    "A. Beiser, Modern Physics"
   ],
   "resources": [
    {
     "title": "MIT OCW 8.044 Statistical Physics I",
     "url": "https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/"
    },
    {
     "title": "MIT OCW 8.20 Introduction to Special Relativity",
     "url": "https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/"
    },
    {
     "title": "MIT OCW 8.04 Quantum Physics I",
     "url": "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UENG 101",
   "title": "Algorithms and Programming",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 3,
   "term": "Aug",
   "category": "elective",
   "majors": [],
   "prerequisites": [],
   "description": "Optional semester-3 elective for BS students (counts toward the assortment pool; semester-1 core for B.Tech Mathematics and Computing): implementing algorithms in Python and C. Registered as UENG 101T (3:0) + UENG 101L (0:1); replaced UE 101.",
   "topics": [
    "Python basics: types, expressions, conditionals, iteration, functions, recursion, modules",
    "Testing and debugging elementary algorithms",
    "Iterative algorithms: linear and binary search, string matching, iterative sorting",
    "Recursive algorithms: exponentiation and recursive sorting",
    "Asymptotic analysis, Big-O notation and recurrence relations",
    "Arrays vs linked lists; hash tables, binary search trees and heaps",
    "Simple graph algorithms: shortest paths and minimum spanning trees",
    "C vs Python: data types, C arrays vs lists, strings, argument passing",
    "Pointers and dynamic memory management in C",
    "Comparing runtime performance of Python and C implementations"
   ],
   "books": [
    "How to Think Like a Computer Scientist: Interactive Edition (Runestone Academy)",
    "R. G. Dromey, How to Solve it by Computer",
    "B. W. Kernighan and D. M. Ritchie, The C Programming Language",
    "R. Sedgewick, K. Wayne and R. Dondero, Introduction to Programming in Python"
   ],
   "resources": [
    {
     "title": "NPTEL: Programming, Data Structures and Algorithms Using Python (CMI)",
     "url": "https://nptel.ac.in/courses/106106145"
    },
    {
     "title": "MIT OCW 6.0001 Introduction to Computer Science and Programming in Python",
     "url": "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/"
    },
    {
     "title": "MIT OCW 6.006 Introduction to Algorithms",
     "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 102",
   "title": "Introduction to Music Appreciation",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (August term; semesters 1, 3 or 5): basics of music theory, then guided listening across Western classical, Indian and popular music.",
   "topics": [
    "Musical notation",
    "Rhythm, beats and time signatures",
    "Key signatures and scales",
    "Western classical music: Bach, Mozart and Beethoven",
    "Sufi, Hindustani, folk and Carnatic traditions",
    "Popular music: Indian cinema, English pop and rock"
   ],
   "books": [
    "R. Kamien, Music: An Appreciation",
    "D. Ihde, Listening and Voice: Phenomenologies of Sound",
    "J.-E. Berendt, The Third Ear: On Listening to the World"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 111",
   "title": "Designing Sustainably",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Transdisciplinary humanities-pool course (August term) on natural and nature-inspired designs of shelters and habitats, and what they suggest for sustainable building in a changing climate.",
   "topics": [
    "Nature-inspired technologies and biomimicry examples",
    "Animal architecture: shelters and habitats built by organisms",
    "Role of climate in the evolution of built structures",
    "Builder behaviour, materials, and how size and shape matter",
    "Experiments in sustainable structures to address climate change"
   ],
   "books": [
    "M. Hansell, Built by Animals",
    "W. R. Tschinkel, Ant Architecture",
    "W. Myers, Bio Design: Nature, Science, Creativity",
    "S. J. Gould, Size and Shape (essay)"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 112",
   "title": "Practical English Communication",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (August term) for learners of English as a second language: reading, academic writing and speaking, assessed through a reflective essay and graded presentations.",
   "topics": [
    "Listening skills and introducing yourself",
    "Reading strategies and genres; reading academic texts",
    "Critical reading and thinking in English",
    "Editing, paraphrasing, summarising and Cornell notes",
    "Writing analytical essays; reading argumentative papers",
    "Persuasive writing, rhetoric, syntax and style",
    "Interpersonal and phatic communication",
    "Public speaking and presenting yourself"
   ],
   "books": [
    "M. Hasan, Win Every Argument",
    "Course readings (Longfellow, Bacon, Lamb, Kamala Das, Le Guin and others)"
   ],
   "resources": [
    {
     "title": "NPTEL: Communication Skills (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/109104031"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 121",
   "title": "Legal System Fundamentals",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (August term) introducing the Indian legal system and the main branches of law.",
   "topics": [
    "Indian Constitution and legal framework",
    "Criminal law and procedure",
    "Civil procedure and the law of evidence",
    "Law of contracts",
    "Family law",
    "Law of torts, including consumer protection",
    "Environmental law and cyber law",
    "Intellectual property rights",
    "Introduction to international law"
   ],
   "books": [
    "D. D. Basu, Introduction to the Constitution of India",
    "Avtar Singh, Law of Contract and Specific Relief",
    "P. S. A. Pillai, Law of Tort",
    "P. Narayanan, Intellectual Property Law"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 130",
   "title": "Principles of Anthropology",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Activity-based humanities-pool introduction (August term) to anthropology and cultural diversity.",
   "topics": [
    "The four fields: cultural, biological, linguistic and archaeological anthropology",
    "Culture and identity",
    "Communication and language",
    "Belief systems",
    "Social structures",
    "Observation exercises and cross-cultural understanding"
   ],
   "books": [
    "C. Geertz, The Interpretation of Cultures",
    "K. J. Guest, Cultural Anthropology: A Toolkit for a Global Age",
    "R. H. Lavenda and E. A. Schultz, Anthropology: What Does It Mean to Be Human?"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 132",
   "title": "Basic Economics",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool introduction (August term) to micro- and macroeconomics using contextual, interdisciplinary material.",
   "topics": [
    "Supply and demand",
    "Consumer and producer behaviour",
    "Competition and monopoly",
    "The national economy and macroeconomics",
    "Trade and development",
    "Market failure",
    "Technology and the global economy"
   ],
   "books": [
    "N. Goodwin et al., Essentials of Economics in Context",
    "CORE, The Economy: Economics for a Changing World",
    "A. Szirmai, Socio-Economic Development"
   ],
   "resources": [
    {
     "title": "NPTEL: An Introduction to Microeconomics (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/109104125"
    },
    {
     "title": "MIT OCW 14.01 Principles of Microeconomics",
     "url": "https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 134",
   "title": "Methods of History",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool introduction (August term) to methods of historical inquiry and key debates in historiography.",
   "topics": [
    "The colonial project of history",
    "Key debates in history and historiography",
    "History of science",
    "Histories of religion, sexuality, gender and mental health",
    "Oral history",
    "Historicism and its problems"
   ],
   "books": [
    "E. H. Carr, What is History?",
    "M.-R. Trouillot, Silencing the Past",
    "T. S. Kuhn, The Structure of Scientific Revolutions",
    "R. Thapar, Time as a Metaphor of History: Early India"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 136",
   "title": "Foundations of Political Science",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool introduction (August term) to political science concepts, classical thinkers and modern Indian political thought.",
   "topics": [
    "Scope and methods of political science",
    "Nation, state and government",
    "Political theory: Plato, Aristotle, Hobbes, Locke and Rousseau",
    "Ideologies: liberalism, conservatism, socialism and communism",
    "Political systems: democracy, dictatorship and federalism",
    "Political behaviour, voting and participation",
    "Public policy as a process",
    "Decolonisation and modern Indian political thought (Gandhi, Ambedkar, Phule, Nehru, M. N. Roy)",
    "Constitution of India and international relations"
   ],
   "books": [
    "O. P. Gauba, Introduction to Political Theory",
    "R. Bhargava and A. Acharya, Political Theory: An Introduction",
    "D. D. Basu, Introduction to the Constitution of India"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Political Theory (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/109103141"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 137",
   "title": "Introduction to Psychology",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 1,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool introduction (August term) to the main concepts, theories and methods of psychology.",
   "topics": [
    "Psychological concepts, theories and methods",
    "Biological basis of behaviour",
    "Learning and memory",
    "Personality",
    "Psychiatric disorders",
    "Social dynamics"
   ],
   "books": [
    "D. G. Myers, Psychology",
    "J. W. Kalat, Introduction to Psychology",
    "D. Hockenbury and S. E. Hockenbury, Discovering Psychology"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Psychology (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/109104105"
    },
    {
     "title": "MIT OCW 9.00SC Introduction to Psychology",
     "url": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 100",
   "title": "Understanding India",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 2,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (January term; semesters 2, 4 or 6) introducing contemporary India through folk and vernacular arts and traditional knowledge.",
   "topics": [
    "Folk and vernacular art as windows into communities",
    "Oral literature, song, dance and theatre",
    "Traditional knowledge alongside scientific understanding",
    "Links between social life and scientific and technological development",
    "Studying the nation through lived experience rather than top-down narratives"
   ],
   "books": [
    "A. Dundes, Folklore Matters",
    "H. K. Bhabha, The Location of Culture",
    "A. L. Basham (ed.), A Cultural History of India",
    "C. P. Snow, The Two Cultures"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 101",
   "title": "Literary Theories and Appreciation",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 2,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool survey (January term) of literary theory and criticism with practical close-reading sessions.",
   "topics": [
    "Literary genres: early poetry, drama and the novel",
    "Formalism and structuralism",
    "Poststructuralism, postcolonialism and posthumanism",
    "Literature and science: the Leavis-Snow debate",
    "Reading and writing in the contemporary era",
    "Case readings: Frankenstein, The Minority Report, Malgudi Days"
   ],
   "books": [
    "T. Eagleton, Literary Theory: An Introduction",
    "M. Shelley, Frankenstein",
    "R. K. Narayan, Malgudi Days",
    "C. P. Snow, The Two Cultures"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 103",
   "title": "Explorations into Theatre and Visual Art",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 2,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (January term) combining theatre theory and practice with an introductory visual-art studio module.",
   "topics": [
    "Theatre theory: purpose, function, theatre vs cinema",
    "Drama: story, structure, characters and emotion",
    "Aristotle's Poetics, Bharata's Natya Shastra and the navarasa",
    "Units of a play: acting, set, properties, music, lighting, costume, direction",
    "Playwriting basics",
    "Visual language: line, form, colour, space and composition",
    "Hands-on art-making and observational practice"
   ],
   "books": [
    "J. Berger, Ways of Seeing",
    "A. W. White, The Elements of Graphic Design",
    "B. Edwards, Drawing on the Right Side of the Brain"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 110",
   "title": "Concepts of Archaeology",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 2,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool primer (January term) on archaeological techniques, with an emphasis on archaeoastronomy and Indian monuments.",
   "topics": [
    "Basics of archaeology",
    "Archaeology of the Indian subcontinent",
    "Megaliths, stupas and temples of different periods and regions",
    "Introduction to astronomy; astronomy and ritual in history",
    "Megalithic astronomy: Stonehenge, Newgrange and other alignments",
    "Indian examples: Nilaskal, Byse and sun-facing temples",
    "Field observation techniques and surveys"
   ],
   "books": [
    "C. Ruggles, Ancient Astronomy",
    "G. Magli, Archaeoastronomy: Introduction to the Science of Stars and Stones",
    "E. C. Krupp, Echoes of the Ancient Skies"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 133",
   "title": "Economic Life in Contemporary India",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 2,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (January term) applying economic concepts to livelihoods, development and inequality in contemporary India.",
   "topics": [
    "Everyday economic life and human well-being",
    "Development",
    "The state and the market",
    "Caste and gender",
    "Urbanity",
    "Inequality"
   ],
   "books": [
    "J. Dreze and A. Sen, An Uncertain Glory",
    "S. Thorat and K. Newman, Blocked by Caste",
    "N. K. Bharti, L. Chancel, T. Piketty and A. Somanchi, Income and Wealth Inequality in India, 1922-2023"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 135",
   "title": "Perspectives from Philosophy",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 2,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool course (January term) examining Indian culture and everyday life from a philosophical perspective.",
   "topics": [
    "Philosophy as inquiry into existence, knowledge, values, reason and mind",
    "Western characterisations of Indian culture",
    "Science, ritual and tradition in daily life",
    "Building a scientific yet relatable perspective on Indian culture",
    "Discussion of everyday cultural questions"
   ],
   "books": [
    "S. N. Balagangadhara and S. Rao, What Does It Mean to Be 'Indian'?",
    "Articles on hipkapi.com (course readings)"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 220",
   "title": "India: Dialogues that Matter",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 4,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Humanities-pool discussion course for semesters 4 and 6 (January term) on Indian polity, policy and society.",
   "topics": [
    "Integration and the creation of the Indian state",
    "From unitary to federal: evolution of the Republic",
    "Electoral democracy",
    "Public policy making: executive, legislature and judiciary",
    "Demography and the demographic dividend",
    "Science and technology in policy making",
    "India's foreign policy since 1947",
    "Climate change and the Indian state",
    "Social justice, the North-East and regional divides",
    "How India is defended"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UHS 231",
   "title": "Essentials of Critical Thinking",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "humanities",
   "semester": 4,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Activity- and discussion-based humanities-pool course for semesters 4 and 6 (January term) on critical-thinking skills; no textbook, readings are handouts.",
   "topics": [
    "Analysing and connecting topics and ideas",
    "Looking at data and information from multiple perspectives",
    "Identifying biases in one's own thinking",
    "Evaluating media reports and social-media forwards",
    "Forming informed opinions and balanced decisions",
    "Communicating reasoned arguments"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UE 201",
   "title": "Introduction to Scientific Computing",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "cs",
   "semester": 5,
   "term": "Aug",
   "category": "elective",
   "majors": [],
   "prerequisites": [
    "UENG 101"
   ],
   "description": "UG engineering course (assortment pool from batch 2022): numerical methods with hands-on implementation. Equivalent to DS 288; if UE 201 is offered, students should register for UE 201.",
   "topics": [
    "Number representation, stability, convergence and error analysis",
    "Interpolation: Lagrange, Newton divided differences, Neville",
    "Root finding: bisection, Newton-Raphson, secant, regula falsi, Ridders, Steffensen",
    "Data analysis and fitting: goodness of fit and chi-square test",
    "Numerical integration: Newton-Cotes, Gaussian quadrature, Romberg, importance sampling",
    "Numerical differentiation",
    "Euler and Runge-Kutta methods for ODEs",
    "Fourier series and transforms; sampling theory, DFT and FFT",
    "Simple computer implementation exercises"
   ],
   "books": [
    "E. Kreyszig, Advanced Engineering Mathematics",
    "W. H. Press et al., Numerical Recipes",
    "F. B. Hildebrand, Introduction to Numerical Analysis"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.330 Introduction to Numerical Analysis",
     "url": "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/"
    },
    {
     "title": "MIT OCW 2.086 Numerical Computation for Mechanical Engineers",
     "url": "https://ocw.mit.edu/courses/2-086-numerical-computation-for-mechanical-engineers-spring-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UE 203",
   "title": "Introduction to Sensor Technologies for Biomedical Applications",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "engineering",
   "semester": 4,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [],
   "description": "UG engineering course (assortment pool from batch 2022) on microfabrication and sensors for medical devices, with cleanroom lab work. Registered as UE 203T (2:0) + UE 203L (0:1); only one of CH 202, DS 288, DS 289 and UE 203 counts.",
   "topics": [
    "Sensors, MEMS and electronic systems overview",
    "Cleanroom protocols, safety and contamination",
    "Physical and chemical vapour deposition",
    "Photolithography: masks, photoresists and mask aligners",
    "Wet and dry etching, RIE and DRIE, lift-off",
    "Process flows for microheaters, interdigitated electrodes, gas and force sensors",
    "Diffusion, ion implantation and MEMS packaging",
    "Technologies for ECG, EEG and ECoG",
    "Microfluidic chips and biosensors for diagnosis",
    "Lab: wafer cleaning, e-beam evaporation, lithography, PDMS soft lithography, device testing"
   ],
   "books": [
    "M. J. Madou, Fundamentals of Microfabrication",
    "J. D. Plummer, M. Deal and P. D. Griffin, Silicon VLSI Technology",
    "S. M. Sze, VLSI Technology"
   ],
   "resources": [
    {
     "title": "MIT OCW 6.777J Design and Fabrication of Microelectromechanical Devices",
     "url": "https://ocw.mit.edu/courses/6-777j-design-and-fabrication-of-microelectromechanical-devices-spring-2007/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UE 204",
   "title": "Elements of Solid Mechanics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "engineering",
   "semester": 4,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [],
   "description": "UG engineering course (assortment pool from batch 2022): stress, strain and the mechanics of bars, beams, shafts and columns. Only one of UE 204, PD 202 and AE 221 counts.",
   "topics": [
    "Axial and shear stress, Hooke's law and stress resultants",
    "Axially loaded members and torsion of circular bars",
    "Shear force, bending moment and axial thrust",
    "Simple bending; bending and shear stresses in beams",
    "2D stress, principal stresses and strains, Mohr's circle",
    "Pressure vessels, combined stresses and failure theories",
    "Deflection of beams and statically indeterminate beams",
    "Unsymmetrical bending and the shear centre",
    "Buckling of columns",
    "Energy methods, virtual work and Castigliano's theorems"
   ],
   "books": [
    "J. M. Gere and S. P. Timoshenko, Mechanics of Materials",
    "E. P. Popov, Engineering Mechanics of Solids",
    "S. H. Crandall and N. C. Dahl, An Introduction to the Mechanics of Solids"
   ],
   "resources": [
    {
     "title": "NPTEL: Strength of Materials (IIT Madras)",
     "url": "https://nptel.ac.in/courses/112106319"
    },
    {
     "title": "MIT OCW 2.001 Mechanics and Materials I",
     "url": "https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 102",
   "title": "Introduction to Computer Systems",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "cs",
   "semester": 4,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [
    "UENG 101"
   ],
   "description": "B.Tech (Mathematics and Computing) core course listed among UG engineering courses BS students may take as assortment electives: how programs run on hardware and the operating system.",
   "topics": [
    "Programs as instructions and data; instruction execution",
    "Representation of signed integers and reals",
    "Program execution: function call and return, memory layout, exceptions",
    "Overview of system software",
    "Memory hierarchy and locality",
    "Operating system concepts: processes, virtual memory and files",
    "Concurrency and parallelism"
   ],
   "books": [
    "R. E. Bryant and D. R. O'Hallaron, Computer Systems: A Programmer's Perspective"
   ],
   "resources": [
    {
     "title": "MIT OCW 6.004 Computation Structures",
     "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 103A",
   "title": "Discrete Mathematics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "cs",
   "semester": 4,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [],
   "description": "B.Tech (Mathematics and Computing) semester-2 core (UMC 103A, 3:0, from batch 2025; UMC 103, 2:0, earlier). Not on the BS engineering list, but usable as an assortment elective with approval.",
   "topics": [
    "Propositional logic, tautologies, equivalences and normal forms",
    "Predicates, quantifiers and rules of inference",
    "Sets, cardinality, relations, functions, partial and total orders",
    "Induction, strong induction, well-ordering and structural induction",
    "Counting: pigeonhole principle, permutations, combinations, binomial identities",
    "Recurrence relations and generating functions",
    "Inclusion-exclusion and discrete probability",
    "Graphs: matchings and Hall's theorem, connectivity, Euler and Hamiltonian circuits, colouring, trees"
   ],
   "books": [
    "K. H. Rosen, Discrete Mathematics and its Applications",
    "W. K. Grassmann and J.-P. Tremblay, Logic and Discrete Mathematics",
    "E. Lehman, F. T. Leighton and A. R. Meyer, Mathematics for Computer Science"
   ],
   "resources": [
    {
     "title": "NPTEL: Discrete Mathematics (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/111104026"
    },
    {
     "title": "NPTEL: Discrete Mathematical Structures (IIT Madras)",
     "url": "https://nptel.ac.in/courses/106106094"
    },
    {
     "title": "MIT OCW 6.042J Mathematics for Computer Science",
     "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 201",
   "title": "Data Structures and Algorithms",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 5,
   "term": "Aug",
   "category": "elective",
   "majors": [],
   "prerequisites": [
    "UENG 101"
   ],
   "description": "UG computing course (semester-3 core for B.Tech Mathematics and Computing) open to BS students as an assortment elective.",
   "topics": [
    "Arrays, linked lists, stacks and queues",
    "Asymptotic complexity",
    "Heaps and balanced search trees",
    "Divide and conquer",
    "Greedy algorithms",
    "Dynamic programming",
    "Graph algorithms: traversals, shortest paths, minimum spanning trees",
    "Union-find and hashing",
    "Amortised analysis and splay trees"
   ],
   "books": [
    "M. A. Weiss, Data Structures and Algorithm Analysis in C",
    "J. Kleinberg and E. Tardos, Algorithm Design",
    "T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein, Introduction to Algorithms"
   ],
   "resources": [
    {
     "title": "NPTEL: Data Structures and Algorithms (IIT Delhi)",
     "url": "https://nptel.ac.in/courses/106102064"
    },
    {
     "title": "MIT OCW 6.006 Introduction to Algorithms",
     "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 202",
   "title": "Numerical Methods",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 5,
   "term": "Aug",
   "category": "elective",
   "majors": [],
   "prerequisites": [
    "UMA 102"
   ],
   "description": "B.Tech (Mathematics and Computing) semester-3 core (handbook detail title: Introduction to Numerical Methods). Not on the BS engineering list, but usable as an assortment elective with approval.",
   "topics": [
    "Algebraic and transcendental equations; iteration, convergence and Newton-Raphson",
    "Polynomial and simultaneous linear equations: Gauss method, relaxation, error estimates",
    "Numerical integration: Euler-Maclaurin, Newton-Cotes, Gaussian quadrature, multiple integrals",
    "ODEs: Euler, Adams, Runge-Kutta and predictor-corrector methods; stability",
    "Stiff equations",
    "Boundary-value problems: shooting and Galerkin methods",
    "Finite-difference methods for PDEs: stability and convergence",
    "Finite element methods"
   ],
   "books": [
    "R. L. Burden and J. D. Faires, Numerical Analysis",
    "W. H. Press et al., Numerical Recipes",
    "S. D. Conte and C. de Boor, Elementary Numerical Analysis"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.330 Introduction to Numerical Analysis",
     "url": "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/"
    },
    {
     "title": "NPTEL: Numerical Solution of Ordinary and Partial Differential Equations (IIT Roorkee)",
     "url": "https://nptel.ac.in/courses/111107063"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 203",
   "title": "Introduction to Artificial Intelligence and Machine Learning",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 6,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [
    "UMA 201"
   ],
   "description": "UG computing course (semester-4 core for B.Tech Mathematics and Computing) open to BS students as an assortment elective.",
   "topics": [
    "Supervised, unsupervised and reinforcement learning paradigms",
    "Bayes classifier, risk minimisation and generalisation error",
    "Perceptron, logistic regression, least squares and regularisation",
    "Kernel methods and SVMs",
    "Multilayer perceptrons, CNNs and other neural networks",
    "Classifier ensembles and AdaBoost",
    "Generative models; maximum likelihood and Bayesian estimation",
    "Latent variables, EM algorithm and graphical models",
    "Deep generative models, PCA and ICA",
    "Markov decision processes and reinforcement learning"
   ],
   "books": [
    "C. M. Bishop, Pattern Recognition and Machine Learning",
    "S. Shalev-Shwartz and S. Ben-David, Understanding Machine Learning",
    "K. Murphy, Machine Learning: A Probabilistic Perspective",
    "I. Goodfellow, Y. Bengio and A. Courville, Deep Learning"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Machine Learning (IIT Madras)",
     "url": "https://nptel.ac.in/courses/106106139"
    },
    {
     "title": "MIT OCW 6.036 Introduction to Machine Learning",
     "url": "https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 205",
   "title": "Automata Theory and Computability",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 6,
   "term": "Jan",
   "category": "elective",
   "majors": [],
   "prerequisites": [],
   "description": "UG computing course (semester-4 core for B.Tech Mathematics and Computing; listed as Automata and Computability) open to BS students as an assortment elective.",
   "topics": [
    "Deterministic and non-deterministic finite automata; regular expressions",
    "Pumping lemma, Myhill-Nerode theorem and ultimate periodicity",
    "Buchi's logical characterisation of regular languages",
    "Context-free grammars, Chomsky normal form, pumping lemma for CFLs",
    "Pushdown automata, equivalence with CFGs, deterministic PDAs",
    "Parikh's theorem and the Chomsky-Schutzenberger theorem",
    "Turing machines and computable functions",
    "Recursive and recursively enumerable languages; the halting problem",
    "Reductions and Rice's theorem",
    "Godel's incompleteness theorem"
   ],
   "books": [
    "D. Kozen, Automata and Computability",
    "J. E. Hopcroft and J. D. Ullman, Introduction to Automata Theory, Languages and Computation"
   ],
   "resources": [
    {
     "title": "NPTEL: Theory of Computation (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/106104028"
    },
    {
     "title": "NPTEL: Theory of Automata, Formal Languages and Computation (IIT Madras)",
     "url": "https://nptel.ac.in/courses/106106049"
    },
    {
     "title": "MIT OCW 18.404J Theory of Computation",
     "url": "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMC 301",
   "title": "Applied Data Science and Artificial Intelligence",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 5,
   "term": "Aug",
   "category": "elective",
   "majors": [],
   "prerequisites": [
    "UMA 201"
   ],
   "description": "UG computing course (soft core for B.Tech Mathematics and Computing) open to BS students as an assortment elective: end-to-end, practical data science and deep learning.",
   "topics": [
    "Framing data-science problems; types of analytics; a six-step process",
    "Exploratory data analysis and hypothesis testing; A/B testing",
    "Preprocessing: distributions, imputation and outlier handling",
    "Tabular data: CART, random forests, gradient-boosted models",
    "Feature importance, cross-validation and the development-testing paradigm",
    "Neural networks: SGD, backpropagation and hyperparameter tuning",
    "Computer vision with transfer learning",
    "NLP with bag-of-words and transformer models (BERT, GPT)",
    "Taking models to production (LLMOps)"
   ],
   "books": [
    "A. Geron, Hands-On Machine Learning with Scikit-Learn, Keras and TensorFlow",
    "F. Chollet, Deep Learning with Python",
    "S. Raschka et al., Machine Learning with PyTorch and Scikit-Learn",
    "L. Tunstall, L. von Werra and T. Wolf, Natural Language Processing with Transformers"
   ],
   "resources": [
    {
     "title": "MIT OCW 15.071 The Analytics Edge",
     "url": "https://ocw.mit.edu/courses/15-071-the-analytics-edge-spring-2017/"
    },
    {
     "title": "MIT OCW 6.036 Introduction to Machine Learning",
     "url": "https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UI 202",
   "title": "In-semester Project",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "interdisciplinary",
   "semester": 4,
   "term": "Jan",
   "category": "project",
   "majors": [],
   "prerequisites": [],
   "description": "Optional 1-credit research project in semester 4, counted toward the assortment pool. Only one of UI 202, UI 301 and UI 302 may be taken.",
   "topics": [
    "Find a faculty member willing to host a UG project",
    "Inform the major discipline coordinator and the UG office",
    "Carry out the project during the semester",
    "Write a report for the project advisor",
    "Committee evaluation (written, or written and oral) and grade"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UI 301",
   "title": "In-semester Project",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "interdisciplinary",
   "semester": 5,
   "term": "Aug",
   "category": "project",
   "majors": [],
   "prerequisites": [],
   "description": "Optional 1-credit research project in semester 5, counted toward the assortment pool. Not allowed if UI 202 was taken; only one of UI 202, UI 301 and UI 302 may be taken.",
   "topics": [
    "Find a faculty member willing to host a UG project",
    "Inform the major discipline coordinator and the UG office",
    "Carry out the project during the semester",
    "Write a report for the project advisor",
    "Committee evaluation (written, or written and oral) and grade"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UI 302",
   "title": "In-semester Project",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "interdisciplinary",
   "semester": 6,
   "term": "Jan",
   "category": "project",
   "majors": [],
   "prerequisites": [],
   "description": "Optional 1-credit research project in semester 6, counted toward the assortment pool. Not allowed if UI 202 or UI 301 was taken.",
   "topics": [
    "Find a faculty member willing to host a UG project",
    "Inform the major discipline coordinator and the UG office",
    "Carry out the project during the semester",
    "Write a report for the project advisor",
    "Committee evaluation (written, or written and oral) and grade"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 205",
   "title": "Introductory Physiology",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 101",
    "UBL 102",
    "UBL 201"
   ],
   "description": "Biology major core (semester 4): mammalian and plant physiology. Counts as an elective for a Biology minor.",
   "topics": [
    "Internal environment and feedback control",
    "Renal physiology, body fluids and urine formation",
    "Membrane transport: transporters, pumps and ion channels",
    "Cell signalling and endocrine regulation",
    "Hormonal regulation of energy and calcium metabolism",
    "Hormonal control of reproduction, pregnancy and lactation",
    "Heart: cardiac muscle, cardiac cycle and electrical conduction",
    "Arteries and veins, blood pressure, capillary exchange and lymphatics",
    "Plant organs, cell walls, phytochrome and light signalling",
    "Plant hormones, photosynthesis, transport, flowering, senescence and stress"
   ],
   "books": [
    "J. E. Hall, Guyton and Hall Textbook of Medical Physiology",
    "J. L. Jameson and L. J. De Groot, Endocrinology",
    "L. Taiz and E. Zeiger, Plant Physiology"
   ],
   "resources": [
    {
     "title": "MIT OCW HST.542J Quantitative Physiology: Organ Transport Systems",
     "url": "https://ocw.mit.edu/courses/hst-542j-quantitative-physiology-organ-transport-systems-spring-2004/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 206",
   "title": "Experiments in Biochemistry and Physiology",
   "credits": "0:2",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 4,
   "term": "Jan",
   "category": "lab",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 101",
    "UBL 102",
    "UBL 201"
   ],
   "description": "Biology major core lab (semester 4); counts as an elective for a Biology minor.",
   "topics": [
    "Expression of recombinant proteins",
    "Protein purification and characterisation",
    "Quantitation of proteins with biochemical assays",
    "Immunoassays: solid-phase assays and Western blotting",
    "Enzyme assays and specific activity",
    "Metabolic activity of cells and their susceptibility to drugs"
   ],
   "books": [],
   "resources": [
    {
     "title": "NPTEL: Genetic Engineering and Applications (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/102103013"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 207",
   "title": "General Biochemistry",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 101",
    "UBL 102",
    "UBL 201"
   ],
   "description": "Biology major core and Biology minor core (semester 4).",
   "topics": [
    "Biochemical properties of proteins, nucleic acids, lipids and carbohydrates",
    "Protein structure, sequencing, purification and characterisation",
    "Methods of DNA sequencing",
    "Biological membranes and membrane proteins",
    "Nucleic acid structure and protein-nucleic acid interactions",
    "Enzymes, enzyme kinetics and mechanisms",
    "Design of metabolism: catabolism and anabolism",
    "Glycolysis, citric acid cycle and oxidative phosphorylation",
    "Gluconeogenesis and fatty acid metabolism",
    "Integration of metabolism"
   ],
   "books": [
    "D. Voet and J. G. Voet, Biochemistry",
    "J. M. Berg, J. L. Tymoczko and L. Stryer, Biochemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Structure and Functions of Biomolecules (IIT Delhi)",
     "url": "https://nptel.ac.in/courses/104102016"
    },
    {
     "title": "MIT OCW 7.05 General Biochemistry",
     "url": "https://ocw.mit.edu/courses/7-05-general-biochemistry-spring-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 301L",
   "title": "Experiments in Microbiology",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "lab",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 102"
   ],
   "description": "Biology major core lab (semester 5); counts as an elective for a Biology minor.",
   "topics": [
    "Microbial growth curves",
    "Microbial nutritional requirements",
    "Genetic engineering techniques and plasmid isolation",
    "Creating genetic knockouts in bacteria",
    "Bacterial infection in cell-culture systems",
    "Estimating infection by CFU counts and fluorescence"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 307L",
   "title": "Experiments in Ecology and Evolution",
   "credits": "0:2",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "lab",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 101"
   ],
   "description": "Biology major core lab (semester 5) with a mandatory field trip; counts as an elective for a Biology minor.",
   "topics": [
    "Field methods, lab manipulations and computer simulations",
    "Niche and population dynamics",
    "Competition, predation and trophic interactions",
    "Evolution, adaptation, natural and sexual selection",
    "Conservation",
    "Scientific communication: oral presentations and documentaries",
    "Field trip with an independent research project"
   ],
   "books": [],
   "resources": [
    {
     "title": "NPTEL: An Introduction to Evolutionary Biology (IISER Pune)",
     "url": "https://nptel.ac.in/courses/102106751"
    },
    {
     "title": "MIT OCW 1.018J Ecology I: The Earth System",
     "url": "https://ocw.mit.edu/courses/1-018j-ecology-i-the-earth-system-fall-2009/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 309",
   "title": "Genetics",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "major-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 102"
   ],
   "description": "Biology major and minor elective (semester 5).",
   "topics": [
    "Mendel's principles and their extensions",
    "Chromosomal inheritance and gene mapping",
    "DNA structure and replication",
    "Gene mutation analysis",
    "Gene expression and genome analysis",
    "Gene regulation in prokaryotes and eukaryotes",
    "Epigenetics",
    "Genetics of development and of cancer",
    "Population genetics"
   ],
   "books": [
    "L. Hartwell, M. Goldberg, J. Fischer and L. Hood, Genetics: From Genes to Genomes (6th ed.)"
   ],
   "resources": [
    {
     "title": "MIT OCW 7.03 Genetics",
     "url": "https://ocw.mit.edu/courses/7-03-genetics-fall-2004/"
    },
    {
     "title": "NPTEL: Functional Genomics (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/102104056"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 302",
   "title": "Developmental Biology",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 201"
   ],
   "description": "Biology major core (semester 6); counts as an elective for a Biology minor.",
   "topics": [
    "History and concepts of developmental biology; model organisms",
    "Cellularisation, cleavage and gastrulation",
    "Cell-type determination and organogenesis",
    "Morphogenetic movements, differentiation and cell interactions",
    "Differences between animal and plant development",
    "Plant embryogenesis, axis specification and pattern formation",
    "Shoot and root meristems; vegetative and floral patterning",
    "Stem cells and regeneration",
    "Evolution of developmental mechanisms"
   ],
   "books": [
    "L. Wolpert and C. Tickle, Principles of Development",
    "S. F. Gilbert, Developmental Biology",
    "J. M. W. Slack, Essential Developmental Biology",
    "O. Leyser and S. Day, Mechanisms in Plant Development"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Developmental Biology (IIT Madras)",
     "url": "https://nptel.ac.in/courses/102106084"
    },
    {
     "title": "MIT OCW 7.22 Developmental Biology",
     "url": "https://ocw.mit.edu/courses/7-22-developmental-biology-fall-2005/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 303",
   "title": "Experiments in Molecular Biophysics",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "biology",
   "semester": 6,
   "term": "Jan",
   "category": "lab",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UB 207"
   ],
   "description": "Biology major core lab (semester 6); counts as an elective for a Biology minor.",
   "topics": [
    "UV spectroscopy of proteins: quantitation and extinction coefficients",
    "Ellman's assay for free sulfhydryl groups",
    "Protein fluorescence and acrylamide quenching",
    "CD spectroscopy of proteins: helical content",
    "CD of DNA: G-quadruplex formation",
    "UV melting of DNA and buffer effects",
    "Computational biophysics: molecular visualisation"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 304",
   "title": "Experiments in Neurobiology",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "biology",
   "semester": 6,
   "term": "Jan",
   "category": "lab",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "NS 201",
    "NS 202"
   ],
   "description": "Biology major and minor elective lab (semester 6). Prerequisite: NS 201 or NS 202 (August, 2:0).",
   "topics": [
    "Organisation of the vertebrate nervous system",
    "Tissue sectioning; primary neuronal cultures and imaging",
    "Recording and manipulating activity of live neurons",
    "Rate coding and stimulation",
    "Conduction velocity: effects of temperature and stretch",
    "Neuropharmacology (nicotine, MSG)",
    "Measuring the somatosensory homunculus",
    "EEG: alpha rhythm and surprise potentials",
    "Building a blink interface from eye potentials"
   ],
   "books": [],
   "resources": [
    {
     "title": "NPTEL: Neurobiology (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/102104099"
    },
    {
     "title": "MIT OCW 9.01 Introduction to Neuroscience",
     "url": "https://ocw.mit.edu/courses/9-01-introduction-to-neuroscience-fall-2007/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CH 248",
   "title": "Molecular Systems Biology",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "biology",
   "semester": 6,
   "term": "Jan",
   "category": "major-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [],
   "description": "Chemical Engineering course counted as a Biology major/minor elective; also an elective for the Bioengineering minor.",
   "topics": [
    "Properties of biomolecules and biomolecular forces",
    "Single-molecule experimental techniques",
    "Molecular motors",
    "Molecular heterogeneity and self-organisation",
    "Enzyme kinetics",
    "Modelling cellular reactions and processes",
    "Fluctuations, noise and cellular variability",
    "Biological networks",
    "Modelling bioprocess dynamics and cell signalling"
   ],
   "books": [
    "P. Nelson, Biological Physics: Energy, Information, Life",
    "E. Klipp et al., Systems Biology",
    "U. Alon, An Introduction to Systems Biology"
   ],
   "resources": [
    {
     "title": "NPTEL: Computational Systems Biology (IIT Madras)",
     "url": "https://nptel.ac.in/courses/102106068"
    },
    {
     "title": "MIT OCW 8.591J Systems Biology",
     "url": "https://ocw.mit.edu/courses/8-591j-systems-biology-fall-2014/"
    },
    {
     "title": "MIT OCW 8.592J Statistical Physics in Biology",
     "url": "https://ocw.mit.edu/courses/8-592j-statistical-physics-in-biology-spring-2011/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "CH 242",
   "title": "Special Topics in Theoretical Biology",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "major-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [],
   "description": "Chemical Engineering course counted as a Biology major/minor elective (semester 5 or 7): mathematical models of disease, populations, cells and immunity.",
   "topics": [
    "Why theoretical studies of biology",
    "Epidemiology: spatio-temporal spread, vaccination and interventions",
    "Population dynamics, predator-prey systems and microbiomes",
    "Viral dynamics and within-host models (HIV, SARS-CoV-2)",
    "Drug pharmacokinetics and compartmental models",
    "Molecular evolution, phylogenetics and antimicrobial resistance",
    "Biological networks, cell signalling and fate decisions",
    "Innate and adaptive immune responses; immunomodulation",
    "Cancer and ageing",
    "Deterministic, stochastic and data-driven modelling approaches"
   ],
   "books": [
    "J. D. Murray, Mathematical Biology I and II",
    "K. Raman, An Introduction to Computational Systems Biology",
    "U. Alon, An Introduction to Systems Biology"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Dynamical Models in Biology (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/102103056"
    },
    {
     "title": "NPTEL: Biomathematics (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/102101003"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "DS 201",
   "title": "Bioinformatics",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "major-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [],
   "description": "Biology major/minor elective and Bioengineering-minor elective. The Biology table of the 2025-26 handbook prints it as DS 301; the institute SoI and other handbook tables list it as DS 201.",
   "topics": [
    "Unix utilities and biological databases (PDB, SCOP, genome and small-molecule databases)",
    "Introduction to protein structure and how macromolecular structures are solved",
    "Protein structure analysis and visualisation",
    "Data mining with protein sequences and structures",
    "Short, multiple and genome sequence alignments",
    "Phylogenetic analysis",
    "Genome-context methods, RNA and transcriptome analysis",
    "Mass spectrometry in proteomics and metabolomics",
    "Molecular modelling, docking and dynamics simulation",
    "Algorithms and scaling challenges for big biological data"
   ],
   "books": [
    "C. Branden and J. Tooze, Introduction to Protein Structure",
    "D. W. Mount, Bioinformatics: Sequence and Genome Analysis",
    "A. D. Baxevanis and B. F. F. Ouellette (eds), Bioinformatics"
   ],
   "resources": [
    {
     "title": "NPTEL: BioInformatics: Algorithms and Applications (IIT Madras)",
     "url": "https://nptel.ac.in/courses/102106065"
    },
    {
     "title": "MIT OCW 7.91J Foundations of Computational and Systems Biology",
     "url": "https://ocw.mit.edu/courses/7-91j-foundations-of-computational-and-systems-biology-spring-2014/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "UB 400",
   "title": "Project: Biology",
   "credits": "0:16",
   "creditTotal": 16,
   "subject": "biology",
   "semester": 8,
   "term": "Jan",
   "category": "project",
   "majors": [
    "biology"
   ],
   "prerequisites": [],
   "description": "Compulsory bachelor's research project for Biology majors, normally worked on across semesters 7 and 8 and registered in semester 8.",
   "topics": [
    "Start lab work in the summer after semester 6 (recommended)",
    "Guide: Biological Sciences faculty, or other IISc faculty with a one-page proposal approved by the coordinators",
    "Scientists outside IISc cannot be project guides",
    "Tell the Biology coordinators your guide before semester 7",
    "Progress review at the end of semester 7",
    "Grading: faculty assessment 40%, independent referee 40%, presentation 20%",
    "Minimum pass grade D"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UB 500",
   "title": "Project: Biology (MS)",
   "credits": "0:20",
   "creditTotal": 20,
   "subject": "biology",
   "semester": 10,
   "term": "Jan",
   "category": "project",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UB 400"
   ],
   "description": "Master's project for the optional fifth (MS) year in Biology, alongside 12 course credits.",
   "topics": [
    "20-credit research project in the MS year",
    "12 course credits from BC, CES, CNS, MCB, MBU, DBG, DB/LS courses or Bioengineering",
    "Project report submitted, evaluated and graded",
    "Credits above 131 earned in the BS (up to 12, in Biology) can carry over"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 204",
   "title": "Thermodynamics and Electrochemistry",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 101",
    "UCY 102",
    "UCY 201"
   ],
   "description": "Chemistry major core (semester 4); counts as an elective for a Chemistry minor. Replaced UC 202 (2:0) from batch 2022.",
   "topics": [
    "Equations of state and the laws of thermodynamics",
    "State and path functions; energy, enthalpy, heat capacity and entropy",
    "Heat engines, free energy, chemical potential, activity",
    "Mixtures, chemical equilibrium and solution thermodynamics",
    "Phase transitions; unary and binary phase diagrams",
    "Electrode thermodynamics, Nernst equation and electrochemical cells",
    "Electrode kinetics: transition-state theory and the Butler-Volmer equation",
    "Mass transfer and cyclic voltammetry",
    "Interfaces and electrical double layers",
    "Electrolyte theory, Debye-Huckel theory and conductivity"
   ],
   "books": [
    "D. A. McQuarrie and J. D. Simon, Physical Chemistry: A Molecular Approach",
    "E. Fermi, Thermodynamics",
    "A. J. Bard and L. R. Faulkner, Electrochemical Methods",
    "J. Newman and K. E. Thomas-Alyea, Electrochemical Systems"
   ],
   "resources": [
    {
     "title": "NPTEL: Advanced Chemical Thermodynamics and Kinetics (IISER Mohali)",
     "url": "https://nptel.ac.in/courses/104106094"
    },
    {
     "title": "MIT OCW 5.60 Thermodynamics and Kinetics",
     "url": "https://ocw.mit.edu/courses/5-60-thermodynamics-kinetics-spring-2008/"
    },
    {
     "title": "MIT OCW 10.626 Electrochemical Energy Systems",
     "url": "https://ocw.mit.edu/courses/10-626-electrochemical-energy-systems-spring-2014/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 205",
   "title": "Inorganic Chemistry: Chemistry of Elements",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 102"
   ],
   "description": "Chemistry major core (semester 4); counts as an elective for a Chemistry minor. Replaced UC 204 (2:0). Prerequisite: UCY 102.",
   "topics": [
    "Hydrogen: ionic, covalent and metallic hydrides; hydrogen bonding",
    "Chemistry of lithium, beryllium and boron",
    "Nitrogen, oxygen and halogen groups",
    "MO theory of polyatomic molecules and distortions",
    "Bioinorganic chemistry of s- and p-block elements (Na, Ca, Mg, P, Cl)",
    "Lanthanides and actinides",
    "d-block elements: MO theory and periodic trends",
    "Oxidation states and EMFs of transition-metal groups"
   ],
   "books": [
    "D. F. Shriver and P. W. Atkins, Inorganic Chemistry",
    "J. E. Huheey, E. A. Keiter and R. L. Keiter, Inorganic Chemistry",
    "N. N. Greenwood and A. Earnshaw, Chemistry of the Elements",
    "F. A. Cotton and G. Wilkinson, Advanced Inorganic Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Basics in Inorganic Chemistry (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101121"
    },
    {
     "title": "MIT OCW 5.112 Principles of Chemical Science",
     "url": "https://ocw.mit.edu/courses/5-112-principles-of-chemical-science-fall-2005/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 206",
   "title": "Basic Organic Reactions",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 201"
   ],
   "description": "Chemistry major core (semester 4); counts as an elective for a Chemistry minor. Replaced UC 205 (2:0). Prerequisite: UCY 201.",
   "topics": [
    "Acids and bases: structural effects, kinetic vs thermodynamic acidity, acid/base catalysis",
    "Additions to C=C: halogens, hydrogen halides, hydration",
    "Epoxidation, dihydroxylation, ozonolysis, cyclopropanation, hydrogenation",
    "Carbonyl chemistry: additions, oxidation, reduction and rearrangements",
    "C-C bond formation involving carbonyls",
    "Pericyclic reactions: cycloadditions, electrocyclic, sigmatropic and group-transfer reactions",
    "Organometallic reagents: Grignard, organolithium, organocopper and organozinc"
   ],
   "books": [
    "R. O. C. Norman and J. M. Coxon, Principles of Organic Synthesis",
    "W. Carruthers and I. Coldham, Modern Methods of Organic Synthesis",
    "J. Clayden, N. Greeves, S. Warren and P. Wothers, Organic Chemistry",
    "F. A. Carey and R. J. Sundberg, Advanced Organic Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Pericyclic Reactions and Organic Photochemistry (IIT Madras)",
     "url": "https://nptel.ac.in/courses/104106077"
    },
    {
     "title": "MIT OCW 5.13 Organic Chemistry II",
     "url": "https://ocw.mit.edu/courses/5-13-organic-chemistry-ii-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UC 207",
   "title": "Instrumental Methods of Chemical Analysis",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 101",
    "UCY 102",
    "UCY 201"
   ],
   "description": "Chemistry major and minor core (semester 4). Registered as UC 207T (2:0) + UC 207L (0:1); same code for all batches.",
   "topics": [
    "Propagation of errors and statistical analysis of data",
    "Extraction, separation and chromatography",
    "Voltammetry, ion-selective electrodes and electroanalysis",
    "Atomic absorption and emission spectroscopy",
    "Electronic, fluorescence, IR and Raman spectroscopy",
    "NMR spectroscopy and 1D NMR for identification",
    "Mass spectrometry"
   ],
   "books": [
    "D. A. Skoog, D. M. West, F. J. Holler and S. R. Crouch, Fundamentals of Analytical Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Analytical Chemistry (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/104105084"
    },
    {
     "title": "NPTEL: Application of Spectroscopic Methods in Molecular Structure Determination (IIT Madras)",
     "url": "https://nptel.ac.in/courses/104106075"
    },
    {
     "title": "MIT OCW 5.35 Introduction to Experimental Chemistry",
     "url": "https://ocw.mit.edu/courses/5-35-introduction-to-experimental-chemistry-fall-2012/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 301",
   "title": "Organic and Inorganic Chemistry (Lab)",
   "credits": "0:3",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 5,
   "term": "Aug",
   "category": "lab",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 206"
   ],
   "description": "Chemistry major core lab (semester 5); counts as an elective for a Chemistry minor. Replaced UC 301 (0:1) from batch 2022.",
   "topics": [
    "Metal acetylacetonates, acetylferrocene and other complexes",
    "Alq3, VO(acac)2, Mn-salen and Cr complexes: synthesis and characterisation",
    "Suzuki-Miyaura coupling and column chromatography",
    "NMR of diamagnetic vs paramagnetic Ni(II) complexes",
    "Luminescent Eu(III) and Tb(III) complexes",
    "Cu(I)-catalysed click chemistry in micellar media",
    "Wittig and Grignard reactions; n-BuLi titration and lithiation",
    "Diels-Alder reaction, oxidation and stereoselective reduction",
    "Rearrangements: pinacol, Beckmann, Favorskii",
    "Coumarin and azo-dye synthesis"
   ],
   "books": [],
   "resources": [
    {
     "title": "MIT OCW 5.301 Chemistry Laboratory Techniques",
     "url": "https://ocw.mit.edu/courses/5-301-chemistry-laboratory-techniques-january-iap-2012/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CD 211",
   "title": "Physical Chemistry I: Quantum Chemistry and Group Theory",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 101"
   ],
   "description": "Chemistry major core (semester 5), shared with the Chemical Sciences Integrated PhD programme; counts as an elective for a Chemistry minor.",
   "topics": [
    "Postulates of quantum mechanics and operators",
    "Exactly solvable problems",
    "Perturbation and variational methods",
    "Huckel model",
    "Many-electron atoms, Slater determinants and the Hartree-Fock method",
    "Molecular quantum mechanics",
    "Point groups; reducible and irreducible representations",
    "Great orthogonality theorem and projection operators",
    "Applications to molecular orbitals, normal modes and spectroscopic selection rules"
   ],
   "books": [
    "I. N. Levine, Quantum Chemistry",
    "D. J. Griffiths, Introduction to Quantum Mechanics",
    "F. A. Cotton, Chemical Applications of Group Theory"
   ],
   "resources": [
    {
     "title": "NPTEL: Quantum Chemistry of Atoms and Molecules (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101124"
    },
    {
     "title": "MIT OCW 5.61 Physical Chemistry",
     "url": "https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CD 212",
   "title": "Inorganic Chemistry: Main Group and Coordination Chemistry",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 205"
   ],
   "description": "Chemistry major core (semester 5); counts as an elective for a Chemistry minor.",
   "topics": [
    "Hypervalent and low-valent main-group compounds",
    "Multiple bonding; chains, rings and cages",
    "Main-group organometallics; chemistry of Group 8 elements",
    "Spectral properties: Orgel and Tanabe-Sugano diagrams",
    "Magnetic properties of complexes",
    "Hydrolysis, substitution (trans effect) and isomerisation reactions",
    "Redox reactions",
    "Metal-metal bonding, clusters and mixed-valence systems"
   ],
   "books": [
    "P. Atkins et al., Shriver and Atkins' Inorganic Chemistry",
    "F. A. Cotton, G. Wilkinson et al., Advanced Inorganic Chemistry",
    "J. E. Huheey, E. A. Keiter, R. L. Keiter and O. K. Medhi, Inorganic Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Co-ordination Chemistry (Chemistry of Transition Elements) (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/104105033"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CD 213",
   "title": "Organic Chemistry: Structure and Reactivity",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 206"
   ],
   "description": "Chemistry major core (semester 5); counts as an elective for a Chemistry minor.",
   "topics": [
    "Stereochemistry and conformations, including medium rings; effect on reactivity",
    "Deducing mechanisms: kinetics, Hammond postulate, Curtin-Hammett principle",
    "Linear free-energy relationships and the Hammett equation",
    "Kinetic isotope effects and solvent effects",
    "Carbocations (classical and non-classical), carbanions and free radicals",
    "Carbenes, nitrenes, arynes, radical ions and diradicals",
    "Photochemistry and concerted reactions",
    "FMO theory and Woodward-Hoffmann rules"
   ],
   "books": [
    "E. V. Anslyn and D. A. Dougherty, Modern Physical Organic Chemistry",
    "M. B. Smith and J. March, March's Advanced Organic Chemistry",
    "F. A. Carey and R. J. Sundberg, Advanced Organic Chemistry, Part A",
    "T. H. Lowry and K. S. Richardson, Mechanism and Theory in Organic Chemistry"
   ],
   "resources": [
    {
     "title": "NPTEL: Mechanisms in Organic Chemistry (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101115"
    },
    {
     "title": "MIT OCW 5.43 Advanced Organic Chemistry",
     "url": "https://ocw.mit.edu/courses/5-43-advanced-organic-chemistry-spring-2007/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 302",
   "title": "Physical and Analytical Chemistry (Lab)",
   "credits": "0:3",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "lab",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UC 207"
   ],
   "description": "Chemistry major core lab (semester 6); counts as an elective for a Chemistry minor. Replaced UC 302 (0:1) from batch 2022.",
   "topics": [
    "Chemical kinetics",
    "Langmuir adsorption",
    "Potentiometric and conductometric analysis",
    "Cyclic voltammetry and flame photometry",
    "UV-visible and IR spectroscopy",
    "Solid-state synthesis and chemical analysis; thermogravimetry",
    "X-ray diffraction",
    "Electrical and magnetic properties of solids",
    "Vacuum techniques in preparative chemistry"
   ],
   "books": [
    "A. I. Vogel, Vogel's Textbook of Quantitative Chemical Analysis"
   ],
   "resources": [
    {
     "title": "MIT OCW 5.35 Introduction to Experimental Chemistry",
     "url": "https://ocw.mit.edu/courses/5-35-introduction-to-experimental-chemistry-fall-2012/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CY 303",
   "title": "Basic Organometallic Chemistry",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "CD 212"
   ],
   "description": "Chemistry major core (semester 6). From batch 2022 it is taken as CY 303 (the MSc Chemical Sciences course; SoI title Inorganic Chemistry-2: Organometallic Chemistry) instead of UC 303.",
   "topics": [
    "Structure and bonding; isolobal analogies",
    "Metal carbonyls",
    "Carbene and NHC complexes",
    "Olefin, acetylene, alkyl and allyl complexes; metallocenes",
    "Oxidative addition and reductive elimination",
    "Insertion, isomerisation and rearrangement reactions",
    "Catalysis: metathesis, hydrogenation and allylic activation",
    "C-C and C-X coupling reactions"
   ],
   "books": [
    "C. Elschenbroich, Organometallics",
    "B. D. Gupta and A. J. Elias, Basic Organometallic Chemistry"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CD 221",
   "title": "Physical Chemistry II: Statistical Mechanics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "CD 211"
   ],
   "description": "Chemistry major core (semester 6); counts as an elective for a Chemistry minor.",
   "topics": [
    "Thermodynamic postulates, potentials, stability and phase transitions",
    "Postulates of statistical mechanics: phase space, ensembles, ergodicity",
    "Canonical, grand canonical and isothermal-isobaric ensembles; fluctuations",
    "Fermi-Dirac and Bose-Einstein statistics",
    "Ideal monatomic and diatomic gases: partition functions",
    "Black-body radiation",
    "Einstein and Debye crystals; electrons in metals",
    "Non-ideal gases and virial coefficients",
    "Classical liquids: radial distribution function, Ornstein-Zernike equation, PY and HNC closures",
    "Debye-Huckel theory and the Ising model"
   ],
   "books": [
    "E. Fermi, Thermodynamics",
    "H. B. Callen, Thermodynamics and an Introduction to Thermostatistics",
    "D. A. McQuarrie, Statistical Mechanics",
    "D. Chandler, Introduction to Modern Statistical Mechanics"
   ],
   "resources": [
    {
     "title": "NPTEL: Applied Statistical Thermodynamics (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/103103355"
    },
    {
     "title": "MIT OCW 5.62 Physical Chemistry II",
     "url": "https://ocw.mit.edu/courses/5-62-physical-chemistry-ii-spring-2008/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "CD 222",
   "title": "Materials Chemistry",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "major-elective",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [],
   "description": "Chemistry major elective from batch 2022 (it was major core until batch 2021); counts as a Chemistry-minor elective.",
   "topics": [
    "Structure of solids, symmetry and crystal structures",
    "Preparation and characterisation of inorganic solids",
    "Crystal defects and non-stoichiometry",
    "Phase diagrams and phase transitions",
    "Kinetics of phase transformations",
    "Structure-property relations in ceramics, glasses and polymers",
    "Composites and nanomaterials",
    "Magnetic, electrical, optical, thermal and mechanical properties of solids"
   ],
   "books": [
    "A. R. West, Solid State Chemistry and its Applications",
    "J. F. Shackelford, Introduction to Materials Science for Engineers"
   ],
   "resources": [
    {
     "title": "NPTEL: Solid State Chemistry (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/104104101"
    },
    {
     "title": "MIT OCW 3.091 Introduction to Solid-State Chemistry",
     "url": "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "CD 223",
   "title": "Organic Synthesis",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 206",
    "CD 213"
   ],
   "description": "Chemistry major core (semester 6). Prerequisites for UG students: UCY 206 and CD 213.",
   "topics": [
    "Reductions and oxidations of C-C and C-heteroatom bonds",
    "Selectivity and reactivity of reagents",
    "C-C bond formation via ionic, radical, concerted and organometallic mechanisms",
    "Retrosynthetic (antithetic) analysis and synthons",
    "Linear and convergent multi-step synthesis",
    "Case studies of natural and unnatural product synthesis"
   ],
   "books": [
    "H. O. House, Modern Synthetic Reactions",
    "M. B. Smith, Organic Synthesis",
    "E. J. Corey and X.-M. Cheng, The Logic of Chemical Synthesis",
    "S. Warren, Designing Organic Syntheses"
   ],
   "resources": [
    {
     "title": "NPTEL: Principles of Organic Synthesis (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/104103022"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UC 402",
   "title": "Molecular Spectroscopy, Dynamics and Photochemistry",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 7,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "CD 211"
   ],
   "description": "Chemistry major core (semester 7); the PG equivalent in the institute SoI is CD 402.",
   "topics": [
    "Molecular energy levels and symmetry; polyatomic rotations and normal modes",
    "Electronic states and conical intersections",
    "Time-dependent perturbation theory and selection rules",
    "Microwave, IR, Raman and electronic spectroscopy",
    "Collisional energy transfer",
    "Unimolecular and bimolecular reactions; molecularity, order and rate laws",
    "Collision theory, transition-state theory and RRKM theory",
    "Photochemistry: quantum yield, chemiluminescence and bioluminescence",
    "Photophysics and kinetics"
   ],
   "books": [
    "I. N. Levine, Molecular Spectroscopy",
    "J. L. McHale, Molecular Spectroscopy",
    "J. I. Steinfeld, J. S. Francisco and W. L. Hase, Chemical Kinetics and Dynamics",
    "K. J. Laidler, Chemical Kinetics"
   ],
   "resources": [
    {
     "title": "NPTEL: Molecular Spectroscopy: A Physical Chemist's Perspective (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101099"
    },
    {
     "title": "MIT OCW 5.80 Small-Molecule Spectroscopy and Dynamics",
     "url": "https://ocw.mit.edu/courses/5-80-small-molecule-spectroscopy-and-dynamics-fall-2008/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UCY 400",
   "title": "Project: Chemistry",
   "credits": "0:12",
   "creditTotal": 12,
   "subject": "chemistry",
   "semester": 8,
   "term": "Jan",
   "category": "project",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [],
   "description": "Compulsory bachelor's research project for Chemistry majors (12 credits from batch 2022; UC 400 with 14 credits earlier).",
   "topics": [
    "Research under a Chemical Sciences Division faculty member chosen by mutual consent",
    "Work can begin at the end of semester 6",
    "Register for the project at the start of semester 8",
    "Project report near the end of the semester",
    "Short presentation of novel findings",
    "Evaluation by a committee of Chemical Sciences faculty; minimum pass grade D"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UC 500",
   "title": "Project: Chemistry (MS)",
   "credits": "0:20",
   "creditTotal": 20,
   "subject": "chemistry",
   "semester": 10,
   "term": "Jan",
   "category": "project",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UCY 400"
   ],
   "description": "Master's project for the optional fifth (MS) year in Chemistry, alongside 12 course credits.",
   "topics": [
    "20-credit research project in the MS year",
    "12 course credits (200/300 level): at least 6 within the Chemical Sciences Division plus 6 from any division, or all 12 within the Division",
    "Project report submitted, evaluated and graded",
    "Credits above 131 earned in the BS (up to 12, in Chemistry) can carry over"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UEES 206",
   "title": "Experimental Methods in Environmental Chemistry",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "EES major core (semester 4); counts as an elective for an EES minor. Registered as UEES 206T (2:0) + UEES 206L (0:1) from batch 2022 (earlier UES 206T 1:0 + UES 206L 0:2).",
   "topics": [
    "Water-lab fundamentals: instruments, water types and chemical grades",
    "Solutions: concentration and dilution",
    "Water quality: pH, electrical conductivity, turbidity and dissolved oxygen",
    "Total, suspended and dissolved solids; hardness and alkalinity",
    "Spectrophotometric determination of ammonium-N and phosphate-P",
    "Nitrogen species and material balance",
    "Organic parameters: COD, BOD and TOC",
    "Ion chromatography of anions",
    "Wastewater sources and environmental pollution"
   ],
   "books": [
    "APHA, Standard Methods for the Examination of Water and Wastewater (23rd ed.)",
    "ISO standards"
   ],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UEES 207",
   "title": "Geophysical Processes",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "EES major core (semester 4); counts as an elective for an EES minor. First half describes plate-tectonic processes; second half applies physics and computation to the Earth.",
   "topics": [
    "Subduction zones: earthquakes, volcanism, India-Eurasia collision",
    "Divergent zones: mid-ocean ridges and continental rifting",
    "Transform faults",
    "Hotspots, mantle plumes and large igneous provinces",
    "LIPs and mass extinctions",
    "Mechanics of rotating bodies and the geodynamo",
    "Thermal convection, diffusion and heat transfer",
    "Maxwell's equations in geophysics",
    "Oscillations, normal modes and seismic wave propagation",
    "Mechanics of faulting"
   ],
   "books": [
    "W. Lowrie, Fundamentals of Geophysics"
   ],
   "resources": [
    {
     "title": "NPTEL: Tectonics and Geodynamics (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/105105567"
    },
    {
     "title": "MIT OCW 12.002 Physics and Chemistry of the Terrestrial Planets",
     "url": "https://ocw.mit.edu/courses/12-002-physics-and-chemistry-of-the-terrestrial-planets-fall-2008/"
    },
    {
     "title": "MIT OCW 12.510 Introduction to Seismology",
     "url": "https://ocw.mit.edu/courses/12-510-introduction-to-seismology-spring-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UEES 208",
   "title": "Introduction to Mineralogy and Petrology",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "EES major core (semester 4); counts as an elective for an EES minor. Registered as UEES 208T (2:0) + UEES 208L (0:1).",
   "topics": [
    "Crystallography and mineralogy",
    "Classification and textures of sedimentary, igneous and metamorphic rocks",
    "Igneous structures and field relationships",
    "Thermodynamics and the phase rule",
    "Chemical petrology, mantle melting and magma diversity",
    "Tectonics and magmatism",
    "Metamorphic textures, mineral assemblages, facies and reactions",
    "Geochronological methods",
    "Lab: hand specimens, optical mineralogy and thin sections"
   ],
   "books": [
    "J. D. Winter, Principles of Igneous and Metamorphic Petrology",
    "S. M. Sengupta, Introduction to Sedimentology"
   ],
   "resources": [
    {
     "title": "MIT OCW 12.108 Structure of Earth Materials",
     "url": "https://ocw.mit.edu/courses/12-108-structure-of-earth-materials-fall-2004/"
    },
    {
     "title": "NPTEL: Engineering Geology (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/105105106"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UEES 301",
   "title": "Introduction to Earth Systems",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "earth"
   ],
   "prerequisites": [
    "UENG 103"
   ],
   "description": "EES major core (semester 5) from batch 2022; counts as an elective for an EES minor. Registered as UEES 301T (2:0) + UEES 301L (0:1).",
   "topics": [
    "Geological time scale and the evolution of animals and plants",
    "Origin and evolution of the atmosphere",
    "Greenhouse effect, oxygenation and the ozone layer",
    "Evidence of early life; residence times of trace gases",
    "Radiation laws, energy budget and energy-balance models",
    "Glacial-interglacial cycles",
    "Carbon cycle and rock cycle",
    "Hydrosphere, hydrological cycle and ocean circulation",
    "Weathering, erosion and ocean evolution"
   ],
   "books": [
    "R. Martin, Earth's Evolving Systems: The History of Planet Earth",
    "S. M. Stanley and J. A. Luczaj, Earth System History"
   ],
   "resources": [
    {
     "title": "NPTEL: Climate Change Science (IISc)",
     "url": "https://nptel.ac.in/courses/120108558"
    },
    {
     "title": "MIT OCW 12.007 Geobiology",
     "url": "https://ocw.mit.edu/courses/12-007-geobiology-spring-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UES 314",
   "title": "Design Principles in Environmental Engineering",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "EES major core (semester 5) from batch 2022, replacing UES 302 (2:0); counts as an elective for an EES minor.",
   "topics": [
    "Conservation laws: mass, energy and momentum balances",
    "Thermodynamics, stoichiometry and kinetics of reactions",
    "Stirred-tank and plug-flow reactors",
    "Physical unit operations: sedimentation and filtration",
    "Chemical and biological wastewater treatment",
    "Gas-liquid interactions; absorption and adsorption",
    "Particulate emission control"
   ],
   "books": [
    "M. Davis and S. Masten, Principles of Environmental Engineering",
    "M. Davis and D. Cornwell, Introduction to Environmental Engineering",
    "J. Mihelcic and J. B. Zimmerman, Environmental Engineering: Fundamentals, Sustainability, Design"
   ],
   "resources": [
    {
     "title": "NPTEL: Basic Environmental Engineering and Pollution Abatement (IIT Roorkee)",
     "url": "https://nptel.ac.in/courses/103107215"
    },
    {
     "title": "NPTEL: Environmental Engineering (IIT Roorkee)",
     "url": "https://nptel.ac.in/courses/103107084"
    },
    {
     "title": "MIT OCW 1.85 Water and Wastewater Treatment Engineering",
     "url": "https://ocw.mit.edu/courses/1-85-water-and-wastewater-treatment-engineering-spring-2006/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UEES 313",
   "title": "Experimental Methods in Environmental Engineering",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "EES major core (semester 5) from batch 2022, also listed as a UG engineering elective. Registered as UEES 313T (2:0) + UEES 313L (0:1).",
   "topics": [
    "Choosing remediation methods for practical applications",
    "Adsorption: mechanisms, isotherms, kinetics; packed and fluidised beds",
    "Absorption for CO2 capture: tray and packed columns",
    "Zero liquid discharge by evaporation",
    "Coagulation, flocculation and settling-tank design",
    "Membrane filtration: osmotic pressure, fouling and system design",
    "Environmental impact of remediation techniques",
    "Lab: dye adsorption, CO2 absorption, evaporation, PHREEQC, coagulation, membrane filtration"
   ],
   "books": [
    "A. B. de Haan and H. Bosch, Industrial Separation Processes: Fundamentals",
    "J. D. Seader, E. J. Henley and D. K. Roper, Separation Process Principles"
   ],
   "resources": [
    {
     "title": "NPTEL: Wastewater Treatment and Recycling (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/105105178"
    },
    {
     "title": "MIT OCW 1.85 Water and Wastewater Treatment Engineering",
     "url": "https://ocw.mit.edu/courses/1-85-water-and-wastewater-treatment-engineering-spring-2006/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UES 204",
   "title": "Fundamentals of Climate Science",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 4,
   "term": "Jan",
   "category": "elective",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "CAOS course listed among approved UG engineering/assortment courses (January term). No syllabus is printed in the UG handbook, so the topics here are a general summary; check the current SoI.",
   "topics": [
    "Earth's radiation and energy balance",
    "Greenhouse effect",
    "Atmospheric and ocean circulation",
    "Global water cycle",
    "Carbon cycle",
    "Climate variability, including the monsoon",
    "Climate feedbacks and sensitivity",
    "Climate change and projections"
   ],
   "books": [
    "D. L. Hartmann, Global Physical Climatology",
    "J. Marshall and R. A. Plumb, Atmosphere, Ocean and Climate Dynamics"
   ],
   "resources": [
    {
     "title": "NPTEL: Climate Change Science (IISc)",
     "url": "https://nptel.ac.in/courses/120108558"
    },
    {
     "title": "MIT OCW 12.340 Global Warming Science",
     "url": "https://ocw.mit.edu/courses/12-340-global-warming-science-spring-2012/"
    }
   ],
   "verified": false,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UEES 400",
   "title": "Project: Earth and Environmental Sciences",
   "credits": "0:15",
   "creditTotal": 15,
   "subject": "earth",
   "semester": 8,
   "term": "Jan",
   "category": "project",
   "majors": [
    "earth"
   ],
   "prerequisites": [],
   "description": "Compulsory bachelor's research project for EES majors (15 credits from batch 2022; UES 400 with 16 credits earlier).",
   "topics": [
    "Supervised research for every EES major",
    "Start lab or computational work in the summer after semester 6 (recommended)",
    "Progress monitored at the end of semester 7 by the supervisor, a common examiner and an external examiner",
    "Project report at the end of semester 8 and a presentation to the committee",
    "Final grade awarded by the committee; minimum pass grade D"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UES 500",
   "title": "Project: Earth and Environmental Sciences (MS)",
   "credits": "0:20",
   "creditTotal": 20,
   "subject": "earth",
   "semester": 10,
   "term": "Jan",
   "category": "project",
   "majors": [
    "earth"
   ],
   "prerequisites": [
    "UEES 400"
   ],
   "description": "Master's project for the optional fifth (MS) year in EES, alongside 4 courses (12 credits).",
   "topics": [
    "Supervisor from CiE, CAOS, CEaS or CST (others with EES coordinator approval)",
    "Start work in the summer after semester 8 (recommended)",
    "4 courses (12 credits) from the participating departments",
    "Report and presentation at the end of semester 10; grade by committee"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 202",
   "title": "Structure of Materials",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UENG 201"
   ],
   "description": "Materials major and minor core (semester 4) for batches admitted up to 2025; also open as a UG engineering elective. Registered as UMT 202T (2:0) + UMT 202L (0:1).",
   "topics": [
    "Bonding; structures of metallic, ionic and covalent solids",
    "Coordination polyhedra, projections of structures and stacking",
    "Lattices, symmetry operations and stereographic projection",
    "Point defects and solid solutions: structure and thermodynamics",
    "Non-stoichiometry and ordered structures",
    "Dislocations and slip",
    "Twinning and interfaces"
   ],
   "books": [
    "A. Kelly and G. W. Groves, Crystallography and Crystal Defects",
    "C. S. Barrett and T. B. Massalski, Structure of Metals",
    "A. R. West, Introduction to Solid State Chemistry"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.60 Symmetry, Structure, and Tensor Properties of Materials",
     "url": "https://ocw.mit.edu/courses/3-60-symmetry-structure-and-tensor-properties-of-materials-fall-2005/"
    },
    {
     "title": "MIT OCW 3.091 Introduction to Solid-State Chemistry",
     "url": "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 203",
   "title": "Thermodynamics of Materials",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UENG 201"
   ],
   "description": "Materials major core and minor soft core (semester 4) for batches up to 2025; also a UG engineering elective.",
   "topics": [
    "First law, enthalpy and thermochemistry",
    "Second law, entropy and its statistical interpretation",
    "Helmholtz and Gibbs free energies; chemical potential",
    "Solution thermodynamics",
    "Conditions for equilibrium and the phase rule",
    "Phase diagrams",
    "Chemical reactions and equilibria",
    "Surfaces and interfaces"
   ],
   "books": [
    "R. T. DeHoff, Thermodynamics in Materials Science",
    "D. R. Gaskell, Introduction to the Thermodynamics of Materials"
   ],
   "resources": [
    {
     "title": "NPTEL: Advanced Metallurgical Thermodynamics (IIT Madras)",
     "url": "https://nptel.ac.in/courses/113106031"
    },
    {
     "title": "MIT OCW 3.020 Thermodynamics of Materials",
     "url": "https://ocw.mit.edu/courses/3-020-thermodynamics-of-materials-spring-2021/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 205",
   "title": "Mechanical Behavior of Materials",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UENG 201"
   ],
   "description": "Materials major core and minor soft core (semester 4) for batches up to 2025; also a UG engineering elective.",
   "topics": [
    "Statics and types of loads",
    "Stress, strain and their transformation",
    "Linear elasticity in single crystals, polycrystals and amorphous solids",
    "Thermal and misfit stresses",
    "Viscoelasticity and hyperelasticity in polymers",
    "Stress concentration, fracture mechanics and toughening",
    "Plasticity: stress-strain curves, flow instabilities and yield criteria",
    "Effects of strain, strain rate and temperature on flow stress",
    "Deformation by slip, twinning and diffusion",
    "Dislocation theory, critical resolved shear stress and strengthening mechanisms"
   ],
   "books": [
    "F. P. Beer et al., Mechanics of Materials",
    "W. Hosford, Mechanical Behavior of Materials",
    "T. H. Courtney, Mechanical Behavior of Materials",
    "I. M. Ward and J. Sweeney, Mechanical Properties of Solid Polymers"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.22 Mechanical Behavior of Materials",
     "url": "https://ocw.mit.edu/courses/3-22-mechanical-behavior-of-materials-spring-2008/"
    },
    {
     "title": "MIT OCW 3.032 Mechanical Behavior of Materials",
     "url": "https://ocw.mit.edu/courses/3-032-mechanical-behavior-of-materials-fall-2007/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 301",
   "title": "Materials Kinetics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 203"
   ],
   "description": "Materials major core and minor soft core (semester 5) for batches up to 2025; also a UG engineering elective.",
   "topics": [
    "Point defects and Fick's laws of diffusion",
    "Jump frequency, activation energy and the Kirkendall effect",
    "Solidification, nucleation and constitutional supercooling",
    "Sintering, interfaces and grain growth",
    "Solid-state transformations and JMA kinetics",
    "GP zones and spinodal decomposition",
    "Ordering and martensitic transformations",
    "Effects of stress and electric current"
   ],
   "books": [
    "R. E. Reed-Hill and R. Abbaschian, Physical Metallurgy Principles",
    "D. A. Porter and K. E. Easterling, Phase Transformations in Metals and Alloys"
   ],
   "resources": [
    {
     "title": "NPTEL: Phase Transformation in Materials (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/112104220"
    },
    {
     "title": "MIT OCW 3.40J Physical Metallurgy",
     "url": "https://ocw.mit.edu/courses/3-40j-physical-metallurgy-fall-2009/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 302",
   "title": "Introduction to Materials Processing",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UENG 201"
   ],
   "description": "Materials major core and minor soft core (semester 5) for batches up to 2025. Registered as UMT 302T (2:0) + UMT 302L (0:1); the engineering-elective table of the 2025-26 handbook prints the theory title as Introduction to Materials Manufacturing.",
   "topics": [
    "Principles of metal extraction and mineral beneficiation",
    "Hydrometallurgy, electrometallurgy and pyrometallurgy",
    "Synthesis of ceramic powders",
    "Consolidation and sintering of ceramics",
    "Introduction to polymer science and polymer synthesis",
    "Introduction to polymer processing"
   ],
   "books": [
    "C. B. Alcock, Principles of Pyrometallurgy",
    "S. Venkatachalam, Hydrometallurgy",
    "W. D. Kingery, H. K. Bowen and D. R. Uhlmann, Introduction to Ceramics",
    "F. W. Billmeyer, Textbook of Polymer Science"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.044 Materials Processing",
     "url": "https://ocw.mit.edu/courses/3-044-materials-processing-spring-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 309",
   "title": "Functional Properties of Materials I",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UENG 201"
   ],
   "description": "Materials major core and minor soft core (semester 5; semester 6 until batch 2021).",
   "topics": [
    "Review of quantum and statistical mechanics, electrostatics and electrodynamics",
    "Energy bands and density of states",
    "Electrical conduction in metals and alloys",
    "Thermoelectric phenomena and applications",
    "Semiconductors and devices",
    "Electrical properties of polymers, ceramics, dielectrics and amorphous materials",
    "Optical properties: classical and quantum; lasers, LEDs and photonics",
    "Magnetic phenomena and applications",
    "Thermal properties of materials"
   ],
   "books": [
    "C. Kittel, Introduction to Solid State Physics",
    "L. Solymar and D. Walsh, Electrical Properties of Materials",
    "R. E. Hummel, Electronic Properties of Materials",
    "M. A. Omar, Elementary Solid State Physics"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.024 Electronic, Optical and Magnetic Properties of Materials",
     "url": "https://ocw.mit.edu/courses/3-024-electronic-optical-and-magnetic-properties-of-materials-spring-2013/"
    },
    {
     "title": "MIT OCW 3.15 Electrical, Optical, and Magnetic Materials and Devices",
     "url": "https://ocw.mit.edu/courses/3-15-electrical-optical-magnetic-materials-and-devices-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 312",
   "title": "Mechanical Testing and Failure of Materials",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 205"
   ],
   "description": "Materials major core (semester 5). Registered as UMT 312T (2:0) + UMT 312L (0:1).",
   "topics": [
    "Overview of solid mechanics",
    "Deformation and failure mechanisms in metals, ceramics and polymers",
    "Tensile and compression testing",
    "Hardness and impact testing",
    "Fatigue and creep testing",
    "Fracture testing",
    "Instrumentation, controls and data acquisition"
   ],
   "books": [
    "W. Hosford, Mechanical Behavior of Materials",
    "T. H. Courtney, Mechanical Behavior of Materials",
    "I. M. Ward and J. Sweeney, Mechanical Properties of Solid Polymers"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.22 Mechanical Behavior of Materials",
     "url": "https://ocw.mit.edu/courses/3-22-mechanical-behavior-of-materials-spring-2008/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 310",
   "title": "Introduction to Materials Manufacturing",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 302"
   ],
   "description": "Materials major core (semester 6). Registered as UMT 310T (2:0) + UMT 310L (0:1).",
   "topics": [
    "Hot, warm and cold working of metals",
    "Rolling, forging, extrusion, wire drawing and sheet forming; forming defects",
    "Metal casting and joining",
    "Powder production, compaction and sintering",
    "Polymer compounding, master batches and additives (antioxidants, UV stabilisers)",
    "Single- and twin-screw extrusion, film blowing, fibre spinning, thermoforming",
    "Injection, blow and compression moulding"
   ],
   "books": [
    "M. P. Groover, Introduction to Manufacturing Processes",
    "G. E. Dieter, Mechanical Metallurgy",
    "F. W. Billmeyer, Textbook of Polymer Science"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.044 Materials Processing",
     "url": "https://ocw.mit.edu/courses/3-044-materials-processing-spring-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 311",
   "title": "Functional Property Characterization (Lab)",
   "credits": "0:1",
   "creditTotal": 1,
   "subject": "materials",
   "semester": 6,
   "term": "Jan",
   "category": "lab",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 309"
   ],
   "description": "Materials major core lab (semester 6).",
   "topics": [
    "Resistivity by different methods, including the four-probe method",
    "B-H curve",
    "Curie point",
    "Hall effect",
    "Magnetostriction",
    "Dielectric constant vs temperature",
    "Seebeck effect",
    "Solar-cell efficiency"
   ],
   "books": [],
   "resources": [
    {
     "title": "MIT OCW 3.15 Electrical, Optical, and Magnetic Materials and Devices",
     "url": "https://ocw.mit.edu/courses/3-15-electrical-optical-magnetic-materials-and-devices-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 401",
   "title": "Functional Properties of Materials II",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 309"
   ],
   "description": "Materials major core (semester 6; semester 7 until batch 2021).",
   "topics": [
    "Crystal chemistry, point defects and defect equilibria",
    "Microstructural control: texture, porosity and grain size",
    "Band structure, junctions and electrical double layers",
    "Symmetry and tensor representation of properties",
    "Dielectric, piezoelectric, ferroelectric and pyroelectric properties",
    "Ferro- and ferrimagnetism, magnetostriction",
    "Ionic and electronic conductivity; thermoelectricity",
    "Domains, poling, soft and hard materials",
    "Actuator materials",
    "Batteries, fuel cells and supercapacitors"
   ],
   "books": [
    "W. D. Kingery, H. K. Bowen and D. R. Uhlmann, Introduction to Ceramics",
    "L. Solymar and D. Walsh, Electrical Properties of Materials",
    "R. E. Newnham, Properties of Materials",
    "L. L. Hench and J. K. West, Principles of Electronic Ceramics"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.15 Electrical, Optical, and Magnetic Materials and Devices",
     "url": "https://ocw.mit.edu/courses/3-15-electrical-optical-magnetic-materials-and-devices-fall-2006/"
    },
    {
     "title": "MIT OCW 10.626 Electrochemical Energy Systems",
     "url": "https://ocw.mit.edu/courses/10-626-electrochemical-energy-systems-spring-2014/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 400",
   "title": "Project: Materials",
   "credits": "0:13",
   "creditTotal": 13,
   "subject": "materials",
   "semester": 8,
   "term": "Jan",
   "category": "project",
   "majors": [
    "materials"
   ],
   "prerequisites": [],
   "description": "Compulsory bachelor's project for Materials majors (batches up to 2025), supervised by faculty of Materials Engineering or the Materials Research Centre.",
   "topics": [
    "Supervisor from Materials Engineering or the Materials Research Centre",
    "Work can begin at the end of semester 6",
    "Register for the project at the start of semester 8",
    "The project advisor becomes the faculty advisor",
    "Report and evaluation; minimum pass grade D"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UMT 500",
   "title": "Project: Materials (MS)",
   "credits": "0:20",
   "creditTotal": 20,
   "subject": "materials",
   "semester": 10,
   "term": "Jan",
   "category": "project",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 400"
   ],
   "description": "Master's project for the optional fifth (MS) year in Materials, alongside four PG courses (12 credits).",
   "topics": [
    "20-credit MS project",
    "Core courses MT 202 and MT 204 (or soft-core substitutes if taken earlier)",
    "One soft-core MT course from the prescribed list",
    "One PG course from Materials Engineering or MRC",
    "Report evaluated and graded"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UM 204",
   "title": "Introduction to Basic Analysis",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UMA 101",
    "UMA 102",
    "UMA 201"
   ],
   "description": "Mathematics major and minor core (semester 4); also a semester-4 core for B.Tech Mathematics and Computing.",
   "topics": [
    "Countable and uncountable sets",
    "Metric spaces and basic topological notions",
    "Topology of R^n: norms, Heine-Borel theorem, connected sets",
    "Series: absolute vs conditional convergence and convergence tests",
    "Continuity: sequential and open-set characterisations; uniform continuity",
    "Differentiation in one variable",
    "The Riemann integral and the fundamental theorem of calculus",
    "Uniform convergence and integration",
    "Weierstrass approximation theorem"
   ],
   "books": [
    "T. Tao, Analysis I",
    "T. Tao, Analysis II",
    "T. M. Apostol, Mathematical Analysis"
   ],
   "resources": [
    {
     "title": "NPTEL: Real Analysis (IIT Madras)",
     "url": "https://nptel.ac.in/courses/111106053"
    },
    {
     "title": "MIT OCW 18.100A Real Analysis",
     "url": "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UM 205",
   "title": "Introduction to Algebraic Structures",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UMA 101",
    "UMA 102",
    "UMA 201"
   ],
   "description": "Mathematics major and minor core (semester 4); also a semester-4 core for B.Tech Mathematics and Computing.",
   "topics": [
    "Equivalence classes, partitions, posets, Zorn's lemma, countability",
    "Induction, pigeonhole, inclusion-exclusion, Mobius inversion, recurrences",
    "Divisibility, Euclid's algorithm, primes, arithmetic functions, congruences",
    "Fermat's and Euler's theorems; integers modulo n",
    "Factorisation of polynomials; algebraic and transcendental numbers",
    "Graph theory: trees, Eulerian tours, matchings, graph matrices",
    "Groups, permutations, group actions, Cayley's theorem, dihedral groups",
    "Introduction to rings and fields"
   ],
   "books": [
    "L. Childs, A Concrete Introduction to Higher Algebra",
    "M. A. Armstrong, Groups and Symmetry",
    "M. Bona, A Walk Through Combinatorics",
    "J. B. Fraleigh, A First Course in Abstract Algebra"
   ],
   "resources": [
    {
     "title": "NPTEL: Discrete Mathematics (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/111104026"
    },
    {
     "title": "NPTEL: Number Theory (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/111103020"
    },
    {
     "title": "MIT OCW 6.042J Mathematics for Computer Science",
     "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 200",
   "title": "Multivariable Calculus",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 204"
   ],
   "description": "Mathematics major and minor core (semester 5); for the minor, either MA 200 or MA 219 can be taken. Prerequisite for UG students: UM 204.",
   "topics": [
    "Functions on R^n; directional and total derivatives",
    "Higher-order derivatives and Taylor series",
    "Inverse and implicit function theorems",
    "Integration on R^n",
    "Differential forms; closed and exact forms",
    "Green's, Stokes' and divergence theorems"
   ],
   "books": [
    "J. R. Munkres, Analysis on Manifolds",
    "M. Spivak, Calculus on Manifolds",
    "W. Rudin, Principles of Mathematical Analysis",
    "J. H. Hubbard and B. B. Hubbard, Vector Calculus, Linear Algebra and Differential Forms"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.101 Analysis II",
     "url": "https://ocw.mit.edu/courses/18-101-analysis-ii-fall-2005/"
    },
    {
     "title": "MIT OCW 18.02SC Multivariable Calculus",
     "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 212",
   "title": "Algebra I",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 205"
   ],
   "description": "Mathematics major and minor core (semester 5). Prerequisite: UM 205.",
   "topics": [
    "Groups: cyclic groups, homomorphisms, quotients and isomorphism theorems",
    "Group actions, Sylow theorems, simplicity of the alternating groups (n at least 5)",
    "Direct and semidirect products; solvable, nilpotent and free groups",
    "Rings: ideals, quotient rings and localisation",
    "Chinese remainder theorem",
    "Euclidean domains, PIDs and UFDs; irreducibility criteria",
    "Modules: quotients, direct sums, free modules and tensor products",
    "Structure theorem for modules over a PID",
    "Noetherian rings and the Hilbert basis theorem"
   ],
   "books": [
    "M. Artin, Algebra",
    "D. S. Dummit and R. M. Foote, Abstract Algebra",
    "S. Lang, Algebra",
    "T. W. Hungerford, Algebra"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Abstract Group Theory (CMI)",
     "url": "https://nptel.ac.in/courses/111106113"
    },
    {
     "title": "NPTEL: Introduction to Rings and Fields (CMI)",
     "url": "https://nptel.ac.in/courses/111106131"
    },
    {
     "title": "MIT OCW 18.701 Algebra I",
     "url": "https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 219",
   "title": "Linear Algebra",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UMA 102"
   ],
   "description": "Mathematics major and minor core (semester 5); for the minor, either MA 200 or MA 219 can be taken. Prerequisite: UMA 102.",
   "topics": [
    "Vector spaces, bases, dimension and direct sums",
    "Linear maps, rank-nullity, dual spaces and matrices",
    "Determinants and Cramer's rule",
    "Eigenvalues, characteristic and minimal polynomials, Cayley-Hamilton theorem",
    "Diagonalisation and the Jordan canonical form",
    "Groups of motions of the plane; finite subgroups of SO(3)",
    "Symmetric, skew-symmetric and Hermitian forms; Sylvester's law of inertia",
    "Spectral theorem for Hermitian and normal operators"
   ],
   "books": [
    "M. Artin, Algebra",
    "P. Halmos, Finite-Dimensional Vector Spaces",
    "K. Hoffman and R. Kunze, Linear Algebra"
   ],
   "resources": [
    {
     "title": "NPTEL: Matrix Theory (IISc)",
     "url": "https://nptel.ac.in/courses/111108157"
    },
    {
     "title": "MIT OCW 18.700 Linear Algebra",
     "url": "https://ocw.mit.edu/courses/18-700-linear-algebra-fall-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 231",
   "title": "Topology",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 204"
   ],
   "description": "Mathematics major core (semester 5; can be deferred to semester 7 with coordinator approval).",
   "topics": [
    "Open and closed sets; continuous functions",
    "Metric and product topologies",
    "Connectedness and path-connectedness",
    "Compactness",
    "Countability and separation axioms",
    "Complete metric spaces and the Baire category theorem",
    "Quotient topology, topological groups and orbit spaces",
    "Urysohn's lemma and metrisability",
    "Fundamental group of the circle and Brouwer's fixed-point theorem (2026-27 SoI)"
   ],
   "books": [
    "M. A. Armstrong, Basic Topology",
    "J. R. Munkres, Topology",
    "O. Ya. Viro et al., Elementary Topology: Problem Textbook"
   ],
   "resources": [
    {
     "title": "NPTEL: Point Set Topology (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/111101168"
    },
    {
     "title": "MIT OCW 18.901 Introduction to Topology",
     "url": "https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 213",
   "title": "Algebra II",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 212"
   ],
   "description": "Mathematics major soft core (semester 6): from batch 2022, either MA 213 or MA 222 is required (both were core until 2021, and both are needed for the MS). Prerequisite: MA 212.",
   "topics": [
    "Symmetric polynomials and Newton's theorem",
    "Field extensions: algebraic, transcendental, transcendence degree",
    "Ruler-and-compass constructions; Gauss-Wantzel theorem",
    "Algebraic closure (Steinitz)",
    "Splitting fields, normal and separable extensions",
    "Finite fields and the Frobenius map",
    "Primitive element theorem; Dedekind-Artin independence of characters",
    "Fundamental theorem of Galois theory and the normal basis theorem",
    "Cyclotomic extensions and Galois groups of polynomials",
    "Solvable and radical extensions; insolvability of the quintic"
   ],
   "books": [
    "M. Artin, Algebra",
    "D. S. Dummit and R. M. Foote, Abstract Algebra",
    "S. Lang, Algebra",
    "E. Artin, Galois Theory"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Galois Theory (CMI)",
     "url": "https://nptel.ac.in/courses/111106145"
    },
    {
     "title": "MIT OCW 18.702 Algebra II",
     "url": "https://ocw.mit.edu/courses/18-702-algebra-ii-spring-2011/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 222",
   "title": "Measure and Integration",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 204"
   ],
   "description": "Mathematics major soft core (semester 6; also titled Analysis II): from batch 2022, either MA 213 or MA 222 is required; both are needed for the MS. Prerequisite: UM 204.",
   "topics": [
    "Construction of Lebesgue measure",
    "Measurable functions",
    "Lebesgue integration; abstract measures and integration",
    "Monotone convergence, Fatou's lemma and dominated convergence",
    "Riemann vs Lebesgue integration",
    "Product measures and Fubini's theorem",
    "Signed measures and the Radon-Nikodym theorem",
    "L^p spaces and their duals",
    "Change of variables and complex measures",
    "Riesz representation theorem"
   ],
   "books": [
    "H. L. Royden, Real Analysis",
    "G. B. Folland, Real Analysis",
    "E. Hewitt and K. Stromberg, Real and Abstract Analysis",
    "E. M. Stein and R. Shakarchi, Real Analysis"
   ],
   "resources": [
    {
     "title": "NPTEL: Measure Theory (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/111101100"
    },
    {
     "title": "MIT OCW 18.125 Measure and Integration",
     "url": "https://ocw.mit.edu/courses/18-125-measure-and-integration-fall-2003/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 224",
   "title": "Complex Analysis",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 204"
   ],
   "description": "Mathematics major core (semester 6). Prerequisite: UM 204.",
   "topics": [
    "Holomorphic and analytic functions; Cauchy-Riemann equations",
    "Cauchy's integral formula and power series",
    "Liouville's theorem and the fundamental theorem of algebra",
    "Maximum-modulus principle",
    "Isolated singularities, residue theorem and argument principle",
    "Mobius transformations and conformal mappings",
    "Schwarz lemma; automorphisms of the disc and the plane",
    "Normal families and Montel's theorem",
    "Riemann mapping theorem",
    "Analytic continuation and Picard's theorem (time permitting)"
   ],
   "books": [
    "L. V. Ahlfors, Complex Analysis",
    "J. B. Conway, Functions of One Complex Variable",
    "E. M. Stein and R. Shakarchi, Complex Analysis"
   ],
   "resources": [
    {
     "title": "NPTEL: Complex Analysis (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/111103070"
    },
    {
     "title": "MIT OCW 18.112 Functions of a Complex Variable",
     "url": "https://ocw.mit.edu/courses/18-112-functions-of-a-complex-variable-fall-2008/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 241",
   "title": "Ordinary Differential Equations",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "math",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 204"
   ],
   "description": "Mathematics major core (semester 6). Prerequisite: UM 204.",
   "topics": [
    "Examples from physical models; first- and second-order equations",
    "Linear and nonlinear systems; linear independence; solution techniques",
    "Existence and uniqueness: Peano and Picard theorems",
    "Gronwall's inequality, dependence on initial conditions and flows",
    "Linear systems: fundamental matrix, stability of equilibria, phase-plane analysis",
    "Sturm-Liouville theory",
    "Nonlinear systems: Lyapunov's method",
    "Nonlinear perturbations of linear systems",
    "Periodic solutions and the Poincare-Bendixson theorem"
   ],
   "books": [
    "P. Hartman, Ordinary Differential Equations",
    "E. A. Coddington and N. Levinson, Theory of Ordinary Differential Equations",
    "L. Perko, Differential Equations and Dynamical Systems"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.034 Honors Differential Equations",
     "url": "https://ocw.mit.edu/courses/18-034-honors-differential-equations-spring-2009/"
    },
    {
     "title": "MIT OCW 18.03 Differential Equations",
     "url": "https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UM 400",
   "title": "Project: Mathematics",
   "credits": "0:13",
   "creditTotal": 13,
   "subject": "math",
   "semester": 8,
   "term": "Jan",
   "category": "project",
   "majors": [
    "math"
   ],
   "prerequisites": [],
   "description": "Mandatory bachelor's project for Mathematics majors in semester 8; semester 7 is mostly electives.",
   "topics": [
    "Mandatory 13-credit project in the second semester of year 4",
    "Work can begin at the end of semester 6",
    "Register at the start of semester 8; the project advisor becomes the faculty advisor",
    "Minimum pass grade D",
    "Extensions need Dean UG approval by 15 April, summer-term registration, and cap the grade at B"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UM 501",
   "title": "Master's Project A",
   "credits": "0:6",
   "creditTotal": 6,
   "subject": "math",
   "semester": 9,
   "term": "Aug",
   "category": "project",
   "majors": [
    "math"
   ],
   "prerequisites": [],
   "description": "Optional reading project in the August term of the Mathematics MS year; counts toward the 32 MS credits.",
   "topics": [
    "Optional 6-credit reading project (Master's Project A)",
    "Offered in the August term of the fifth year",
    "Counts toward the 32-credit Mathematics MS requirement if credited",
    "Remaining MS credits can combine Projects A and B with courses from any department"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UM 502",
   "title": "Master's Project B",
   "credits": "0:6",
   "creditTotal": 6,
   "subject": "math",
   "semester": 10,
   "term": "Jan",
   "category": "project",
   "majors": [
    "math"
   ],
   "prerequisites": [],
   "description": "Optional reading project in the January term of the Mathematics MS year; counts toward the 32 MS credits.",
   "topics": [
    "Optional 6-credit reading project (Master's Project B)",
    "Offered in the January term of the fifth year",
    "Counts toward the 32-credit Mathematics MS requirement if credited",
    "Remaining MS credits can combine Projects A and B with courses from any department"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UP 202",
   "title": "Intermediate Mechanics, Oscillations and Waves",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UPH 101",
    "UPH 102",
    "UPH 201"
   ],
   "description": "Physics major core (semester 4); counts as an elective for a Physics minor. Registered as UP 202T (2:0) + UP 202L (0:1).",
   "topics": [
    "Special relativity: Lorentz transformations, four-vectors, energy-momentum relation",
    "Non-inertial frames, Coriolis force and the Foucault pendulum",
    "Basic scattering theory",
    "Vibrations on a circle and a line; orthonormal bases; the wave equation",
    "Fourier transform",
    "Phase space, Hamilton's equations, fixed points and stability",
    "Nonlinear dynamics, chaos, the logistic map and period doubling",
    "Fluids: Euler, Bernoulli and Navier-Stokes equations; waves in fluids; turbulence basics",
    "Elasticity: stress and strain tensors, moduli, bending of rods, waves in solids"
   ],
   "books": [
    "T. W. B. Kibble and F. H. Berkshire, Classical Mechanics",
    "S. H. Strogatz, Nonlinear Dynamics and Chaos",
    "D. J. Acheson, Elementary Fluid Dynamics",
    "E. F. Taylor and J. A. Wheeler, Spacetime Physics"
   ],
   "resources": [
    {
     "title": "MIT OCW 8.09 Classical Mechanics III",
     "url": "https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/"
    },
    {
     "title": "MIT OCW 8.20 Introduction to Special Relativity",
     "url": "https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/"
    },
    {
     "title": "NPTEL: Special Topics in Classical Mechanics (IIT Madras)",
     "url": "https://nptel.ac.in/courses/115106068"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UP 203",
   "title": "Intermediate Electromagnetism and the Quantum Physics of Radiation",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UPH 101",
    "UPH 102",
    "UPH 201"
   ],
   "description": "Physics major core (semester 4); counts as an elective for a Physics minor. Registered as UP 203T (2:0) + UP 203L (0:1).",
   "topics": [
    "EM waves from Maxwell's equations: polarisation, energy and momentum",
    "Reflection and refraction; Fresnel equations, Brewster angle, total internal reflection",
    "EM waves in conductors, skin depth and dispersion",
    "Waveguides, coaxial cables and optical fibres",
    "Geometrical optics: Fermat's principle, mirrors and lenses",
    "Coherence, Young's double slit, multiple slits and gratings",
    "Newton's rings, Michelson and Fabry-Perot interferometers",
    "Diffraction by apertures, the Airy disc and resolving power",
    "Photons, Einstein A and B coefficients and the Planck distribution",
    "Population inversion, optical resonators and lasers"
   ],
   "books": [
    "D. J. Griffiths, Introduction to Electrodynamics",
    "E. Hecht, Optics",
    "A. Ghatak and K. Thyagarajan, Optical Electronics"
   ],
   "resources": [
    {
     "title": "NPTEL: Applied Optics (IIT Roorkee)",
     "url": "https://nptel.ac.in/courses/115107131"
    },
    {
     "title": "NPTEL: Introduction to LASER (IIT Delhi)",
     "url": "https://nptel.ac.in/courses/115102124"
    },
    {
     "title": "MIT OCW 8.03SC Physics III: Vibrations and Waves",
     "url": "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UP 204",
   "title": "Intermediate Thermal Physics and the Physics of Materials",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 4,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UPH 101",
    "UPH 102",
    "UPH 201"
   ],
   "description": "Physics major and minor core (semester 4). Registered as UP 204T (2:0) + UP 204L (0:1).",
   "topics": [
    "Kinetic theory and thermodynamics review; free energies",
    "Phases and phase transitions; van der Waals gas and the liquid-gas transition",
    "Thermodynamics of magnetic systems",
    "Ensembles and the rules of statistical mechanics",
    "Ideal Maxwell-Boltzmann, Fermi and Bose gases",
    "Crystal structure",
    "Lattice vibrations",
    "Band theory of electrons in crystals",
    "Thermal properties of crystalline solids"
   ],
   "books": [
    "H. B. Callen, Thermodynamics and an Introduction to Thermostatistics",
    "K. Dill and S. Bromberg, Molecular Driving Forces",
    "C. Kittel, Introduction to Solid State Physics",
    "S. J. Blundell and K. M. Blundell, Concepts in Thermal Physics"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Statistical Mechanics (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/115103113"
    },
    {
     "title": "NPTEL: Solid State Physics (IISER Bhopal)",
     "url": "https://nptel.ac.in/courses/115106127"
    },
    {
     "title": "MIT OCW 8.044 Statistical Physics I",
     "url": "https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "PH 201",
   "title": "Classical Mechanics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UP 202"
   ],
   "description": "Physics major core (semester 5); counts as an elective for a Physics minor.",
   "topics": [
    "Generalised coordinates; Lagrange's equations and the principle of least action",
    "Conservation laws and symmetry",
    "Integrable problems, collisions and scattering",
    "Small oscillations, normal modes, parametric oscillations and Floquet's theorem",
    "Hamilton's equations and Poisson brackets",
    "Hamilton-Jacobi theory and canonical perturbation theory",
    "Chaos, nonlinear oscillators and Lyapunov stability",
    "Special relativity and relativistic mechanics",
    "Introduction to classical field theory and Noether's theorem"
   ],
   "books": [
    "L. D. Landau and E. M. Lifshitz, Mechanics",
    "H. Goldstein, C. Poole and J. Safko, Classical Mechanics",
    "N. C. Rana and P. S. Joag, Classical Mechanics",
    "S. H. Strogatz, Nonlinear Dynamics and Chaos"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Classical Mechanics (IIT Hyderabad)",
     "url": "https://nptel.ac.in/courses/115106123"
    },
    {
     "title": "MIT OCW 8.09 Classical Mechanics III",
     "url": "https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "PH 203",
   "title": "Quantum Mechanics I",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UPH 201"
   ],
   "description": "Physics major core (semester 5); counts as an elective for a Physics minor.",
   "topics": [
    "Wave functions, the Schrodinger equation and probability current; wave packets",
    "1D problems: box, step, barrier and delta potentials; tunnelling and bound states",
    "Energy bands in periodic potentials",
    "Harmonic oscillator: operator approach",
    "Ehrenfest's theorem; particle in an EM field; Aharonov-Bohm effect",
    "Postulates, Hermitian and unitary operators, matrix formulation, uncertainty relations",
    "Angular momentum, spherical harmonics and the hydrogen atom",
    "Spin-1/2, two-level systems and addition of angular momentum",
    "Spin-orbit and hyperfine interactions",
    "Time-independent perturbation theory; Stark and Zeeman effects"
   ],
   "books": [
    "C. Cohen-Tannoudji, B. Diu and F. Laloe, Quantum Mechanics",
    "D. J. Griffiths, Introduction to Quantum Mechanics",
    "R. Shankar, Principles of Quantum Mechanics",
    "L. D. Landau and E. M. Lifshitz, Quantum Mechanics"
   ],
   "resources": [
    {
     "title": "NPTEL: Quantum Mechanics I (IIT Madras)",
     "url": "https://nptel.ac.in/courses/115106066"
    },
    {
     "title": "MIT OCW 8.04 Quantum Physics I",
     "url": "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"
    },
    {
     "title": "MIT OCW 8.05 Quantum Physics II",
     "url": "https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "PH 205",
   "title": "Mathematical Methods of Physics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UMA 102"
   ],
   "description": "Physics major core (semester 5); counts as an elective for a Physics minor and as a mathematics soft core for B.Tech Mathematics and Computing.",
   "topics": [
    "Linear vector spaces, operators and matrices; systems of linear equations",
    "Eigenvalues and eigenvectors",
    "Classical orthogonal polynomials",
    "Linear ODEs: exact and series solutions; special functions",
    "Linear PDEs of physics and separation of variables",
    "Analytic functions; Taylor and Laurent series; classification of singularities",
    "Analytic continuation and contour integration",
    "Dispersion relations",
    "Fourier and Laplace transforms"
   ],
   "books": [
    "G. Arfken, H. Weber and F. Harris, Mathematical Methods for Physicists",
    "P. Dennery and A. Krzywicki, Mathematics for Physicists",
    "K. Riley, M. Hobson and S. Bence, Mathematical Methods for Physics and Engineering"
   ],
   "resources": [
    {
     "title": "NPTEL: Mathematical Physics - 1 (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/115103036"
    },
    {
     "title": "NPTEL: Selected Topics in Mathematical Physics (IIT Madras)",
     "url": "https://nptel.ac.in/courses/115106086"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "PH 211",
   "title": "General Physics Laboratory",
   "credits": "0:3",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "lab",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UP 204"
   ],
   "description": "Physics major core lab (semester 5); counts as an elective for a Physics minor. The experiment list changes between years (the 2026-27 SoI lists, for example, a Michelson interferometer, Hall effect and band-gap measurements).",
   "topics": [
    "X-ray identification of NaCl single crystals",
    "Gamma-ray absorption with a multichannel analyser",
    "NMR: gyromagnetic ratios of hydrogen and fluorine",
    "Velocity of sound in liquids (Raman-Nath)",
    "Normal modes in a 3D acoustic chamber",
    "Solar-cell I-V characteristics",
    "UV-Vis spectroscopy: band gap and film thickness",
    "X-ray fluorescence",
    "Rutherford scattering",
    "Elastic-plastic deformation"
   ],
   "books": [],
   "resources": [
    {
     "title": "MIT OCW 8.13-14 Experimental Physics I and II (Junior Lab)",
     "url": "https://ocw.mit.edu/courses/8-13-14-experimental-physics-i-ii-junior-lab-fall-2016-spring-2017/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "PH 202",
   "title": "Statistical Mechanics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UP 204"
   ],
   "description": "Physics major core (semester 6); counts as an elective for a Physics minor.",
   "topics": [
    "Thermodynamic entropy and the laws of thermodynamics",
    "Free energies, Legendre transforms and Maxwell relations",
    "Stability, van der Waals equation and phase transitions",
    "Probability theory and the central limit theorem",
    "Postulates of classical and quantum statistical mechanics; the density matrix",
    "Partition functions and equivalence of ensembles",
    "Ideal classical and quantum gases",
    "Interacting systems: virial expansion, lattice gas, Ising model, mean-field theory",
    "Random walks, Brownian motion and the Langevin equation",
    "Numerical methods"
   ],
   "books": [
    "M. Kardar, Statistical Physics of Particles",
    "F. Reif, Fundamentals of Statistical and Thermal Physics",
    "R. K. Pathria, Statistical Mechanics",
    "S. J. Blundell and K. M. Blundell, Concepts in Thermal Physics"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Statistical Mechanics (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/115103113"
    },
    {
     "title": "MIT OCW 8.333 Statistical Mechanics I",
     "url": "https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "PH 204",
   "title": "Quantum Mechanics II",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 6,
   "term": "Jan",
   "category": "major-core",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "PH 203"
   ],
   "description": "Physics major core (semester 6); counts as an elective for a Physics minor.",
   "topics": [
    "WKB approximation and variational methods",
    "Density matrices",
    "Time-dependent perturbation theory and Fermi's golden rule",
    "Periodic perturbations, dipole transitions and selection rules",
    "Decay of unstable states",
    "Adiabatic and sudden approximations; Berry phase and the Aharonov-Bohm effect",
    "Scattering: partial waves, scattering length, Born approximation, optical theorem",
    "Wigner-Eckart theorem",
    "Quantisation of the radiation field",
    "One of: entanglement, the Dirac equation, Hartree-Fock theory"
   ],
   "books": [
    "L. D. Landau and E. M. Lifshitz, Quantum Mechanics",
    "C. Cohen-Tannoudji, B. Diu and F. Laloe, Quantum Mechanics",
    "J. J. Sakurai and J. Napolitano, Modern Quantum Mechanics",
    "F. Schwabl, Quantum Mechanics"
   ],
   "resources": [
    {
     "title": "MIT OCW 8.05 Quantum Physics II",
     "url": "https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/"
    },
    {
     "title": "MIT OCW 8.06 Quantum Physics III",
     "url": "https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/"
    },
    {
     "title": "NPTEL: Quantum Mechanics and Applications (IIT Delhi)",
     "url": "https://nptel.ac.in/courses/115102023"
    }
   ],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UPH 400",
   "title": "Project: Physics",
   "credits": "0:15",
   "creditTotal": 15,
   "subject": "physics",
   "semester": 8,
   "term": "Jan",
   "category": "project",
   "majors": [
    "physics"
   ],
   "prerequisites": [],
   "description": "Compulsory six-month bachelor's project for Physics majors (15 credits from batch 2022; UP 400 with 16 credits earlier).",
   "topics": [
    "Guide from Physics, CHEP or IAP by mutual consent",
    "Advanced experimental or theoretical research topic",
    "Work can begin at the end of semester 6",
    "Report submitted as a soft copy and a bound hard copy",
    "Viva-voce with two examiners; minimum pass grade D"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "UP 500",
   "title": "Project: Physics (MS)",
   "credits": "0:20",
   "creditTotal": 20,
   "subject": "physics",
   "semester": 10,
   "term": "Jan",
   "category": "project",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UPH 400"
   ],
   "description": "Six-month master's project for the optional fifth (MS) year in Physics, alongside 12 credits of coursework.",
   "topics": [
    "20-credit project with a Physics, CHEP or IAP guide",
    "12 course credits: PH 206, PH 208 (or IN 232), PH 217 and HE 215 if not already done in the BS",
    "Otherwise any 200/300-level courses with advisor, instructor and coordinator consent",
    "Report to the coordinator and viva with two examiners"
   ],
   "books": [],
   "resources": [],
   "verified": true,
   "source": "https://iisc.ac.in/wp-content/uploads/2025/12/UG-HandBook-25-26-19.12.2025..pdf"
  },
  {
   "code": "MA 223",
   "title": "Functional Analysis",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 222"
   ],
   "description": "Mathematics MS soft-core course (3 of 10 soft cores are needed for the MS) and a common major elective.",
   "topics": [
    "Metric, normed linear and Banach spaces",
    "Bounded linear functionals and dual spaces",
    "Hahn-Banach theorem",
    "Bounded linear operators",
    "Open mapping, closed graph and Banach-Steinhaus theorems",
    "Hilbert spaces and the Riesz representation theorem",
    "Orthonormal sets and orthogonal complements",
    "Bounded operators on Hilbert space up to the spectral theorem for compact self-adjoint operators"
   ],
   "books": [
    "J. B. Conway, A Course in Functional Analysis",
    "R. Bhatia, Notes on Functional Analysis",
    "W. Rudin, Functional Analysis",
    "K. Yosida, Functional Analysis"
   ],
   "resources": [
    {
     "title": "NPTEL: Functional Analysis (IIT Madras)",
     "url": "https://nptel.ac.in/courses/111106047"
    },
    {
     "title": "MIT OCW 18.102 Introduction to Functional Analysis",
     "url": "https://ocw.mit.edu/courses/18-102-introduction-to-functional-analysis-spring-2021/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MA 232",
   "title": "Introduction to Algebraic Topology",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 231"
   ],
   "description": "Mathematics MS soft-core course and major elective.",
   "topics": [
    "Homotopy of maps and multiplication of paths",
    "The fundamental group and induced homomorphisms",
    "Fundamental group of the circle",
    "Covering spaces, lifting theorems and the universal cover",
    "Seifert-van Kampen theorem and applications",
    "Simplicial complexes and chain complexes",
    "Simplicial and singular homology groups",
    "Properties and applications of homology"
   ],
   "books": [
    "A. Hatcher, Algebraic Topology",
    "M. A. Armstrong, Basic Topology",
    "W. S. Massey, A Basic Course in Algebraic Topology"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Algebraic Topology (Part-I) (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/111101144"
    },
    {
     "title": "NPTEL: Introduction to Algebraic Topology (Part-II) (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/111101152"
    },
    {
     "title": "MIT OCW 18.905 Algebraic Topology I",
     "url": "https://ocw.mit.edu/courses/18-905-algebraic-topology-i-fall-2016/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MA 242",
   "title": "Partial Differential Equations",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 241"
   ],
   "description": "Mathematics MS soft-core course and major elective (August term).",
   "topics": [
    "First-order PDEs and Hamilton-Jacobi equations",
    "Cauchy problem and classification of second-order equations",
    "Holmgren's uniqueness theorem",
    "Laplace equation",
    "Diffusion equation",
    "Wave equation",
    "Methods of solution, including separation of variables"
   ],
   "books": [
    "P. R. Garabedian, Partial Differential Equations",
    "P. Prasad and R. Ravindran, Partial Differential Equations",
    "M. Renardy and R. C. Rogers, An Introduction to Partial Differential Equations",
    "F. John, Partial Differential Equations"
   ],
   "resources": [
    {
     "title": "NPTEL: First Course on Partial Differential Equations - I (IISc)",
     "url": "https://nptel.ac.in/courses/111108144"
    },
    {
     "title": "NPTEL: Partial Differential Equations (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/111101153"
    },
    {
     "title": "MIT OCW 18.152 Introduction to Partial Differential Equations",
     "url": "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/"
    }
   ],
   "verified": true,
   "source": "https://math.iisc.ac.in/all-courses/ma242.html"
  },
  {
   "code": "MA 361",
   "title": "Probability Theory",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 222"
   ],
   "description": "Mathematics MS soft-core course: measure-theoretic probability, martingales and Brownian motion.",
   "topics": [
    "Probability measures, random variables, pi and lambda systems",
    "Expectation, moment generating and characteristic functions",
    "Laws of large numbers and limit theorems",
    "Conditional expectation",
    "Discrete-parameter martingales: optional sampling, Doob's inequalities, convergence",
    "Infinitely divisible and stable laws",
    "Brownian motion: construction, continuity, Markov and strong Markov properties",
    "Donsker's invariance principle",
    "Ergodic theory (if time permits)"
   ],
   "books": [
    "R. Durrett, Probability: Theory and Examples",
    "D. Williams, Probability with Martingales",
    "P. Morters and Y. Peres, Brownian Motion",
    "O. Kallenberg, Foundations of Modern Probability"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.175 Theory of Probability",
     "url": "https://ocw.mit.edu/courses/18-175-theory-of-probability-spring-2014/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MA 235",
   "title": "Introduction to Differentiable Manifolds",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 200",
    "MA 231"
   ],
   "description": "Mathematics MS soft-core course and major elective (January term).",
   "topics": [
    "Inverse, implicit and constant-rank theorems",
    "Manifolds, smooth maps, regular and critical values",
    "Partitions of unity and Sard's theorem",
    "Tangent and cotangent bundles; vector bundles",
    "Vector fields, flows and Frobenius' theorem",
    "Tensors and differential forms",
    "Lie derivative and exterior derivative",
    "Integration on manifolds and Stokes' theorem",
    "Introduction to de Rham cohomology"
   ],
   "books": [
    "L. Tu, An Introduction to Manifolds",
    "J. M. Lee, Introduction to Smooth Manifolds",
    "D. Barden and C. Thomas, An Introduction to Differential Manifolds"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.965 Geometry of Manifolds",
     "url": "https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MA 220",
   "title": "Representation Theory of Finite Groups",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 212"
   ],
   "description": "Mathematics MS soft-core course and major elective (January term).",
   "topics": [
    "Representations of finite groups and irreducible representations",
    "Complete reducibility and Schur's lemma",
    "Characters and orthogonality relations",
    "Class functions",
    "Regular and induced representations",
    "The group algebra",
    "Representations of SU(2)"
   ],
   "books": [
    "J.-P. Serre, Linear Representations of Finite Groups",
    "W. Fulton and J. Harris, Representation Theory",
    "P. Etingof et al., Introduction to Representation Theory"
   ],
   "resources": [
    {
     "title": "NPTEL: Representation Theory of Finite Groups (IISc)",
     "url": "https://nptel.ac.in/courses/111108898"
    },
    {
     "title": "MIT OCW 18.712 Introduction to Representation Theory",
     "url": "https://ocw.mit.edu/courses/18-712-introduction-to-representation-theory-fall-2010/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MA 312",
   "title": "Commutative Algebra",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 212"
   ],
   "description": "Mathematics MS soft-core course and major elective. The SoI lists no textbook; the books given are standard references.",
   "topics": [
    "Noetherian rings and modules",
    "Localisation",
    "Exact sequences, Hom and tensor products",
    "Hilbert's Nullstellensatz",
    "Integral dependence; going-up and going-down theorems",
    "Noether normalisation lemma",
    "Discrete valuation rings and Dedekind domains"
   ],
   "books": [
    "M. F. Atiyah and I. G. Macdonald, Introduction to Commutative Algebra",
    "H. Matsumura, Commutative Ring Theory"
   ],
   "resources": [
    {
     "title": "NPTEL: Commutative Algebra (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/111101116"
    },
    {
     "title": "MIT OCW 18.705 Commutative Algebra",
     "url": "https://ocw.mit.edu/courses/18-705-commutative-algebra-fall-2008/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MA 313",
   "title": "Algebraic Number Theory",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 213"
   ],
   "description": "Mathematics MS soft-core course and major elective.",
   "topics": [
    "Number fields and rings of integers",
    "Dedekind domains and prime factorisation",
    "Ideal class group and finiteness of the class number",
    "Dirichlet's unit theorem",
    "Cyclotomic fields",
    "Valuations and local fields"
   ],
   "books": [
    "J. Neukirch, Algebraic Number Theory",
    "D. A. Marcus, Number Fields",
    "J.-P. Serre, Local Fields"
   ],
   "resources": [
    {
     "title": "NPTEL: Commutative Algebra with a Viewpoint towards Algebraic Number Theory (IISc)",
     "url": "https://nptel.ac.in/courses/111108003"
    },
    {
     "title": "MIT OCW 18.785 Number Theory I",
     "url": "https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MA 262",
   "title": "Introduction to Stochastic Processes",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UMA 201"
   ],
   "description": "Mathematics MS soft-core course; also popular with Physics, Biology and computing students (January term).",
   "topics": [
    "Discrete-time Markov chains: Chapman-Kolmogorov equations, classification of states, limit theorems",
    "Random walks, gambler's ruin and branching processes",
    "Time-reversible chains, simulation and MCMC",
    "Poisson processes: interarrival times, superposition and thinning",
    "Non-homogeneous and compound Poisson processes",
    "Continuous-time Markov chains and birth-death processes",
    "Kolmogorov forward and backward equations",
    "Queueing theory",
    "Renewal theory",
    "Brownian motion"
   ],
   "books": [
    "S. Karlin and H. M. Taylor, A First Course in Stochastic Processes",
    "S. M. Ross, Stochastic Processes",
    "R. N. Bhattacharya and E. C. Waymire, Stochastic Processes with Applications"
   ],
   "resources": [
    {
     "title": "NPTEL: Stochastic Processes (IIT Delhi)",
     "url": "https://nptel.ac.in/courses/111102014"
    },
    {
     "title": "MIT OCW 18.445 Introduction to Stochastic Processes",
     "url": "https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MA 321",
   "title": "Analysis III",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "MA 222",
    "MA 223"
   ],
   "description": "Mathematics MS soft-core course: distributions, Sobolev spaces and elliptic PDE (January term).",
   "topics": [
    "Theory of distributions; topology of test functions",
    "Convolutions",
    "Schwartz space and tempered distributions",
    "Fourier transform",
    "Sobolev spaces: extension operators, embeddings and traces",
    "Elliptic boundary-value problems: variational formulation and weak solutions",
    "Maximum principle and regularity results"
   ],
   "books": [
    "J. Barros-Neto, An Introduction to the Theory of Distributions",
    "S. Kesavan, Topics in Functional Analysis and Applications",
    "L. C. Evans, Partial Differential Equations"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.155 Differential Analysis",
     "url": "https://ocw.mit.edu/courses/18-155-differential-analysis-fall-2004/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MA 218",
   "title": "Number Theory",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "math",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UM 205"
   ],
   "description": "Mathematics elective (January term) covering elementary and analytic number theory.",
   "topics": [
    "Fundamental theorem of arithmetic; divisibility and primes",
    "Arithmetical functions, Dirichlet multiplication and Mobius inversion",
    "Congruences, Chinese remainder theorem, quadratic residues and reciprocity",
    "Characters of finite abelian groups; Dirichlet characters",
    "Dirichlet's theorem on primes in arithmetic progressions",
    "Binary quadratic forms and finiteness of class numbers",
    "Algebraic integers in quadratic fields; reciprocity via Gauss sums"
   ],
   "books": [
    "T. M. Apostol, Introduction to Analytic Number Theory",
    "I. Niven and H. S. Zuckerman, An Introduction to the Theory of Numbers",
    "K. Ireland and M. Rosen, A Classical Introduction to Modern Number Theory"
   ],
   "resources": [
    {
     "title": "NPTEL: Number Theory (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/111103020"
    },
    {
     "title": "MIT OCW 18.781 Theory of Numbers",
     "url": "https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/"
    }
   ],
   "verified": true,
   "source": "https://math.iisc.ac.in/all-courses/ma218.html"
  },
  {
   "code": "PH 206",
   "title": "Electromagnetic Theory",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UP 203",
    "PH 205"
   ],
   "description": "Mandatory for the Physics MS if not taken in the BS; a standard Physics major elective (January term).",
   "topics": [
    "Electrostatics and boundary-value problems",
    "Multipole expansions and spherical harmonics",
    "Dielectrics and electrostatics in media",
    "Biot-Savart law and the vector potential",
    "Faraday's law and time-varying fields",
    "Maxwell's equations, energy, momentum and the Poynting vector",
    "Plane electromagnetic waves",
    "Radiation: retarded potentials, Lienard-Wiechert potentials, multipoles",
    "Covariant electrodynamics: four-potential, field tensor and Lagrangian",
    "Classical field theory and gauge invariance"
   ],
   "books": [
    "J. D. Jackson, Classical Electrodynamics",
    "W. K. H. Panofsky and M. Phillips, Classical Electricity and Magnetism"
   ],
   "resources": [
    {
     "title": "MIT OCW 8.07 Electromagnetism II",
     "url": "https://ocw.mit.edu/courses/8-07-electromagnetism-ii-fall-2012/"
    },
    {
     "title": "MIT OCW 8.311 Electromagnetic Theory",
     "url": "https://ocw.mit.edu/courses/8-311-electromagnetic-theory-spring-2004/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "PH 208",
   "title": "Condensed Matter Physics I",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 8,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "PH 203",
    "UP 204"
   ],
   "description": "Mandatory for the Physics MS (or IN 232) if not taken in the BS (January term).",
   "topics": [
    "Drude and Sommerfeld models",
    "Crystal lattices, reciprocal lattice and X-ray diffraction",
    "Brillouin zones and Fermi surfaces",
    "Bloch's theorem; nearly-free-electron and tight-binding models",
    "Band structures and semiclassical dynamics of electrons",
    "Measuring Fermi surfaces; cohesive energy",
    "Classical and quantum harmonic crystals; phonons in metals",
    "Semiconductors",
    "Diamagnetism, paramagnetism and magnetic interactions"
   ],
   "books": [
    "N. W. Ashcroft and N. D. Mermin, Solid State Physics"
   ],
   "resources": [
    {
     "title": "NPTEL: Solid State Physics (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/115105099"
    },
    {
     "title": "NPTEL: Solid State Physics (IISER Bhopal)",
     "url": "https://nptel.ac.in/courses/115106127"
    },
    {
     "title": "MIT OCW 8.231 Physics of Solids I",
     "url": "https://ocw.mit.edu/courses/8-231-physics-of-solids-i-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "HE 215",
   "title": "Nuclear and Particle Physics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "PH 203"
   ],
   "description": "Listed as PH/HE 215 in the Physics MS requirements (mandatory there if not taken in the BS).",
   "topics": [
    "Radioactive decay, subnuclear particles and binding energies",
    "Nuclear forces, pion exchange and the Yukawa potential",
    "Isospin and the deuteron",
    "Shell model, magic numbers, transitions and selection rules",
    "Liquid-drop model and collective excitations; fission and fusion",
    "Beta decay, neutrinos, Fermi theory, parity violation and V-A theory",
    "Mesons, baryons, lifetimes and decays",
    "Discrete symmetries C, P, T and G",
    "Strangeness, kaons and hyperons",
    "Quark model and quantum chromodynamics"
   ],
   "books": [
    "B. Povh et al., Particles and Nuclei",
    "K. S. Krane, Introductory Nuclear Physics",
    "D. Griffiths, Introduction to Elementary Particles",
    "D. H. Perkins, Introduction to High Energy Physics"
   ],
   "resources": [
    {
     "title": "NPTEL: Nuclear and Particle Physics (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/115103101"
    },
    {
     "title": "MIT OCW 8.701 Introduction to Nuclear and Particle Physics",
     "url": "https://ocw.mit.edu/courses/8-701-introduction-to-nuclear-and-particle-physics-fall-2020/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "PH 217",
   "title": "Fundamentals of Astrophysics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UPH 201"
   ],
   "description": "Mandatory for the Physics MS if not taken in the BS. The SoI lists no textbook; the books given are standard references.",
   "topics": [
    "Contents of the universe",
    "Radiative transfer and radiative processes",
    "Stellar interiors, the HR diagram and nuclear energy generation",
    "White dwarfs and neutron stars",
    "Shape, size and contents of our galaxy",
    "Basics of stellar dynamics",
    "Normal and active galaxies",
    "High-energy and plasma processes",
    "Newtonian cosmology",
    "Microwave background and the early universe"
   ],
   "books": [
    "B. W. Carroll and D. A. Ostlie, An Introduction to Modern Astrophysics",
    "A. R. Choudhuri, Astrophysics for Physicists"
   ],
   "resources": [
    {
     "title": "NPTEL: Astrophysics and Cosmology (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/115105046"
    },
    {
     "title": "MIT OCW 8.282J Introduction to Astronomy",
     "url": "https://ocw.mit.edu/courses/8-282j-introduction-to-astronomy-spring-2006/"
    },
    {
     "title": "MIT OCW 8.286 The Early Universe",
     "url": "https://ocw.mit.edu/courses/8-286-the-early-universe-fall-2013/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "PH 207",
   "title": "Electronics I",
   "credits": "1:2",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [],
   "description": "Lab-heavy electronics course popular with Physics majors. Listed in the August term in the 2026-27 SoI (January in 2025-26).",
   "topics": [
    "Basic diode and transistor circuits",
    "Operational amplifiers and applications",
    "Active filters",
    "Voltage regulators and oscillators",
    "Logic gates and Boolean algebra",
    "Flip-flops, multiplexers, counters, displays and decoders",
    "D/A and A/D conversion",
    "Introduction to microprocessors"
   ],
   "books": [
    "P. Horowitz and W. Hill, The Art of Electronics",
    "J. Millman and C. C. Halkias, Integrated Electronics"
   ],
   "resources": [
    {
     "title": "MIT OCW 6.002 Circuits and Electronics",
     "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
    },
    {
     "title": "MIT OCW 6.101 Introductory Analog Electronics Laboratory",
     "url": "https://ocw.mit.edu/courses/6-101-introductory-analog-electronics-laboratory-spring-2007/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "PH 354",
   "title": "Computational Physics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "UENG 101"
   ],
   "description": "Physics department course on numerical methods for physics (January term); also a suggested elective for B.Tech Mathematics and Computing.",
   "topics": [
    "Machine representation, precision and errors",
    "Roots of equations",
    "Quadrature",
    "Random numbers and Monte Carlo methods",
    "Fourier methods",
    "Ordinary differential equations",
    "Numerical linear algebra"
   ],
   "books": [
    "M. Newman, Computational Physics",
    "R. H. Landau, M. J. Paez and C. Bordeianu, Computational Physics",
    "A. Klein and A. Godunov, Introductory Computational Physics"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.330 Introduction to Numerical Analysis",
     "url": "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "IN 232",
   "title": "Concepts in Solid State Physics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics",
    "materials"
   ],
   "prerequisites": [
    "PH 203"
   ],
   "description": "Instrumentation and Applied Physics course accepted in place of PH 208 for the Physics MS, and listed as a Materials major elective.",
   "topics": [
    "Vibrations in solids and phonons",
    "Electrons in metals",
    "Tight-binding chain",
    "Chemical bonding and crystal structure",
    "Real and reciprocal space; scattering experiments",
    "Band structure and optical properties",
    "Fermi surfaces",
    "Introduction to semiconductors",
    "Magnetism"
   ],
   "books": [
    "H. Ibach and H. Luth, Solid-State Physics",
    "S. H. Simon, The Oxford Solid State Basics",
    "N. W. Ashcroft and N. D. Mermin, Solid State Physics"
   ],
   "resources": [
    {
     "title": "NPTEL: Solid State Physics (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/115105099"
    },
    {
     "title": "NPTEL: Solid State Physics (IISER Bhopal)",
     "url": "https://nptel.ac.in/courses/115106127"
    },
    {
     "title": "MIT OCW 8.231 Physics of Solids I",
     "url": "https://ocw.mit.edu/courses/8-231-physics-of-solids-i-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "QT 207",
   "title": "Introduction to Quantum Computation",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [],
   "description": "Core course of the Quantum Technology minor (open to all); a Physics major elective.",
   "topics": [
    "Axiomatic quantum theory: states, observables, measurement and evolution",
    "Qubits vs classical bits; spin-half systems and photon polarisation",
    "Pure and mixed states; density matrices",
    "Quantum correlations, entanglement and Bell's theorems",
    "Turing machines, complexity and reversible computation",
    "Universal quantum gates and circuits",
    "Quantum algorithms: database search, QFT and factoring"
   ],
   "books": [
    "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information",
    "A. Peres, Quantum Theory: Concepts and Methods",
    "J. Preskill, Lecture Notes on Quantum Computation"
   ],
   "resources": [
    {
     "title": "NPTEL: Quantum Information and Computing (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/115101092"
    },
    {
     "title": "NPTEL: Quantum Computing (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/104104082"
    },
    {
     "title": "MIT OCW 18.435J Quantum Computation",
     "url": "https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "QT 209",
   "title": "Introduction to Quantum Communications and Cryptography",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [],
   "description": "Core course of the Quantum Technology minor (open to all).",
   "topics": [
    "Digital communication, channels, information and entropy; Shannon's theorems",
    "Dense coding and teleportation",
    "von Neumann entropy and quantum channel capacity",
    "General quantum evolution and superoperators",
    "Quantum error correction and the stabiliser formalism",
    "One-time pad, public- and private-key cryptography",
    "Quantum key distribution and quantum cryptography",
    "Quantised light: photon number and coherent states, squeezing and beam splitters"
   ],
   "books": [
    "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information",
    "J. Preskill, Lecture Notes on Quantum Computation"
   ],
   "resources": [
    {
     "title": "NPTEL: Quantum Information and Computing (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/115101092"
    },
    {
     "title": "MIT OCW 18.435J Quantum Computation",
     "url": "https://ocw.mit.edu/courses/18-435j-quantum-computation-fall-2003/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "QT 202",
   "title": "Introduction to Quantum Measurement",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "physics"
   ],
   "prerequisites": [
    "PH 203"
   ],
   "description": "Core course of the Quantum Technology minor (handbook names: Quantum Measurement and Sensing / and Control). Listed in the August term in the 2026-27 SoI; the 2025-26 handbook lists it in January.",
   "topics": [
    "Classical measurement; quantum mechanics through measurement",
    "The measurement postulate and its consequences; standard quantum limits",
    "Direct, indirect, non-orthogonal and quantum non-demolition measurements",
    "Linear measurement and amplification; parametric amplification beyond the SQL",
    "Case studies: charge measurement, single-photon detection, photon quadratures",
    "Control of single quantum systems",
    "Decoherence as measurement by the environment",
    "Characterising decoherence and stabilising qubit states"
   ],
   "books": [
    "V. B. Braginsky and F. Y. Khalili, Quantum Measurement",
    "H. M. Wiseman and G. J. Milburn, Quantum Measurement and Control"
   ],
   "resources": [
    {
     "title": "MIT OCW 8.422 Atomic and Optical Physics II",
     "url": "https://ocw.mit.edu/courses/8-422-atomic-and-optical-physics-ii-spring-2013/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "QT 204",
   "title": "Introduction to Materials for Quantum Technologies",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "physics",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "physics",
    "materials"
   ],
   "prerequisites": [
    "UP 204"
   ],
   "description": "Core course of the Quantum Technology minor (January term).",
   "topics": [
    "Recap: electronic and phonon band structure, electron-phonon interactions",
    "Electron transport in nanoscale devices",
    "Semiconductor heterostructures and 2D electron systems",
    "Topological materials and introduction to superconductivity",
    "Electron correlations, Peierls transition, disorder and Anderson localisation",
    "Magnetic, dielectric and ferroelectric materials",
    "Light-matter interaction and nonlinear optical materials",
    "Optical properties of semiconductors, metals and nanostructures; plasmonics"
   ],
   "books": [
    "N. W. Ashcroft and N. D. Mermin, Solid State Physics",
    "J. M. Ziman, Electrons and Phonons",
    "N. F. Mott and E. A. Davis, Electronic Processes in Non-Crystalline Materials"
   ],
   "resources": [
    {
     "title": "NPTEL: Advanced Condensed Matter Physics (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/115103102"
    },
    {
     "title": "MIT OCW 8.231 Physics of Solids I",
     "url": "https://ocw.mit.edu/courses/8-231-physics-of-solids-i-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "CD 224",
   "title": "Computers in Chemistry",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UENG 101"
   ],
   "description": "Chemical Sciences course on programming and numerical methods for chemists; counts as a Chemistry elective.",
   "topics": [
    "Basic coding: expressions, conditionals, loops, arrays, functions, file I/O",
    "Plotting and data fitting (linear and polynomial regression); confidence intervals",
    "Numerical integration and differentiation",
    "Root finding and 1D minimisation",
    "Ordinary differential equations",
    "Statistics with Gaussian, uniform and exponential distributions",
    "Basic use of electronic-structure packages such as Gaussian"
   ],
   "books": [],
   "resources": [
    {
     "title": "NPTEL: Computational Chemistry (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/104101002"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "CY 225",
   "title": "Spectroscopic Methods for Structure Determination",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "chemistry"
   ],
   "prerequisites": [
    "UC 207"
   ],
   "description": "MSc Chemical Sciences course usable as a Chemistry elective: identifying organic structures from spectra.",
   "topics": [
    "Physical principles of spectroscopy and instrument operation",
    "UV-visible spectroscopy",
    "Infrared spectroscopy",
    "1H and 13C NMR spectroscopy",
    "Mass spectrometry",
    "Structure elucidation of organic compounds",
    "Elementary EPR and Mossbauer spectroscopy"
   ],
   "books": [
    "E. Pretsch, P. Buhlmann and M. Badertscher, Structure Determination of Organic Compounds",
    "M. Drescher and G. Jeschke, EPR Spectroscopy: Applications in Chemistry and Biology"
   ],
   "resources": [
    {
     "title": "NPTEL: Application of Spectroscopic Methods in Molecular Structure Determination (IIT Madras)",
     "url": "https://nptel.ac.in/courses/104106075"
    },
    {
     "title": "NPTEL: Principles and Applications of EPR Spectroscopy (IIT Madras)",
     "url": "https://nptel.ac.in/courses/104106048"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MR 222",
   "title": "Chemistry of Materials",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "chemistry",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "chemistry",
    "materials"
   ],
   "prerequisites": [],
   "description": "Materials Research Centre course listed as a Materials major elective; similar in content to CD 222.",
   "topics": [
    "Structure of solids, symmetry and crystal structure",
    "Preparation and characterisation of inorganic solids",
    "Crystal defects and non-stoichiometry",
    "Phase diagrams and phase transitions",
    "Kinetics of phase transformations",
    "Structure-property correlations in ceramics, glasses and polymers",
    "Composites and nanomaterials",
    "Magnetic, electrical, optical, thermal and mechanical properties of solids"
   ],
   "books": [
    "J. F. Shackelford, Introduction to Materials Science for Engineers"
   ],
   "resources": [
    {
     "title": "NPTEL: Solid State Chemistry (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/104104101"
    },
    {
     "title": "NPTEL: Phase Diagrams in Materials Science and Engineering (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/113104068"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "NS 202",
   "title": "Molecular and Cellular Basis of Behaviour",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 201"
   ],
   "description": "Centre for Neuroscience course (August term); NS 201 or NS 202 is the prerequisite for UB 304 Experiments in Neurobiology.",
   "topics": [
    "Neuroanatomy",
    "Neurotransmitter systems",
    "Synaptic transmission",
    "Pre- and post-synaptic organisation and synaptic physiology",
    "Synaptic plasticity",
    "Learning and memory"
   ],
   "books": [],
   "resources": [
    {
     "title": "NPTEL: Neurobiology (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/102104099"
    },
    {
     "title": "MIT OCW 9.01 Introduction to Neuroscience",
     "url": "https://ocw.mit.edu/courses/9-01-introduction-to-neuroscience-fall-2007/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "EC 202",
   "title": "Ecology: Pattern and Process",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 101"
   ],
   "description": "Centre for Ecological Sciences course counted toward Biology electives.",
   "topics": [
    "History of ecology; organisms and their environment",
    "The ecological niche",
    "Distribution of species and communities",
    "Population biology and interspecific interactions",
    "Community assembly; diversity, richness and abundance",
    "Ecosystem structure and function",
    "Species concepts; dispersal and diversification",
    "Island biogeography and metapopulations",
    "Macroecology"
   ],
   "books": [
    "A. E. Magurran, Measuring Biological Diversity",
    "J. H. Brown and M. V. Lomolino, Biogeography",
    "E. R. Pianka, Evolutionary Ecology"
   ],
   "resources": [
    {
     "title": "MIT OCW 1.018J Ecology I: The Earth System",
     "url": "https://ocw.mit.edu/courses/1-018j-ecology-i-the-earth-system-fall-2009/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "EC 204",
   "title": "Evolutionary Biology",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "biology",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 101"
   ],
   "description": "Hands-on Centre for Ecological Sciences course counted toward Biology electives (January term).",
   "topics": [
    "Basic principles of evolutionary biology",
    "Phylogenetics",
    "Population genetics",
    "Molecular evolution",
    "Genome evolution",
    "Micro- and macroevolutionary processes"
   ],
   "books": [
    "D. J. Futuyma, Evolutionary Biology"
   ],
   "resources": [
    {
     "title": "NPTEL: An Introduction to Evolutionary Biology (IISER Pune)",
     "url": "https://nptel.ac.in/courses/102106751"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MC 208",
   "title": "Principles of Genetic Engineering",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "biology",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [
    "UBL 201"
   ],
   "description": "Microbiology and Cell Biology course counted toward Biology electives.",
   "topics": [
    "Isolation, purification and quantification of DNA, RNA and proteins",
    "Gene cloning: restriction and modification enzymes",
    "PCR, RT-PCR, site-directed mutagenesis and sequencing",
    "Plasmid, phagemid and cosmid vectors; bacterial strains for cloning",
    "Transformation, transduction and transfection; DNA libraries",
    "Hybridisation and protein-nucleic acid / protein-protein interaction methods",
    "siRNA/shRNA, lentivectors and viral genome engineering",
    "Plant genetic engineering, animal cloning and germline modification",
    "Genome editing: ZFN, TALEN and CRISPR-Cas; genome-wide screens and gene drives",
    "Ethics and safety of genome editing"
   ],
   "books": [
    "J. Sambrook and D. W. Russell, Molecular Cloning: A Laboratory Manual",
    "S. B. Primrose and R. M. Twyman, Principles of Gene Manipulation and Genomics",
    "J. J. Greene and V. B. Rao, Recombinant DNA Principles and Methodologies"
   ],
   "resources": [
    {
     "title": "NPTEL: Genetic Engineering and Applications (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/102103013"
    },
    {
     "title": "NPTEL: Genome Editing and Engineering (IIT Guwahati)",
     "url": "https://nptel.ac.in/courses/102103093"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "BE 213",
   "title": "Fundamentals of Bioengineering 1",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "interdisciplinary",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [],
   "description": "Core course of the Bioengineering minor (open to all): systems biology and biosensors. The SoI lists no textbook; the book given is a standard reference.",
   "topics": [
    "Dynamical systems biology and feedback loops",
    "Cellular decision-making and differentiation",
    "Mathematical modelling and nonlinear dynamics of biochemical networks",
    "Cell-to-cell variability and stochasticity",
    "Biosensors: recognition-transduction; detecting small molecules, proteins and nucleic acids",
    "Electronic and optical signal detection",
    "Microfluidics in biosensing: fluid dynamics and kinetics",
    "Point-of-care and sample-in-answer-out biosensor design"
   ],
   "books": [
    "U. Alon, An Introduction to Systems Biology"
   ],
   "resources": [
    {
     "title": "NPTEL: Computational Systems Biology (IIT Madras)",
     "url": "https://nptel.ac.in/courses/102106068"
    },
    {
     "title": "NPTEL: Biomicrofluidics (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/102105068"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "BE 214",
   "title": "Fundamentals of Bioengineering 2",
   "credits": "2:0",
   "creditTotal": 2,
   "subject": "interdisciplinary",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "biology"
   ],
   "prerequisites": [],
   "description": "Core course of the Bioengineering minor (January term per the Bioengineering course list): biomaterials, and cell and tissue mechanics.",
   "topics": [
    "Biomaterials: polymers, metals and ceramics",
    "Biocompatibility, biodegradability and key material properties",
    "Protein adsorption and host response (immune, coagulation, complement); fibrosis",
    "Implant infections, drug delivery and tissue engineering",
    "Cell and tissue types; viscoelasticity",
    "Cytoskeleton, contractility, movement and molecular motors",
    "Signal transduction, cellular forces and stiffness sensing",
    "Wound healing; posture and movement control"
   ],
   "books": [
    "B. D. Ratner et al., Biomaterials Science",
    "J. D. Humphrey and S. L. O'Rourke, An Introduction to Biomechanics",
    "R. S. Lakes, Viscoelastic Solids"
   ],
   "resources": [
    {
     "title": "NPTEL: Medical Biomaterials (IIT Madras)",
     "url": "https://nptel.ac.in/courses/102106057"
    },
    {
     "title": "NPTEL: Biomechanics (IIT Madras)",
     "url": "https://nptel.ac.in/courses/102106098"
    },
    {
     "title": "MIT OCW 3.051J Materials for Biomedical Applications",
     "url": "https://ocw.mit.edu/courses/3-051j-materials-for-biomedical-applications-spring-2006/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "ES 204",
   "title": "Origin and Evolution of the Earth",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "earth"
   ],
   "prerequisites": [
    "UENG 103"
   ],
   "description": "Centre for Earth Sciences course counted toward EES major electives.",
   "topics": [
    "Big Bang and the origin of the elements",
    "Early solar-system objects",
    "Bulk Earth composition compared with other solar-system bodies",
    "Core-mantle differentiation",
    "Composition of the mantle; mantle melting and magma variability",
    "Major, trace-element and radiogenic-isotope geochemistry",
    "Redox evolution of the mantle",
    "Evolution of the atmosphere and biosphere"
   ],
   "books": [
    "C. H. Langmuir and W. Broecker, How to Build a Habitable Planet",
    "A. P. Dickin, Radiogenic Isotope Geology",
    "J. D. Winter, Principles of Igneous and Metamorphic Petrology"
   ],
   "resources": [
    {
     "title": "MIT OCW 12.002 Physics and Chemistry of the Terrestrial Planets",
     "url": "https://ocw.mit.edu/courses/12-002-physics-and-chemistry-of-the-terrestrial-planets-fall-2008/"
    },
    {
     "title": "NPTEL: Radiogenic Isotope Geology (IIT-ISM Dhanbad)",
     "url": "https://nptel.ac.in/courses/105105218"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "AS 216",
   "title": "Introduction to Climate System",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "earth"
   ],
   "prerequisites": [
    "UENG 103"
   ],
   "description": "Centre for Atmospheric and Oceanic Sciences course counted toward EES major electives.",
   "topics": [
    "Equations of motion for the atmosphere and oceans",
    "Observed mean state of the atmosphere and oceans",
    "Exchange of momentum, energy and water with the surface",
    "Angular momentum cycle",
    "Global water cycle",
    "Radiation, energetics and entropy in the climate system",
    "Climate variability",
    "Global carbon cycle",
    "Climate system feedbacks"
   ],
   "books": [
    "J. P. Peixoto and A. H. Oort, Physics of Climate"
   ],
   "resources": [
    {
     "title": "NPTEL: An Introduction to Climate Dynamics, Variability and Monitoring (IIT Hyderabad)",
     "url": "https://nptel.ac.in/courses/105106465"
    },
    {
     "title": "MIT OCW 12.003 Atmosphere, Ocean and Climate Dynamics",
     "url": "https://ocw.mit.edu/courses/12-003-atmosphere-ocean-and-climate-dynamics-fall-2008/"
    },
    {
     "title": "MIT OCW 12.842 Climate Physics and Chemistry",
     "url": "https://ocw.mit.edu/courses/12-842-climate-physics-and-chemistry-fall-2008/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "ES 218",
   "title": "Introduction to Seismology",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "earth"
   ],
   "prerequisites": [
    "UEES 207"
   ],
   "description": "Centre for Earth Sciences course counted toward EES major electives.",
   "topics": [
    "Seismic sources: volcanic, tectonic, glacial, oceanic, atmospheric and artificial",
    "Elastic waves from point dislocation sources",
    "Ray theory and travel times in layered media",
    "Plane waves in homogeneous media and at interfaces; Snell's law",
    "Anisotropy and shear-wave splitting",
    "Seismic attenuation",
    "Surface waves and dispersion; free oscillations of the Earth",
    "Inferring Earth structure and source physics from seismic data"
   ],
   "books": [
    "K. Aki and P. G. Richards, Quantitative Seismology",
    "C. Chapman, Fundamentals of Seismic Wave Propagation",
    "P. M. Shearer, Introduction to Seismology"
   ],
   "resources": [
    {
     "title": "MIT OCW 12.510 Introduction to Seismology",
     "url": "https://ocw.mit.edu/courses/12-510-introduction-to-seismology-spring-2010/"
    },
    {
     "title": "NPTEL: Introduction to Engineering Seismology (IISc)",
     "url": "https://nptel.ac.in/courses/105108204"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "ES 213",
   "title": "Isotope Geochemistry",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "earth",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "earth"
   ],
   "prerequisites": [
    "UENG 103"
   ],
   "description": "Centre for Earth Sciences course counted toward EES major electives (January term).",
   "topics": [
    "Nuclear systematics and modes of radioactive decay",
    "Rb-Sr, Sm-Nd, Lu-Hf, Re-Os and U-Th-Pb systematics",
    "U-series disequilibrium",
    "Stable isotope fractionation",
    "Early solar-system processes",
    "Crust-mantle processes",
    "Aquatic processes",
    "Mass spectrometry techniques"
   ],
   "books": [
    "A. P. Dickin, Radiogenic Isotope Geology",
    "G. Faure and T. M. Mensing, Isotopes: Principles and Applications"
   ],
   "resources": [
    {
     "title": "NPTEL: Isotope Geochemistry (IISER Pune)",
     "url": "https://nptel.ac.in/courses/105106005"
    },
    {
     "title": "NPTEL: Radiogenic Isotope Geology (IIT-ISM Dhanbad)",
     "url": "https://nptel.ac.in/courses/105105218"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "E0 225",
   "title": "Design and Analysis of Algorithms",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "math"
   ],
   "prerequisites": [
    "UENG 101",
    "UMC 201"
   ],
   "description": "CSA course on the BS engineering-elective list; the 2025-26 handbook allows it only from semester 5, for students with top grades in programming and UG mathematics, capped at 10 BS students.",
   "topics": [
    "Greedy algorithms",
    "Divide and conquer",
    "Dynamic programming",
    "Max-flow algorithms and applications",
    "Randomised algorithms",
    "Linear programming and applications",
    "NP-hardness",
    "Approximation algorithms",
    "Streaming algorithms"
   ],
   "books": [
    "J. Kleinberg and E. Tardos, Algorithm Design",
    "T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein, Introduction to Algorithms"
   ],
   "resources": [
    {
     "title": "NPTEL: Design and Analysis of Algorithms (CMI)",
     "url": "https://nptel.ac.in/courses/106106131"
    },
    {
     "title": "MIT OCW 6.046J Design and Analysis of Algorithms",
     "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "E0 270",
   "title": "Machine Learning",
   "credits": "3:1",
   "creditTotal": 4,
   "subject": "cs",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [],
   "prerequisites": [
    "UMA 201",
    "UMA 102"
   ],
   "description": "CSA course on the BS engineering-elective list (January term); needs basic linear algebra and probability.",
   "topics": [
    "Bayes decision theory and classification",
    "Learning as optimisation; linear regression",
    "ML and MAP estimation",
    "Logistic regression, gradient descent and stochastic gradient methods",
    "Perceptron and its convergence; SVMs and kernel methods",
    "Feedforward networks and backpropagation; autoencoders; CNNs",
    "Sequence models: RNNs and LSTMs for NLP",
    "Undirected graphical models, MRFs, MCMC and Gibbs sampling",
    "EM, mixture models, k-means, Bayesian networks and HMMs",
    "Generative models: GANs and VAEs"
   ],
   "books": [
    "C. M. Bishop, Pattern Recognition and Machine Learning",
    "T. Hastie, R. Tibshirani and J. Friedman, The Elements of Statistical Learning",
    "I. Goodfellow, Y. Bengio and A. Courville, Deep Learning"
   ],
   "resources": [
    {
     "title": "NPTEL: Introduction to Machine Learning (IIT Madras)",
     "url": "https://nptel.ac.in/courses/106106139"
    },
    {
     "title": "MIT OCW 6.867 Machine Learning",
     "url": "https://ocw.mit.edu/courses/6-867-machine-learning-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "DS 288",
   "title": "Numerical Methods",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "cs",
   "semester": 5,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [],
   "prerequisites": [
    "UMA 102"
   ],
   "description": "Computational and Data Sciences course; equivalent to UE 201, so take UE 201 when it is offered. The SoI lists no textbook; the books given are standard references.",
   "topics": [
    "Root finding: bisection, secant and Newton-Raphson",
    "Interpolation, splines, polynomial fits and Chebyshev approximation",
    "Numerical integration: trapezoidal, Simpson, Romberg, Gaussian quadrature",
    "Multidimensional integrals, series summation and Euler-Maclaurin",
    "Numerical differentiation and error estimates",
    "Optimisation: Nelder-Mead, Powell's method, gradient methods, simulated annealing",
    "Complex analysis: analytic functions, conformal maps, residues",
    "Fourier and Laplace transforms, DFT, z-transform and FFT"
   ],
   "books": [
    "W. H. Press et al., Numerical Recipes",
    "R. L. Burden and J. D. Faires, Numerical Analysis"
   ],
   "resources": [
    {
     "title": "MIT OCW 18.330 Introduction to Numerical Analysis",
     "url": "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/"
    },
    {
     "title": "NPTEL: Numerical Solution of Ordinary and Partial Differential Equations (IIT Roorkee)",
     "url": "https://nptel.ac.in/courses/111107063"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MT 202",
   "title": "Thermodynamics and Kinetics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 203"
   ],
   "description": "Core course for the Materials MS (substitute a soft core if already taken in the BS).",
   "topics": [
    "Classical and statistical thermodynamics",
    "Interstitial and substitutional solid solutions; solution models",
    "Phase diagrams and stability criteria",
    "Critical phenomena; order-disorder transformations",
    "Ternary alloys and phase diagrams",
    "Thermodynamics of point defects, surfaces and interfaces",
    "Diffusion, fluid flow and heat transfer"
   ],
   "books": [
    "C. H. P. Lupis, Chemical Thermodynamics of Materials",
    "P. Shewmon, Diffusion in Solids",
    "A. W. Adamson and A. P. Gast, Physical Chemistry of Surfaces"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.205 Thermodynamics and Kinetics of Materials",
     "url": "https://ocw.mit.edu/courses/3-205-thermodynamics-and-kinetics-of-materials-fall-2006/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MT 204",
   "title": "Structure and Properties of Materials",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 7,
   "term": "Aug",
   "category": "pg-elective",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 202"
   ],
   "description": "Core course for the Materials MS; the SoI notes it is meant for Masters, UG (4th semester onwards) and PhD students.",
   "topics": [
    "Bonding, cohesive energy and simple crystal structures",
    "Crystal symmetry, Bravais lattices, stereographic projection",
    "Point groups and space groups",
    "Tensor properties of crystals and Neumann's principle",
    "Point defects: equilibrium concentration, defect chemistry and effects on properties",
    "Dislocations: stress fields, energies, forces, slip in FCC, BCC and HCP",
    "Interfaces: grain boundaries, stacking faults, interface thermodynamics and Gibbs-Thomson effect",
    "Effects of interfaces on mechanical, magnetic and optical properties"
   ],
   "books": [
    "M. De Graef and M. E. McHenry, Structure of Materials",
    "J. F. Nye, Physical Properties of Crystals",
    "R. J. D. Tilley, Defects in Solids",
    "M. W. Barsoum, Fundamentals of Ceramics"
   ],
   "resources": [
    {
     "title": "MIT OCW 3.60 Symmetry, Structure, and Tensor Properties of Materials",
     "url": "https://ocw.mit.edu/courses/3-60-symmetry-structure-and-tensor-properties-of-materials-fall-2005/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MT 209",
   "title": "Defects in Materials",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "materials",
   "semester": 6,
   "term": "Jan",
   "category": "pg-elective",
   "majors": [
    "materials"
   ],
   "prerequisites": [
    "UMT 202"
   ],
   "description": "Materials major elective (semester 6 or 8) and a Materials MS soft core.",
   "topics": [
    "Defect classification and defect equilibrium",
    "Point defects in metallic, ionic and covalent crystals",
    "Dislocation theory: continuum and atomistic",
    "Dislocations in different lattices; anisotropy",
    "Dislocation kinetics",
    "Interface thermodynamics and structure",
    "Grain boundaries, interphase boundaries and stacking faults",
    "Interface kinetics: migration and sliding",
    "Defect interactions and segregation",
    "Experimental and computational methods for studying defects"
   ],
   "books": [
    "D. Hull and D. J. Bacon, Introduction to Dislocations",
    "W. D. Kingery, H. K. Bowen and D. R. Uhlmann, Introduction to Ceramics",
    "D. A. Porter and K. E. Easterling, Phase Transformations in Metals and Alloys",
    "R. W. Balluffi, S. M. Allen and W. C. Carter, Kinetics of Materials"
   ],
   "resources": [
    {
     "title": "NPTEL: Defects in Crystalline Solids (Part-II) (IIT Kanpur)",
     "url": "https://nptel.ac.in/courses/113104085"
    },
    {
     "title": "MIT OCW 3.22 Mechanical Behavior of Materials",
     "url": "https://ocw.mit.edu/courses/3-22-mechanical-behavior-of-materials-spring-2008/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "MG 201",
   "title": "Managerial Economics",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "humanities",
   "semester": 5,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Management course in the BS humanities pool (August term, semester 5 slot).",
   "topics": [
    "Demand theory and analysis",
    "Production theory",
    "Cost theory",
    "Market structure and product pricing",
    "Pricing and employment of inputs",
    "National income accounting and GDP measurement",
    "Inflation and the price level",
    "Aggregate demand and supply",
    "Fiscal and monetary policy"
   ],
   "books": [
    "B. Allen et al., Managerial Economics: Theory, Applications, and Cases"
   ],
   "resources": [
    {
     "title": "NPTEL: Managerial Economics (IIT Bombay)",
     "url": "https://nptel.ac.in/courses/110101005"
    },
    {
     "title": "MIT OCW 14.01 Principles of Microeconomics",
     "url": "https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MG 212",
   "title": "Behavioural Science",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "humanities",
   "semester": 5,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Management course in the BS humanities pool (August term, semester 5 slot).",
   "topics": [
    "Understanding human behaviour",
    "Functionalist, cognitive, behaviourist and social-learning theories",
    "Perception, learning and personality",
    "Emotions and defence mechanisms",
    "Attitudes and communication",
    "Decision making",
    "Groups and social behaviour",
    "Managing conflict"
   ],
   "books": [
    "F. Luthans, Organizational Behaviour"
   ],
   "resources": [
    {
     "title": "NPTEL: Organizational Behaviour (IIT Kharagpur)",
     "url": "https://nptel.ac.in/courses/110105034"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MG 251",
   "title": "Finance and Accounts",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "humanities",
   "semester": 5,
   "term": "Aug",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Management course in the BS humanities pool (August term, semester 5 slot).",
   "topics": [
    "Financial statements: P and L account, balance sheet, trial balance",
    "Income measurement, revenue recognition and depreciation",
    "Cash-flow statements and financial analysis",
    "Costing: activity-based, CVP and break-even, marginal, process and standard costing",
    "Budgeting",
    "Time value of money, risk and return",
    "Working-capital management",
    "Capital budgeting",
    "Capital structure and cost of capital (CAPM)",
    "Introduction to valuation and derivatives"
   ],
   "books": [],
   "resources": [
    {
     "title": "MIT OCW 15.401 Finance Theory I",
     "url": "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/"
    }
   ],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/08/SoI-Aug-Dec-2026-Term.pdf"
  },
  {
   "code": "MG 281",
   "title": "Management of Technology for Sustainability",
   "credits": "3:0",
   "creditTotal": 3,
   "subject": "humanities",
   "semester": 4,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Management course in the BS humanities pool (January term, semesters 4 and 6).",
   "topics": [
    "Sustainability and sustainable development",
    "Social, economic and environmental components",
    "Technology-sustainability linkages; sustainability-proofing the technology life cycle",
    "Frameworks and indicators for measuring sustainability",
    "Energy, technology and environment interactions",
    "Sustainable innovations: drivers and barriers",
    "Policy and institutional innovations for sustainability transitions"
   ],
   "books": [
    "R. C. Dorf, Technology, Humans, and Society: Toward a Sustainable World"
   ],
   "resources": [],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  },
  {
   "code": "ST 206",
   "title": "Environmental and Natural Resources Management",
   "credits": "2:1",
   "creditTotal": 3,
   "subject": "humanities",
   "semester": 4,
   "term": "Jan",
   "category": "hss",
   "majors": [],
   "prerequisites": [],
   "description": "Centre for Sustainable Technologies course in the BS humanities pool (January term, semesters 4 and 6).",
   "topics": [
    "Principles of environmental management and ecology",
    "Environmental policy and legal aspects",
    "Environmental impact assessment: preparing and reviewing reports",
    "Environmental audit",
    "Life-cycle assessment as a management tool",
    "ISO 14000 environmental management systems",
    "Environmental design and environmental economics"
   ],
   "books": [
    "V. Kulkarni and T. V. Ramachandra, Environmental Management",
    "C. P. Lo and A. K. W. Yeung, Concepts and Techniques of GIS"
   ],
   "resources": [],
   "verified": true,
   "source": "https://www.iisc.ac.in/wp-content/uploads/2026/02/SOI-Jan-Apr-2026-Term.pdf"
  }
 ],
 "calendar": {
  "year": "2026–27",
  "events": [
   {
    "date": "2026-08-01",
    "endDate": "2026-12-31",
    "label": "Aug–Dec 2026 term (standard duration of the academic session)",
    "verified": true
   },
   {
    "date": "2026-08-01",
    "endDate": "2026-08-14",
    "label": "Course registration, Aug–Dec 2026 term",
    "verified": true
   },
   {
    "date": "2026-08-03",
    "endDate": null,
    "label": "First day of classes, Aug–Dec 2026 term",
    "verified": true
   },
   {
    "date": "2026-08-17",
    "endDate": null,
    "label": "Fees: first instalment due",
    "verified": true
   },
   {
    "date": "2026-08-20",
    "endDate": "2026-09-22",
    "label": "Course dropping without mention on transcript (Aug–Dec 2026)",
    "verified": true
   },
   {
    "date": "2026-09-26",
    "endDate": "2026-10-26",
    "label": "Course dropping with mention (W on transcript) (Aug–Dec 2026)",
    "verified": true
   },
   {
    "date": "2026-10-30",
    "endDate": "2026-11-19",
    "label": "Course and instructor feedback submission (Aug–Dec 2026)",
    "verified": true
   },
   {
    "date": "2026-11-13",
    "endDate": null,
    "label": "Last day of classes, Aug–Dec 2026 term",
    "verified": true
   },
   {
    "date": "2026-11-16",
    "endDate": null,
    "label": "Fees: second instalment due",
    "verified": true
   },
   {
    "date": "2026-11-20",
    "endDate": "2026-12-02",
    "label": "End-term examinations, Aug–Dec 2026 term",
    "verified": true
   },
   {
    "date": "2026-11-20",
    "endDate": "2026-12-07",
    "label": "Course grade entry by instructors (Aug–Dec 2026)",
    "verified": true
   },
   {
    "date": "2026-12-18",
    "endDate": null,
    "label": "Aug–Dec 2026 results published",
    "verified": true
   },
   {
    "date": "2026-12-18",
    "endDate": "2026-12-31",
    "label": "Grade change window (Aug–Dec 2026)",
    "verified": true
   },
   {
    "date": "2026-12-23",
    "endDate": null,
    "label": "Course and instructor feedback viewable",
    "verified": true
   },
   {
    "date": "2027-01-01",
    "endDate": null,
    "label": "January 2027 session commences (IISc important-dates page)",
    "verified": true
   },
   {
    "date": "2027-01-01",
    "endDate": null,
    "label": "Expected first day of classes, Jan–Apr 2027 term (2026 pattern; confirm on the 2027 calendar)",
    "verified": false
   },
   {
    "date": "2027-01-01",
    "endDate": "2027-01-15",
    "label": "Expected course registration window, Jan–Apr 2027 (2026 pattern)",
    "verified": false
   },
   {
    "date": "2027-01-13",
    "endDate": null,
    "label": "Last day to view corrected answer scripts of Aug–Dec courses (handbook rule: before 14 January)",
    "verified": true
   },
   {
    "date": "2027-01-16",
    "endDate": null,
    "label": "Fees: third instalment due (from the Aug–Dec 2026 term calendar)",
    "verified": true
   },
   {
    "date": "2027-01-21",
    "endDate": "2027-02-20",
    "label": "Expected window to drop courses without mention, Jan–Apr 2027 (2026 pattern)",
    "verified": false
   },
   {
    "date": "2027-01-26",
    "endDate": null,
    "label": "Holiday: Republic Day",
    "verified": true
   },
   {
    "date": "2027-02-25",
    "endDate": "2027-03-24",
    "label": "Expected window to drop courses with mention (W), Jan–Apr 2027 (2026 pattern)",
    "verified": false
   },
   {
    "date": "2027-03-10",
    "endDate": null,
    "label": "Holiday: Id-ul-Fitr (date may shift with moon sighting)",
    "verified": true
   },
   {
    "date": "2027-03-26",
    "endDate": null,
    "label": "Holiday: Good Friday",
    "verified": true
   },
   {
    "date": "2027-04-07",
    "endDate": null,
    "label": "Holiday: Ugadi",
    "verified": true
   },
   {
    "date": "2027-04-15",
    "endDate": null,
    "label": "Expected last day of classes, Jan–Apr 2027 (2026 pattern)",
    "verified": false
   },
   {
    "date": "2027-04-15",
    "endDate": null,
    "label": "Final-year students: last date to get Dean UG approval for a project extension",
    "verified": true
   },
   {
    "date": "2027-04-19",
    "endDate": null,
    "label": "Holiday: Mahavir Jayanti",
    "verified": true
   },
   {
    "date": "2027-04-21",
    "endDate": "2027-04-30",
    "label": "Expected end-term examinations, Jan–Apr 2027; term ends 30 April (2026 pattern)",
    "verified": false
   },
   {
    "date": "2027-05-01",
    "endDate": "2027-06-30",
    "label": "Expected summer term 2027 (make-up exams for U-courses failed this year; internships)",
    "verified": false
   },
   {
    "date": "2027-05-17",
    "endDate": null,
    "label": "Holiday: Id-ul-Zuha (Bakrid) (date may shift with moon sighting)",
    "verified": true
   },
   {
    "date": "2027-05-18",
    "endDate": null,
    "label": "Expected Jan–Apr 2027 results (2026 pattern)",
    "verified": false
   },
   {
    "date": "2027-05-20",
    "endDate": null,
    "label": "Holiday: Budha Purnima",
    "verified": true
   },
   {
    "date": "2027-05-24",
    "endDate": null,
    "label": "Last day to view corrected answer scripts of Jan–Apr courses (handbook rule: before 25 May)",
    "verified": true
   },
   {
    "date": "2027-06-16",
    "endDate": null,
    "label": "Holiday: Muharram (date may shift with moon sighting)",
    "verified": true
   },
   {
    "date": "2027-07-31",
    "endDate": null,
    "label": "Report back to the Institute from summer internships",
    "verified": true
   }
  ],
  "source": "https://mecheng.iisc.ac.in/wp-content/uploads/2026/08/IISc_Academic-Calendar-2026-27-August-term-part-1.pdf"
 }
};
