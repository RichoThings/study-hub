/* Generated from data/src/coding.json by tools/build_data.py. Edit the JSON file, then re-run the script. */
window.IISC_DATA_CODING = {
 "tracks": [
  {
   "id": "py-basics",
   "title": "Python Foundations",
   "level": "Beginner",
   "description": "Variables, numbers, strings, input, decisions, loops, functions, lists, dictionaries, sets, comprehensions, exceptions and classes: everything you need before the science starts."
  },
  {
   "id": "py-dsa",
   "title": "Problem Solving & Algorithms",
   "level": "Intermediate",
   "description": "Recursion, primes, binary search, merge sort, stacks, queues, hashing, prefix sums, dynamic programming, graph search and greedy algorithms, with an eye on efficiency."
  },
  {
   "id": "py-sci",
   "title": "Scientific Computing with NumPy",
   "level": "Advanced",
   "description": "Arrays and vectorisation, linear systems, statistics, root finding, integration, derivatives, ODE solvers, Monte Carlo, random walks and least-squares fitting."
  },
  {
   "id": "py-sci-problems",
   "title": "Science Problems",
   "level": "Intermediate",
   "description": "Short problems from physics, chemistry, biology and maths: projectiles, units, molar masses, pH, DNA and protein sequences, mutations, k-mers, Collatz and Pascal's triangle."
  }
 ],
 "lessons": [
  {
   "id": "py-basics-01",
   "track": "py-basics",
   "title": "Hello, print() and variables",
   "difficulty": 1,
   "mode": "program",
   "concepts": [
    "print",
    "variables",
    "strings",
    "arithmetic"
   ],
   "theory": "### Your first program\n`print()` shows values on the screen. Text goes inside quotes; numbers don't need them. A **variable** is a name that refers to a value; you create one with `=`.\n\n```python\ncourse = \"UM 101\"\ncredits = 3\nprint(\"Course:\", course)                 # Course: UM 101\nprint(course, \"has\", credits, \"credits\")  # UM 101 has 3 credits\nprint(\"IISc\" + \"!\")                      # IISc!\nprint(920 / 1000)                        # 0.92\n```\n\n- `print(a, b, c)` puts a **space** between the items.\n- `+` joins two strings with **no** space in between.\n- You can calculate inside `print`, e.g. `print(2 * 3)`.\n- Names are case-sensitive: `City` and `city` are different variables.\n- Lines starting with `#` are comments; Python ignores them.",
   "task": "### Task\nThe starter defines `city = \"Bengaluru\"` and `altitude = 920` (metres above sea level). Using these variables (don't retype the values), print **exactly** these three lines:\n\n```\nHello from Bengaluru!\nBengaluru is 920 m above sea level.\nThat is 0.92 km.\n```\n\nWatch the spaces: there is no space before `!`, and the last line needs `altitude / 1000`.",
   "starter": "city = \"Bengaluru\"\naltitude = 920\n\n# Line 1: Hello from Bengaluru!\nprint(\"Hello\")\n\n# Line 2: Bengaluru is 920 m above sea level.\n\n# Line 3: That is 0.92 km.\n",
   "tests": [
    {
     "name": "Line 1 greets the city",
     "code": "lines = run_program().strip().splitlines()\nassert lines, \"Your program printed nothing\"\nassert lines[0].rstrip() == \"Hello from Bengaluru!\", f\"Line 1 should be 'Hello from Bengaluru!', got {lines[0]!r}\"\n"
    },
    {
     "name": "Line 2 gives the altitude",
     "code": "lines = run_program().strip().splitlines()\nassert len(lines) >= 2, f\"Expected 3 lines, got {len(lines)}\"\nassert lines[1].rstrip() == \"Bengaluru is 920 m above sea level.\", f\"Line 2 should be 'Bengaluru is 920 m above sea level.', got {lines[1]!r}\"\n"
    },
    {
     "name": "Line 3 converts to km",
     "code": "lines = run_program().strip().splitlines()\nassert len(lines) >= 3, f\"Expected 3 lines, got {len(lines)}\"\nassert lines[2].rstrip() == \"That is 0.92 km.\", f\"Line 3 should be 'That is 0.92 km.', got {lines[2]!r}\"\n"
    },
    {
     "name": "Exactly three lines",
     "code": "lines = run_program().strip().splitlines()\nassert len(lines) == 3, f\"Print exactly 3 lines, you printed {len(lines)}\"\n"
    }
   ],
   "hints": [
    "`print(\"Hello from \" + city + \"!\")` joins the pieces with `+`, so no extra spaces appear.",
    "For line 2, let `print` add the spaces for you: `print(city, \"is\", altitude, \"m above sea level.\")`.",
    "Line 3: `print(\"That is\", altitude / 1000, \"km.\")`."
   ],
   "solution": "city = \"Bengaluru\"\naltitude = 920\n\nprint(\"Hello from \" + city + \"!\")\nprint(city, \"is\", altitude, \"m above sea level.\")\nprint(\"That is\", altitude / 1000, \"km.\")\n",
   "packages": []
  },
  {
   "id": "py-basics-02",
   "track": "py-basics",
   "title": "Numbers and types",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "int",
    "float",
    "operators",
    "integer division",
    "modulo"
   ],
   "theory": "### Numbers in Python\nEvery value has a **type**: `int` (whole numbers), `float` (decimals), `str` (text) and `bool` (`True`/`False`). Check it with `type(x)`.\n\n```python\nprint(7 / 2)     # 3.5   (/ always gives a float)\nprint(7 // 2)    # 3     (integer division, rounds down)\nprint(7 % 2)     # 1     (remainder)\nprint(2 ** 10)   # 1024  (power)\navogadro = 6.022e23          # scientific notation\nprint(int(\"42\") + float(\"0.5\"))   # 42.5\nprint(round(3.14159, 2))     # 3.14\n```\n\n- `//` and `%` together split a quantity: 125 minutes is `125 // 60` = 2 hours and `125 % 60` = 5 minutes.\n- Floats are approximate: `0.1 + 0.2` is `0.30000000000000004`. That is why the tests compare floats with a small tolerance.\n- A function can hand back several values at once with `return a, b, c`.",
   "task": "### Task\nWrite two functions:\n\n1. `c_to_f(c)` returns the temperature `c` (in °C) converted to °F using F = C × 9/5 + 32. Example: `c_to_f(100)` → `212.0`.\n2. `split_seconds(total)` takes a whole number of seconds and returns `(hours, minutes, seconds)`. Example: `split_seconds(3725)` → `(1, 2, 5)`.",
   "starter": "def c_to_f(c):\n    \"\"\"Convert a temperature from °C to °F.\"\"\"\n    # F = C × 9/5 + 32\n    return 0\n\n\ndef split_seconds(total):\n    \"\"\"Split a whole number of seconds into (hours, minutes, seconds).\"\"\"\n    hours = 0\n    minutes = 0\n    seconds = total\n    return hours, minutes, seconds\n",
   "tests": [
    {
     "name": "Freezing and boiling points",
     "code": "assert approx(c_to_f(0), 32), f\"c_to_f(0) should be 32, got {c_to_f(0)}\"\nassert approx(c_to_f(100), 212), f\"c_to_f(100) should be 212, got {c_to_f(100)}\"\n"
    },
    {
     "name": "-40 is the same on both scales",
     "code": "assert approx(c_to_f(-40), -40), f\"c_to_f(-40) should be -40, got {c_to_f(-40)}\"\n"
    },
    {
     "name": "A Bengaluru afternoon: 28.5 °C",
     "code": "assert approx(c_to_f(28.5), 83.3), f\"c_to_f(28.5) should be 83.3, got {c_to_f(28.5)}\"\n"
    },
    {
     "name": "split_seconds(3725)",
     "code": "assert split_seconds(3725) == (1, 2, 5), f\"split_seconds(3725) should be (1, 2, 5), got {split_seconds(3725)}\"\n"
    },
    {
     "name": "Short and long durations",
     "code": "assert split_seconds(59) == (0, 0, 59), f\"split_seconds(59) should be (0, 0, 59), got {split_seconds(59)}\"\nassert split_seconds(86400) == (24, 0, 0), f\"split_seconds(86400) should be (24, 0, 0), got {split_seconds(86400)}\"\nassert split_seconds(3600 + 59 * 60) == (1, 59, 0), f\"split_seconds(7140) should be (1, 59, 0), got {split_seconds(7140)}\"\n"
    }
   ],
   "hints": [
    "`c_to_f` is a single line: `return c * 9 / 5 + 32`.",
    "`total // 3600` is the number of whole hours; `total % 3600` is the number of seconds left over.",
    "Split the leftover seconds into minutes and seconds with `// 60` and `% 60`."
   ],
   "solution": "def c_to_f(c):\n    \"\"\"Convert a temperature from °C to °F.\"\"\"\n    return c * 9 / 5 + 32\n\n\ndef split_seconds(total):\n    \"\"\"Split a whole number of seconds into (hours, minutes, seconds).\"\"\"\n    hours = total // 3600\n    rest = total % 3600\n    minutes = rest // 60\n    seconds = rest % 60\n    return hours, minutes, seconds\n",
   "packages": []
  },
  {
   "id": "py-basics-03",
   "track": "py-basics",
   "title": "Strings and f-strings",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "strings",
    "indexing",
    "string methods",
    "f-strings"
   ],
   "theory": "### Working with text\nA string is a sequence of characters. You can index it (counting from 0), slice it, and call methods on it. Strings never change in place: methods return a **new** string.\n\n```python\ns = \"Indian Institute of Science\"\nprint(s[0], s[-1])      # I e\nprint(s[7:16])          # Institute\nprint(len(s))           # 27\nprint(s.upper())        # INDIAN INSTITUTE OF SCIENCE\nprint(s.split())        # ['Indian', 'Institute', 'of', 'Science']\n```\n\n### f-strings\nPut `f` before the quotes and write expressions inside `{}`. A format spec after a colon controls the look:\n\n```python\nt = 23.456\nprint(f\"Temp: {t:.1f} °C\")      # Temp: 23.5 °C\nprint(f\"{7:3d}|{'ok':>5}|\")     # '  7|   ok|'\n```\n\n`:.2f` means \"2 digits after the decimal point\".",
   "task": "### Task\n1. `weather_line(city, temp_c)` returns a string like `\"Bengaluru: 23.5 °C (74.3 °F)\"`. Both temperatures are shown with **one** decimal place; °F = °C × 9/5 + 32.\n2. `initials(name)` returns the first letter of each word, in capitals, each followed by a dot. Example: `initials(\"chandrasekhara venkata raman\")` → `\"C.V.R.\"`.",
   "starter": "def weather_line(city, temp_c):\n    \"\"\"Return e.g. 'Bengaluru: 23.5 °C (74.3 °F)'.\"\"\"\n    return city\n\n\ndef initials(name):\n    \"\"\"Return the initials of a full name, e.g. 'C.V.R.'.\"\"\"\n    return \"\"\n",
   "tests": [
    {
     "name": "Bengaluru, 23.5 °C",
     "code": "got = weather_line(\"Bengaluru\", 23.5)\nassert got == \"Bengaluru: 23.5 °C (74.3 °F)\", f\"Expected 'Bengaluru: 23.5 °C (74.3 °F)', got {got!r}\"\n"
    },
    {
     "name": "Whole numbers still get one decimal",
     "code": "got = weather_line(\"Delhi\", 41)\nassert got == \"Delhi: 41.0 °C (105.8 °F)\", f\"Expected 'Delhi: 41.0 °C (105.8 °F)', got {got!r}\"\n"
    },
    {
     "name": "Below freezing",
     "code": "got = weather_line(\"Leh\", -8)\nassert got == \"Leh: -8.0 °C (17.6 °F)\", f\"Expected 'Leh: -8.0 °C (17.6 °F)', got {got!r}\"\n"
    },
    {
     "name": "Initials of a three-word name",
     "code": "got = initials(\"Chandrasekhara Venkata Raman\")\nassert got == \"C.V.R.\", f\"Expected 'C.V.R.', got {got!r}\"\n"
    },
    {
     "name": "Lower-case input and a single name",
     "code": "got = initials(\"homi jehangir bhabha\")\nassert got == \"H.J.B.\", f\"Expected 'H.J.B.', got {got!r}\"\ngot = initials(\"Ramanujan\")\nassert got == \"R.\", f\"Expected 'R.', got {got!r}\"\n"
    }
   ],
   "hints": [
    "Compute the Fahrenheit value first, then build the string: `f\"{city}: {temp_c:.1f} °C ({f:.1f} °F)\"`.",
    "`name.split()` gives a list of words. Loop over it and add `word[0].upper() + \".\"` to a result string."
   ],
   "solution": "def weather_line(city, temp_c):\n    \"\"\"Return e.g. 'Bengaluru: 23.5 °C (74.3 °F)'.\"\"\"\n    temp_f = temp_c * 9 / 5 + 32\n    return f\"{city}: {temp_c:.1f} °C ({temp_f:.1f} °F)\"\n\n\ndef initials(name):\n    \"\"\"Return the initials of a full name, e.g. 'C.V.R.'.\"\"\"\n    result = \"\"\n    for word in name.split():\n        result += word[0].upper() + \".\"\n    return result\n",
   "packages": []
  },
  {
   "id": "py-basics-04",
   "track": "py-basics",
   "title": "Reading input",
   "difficulty": 1,
   "mode": "program",
   "concepts": [
    "input",
    "type conversion",
    "math module",
    "formatting output"
   ],
   "theory": "### Getting data into a program\n`input()` reads **one line** of text and returns it as a string (without the newline). Convert it before doing arithmetic:\n\n```python\nname = input()           # e.g. Asha\nyear = int(input())      # e.g. 2025\nmass = float(input())    # e.g. 62.5\nprint(f\"Hi {name}, you joined IISc in {year}.\")\n```\n\nSeveral values on one line? Split them:\n\n```python\na, b = input().split()          # \"3 4\" -> \"3\", \"4\"\nx, y = map(float, input().split())\n```\n\n- `int(\"3.5\")` is an error; use `float()` for decimals.\n- `float()` ignores spaces around the number.\n- In this app the tests type the input for you, so you don't need a prompt message (if you write one, it is ignored).\n- `import math` gives you `math.pi`, `math.sqrt`, `math.sin` and friends.",
   "task": "### Task\nRead the radius `r` of a cylinder on the first line and its height `h` on the second line (both may be decimals). Print its volume V = π r² h and total surface area S = 2 π r (r + h), each with **2** decimal places, in exactly this format:\n\nInput:\n```\n2\n5\n```\nOutput:\n```\nVolume: 62.83\nSurface area: 87.96\n```",
   "starter": "import math\n\nr = float(input())\n# TODO: read the height h from the next line\n\n# TODO: compute the volume and the surface area, then print them\nprint(\"Volume:\", r)\n",
   "tests": [
    {
     "name": "Radius 2, height 5",
     "code": "out = run_program('2\\n5\\n')\ngot = [line.rstrip() for line in out.strip().splitlines()]\nexpected = ['Volume: 62.83', 'Surface area: 87.96']\nassert got == expected, (\n    'For input ' + repr('2\\n5\\n') + ' the output should be:\\n'\n    + '\\n'.join(expected) + '\\n\\nbut your program printed:\\n' + ('\\n'.join(got) or '(nothing)'))\n"
    },
    {
     "name": "Unit cylinder",
     "code": "out = run_program('1\\n1\\n')\ngot = [line.rstrip() for line in out.strip().splitlines()]\nexpected = ['Volume: 3.14', 'Surface area: 12.57']\nassert got == expected, (\n    'For input ' + repr('1\\n1\\n') + ' the output should be:\\n'\n    + '\\n'.join(expected) + '\\n\\nbut your program printed:\\n' + ('\\n'.join(got) or '(nothing)'))\n"
    },
    {
     "name": "Decimal input",
     "code": "out = run_program('0.5\\n10\\n')\ngot = [line.rstrip() for line in out.strip().splitlines()]\nexpected = ['Volume: 7.85', 'Surface area: 32.99']\nassert got == expected, (\n    'For input ' + repr('0.5\\n10\\n') + ' the output should be:\\n'\n    + '\\n'.join(expected) + '\\n\\nbut your program printed:\\n' + ('\\n'.join(got) or '(nothing)'))\n"
    },
    {
     "name": "Zero height (a flat disc)",
     "code": "out = run_program('3.5\\n0\\n')\ngot = [line.rstrip() for line in out.strip().splitlines()]\nexpected = ['Volume: 0.00', 'Surface area: 76.97']\nassert got == expected, (\n    'For input ' + repr('3.5\\n0\\n') + ' the output should be:\\n'\n    + '\\n'.join(expected) + '\\n\\nbut your program printed:\\n' + ('\\n'.join(got) or '(nothing)'))\n"
    }
   ],
   "hints": [
    "Read the height exactly like the radius: `h = float(input())`.",
    "`volume = math.pi * r ** 2 * h` and `area = 2 * math.pi * r * (r + h)`.",
    "Print with an f-string: `print(f\"Volume: {volume:.2f}\")`."
   ],
   "solution": "import math\n\nr = float(input())\nh = float(input())\n\nvolume = math.pi * r ** 2 * h\narea = 2 * math.pi * r * (r + h)\n\nprint(f\"Volume: {volume:.2f}\")\nprint(f\"Surface area: {area:.2f}\")\n",
   "packages": []
  },
  {
   "id": "py-basics-05",
   "track": "py-basics",
   "title": "Decisions with if / elif / else",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "if",
    "elif",
    "else",
    "comparisons",
    "boolean logic"
   ],
   "theory": "### Making decisions\n`if` runs a block only when its condition is `True`. Add `elif` (else-if) branches and a final `else`. Python checks them **top to bottom** and runs only the first one that matches. The indented lines form the block.\n\n```python\ndef describe_ph(ph):\n    if ph < 0 or ph > 14:\n        return \"invalid\"\n    elif ph < 7:\n        return \"acidic\"\n    elif ph == 7:\n        return \"neutral\"\n    else:\n        return \"basic\"\n```\n\n- Comparisons: `==`, `!=`, `<`, `<=`, `>`, `>=` (note `==` compares, `=` assigns).\n- Combine conditions with `and`, `or`, `not`.\n- Python allows chained comparisons: `0 <= x < 10`.\n- Order matters: test the most specific or extreme cases first.",
   "task": "### Task\nWrite `letter_grade(marks)` that converts marks out of 100 into a letter grade using this (made-up) scale:\n\n- 90 to 100 → `\"S\"`, 80 to below 90 → `\"A\"`, 70 to below 80 → `\"B\"`, 60 to below 70 → `\"C\"`\n- 50 to below 60 → `\"D\"`, 40 to below 50 → `\"E\"`, 0 to below 40 → `\"F\"`\n- anything below 0 or above 100 → `\"Invalid\"`\n\nMarks can be decimals: `letter_grade(89.5)` → `\"A\"`.",
   "starter": "def letter_grade(marks):\n    \"\"\"Return the letter grade (S, A, B, C, D, E, F) or 'Invalid'.\"\"\"\n    return \"F\"\n",
   "tests": [
    {
     "name": "Top grades",
     "code": "for m, g in [(95, \"S\"), (90, \"S\"), (100, \"S\"), (89.5, \"A\"), (80, \"A\")]:\n    assert letter_grade(m) == g, f\"letter_grade({m}) should be {g!r}, got {letter_grade(m)!r}\"\n"
    },
    {
     "name": "Middle grades",
     "code": "for m, g in [(72, \"B\"), (70, \"B\"), (60, \"C\"), (69.9, \"C\"), (55, \"D\"), (40, \"E\")]:\n    assert letter_grade(m) == g, f\"letter_grade({m}) should be {g!r}, got {letter_grade(m)!r}\"\n"
    },
    {
     "name": "Failing marks",
     "code": "for m, g in [(39.9, \"F\"), (0, \"F\"), (12, \"F\")]:\n    assert letter_grade(m) == g, f\"letter_grade({m}) should be {g!r}, got {letter_grade(m)!r}\"\n"
    },
    {
     "name": "Out-of-range marks",
     "code": "for m in [-1, 100.5, 250]:\n    assert letter_grade(m) == \"Invalid\", f\"letter_grade({m}) should be 'Invalid', got {letter_grade(m)!r}\"\n"
    }
   ],
   "hints": [
    "Check for invalid marks first: `if marks < 0 or marks > 100: return \"Invalid\"`.",
    "Then test from the top down: `elif marks >= 90: return \"S\"`, `elif marks >= 80: ...` and so on. Because earlier branches already caught higher marks, each branch only needs one comparison."
   ],
   "solution": "def letter_grade(marks):\n    \"\"\"Return the letter grade (S, A, B, C, D, E, F) or 'Invalid'.\"\"\"\n    if marks < 0 or marks > 100:\n        return \"Invalid\"\n    elif marks >= 90:\n        return \"S\"\n    elif marks >= 80:\n        return \"A\"\n    elif marks >= 70:\n        return \"B\"\n    elif marks >= 60:\n        return \"C\"\n    elif marks >= 50:\n        return \"D\"\n    elif marks >= 40:\n        return \"E\"\n    else:\n        return \"F\"\n",
   "packages": []
  },
  {
   "id": "py-basics-06",
   "track": "py-basics",
   "title": "Loops: for and while",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "for loop",
    "range",
    "while loop",
    "accumulator"
   ],
   "theory": "### Repeating work\nA `for` loop runs once for each item of a sequence. `range(a, b)` gives a, a+1, ..., b-1.\n\n```python\ntotal = 0\nfor k in range(1, 6):     # 1, 2, 3, 4, 5\n    total += k            # same as total = total + k\nprint(total)              # 15\n```\n\nA `while` loop repeats **as long as** its condition stays true; use it when you don't know in advance how many steps are needed.\n\n```python\npopulation = 100\nyears = 0\nwhile population < 1000:\n    population *= 1.5\n    years += 1\nprint(years)              # 6\n```\n\n- `break` leaves a loop early; `continue` jumps to the next round.\n- Make sure a `while` loop's condition eventually becomes false, or it runs forever.\n- The pattern \"start a variable, update it in the loop\" is called an **accumulator**.",
   "task": "### Task\n1. `sum_of_squares(n)` returns 1² + 2² + ... + n² (and 0 when n is 0). Example: `sum_of_squares(3)` → `14`.\n2. A bacterial culture grows by `rate_percent` % every hour. `hours_to_double(rate_percent)` returns the number of **whole hours** until the culture is at least twice its starting size. Start with size 1.0 and multiply by (1 + rate_percent/100) each hour. Example: `hours_to_double(10)` → `8`, because 1.1⁷ ≈ 1.95 but 1.1⁸ ≈ 2.14.",
   "starter": "def sum_of_squares(n):\n    \"\"\"Return 1² + 2² + ... + n².\"\"\"\n    total = 0\n    # TODO: loop over 1, 2, ..., n and add each square to total\n    return total\n\n\ndef hours_to_double(rate_percent):\n    \"\"\"Whole hours until a culture growing rate_percent % per hour doubles.\"\"\"\n    size = 1.0\n    hours = 0\n    # TODO: while size < 2, grow it and count the hours\n    return hours\n",
   "tests": [
    {
     "name": "Small sums of squares",
     "code": "for n, want in [(1, 1), (3, 14), (4, 30)]:\n    assert sum_of_squares(n) == want, f\"sum_of_squares({n}) should be {want}, got {sum_of_squares(n)}\"\n"
    },
    {
     "name": "Edge case n = 0 and a bigger n",
     "code": "assert sum_of_squares(0) == 0, f\"sum_of_squares(0) should be 0, got {sum_of_squares(0)}\"\nassert sum_of_squares(10) == 385, f\"sum_of_squares(10) should be 385, got {sum_of_squares(10)}\"\nassert sum_of_squares(100) == 338350, f\"sum_of_squares(100) should be 338350, got {sum_of_squares(100)}\"\n"
    },
    {
     "name": "Fast growth doubles quickly",
     "code": "assert hours_to_double(100) == 1, f\"hours_to_double(100) should be 1, got {hours_to_double(100)}\"\nassert hours_to_double(50) == 2, f\"hours_to_double(50) should be 2, got {hours_to_double(50)}\"\n"
    },
    {
     "name": "Slower growth",
     "code": "for r, want in [(10, 8), (7, 11), (1, 70)]:\n    assert hours_to_double(r) == want, f\"hours_to_double({r}) should be {want}, got {hours_to_double(r)}\"\n"
    }
   ],
   "hints": [
    "`for k in range(1, n + 1): total += k ** 2`. Note the `n + 1`: `range` stops just before its end value.",
    "For doubling: `while size < 2:` multiply `size` by `(1 + rate_percent / 100)` and add 1 to `hours`."
   ],
   "solution": "def sum_of_squares(n):\n    \"\"\"Return 1² + 2² + ... + n².\"\"\"\n    total = 0\n    for k in range(1, n + 1):\n        total += k ** 2\n    return total\n\n\ndef hours_to_double(rate_percent):\n    \"\"\"Whole hours until a culture growing rate_percent % per hour doubles.\"\"\"\n    size = 1.0\n    hours = 0\n    while size < 2:\n        size *= 1 + rate_percent / 100\n        hours += 1\n    return hours\n",
   "packages": []
  },
  {
   "id": "py-basics-07",
   "track": "py-basics",
   "title": "Writing functions",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "def",
    "return",
    "default arguments",
    "None",
    "math module"
   ],
   "theory": "### Functions\nA function packages a calculation so you can reuse it. `def` names it, the parameters receive the inputs, and `return` sends a result back. A function without `return` gives back `None`.\n\n```python\nimport math\n\ndef orbital_speed(radius_m, mass_kg=5.972e24):\n    \"\"\"Speed (m/s) of a circular orbit around a planet.\"\"\"\n    G = 6.674e-11\n    return math.sqrt(G * mass_kg / radius_m)\n\nv = orbital_speed(6.771e6)                    # uses Earth's mass\nv_moon = orbital_speed(1.8e6, mass_kg=7.35e22)\n```\n\n- `mass_kg=5.972e24` is a **default argument**: used when the caller leaves it out.\n- `return a, b` returns a tuple of two values.\n- **return vs print**: `print` only shows a value; `return` lets other code use it.\n- A docstring (the string under `def`) explains what the function does.",
   "task": "### Task\n1. `fall_distance(t, g=9.81)` returns the distance ½ g t² (in metres) fallen from rest in `t` seconds. `fall_distance(2)` → `19.62`; on the Moon `fall_distance(2, g=1.62)` → `3.24`.\n2. `quadratic_roots(a, b, c)` returns the real roots of a·x² + b·x + c = 0 as a tuple `(smaller, larger)`. If there is one repeated root, return it twice. If there are no real roots (discriminant b² − 4ac < 0), return `None`. You may assume `a != 0`.\n\nExample: `quadratic_roots(1, -3, 2)` → `(1.0, 2.0)`.",
   "starter": "import math\n\n\ndef fall_distance(t, g=9.81):\n    \"\"\"Distance (m) an object falls from rest in t seconds.\"\"\"\n    pass\n\n\ndef quadratic_roots(a, b, c):\n    \"\"\"Real roots of a*x**2 + b*x + c = 0 as (smaller, larger), or None.\"\"\"\n    pass\n",
   "tests": [
    {
     "name": "Falling on Earth",
     "code": "assert approx(fall_distance(2), 19.62), f\"fall_distance(2) should be 19.62, got {fall_distance(2)}\"\nassert approx(fall_distance(0), 0), f\"fall_distance(0) should be 0, got {fall_distance(0)}\"\n"
    },
    {
     "name": "Falling on the Moon (keyword argument)",
     "code": "got = fall_distance(2, g=1.62)\nassert approx(got, 3.24), f\"fall_distance(2, g=1.62) should be 3.24, got {got}\"\n"
    },
    {
     "name": "Two distinct roots",
     "code": "got = quadratic_roots(1, -3, 2)\nassert got is not None, \"quadratic_roots(1, -3, 2) returned None\"\nassert approx(got, (1.0, 2.0)), f\"quadratic_roots(1, -3, 2) should be (1.0, 2.0), got {got}\"\n"
    },
    {
     "name": "Repeated root and no real roots",
     "code": "got = quadratic_roots(1, 2, 1)\nassert got is not None and approx(got, (-1.0, -1.0)), f\"quadratic_roots(1, 2, 1) should be (-1.0, -1.0), got {got}\"\ngot = quadratic_roots(1, 0, 1)\nassert got is None, f\"quadratic_roots(1, 0, 1) has no real roots and should return None, got {got}\"\n"
    },
    {
     "name": "Roots are ordered even when a < 0",
     "code": "got = quadratic_roots(-1, 0, 4)\nassert got is not None and approx(got, (-2.0, 2.0)), f\"quadratic_roots(-1, 0, 4) should be (-2.0, 2.0), got {got}\"\n"
    }
   ],
   "hints": [
    "`fall_distance` is one line: `return 0.5 * g * t ** 2`.",
    "Compute `d = b**2 - 4*a*c`. If `d < 0` return `None`; otherwise use `math.sqrt(d)` in the quadratic formula.",
    "When `a` is negative, (−b − √d)/2a is the **larger** root. Use `min(x1, x2)` and `max(x1, x2)` to order them."
   ],
   "solution": "import math\n\n\ndef fall_distance(t, g=9.81):\n    \"\"\"Distance (m) an object falls from rest in t seconds.\"\"\"\n    return 0.5 * g * t ** 2\n\n\ndef quadratic_roots(a, b, c):\n    \"\"\"Real roots of a*x**2 + b*x + c = 0 as (smaller, larger), or None.\"\"\"\n    d = b ** 2 - 4 * a * c\n    if d < 0:\n        return None\n    root = math.sqrt(d)\n    x1 = (-b - root) / (2 * a)\n    x2 = (-b + root) / (2 * a)\n    return (min(x1, x2), max(x1, x2))\n",
   "packages": []
  },
  {
   "id": "py-basics-08",
   "track": "py-basics",
   "title": "Lists",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "lists",
    "indexing",
    "append",
    "sum/len",
    "sorted"
   ],
   "theory": "### Lists\nA list holds an ordered collection of values and can change (it is **mutable**).\n\n```python\ntemps = [29.1, 30.4, 31.2, 28.7]   # Bengaluru daily maxima (°C)\ntemps.append(27.9)                 # add at the end\nprint(temps[0], temps[-1])         # 29.1 27.9\nprint(temps[1:3])                  # [30.4, 31.2]\nprint(len(temps), max(temps))      # 5 31.2\nmean = sum(temps) / len(temps)\nprint(sorted(temps))               # new sorted list; temps is unchanged\nprint(31.2 in temps)               # True\nfor t in temps:\n    if t > mean:\n        print(t)\n```\n\n- `sorted(lst)` returns a **new** list; `lst.sort()` sorts in place and returns `None`.\n- `set(lst)` throws away duplicates (more on sets soon).\n- Avoid changing a list that was passed in to your function unless asked to: build a new one instead.",
   "task": "### Task\n1. `above_average(values)` returns a **new** list of the values strictly greater than the mean, in their original order. An empty list gives `[]`. Example: `above_average([22, 25, 31, 28, 19])` → `[31, 28]` (the mean is 25).\n2. `second_largest(values)` returns the second largest **distinct** value, or `None` if there are fewer than two distinct values. Example: `second_largest([3, 9, 4, 9, 1])` → `4`.\n\nNeither function may modify the list it is given.",
   "starter": "def above_average(values):\n    \"\"\"Values strictly greater than the mean, in their original order.\"\"\"\n    result = []\n    return result\n\n\ndef second_largest(values):\n    \"\"\"Second largest distinct value, or None if there isn't one.\"\"\"\n    return max(values)\n",
   "tests": [
    {
     "name": "above_average on a small list",
     "code": "got = above_average([22, 25, 31, 28, 19])\nassert got == [31, 28], f\"above_average([22, 25, 31, 28, 19]) should be [31, 28], got {got}\"\n"
    },
    {
     "name": "A week of Bengaluru temperatures",
     "code": "week = [29.1, 30.4, 31.2, 28.7, 27.9, 30.0, 32.5]\ngot = above_average(week)\nassert got == [30.4, 31.2, 30.0, 32.5], f\"Expected [30.4, 31.2, 30.0, 32.5], got {got}\"\n"
    },
    {
     "name": "above_average edge cases",
     "code": "assert above_average([]) == [], f\"above_average([]) should be [], got {above_average([])}\"\nassert above_average([5, 5, 5]) == [], f\"above_average([5, 5, 5]) should be [], got {above_average([5, 5, 5])}\"\n"
    },
    {
     "name": "second_largest ignores duplicates",
     "code": "got = second_largest([3, 9, 4, 9, 1])\nassert got == 4, f\"second_largest([3, 9, 4, 9, 1]) should be 4, got {got}\"\ngot = second_largest([-2, -8])\nassert got == -8, f\"second_largest([-2, -8]) should be -8, got {got}\"\n"
    },
    {
     "name": "second_largest returns None when needed",
     "code": "for case in ([7], [5, 5], []):\n    got = second_largest(list(case))\n    assert got is None, f\"second_largest({case}) should be None, got {got}\"\n"
    },
    {
     "name": "The input lists are not modified",
     "code": "data = [3, 9, 4, 9, 1]\nabove_average(data)\nsecond_largest(data)\nassert data == [3, 9, 4, 9, 1], f\"Your functions changed the input list to {data}\"\n"
    }
   ],
   "hints": [
    "Compute `mean = sum(values) / len(values)` (only when the list isn't empty), then loop and `append` the values that are bigger.",
    "For `second_largest`, `sorted(set(values))` gives the distinct values in increasing order. If it has fewer than 2 items return `None`, otherwise return the item at index `-2`."
   ],
   "solution": "def above_average(values):\n    \"\"\"Values strictly greater than the mean, in their original order.\"\"\"\n    if not values:\n        return []\n    mean = sum(values) / len(values)\n    result = []\n    for v in values:\n        if v > mean:\n            result.append(v)\n    return result\n\n\ndef second_largest(values):\n    \"\"\"Second largest distinct value, or None if there isn't one.\"\"\"\n    distinct = sorted(set(values))\n    if len(distinct) < 2:\n        return None\n    return distinct[-2]\n",
   "packages": []
  },
  {
   "id": "py-basics-09",
   "track": "py-basics",
   "title": "Tuples and dictionaries",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "tuples",
    "unpacking",
    "dictionaries",
    "get",
    "items"
   ],
   "theory": "### Tuples\nA tuple is like a list that cannot be changed. It is handy for fixed records, and you can **unpack** it into variables:\n\n```python\nrecord = (\"UM 101\", 3, 9)          # (course, credits, grade point)\ncode, credits, gp = record\n```\n\n### Dictionaries\nA dictionary maps **keys** to **values**, like a lookup table.\n\n```python\nmass = {\"H\": 1.008, \"C\": 12.011, \"O\": 15.999}\nprint(mass[\"C\"])                 # 12.011\nmass[\"N\"] = 14.007               # add or update\nprint(mass.get(\"Fe\", 0.0))       # 0.0 (default if missing)\nfor element, m in mass.items():\n    print(element, m)\n\ncounts = {}\nfor base in \"GATTACA\":\n    counts[base] = counts.get(base, 0) + 1\nprint(counts)                    # {'G': 1, 'A': 3, 'T': 2, 'C': 1}\n```\n\nKeys must be immutable (strings, numbers, tuples). Looking up a key is very fast, however big the dictionary is.",
   "task": "### Task\nA transcript is a list of `(course_code, credits, grade_point)` tuples, e.g. `(\"UM 101\", 3, 9)`.\n\n1. `weighted_gpa(records)` returns Σ(credits × grade_point) / Σ(credits), rounded to 2 decimals, or `0.0` if there are no records.\n2. `credits_by_dept(records)` returns a dictionary mapping each department prefix (the part of the code before the space: `\"UM\"` for `\"UM 101\"`) to the total credits taken in it.\n\nExample: for `[(\"UM 101\", 3, 9), (\"UP 101\", 2, 8), (\"UM 102\", 3, 8)]` the GPA is 8.38 and the credits are `{\"UM\": 6, \"UP\": 2}`.",
   "starter": "def weighted_gpa(records):\n    \"\"\"Credit-weighted average grade point, rounded to 2 decimals.\"\"\"\n    return 0\n\n\ndef credits_by_dept(records):\n    \"\"\"Map department prefix -> total credits.\"\"\"\n    return {}\n",
   "tests": [
    {
     "name": "GPA of a first-semester transcript",
     "code": "recs = [(\"UM 101\", 3, 9), (\"UP 101\", 2, 8), (\"UC 101\", 2, 10), (\"UM 102\", 3, 8), (\"UB 101\", 2, 7)]\ngot = weighted_gpa(recs)\nassert approx(got, 8.42), f\"weighted_gpa should be 8.42 (= 101/12 rounded), got {got}\"\n"
    },
    {
     "name": "GPA of the example and of an empty transcript",
     "code": "got = weighted_gpa([(\"UM 101\", 3, 9), (\"UP 101\", 2, 8), (\"UM 102\", 3, 8)])\nassert approx(got, 8.38), f\"weighted_gpa should be 8.38, got {got}\"\ngot = weighted_gpa([])\nassert got == 0.0, f\"weighted_gpa([]) should be 0.0, got {got}\"\n"
    },
    {
     "name": "Credits grouped by department",
     "code": "recs = [(\"UM 101\", 3, 9), (\"UP 101\", 2, 8), (\"UC 101\", 2, 10), (\"UM 102\", 3, 8), (\"UB 101\", 2, 7)]\ngot = credits_by_dept(recs)\nwant = {\"UM\": 6, \"UP\": 2, \"UC\": 2, \"UB\": 2}\nassert got == want, f\"credits_by_dept should be {want}, got {got}\"\n"
    },
    {
     "name": "A single course and no courses",
     "code": "got = credits_by_dept([(\"MA 211\", 4, 10)])\nassert got == {\"MA\": 4}, f\"Expected {{'MA': 4}}, got {got}\"\nassert credits_by_dept([]) == {}, f\"credits_by_dept([]) should be {{}}, got {credits_by_dept([])}\"\n"
    }
   ],
   "hints": [
    "Loop with unpacking: `for code, credits, gp in records:` and keep two running totals.",
    "The department is `code.split()[0]`. Use `totals[dept] = totals.get(dept, 0) + credits`."
   ],
   "solution": "def weighted_gpa(records):\n    \"\"\"Credit-weighted average grade point, rounded to 2 decimals.\"\"\"\n    total_credits = 0\n    total_points = 0\n    for code, credits, gp in records:\n        total_credits += credits\n        total_points += credits * gp\n    if total_credits == 0:\n        return 0.0\n    return round(total_points / total_credits, 2)\n\n\ndef credits_by_dept(records):\n    \"\"\"Map department prefix -> total credits.\"\"\"\n    totals = {}\n    for code, credits, gp in records:\n        dept = code.split()[0]\n        totals[dept] = totals.get(dept, 0) + credits\n    return totals\n",
   "packages": []
  },
  {
   "id": "py-basics-10",
   "track": "py-basics",
   "title": "Sets",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "sets",
    "union",
    "intersection",
    "difference",
    "membership"
   ],
   "theory": "### Sets\nA set is an **unordered** collection with no duplicates. Membership tests (`x in s`) are very fast, and sets support the operations you know from maths.\n\n```python\na = {\"myna\", \"kite\", \"crow\"}\nb = set([\"crow\", \"koel\", \"crow\"])   # duplicates vanish: {'crow', 'koel'}\nprint(a & b)    # intersection: {'crow'}\nprint(a | b)    # union\nprint(a - b)    # difference: in a but not in b\nprint(a ^ b)    # in exactly one of them\na.add(\"barbet\")\nprint(len(a), \"koel\" in a)          # 4 False\nprint(sorted(a))                    # a sorted list, for stable output\n```\n\n- `{}` is an empty **dict**; an empty set is `set()`.\n- Sets have no order, so convert to `sorted(...)` when you need predictable output.\n- Elements must be immutable (numbers, strings, tuples).",
   "task": "### Task\nTwo bird surveys on campus give lists of species names (with repeats). Write:\n\n1. `common_species(a, b)` → a **sorted list** of species seen in both surveys.\n2. `only_in_first(a, b)` → a sorted list of species in `a` but not in `b`.\n3. `jaccard(a, b)` → the Jaccard similarity |A ∩ B| / |A ∪ B| of the two sets of species, as a float. If both lists are empty return `0.0`.\n\nExample: `jaccard([\"myna\", \"kite\"], [\"kite\", \"koel\"])` → `0.3333...` (1 shared out of 3 species).",
   "starter": "def common_species(a, b):\n    \"\"\"Sorted list of species present in both surveys.\"\"\"\n    return []\n\n\ndef only_in_first(a, b):\n    \"\"\"Sorted list of species in survey a but not in survey b.\"\"\"\n    return []\n\n\ndef jaccard(a, b):\n    \"\"\"Jaccard similarity of the two species sets.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "Common species",
     "code": "a = [\"myna\", \"kite\", \"crow\", \"myna\", \"barbet\", \"sunbird\"]\nb = [\"crow\", \"kite\", \"kite\", \"drongo\", \"koel\"]\ngot = common_species(a, b)\nassert got == [\"crow\", \"kite\"], f\"common_species should be ['crow', 'kite'], got {got}\"\n"
    },
    {
     "name": "Species only in the first survey",
     "code": "a = [\"myna\", \"kite\", \"crow\", \"myna\", \"barbet\", \"sunbird\"]\nb = [\"crow\", \"kite\", \"kite\", \"drongo\", \"koel\"]\ngot = only_in_first(a, b)\nassert got == [\"barbet\", \"myna\", \"sunbird\"], f\"only_in_first should be ['barbet', 'myna', 'sunbird'], got {got}\"\n"
    },
    {
     "name": "Jaccard similarity",
     "code": "a = [\"myna\", \"kite\", \"crow\", \"myna\", \"barbet\", \"sunbird\"]\nb = [\"crow\", \"kite\", \"kite\", \"drongo\", \"koel\"]\ngot = jaccard(a, b)\nassert approx(got, 2 / 7), f\"jaccard should be 2/7 = 0.2857..., got {got}\"\ngot = jaccard([\"myna\", \"kite\"], [\"kite\", \"koel\"])\nassert approx(got, 1 / 3), f\"jaccard(['myna', 'kite'], ['kite', 'koel']) should be 1/3, got {got}\"\n"
    },
    {
     "name": "Edge cases",
     "code": "assert jaccard([], []) == 0.0, f\"jaccard([], []) should be 0.0, got {jaccard([], [])}\"\nassert approx(jaccard([\"koel\"], [\"koel\", \"koel\"]), 1.0), \"identical species sets should give 1.0\"\nassert common_species([\"koel\"], []) == [], \"nothing is common with an empty survey\"\n"
    }
   ],
   "hints": [
    "Turn each list into a set first: `A, B = set(a), set(b)`.",
    "`sorted(A & B)` and `sorted(A - B)` are already the answers to parts 1 and 2. For Jaccard use `len(A & B) / len(A | B)`, guarding against an empty union."
   ],
   "solution": "def common_species(a, b):\n    \"\"\"Sorted list of species present in both surveys.\"\"\"\n    return sorted(set(a) & set(b))\n\n\ndef only_in_first(a, b):\n    \"\"\"Sorted list of species in survey a but not in survey b.\"\"\"\n    return sorted(set(a) - set(b))\n\n\ndef jaccard(a, b):\n    \"\"\"Jaccard similarity of the two species sets.\"\"\"\n    A, B = set(a), set(b)\n    union = A | B\n    if not union:\n        return 0.0\n    return len(A & B) / len(union)\n",
   "packages": []
  },
  {
   "id": "py-basics-11",
   "track": "py-basics",
   "title": "Comprehensions",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "list comprehension",
    "dict comprehension",
    "nested comprehension"
   ],
   "theory": "### Comprehensions\nA comprehension builds a list (or dict or set) in one readable line:\n\n```python\nsquares = [n * n for n in range(6)]            # [0, 1, 4, 9, 16, 25]\nodd = [n for n in range(10) if n % 2 == 1]     # [1, 3, 5, 7, 9]\nlengths = {w: len(w) for w in [\"DNA\", \"RNA\"]}  # {'DNA': 3, 'RNA': 3}\nbases = {ch for ch in \"GATTACA\"}               # {'A', 'C', 'G', 'T'}\n```\n\nThe pattern is `[expression for item in iterable if condition]`. It does the same as:\n\n```python\nodd = []\nfor n in range(10):\n    if n % 2 == 1:\n        odd.append(n)\n```\n\nComprehensions can be **nested**; the first `for` is the outer loop:\n\n```python\ngrid = [[r * 3 + c for c in range(3)] for r in range(2)]\n# [[0, 1, 2], [3, 4, 5]]\n```\n\nIf a comprehension stops being readable, use a normal loop instead.",
   "task": "### Task\nUse comprehensions to write:\n\n1. `even_squares(nums)` → the squares of the even numbers, in order. `even_squares([1, 2, 3, 4])` → `[4, 16]`.\n2. `word_lengths(words)` → a dict mapping each word to its length.\n3. `transpose(matrix)` → the transpose of a rectangular matrix given as a list of rows. `transpose([[1, 2, 3], [4, 5, 6]])` → `[[1, 4], [2, 5], [3, 6]]`; `transpose([])` → `[]`.",
   "starter": "def even_squares(nums):\n    \"\"\"Squares of the even numbers in nums.\"\"\"\n    return []\n\n\ndef word_lengths(words):\n    \"\"\"Map each word to its length.\"\"\"\n    return {}\n\n\ndef transpose(matrix):\n    \"\"\"Transpose of a rectangular list-of-rows matrix.\"\"\"\n    return []\n",
   "tests": [
    {
     "name": "even_squares",
     "code": "got = even_squares([1, 2, 3, 4, 5, 6])\nassert got == [4, 16, 36], f\"even_squares([1..6]) should be [4, 16, 36], got {got}\"\ngot = even_squares([-2, -1, 0])\nassert got == [4, 0], f\"even_squares([-2, -1, 0]) should be [4, 0], got {got}\"\nassert even_squares([]) == [], \"even_squares([]) should be []\"\n"
    },
    {
     "name": "word_lengths",
     "code": "got = word_lengths([\"DNA\", \"enzyme\", \"IISc\"])\nwant = {\"DNA\": 3, \"enzyme\": 6, \"IISc\": 4}\nassert got == want, f\"Expected {want}, got {got}\"\nassert word_lengths([]) == {}, \"word_lengths([]) should be {}\"\n"
    },
    {
     "name": "transpose a 2 x 3 matrix",
     "code": "got = transpose([[1, 2, 3], [4, 5, 6]])\nassert got == [[1, 4], [2, 5], [3, 6]], f\"Expected [[1, 4], [2, 5], [3, 6]], got {got}\"\n"
    },
    {
     "name": "transpose edge cases",
     "code": "assert transpose([[7]]) == [[7]], f\"transpose([[7]]) should be [[7]], got {transpose([[7]])}\"\nassert transpose([[1], [2], [3]]) == [[1, 2, 3]], f\"transpose of a column should be a row, got {transpose([[1], [2], [3]])}\"\nassert transpose([]) == [], f\"transpose([]) should be [], got {transpose([])}\"\n"
    }
   ],
   "hints": [
    "`[n ** 2 for n in nums if n % 2 == 0]` and `{w: len(w) for w in words}`.",
    "Column `j` of the matrix is `[row[j] for row in matrix]`. Build one such list for every `j in range(len(matrix[0]))`, and handle the empty matrix first."
   ],
   "solution": "def even_squares(nums):\n    \"\"\"Squares of the even numbers in nums.\"\"\"\n    return [n ** 2 for n in nums if n % 2 == 0]\n\n\ndef word_lengths(words):\n    \"\"\"Map each word to its length.\"\"\"\n    return {w: len(w) for w in words}\n\n\ndef transpose(matrix):\n    \"\"\"Transpose of a rectangular list-of-rows matrix.\"\"\"\n    if not matrix:\n        return []\n    return [[row[j] for row in matrix] for j in range(len(matrix[0]))]\n",
   "packages": []
  },
  {
   "id": "py-basics-12",
   "track": "py-basics",
   "title": "String processing",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "string methods",
    "isalnum",
    "join",
    "ord/chr",
    "modular arithmetic"
   ],
   "theory": "### Processing text character by character\nMany text tasks are \"loop over the characters, keep some, transform some\":\n\n```python\ns = \"Hello, IISc 2025!\"\nletters = [ch.lower() for ch in s if ch.isalpha()]\nprint(\"\".join(letters))        # helloiisc\nprint(s.replace(\"2025\", \"2026\"))\nprint(\" \".join([\"UM\", \"101\"])) # UM 101\n```\n\nUseful tools:\n\n- `ch.isalpha()`, `ch.isdigit()`, `ch.isalnum()` (letter or digit), `ch.isupper()`\n- `\"\".join(list_of_strings)` glues pieces together; it is much faster than repeated `+` in a loop\n- `s[::-1]` is the string reversed\n- `ord(\"a\")` is 97 and `chr(97)` is `\"a\"`: letters are numbered consecutively, so the position of a lower-case letter in the alphabet is `ord(ch) - ord(\"a\")` (0 to 25)\n- `%` wraps numbers around: `(25 + 3) % 26` is `2`",
   "task": "### Task\n1. `is_palindrome(text)` returns `True` if the text reads the same forwards and backwards when you keep **only letters and digits** and ignore case. `is_palindrome(\"A man, a plan, a canal: Panama\")` → `True`.\n2. `caesar(text, shift)` returns the Caesar cipher of `text`: every letter moves `shift` places along the alphabet, wrapping from z back to a, keeping its case; all other characters stay as they are. A negative shift moves backwards.\n\nExample: `caesar(\"Hello, IISc!\", 3)` → `\"Khoor, LLVf!\"`.",
   "starter": "def is_palindrome(text):\n    \"\"\"True if text is a palindrome, ignoring case and non-alphanumerics.\"\"\"\n    return text == text[::-1]\n\n\ndef caesar(text, shift):\n    \"\"\"Shift every letter of text by `shift` places, preserving case.\"\"\"\n    return text\n",
   "tests": [
    {
     "name": "Classic palindromes",
     "code": "for s in [\"A man, a plan, a canal: Panama\", \"No 'x' in Nixon\", \"Malayalam\", \"12321\"]:\n    assert is_palindrome(s) is True, f\"is_palindrome({s!r}) should be True\"\n"
    },
    {
     "name": "Not palindromes",
     "code": "for s in [\"IISc\", \"Bengaluru\", \"12 3\"]:\n    assert is_palindrome(s) is False, f\"is_palindrome({s!r}) should be False\"\n"
    },
    {
     "name": "Empty text counts as a palindrome",
     "code": "assert is_palindrome(\"\") is True, \"is_palindrome('') should be True\"\nassert is_palindrome(\"?!\") is True, \"is_palindrome('?!') has no letters, so should be True\"\n"
    },
    {
     "name": "Caesar shift keeps case and punctuation",
     "code": "got = caesar(\"Hello, IISc!\", 3)\nassert got == \"Khoor, LLVf!\", f\"caesar('Hello, IISc!', 3) should be 'Khoor, LLVf!', got {got!r}\"\n"
    },
    {
     "name": "Caesar wraps around the alphabet",
     "code": "got = caesar(\"abc xyz\", 1)\nassert got == \"bcd yza\", f\"caesar('abc xyz', 1) should be 'bcd yza', got {got!r}\"\ngot = caesar(\"Zebra\", 29)\nassert got == \"Cheud\", f\"caesar('Zebra', 29) should be 'Cheud', got {got!r}\"\n"
    },
    {
     "name": "A negative shift decodes",
     "code": "got = caesar(\"Khoor, LLVf!\", -3)\nassert got == \"Hello, IISc!\", f\"caesar('Khoor, LLVf!', -3) should be 'Hello, IISc!', got {got!r}\"\n"
    }
   ],
   "hints": [
    "Clean the text first: `cleaned = \"\".join(ch.lower() for ch in text if ch.isalnum())`, then compare it with `cleaned[::-1]`.",
    "For one lower-case letter: `chr((ord(ch) - ord(\"a\") + shift) % 26 + ord(\"a\"))`. Do the same with `\"A\"` for capitals.",
    "Collect the transformed characters in a list and finish with `\"\".join(result)`."
   ],
   "solution": "def is_palindrome(text):\n    \"\"\"True if text is a palindrome, ignoring case and non-alphanumerics.\"\"\"\n    cleaned = \"\".join(ch.lower() for ch in text if ch.isalnum())\n    return cleaned == cleaned[::-1]\n\n\ndef caesar(text, shift):\n    \"\"\"Shift every letter of text by `shift` places, preserving case.\"\"\"\n    result = []\n    for ch in text:\n        if \"a\" <= ch <= \"z\":\n            result.append(chr((ord(ch) - ord(\"a\") + shift) % 26 + ord(\"a\")))\n        elif \"A\" <= ch <= \"Z\":\n            result.append(chr((ord(ch) - ord(\"A\") + shift) % 26 + ord(\"A\")))\n        else:\n            result.append(ch)\n    return \"\".join(result)\n",
   "packages": []
  },
  {
   "id": "py-basics-13",
   "track": "py-basics",
   "title": "Handling errors with exceptions",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "try/except",
    "ValueError",
    "ZeroDivisionError",
    "raise"
   ],
   "theory": "### When things go wrong\nErrors such as `int(\"abc\")` or `1 / 0` raise an **exception**. Uncaught, it stops the program. With `try`/`except` you can handle it:\n\n```python\ndef to_number(s):\n    try:\n        return float(s)\n    except ValueError:          # catch only the error you expect\n        return None\n\nprint(to_number(\"3.5\"), to_number(\"n/a\"))   # 3.5 None\n```\n\nYou can also **raise** an exception yourself when a function receives impossible input:\n\n```python\ndef concentration(moles, litres):\n    if litres <= 0:\n        raise ValueError(\"volume must be positive\")\n    return moles / litres\n```\n\n- Catch specific exceptions (`ValueError`, `ZeroDivisionError`, `KeyError`); a bare `except:` hides real bugs.\n- `else:` runs if no exception happened; `finally:` always runs.\n- Raising early with a clear message is much better than silently returning a wrong number.",
   "task": "### Task\n1. `parse_readings(lines)` takes a list of strings from a temperature logger and returns a list of floats, **skipping** any entry that cannot be converted (like `\"n/a\"` or `\"\"`). Spaces around numbers are fine.\n2. `to_kelvin(celsius)` returns `celsius + 273.15`, but raises a `ValueError` if the result would be below absolute zero (0 K).\n3. `safe_ratio(a, b)` returns `a / b`, or `None` if `b` is zero.\n\nExample: `parse_readings([\"21.5\", \"n/a\", \" 23 \"])` → `[21.5, 23.0]`.",
   "starter": "def parse_readings(lines):\n    \"\"\"Convert strings to floats, skipping entries that are not numbers.\"\"\"\n    return [float(s) for s in lines]\n\n\ndef to_kelvin(celsius):\n    \"\"\"Convert °C to K; raise ValueError below absolute zero.\"\"\"\n    return celsius + 273.15\n\n\ndef safe_ratio(a, b):\n    \"\"\"Return a / b, or None when b is zero.\"\"\"\n    return a / b\n",
   "tests": [
    {
     "name": "Bad readings are skipped",
     "code": "got = parse_readings([\"21.5\", \"n/a\", \" 23 \", \"\", \"19.25\", \"thirty\"])\nassert got == [21.5, 23.0, 19.25], f\"Expected [21.5, 23.0, 19.25], got {got}\"\n"
    },
    {
     "name": "All good or all bad",
     "code": "assert parse_readings([\"1\", \"2.5\", \"-3\"]) == [1.0, 2.5, -3.0], \"every entry here is a valid number\"\nassert parse_readings([\"--\", \"error\"]) == [], \"no valid numbers should give []\"\n"
    },
    {
     "name": "to_kelvin for normal temperatures",
     "code": "assert approx(to_kelvin(25), 298.15), f\"to_kelvin(25) should be 298.15, got {to_kelvin(25)}\"\nassert approx(to_kelvin(-273.15), 0.0), f\"to_kelvin(-273.15) should be 0.0, got {to_kelvin(-273.15)}\"\n"
    },
    {
     "name": "to_kelvin rejects impossible temperatures",
     "code": "try:\n    to_kelvin(-300)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"to_kelvin(-300) should raise ValueError\")\n"
    },
    {
     "name": "safe_ratio",
     "code": "assert approx(safe_ratio(1, 4), 0.25), f\"safe_ratio(1, 4) should be 0.25, got {safe_ratio(1, 4)}\"\ngot = safe_ratio(5, 0)\nassert got is None, f\"safe_ratio(5, 0) should be None, got {got}\"\n"
    }
   ],
   "hints": [
    "In `parse_readings`, loop over the strings and wrap `float(s)` in `try:` / `except ValueError:`. Append only when the conversion works.",
    "In `to_kelvin`, compute the result, then `if kelvin < 0: raise ValueError(\"below absolute zero\")`.",
    "In `safe_ratio`, either check `if b == 0` or catch `ZeroDivisionError`."
   ],
   "solution": "def parse_readings(lines):\n    \"\"\"Convert strings to floats, skipping entries that are not numbers.\"\"\"\n    values = []\n    for s in lines:\n        try:\n            values.append(float(s))\n        except ValueError:\n            continue\n    return values\n\n\ndef to_kelvin(celsius):\n    \"\"\"Convert °C to K; raise ValueError below absolute zero.\"\"\"\n    kelvin = celsius + 273.15\n    if kelvin < 0:\n        raise ValueError(f\"{celsius} °C is below absolute zero\")\n    return kelvin\n\n\ndef safe_ratio(a, b):\n    \"\"\"Return a / b, or None when b is zero.\"\"\"\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n",
   "packages": []
  },
  {
   "id": "py-basics-14",
   "track": "py-basics",
   "title": "Classes and objects",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "class",
    "__init__",
    "methods",
    "self",
    "operator overloading",
    "__repr__"
   ],
   "theory": "### Bundling data with behaviour\nA **class** is a blueprint; each **object** (instance) made from it has its own data (attributes) and shares the class's functions (methods).\n\n```python\nclass Sample:\n    \"\"\"A lab sample with a mass in grams.\"\"\"\n\n    def __init__(self, name, mass):\n        self.name = name          # attributes live on self\n        self.mass = mass\n\n    def split(self, parts):\n        return Sample(self.name, self.mass / parts)\n\n    def __repr__(self):           # how the object is printed\n        return f\"Sample({self.name!r}, {self.mass})\"\n\ns = Sample(\"NaCl\", 10.0)\nprint(s.mass, s.split(4))         # 10.0 Sample('NaCl', 2.5)\n```\n\n- `__init__` runs when you create an object; `self` is the object itself.\n- Methods are called as `obj.method(args)`; Python passes `obj` as `self`.\n- Special \"dunder\" methods let objects work with operators: defining `__add__` makes `a + b` call `a.__add__(b)`.",
   "task": "### Task\nWrite a class `Vector2D`:\n\n- `Vector2D(x, y)` stores the components as attributes `x` and `y`.\n- `length()` returns √(x² + y²).\n- `dot(other)` returns the dot product with another vector.\n- `scaled(k)` returns a **new** vector with both components multiplied by `k`.\n- `v + w` (via `__add__`) returns a **new** vector, the component-wise sum.\n- `repr(v)` returns e.g. `\"Vector2D(3, 4)\"`.\n\nExample: `Vector2D(3, 4).length()` → `5.0`.",
   "starter": "import math\n\n\nclass Vector2D:\n    \"\"\"A two-dimensional vector.\"\"\"\n\n    def __init__(self, x, y):\n        # TODO: store x and y as attributes\n        pass\n\n    def length(self):\n        pass\n\n    def dot(self, other):\n        pass\n\n    def scaled(self, k):\n        pass\n\n    def __add__(self, other):\n        pass\n\n    def __repr__(self):\n        return \"Vector2D(?, ?)\"\n",
   "tests": [
    {
     "name": "Stores x and y",
     "code": "v = Vector2D(3, 4)\nassert v.x == 3 and v.y == 4, f\"Vector2D(3, 4) should have x == 3 and y == 4\"\n"
    },
    {
     "name": "length()",
     "code": "assert approx(Vector2D(3, 4).length(), 5.0), f\"Vector2D(3, 4).length() should be 5.0, got {Vector2D(3, 4).length()}\"\nassert approx(Vector2D(0, 0).length(), 0.0), \"the zero vector has length 0\"\n"
    },
    {
     "name": "dot()",
     "code": "got = Vector2D(1, 2).dot(Vector2D(3, -1))\nassert got == 1, f\"(1, 2) . (3, -1) should be 1, got {got}\"\nassert Vector2D(1, 0).dot(Vector2D(0, 5)) == 0, \"perpendicular vectors have dot product 0\"\n"
    },
    {
     "name": "Addition makes a new vector",
     "code": "a, b = Vector2D(1, 2), Vector2D(10, 20)\nc = a + b\nassert isinstance(c, Vector2D), f\"a + b should be a Vector2D, got {type(c).__name__}\"\nassert (c.x, c.y) == (11, 22), f\"(1, 2) + (10, 20) should be (11, 22), got ({c.x}, {c.y})\"\nassert (a.x, a.y) == (1, 2), \"adding must not change the original vectors\"\n"
    },
    {
     "name": "scaled() makes a new vector",
     "code": "v = Vector2D(1.5, -2)\nw = v.scaled(2)\nassert isinstance(w, Vector2D), \"scaled() should return a Vector2D\"\nassert approx((w.x, w.y), (3.0, -4.0)), f\"(1.5, -2) scaled by 2 should be (3.0, -4.0), got ({w.x}, {w.y})\"\nassert (v.x, v.y) == (1.5, -2), \"scaled() must not change the original vector\"\n"
    },
    {
     "name": "repr()",
     "code": "got = repr(Vector2D(3, 4))\nassert got == \"Vector2D(3, 4)\", f\"repr(Vector2D(3, 4)) should be 'Vector2D(3, 4)', got {got!r}\"\n"
    }
   ],
   "hints": [
    "In `__init__`, write `self.x = x` and `self.y = y`.",
    "`length` is `math.sqrt(self.x ** 2 + self.y ** 2)`; `dot` is `self.x * other.x + self.y * other.y`.",
    "`__add__` and `scaled` should `return Vector2D(..., ...)` built from the components; `__repr__` can use `f\"Vector2D({self.x}, {self.y})\"`."
   ],
   "solution": "import math\n\n\nclass Vector2D:\n    \"\"\"A two-dimensional vector.\"\"\"\n\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def length(self):\n        return math.sqrt(self.x ** 2 + self.y ** 2)\n\n    def dot(self, other):\n        return self.x * other.x + self.y * other.y\n\n    def scaled(self, k):\n        return Vector2D(self.x * k, self.y * k)\n\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\n    def __repr__(self):\n        return f\"Vector2D({self.x}, {self.y})\"\n",
   "packages": []
  },
  {
   "id": "py-dsa-01",
   "track": "py-dsa",
   "title": "Recursion",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "recursion",
    "base case",
    "divide and conquer"
   ],
   "theory": "### Functions that call themselves\nA recursive function solves a problem by solving a **smaller copy** of the same problem. It needs:\n\n1. a **base case** that is answered directly, and\n2. a **recursive case** that makes the problem smaller and calls the function again.\n\n```python\ndef factorial(n):\n    if n == 0:                    # base case\n        return 1\n    return n * factorial(n - 1)   # recursive case\n\ndef count_files(folder):\n    \"\"\"folder is a list whose items are file names or sub-folders (lists).\"\"\"\n    total = 0\n    for item in folder:\n        if isinstance(item, list):\n            total += count_files(item)   # recurse into the sub-folder\n        else:\n            total += 1\n    return total\n```\n\nTrust the recursion: assume the smaller call already works and use its answer. Python limits recursion depth (about 1000 calls), so very deep problems need loops instead.",
   "task": "### Task\n1. `flatten(nested)` returns a flat list of all items in an arbitrarily nested list, in order. `flatten([1, [2, [3, 4]], [], 5])` → `[1, 2, 3, 4, 5]`.\n2. `hanoi(n, source=\"A\", spare=\"B\", target=\"C\")` returns the list of moves `(from_peg, to_peg)` that solves the Towers of Hanoi: move `n` disks from `source` to `target`, one disk at a time, never putting a larger disk on a smaller one. `hanoi(2)` → `[(\"A\", \"B\"), (\"A\", \"C\"), (\"B\", \"C\")]`, and `hanoi(0)` → `[]`.",
   "starter": "def flatten(nested):\n    \"\"\"Return a flat list of all the items in an arbitrarily nested list.\"\"\"\n    result = []\n    for item in nested:\n        result.append(item)   # TODO: what if item is itself a list?\n    return result\n\n\ndef hanoi(n, source=\"A\", spare=\"B\", target=\"C\"):\n    \"\"\"List of (from_peg, to_peg) moves for Towers of Hanoi with n disks.\"\"\"\n    if n == 0:\n        return []\n    # TODO: move n-1 disks out of the way, move the largest disk,\n    #       then move the n-1 disks back on top of it\n    return []\n",
   "tests": [
    {
     "name": "flatten nested lists",
     "code": "got = flatten([1, [2, [3, 4]], [], 5])\nassert got == [1, 2, 3, 4, 5], f\"flatten([1, [2, [3, 4]], [], 5]) should be [1, 2, 3, 4, 5], got {got}\"\ngot = flatten([[[\"deep\"]], \"a\", [\"b\", [\"c\"]]])\nassert got == [\"deep\", \"a\", \"b\", \"c\"], f\"Expected ['deep', 'a', 'b', 'c'], got {got}\"\n"
    },
    {
     "name": "flatten edge cases",
     "code": "assert flatten([]) == [], \"flatten([]) should be []\"\nassert flatten([[], [[]]]) == [], \"lists of empty lists flatten to []\"\nassert flatten([1, 2, 3]) == [1, 2, 3], \"an already flat list stays the same\"\n"
    },
    {
     "name": "hanoi for 0, 1 and 2 disks",
     "code": "assert hanoi(0) == [], f\"hanoi(0) should be [], got {hanoi(0)}\"\nassert hanoi(1) == [(\"A\", \"C\")], f\"hanoi(1) should be [('A', 'C')], got {hanoi(1)}\"\nwant = [(\"A\", \"B\"), (\"A\", \"C\"), (\"B\", \"C\")]\nassert hanoi(2) == want, f\"hanoi(2) should be {want}, got {hanoi(2)}\"\n"
    },
    {
     "name": "hanoi(3) is the optimal 7-move solution",
     "code": "want = [(\"A\", \"C\"), (\"A\", \"B\"), (\"C\", \"B\"), (\"A\", \"C\"), (\"B\", \"A\"), (\"B\", \"C\"), (\"A\", \"C\")]\ngot = hanoi(3)\nassert got == want, f\"hanoi(3) should be {want}, got {got}\"\n"
    },
    {
     "name": "hanoi(8) is legal and finishes on peg C",
     "code": "moves = hanoi(8)\nassert len(moves) == 255, f\"8 disks need 2**8 - 1 = 255 moves, got {len(moves)}\"\npegs = {\"A\": list(range(8, 0, -1)), \"B\": [], \"C\": []}\nfor i, (a, b) in enumerate(moves, start=1):\n    assert pegs[a], f\"Move {i} takes a disk from the empty peg {a}\"\n    disk = pegs[a].pop()\n    assert not pegs[b] or pegs[b][-1] > disk, f\"Move {i} puts disk {disk} on top of a smaller disk\"\n    pegs[b].append(disk)\nassert pegs[\"C\"] == list(range(8, 0, -1)), \"At the end all 8 disks should be on peg C\"\n"
    },
    {
     "name": "hanoi with custom peg names",
     "code": "got = hanoi(1, \"X\", \"Y\", \"Z\")\nassert got == [(\"X\", \"Z\")], f\"hanoi(1, 'X', 'Y', 'Z') should be [('X', 'Z')], got {got}\"\n"
    }
   ],
   "hints": [
    "In `flatten`, check `isinstance(item, list)`. If it is a list, `result.extend(flatten(item))`; otherwise append the item.",
    "Towers of Hanoi in words: move n−1 disks from source to spare (using target as the helper), move disk n from source to target, then move the n−1 disks from spare to target (using source as the helper).",
    "`return hanoi(n - 1, source, target, spare) + [(source, target)] + hanoi(n - 1, spare, source, target)`"
   ],
   "solution": "def flatten(nested):\n    \"\"\"Return a flat list of all the items in an arbitrarily nested list.\"\"\"\n    result = []\n    for item in nested:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\n\n\ndef hanoi(n, source=\"A\", spare=\"B\", target=\"C\"):\n    \"\"\"List of (from_peg, to_peg) moves for Towers of Hanoi with n disks.\"\"\"\n    if n == 0:\n        return []\n    return (hanoi(n - 1, source, target, spare)\n            + [(source, target)]\n            + hanoi(n - 1, spare, source, target))\n",
   "packages": []
  },
  {
   "id": "py-dsa-02",
   "track": "py-dsa",
   "title": "Primes and the Sieve of Eratosthenes",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "primes",
    "trial division",
    "sieve",
    "efficiency"
   ],
   "theory": "### Testing one number\nn is prime if it is at least 2 and has no divisor other than 1 and itself. If n = a × b with a ≤ b, then a ≤ √n, so you only need to try divisors up to √n:\n\n```python\ndef is_prime(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n```\n\n### Finding all primes up to N\nTesting every number separately is slow. The **Sieve of Eratosthenes** crosses out multiples instead:\n\n1. Make a list `is_p` of `True` values for 0..N, then mark 0 and 1 as `False`.\n2. For each p from 2 while p² ≤ N: if `is_p[p]` is still `True`, mark p², p² + p, p² + 2p, ... as `False`.\n3. The numbers still marked `True` are the primes.\n\nStarting at p² works because smaller multiples of p were already crossed out by smaller primes. The sieve runs in about N log log N steps, nearly linear.",
   "task": "### Task\n1. `is_prime(n)` returns `True` if `n` is prime (use trial division up to √n).\n2. `primes_up_to(n)` returns the list of all primes ≤ `n`, in increasing order, using the sieve. `primes_up_to(10)` → `[2, 3, 5, 7]`, and `primes_up_to(1)` → `[]`.",
   "starter": "def is_prime(n):\n    \"\"\"True if n is a prime number.\"\"\"\n    return n % 2 == 1\n\n\ndef primes_up_to(n):\n    \"\"\"All primes <= n using the Sieve of Eratosthenes.\"\"\"\n    return []\n",
   "tests": [
    {
     "name": "is_prime on small numbers",
     "code": "primes = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29}\nfor n in range(-3, 30):\n    want = n in primes\n    assert is_prime(n) == want, f\"is_prime({n}) should be {want}, got {is_prime(n)}\"\n"
    },
    {
     "name": "is_prime on bigger numbers",
     "code": "assert is_prime(7919) is True, \"7919 is the 1000th prime\"\nassert is_prime(91) is False, \"91 = 7 x 13 is not prime\"\nassert is_prime(1_000_003) is True, \"1000003 is prime\"\nassert is_prime(1_000_001) is False, \"1000001 = 101 x 9901 is not prime\"\n"
    },
    {
     "name": "primes_up_to small limits",
     "code": "assert primes_up_to(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], f\"primes_up_to(30) gave {primes_up_to(30)}\"\nassert primes_up_to(2) == [2], f\"primes_up_to(2) should be [2], got {primes_up_to(2)}\"\nassert primes_up_to(1) == [], f\"primes_up_to(1) should be [], got {primes_up_to(1)}\"\nassert primes_up_to(0) == [], f\"primes_up_to(0) should be [], got {primes_up_to(0)}\"\n"
    },
    {
     "name": "There are 9592 primes below 100000",
     "code": "ps = primes_up_to(100_000)\nassert len(ps) == 9592, f\"Expected 9592 primes up to 100000, got {len(ps)}\"\nassert ps[-1] == 99991, f\"The largest prime below 100000 is 99991, got {ps[-1]}\"\n"
    }
   ],
   "hints": [
    "`is_prime`: return `False` for n < 2, then try `d = 2, 3, ...` while `d * d <= n`.",
    "Sieve: `is_p = [True] * (n + 1)`. For `p` in `range(2, int(n ** 0.5) + 1)`, if `is_p[p]`, set `is_p[m] = False` for `m in range(p * p, n + 1, p)`.",
    "Finish with `[i for i in range(2, n + 1) if is_p[i]]`, and handle n < 2 separately."
   ],
   "solution": "def is_prime(n):\n    \"\"\"True if n is a prime number.\"\"\"\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\n\ndef primes_up_to(n):\n    \"\"\"All primes <= n using the Sieve of Eratosthenes.\"\"\"\n    if n < 2:\n        return []\n    is_p = [True] * (n + 1)\n    is_p[0] = is_p[1] = False\n    for p in range(2, int(n ** 0.5) + 1):\n        if is_p[p]:\n            for m in range(p * p, n + 1, p):\n                is_p[m] = False\n    return [i for i in range(2, n + 1) if is_p[i]]\n",
   "packages": []
  },
  {
   "id": "py-dsa-03",
   "track": "py-dsa",
   "title": "GCD and Euclid's algorithm",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "gcd",
    "Euclid's algorithm",
    "lcm",
    "fractions"
   ],
   "theory": "### Euclid's algorithm\nThe greatest common divisor (GCD) of a and b is the largest number dividing both. Euclid noticed that gcd(a, b) = gcd(b, a mod b), and gcd(a, 0) = a. Each step shrinks the numbers quickly:\n\ngcd(48, 18) → gcd(18, 12) → gcd(12, 6) → gcd(6, 0) = 6\n\n```python\ndef gcd(a, b):\n    while b != 0:\n        a, b = b, a % b      # tuple assignment updates both at once\n    return a\n```\n\nThis takes about log(min(a, b)) steps, so it is instant even for 100-digit numbers, while trying every possible divisor would take forever.\n\n### Uses\n- **LCM**: lcm(a, b) = |a × b| / gcd(a, b). Divide before multiplying to keep numbers small: `a // gcd(a, b) * b`.\n- **Simplifying fractions**: divide the numerator and denominator by their GCD.\n- Python has `math.gcd`, but writing it yourself is a classic exercise.",
   "task": "### Task\nWrite these without using `math.gcd` or the `fractions` module:\n\n1. `gcd(a, b)` for any integers; the result is never negative, and `gcd(0, 0)` is `0`.\n2. `lcm(a, b)` → the least common multiple (non-negative); `lcm(0, x)` is `0`.\n3. `simplify(num, den)` → the fraction in lowest terms as a tuple `(n, d)` with `d > 0`. Raise `ValueError` if `den` is 0.\n\nExamples: `gcd(48, 18)` → `6`, `lcm(4, 6)` → `12`, `simplify(6, -8)` → `(-3, 4)`.",
   "starter": "def gcd(a, b):\n    \"\"\"Greatest common divisor of a and b (never negative).\"\"\"\n    return 1\n\n\ndef lcm(a, b):\n    \"\"\"Least common multiple of a and b.\"\"\"\n    return a * b\n\n\ndef simplify(num, den):\n    \"\"\"Fraction num/den in lowest terms as (n, d) with d > 0.\"\"\"\n    return (num, den)\n",
   "tests": [
    {
     "name": "gcd of small numbers",
     "code": "for a, b, want in [(48, 18, 6), (18, 48, 6), (17, 5, 1), (12, 12, 12), (270, 192, 6)]:\n    assert gcd(a, b) == want, f\"gcd({a}, {b}) should be {want}, got {gcd(a, b)}\"\n"
    },
    {
     "name": "gcd with zeros, negatives and huge numbers",
     "code": "assert gcd(0, 7) == 7 and gcd(7, 0) == 7, \"gcd(0, 7) and gcd(7, 0) should be 7\"\nassert gcd(0, 0) == 0, f\"gcd(0, 0) should be 0, got {gcd(0, 0)}\"\nassert gcd(-12, 18) == 6, f\"gcd(-12, 18) should be 6, got {gcd(-12, 18)}\"\nassert gcd(2**80 * 3, 2**75 * 5) == 2**75, \"gcd(3 * 2**80, 5 * 2**75) should be 2**75\"\n"
    },
    {
     "name": "lcm",
     "code": "for a, b, want in [(4, 6, 12), (21, 6, 42), (7, 13, 91), (0, 5, 0), (-4, 6, 12)]:\n    assert lcm(a, b) == want, f\"lcm({a}, {b}) should be {want}, got {lcm(a, b)}\"\nfrom functools import reduce\nassert reduce(lcm, range(1, 11)) == 2520, \"the lcm of 1..10 should be 2520\"\n"
    },
    {
     "name": "simplify fractions",
     "code": "for (n, d), want in [((6, 8), (3, 4)), ((-6, 8), (-3, 4)), ((6, -8), (-3, 4)), ((-6, -8), (3, 4)), ((0, 5), (0, 1)), ((35, 7), (5, 1))]:\n    got = simplify(n, d)\n    assert got == want, f\"simplify({n}, {d}) should be {want}, got {got}\"\n"
    },
    {
     "name": "simplify rejects a zero denominator",
     "code": "try:\n    simplify(5, 0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"simplify(5, 0) should raise ValueError\")\n"
    }
   ],
   "hints": [
    "Start `gcd` with `a, b = abs(a), abs(b)`, then loop `while b: a, b = b, a % b`.",
    "`lcm`: if either number is 0 return 0, otherwise `abs(a) // gcd(a, b) * abs(b)`.",
    "`simplify`: divide both by `g = gcd(num, den)`; if the denominator ends up negative, flip the sign of both."
   ],
   "solution": "def gcd(a, b):\n    \"\"\"Greatest common divisor of a and b (never negative).\"\"\"\n    a, b = abs(a), abs(b)\n    while b:\n        a, b = b, a % b\n    return a\n\n\ndef lcm(a, b):\n    \"\"\"Least common multiple of a and b.\"\"\"\n    if a == 0 or b == 0:\n        return 0\n    return abs(a) // gcd(a, b) * abs(b)\n\n\ndef simplify(num, den):\n    \"\"\"Fraction num/den in lowest terms as (n, d) with d > 0.\"\"\"\n    if den == 0:\n        raise ValueError(\"denominator cannot be zero\")\n    g = gcd(num, den)\n    num, den = num // g, den // g\n    if den < 0:\n        num, den = -num, -den\n    return (num, den)\n",
   "packages": []
  },
  {
   "id": "py-dsa-04",
   "track": "py-dsa",
   "title": "Binary search",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "binary search",
    "loop invariant",
    "O(log n)",
    "lower bound"
   ],
   "theory": "### Halving the search space\nTo find a value in a **sorted** list, look at the middle element. If it is too small, the answer can only be in the right half; if too large, in the left half. Each step halves the range, so a million items need only about 20 steps (2²⁰ ≈ 10⁶): this is O(log n), against O(n) for scanning.\n\n```python\ndef contains(arr, target):\n    lo, hi = 0, len(arr) - 1        # the answer, if any, lies in arr[lo..hi]\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target:\n            return True\n        elif arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False\n```\n\nOff-by-one errors are the classic bug. Decide exactly what `lo` and `hi` mean (the **invariant**) and keep it true after every update. A useful variant finds the **first position whose value is ≥ x** (the \"lower bound\"), which tells you where x would be inserted. Python's `bisect` module provides it, but write your own here.",
   "task": "### Task\nBoth functions receive a list sorted in increasing order and must read only O(log n) elements (the tests check this on a list of a million items, so don't scan or slice the list).\n\n1. `binary_search(arr, target)` returns an index `i` with `arr[i] == target`, or `-1` if the target is absent.\n2. `first_at_least(arr, x)` returns the smallest index `i` with `arr[i] >= x`, or `len(arr)` if every element is smaller than `x`.\n\nExamples: `binary_search([2, 5, 8, 12], 8)` → `2`; `first_at_least([1, 2, 2, 2, 5], 2)` → `1`; `first_at_least([1, 2, 2, 2, 5], 6)` → `5`.",
   "starter": "def binary_search(arr, target):\n    \"\"\"Index of target in the sorted list arr, or -1 if it is absent.\"\"\"\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1\n\n\ndef first_at_least(arr, x):\n    \"\"\"Smallest index i with arr[i] >= x, or len(arr) if there is none.\"\"\"\n    return 0\n",
   "tests": [
    {
     "name": "binary_search finds present values",
     "code": "arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nfor i, v in enumerate(arr):\n    assert binary_search(arr, v) == i, f\"binary_search(arr, {v}) should be {i}, got {binary_search(arr, v)}\"\n"
    },
    {
     "name": "binary_search returns -1 for absent values",
     "code": "arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nfor v in [1, 3, 50, 100]:\n    assert binary_search(arr, v) == -1, f\"binary_search(arr, {v}) should be -1, got {binary_search(arr, v)}\"\nassert binary_search([], 7) == -1, \"searching an empty list should give -1\"\nassert binary_search([7], 7) == 0, \"binary_search([7], 7) should be 0\"\n"
    },
    {
     "name": "first_at_least with duplicates",
     "code": "arr = [1, 2, 2, 2, 5]\nfor x, want in [(0, 0), (1, 0), (2, 1), (3, 4), (5, 4), (6, 5)]:\n    got = first_at_least(arr, x)\n    assert got == want, f\"first_at_least({arr}, {x}) should be {want}, got {got}\"\nassert first_at_least([], 3) == 0, \"first_at_least([], 3) should be 0\"\n"
    },
    {
     "name": "binary_search is logarithmic",
     "code": "class Probe:\n    \"\"\"A read-only sorted 'list' 0, 2, 4, ... that counts how often it is read.\"\"\"\n    def __init__(self, n, limit):\n        self.n, self.limit, self.reads = n, limit, 0\n    def __len__(self):\n        return self.n\n    def __getitem__(self, i):\n        if isinstance(i, slice):\n            raise AssertionError(\"Don't slice the list: slicing copies it, which costs O(n). Keep lo/hi indices instead.\")\n        if i < 0:\n            i += self.n\n        if not 0 <= i < self.n:\n            raise IndexError(\"index out of range\")\n        self.reads += 1\n        if self.reads > self.limit:\n            raise AssertionError(f\"More than {self.limit} element reads on a list of {self.n:,} items: that is not a binary search\")\n        return 2 * i\n\nfor target, want in [(0, 0), (246912, 123456), (1999998, 999999), (7, -1), (-4, -1)]:\n    p = Probe(1_000_000, 60)\n    got = binary_search(p, target)\n    assert got == want, f\"binary_search on 0, 2, 4, ... for {target} should be {want}, got {got}\"\n"
    },
    {
     "name": "first_at_least is logarithmic",
     "code": "class Probe:\n    \"\"\"A read-only sorted 'list' 0, 2, 4, ... that counts how often it is read.\"\"\"\n    def __init__(self, n, limit):\n        self.n, self.limit, self.reads = n, limit, 0\n    def __len__(self):\n        return self.n\n    def __getitem__(self, i):\n        if isinstance(i, slice):\n            raise AssertionError(\"Don't slice the list: slicing copies it, which costs O(n). Keep lo/hi indices instead.\")\n        if i < 0:\n            i += self.n\n        if not 0 <= i < self.n:\n            raise IndexError(\"index out of range\")\n        self.reads += 1\n        if self.reads > self.limit:\n            raise AssertionError(f\"More than {self.limit} element reads on a list of {self.n:,} items: that is not a binary search\")\n        return 2 * i\n\nfor x, want in [(0, 0), (7, 4), (1999998, 999999), (2000001, 1000000)]:\n    p = Probe(1_000_000, 60)\n    got = first_at_least(p, x)\n    assert got == want, f\"first_at_least on 0, 2, 4, ... for {x} should be {want}, got {got}\"\n"
    }
   ],
   "hints": [
    "Keep `lo = 0` and `hi = len(arr) - 1`, loop `while lo <= hi`, and compare `arr[mid]` with the target to move `lo` or `hi` past `mid`.",
    "For `first_at_least`, use the half-open range `lo = 0`, `hi = len(arr)`: the answer always lies in `[lo, hi]`. Loop `while lo < hi`: if `arr[mid] < x` then `lo = mid + 1`, else `hi = mid`. Return `lo`."
   ],
   "solution": "def binary_search(arr, target):\n    \"\"\"Index of target in the sorted list arr, or -1 if it is absent.\"\"\"\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        value = arr[mid]\n        if value == target:\n            return mid\n        elif value < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\n\ndef first_at_least(arr, x):\n    \"\"\"Smallest index i with arr[i] >= x, or len(arr) if there is none.\"\"\"\n    lo, hi = 0, len(arr)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if arr[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n",
   "packages": []
  },
  {
   "id": "py-dsa-05",
   "track": "py-dsa",
   "title": "Sorting: merge sort",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "merge sort",
    "divide and conquer",
    "O(n log n)",
    "recursion"
   ],
   "theory": "### Divide, sort, merge\nSimple sorts (bubble, insertion) compare every pair, about n² steps: fine for 100 items, hopeless for a million. **Merge sort** does better:\n\n1. A list of 0 or 1 items is already sorted.\n2. Otherwise split it in half and sort each half (recursively).\n3. **Merge** the two sorted halves: repeatedly take the smaller of the two front items.\n\n```python\n# merging [1, 4, 9] and [2, 3, 10]\n# take 1, take 2, take 3, take 4, take 9, take 10\n```\n\nThere are about log₂ n levels of splitting and each level does O(n) merging work, so the total is **O(n log n)**: for a million items that is roughly 20 million steps instead of 10¹².\n\nMerge sort is **stable** (equal items keep their order) if, when the front items are equal, you take the one from the left half first. Python's built-in `sorted` uses Timsort, a tuned merge-sort hybrid, so in real code just call `sorted`; here you build it yourself.",
   "task": "### Task\nWithout using `sorted()` or `list.sort()`:\n\n1. `merge(left, right)` takes two sorted lists and returns a **new** sorted list containing all their items. `merge([1, 4, 9], [2, 3, 10])` → `[1, 2, 3, 4, 9, 10]`.\n2. `merge_sort(items)` returns a **new** sorted list and leaves `items` unchanged.",
   "starter": "def merge(left, right):\n    \"\"\"Merge two sorted lists into one new sorted list.\"\"\"\n    return left + right\n\n\ndef merge_sort(items):\n    \"\"\"Return a new list with the items sorted, using merge sort.\"\"\"\n    if len(items) <= 1:\n        return list(items)\n    # TODO: split in half, sort each half recursively, merge them\n    return list(items)\n",
   "tests": [
    {
     "name": "merge two sorted lists",
     "code": "got = merge([1, 4, 9], [2, 3, 10])\nassert got == [1, 2, 3, 4, 9, 10], f\"merge([1, 4, 9], [2, 3, 10]) should be [1, 2, 3, 4, 9, 10], got {got}\"\ngot = merge([1, 1, 2], [1, 3])\nassert got == [1, 1, 1, 2, 3], f\"merge([1, 1, 2], [1, 3]) should be [1, 1, 1, 2, 3], got {got}\"\n"
    },
    {
     "name": "merge with an empty list",
     "code": "assert merge([], [3, 5]) == [3, 5], \"merge([], [3, 5]) should be [3, 5]\"\nassert merge([3, 5], []) == [3, 5], \"merge([3, 5], []) should be [3, 5]\"\nassert merge([], []) == [], \"merge([], []) should be []\"\n"
    },
    {
     "name": "merge_sort small lists",
     "code": "for case in ([5, 3, 8, 1, 9, 2], [3, -1, 3, 0, -1], [], [42], [2, 1], [1, 2, 3, 4]):\n    got = merge_sort(list(case))\n    want = sorted(case)\n    assert got == want, f\"merge_sort({list(case)}) should be {want}, got {got}\"\n"
    },
    {
     "name": "merge_sort 3000 random numbers",
     "code": "import random\nrng = random.Random(42)\ndata = [rng.randint(-10_000, 10_000) for _ in range(3000)]\ngot = merge_sort(data)\nassert got == sorted(data), \"merge_sort gave a wrong order on 3000 random numbers\"\n"
    },
    {
     "name": "merge_sort leaves its input unchanged",
     "code": "data = [4, 1, 3, 2]\nmerge_sort(data)\nassert data == [4, 1, 3, 2], f\"merge_sort changed its input to {data}\"\n"
    },
    {
     "name": "merge_sort does not call sorted()",
     "code": "import builtins\nreal_sorted = builtins.sorted\ndef _blocked(*args, **kwargs):\n    raise AssertionError(\"merge_sort must not call sorted(): do the merging yourself\")\nbuiltins.sorted = _blocked\ntry:\n    got = merge_sort([9, 4, 7, 1, 8, 2])\nfinally:\n    builtins.sorted = real_sorted\nassert got == [1, 2, 4, 7, 8, 9], f\"merge_sort([9, 4, 7, 1, 8, 2]) gave {got}\"\n"
    }
   ],
   "hints": [
    "In `merge`, keep two indices `i` and `j`. While both lists have items left, append the smaller of `left[i]` and `right[j]` and advance that index.",
    "When one list runs out, add the rest of the other: `result.extend(left[i:])` and `result.extend(right[j:])`.",
    "`merge_sort`: `mid = len(items) // 2`, then `return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))`."
   ],
   "solution": "def merge(left, right):\n    \"\"\"Merge two sorted lists into one new sorted list.\"\"\"\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\n\ndef merge_sort(items):\n    \"\"\"Return a new list with the items sorted, using merge sort.\"\"\"\n    if len(items) <= 1:\n        return list(items)\n    mid = len(items) // 2\n    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))\n",
   "packages": []
  },
  {
   "id": "py-dsa-06",
   "track": "py-dsa",
   "title": "Two pointers",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "two pointers",
    "sorted arrays",
    "O(n)"
   ],
   "theory": "### Two indices instead of two loops\nChecking every pair of a list takes O(n²) time. On a **sorted** list you can often do it in O(n) with two indices that move towards each other:\n\n```python\ndef has_pair_with_sum(nums, target):     # nums is sorted\n    i, j = 0, len(nums) - 1\n    while i < j:\n        s = nums[i] + nums[j]\n        if s == target:\n            return True\n        elif s < target:\n            i += 1      # need a bigger sum: move the left end right\n        else:\n            j -= 1      # need a smaller sum: move the right end left\n    return False\n```\n\nWhy is it safe to discard `nums[i]` when the sum is too small? Because even its largest partner, `nums[j]`, was not enough. Each step throws away one element for good, so there are at most n steps.\n\nThe same idea appears as a \"slow and fast pointer\" that walk in the same direction, or as two pointers walking along two different sorted lists (exactly what merging does in merge sort).",
   "task": "### Task\n1. `pair_with_sum(nums, target)`: `nums` is sorted in increasing order. Return a tuple `(i, j)` with `i < j` and `nums[i] + nums[j] == target`, or `None` if no such pair exists. Any valid pair is accepted.\n2. `sorted_squares(nums)`: `nums` is sorted and may contain negative numbers. Return the squares of all numbers, sorted in increasing order, in O(n) time: fill the result from the largest square down by comparing the two ends.\n\nExample: `sorted_squares([-4, -1, 0, 3, 10])` → `[0, 1, 9, 16, 100]`.",
   "starter": "def pair_with_sum(nums, target):\n    \"\"\"Indices (i, j), i < j, with nums[i] + nums[j] == target, or None.\"\"\"\n    return None\n\n\ndef sorted_squares(nums):\n    \"\"\"Squares of a sorted list, in increasing order.\"\"\"\n    return [x * x for x in nums]\n",
   "tests": [
    {
     "name": "A pair exists",
     "code": "nums = [1, 3, 4, 6, 8, 11]\nres = pair_with_sum(nums, 10)\nassert res is not None, \"pair_with_sum([1, 3, 4, 6, 8, 11], 10) returned None, but 4 + 6 = 10\"\ni, j = res\nassert 0 <= i < j < len(nums) and nums[i] + nums[j] == 10, f\"{res} is not a valid pair for target 10\"\n"
    },
    {
     "name": "No pair exists",
     "code": "for nums, target in [([1, 3, 4, 6, 8, 11], 2), ([1, 3, 4, 6, 8, 11], 100), ([5], 10), ([], 0)]:\n    res = pair_with_sum(nums, target)\n    assert res is None, f\"pair_with_sum({nums}, {target}) should be None, got {res}\"\n"
    },
    {
     "name": "Negatives and repeated values",
     "code": "for nums, target in [([-7, -3, 0, 2, 9], -1), ([2, 2, 5], 4), ([-5, -5, 10], 5)]:\n    res = pair_with_sum(nums, target)\n    assert res is not None, f\"pair_with_sum({nums}, {target}) returned None\"\n    i, j = res\n    assert 0 <= i < j < len(nums) and nums[i] + nums[j] == target, f\"{res} is not a valid pair for {nums}, target {target}\"\n"
    },
    {
     "name": "sorted_squares with negatives",
     "code": "got = sorted_squares([-4, -1, 0, 3, 10])\nassert got == [0, 1, 9, 16, 100], f\"sorted_squares([-4, -1, 0, 3, 10]) should be [0, 1, 9, 16, 100], got {got}\"\ngot = sorted_squares([-7, -3, 2, 3, 11])\nassert got == [4, 9, 9, 49, 121], f\"sorted_squares([-7, -3, 2, 3, 11]) should be [4, 9, 9, 49, 121], got {got}\"\n"
    },
    {
     "name": "sorted_squares edge cases",
     "code": "assert sorted_squares([]) == [], \"sorted_squares([]) should be []\"\nassert sorted_squares([-3, -2, -1]) == [1, 4, 9], f\"all negative: got {sorted_squares([-3, -2, -1])}\"\nassert sorted_squares([1, 2, 3]) == [1, 4, 9], f\"all positive: got {sorted_squares([1, 2, 3])}\"\n"
    }
   ],
   "hints": [
    "`pair_with_sum`: start with `i, j = 0, len(nums) - 1` and loop `while i < j`, moving one pointer each step as in the theory example.",
    "`sorted_squares`: the largest square is at one of the two ends. Create `result = [0] * n` and fill it from position `n - 1` down to 0, each time taking the bigger of `nums[i] ** 2` and `nums[j] ** 2`."
   ],
   "solution": "def pair_with_sum(nums, target):\n    \"\"\"Indices (i, j), i < j, with nums[i] + nums[j] == target, or None.\"\"\"\n    i, j = 0, len(nums) - 1\n    while i < j:\n        s = nums[i] + nums[j]\n        if s == target:\n            return (i, j)\n        elif s < target:\n            i += 1\n        else:\n            j -= 1\n    return None\n\n\ndef sorted_squares(nums):\n    \"\"\"Squares of a sorted list, in increasing order.\"\"\"\n    n = len(nums)\n    result = [0] * n\n    i, j = 0, n - 1\n    for pos in range(n - 1, -1, -1):\n        if abs(nums[i]) > abs(nums[j]):\n            result[pos] = nums[i] ** 2\n            i += 1\n        else:\n            result[pos] = nums[j] ** 2\n            j -= 1\n    return result\n",
   "packages": []
  },
  {
   "id": "py-dsa-07",
   "track": "py-dsa",
   "title": "Stacks: brackets and RPN",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "stack",
    "LIFO",
    "bracket matching",
    "reverse Polish notation"
   ],
   "theory": "### Last in, first out\nA **stack** is like a pile of plates: you add (push) and remove (pop) only at the top. A Python list is a perfect stack: `append` pushes and `pop()` removes the last item, both in O(1).\n\n```python\nstack = []\nstack.append(\"(\")\nstack.append(\"[\")\nprint(stack.pop())     # [   (the most recent item)\nprint(stack[-1])       # (   (peek without removing)\nprint(len(stack) == 0) # False\n```\n\nStacks are the natural tool whenever the **most recent unfinished thing** must be finished first:\n\n- **Bracket matching**: push each opening bracket; on a closing bracket, the top of the stack must be its partner.\n- **Reverse Polish notation (RPN)**: in `3 4 + 2 *` operators come after their operands. Push numbers; on an operator, pop two numbers, combine them and push the result. No brackets or precedence rules are needed.\n- Undo history, the browser's back button and Python's own function calls all work as stacks.\n\nCareful with order when popping operands: for `a b -` the first pop gives `b`, the second `a`.",
   "task": "### Task\n1. `is_balanced(text)` returns `True` if the brackets `()`, `[]`, `{}` in `text` are balanced and properly nested. All other characters are ignored. `is_balanced(\"f(x[i]) = {a + b}\")` → `True`, `is_balanced(\"(]\")` → `False`.\n2. `eval_rpn(tokens)` evaluates a list of RPN tokens (strings) with the operators `+ - * /` (`/` is ordinary division) and returns the number. Numbers may be negative or decimal, like `\"-3\"` or `\"2.5\"`. Raise `ValueError` if the expression is malformed (an operator without two operands, or more than one value left at the end, or no tokens at all).\n\nExample: `eval_rpn([\"3\", \"4\", \"+\", \"2\", \"*\"])` → `14`.",
   "starter": "def is_balanced(text):\n    \"\"\"True if (), [] and {} in text are balanced and properly nested.\"\"\"\n    return text.count(\"(\") == text.count(\")\")\n\n\ndef eval_rpn(tokens):\n    \"\"\"Evaluate a list of reverse-Polish-notation tokens.\"\"\"\n    stack = []\n    for tok in tokens:\n        pass  # TODO\n    return 0\n",
   "tests": [
    {
     "name": "Balanced brackets",
     "code": "for s in [\"f(x[i]) = {a + b}\", \"\", \"()[]{}\", \"{[()()]}\", \"no brackets at all\"]:\n    assert is_balanced(s) is True, f\"is_balanced({s!r}) should be True\"\n"
    },
    {
     "name": "Unbalanced brackets",
     "code": "for s in [\"(]\", \"((\", \"())(\", \"{[}]\", \")(\", \"[\" ]:\n    assert is_balanced(s) is False, f\"is_balanced({s!r}) should be False\"\n"
    },
    {
     "name": "Simple RPN expressions",
     "code": "got = eval_rpn([\"3\", \"4\", \"+\", \"2\", \"*\"])\nassert approx(got, 14), f\"3 4 + 2 * should be 14, got {got}\"\ngot = eval_rpn([\"5\", \"1\", \"2\", \"+\", \"4\", \"*\", \"+\", \"3\", \"-\"])\nassert approx(got, 14), f\"5 1 2 + 4 * + 3 - should be 14, got {got}\"\n"
    },
    {
     "name": "Order of operands, division and negative numbers",
     "code": "assert approx(eval_rpn([\"10\", \"4\", \"-\"]), 6), \"10 4 - should be 6 (not -6)\"\nassert approx(eval_rpn([\"7\", \"2\", \"/\"]), 3.5), \"7 2 / should be 3.5\"\nassert approx(eval_rpn([\"-3\", \"2.5\", \"*\"]), -7.5), \"-3 2.5 * should be -7.5\"\nassert approx(eval_rpn([\"42\"]), 42), \"a single number evaluates to itself\"\n"
    },
    {
     "name": "Malformed expressions raise ValueError",
     "code": "for bad in ([\"+\"], [\"1\", \"+\"], [\"1\", \"2\"], []):\n    try:\n        eval_rpn(bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f\"eval_rpn({bad}) should raise ValueError\")\n"
    }
   ],
   "hints": [
    "Make a dict `pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}`. Push opening brackets; for a closing bracket, the stack must be non-empty and `stack.pop()` must equal `pairs[ch]`. At the end the stack must be empty.",
    "For RPN, check `if tok in (\"+\", \"-\", \"*\", \"/\")`; otherwise push `float(tok)`. On an operator, first make sure the stack has at least two items, then `b = stack.pop()`, `a = stack.pop()`.",
    "At the end, raise `ValueError` unless exactly one value is left on the stack."
   ],
   "solution": "def is_balanced(text):\n    \"\"\"True if (), [] and {} in text are balanced and properly nested.\"\"\"\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for ch in text:\n        if ch in \"([{\":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack\n\n\ndef eval_rpn(tokens):\n    \"\"\"Evaluate a list of reverse-Polish-notation tokens.\"\"\"\n    stack = []\n    for tok in tokens:\n        if tok in (\"+\", \"-\", \"*\", \"/\"):\n            if len(stack) < 2:\n                raise ValueError(f\"operator {tok!r} needs two operands\")\n            b = stack.pop()\n            a = stack.pop()\n            if tok == \"+\":\n                stack.append(a + b)\n            elif tok == \"-\":\n                stack.append(a - b)\n            elif tok == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(a / b)\n        else:\n            stack.append(float(tok))\n    if len(stack) != 1:\n        raise ValueError(\"malformed expression\")\n    return stack[0]\n",
   "packages": []
  },
  {
   "id": "py-dsa-08",
   "track": "py-dsa",
   "title": "Queues and breadth-first search",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "queue",
    "deque",
    "BFS",
    "shortest path",
    "grids"
   ],
   "theory": "### First in, first out\nA **queue** serves items in arrival order. Use `collections.deque`: `append` adds at the back and `popleft()` removes from the front, both O(1) (`list.pop(0)` is O(n)).\n\n### Breadth-first search (BFS)\nBFS explores a graph in **layers**: first everything 1 step from the start, then everything 2 steps away, and so on. So the first time it reaches a cell, it has found a **shortest** path (when every step costs the same).\n\n```python\nfrom collections import deque\n\ndef bfs_distances(start, neighbours):\n    dist = {start: 0}\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        for nxt in neighbours(node):\n            if nxt not in dist:            # first visit = shortest\n                dist[nxt] = dist[node] + 1\n                queue.append(nxt)\n    return dist\n```\n\nOn a grid, a node is a `(row, col)` pair and its neighbours are the four cells up, down, left and right that are inside the grid and not walls. Mark cells as visited **when you add them** to the queue, so no cell is queued twice.",
   "task": "### Task\nWrite `shortest_path(grid)`. The grid is a list of equal-length strings (a map of a corner of campus): `'S'` is the start, `'E'` the end, `'#'` a wall and `'.'` open ground. You may step up, down, left or right onto any non-wall cell. Return the minimum number of steps from S to E, or `-1` if E cannot be reached.\n\n```python\nshortest_path([\"S.#\",\n               \".##\",\n               \"..E\"])   # → 4\n```",
   "starter": "from collections import deque\n\n\ndef shortest_path(grid):\n    \"\"\"Fewest steps from 'S' to 'E' avoiding '#', or -1 if unreachable.\"\"\"\n    rows, cols = len(grid), len(grid[0])\n    # TODO: find S, then run a breadth-first search\n    return -1\n",
   "tests": [
    {
     "name": "Small examples",
     "code": "for g, want in [([\"S.#\", \".##\", \"..E\"], 4), ([\"S....E\"], 5), ([\"SE\"], 1)]:\n    got = shortest_path(g)\n    assert got == want, f\"shortest_path({g}) should be {want}, got {got}\"\n"
    },
    {
     "name": "A detour around walls",
     "code": "g = [\"S.#...\",\n     \".##.#.\",\n     \"....#E\"]\ngot = shortest_path(g)\nassert got == 11, f\"The shortest route here takes 11 steps, got {got}\"\n"
    },
    {
     "name": "Unreachable end",
     "code": "for g in ([\"S#E\"], [\"S..\", \"###\", \"..E\"], [\"S.#.\", \"..#E\"]):\n    got = shortest_path(g)\n    assert got == -1, f\"E cannot be reached in {g}, expected -1, got {got}\"\n"
    },
    {
     "name": "S need not be in the corner",
     "code": "g = [\"....\",\n     \".#E.\",\n     \".S#.\",\n     \"....\"]\ngot = shortest_path(g)\nassert got == 6, f\"Expected 6 steps (around either side of the walls), got {got}\"\n"
    },
    {
     "name": "A large open 60 x 60 grid",
     "code": "n = 60\ng = [\"S\" + \".\" * (n - 1)] + [\".\" * n for _ in range(n - 2)] + [\".\" * (n - 1) + \"E\"]\ngot = shortest_path(g)\nassert got == 2 * (n - 1), f\"Corner to corner on an open {n}x{n} grid takes {2 * (n - 1)} steps, got {got}\"\n"
    }
   ],
   "hints": [
    "Find S with a double loop over rows and columns. Put `(r, c)` in a deque and in a `dist` dict with distance 0.",
    "Pop cells with `popleft()`. For each of the four moves `(dr, dc)` in `[(1, 0), (-1, 0), (0, 1), (0, -1)]`, check the new cell is inside the grid, not `'#'` and not yet in `dist`.",
    "Return `dist[cell]` as soon as you pop (or discover) the cell containing `'E'`; if the queue empties first, return -1."
   ],
   "solution": "from collections import deque\n\n\ndef shortest_path(grid):\n    \"\"\"Fewest steps from 'S' to 'E' avoiding '#', or -1 if unreachable.\"\"\"\n    rows, cols = len(grid), len(grid[0])\n    start = None\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == \"S\":\n                start = (r, c)\n    dist = {start: 0}\n    queue = deque([start])\n    while queue:\n        r, c = queue.popleft()\n        if grid[r][c] == \"E\":\n            return dist[(r, c)]\n        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != \"#\" and (nr, nc) not in dist:\n                dist[(nr, nc)] = dist[(r, c)] + 1\n                queue.append((nr, nc))\n    return -1\n",
   "packages": []
  },
  {
   "id": "py-dsa-09",
   "track": "py-dsa",
   "title": "Hashing: two-sum and anagram groups",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "hash tables",
    "dict",
    "two-sum",
    "canonical keys"
   ],
   "theory": "### Dictionaries are hash tables\nA dict or set stores each key at a position computed from the key's **hash**, so `key in d`, `d[key]` and `d[key] = v` take O(1) time on average, however large `d` is. That turns many O(n²) \"compare everything with everything\" algorithms into O(n) \"remember what you've seen\" algorithms.\n\n```python\ndef first_repeat(items):\n    seen = set()\n    for x in items:\n        if x in seen:          # O(1) check instead of scanning\n            return x\n        seen.add(x)\n    return None\n```\n\n**Two-sum idea:** walk through the list once. For each number `x` at index `j`, the partner you need is `target - x`. If you've already seen that partner, at index `i`, you're done. Otherwise remember `x → j` in a dict.\n\n**Grouping idea:** give every item a **canonical key** that is identical for items that belong together, then collect items in `dict[key]`. For anagrams, the sorted letters work: `\"\".join(sorted(\"listen\"))` is `\"eilnst\"`, the same as for `\"silent\"`.",
   "task": "### Task\n1. `two_sum(nums, target)`: `nums` is **not** sorted. Return a tuple `(i, j)` with `i < j` and `nums[i] + nums[j] == target`, or `None`. Use a dict so that it runs in O(n). An element may not be paired with itself.\n2. `group_anagrams(words)` returns a list of groups of words that are anagrams of each other. Sort the words inside each group alphabetically, and sort the groups by their first word.\n\nExample: `group_anagrams([\"tea\", \"eat\", \"bat\", \"ate\"])` → `[[\"ate\", \"eat\", \"tea\"], [\"bat\"]]`.",
   "starter": "def two_sum(nums, target):\n    \"\"\"Indices (i, j), i < j, with nums[i] + nums[j] == target, or None.\"\"\"\n    seen = {}   # value -> index\n    return None\n\n\ndef group_anagrams(words):\n    \"\"\"Groups of anagrams, each sorted, groups sorted by first word.\"\"\"\n    return [[w] for w in words]\n",
   "tests": [
    {
     "name": "two_sum basic cases",
     "code": "for nums, target in [([2, 7, 11, 15], 9), ([3, 2, 4], 6), ([3, 3], 6), ([-3, 4, 3, 90], 0)]:\n    res = two_sum(nums, target)\n    assert res is not None, f\"two_sum({nums}, {target}) returned None\"\n    i, j = res\n    assert 0 <= i < j < len(nums) and nums[i] + nums[j] == target, f\"{res} is not a valid answer for two_sum({nums}, {target})\"\n"
    },
    {
     "name": "two_sum cannot reuse one element",
     "code": "res = two_sum([3, 2, 4], 6)\nassert res == (1, 2), f\"two_sum([3, 2, 4], 6) should be (1, 2): index 0 cannot be used twice. Got {res}\"\n"
    },
    {
     "name": "two_sum with no answer",
     "code": "for nums, target in [([1, 2, 3], 7), ([5], 10), ([], 1)]:\n    res = two_sum(nums, target)\n    assert res is None, f\"two_sum({nums}, {target}) should be None, got {res}\"\n"
    },
    {
     "name": "two_sum on 2000 shuffled numbers",
     "code": "import random\nrng = random.Random(7)\nnums = list(range(0, 6000, 3))\nrng.shuffle(nums)\ntarget = 2999 * 2 + 1\nres = two_sum(nums, target)\nassert res is None, f\"all numbers are multiples of 3, so no pair can sum to {target}; got {res}\"\ntarget = nums[123] + nums[1888]\ni, j = two_sum(nums, target)\nassert i < j and nums[i] + nums[j] == target, \"two_sum returned an invalid pair\"\n"
    },
    {
     "name": "group_anagrams",
     "code": "words = [\"listen\", \"silent\", \"enlist\", \"google\", \"gooegl\", \"cat\", \"act\", \"tac\", \"dog\"]\nwant = [[\"act\", \"cat\", \"tac\"], [\"dog\"], [\"enlist\", \"listen\", \"silent\"], [\"gooegl\", \"google\"]]\ngot = group_anagrams(words)\nassert got == want, f\"Expected {want}, got {got}\"\n"
    },
    {
     "name": "group_anagrams edge cases",
     "code": "assert group_anagrams([]) == [], \"group_anagrams([]) should be []\"\ngot = group_anagrams([\"tea\", \"eat\", \"bat\", \"ate\"])\nassert got == [[\"ate\", \"eat\", \"tea\"], [\"bat\"]], f\"Expected [['ate', 'eat', 'tea'], ['bat']], got {got}\"\n"
    }
   ],
   "hints": [
    "`two_sum`: loop with `for j, x in enumerate(nums)`. If `target - x` is in `seen`, return `(seen[target - x], j)`; otherwise store `seen[x] = j`. Check **before** storing, so an element is never paired with itself.",
    "`group_anagrams`: build `groups = {}` with key `\"\".join(sorted(w))` and `groups.setdefault(key, []).append(w)`.",
    "Finish with `result = [sorted(g) for g in groups.values()]` and `result.sort()` (lists compare by their first element first)."
   ],
   "solution": "def two_sum(nums, target):\n    \"\"\"Indices (i, j), i < j, with nums[i] + nums[j] == target, or None.\"\"\"\n    seen = {}   # value -> index\n    for j, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return (seen[need], j)\n        seen[x] = j\n    return None\n\n\ndef group_anagrams(words):\n    \"\"\"Groups of anagrams, each sorted, groups sorted by first word.\"\"\"\n    groups = {}\n    for w in words:\n        key = \"\".join(sorted(w))\n        groups.setdefault(key, []).append(w)\n    result = [sorted(g) for g in groups.values()]\n    result.sort()\n    return result\n",
   "packages": []
  },
  {
   "id": "py-dsa-10",
   "track": "py-dsa",
   "title": "Prefix sums",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "prefix sums",
    "range queries",
    "subarray sums",
    "precomputation"
   ],
   "theory": "### Precompute once, answer fast\nSuppose you have daily rainfall readings for Bengaluru and are asked many questions like \"how much rain fell from day i to day j?\". Adding the values every time costs O(n) per question. Instead build the **prefix sums** once:\n\nP[0] = 0, P[k] = nums[0] + ... + nums[k−1]\n\nThen the sum of `nums[i:j]` is simply `P[j] - P[i]`, in O(1).\n\n```python\nrain = [0, 12, 3, 0, 25, 8]          # mm per day\nP = [0]\nfor r in rain:\n    P.append(P[-1] + r)              # P = [0, 0, 12, 15, 15, 40, 48]\nprint(P[5] - P[1])                   # days 1..4: 12 + 3 + 0 + 25 = 40\n```\n\n**Counting subarrays with sum k:** a subarray `nums[i:j]` sums to k exactly when `P[j] - P[i] == k`, i.e. `P[i] == P[j] - k`. Walk through the prefix sums, keeping a dict of how many times each earlier prefix value occurred; at each step add the count of `P[j] - k`. This is O(n) and works with negative numbers too, unlike sliding windows.",
   "task": "### Task\n1. `prefix_sums(nums)` returns the list `P` of length `len(nums) + 1` described above.\n2. `range_sum(P, i, j)` returns `sum(nums[i:j])` using only the prefix list `P` (O(1)).\n3. `count_subarrays_with_sum(nums, k)` returns how many contiguous, non-empty subarrays of `nums` sum to `k`, in O(n).\n\nExample: `prefix_sums([3, 1, 4, 1, 5])` → `[0, 3, 4, 8, 9, 14]`; `count_subarrays_with_sum([1, 2, 3], 3)` → `2` (`[1, 2]` and `[3]`).",
   "starter": "def prefix_sums(nums):\n    \"\"\"P with P[0] = 0 and P[k] = nums[0] + ... + nums[k-1].\"\"\"\n    return [0]\n\n\ndef range_sum(P, i, j):\n    \"\"\"sum(nums[i:j]) computed from the prefix sums P.\"\"\"\n    return 0\n\n\ndef count_subarrays_with_sum(nums, k):\n    \"\"\"Number of contiguous non-empty subarrays whose sum is k.\"\"\"\n    return 0\n",
   "tests": [
    {
     "name": "prefix_sums",
     "code": "got = prefix_sums([3, 1, 4, 1, 5])\nassert got == [0, 3, 4, 8, 9, 14], f\"prefix_sums([3, 1, 4, 1, 5]) should be [0, 3, 4, 8, 9, 14], got {got}\"\nassert prefix_sums([]) == [0], f\"prefix_sums([]) should be [0], got {prefix_sums([])}\"\nassert prefix_sums([-2, 2]) == [0, -2, 0], f\"prefix_sums([-2, 2]) should be [0, -2, 0], got {prefix_sums([-2, 2])}\"\n"
    },
    {
     "name": "range_sum answers queries",
     "code": "rain = [0, 12, 3, 0, 25, 8]\nP = [0, 0, 12, 15, 15, 40, 48]\nfor i, j in [(1, 5), (0, 6), (2, 3), (4, 4)]:\n    got = range_sum(P, i, j)\n    assert got == sum(rain[i:j]), f\"range_sum(P, {i}, {j}) should be {sum(rain[i:j])}, got {got}\"\n"
    },
    {
     "name": "prefix_sums and range_sum work together",
     "code": "import random\nrng = random.Random(3)\nnums = [rng.randint(-50, 50) for _ in range(200)]\nP = prefix_sums(nums)\nfor _ in range(100):\n    i = rng.randint(0, 200)\n    j = rng.randint(i, 200)\n    assert range_sum(P, i, j) == sum(nums[i:j]), f\"range_sum(P, {i}, {j}) is wrong\"\n"
    },
    {
     "name": "count_subarrays_with_sum small cases",
     "code": "for nums, k, want in [([1, 1, 1], 2, 2), ([1, 2, 3], 3, 2), ([3, 4, 7, 2, -3, 1, 4, 2], 7, 4)]:\n    got = count_subarrays_with_sum(nums, k)\n    assert got == want, f\"count_subarrays_with_sum({nums}, {k}) should be {want}, got {got}\"\n"
    },
    {
     "name": "count_subarrays_with_sum edge cases",
     "code": "for nums, k, want in [([], 0, 0), ([0, 0, 0], 0, 6), ([1, -1, 0], 0, 3), ([5], 5, 1), ([5], 3, 0)]:\n    got = count_subarrays_with_sum(nums, k)\n    assert got == want, f\"count_subarrays_with_sum({nums}, {k}) should be {want}, got {got}\"\n"
    }
   ],
   "hints": [
    "`prefix_sums`: start with `P = [0]` and append `P[-1] + x` for each `x`. `range_sum` is just `P[j] - P[i]`.",
    "For counting, keep `counts = {0: 1}` (the empty prefix) and a running total. For each number: add it to the running total, add `counts.get(total - k, 0)` to the answer, then increase `counts[total]` by 1."
   ],
   "solution": "def prefix_sums(nums):\n    \"\"\"P with P[0] = 0 and P[k] = nums[0] + ... + nums[k-1].\"\"\"\n    P = [0]\n    for x in nums:\n        P.append(P[-1] + x)\n    return P\n\n\ndef range_sum(P, i, j):\n    \"\"\"sum(nums[i:j]) computed from the prefix sums P.\"\"\"\n    return P[j] - P[i]\n\n\ndef count_subarrays_with_sum(nums, k):\n    \"\"\"Number of contiguous non-empty subarrays whose sum is k.\"\"\"\n    counts = {0: 1}\n    total = 0\n    answer = 0\n    for x in nums:\n        total += x\n        answer += counts.get(total - k, 0)\n        counts[total] = counts.get(total, 0) + 1\n    return answer\n",
   "packages": []
  },
  {
   "id": "py-dsa-11",
   "track": "py-dsa",
   "title": "Dynamic programming: coin change",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "dynamic programming",
    "subproblems",
    "bottom-up table",
    "greedy pitfalls"
   ],
   "theory": "### Solve each subproblem once\n**Dynamic programming (DP)** applies when a problem breaks into smaller **overlapping** subproblems: solve each once, store it in a table, and build bigger answers from smaller ones.\n\n**Fewest coins for amount a.** If the last coin used is c, the rest is the best way to make a − c. So\n\nbest[a] = 1 + min(best[a − c] for each coin c ≤ a),  with best[0] = 0.\n\nFill `best[0], best[1], ..., best[amount]` in order, so every value you need is already known:\n\n```python\nINF = float(\"inf\")\nbest = [0] + [INF] * amount\nfor a in range(1, amount + 1):\n    for c in coins:\n        if c <= a and best[a - c] + 1 < best[a]:\n            best[a] = best[a - c] + 1\n```\n\nWhy not always take the biggest coin (greedy)? With coins 1, 3, 4 and amount 6, greedy gives 4 + 1 + 1, but 3 + 3 is better.\n\n**Counting combinations** is a similar table: `ways[0] = 1`, and for each coin c (outer loop) and each amount a ≥ c (inner loop), `ways[a] += ways[a - c]`. Coins in the outer loop means each combination is counted once.",
   "task": "### Task\n1. `min_coins(coins, amount)` returns the fewest coins that add up to `amount` (each coin value may be used any number of times), or `-1` if it is impossible. `min_coins(coins, 0)` is `0`.\n2. `count_ways(coins, amount)` returns the number of different combinations (order doesn't matter) that make `amount`. `count_ways(coins, 0)` is `1`.\n\nExamples: `min_coins([1, 2, 5], 11)` → `3` (5 + 5 + 1); `count_ways([1, 2, 5], 5)` → `4`. The tests use amounts up to 10 000, so use a DP table rather than trying every combination.",
   "starter": "def min_coins(coins, amount):\n    \"\"\"Fewest coins summing to amount, or -1 if impossible.\"\"\"\n    count = 0\n    for c in sorted(coins, reverse=True):   # greedy: not always optimal!\n        while amount >= c:\n            amount -= c\n            count += 1\n    return count if amount == 0 else -1\n\n\ndef count_ways(coins, amount):\n    \"\"\"Number of combinations of coins that sum to amount.\"\"\"\n    return 0\n",
   "tests": [
    {
     "name": "min_coins classic cases",
     "code": "for coins, amount, want in [([1, 2, 5], 11, 3), ([1, 5, 10, 25], 63, 6), ([7], 21, 3), ([1, 2, 5], 0, 0)]:\n    got = min_coins(coins, amount)\n    assert got == want, f\"min_coins({coins}, {amount}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Where greedy fails",
     "code": "got = min_coins([1, 3, 4], 6)\nassert got == 2, f\"min_coins([1, 3, 4], 6) should be 2 (3 + 3), got {got}\"\ngot = min_coins([9, 6, 5, 1], 11)\nassert got == 2, f\"min_coins([9, 6, 5, 1], 11) should be 2 (6 + 5), got {got}\"\n"
    },
    {
     "name": "Impossible amounts",
     "code": "for coins, amount in [([2], 3), ([5, 10], 12), ([4, 6], 7)]:\n    got = min_coins(coins, amount)\n    assert got == -1, f\"min_coins({coins}, {amount}) should be -1, got {got}\"\n"
    },
    {
     "name": "Indian rupee coins and notes, large amount",
     "code": "inr = [1, 2, 5, 10, 20, 50, 100, 200, 500]\ngot = min_coins(inr, 9999)\nassert got == 27, f\"min_coins(INR, 9999) should be 27, got {got}\"\n"
    },
    {
     "name": "count_ways",
     "code": "for coins, amount, want in [([1, 2, 5], 5, 4), ([2, 5, 3, 6], 10, 5), ([2], 3, 0), ([1], 0, 1), ([3, 7], 0, 1)]:\n    got = count_ways(coins, amount)\n    assert got == want, f\"count_ways({coins}, {amount}) should be {want}, got {got}\"\n"
    },
    {
     "name": "count_ways for 100 rupees in coins",
     "code": "got = count_ways([1, 2, 5, 10, 20], 100)\nassert got == 4111, f\"count_ways([1, 2, 5, 10, 20], 100) should be 4111, got {got}\"\n"
    }
   ],
   "hints": [
    "Make `best = [0] + [float(\"inf\")] * amount` and fill it for `a = 1 .. amount` as in the theory. At the end, return `-1` if `best[amount]` is still infinite.",
    "For `count_ways`: `ways = [1] + [0] * amount`; then `for c in coins: for a in range(c, amount + 1): ways[a] += ways[a - c]`."
   ],
   "solution": "def min_coins(coins, amount):\n    \"\"\"Fewest coins summing to amount, or -1 if impossible.\"\"\"\n    INF = float(\"inf\")\n    best = [0] + [INF] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a and best[a - c] + 1 < best[a]:\n                best[a] = best[a - c] + 1\n    return -1 if best[amount] == INF else best[amount]\n\n\ndef count_ways(coins, amount):\n    \"\"\"Number of combinations of coins that sum to amount.\"\"\"\n    ways = [1] + [0] * amount\n    for c in coins:\n        for a in range(c, amount + 1):\n            ways[a] += ways[a - c]\n    return ways[amount]\n",
   "packages": []
  },
  {
   "id": "py-dsa-12",
   "track": "py-dsa",
   "title": "Dynamic programming: longest common subsequence",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "dynamic programming",
    "2-D table",
    "LCS",
    "backtracking"
   ],
   "theory": "### Comparing sequences\nA **subsequence** keeps some characters in order, not necessarily adjacent: `\"GTA\"` is a subsequence of `\"AGGTAB\"`. The **longest common subsequence** (LCS) of two strings measures how similar they are, an idea behind DNA alignment and the `diff` tool.\n\nLet `T[i][j]` be the LCS length of the prefixes `a[:i]` and `b[:j]`:\n\n- if i = 0 or j = 0: `T[i][j] = 0`\n- if `a[i-1] == b[j-1]`: `T[i][j] = T[i-1][j-1] + 1` (use the matching character)\n- otherwise: `T[i][j] = max(T[i-1][j], T[i][j-1])` (drop a character from one string)\n\n```python\nm, n = len(a), len(b)\nT = [[0] * (n + 1) for _ in range(m + 1)]\nfor i in range(1, m + 1):\n    for j in range(1, n + 1):\n        ...                      # apply the rules above\n```\n\nThe answer is `T[m][n]`, found in O(m·n) time. To recover an actual LCS, **walk back** from `(m, n)`: if the characters match, take that character and move diagonally; otherwise move towards the larger neighbour. Collect characters in reverse, then reverse at the end. Plain recursion without a table repeats work exponentially often.",
   "task": "### Task\n1. `lcs_length(a, b)` returns the length of a longest common subsequence of strings `a` and `b`.\n2. `lcs(a, b)` returns one longest common subsequence as a string (if there are several, any one is accepted).\n\nExample: `lcs_length(\"AGGTAB\", \"GXTXAYB\")` → `4`, and `lcs(\"AGGTAB\", \"GXTXAYB\")` → `\"GTAB\"`. The tests include DNA strings of about 30 bases, so build the table; plain recursion will be far too slow.",
   "starter": "def lcs_length(a, b):\n    \"\"\"Length of a longest common subsequence of a and b.\"\"\"\n    m, n = len(a), len(b)\n    T = [[0] * (n + 1) for _ in range(m + 1)]\n    # TODO: fill the table\n    return T[m][n]\n\n\ndef lcs(a, b):\n    \"\"\"One longest common subsequence of a and b.\"\"\"\n    return \"\"\n",
   "tests": [
    {
     "name": "lcs_length examples",
     "code": "for a, b, want in [(\"AGGTAB\", \"GXTXAYB\", 4), (\"ABCBDAB\", \"BDCABA\", 4), (\"IISC\", \"ISRO\", 2)]:\n    got = lcs_length(a, b)\n    assert got == want, f\"lcs_length({a!r}, {b!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "lcs_length edge cases",
     "code": "for a, b, want in [(\"\", \"ABC\", 0), (\"ABC\", \"\", 0), (\"ABC\", \"DEF\", 0), (\"GATTACA\", \"GATTACA\", 7)]:\n    got = lcs_length(a, b)\n    assert got == want, f\"lcs_length({a!r}, {b!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "lcs returns a valid longest subsequence",
     "code": "def is_subseq(s, t):\n    it = iter(t)\n    return all(ch in it for ch in s)\nfor a, b, n in [(\"AGGTAB\", \"GXTXAYB\", 4), (\"ABCBDAB\", \"BDCABA\", 4), (\"ABC\", \"DEF\", 0)]:\n    s = lcs(a, b)\n    assert isinstance(s, str), f\"lcs should return a string, got {type(s).__name__}\"\n    assert len(s) == n, f\"lcs({a!r}, {b!r}) should have length {n}, got {s!r}\"\n    assert is_subseq(s, a) and is_subseq(s, b), f\"{s!r} is not a subsequence of both {a!r} and {b!r}\"\n"
    },
    {
     "name": "Two DNA strands",
     "code": "def is_subseq(s, t):\n    it = iter(t)\n    return all(ch in it for ch in s)\ns1 = \"ACCGGTCGAGTGCGCGGAAGCCGGCCGAA\"\ns2 = \"GTCGTTCGGAATGCCGTTGCTCTGTAAA\"\nassert lcs_length(s1, s2) == 20, f\"The LCS of these strands has length 20, got {lcs_length(s1, s2)}\"\ns = lcs(s1, s2)\nassert len(s) == 20 and is_subseq(s, s1) and is_subseq(s, s2), f\"lcs returned {s!r}, which is not a common subsequence of length 20\"\n"
    }
   ],
   "hints": [
    "Inside the double loop: `if a[i-1] == b[j-1]: T[i][j] = T[i-1][j-1] + 1` else `T[i][j] = max(T[i-1][j], T[i][j-1])`.",
    "For `lcs`, build the same table, then set `i, j = m, n` and loop `while i > 0 and j > 0`: on a match append `a[i-1]` and decrease both; otherwise decrease `i` if `T[i-1][j] >= T[i][j-1]`, else decrease `j`.",
    "The characters come out backwards: return `\"\".join(reversed(chars))`."
   ],
   "solution": "def _table(a, b):\n    m, n = len(a), len(b)\n    T = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if a[i - 1] == b[j - 1]:\n                T[i][j] = T[i - 1][j - 1] + 1\n            else:\n                T[i][j] = max(T[i - 1][j], T[i][j - 1])\n    return T\n\n\ndef lcs_length(a, b):\n    \"\"\"Length of a longest common subsequence of a and b.\"\"\"\n    return _table(a, b)[len(a)][len(b)]\n\n\ndef lcs(a, b):\n    \"\"\"One longest common subsequence of a and b.\"\"\"\n    T = _table(a, b)\n    i, j = len(a), len(b)\n    chars = []\n    while i > 0 and j > 0:\n        if a[i - 1] == b[j - 1]:\n            chars.append(a[i - 1])\n            i -= 1\n            j -= 1\n        elif T[i - 1][j] >= T[i][j - 1]:\n            i -= 1\n        else:\n            j -= 1\n    return \"\".join(reversed(chars))\n",
   "packages": []
  },
  {
   "id": "py-dsa-13",
   "track": "py-dsa",
   "title": "Depth-first search and connected components",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "DFS",
    "graphs",
    "adjacency list",
    "connected components",
    "explicit stack"
   ],
   "theory": "### Exploring a graph deeply\nA graph has **vertices** joined by **edges**. Store it as an **adjacency list**: for each vertex, the list of its neighbours.\n\n```python\nn, edges = 5, [(0, 1), (1, 2), (3, 4)]\nadj = [[] for _ in range(n)]\nfor u, v in edges:          # undirected: add both directions\n    adj[u].append(v)\n    adj[v].append(u)\n```\n\n**Depth-first search (DFS)** follows one path as far as possible before backtracking. With an explicit stack it looks just like BFS, but uses `pop()` (newest first) instead of `popleft()`:\n\n```python\ndef reachable(adj, start):\n    seen = {start}\n    stack = [start]\n    while stack:\n        u = stack.pop()\n        for v in adj[u]:\n            if v not in seen:\n                seen.add(v)\n                stack.append(v)\n    return seen\n```\n\nA **connected component** is a maximal group of vertices that can reach each other. To find all of them, loop over the vertices and start a new DFS from each one not yet seen. The same works on grids, where each cell is a vertex: this counts islands, cell colonies in a microscope image, or clusters in percolation. A recursive DFS is shorter, but Python's recursion limit (about 1000) breaks it on big inputs; the explicit stack has no such limit.",
   "task": "### Task\n1. `components(n, edges)`: the vertices are `0 .. n-1` and `edges` is a list of undirected pairs. Return the connected components as a list of lists: each component sorted, and the components sorted by their smallest vertex. `components(5, [(0, 1), (1, 2), (3, 4)])` → `[[0, 1, 2], [3, 4]]`.\n2. `count_islands(grid)`: `grid` is a list of equal-length strings where `'#'` is land and `'.'` is water. Cells are connected up, down, left and right (not diagonally). Return the number of islands. Use an explicit stack: one test has a single island 5000 cells long.",
   "starter": "def components(n, edges):\n    \"\"\"Connected components of an undirected graph on vertices 0..n-1.\"\"\"\n    adj = [[] for _ in range(n)]\n    # TODO: fill adj, then run a DFS from every unvisited vertex\n    return []\n\n\ndef count_islands(grid):\n    \"\"\"Number of 4-connected islands of '#' in the grid.\"\"\"\n    return 0\n",
   "tests": [
    {
     "name": "components of a small graph",
     "code": "got = components(5, [(0, 1), (1, 2), (3, 4)])\nassert got == [[0, 1, 2], [3, 4]], f\"Expected [[0, 1, 2], [3, 4]], got {got}\"\n"
    },
    {
     "name": "Isolated vertices, loops and repeated edges",
     "code": "got = components(6, [(4, 2), (2, 2), (4, 2), (5, 0)])\nassert got == [[0, 5], [1], [2, 4], [3]], f\"Expected [[0, 5], [1], [2, 4], [3]], got {got}\"\nassert components(3, []) == [[0], [1], [2]], \"with no edges every vertex is its own component\"\nassert components(0, []) == [], \"components(0, []) should be []\"\n"
    },
    {
     "name": "A long chain is one component",
     "code": "n = 5000\ngot = components(n, [(i, i + 1) for i in range(n - 1)])\nassert len(got) == 1 and got[0] == list(range(n)), \"a path through all 5000 vertices is a single component\"\n"
    },
    {
     "name": "count_islands on small maps",
     "code": "g = [\"##..#\",\n     \"#...#\",\n     \"..#..\",\n     \".....\",\n     \"##.##\"]\ngot = count_islands(g)\nassert got == 5, f\"Expected 5 islands, got {got}\"\nassert count_islands([\"#.#\", \".#.\", \"#.#\"]) == 5, \"diagonal neighbours are not connected\"\nassert count_islands([\"...\", \"...\"]) == 0, \"no land means no islands\"\nassert count_islands([]) == 0, \"an empty grid has no islands\"\n"
    },
    {
     "name": "One island 5000 cells long",
     "code": "got = count_islands([\"#\" * 5000])\nassert got == 1, f\"A single strip of land is 1 island, got {got}\"\n"
    },
    {
     "name": "A 100 x 100 checkerboard",
     "code": "g = [\"\".join(\"#\" if (r + c) % 2 == 0 else \".\" for c in range(100)) for r in range(100)]\ngot = count_islands(g)\nassert got == 5000, f\"Every land cell of a checkerboard is its own island: expected 5000, got {got}\"\n"
    }
   ],
   "hints": [
    "Fill the adjacency list as in the theory. Keep `seen = [False] * n`; for each vertex `s` not yet seen, run the stack-based DFS from `s`, collect what it visits, sort it and add it to the result.",
    "Because you start DFS runs from vertices in increasing order, the components already come out sorted by their smallest vertex.",
    "For islands, every unvisited `'#'` cell starts a new island (count += 1); a DFS from it marks the whole island visited. Neighbours are `(r+1, c), (r-1, c), (r, c+1), (r, c-1)` that lie inside the grid."
   ],
   "solution": "def components(n, edges):\n    \"\"\"Connected components of an undirected graph on vertices 0..n-1.\"\"\"\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    seen = [False] * n\n    result = []\n    for s in range(n):\n        if seen[s]:\n            continue\n        seen[s] = True\n        stack, comp = [s], []\n        while stack:\n            u = stack.pop()\n            comp.append(u)\n            for v in adj[u]:\n                if not seen[v]:\n                    seen[v] = True\n                    stack.append(v)\n        result.append(sorted(comp))\n    return result\n\n\ndef count_islands(grid):\n    \"\"\"Number of 4-connected islands of '#' in the grid.\"\"\"\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = set()\n    islands = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] != \"#\" or (r, c) in seen:\n                continue\n            islands += 1\n            seen.add((r, c))\n            stack = [(r, c)]\n            while stack:\n                y, x = stack.pop()\n                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):\n                    if 0 <= ny < rows and 0 <= nx < cols and grid[ny][nx] == \"#\" and (ny, nx) not in seen:\n                        seen.add((ny, nx))\n                        stack.append((ny, nx))\n    return islands\n",
   "packages": []
  },
  {
   "id": "py-dsa-14",
   "track": "py-dsa",
   "title": "Greedy algorithms: scheduling talks",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "greedy",
    "interval scheduling",
    "sorting by key",
    "sweep line"
   ],
   "theory": "### Take the best-looking choice, never look back\nA **greedy** algorithm builds a solution step by step, always making the choice that looks best right now. It is fast and simple, but only correct when you can prove the local choice never hurts.\n\n**Interval scheduling.** An IISc symposium has many talks, each a `(start, end)` pair, and you want to attend as many as possible without overlaps. Which talk should you pick first?\n\n- the shortest? Fails for `(1, 5), (4, 7), (6, 10)`: the short middle talk blocks both others.\n- the earliest start? Fails for `(0, 10), (1, 2), (3, 4)`.\n- the **earliest finish**: correct! Finishing first leaves the most time for everything else. If some optimal plan starts with a different talk, swapping in the earliest-finishing one keeps it valid (an \"exchange argument\").\n\n```python\ntalks.sort(key=lambda t: t[1])     # sort by end time\n```\n\n**How many lecture halls?** Sort all start and end times and sweep through them, adding 1 at each start and subtracting 1 at each end. The largest running total is the answer. When a talk ends exactly as another starts, process the end first so they can share a hall.",
   "task": "### Task\nTalks are `(start, end)` tuples with `start < end`. A talk ending at time t does **not** overlap one starting at t.\n\n1. `schedule(talks)` returns a largest possible list of non-overlapping talks, using the earliest-finish greedy rule, in the order chosen (increasing end time).\n2. `min_halls(talks)` returns the minimum number of halls needed to hold **all** the talks without overlaps in the same hall.\n\nExample: for `[(9, 10), (9.5, 11), (10, 11)]`, `schedule` → `[(9, 10), (10, 11)]` and `min_halls` → `2`.",
   "starter": "def schedule(talks):\n    \"\"\"Maximum set of non-overlapping talks, chosen by earliest finish.\"\"\"\n    chosen = []\n    for talk in sorted(talks):      # sorted by start time: is that right?\n        if not chosen or talk[0] >= chosen[-1][1]:\n            chosen.append(talk)\n    return chosen\n\n\ndef min_halls(talks):\n    \"\"\"Minimum number of halls needed to hold all the talks.\"\"\"\n    return 1\n",
   "tests": [
    {
     "name": "schedule picks the maximum number of talks",
     "code": "def valid(plan, talks):\n    return all(t in talks for t in plan) and all(plan[k][1] <= plan[k + 1][0] for k in range(len(plan) - 1))\ncases = [\n    ([(9, 10), (9.5, 11), (10, 11)], 2),\n    ([(9, 10), (9.5, 11), (10, 11), (10.5, 12), (11, 12.5), (12, 13)], 3),\n    ([(1, 5), (4, 7), (6, 10)], 2),\n    ([(0, 10), (1, 2), (3, 4)], 2),\n]\nfor talks, best in cases:\n    plan = schedule(list(talks))\n    assert valid(plan, talks), f\"schedule({talks}) returned overlapping or unknown talks: {plan}\"\n    assert len(plan) == best, f\"schedule({talks}) should choose {best} talks, got {len(plan)}: {plan}\"\n"
    },
    {
     "name": "schedule returns talks by increasing end time",
     "code": "plan = schedule([(5, 6), (1, 3), (3, 5), (0, 7)])\nassert plan == [(1, 3), (3, 5), (5, 6)], f\"Expected [(1, 3), (3, 5), (5, 6)], got {plan}\"\nassert schedule([]) == [], \"schedule([]) should be []\"\n"
    },
    {
     "name": "min_halls small cases",
     "code": "for talks, want in [([(9, 10), (9.5, 11), (10, 11)], 2), ([(1, 2), (2, 3), (3, 4)], 1), ([(1, 10), (2, 9), (3, 8), (4, 7)], 4), ([], 0)]:\n    got = min_halls(list(talks))\n    assert got == want, f\"min_halls({talks}) should be {want}, got {got}\"\n"
    },
    {
     "name": "min_halls on a busy day",
     "code": "talks = [(9, 12), (9, 10), (10, 11), (11, 12), (9.5, 10.5), (10.5, 13), (12, 14), (13, 14)]\ngot = min_halls(talks)\nassert got == 3, f\"min_halls for this day should be 3, got {got}\"\n"
    }
   ],
   "hints": [
    "Sort with `sorted(talks, key=lambda t: (t[1], t[0]))` so the earliest-finishing talk comes first; then keep a talk if it starts at or after the end of the last chosen talk.",
    "For `min_halls`, make a list of events `(start, +1)` and `(end, -1)`. Sorting tuples puts `(t, -1)` before `(t, +1)`, so ends at time t are processed before starts at time t. Track the running total and its maximum."
   ],
   "solution": "def schedule(talks):\n    \"\"\"Maximum set of non-overlapping talks, chosen by earliest finish.\"\"\"\n    chosen = []\n    for talk in sorted(talks, key=lambda t: (t[1], t[0])):\n        if not chosen or talk[0] >= chosen[-1][1]:\n            chosen.append(talk)\n    return chosen\n\n\ndef min_halls(talks):\n    \"\"\"Minimum number of halls needed to hold all the talks.\"\"\"\n    events = []\n    for start, end in talks:\n        events.append((start, 1))\n        events.append((end, -1))\n    events.sort()\n    current = best = 0\n    for _, change in events:\n        current += change\n        best = max(best, current)\n    return best\n",
   "packages": []
  },
  {
   "id": "py-dsa-15",
   "track": "py-dsa",
   "title": "Complexity: making slow code fast",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "Big-O",
    "time complexity",
    "hidden costs",
    "sets vs lists"
   ],
   "theory": "### How does the running time grow?\n**Big-O** notation describes how the work grows with the input size n, ignoring constant factors:\n\n- O(1): dict/set lookup, `lst[i]`, `lst.append(x)`\n- O(log n): binary search\n- O(n): one pass over the data, `x in lst`, `lst.count(x)`, `lst[a:b]` (a copy)\n- O(n log n): `sorted`, merge sort\n- O(n²): a loop inside a loop over the same data\n- O(2ⁿ): trying every subset\n\nA rough rule: pure Python manages about 10⁷ simple steps per second (fewer in a browser). With n = 100 000, an O(n) loop is instant, but O(n²) means 10¹⁰ steps, hours of waiting.\n\n**Hidden loops** are the usual culprit. This looks like one loop but is O(n²), because `x in seen` scans a list:\n\n```python\nseen = []\nfor x in data:\n    if x in seen:        # O(n) scan each time\n        ...\n    seen.append(x)\n```\n\nChanging `seen` to a `set` makes each check O(1) and the whole loop O(n). Other traps: `lst.pop(0)` and `lst.insert(0, x)` (use `collections.deque`), and building strings with `+=` in a loop (use `\"\".join`).",
   "task": "### Task\nThe starter contains two **correct but O(n²)** functions. Rewrite them to run in O(n):\n\n1. `has_duplicates(items)` → `True` if any value occurs more than once.\n2. `count_common(a, b)` → how many elements of list `a` also occur somewhere in list `b` (repeats in `a` count each time). `count_common([1, 2, 2, 5], [2, 3, 5])` → `3`.\n\nThe tests use lists of 3000 items that count how many elements your code reads; an O(n²) solution reads millions and fails.",
   "starter": "def has_duplicates(items):\n    \"\"\"True if some value appears more than once (currently O(n²)).\"\"\"\n    for i in range(len(items)):\n        for j in range(i + 1, len(items)):\n            if items[i] == items[j]:\n                return True\n    return False\n\n\ndef count_common(a, b):\n    \"\"\"Number of elements of a that also occur in b (currently O(n²)).\"\"\"\n    total = 0\n    for x in a:\n        if x in b:\n            total += 1\n    return total\n",
   "tests": [
    {
     "name": "has_duplicates is correct",
     "code": "for items, want in [([1, 2, 3], False), ([1, 2, 1], True), ([], False), ([\"UM\", \"UP\", \"UC\", \"UM\"], True), ([7], False)]:\n    got = has_duplicates(items)\n    assert got == want, f\"has_duplicates({items}) should be {want}, got {got}\"\n"
    },
    {
     "name": "count_common is correct",
     "code": "for a, b, want in [([1, 2, 2, 5], [2, 3, 5], 3), ([], [1], 0), ([1, 2], [], 0), ([\"A\", \"C\", \"G\"], [\"G\", \"A\", \"T\"], 2)]:\n    got = count_common(a, b)\n    assert got == want, f\"count_common({a}, {b}) should be {want}, got {got}\"\n"
    },
    {
     "name": "has_duplicates is O(n)",
     "code": "class Probe:\n    \"\"\"A list stand-in that counts element reads (iteration, indexing, slicing, in).\"\"\"\n    def __init__(self, data, budget):\n        self.data, self.budget = list(data), budget\n    def _spend(self, k=1):\n        self.budget[\"used\"] += k\n        if self.budget[\"used\"] > self.budget[\"limit\"]:\n            raise AssertionError(\n                f\"Your function read more than {self.budget['limit']:,} list elements for an input of \"\n                f\"{self.budget['n']:,} items, so it is probably O(n²). Use a set to remember what you have seen.\")\n    def __len__(self):\n        return len(self.data)\n    def __iter__(self):\n        for x in self.data:\n            self._spend()\n            yield x\n    def __getitem__(self, i):\n        if isinstance(i, slice):\n            part = self.data[i]\n            self._spend(len(part))\n            return Probe(part, self.budget)\n        self._spend()\n        return self.data[i]\n    def __contains__(self, x):\n        return any(y == x for y in self)\n    def count(self, x):\n        return sum(1 for y in self if y == x)\n    def index(self, x):\n        for i, y in enumerate(self):\n            if y == x:\n                return i\n        raise ValueError(f\"{x} is not in list\")\n\ndef probe(data, factor=10):\n    budget = {\"used\": 0, \"n\": len(data), \"limit\": factor * max(len(data), 1)}\n    return Probe(data, budget)\n\nn = 3000\ndata = list(range(n)) + [n - 1]        # the only repeat is at the very end\ngot = has_duplicates(probe(data))\nassert got is True, \"the last element repeats the one before it\"\ngot = has_duplicates(probe(list(range(n))))\nassert got is False, \"these 3000 numbers are all different\"\n"
    },
    {
     "name": "count_common is O(n)",
     "code": "class Probe:\n    \"\"\"A list stand-in that counts element reads (iteration, indexing, slicing, in).\"\"\"\n    def __init__(self, data, budget):\n        self.data, self.budget = list(data), budget\n    def _spend(self, k=1):\n        self.budget[\"used\"] += k\n        if self.budget[\"used\"] > self.budget[\"limit\"]:\n            raise AssertionError(\n                f\"Your function read more than {self.budget['limit']:,} list elements for an input of \"\n                f\"{self.budget['n']:,} items, so it is probably O(n²). Use a set to remember what you have seen.\")\n    def __len__(self):\n        return len(self.data)\n    def __iter__(self):\n        for x in self.data:\n            self._spend()\n            yield x\n    def __getitem__(self, i):\n        if isinstance(i, slice):\n            part = self.data[i]\n            self._spend(len(part))\n            return Probe(part, self.budget)\n        self._spend()\n        return self.data[i]\n    def __contains__(self, x):\n        return any(y == x for y in self)\n    def count(self, x):\n        return sum(1 for y in self if y == x)\n    def index(self, x):\n        for i, y in enumerate(self):\n            if y == x:\n                return i\n        raise ValueError(f\"{x} is not in list\")\n\ndef probe(data, factor=10):\n    budget = {\"used\": 0, \"n\": len(data), \"limit\": factor * max(len(data), 1)}\n    return Probe(data, budget)\n\nn = 3000\na = list(range(0, 2 * n, 2))           # even numbers\nb = list(range(0, 3 * n, 3))           # multiples of 3\ngot = count_common(probe(a), probe(b))\nwant = len(set(a) & set(b))\nassert got == want, f\"count_common should be {want}, got {got}\"\n"
    }
   ],
   "hints": [
    "A set answers `x in s` in O(1). For duplicates, add items to a set as you go and return `True` as soon as one is already there (or compare `len(set(items))` with `len(items)`).",
    "For `count_common`, convert `b` to a set **once**, before the loop: `bset = set(b)`. Then loop over `a` and test `x in bset`."
   ],
   "solution": "def has_duplicates(items):\n    \"\"\"True if some value appears more than once.\"\"\"\n    seen = set()\n    for x in items:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False\n\n\ndef count_common(a, b):\n    \"\"\"Number of elements of a that also occur in b.\"\"\"\n    bset = set(b)\n    return sum(1 for x in a if x in bset)\n",
   "packages": []
  },
  {
   "id": "py-sci-01",
   "track": "py-sci",
   "title": "NumPy array basics",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "ndarray",
    "dtype",
    "elementwise arithmetic",
    "boolean masks",
    "indexing"
   ],
   "theory": "### Arrays instead of lists\nA NumPy array holds numbers of one type in a compact block of memory. Arithmetic on an array acts on **every element at once**:\n\n```python\nimport numpy as np\n\ntemps = np.array([24.5, 27.1, 29.8, 31.2, 28.4])   # Bengaluru, °C\nprint(temps.shape, temps.dtype)     # (5,) float64\nprint(temps + 273.15)               # whole array converted to kelvin\nprint(temps.mean(), temps.max())    # 28.2 31.2\nprint(temps[1:3])                   # [27.1 29.8]\n\nhot = temps > 28                    # boolean mask: [F F T T T]\nprint(temps[hot])                   # [29.8 31.2 28.4]\nprint(np.flatnonzero(hot))          # indices of True: [2 3 4]\n\nx = np.linspace(0, 1, 5)            # [0.   0.25 0.5  0.75 1.  ]\nz = np.zeros(3); k = np.arange(4)   # [0. 0. 0.] and [0 1 2 3]\n```\n\n- `np.asarray(values, dtype=float)` turns a list (or an array) into a float array.\n- Comparisons give boolean arrays; use them to select elements.\n- `a.min()`, `a.max()`, `a.sum()`, `a.mean()` reduce an array to a single number.",
   "task": "### Task\nAll three functions accept a list or a NumPy array and must return NumPy arrays.\n\n1. `to_kelvin(temps_c)` → the temperatures plus 273.15, as a float array.\n2. `hot_days(temps, threshold)` → an array of the **indices** of days whose temperature is strictly above `threshold`.\n3. `min_max_scale(x)` → (x − min) / (max − min), which maps the values onto [0, 1]. If all values are equal, return an array of zeros of the same length.\n\nExample: `hot_days([24.5, 27.1, 29.8, 31.2, 28.4], 28)` → `array([2, 3, 4])`.",
   "starter": "import numpy as np\n\n\ndef to_kelvin(temps_c):\n    \"\"\"Temperatures in kelvin as a float NumPy array.\"\"\"\n    return temps_c\n\n\ndef hot_days(temps, threshold):\n    \"\"\"Indices of the days hotter than threshold.\"\"\"\n    return np.array([])\n\n\ndef min_max_scale(x):\n    \"\"\"Rescale x linearly onto [0, 1].\"\"\"\n    x = np.asarray(x, dtype=float)\n    return x\n",
   "tests": [
    {
     "name": "to_kelvin returns a float array",
     "code": "import numpy as np\ngot = to_kelvin([0, 25, -273.15])\nassert isinstance(got, np.ndarray), f\"to_kelvin should return a NumPy array, got {type(got).__name__}\"\nassert approx(got, np.array([273.15, 298.15, 0.0])), f\"to_kelvin([0, 25, -273.15]) gave {got}\"\n"
    },
    {
     "name": "hot_days finds the right indices",
     "code": "import numpy as np\nweek = [24.5, 27.1, 29.8, 31.2, 28.4, 26.0, 28.0]\ngot = hot_days(week, 28)\nassert isinstance(got, np.ndarray), f\"hot_days should return a NumPy array, got {type(got).__name__}\"\nassert list(got) == [2, 3, 4], f\"hot_days(week, 28) should be [2, 3, 4] (28.0 is not above 28), got {list(got)}\"\n"
    },
    {
     "name": "hot_days with no hot days",
     "code": "got = hot_days([20.0, 21.5], 35)\nassert len(got) == 0, f\"no day is above 35, expected an empty array, got {got}\"\n"
    },
    {
     "name": "min_max_scale",
     "code": "import numpy as np\ngot = min_max_scale([10, 15, 20, 30])\nassert isinstance(got, np.ndarray), \"min_max_scale should return a NumPy array\"\nassert approx(got, np.array([0.0, 0.25, 0.5, 1.0])), f\"min_max_scale([10, 15, 20, 30]) should be [0, 0.25, 0.5, 1], got {got}\"\n"
    },
    {
     "name": "min_max_scale of constant data",
     "code": "import numpy as np\ngot = min_max_scale([4.2, 4.2, 4.2])\nassert approx(np.asarray(got, dtype=float), np.zeros(3)), f\"constant data should scale to zeros, got {got}\"\n"
    }
   ],
   "hints": [
    "Start each function with `a = np.asarray(values, dtype=float)`; then `a + 273.15` is the kelvin array.",
    "`np.flatnonzero(a > threshold)` returns the indices where the condition is true.",
    "In `min_max_scale`, compute `lo, hi = x.min(), x.max()`; if `hi == lo` return `np.zeros(len(x))`."
   ],
   "solution": "import numpy as np\n\n\ndef to_kelvin(temps_c):\n    \"\"\"Temperatures in kelvin as a float NumPy array.\"\"\"\n    return np.asarray(temps_c, dtype=float) + 273.15\n\n\ndef hot_days(temps, threshold):\n    \"\"\"Indices of the days hotter than threshold.\"\"\"\n    a = np.asarray(temps, dtype=float)\n    return np.flatnonzero(a > threshold)\n\n\ndef min_max_scale(x):\n    \"\"\"Rescale x linearly onto [0, 1].\"\"\"\n    x = np.asarray(x, dtype=float)\n    lo, hi = x.min(), x.max()\n    if hi == lo:\n        return np.zeros(len(x))\n    return (x - lo) / (hi - lo)\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-02",
   "track": "py-sci",
   "title": "Vectorisation and broadcasting",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "vectorisation",
    "broadcasting",
    "axis",
    "np.newaxis"
   ],
   "theory": "### Let NumPy do the looping\nA Python loop handles one number per step; a NumPy operation runs a fast compiled loop over the whole array. Replacing loops with array expressions (**vectorisation**) is often 10–100× faster and shorter.\n\n**Broadcasting** lets arrays of different shapes combine: dimensions of size 1 are stretched to match.\n\n```python\nimport numpy as np\n\na = np.array([1.0, 2.0, 3.0])        # shape (3,)\ncol = a[:, np.newaxis]               # shape (3, 1)\nprint(col - a)                       # shape (3, 3): every pair a[i] - a[j]\n\nX = np.array([[1.0, 10.0],\n              [2.0, 20.0],\n              [3.0, 30.0]])           # 3 samples, 2 features\nprint(X.mean(axis=0))                # column means: [ 2. 20.]\nprint(X - X.mean(axis=0))            # (3, 2) minus (2,) works row by row\n```\n\n- `axis=0` reduces **down the rows** (one result per column); `axis=1` reduces across each row.\n- `P[:, None, :] - P[None, :, :]` turns N points of shape (N, d) into all N × N difference vectors, shape (N, N, d).\n- `np.sqrt((D ** 2).sum(axis=-1))` then gives the distances.",
   "task": "### Task\nWithout Python loops:\n\n1. `pairwise_distances(points)`: `points` has shape (N, d). Return the (N, N) array whose entry [i, j] is the Euclidean distance between points i and j.\n2. `standardize(X)`: `X` has shape (N, d). Return the array with each **column** shifted to mean 0 and scaled to standard deviation 1 (use `np.std` with its default `ddof=0`).\n\nExample: for points (0, 0), (3, 4), (6, 8) the distance matrix is `[[0, 5, 10], [5, 0, 5], [10, 5, 0]]`.",
   "starter": "import numpy as np\n\n\ndef pairwise_distances(points):\n    \"\"\"(N, N) matrix of Euclidean distances between the rows of points.\"\"\"\n    P = np.asarray(points, dtype=float)\n    return np.zeros((len(P), len(P)))\n\n\ndef standardize(X):\n    \"\"\"Scale each column of X to mean 0 and standard deviation 1.\"\"\"\n    X = np.asarray(X, dtype=float)\n    return X\n",
   "tests": [
    {
     "name": "Distances on a line of 2-D points",
     "code": "import numpy as np\ngot = pairwise_distances([[0, 0], [3, 4], [6, 8]])\nwant = np.array([[0, 5, 10], [5, 0, 5], [10, 5, 0]], dtype=float)\nassert approx(got, want), f\"Expected {want.tolist()}, got {np.asarray(got).tolist()}\"\n"
    },
    {
     "name": "3-D points and a single point",
     "code": "import numpy as np\ngot = pairwise_distances([[1, 2, 3], [1, 2, 3], [2, 4, 5]])\nwant = np.array([[0, 0, 3], [0, 0, 3], [3, 3, 0]], dtype=float)\nassert approx(got, want), f\"Expected {want.tolist()}, got {np.asarray(got).tolist()}\"\ngot = pairwise_distances([[7, 7]])\nassert approx(got, np.zeros((1, 1))), f\"one point gives [[0.]], got {got}\"\n"
    },
    {
     "name": "200 random points",
     "code": "import numpy as np\nrng = np.random.default_rng(0)\nP = rng.normal(size=(200, 3))\nsq = (P ** 2).sum(axis=1)\nwant = np.sqrt(np.maximum(sq[:, None] + sq[None, :] - 2 * P @ P.T, 0))\ngot = pairwise_distances(P)\nassert np.shape(got) == (200, 200), f\"Expected shape (200, 200), got {np.shape(got)}\"\nassert approx(got, want, tol=1e-6), \"Distances for 200 random points are wrong\"\n"
    },
    {
     "name": "standardize a small table",
     "code": "import numpy as np\ngot = standardize([[1, 10], [2, 20], [3, 30]])\ns = np.sqrt(1.5)\nwant = np.array([[-s, -s], [0, 0], [s, s]])\nassert approx(got, want), f\"Expected {want.round(4).tolist()}, got {np.asarray(got).round(4).tolist()}\"\n"
    },
    {
     "name": "standardized columns have mean 0 and std 1",
     "code": "import numpy as np\nrng = np.random.default_rng(1)\nX = rng.normal(loc=[5, -3, 100], scale=[2, 0.1, 30], size=(500, 3))\nZ = np.asarray(standardize(X))\nassert Z.shape == (500, 3), f\"standardize should keep the shape (500, 3), got {Z.shape}\"\nassert approx(Z.mean(axis=0), np.zeros(3), tol=1e-9), f\"column means should be 0, got {Z.mean(axis=0)}\"\nassert approx(Z.std(axis=0), np.ones(3), tol=1e-9), f\"column stds should be 1, got {Z.std(axis=0)}\"\n"
    }
   ],
   "hints": [
    "`D = P[:, None, :] - P[None, :, :]` has shape (N, N, d): all difference vectors at once.",
    "`np.sqrt((D ** 2).sum(axis=-1))` sums over the last axis (the coordinates) and gives the (N, N) distances.",
    "`standardize` is one line: `(X - X.mean(axis=0)) / X.std(axis=0)`."
   ],
   "solution": "import numpy as np\n\n\ndef pairwise_distances(points):\n    \"\"\"(N, N) matrix of Euclidean distances between the rows of points.\"\"\"\n    P = np.asarray(points, dtype=float)\n    D = P[:, None, :] - P[None, :, :]\n    return np.sqrt((D ** 2).sum(axis=-1))\n\n\ndef standardize(X):\n    \"\"\"Scale each column of X to mean 0 and standard deviation 1.\"\"\"\n    X = np.asarray(X, dtype=float)\n    return (X - X.mean(axis=0)) / X.std(axis=0)\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-03",
   "track": "py-sci",
   "title": "Solving linear systems",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "np.linalg.solve",
    "matrix multiplication",
    "singular matrices",
    "Vandermonde matrix"
   ],
   "theory": "### A x = b\nCircuits (Kirchhoff's laws), chemical balances and curve fitting all lead to systems of linear equations. Write them as a matrix equation and let NumPy solve it:\n\n```python\nimport numpy as np\n\n# 2x + y = 5\n#  x - 3y = -1\nA = np.array([[2.0, 1.0],\n              [1.0, -3.0]])\nb = np.array([5.0, -1.0])\nx = np.linalg.solve(A, b)       # array([2., 1.])\nprint(np.allclose(A @ x, b))    # True: always check the residual\n```\n\n- `@` is matrix multiplication; `*` multiplies element by element.\n- Use `np.linalg.solve(A, b)`, not `np.linalg.inv(A) @ b`: it is faster and more accurate.\n- If A is **singular** (one equation is a combination of the others), there is no unique solution. Check before solving: `np.linalg.matrix_rank(A) < A.shape[0]` means singular. Don't rely on an error alone: on your laptop `solve` raises `np.linalg.LinAlgError`, but some NumPy builds (including the one running in this app) quietly return `nan` values instead.\n\n**A curve through points.** A parabola y = a x² + b x + c through three points gives one equation per point, a·x² + b·x + c = y. The matrix has rows `[x**2, x, 1]` (a Vandermonde matrix), and solving gives the coefficients.",
   "task": "### Task\n1. `solve_system(A, b)` returns the solution `x` of A x = b as a NumPy array, or `None` if `A` is singular.\n2. `quadratic_through(points)` takes three `(x, y)` points with different x values and returns the coefficients `(a, b, c)` of the parabola y = a x² + b x + c through them, as a NumPy array.\n\nExample: `quadratic_through([(0, 1), (1, 0), (2, 1)])` → `array([ 1., -2.,  1.])`, i.e. y = x² − 2x + 1.",
   "starter": "import numpy as np\n\n\ndef solve_system(A, b):\n    \"\"\"Solution of A x = b, or None if A is singular.\"\"\"\n    return None\n\n\ndef quadratic_through(points):\n    \"\"\"Coefficients (a, b, c) of y = a x² + b x + c through three points.\"\"\"\n    return np.zeros(3)\n",
   "tests": [
    {
     "name": "A 2 x 2 system",
     "code": "import numpy as np\nx = solve_system([[2, 1], [1, -3]], [5, -1])\nassert x is not None, \"solve_system returned None for a solvable system\"\nassert approx(np.asarray(x, dtype=float), np.array([2.0, 1.0])), f\"Expected [2, 1], got {x}\"\n"
    },
    {
     "name": "A 3 x 3 circuit: the residual is zero",
     "code": "import numpy as np\nA = np.array([[4.0, -1, 0], [-1, 4, -1], [0, -1, 4]])\nb = np.array([15.0, 10, 10])\nx = solve_system(A, b)\nassert x is not None, \"solve_system returned None for a solvable system\"\nassert approx(A @ np.asarray(x, dtype=float), b), f\"A @ x should equal b, got {A @ np.asarray(x, dtype=float)}\"\n"
    },
    {
     "name": "Singular systems give None",
     "code": "for A, b in [([[1, 2], [2, 4]], [3, 6]), ([[1, 0, 0], [0, 1, 0], [0, 0, 0]], [1, 2, 3])]:\n    got = solve_system(A, b)\n    assert got is None, f\"solve_system({A}, {b}) should be None (the matrix is singular), got {got}\"\n"
    },
    {
     "name": "Parabola through three points",
     "code": "import numpy as np\ngot = quadratic_through([(0, 1), (1, 0), (2, 1)])\nassert approx(np.asarray(got, dtype=float), np.array([1.0, -2.0, 1.0])), f\"Expected [1, -2, 1], got {got}\"\ngot = quadratic_through([(-1, 4), (0, 1), (2, 7)])\nassert approx(np.asarray(got, dtype=float), np.array([2.0, -1.0, 1.0])), f\"Expected [2, -1, 1], got {got}\"\n"
    },
    {
     "name": "A straight line is a parabola with a = 0",
     "code": "import numpy as np\ngot = quadratic_through([(1, 3), (2, 5), (4, 9)])\nassert approx(np.asarray(got, dtype=float), np.array([0.0, 2.0, 1.0])), f\"Points on y = 2x + 1 should give [0, 2, 1], got {got}\"\n"
    }
   ],
   "hints": [
    "`solve_system`: convert with `A = np.asarray(A, dtype=float)` (same for `b`), return `None` if `np.linalg.matrix_rank(A) < A.shape[0]`, otherwise return `np.linalg.solve(A, b)`.",
    "`quadratic_through`: build `M = np.array([[x * x, x, 1.0] for x, y in points])` and `ys = np.array([y for x, y in points], dtype=float)`, then solve `M @ coeffs = ys`."
   ],
   "solution": "import numpy as np\n\n\ndef solve_system(A, b):\n    \"\"\"Solution of A x = b, or None if A is singular.\"\"\"\n    A = np.asarray(A, dtype=float)\n    b = np.asarray(b, dtype=float)\n    if np.linalg.matrix_rank(A) < A.shape[0]:   # singular: no unique solution\n        return None\n    try:\n        return np.linalg.solve(A, b)\n    except np.linalg.LinAlgError:               # extra safety on builds that raise\n        return None\n\n\ndef quadratic_through(points):\n    \"\"\"Coefficients (a, b, c) of y = a x² + b x + c through three points.\"\"\"\n    M = np.array([[x * x, x, 1.0] for x, y in points], dtype=float)\n    ys = np.array([y for x, y in points], dtype=float)\n    return np.linalg.solve(M, ys)\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-04",
   "track": "py-sci",
   "title": "Descriptive statistics",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "mean",
    "median",
    "standard deviation",
    "correlation",
    "outliers"
   ],
   "theory": "### Summarising data\n- **mean** x̄ = Σx / n; the **median** is the middle value of the sorted data and is not pulled around by extreme values.\n- **standard deviation** measures spread. The **sample** version divides by n − 1: s = √(Σ(x − x̄)² / (n − 1)). In NumPy that is `np.std(x, ddof=1)`; the default `ddof=0` divides by n.\n- **Pearson correlation** r = Σ(x − x̄)(y − ȳ) / √(Σ(x − x̄)² · Σ(y − ȳ)²) lies between −1 and 1 and measures how well a straight line describes the relation.\n- A simple **outlier** rule flags values more than z standard deviations from the mean.\n\n```python\nimport numpy as np\n\nrain = np.array([0, 2, 1, 0, 3, 85, 2, 1, 0, 4.0])   # mm per day\nprint(rain.mean(), np.median(rain))     # 9.8 1.5\ns = rain.std(ddof=1)\nprint(rain[np.abs(rain - rain.mean()) > 2 * s])      # [85.]\n```\n\nThe mean (9.8 mm) is misleading here: on a typical day it barely rained. Always look at the median and the spread too.",
   "task": "### Task\n1. `describe(data)` returns a dict with keys `\"mean\"`, `\"median\"`, `\"std\"` (sample standard deviation, ddof = 1), `\"min\"` and `\"max\"`.\n2. `pearson_r(x, y)` returns the Pearson correlation coefficient, computed from the formula above.\n3. `outliers(data, z=2.0)` returns a NumPy array of the values whose distance from the mean is greater than `z` sample standard deviations, in their original order.\n\nExample: `describe([2, 4, 4, 4, 5, 5, 7, 9])[\"median\"]` → `4.5`.",
   "starter": "import numpy as np\n\n\ndef describe(data):\n    \"\"\"Dict with mean, median, std (ddof=1), min and max of data.\"\"\"\n    return {}\n\n\ndef pearson_r(x, y):\n    \"\"\"Pearson correlation coefficient of x and y.\"\"\"\n    return 0.0\n\n\ndef outliers(data, z=2.0):\n    \"\"\"Values more than z sample standard deviations from the mean.\"\"\"\n    return np.array([])\n",
   "tests": [
    {
     "name": "describe a small data set",
     "code": "d = describe([2, 4, 4, 4, 5, 5, 7, 9])\nwant = {\"mean\": 5.0, \"median\": 4.5, \"std\": (32 / 7) ** 0.5, \"min\": 2.0, \"max\": 9.0}\nfor key, value in want.items():\n    assert key in d, f\"describe() result has no key {key!r}\"\n    assert approx(d[key], value), f\"{key} should be {value:.6f}, got {d[key]}\"\n"
    },
    {
     "name": "describe Bengaluru monthly maximum temperatures",
     "code": "import numpy as np\nt = [27.9, 30.7, 33.1, 34.0, 32.7, 29.2, 27.6, 27.6, 28.4, 28.0, 27.0, 26.1]\nd = describe(t)\nassert approx(d[\"mean\"], float(np.mean(t))), f\"mean is wrong: {d['mean']}\"\nassert approx(d[\"median\"], 28.2), f\"median should be 28.2, got {d['median']}\"\nassert approx(d[\"std\"], float(np.std(t, ddof=1))), f\"std should use ddof=1: expected {np.std(t, ddof=1):.6f}, got {d['std']}\"\n"
    },
    {
     "name": "Perfect correlations",
     "code": "x = [1, 2, 3, 4, 5]\nassert approx(pearson_r(x, [2 * v + 1 for v in x]), 1.0), \"y = 2x + 1 should give r = 1\"\nassert approx(pearson_r(x, [-3 * v for v in x]), -1.0), \"y = -3x should give r = -1\"\n"
    },
    {
     "name": "Correlation of noisy data matches NumPy",
     "code": "import numpy as np\nrng = np.random.default_rng(5)\nx = rng.normal(size=300)\ny = 0.6 * x + rng.normal(size=300)\nwant = np.corrcoef(x, y)[0, 1]\ngot = pearson_r(x, y)\nassert approx(got, want), f\"pearson_r should be {want:.6f}, got {got}\"\n"
    },
    {
     "name": "Outliers in daily rainfall",
     "code": "rain = [0, 2, 1, 0, 3, 85, 2, 1, 0, 4]\ngot = list(outliers(rain))\nassert got == [85], f\"outliers(rain) should be [85], got {got}\"\ngot = list(outliers(rain, z=3))\nassert got == [], f\"with z=3 nothing is an outlier, got {got}\"\n"
    }
   ],
   "hints": [
    "Convert first: `a = np.asarray(data, dtype=float)`. Then use `a.mean()`, `np.median(a)`, `a.std(ddof=1)`, `a.min()` and `a.max()` (wrap them in `float(...)` for plain numbers).",
    "For `pearson_r`, compute `dx = x - x.mean()` and `dy = y - y.mean()`; then r = `(dx * dy).sum() / np.sqrt((dx ** 2).sum() * (dy ** 2).sum())`.",
    "For `outliers`, build the boolean mask `np.abs(a - a.mean()) > z * a.std(ddof=1)` and return `a[mask]`."
   ],
   "solution": "import numpy as np\n\n\ndef describe(data):\n    \"\"\"Dict with mean, median, std (ddof=1), min and max of data.\"\"\"\n    a = np.asarray(data, dtype=float)\n    return {\n        \"mean\": float(a.mean()),\n        \"median\": float(np.median(a)),\n        \"std\": float(a.std(ddof=1)),\n        \"min\": float(a.min()),\n        \"max\": float(a.max()),\n    }\n\n\ndef pearson_r(x, y):\n    \"\"\"Pearson correlation coefficient of x and y.\"\"\"\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    dx, dy = x - x.mean(), y - y.mean()\n    return float((dx * dy).sum() / np.sqrt((dx ** 2).sum() * (dy ** 2).sum()))\n\n\ndef outliers(data, z=2.0):\n    \"\"\"Values more than z sample standard deviations from the mean.\"\"\"\n    a = np.asarray(data, dtype=float)\n    return a[np.abs(a - a.mean()) > z * a.std(ddof=1)]\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-05",
   "track": "py-sci",
   "title": "Root finding: bisection",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "root finding",
    "bisection",
    "intermediate value theorem",
    "tolerance"
   ],
   "theory": "### Trapping a root\nMany equations can't be solved with algebra: cos x = x, or 5(1 − e⁻ˣ) = x from Wien's law of black-body radiation. Write them as f(x) = 0 and find the root numerically.\n\nIf f is continuous and f(a), f(b) have **opposite signs**, there is a root between a and b (the intermediate value theorem). **Bisection** keeps halving that bracket:\n\n```python\ndef bisect_once(f, a, b):\n    m = (a + b) / 2\n    if f(a) * f(m) <= 0:\n        return a, m       # sign change in the left half\n    return m, b           # otherwise it is in the right half\n```\n\nRepeat until the bracket is shorter than the tolerance and return its midpoint. Each step halves the error, so going from a bracket of width 1 to 10⁻¹⁰ takes about 34 steps (2³⁴ ≈ 1.7 × 10¹⁰).\n\nBisection is slow but **never fails** once you have a valid bracket, so it is the safe fallback. If f(a) and f(b) have the same sign, there may be no root (or an even number of them) inside, and the method cannot start.",
   "task": "### Task\nWrite `bisect(f, a, b, tol=1e-10)` that returns a root of `f` in [a, b]:\n\n- If `f(a) == 0` return `a`; if `f(b) == 0` return `b`.\n- If `f(a)` and `f(b)` have the same sign, raise `ValueError`.\n- Otherwise halve the bracket until `(b - a) / 2 < tol` and return the midpoint.\n\nExample: `bisect(lambda x: x**2 - 2, 0, 2)` → `1.41421356...`.",
   "starter": "def bisect(f, a, b, tol=1e-10):\n    \"\"\"Root of f in [a, b] by repeated halving.\"\"\"\n    m = (a + b) / 2\n    return m\n",
   "tests": [
    {
     "name": "Square root of 2",
     "code": "import math\ngot = bisect(lambda x: x ** 2 - 2, 0, 2)\nassert approx(got, math.sqrt(2), tol=1e-8), f\"Expected {math.sqrt(2)}, got {got}\"\n"
    },
    {
     "name": "cos x = x",
     "code": "import math\ngot = bisect(lambda x: math.cos(x) - x, 0, 1)\nassert approx(got, 0.7390851332151607, tol=1e-8), f\"Expected 0.7390851332, got {got}\"\n"
    },
    {
     "name": "Wien's displacement law: 5(1 - exp(-x)) = x",
     "code": "import math\ngot = bisect(lambda x: 5 * (1 - math.exp(-x)) - x, 1, 10)\nassert approx(got, 4.965114231744276, tol=1e-8), f\"Expected 4.9651142317, got {got}\"\n"
    },
    {
     "name": "Root exactly at an end point",
     "code": "got = bisect(lambda x: x - 1, 1, 3)\nassert got == 1, f\"f(1) == 0, so bisect should return 1, got {got}\"\ngot = bisect(lambda x: x - 3, 1, 3)\nassert got == 3, f\"f(3) == 0, so bisect should return 3, got {got}\"\n"
    },
    {
     "name": "No sign change raises ValueError",
     "code": "try:\n    bisect(lambda x: x ** 2 + 1, -1, 1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"f(-1) and f(1) are both positive, so bisect should raise ValueError\")\n"
    }
   ],
   "hints": [
    "Compute `fa, fb = f(a), f(b)`. Handle the zero cases, then `if fa * fb > 0: raise ValueError(...)`.",
    "Loop `while (b - a) / 2 >= tol:` with `m = (a + b) / 2`. If `fa * f(m) <= 0` the root is in [a, m] so set `b = m`; otherwise set `a, fa = m, f(m)`.",
    "Return `(a + b) / 2` after the loop."
   ],
   "solution": "def bisect(f, a, b, tol=1e-10):\n    \"\"\"Root of f in [a, b] by repeated halving.\"\"\"\n    fa, fb = f(a), f(b)\n    if fa == 0:\n        return a\n    if fb == 0:\n        return b\n    if fa * fb > 0:\n        raise ValueError(\"f(a) and f(b) must have opposite signs\")\n    while (b - a) / 2 >= tol:\n        m = (a + b) / 2\n        fm = f(m)\n        if fm == 0:\n            return m\n        if fa * fm < 0:\n            b = m\n        else:\n            a, fa = m, fm\n    return (a + b) / 2\n",
   "packages": []
  },
  {
   "id": "py-sci-06",
   "track": "py-sci",
   "title": "Root finding: Newton–Raphson",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "Newton-Raphson",
    "derivatives",
    "quadratic convergence",
    "failure modes"
   ],
   "theory": "### Follow the tangent\nNewton's method improves a guess x by sliding down the tangent line to where it crosses zero:\n\nx_new = x − f(x) / f′(x)\n\n```python\nx = 1.0                      # solve x² − 2 = 0\nfor _ in range(5):\n    x = x - (x * x - 2) / (2 * x)\n    print(x)\n# 1.5, 1.4166666666666667, 1.4142156862745099,\n# 1.4142135623746899, 1.4142135623730951\n```\n\nNear a simple root the number of correct digits roughly **doubles** every step (quadratic convergence), far faster than bisection. The price:\n\n- you need the derivative f′(x);\n- if f′(x) = 0 the tangent is flat and the step is undefined;\n- from a bad starting guess it can diverge or cycle forever, so always cap the number of iterations.\n\nIn practice people combine the two: bisection to get close safely, Newton to finish fast. (SciPy's `scipy.optimize.brentq` does something similar.) Babylonian square roots and the way computers compute 1/x are both Newton's method in disguise.",
   "task": "### Task\n1. `newton(f, df, x0, tol=1e-12, max_iter=50)` starts from `x0` and repeats x ← x − f(x)/df(x). Return x as soon as the size of a step is below `tol`. Raise `ValueError` if `df(x) == 0` at some point, and `RuntimeError` if it has not converged after `max_iter` steps.\n2. `cube_root(a)` returns the real cube root of any number `a` using your `newton` on f(x) = x³ − a, starting from x0 = a. Return `0.0` for `a == 0`.\n\nExample: `cube_root(-27)` → `-3.0`.",
   "starter": "def newton(f, df, x0, tol=1e-12, max_iter=50):\n    \"\"\"Root of f by Newton's method starting from x0.\"\"\"\n    x = x0\n    return x\n\n\ndef cube_root(a):\n    \"\"\"Real cube root of a, found with newton().\"\"\"\n    return a / 3\n",
   "tests": [
    {
     "name": "Square root of 2",
     "code": "import math\ngot = newton(lambda x: x * x - 2, lambda x: 2 * x, 1.0)\nassert approx(got, math.sqrt(2), tol=1e-12), f\"Expected {math.sqrt(2)}, got {got}\"\n"
    },
    {
     "name": "ln 3 and cos x = x",
     "code": "import math\ngot = newton(lambda x: math.exp(x) - 3, math.exp, 0.0)\nassert approx(got, math.log(3), tol=1e-12), f\"Expected ln 3 = {math.log(3)}, got {got}\"\ngot = newton(lambda x: math.cos(x) - x, lambda x: -math.sin(x) - 1, 1.0)\nassert approx(got, 0.7390851332151607, tol=1e-10), f\"Expected 0.7390851332, got {got}\"\n"
    },
    {
     "name": "A flat tangent raises ValueError",
     "code": "try:\n    newton(lambda x: x * x - 1, lambda x: 2 * x, 0.0)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"df(0) == 0, so newton should raise ValueError\")\n"
    },
    {
     "name": "No convergence raises RuntimeError",
     "code": "try:\n    newton(lambda x: x * x + 1, lambda x: 2 * x, 0.5, max_iter=50)\nexcept RuntimeError:\n    pass\nelse:\n    raise AssertionError(\"x² + 1 has no real root, so newton should raise RuntimeError after max_iter steps\")\n"
    },
    {
     "name": "cube_root",
     "code": "for a, want in [(27, 3.0), (-8, -2.0), (2, 2 ** (1 / 3)), (0, 0.0), (1e6, 100.0), (0.001, 0.1)]:\n    got = cube_root(a)\n    assert approx(got, want, tol=1e-9), f\"cube_root({a}) should be {want}, got {got}\"\n"
    }
   ],
   "hints": [
    "Loop `for _ in range(max_iter):`. Compute `d = df(x)`; if `d == 0` raise `ValueError`. Then `step = f(x) / d` and `x = x - step`; if `abs(step) < tol` return x.",
    "If the loop ends without returning, `raise RuntimeError(\"did not converge\")`.",
    "`cube_root(a)`: special-case `a == 0`, otherwise `return newton(lambda x: x ** 3 - a, lambda x: 3 * x ** 2, float(a))`."
   ],
   "solution": "def newton(f, df, x0, tol=1e-12, max_iter=50):\n    \"\"\"Root of f by Newton's method starting from x0.\"\"\"\n    x = x0\n    for _ in range(max_iter):\n        d = df(x)\n        if d == 0:\n            raise ValueError(\"zero derivative: Newton step undefined\")\n        step = f(x) / d\n        x = x - step\n        if abs(step) < tol:\n            return x\n    raise RuntimeError(f\"no convergence after {max_iter} iterations\")\n\n\ndef cube_root(a):\n    \"\"\"Real cube root of a, found with newton().\"\"\"\n    if a == 0:\n        return 0.0\n    return newton(lambda x: x ** 3 - a, lambda x: 3 * x ** 2, float(a))\n",
   "packages": []
  },
  {
   "id": "py-sci-07",
   "track": "py-sci",
   "title": "Numerical integration: trapezoid and Simpson",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "numerical integration",
    "trapezoid rule",
    "Simpson's rule",
    "order of accuracy"
   ],
   "theory": "### Areas from samples\nSplit [a, b] into n strips of width h = (b − a)/n with points x₀ = a, ..., xₙ = b, and write fᵢ = f(xᵢ).\n\n**Trapezoid rule**: join the points by straight lines.\n\nT = h · (f₀/2 + f₁ + f₂ + ... + fₙ₋₁ + fₙ/2)\n\n**Simpson's rule** (n must be even): fit a parabola through each pair of strips.\n\nS = (h/3) · (f₀ + 4f₁ + 2f₂ + 4f₃ + ... + 2fₙ₋₂ + 4fₙ₋₁ + fₙ)\n\n```python\nimport numpy as np\nx = np.linspace(a, b, n + 1)     # the n + 1 sample points\ny = f(x)                          # works if f uses NumPy functions\ninterior = y[1:-1].sum()\nodd = y[1:-1:2].sum()             # f1, f3, f5, ...\neven = y[2:-1:2].sum()            # f2, f4, ...\n```\n\nHalving h cuts the trapezoid error by about 4 (error ∝ h²) but Simpson's error by about 16 (∝ h⁴); Simpson is even exact for cubic polynomials. For data you have only as samples (say, a velocity log), these same formulas give the distance travelled. SciPy offers `scipy.integrate.quad` for serious work.",
   "task": "### Task\n1. `trapezoid(f, a, b, n)` returns the composite trapezoid estimate of ∫ f(x) dx from a to b with `n` strips.\n2. `simpson(f, a, b, n)` returns the composite Simpson estimate; raise `ValueError` if `n` is odd.\n\n`f` will always work both on a single float and on a NumPy array, so you may use a loop or vectorise. Don't call `np.trapz` or SciPy: write the formulas.\n\nExample: `trapezoid(lambda x: x**2, 0, 1, 4)` → `0.34375`.",
   "starter": "import numpy as np\n\n\ndef trapezoid(f, a, b, n):\n    \"\"\"Composite trapezoid rule with n strips.\"\"\"\n    h = (b - a) / n\n    return h * f(a)\n\n\ndef simpson(f, a, b, n):\n    \"\"\"Composite Simpson rule with n (even) strips.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "Trapezoid is exact for straight lines",
     "code": "for n in (1, 7):\n    got = trapezoid(lambda x: 2 * x + 1, 0, 3, n)\n    assert approx(got, 12.0, tol=1e-12), f\"trapezoid of 2x + 1 on [0, 3] with n={n} should be 12, got {got}\"\n"
    },
    {
     "name": "Trapezoid formula for x² with 4 strips",
     "code": "got = trapezoid(lambda x: x ** 2, 0, 1, 4)\nassert approx(got, 0.34375, tol=1e-12), f\"Expected 0.34375, got {got}\"\n"
    },
    {
     "name": "Trapezoid converges for sin on [0, π]",
     "code": "import numpy as np\ngot = trapezoid(np.sin, 0, np.pi, 1000)\nassert approx(got, 2.0, tol=1e-5), f\"Expected about 2.0, got {got}\"\n"
    },
    {
     "name": "Simpson is exact for cubics",
     "code": "got = simpson(lambda x: x ** 3, 0, 2, 2)\nassert approx(got, 4.0, tol=1e-12), f\"simpson of x³ on [0, 2] with n=2 should be exactly 4, got {got}\"\ngot = simpson(lambda x: x ** 3 - 2 * x ** 2 + 5, -1, 1, 4)\nassert approx(got, 26 / 3, tol=1e-12), f\"Expected 26/3 = 8.6667, got {got}\"\n"
    },
    {
     "name": "Simpson is much more accurate",
     "code": "import numpy as np\ns = simpson(np.exp, 0, 1, 10)\nassert approx(s, np.e - 1, tol=1e-5), f\"simpson of exp on [0, 1] with n=10 should be about {np.e - 1:.6f}, got {s}\"\nt_err = abs(trapezoid(np.sin, 0, np.pi, 8) - 2)\ns_err = abs(simpson(np.sin, 0, np.pi, 8) - 2)\nassert s_err < t_err / 20, f\"With 8 strips Simpson's error ({s_err:.2e}) should be far below the trapezoid error ({t_err:.2e})\"\n"
    },
    {
     "name": "Simpson rejects an odd number of strips",
     "code": "try:\n    simpson(lambda x: x, 0, 1, 5)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"simpson with n=5 should raise ValueError\")\n"
    }
   ],
   "hints": [
    "Make the sample points with `x = np.linspace(a, b, n + 1)` and `y = f(x)`; `h = (b - a) / n`.",
    "Trapezoid: `h * (y[0] / 2 + y[1:-1].sum() + y[-1] / 2)`.",
    "Simpson: `h / 3 * (y[0] + 4 * y[1:-1:2].sum() + 2 * y[2:-1:2].sum() + y[-1])`, after checking `n % 2 == 0`."
   ],
   "solution": "import numpy as np\n\n\ndef trapezoid(f, a, b, n):\n    \"\"\"Composite trapezoid rule with n strips.\"\"\"\n    x = np.linspace(a, b, n + 1)\n    y = f(x) * np.ones_like(x)\n    h = (b - a) / n\n    return float(h * (y[0] / 2 + y[1:-1].sum() + y[-1] / 2))\n\n\ndef simpson(f, a, b, n):\n    \"\"\"Composite Simpson rule with n (even) strips.\"\"\"\n    if n % 2:\n        raise ValueError(\"Simpson's rule needs an even number of strips\")\n    x = np.linspace(a, b, n + 1)\n    y = f(x) * np.ones_like(x)\n    h = (b - a) / n\n    return float(h / 3 * (y[0] + 4 * y[1:-1:2].sum() + 2 * y[2:-1:2].sum() + y[-1]))\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-08",
   "track": "py-sci",
   "title": "Numerical derivatives",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "finite differences",
    "truncation error",
    "round-off error",
    "step size"
   ],
   "theory": "### Derivatives from function values\nThe definition f′(x) = lim (f(x + h) − f(x))/h suggests using a small h:\n\n- **forward difference**: (f(x + h) − f(x)) / h, error proportional to h\n- **central difference**: (f(x + h) − f(x − h)) / (2h), error proportional to h², because the h-terms cancel by symmetry\n- **second derivative**: (f(x + h) − 2f(x) + f(x − h)) / h²\n\n```python\nimport math\nh = 1e-3\nfwd = (math.exp(h) - 1) / h               # 1.0005001667...\nctr = (math.exp(h) - math.exp(-h)) / (2 * h)   # 1.0000001667...\n```\n\nBoth estimate d/dx eˣ = 1 at x = 0; the central one is 3000 times closer.\n\nWhy not h = 10⁻¹⁵? Floats carry only about 16 significant digits, so f(x + h) − f(x) loses digits to **round-off** when h is tiny. The total error is smallest around h ≈ 10⁻⁸ for forward and h ≈ 10⁻⁵ for central differences. Finite differences are how simulations turn differential equations into arithmetic, and how you can check a derivative you computed by hand.",
   "task": "### Task\n1. `forward_diff(f, x, h=1e-6)` → the forward-difference estimate of f′(x).\n2. `central_diff(f, x, h=1e-5)` → the central-difference estimate of f′(x).\n3. `second_diff(f, x, h=1e-4)` → the central estimate of f″(x).\n\nEach must use exactly the formula above with the given `h`. Example: `forward_diff(lambda x: x**2, 1, h=0.1)` → `2.1` (approximately, because of rounding).",
   "starter": "def forward_diff(f, x, h=1e-6):\n    \"\"\"Forward-difference estimate of f'(x).\"\"\"\n    return 0.0\n\n\ndef central_diff(f, x, h=1e-5):\n    \"\"\"Central-difference estimate of f'(x).\"\"\"\n    return 0.0\n\n\ndef second_diff(f, x, h=1e-4):\n    \"\"\"Central-difference estimate of f''(x).\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "The formulas with a large h",
     "code": "got = forward_diff(lambda x: x ** 2, 1, h=0.1)\nassert approx(got, 2.1, tol=1e-9), f\"forward_diff(x², 1, h=0.1) should be 2.1, got {got}\"\ngot = central_diff(lambda x: x ** 3, 1, h=0.1)\nassert approx(got, 3.01, tol=1e-9), f\"central_diff(x³, 1, h=0.1) should be 3.01, got {got}\"\ngot = second_diff(lambda x: x ** 4, 1, h=0.1)\nassert approx(got, 12.02, tol=1e-9), f\"second_diff(x⁴, 1, h=0.1) should be 12.02, got {got}\"\n"
    },
    {
     "name": "Velocity of a falling stone, x(t) = 4.9 t²",
     "code": "got = central_diff(lambda t: 4.9 * t ** 2, 2.0)\nassert approx(got, 19.6, tol=1e-7), f\"v(2) should be 19.6 m/s, got {got}\"\ngot = forward_diff(lambda t: 4.9 * t ** 2, 2.0)\nassert approx(got, 19.6, tol=1e-4), f\"forward_diff should give about 19.6, got {got}\"\n"
    },
    {
     "name": "Derivative of sin is cos",
     "code": "import math\ngot = central_diff(math.sin, 1.0)\nassert approx(got, math.cos(1.0), tol=1e-8), f\"Expected cos(1) = {math.cos(1.0)}, got {got}\"\n"
    },
    {
     "name": "Central differences beat forward differences",
     "code": "import math\nh = 1e-3\nf_err = abs(forward_diff(math.exp, 0.0, h) - 1)\nc_err = abs(central_diff(math.exp, 0.0, h) - 1)\nassert c_err < f_err / 100, f\"With h=1e-3 the central error ({c_err:.1e}) should be far smaller than the forward error ({f_err:.1e})\"\n"
    },
    {
     "name": "Second derivatives",
     "code": "import math\ngot = second_diff(lambda x: x ** 3, 2.0)\nassert approx(got, 12.0, tol=1e-5), f\"(x³)'' at 2 is 12, got {got}\"\ngot = second_diff(math.sin, 0.5)\nassert approx(got, -math.sin(0.5), tol=1e-5), f\"sin'' at 0.5 is {-math.sin(0.5):.6f}, got {got}\"\n"
    }
   ],
   "hints": [
    "Each function is a single `return` line: translate the formula directly, e.g. `return (f(x + h) - f(x)) / h`.",
    "Central: `(f(x + h) - f(x - h)) / (2 * h)`; second derivative: `(f(x + h) - 2 * f(x) + f(x - h)) / h ** 2`. Watch the brackets around `2 * h`."
   ],
   "solution": "def forward_diff(f, x, h=1e-6):\n    \"\"\"Forward-difference estimate of f'(x).\"\"\"\n    return (f(x + h) - f(x)) / h\n\n\ndef central_diff(f, x, h=1e-5):\n    \"\"\"Central-difference estimate of f'(x).\"\"\"\n    return (f(x + h) - f(x - h)) / (2 * h)\n\n\ndef second_diff(f, x, h=1e-4):\n    \"\"\"Central-difference estimate of f''(x).\"\"\"\n    return (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2\n",
   "packages": []
  },
  {
   "id": "py-sci-09",
   "track": "py-sci",
   "title": "ODEs: Euler's method",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "ordinary differential equations",
    "Euler's method",
    "step size",
    "first-order error"
   ],
   "theory": "### Stepping through time\nAn ordinary differential equation (ODE) dy/dt = f(t, y) tells you the **slope** of y at every moment. Radioactive decay is dN/dt = −λN, Newton's law of cooling is dT/dt = −k(T − T_room).\n\n**Euler's method** follows the slope for a short step h:\n\ny(t + h) ≈ y(t) + h · f(t, y(t))\n\n```python\nimport numpy as np\n\nlam, h = 0.5, 0.1\nt = np.arange(0, 4 + h / 2, h)        # 0.0, 0.1, ..., 4.0\nN = np.empty(len(t))\nN[0] = 100.0\nfor i in range(len(t) - 1):\n    N[i + 1] = N[i] + h * (-lam * N[i])\nprint(N[-1], 100 * np.exp(-lam * 4))  # 12.85...  vs exact 13.53...\n```\n\nEuler's error is proportional to h: ten times more steps gives about ten times less error (a **first-order** method). It can also be unstable: for decay, a step h > 2/λ makes the numbers oscillate and blow up. Euler is too crude for serious work, but every better method (like RK4, next lesson) is built on the same idea.",
   "task": "### Task\nWrite `euler(f, y0, t0, t1, n)` that solves dy/dt = f(t, y) for a single (scalar) unknown y, from y(t0) = y0, using `n` equal steps up to t1. Return a tuple `(t, y)` of two NumPy arrays of length `n + 1`: the times `np.linspace(t0, t1, n + 1)` and the solution values.\n\nExample: for f(t, y) = −0.5·y, y0 = 100, t from 0 to 4 with n = 8 steps (h = 0.5), each step multiplies y by 0.75, so `y[-1]` is 100 × 0.75⁸ ≈ 10.011.",
   "starter": "import numpy as np\n\n\ndef euler(f, y0, t0, t1, n):\n    \"\"\"Euler's method for dy/dt = f(t, y). Returns (t, y) arrays of length n + 1.\"\"\"\n    t = np.linspace(t0, t1, n + 1)\n    y = np.zeros(n + 1)\n    # TODO: set y[0] and take n Euler steps\n    return t, y\n",
   "tests": [
    {
     "name": "Shapes and starting values",
     "code": "import numpy as np\nt, y = euler(lambda t, y: -y, 2.0, 0.0, 1.0, 10)\nassert len(t) == 11 and len(y) == 11, f\"With n=10 both arrays need 11 entries, got {len(t)} and {len(y)}\"\nassert approx(t[0], 0.0) and approx(t[-1], 1.0), \"t should run from t0 to t1\"\nassert approx(y[0], 2.0), f\"y[0] should be y0 = 2.0, got {y[0]}\"\n"
    },
    {
     "name": "Decay with big steps follows the Euler formula exactly",
     "code": "t, y = euler(lambda t, y: -0.5 * y, 100.0, 0.0, 4.0, 8)\nassert approx(y[-1], 100 * 0.75 ** 8, tol=1e-10), f\"Expected 100 * 0.75**8 = {100 * 0.75 ** 8:.6f}, got {y[-1]}\"\n"
    },
    {
     "name": "Slopes that depend on t",
     "code": "t, y = euler(lambda t, y: 3.0, 1.0, 0.0, 2.0, 5)\nassert approx(y[-1], 7.0, tol=1e-10), f\"dy/dt = 3 from y=1 for 2 s gives 7, got {y[-1]}\"\nt, y = euler(lambda t, y: t, 0.0, 0.0, 1.0, 10)\nassert approx(y[-1], 0.45, tol=1e-10), f\"Euler for dy/dt = t with h = 0.1 gives 0.45 at t = 1, got {y[-1]}\"\n"
    },
    {
     "name": "A cup of coffee cooling in a 25 °C room",
     "code": "import numpy as np\nt, T = euler(lambda t, T: -0.1 * (T - 25.0), 90.0, 0.0, 10.0, 1000)\nexact = 25 + 65 * np.exp(-1.0)\nassert abs(T[-1] - exact) < 0.05, f\"After 10 minutes the coffee should be at about {exact:.2f} °C, got {T[-1]:.4f}\"\n"
    },
    {
     "name": "The error shrinks in proportion to h",
     "code": "import numpy as np\nexact = np.exp(-2.0)\nerr100 = abs(euler(lambda t, y: -y, 1.0, 0.0, 2.0, 100)[1][-1] - exact)\nerr1000 = abs(euler(lambda t, y: -y, 1.0, 0.0, 2.0, 1000)[1][-1] - exact)\nratio = err100 / err1000\nassert 8 < ratio < 12, f\"10 times more steps should cut the error about 10 times, got a factor of {ratio:.2f}\"\n"
    }
   ],
   "hints": [
    "Set `y[0] = y0` and `h = (t1 - t0) / n`.",
    "Loop `for i in range(n): y[i + 1] = y[i] + h * f(t[i], y[i])`."
   ],
   "solution": "import numpy as np\n\n\ndef euler(f, y0, t0, t1, n):\n    \"\"\"Euler's method for dy/dt = f(t, y). Returns (t, y) arrays of length n + 1.\"\"\"\n    t = np.linspace(t0, t1, n + 1)\n    y = np.zeros(n + 1)\n    y[0] = y0\n    h = (t1 - t0) / n\n    for i in range(n):\n        y[i + 1] = y[i] + h * f(t[i], y[i])\n    return t, y\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-10",
   "track": "py-sci",
   "title": "ODEs: Runge–Kutta 4 and the oscillator",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "RK4",
    "systems of ODEs",
    "harmonic oscillator",
    "energy conservation"
   ],
   "theory": "### Fourth-order Runge–Kutta\nRK4 samples the slope four times per step and combines them, for an error proportional to h⁴:\n\nk1 = f(t, y)\nk2 = f(t + h/2, y + h·k1/2)\nk3 = f(t + h/2, y + h·k2/2)\nk4 = f(t + h, y + h·k3)\ny_next = y + (h/6)·(k1 + 2·k2 + 2·k3 + k4)\n\nHalving h makes RK4 about 16 times more accurate, so it reaches a given accuracy with far fewer steps than Euler.\n\n### Systems\nA second-order equation becomes a **system** of first-order ones. For a spring, x″ = −ω²x; with the state y = [x, v]:\n\n```python\nimport numpy as np\nomega = 2.0\ndef f(t, y):\n    x, v = y\n    return np.array([v, -omega ** 2 * x])\n```\n\nWith NumPy arrays the RK4 formulas work unchanged for any number of variables. A good check of a simulation is a conserved quantity: the energy v²/2 + ω²x²/2 should stay (almost) constant. SciPy's `scipy.integrate.solve_ivp` uses adaptive versions of this idea.",
   "task": "### Task\n1. `rk4_step(f, t, y, h)` returns the state after one RK4 step from state `y` (a NumPy array) at time `t`.\n2. `simulate(f, y0, t0, t1, n)` takes `n` RK4 steps from t0 to t1 and returns `(t, Y)`: `t` is `np.linspace(t0, t1, n + 1)` and `Y` is an array of shape `(n + 1, len(y0))` whose row i is the state at `t[i]`.\n\nExample: for dy/dt = y from y = [1.0] with h = 0.1, one step gives 1 + h + h²/2 + h³/6 + h⁴/24 ≈ 1.1051708.",
   "starter": "import numpy as np\n\n\ndef rk4_step(f, t, y, h):\n    \"\"\"One classical Runge-Kutta step for dy/dt = f(t, y).\"\"\"\n    y = np.asarray(y, dtype=float)\n    return y + h * f(t, y)       # this is Euler: upgrade it to RK4\n\n\ndef simulate(f, y0, t0, t1, n):\n    \"\"\"n RK4 steps; returns t (n+1,) and Y (n+1, len(y0)).\"\"\"\n    t = np.linspace(t0, t1, n + 1)\n    Y = np.zeros((n + 1, len(y0)))\n    return t, Y\n",
   "tests": [
    {
     "name": "One step for dy/dt = y",
     "code": "import numpy as np\ngot = rk4_step(lambda t, y: y, 0.0, np.array([1.0]), 0.1)\nh = 0.1\nwant = 1 + h + h ** 2 / 2 + h ** 3 / 6 + h ** 4 / 24\nassert approx(np.asarray(got, dtype=float), np.array([want]), tol=1e-12), f\"Expected [{want:.10f}], got {got}\"\n"
    },
    {
     "name": "A slope that depends only on t",
     "code": "import numpy as np\ngot = rk4_step(lambda t, y: np.array([t ** 2]), 0.0, np.array([0.0]), 1.0)\nassert approx(np.asarray(got, dtype=float), np.array([1 / 3]), tol=1e-12), f\"For dy/dt = t² one RK4 step of h=1 gives exactly 1/3, got {got}\"\n"
    },
    {
     "name": "simulate returns the right shapes",
     "code": "import numpy as np\nf = lambda t, y: np.array([y[1], -y[0]])\nt, Y = simulate(f, np.array([1.0, 0.0]), 0.0, 1.0, 20)\nassert np.shape(t) == (21,), f\"t should have shape (21,), got {np.shape(t)}\"\nassert np.shape(Y) == (21, 2), f\"Y should have shape (21, 2), got {np.shape(Y)}\"\nassert approx(Y[0], np.array([1.0, 0.0])), f\"Y[0] should be the initial state, got {Y[0]}\"\n"
    },
    {
     "name": "Harmonic oscillator matches cos(ωt)",
     "code": "import numpy as np\nw = 2.0\nf = lambda t, y: np.array([y[1], -w ** 2 * y[0]])\nt, Y = simulate(f, np.array([1.0, 0.0]), 0.0, 10.0, 1000)\nx, v = Y[-1]\nassert approx(x, np.cos(w * 10), tol=1e-6), f\"x(10) should be cos(20) = {np.cos(20):.8f}, got {x:.8f}\"\nassert approx(v, -w * np.sin(w * 10), tol=1e-6), f\"v(10) should be {-w * np.sin(20):.8f}, got {v:.8f}\"\n"
    },
    {
     "name": "Energy is conserved",
     "code": "import numpy as np\nw = 2.0\nf = lambda t, y: np.array([y[1], -w ** 2 * y[0]])\nt, Y = simulate(f, np.array([0.5, 1.0]), 0.0, 20.0, 2000)\nE = 0.5 * Y[:, 1] ** 2 + 0.5 * w ** 2 * Y[:, 0] ** 2\ndrift = abs(E[-1] - E[0]) / E[0]\nassert drift < 1e-6, f\"Energy should stay constant, but it drifted by a fraction {drift:.2e}\"\n"
    },
    {
     "name": "Damped oscillator matches the exact solution",
     "code": "import numpy as np\nw, g = 2.0, 0.1\nf = lambda t, y: np.array([y[1], -w ** 2 * y[0] - 2 * g * y[1]])\nt, Y = simulate(f, np.array([1.0, 0.0]), 0.0, 5.0, 500)\nwd = np.sqrt(w ** 2 - g ** 2)\nexact = np.exp(-g * 5) * (np.cos(wd * 5) + g / wd * np.sin(wd * 5))\nassert approx(Y[-1, 0], exact, tol=1e-6), f\"x(5) should be {exact:.8f}, got {Y[-1, 0]:.8f}\"\n"
    }
   ],
   "hints": [
    "Translate the four formulas line by line: `k1 = f(t, y)`, `k2 = f(t + h / 2, y + h * k1 / 2)`, and so on, then return `y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)`.",
    "In `simulate`, set `Y[0] = y0` and `h = (t1 - t0) / n`, then `for i in range(n): Y[i + 1] = rk4_step(f, t[i], Y[i], h)`."
   ],
   "solution": "import numpy as np\n\n\ndef rk4_step(f, t, y, h):\n    \"\"\"One classical Runge-Kutta step for dy/dt = f(t, y).\"\"\"\n    y = np.asarray(y, dtype=float)\n    k1 = np.asarray(f(t, y), dtype=float)\n    k2 = np.asarray(f(t + h / 2, y + h * k1 / 2), dtype=float)\n    k3 = np.asarray(f(t + h / 2, y + h * k2 / 2), dtype=float)\n    k4 = np.asarray(f(t + h, y + h * k3), dtype=float)\n    return y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)\n\n\ndef simulate(f, y0, t0, t1, n):\n    \"\"\"n RK4 steps; returns t (n+1,) and Y (n+1, len(y0)).\"\"\"\n    t = np.linspace(t0, t1, n + 1)\n    Y = np.zeros((n + 1, len(y0)))\n    Y[0] = y0\n    h = (t1 - t0) / n\n    for i in range(n):\n        Y[i + 1] = rk4_step(f, t[i], Y[i], h)\n    return t, Y\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-11",
   "track": "py-sci",
   "title": "Monte Carlo estimation",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "Monte Carlo",
    "random numbers",
    "seeded RNG",
    "1/√N error"
   ],
   "theory": "### Answers from random samples\n**Monte Carlo** methods estimate a quantity by averaging over random samples. Throw n random points into the unit square: the fraction landing inside the quarter circle x² + y² ≤ 1 approaches its area, π/4.\n\n```python\nimport numpy as np\n\nrng = np.random.default_rng(seed=42)   # seeded: same numbers every run\nx = rng.random(100_000)                # uniform on [0, 1)\ny = rng.random(100_000)\ninside = (x ** 2 + y ** 2 <= 1).mean() # fraction of True values\nprint(4 * inside)                       # about 3.14\n```\n\nThe same idea integrates functions: the average of f at uniform random points in [a, b], times (b − a), estimates ∫ f dx. Use `rng.uniform(a, b, n)`.\n\n- The error shrinks like 1/√n: 100 times more samples for one more correct digit. Slow for 1-D integrals, but unbeatable in many dimensions (statistical physics, particle transport, finance).\n- Always **seed** the generator in scientific code, so that results can be reproduced exactly.\n- Make one generator per function call with `np.random.default_rng(seed)` and draw everything from it.",
   "task": "### Task\n1. `estimate_pi(n, seed=0)` returns a float estimate of π from `n` random points in the unit square, using `np.random.default_rng(seed)`.\n2. `mc_integrate(f, a, b, n, seed=0)` returns the Monte Carlo estimate (b − a) × mean of f(x) over `n` uniform random points x in [a, b] (again from `np.random.default_rng(seed)`). `f` accepts NumPy arrays.\n\nThe same seed must always give the same answer. Example: `estimate_pi(100_000, seed=1)` is within about 0.01 of π.",
   "starter": "import numpy as np\n\n\ndef estimate_pi(n, seed=0):\n    \"\"\"Monte Carlo estimate of pi from n random points.\"\"\"\n    rng = np.random.default_rng(seed)\n    return 3.0\n\n\ndef mc_integrate(f, a, b, n, seed=0):\n    \"\"\"Monte Carlo estimate of the integral of f from a to b.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "estimate_pi is close to π",
     "code": "import math\ngot = estimate_pi(100_000, seed=1)\nassert abs(got - math.pi) < 0.03, f\"estimate_pi(100_000) should be within 0.03 of π, got {got}\"\n"
    },
    {
     "name": "Same seed, same answer; different seeds differ",
     "code": "a = estimate_pi(20_000, seed=7)\nb = estimate_pi(20_000, seed=7)\nassert a == b, f\"The same seed must give the same estimate, got {a} and {b}\"\nvalues = {estimate_pi(20_000, seed=s) for s in range(5)}\nassert len(values) > 1, \"Different seeds should give different estimates: are you using the seed argument?\"\n"
    },
    {
     "name": "estimate_pi returns a float",
     "code": "got = estimate_pi(1000, seed=3)\nassert isinstance(got, float), f\"estimate_pi should return a float, got {type(got).__name__}\"\n"
    },
    {
     "name": "Integrate x² from 0 to 3",
     "code": "got = mc_integrate(lambda x: x ** 2, 0, 3, 100_000, seed=0)\nassert abs(got - 9) < 0.15, f\"The integral is 9; Monte Carlo with 100000 points should be within 0.15, got {got}\"\n"
    },
    {
     "name": "Integrate sin from 0 to π, and use the seed",
     "code": "import numpy as np\ngot = mc_integrate(np.sin, 0, np.pi, 100_000, seed=2)\nassert abs(got - 2) < 0.05, f\"The integral is 2, got {got}\"\nagain = mc_integrate(np.sin, 0, np.pi, 100_000, seed=2)\nassert got == again, \"The same seed must give the same estimate\"\n"
    }
   ],
   "hints": [
    "`x = rng.random(n)` and `y = rng.random(n)`, then `4 * np.mean(x ** 2 + y ** 2 <= 1)`. Wrap the result in `float(...)`.",
    "For the integral: `rng = np.random.default_rng(seed)`, `x = rng.uniform(a, b, n)`, `return float((b - a) * np.mean(f(x)))`."
   ],
   "solution": "import numpy as np\n\n\ndef estimate_pi(n, seed=0):\n    \"\"\"Monte Carlo estimate of pi from n random points.\"\"\"\n    rng = np.random.default_rng(seed)\n    x = rng.random(n)\n    y = rng.random(n)\n    return float(4 * np.mean(x ** 2 + y ** 2 <= 1))\n\n\ndef mc_integrate(f, a, b, n, seed=0):\n    \"\"\"Monte Carlo estimate of the integral of f from a to b.\"\"\"\n    rng = np.random.default_rng(seed)\n    x = rng.uniform(a, b, n)\n    return float((b - a) * np.mean(f(x)))\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-12",
   "track": "py-sci",
   "title": "Random walks and diffusion",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "random walk",
    "cumulative sums",
    "diffusion",
    "RMS distance",
    "2-D arrays"
   ],
   "theory": "### A drunkard's walk\nAt each tick a walker steps +1 or −1 at random. Random walks model Brownian motion of pollen grains, diffusing molecules, polymer chains and stock prices.\n\n```python\nimport numpy as np\n\nrng = np.random.default_rng(0)\nsteps = rng.choice([-1, 1], size=10)       # ten random ±1 steps\npath = np.concatenate([[0], np.cumsum(steps)])\nprint(path)        # positions after 0, 1, ..., 10 steps\n```\n\n`np.cumsum` turns steps into positions without a loop. For **many walkers at once**, draw a 2-D array of shape (walkers, steps) and take `cumsum(axis=1)`, or just `sum(axis=1)` for the final positions.\n\nOn average the walker goes nowhere (mean position 0), yet it spreads out: the **root-mean-square** distance after n steps is √n. Doubling the distance takes four times as long. This square-root law is the signature of **diffusion**, and Einstein used it in 1905 to connect Brownian motion to the size of molecules.",
   "task": "### Task\n1. `random_walk(n_steps, seed=0)` returns a NumPy array of `n_steps + 1` positions: it starts at 0 and each step is +1 or −1 with equal probability, drawn from `np.random.default_rng(seed)`.\n2. `rms_distance(n_walkers, n_steps, seed=0)` simulates `n_walkers` independent walks of `n_steps` steps and returns the root-mean-square final position √(mean of X²) as a float.\n\n`rms_distance(2000, 100)` should come out close to √100 = 10.",
   "starter": "import numpy as np\n\n\ndef random_walk(n_steps, seed=0):\n    \"\"\"Positions of a ±1 random walk, starting at 0 (length n_steps + 1).\"\"\"\n    rng = np.random.default_rng(seed)\n    return np.zeros(n_steps + 1)\n\n\ndef rms_distance(n_walkers, n_steps, seed=0):\n    \"\"\"Root-mean-square final position of many independent walkers.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "Length, start and step sizes",
     "code": "import numpy as np\npath = np.asarray(random_walk(100, seed=1))\nassert path.shape == (101,), f\"random_walk(100) should have 101 positions, got shape {path.shape}\"\nassert path[0] == 0, f\"The walk must start at 0, got {path[0]}\"\nsteps = np.diff(path)\nassert set(np.unique(steps)) <= {-1, 1}, f\"Every step must be +1 or -1, found steps {sorted(set(np.unique(steps)))}\"\n"
    },
    {
     "name": "Seeds make walks reproducible",
     "code": "import numpy as np\na, b = random_walk(200, seed=5), random_walk(200, seed=5)\nassert np.array_equal(a, b), \"The same seed must give the same walk\"\nc = random_walk(200, seed=6)\nassert not np.array_equal(a, c), \"Different seeds should give different walks\"\n"
    },
    {
     "name": "Steps are fair coin flips",
     "code": "import numpy as np\nsteps = np.diff(np.asarray(random_walk(100_000, seed=2)))\nfrac_up = np.mean(steps == 1)\nassert abs(frac_up - 0.5) < 0.01, f\"About half the steps should be +1, got a fraction of {frac_up:.4f}\"\n"
    },
    {
     "name": "RMS distance grows like √n",
     "code": "import math\nr1 = rms_distance(2000, 100, seed=3)\nassert abs(r1 - 10) < 1.2, f\"rms_distance(2000, 100) should be close to 10, got {r1}\"\nr2 = rms_distance(1000, 400, seed=4)\nassert abs(r2 - 20) < 2.4, f\"rms_distance(1000, 400) should be close to 20, got {r2}\"\nassert isinstance(r1, float), f\"rms_distance should return a float, got {type(r1).__name__}\"\n"
    }
   ],
   "hints": [
    "`steps = rng.choice([-1, 1], size=n_steps)`, then put a 0 in front of `np.cumsum(steps)` with `np.concatenate`.",
    "For many walkers: `steps = rng.choice([-1, 1], size=(n_walkers, n_steps))`, final positions `X = steps.sum(axis=1)`, and the answer is `float(np.sqrt(np.mean(X ** 2)))`."
   ],
   "solution": "import numpy as np\n\n\ndef random_walk(n_steps, seed=0):\n    \"\"\"Positions of a ±1 random walk, starting at 0 (length n_steps + 1).\"\"\"\n    rng = np.random.default_rng(seed)\n    steps = rng.choice([-1, 1], size=n_steps)\n    return np.concatenate([[0], np.cumsum(steps)])\n\n\ndef rms_distance(n_walkers, n_steps, seed=0):\n    \"\"\"Root-mean-square final position of many independent walkers.\"\"\"\n    rng = np.random.default_rng(seed)\n    steps = rng.choice([-1, 1], size=(n_walkers, n_steps))\n    X = steps.sum(axis=1)\n    return float(np.sqrt(np.mean(X.astype(float) ** 2)))\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-13",
   "track": "py-sci",
   "title": "Least-squares fitting",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "least squares",
    "linear regression",
    "R²",
    "linearisation"
   ],
   "theory": "### The best straight line\nMeasurements scatter, so no line passes through every point. **Least squares** chooses the slope m and intercept c that minimise the sum of squared residuals Σ(yᵢ − (m xᵢ + c))². Setting the derivatives to zero gives\n\nm = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²,   c = ȳ − m x̄\n\n```python\nimport numpy as np\nI = np.array([0.1, 0.2, 0.3, 0.4, 0.5])        # current (A)\nV = np.array([0.52, 0.98, 1.55, 2.03, 2.47])   # voltage (V)\nm, c = np.polyfit(I, V, 1)    # NumPy's version: m ≈ 4.95 Ω\n```\n\n**R²** = 1 − Σ(residual²) / Σ(y − ȳ)² says what fraction of the variation the line explains (1 is a perfect fit).\n\n**Linearise** curved laws first. Radioactive decay y = A e^(−kt) becomes a straight line after taking logs: ln y = ln A − k t. Fit a line to (t, ln y): the slope is −k and the intercept is ln A. The same trick turns power laws into lines on log-log axes. For general curves use `scipy.optimize.curve_fit`.",
   "task": "### Task\nUse the formulas (not `np.polyfit`) for parts 1 and 2:\n\n1. `fit_line(x, y)` returns `(slope, intercept)` of the least-squares line.\n2. `r_squared(x, y, slope, intercept)` returns R² of that line for the data.\n3. `fit_exponential(t, y)` returns `(A, k)` for y = A e^(−kt), by fitting a line to ln y. All y values are positive.\n\nExample: `fit_line([0, 1, 2, 3], [1, 3, 5, 7])` → `(2.0, 1.0)`.",
   "starter": "import numpy as np\n\n\ndef fit_line(x, y):\n    \"\"\"Least-squares (slope, intercept).\"\"\"\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    slope = (y[-1] - y[0]) / (x[-1] - x[0])   # just joins the end points\n    return slope, y[0] - slope * x[0]\n\n\ndef r_squared(x, y, slope, intercept):\n    \"\"\"Coefficient of determination of the line for the data.\"\"\"\n    return 0.0\n\n\ndef fit_exponential(t, y):\n    \"\"\"(A, k) for y = A * exp(-k t), fitted on ln y.\"\"\"\n    return 1.0, 0.0\n",
   "tests": [
    {
     "name": "Points exactly on a line",
     "code": "m, c = fit_line([0, 1, 2, 3], [1, 3, 5, 7])\nassert approx(m, 2.0) and approx(c, 1.0), f\"fit_line should give (2.0, 1.0), got ({m}, {c})\"\nr2 = r_squared([0, 1, 2, 3], [1, 3, 5, 7], m, c)\nassert approx(r2, 1.0), f\"A perfect fit has R² = 1, got {r2}\"\n"
    },
    {
     "name": "Ohm's law data",
     "code": "import numpy as np\nI = np.array([0.1, 0.2, 0.3, 0.4, 0.5])\nV = np.array([0.52, 0.98, 1.55, 2.03, 2.47])\nwant_m, want_c = np.polyfit(I, V, 1)\nm, c = fit_line(I, V)\nassert approx(m, want_m, tol=1e-9) and approx(c, want_c, tol=1e-9), f\"Expected slope {want_m:.6f} and intercept {want_c:.6f}, got {m:.6f} and {c:.6f}\"\n"
    },
    {
     "name": "R² of noisy data",
     "code": "import numpy as np\nrng = np.random.default_rng(11)\nx = np.linspace(0, 10, 40)\ny = 3 * x - 2 + rng.normal(scale=2.0, size=40)\nm, c = np.polyfit(x, y, 1)\nresid = y - (m * x + c)\nwant = 1 - (resid ** 2).sum() / ((y - y.mean()) ** 2).sum()\ngot = r_squared(x, y, m, c)\nassert approx(got, want, tol=1e-9), f\"R² should be {want:.6f}, got {got}\"\nassert r_squared(x, y, 0.0, float(y.mean())) < 0.01, \"a flat line through the mean explains nothing: R² should be about 0\"\n"
    },
    {
     "name": "Recover an exact decay law",
     "code": "import numpy as np\nt = np.linspace(0, 10, 11)\ny = 50 * np.exp(-0.3 * t)\nA, k = fit_exponential(t, y)\nassert approx(A, 50.0, tol=1e-9) and approx(k, 0.3, tol=1e-9), f\"Expected A = 50, k = 0.3, got A = {A}, k = {k}\"\n"
    },
    {
     "name": "Decay counts from a lab",
     "code": "import numpy as np\nt = np.array([0, 1, 2, 3, 4, 5, 6.0])\ncounts = np.array([1020, 790, 615, 470, 371, 290, 222.0])\nslope, inter = np.polyfit(t, np.log(counts), 1)\nA, k = fit_exponential(t, counts)\nassert approx(k, -slope, tol=1e-9), f\"k should be {-slope:.6f}, got {k}\"\nassert approx(A, np.exp(inter), tol=1e-9), f\"A should be {np.exp(inter):.4f}, got {A}\"\n"
    }
   ],
   "hints": [
    "Compute `dx = x - x.mean()` and `dy = y - y.mean()`; then `slope = (dx * dy).sum() / (dx ** 2).sum()` and `intercept = y.mean() - slope * x.mean()`.",
    "R²: `resid = y - (slope * x + intercept)`, then `1 - (resid ** 2).sum() / ((y - y.mean()) ** 2).sum()`.",
    "`fit_exponential`: `m, c = fit_line(t, np.log(y))`, then `A = np.exp(c)` and `k = -m`."
   ],
   "solution": "import numpy as np\n\n\ndef fit_line(x, y):\n    \"\"\"Least-squares (slope, intercept).\"\"\"\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    dx, dy = x - x.mean(), y - y.mean()\n    slope = (dx * dy).sum() / (dx ** 2).sum()\n    return float(slope), float(y.mean() - slope * x.mean())\n\n\ndef r_squared(x, y, slope, intercept):\n    \"\"\"Coefficient of determination of the line for the data.\"\"\"\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    resid = y - (slope * x + intercept)\n    return float(1 - (resid ** 2).sum() / ((y - y.mean()) ** 2).sum())\n\n\ndef fit_exponential(t, y):\n    \"\"\"(A, k) for y = A * exp(-k t), fitted on ln y.\"\"\"\n    m, c = fit_line(t, np.log(np.asarray(y, dtype=float)))\n    return float(np.exp(c)), -m\n",
   "packages": [
    "numpy"
   ]
  },
  {
   "id": "py-sci-problems-01",
   "track": "py-sci-problems",
   "title": "Physics: projectile motion",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "kinematics",
    "trigonometry",
    "radians",
    "quadratic equations"
   ],
   "theory": "### Throwing things\nIgnoring air resistance, a projectile launched at speed v₀ and angle θ moves with constant horizontal velocity and constant downward acceleration g:\n\nx(t) = v₀ cos θ · t,   y(t) = h + v₀ sin θ · t − ½ g t²\n\nOn level ground (h = 0) this gives\n\n- time of flight T = 2 v₀ sin θ / g\n- maximum height H = (v₀ sin θ)² / (2g)\n- range R = v₀² sin 2θ / g, largest at 45°; angles θ and 90° − θ give the same range\n\n```python\nimport math\ntheta = math.radians(30)          # math.sin/cos expect radians\nvx, vy = 20 * math.cos(theta), 20 * math.sin(theta)\nprint(round(vx, 2), round(vy, 2)) # 17.32 10.0\n```\n\nLaunched from a height h, the stone lands when y(t) = 0. That is a quadratic in t, and the positive root is\n\nt = (v₀ sin θ + √((v₀ sin θ)² + 2 g h)) / g\n\nA cricket ball hit for six at Chinnaswamy Stadium starts about a metre above the ground, so this version matters (though so does air drag).",
   "task": "### Task\n1. `projectile(v0, angle_deg, g=9.81)` returns the tuple `(time_of_flight, max_height, range)` for a launch from level ground. The angle is in **degrees**.\n2. `range_from_height(v0, angle_deg, h, g=9.81)` returns the horizontal distance travelled before landing when launched from height `h` above the ground.\n\nExample: `projectile(20, 45)` → about `(2.883, 10.194, 40.775)`.",
   "starter": "import math\n\n\ndef projectile(v0, angle_deg, g=9.81):\n    \"\"\"(time of flight, max height, range) on level ground.\"\"\"\n    return (0.0, 0.0, 0.0)\n\n\ndef range_from_height(v0, angle_deg, h, g=9.81):\n    \"\"\"Horizontal distance when launched from height h.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "45 degrees at 20 m/s",
     "code": "got = projectile(20, 45)\nassert approx(got, (2.8832, 10.1937, 40.7747), tol=1e-4), f\"projectile(20, 45) should be about (2.8832, 10.1937, 40.7747), got {got}\"\n"
    },
    {
     "name": "Straight up",
     "code": "T, H, R = projectile(10, 90)\nassert approx(T, 20 / 9.81) and approx(H, 100 / 19.62), f\"Thrown straight up at 10 m/s: T = {20 / 9.81:.4f}, H = {100 / 19.62:.4f}; got T = {T}, H = {H}\"\nassert abs(R) < 1e-9, f\"Thrown straight up, the range should be 0, got {R}\"\n"
    },
    {
     "name": "Complementary angles give the same range",
     "code": "r30 = projectile(25, 30)[2]\nr60 = projectile(25, 60)[2]\nassert approx(r30, r60), f\"30° and 60° should give the same range, got {r30} and {r60}\"\nassert projectile(25, 45)[2] > r30, \"45° should give the longest range\"\n"
    },
    {
     "name": "On the Moon",
     "code": "earth = projectile(15, 40)\nmoon = projectile(15, 40, g=1.62)\nassert approx(moon[2] / earth[2], 9.81 / 1.62), f\"The range scales as 1/g, ratio should be {9.81 / 1.62:.4f}, got {moon[2] / earth[2]}\"\n"
    },
    {
     "name": "Launching from a height",
     "code": "import math\ngot = range_from_height(10, 0, 20)\nassert approx(got, 10 * math.sqrt(40 / 9.81)), f\"Horizontal launch at 10 m/s from 20 m should travel {10 * math.sqrt(40 / 9.81):.4f} m, got {got}\"\nassert approx(range_from_height(20, 45, 0), projectile(20, 45)[2]), \"with h = 0 it should match the level-ground range\"\nth = math.radians(40)\nvy = 35 * math.sin(th)\nt = (vy + math.sqrt(vy ** 2 + 2 * 9.81 * 1.2)) / 9.81\ngot = range_from_height(35, 40, 1.2)\nassert approx(got, 35 * math.cos(th) * t), f\"A cricket shot at 35 m/s, 40°, from 1.2 m should carry {35 * math.cos(th) * t:.3f} m, got {got}\"\n"
    }
   ],
   "hints": [
    "Convert first: `th = math.radians(angle_deg)`, then `vx = v0 * math.cos(th)` and `vy = v0 * math.sin(th)`.",
    "Level ground: `T = 2 * vy / g`, `H = vy ** 2 / (2 * g)`, `R = vx * T`.",
    "From a height: `t = (vy + math.sqrt(vy ** 2 + 2 * g * h)) / g`, then the distance is `vx * t`."
   ],
   "solution": "import math\n\n\ndef projectile(v0, angle_deg, g=9.81):\n    \"\"\"(time of flight, max height, range) on level ground.\"\"\"\n    th = math.radians(angle_deg)\n    vx, vy = v0 * math.cos(th), v0 * math.sin(th)\n    T = 2 * vy / g\n    H = vy ** 2 / (2 * g)\n    return (T, H, vx * T)\n\n\ndef range_from_height(v0, angle_deg, h, g=9.81):\n    \"\"\"Horizontal distance when launched from height h.\"\"\"\n    th = math.radians(angle_deg)\n    vx, vy = v0 * math.cos(th), v0 * math.sin(th)\n    t = (vy + math.sqrt(vy ** 2 + 2 * g * h)) / g\n    return vx * t\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-02",
   "track": "py-sci-problems",
   "title": "Physics: unit conversion",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "units",
    "dictionaries",
    "conversion factors",
    "affine transformations"
   ],
   "theory": "### Convert through a base unit\nMixing units has wrecked real missions (NASA's Mars Climate Orbiter was lost in 1999 over pound-seconds versus newton-seconds). The robust approach: store how many **base units** (here metres) each unit is worth, convert the input to the base, then to the target.\n\n```python\nTO_METRE = {\"m\": 1.0, \"km\": 1000.0, \"cm\": 0.01, \"ft\": 0.3048}\n\ndef convert(value, src, dst):\n    return value * TO_METRE[src] / TO_METRE[dst]\n\nprint(convert(3, \"ft\", \"cm\"))      # 91.44\n```\n\nWith n units you need only n factors instead of n² pairwise rules, and adding a unit is one line.\n\n**Temperature is different**: the scales have different zeros, so the conversion is not a pure factor. Go through kelvin:\n\n- K = C + 273.15\n- C = (F − 32) × 5/9\n\nSo F → K is: convert F to C, then add 273.15. Use a dictionary lookup with `if unit not in table: raise ValueError(...)` so a typo like `\"kms\"` fails loudly instead of giving a wrong number.",
   "task": "### Task\n1. `convert_length(value, from_unit, to_unit)` supports `\"m\"`, `\"km\"`, `\"cm\"`, `\"mm\"`, `\"um\"` (micrometre), `\"nm\"`, `\"in\"` (0.0254 m), `\"ft\"` (0.3048 m), `\"mi\"` (1609.344 m), `\"AU\"` (1.495978707e11 m) and `\"ly\"` (light-year, 9.4607304725808e15 m).\n2. `convert_temperature(value, from_unit, to_unit)` converts between `\"C\"`, `\"F\"` and `\"K\"`.\n\nBoth raise `ValueError` for an unknown unit. Examples: `convert_length(1, \"mi\", \"km\")` → `1.609344`; `convert_temperature(98.6, \"F\", \"C\")` → `37.0`.",
   "starter": "TO_METRE = {\"m\": 1.0, \"km\": 1000.0}   # TODO: add the other units\n\n\ndef convert_length(value, from_unit, to_unit):\n    \"\"\"Convert a length between units.\"\"\"\n    return value * TO_METRE[from_unit] / TO_METRE[to_unit]\n\n\ndef convert_temperature(value, from_unit, to_unit):\n    \"\"\"Convert a temperature between C, F and K.\"\"\"\n    return value\n",
   "tests": [
    {
     "name": "Metric lengths",
     "code": "for args, want in [((5, \"km\", \"m\"), 5000.0), ((550, \"nm\", \"um\"), 0.55), ((2.5, \"cm\", \"mm\"), 25.0), ((1, \"m\", \"m\"), 1.0)]:\n    got = convert_length(*args)\n    assert approx(got, want), f\"convert_length{args} should be {want}, got {got}\"\n"
    },
    {
     "name": "Imperial and astronomical lengths",
     "code": "for args, want in [((1, \"mi\", \"km\"), 1.609344), ((12, \"in\", \"ft\"), 1.0), ((1, \"ly\", \"AU\"), 63241.07708426628), ((100, \"ft\", \"m\"), 30.48)]:\n    got = convert_length(*args)\n    assert approx(got, want), f\"convert_length{args} should be {want}, got {got}\"\n"
    },
    {
     "name": "Temperatures",
     "code": "for args, want in [((100, \"C\", \"F\"), 212.0), ((98.6, \"F\", \"C\"), 37.0), ((0, \"K\", \"C\"), -273.15), ((-40, \"C\", \"F\"), -40.0), ((300, \"K\", \"F\"), 80.33), ((25, \"C\", \"K\"), 298.15), ((21.5, \"C\", \"C\"), 21.5)]:\n    got = convert_temperature(*args)\n    assert approx(got, want), f\"convert_temperature{args} should be {want}, got {got}\"\n"
    },
    {
     "name": "Unknown units raise ValueError",
     "code": "for fn, args in [(convert_length, (1, \"kms\", \"m\")), (convert_length, (1, \"m\", \"parsec\")), (convert_temperature, (1, \"C\", \"R\"))]:\n    try:\n        fn(*args)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f\"{fn.__name__}{args} should raise ValueError\")\n"
    }
   ],
   "hints": [
    "Fill `TO_METRE` with all eleven units, e.g. `\"um\": 1e-6` and `\"AU\": 1.495978707e11`.",
    "In `convert_length`, check `if from_unit not in TO_METRE or to_unit not in TO_METRE: raise ValueError(...)` before converting.",
    "For temperatures, write two helpers: one converting any unit to kelvin and one converting kelvin to any unit; then `from_k(to_k(value, src), dst)`."
   ],
   "solution": "TO_METRE = {\n    \"m\": 1.0, \"km\": 1000.0, \"cm\": 0.01, \"mm\": 1e-3, \"um\": 1e-6, \"nm\": 1e-9,\n    \"in\": 0.0254, \"ft\": 0.3048, \"mi\": 1609.344,\n    \"AU\": 1.495978707e11, \"ly\": 9.4607304725808e15,\n}\n\n\ndef convert_length(value, from_unit, to_unit):\n    \"\"\"Convert a length between units.\"\"\"\n    if from_unit not in TO_METRE or to_unit not in TO_METRE:\n        raise ValueError(f\"unknown unit: {from_unit!r} or {to_unit!r}\")\n    return value * TO_METRE[from_unit] / TO_METRE[to_unit]\n\n\ndef _to_kelvin(value, unit):\n    if unit == \"K\":\n        return value\n    if unit == \"C\":\n        return value + 273.15\n    if unit == \"F\":\n        return (value - 32) * 5 / 9 + 273.15\n    raise ValueError(f\"unknown temperature unit {unit!r}\")\n\n\ndef _from_kelvin(value, unit):\n    if unit == \"K\":\n        return value\n    if unit == \"C\":\n        return value - 273.15\n    if unit == \"F\":\n        return (value - 273.15) * 9 / 5 + 32\n    raise ValueError(f\"unknown temperature unit {unit!r}\")\n\n\ndef convert_temperature(value, from_unit, to_unit):\n    \"\"\"Convert a temperature between C, F and K.\"\"\"\n    return _from_kelvin(_to_kelvin(value, from_unit), to_unit)\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-03",
   "track": "py-sci-problems",
   "title": "Chemistry: molar mass from a formula",
   "difficulty": 3,
   "mode": "function",
   "concepts": [
    "parsing",
    "stacks",
    "dictionaries",
    "chemical formulas"
   ],
   "theory": "### Reading a chemical formula\nA formula is a sequence of **element symbols** (a capital letter, maybe followed by a lower-case letter: `C`, `Ca`, `Cl`), each with an optional **count** (missing means 1). Without brackets a regular expression finds all the pairs:\n\n```python\nimport re\nprint(re.findall(r\"([A-Z][a-z]?)(\\d*)\", \"C6H12O6\"))\n# [('C', '6'), ('H', '12'), ('O', '6')]\n```\n\n**Brackets** multiply a whole group: `Ca(OH)2` has 1 Ca, 2 O and 2 H, and groups can nest, as in potassium ferrocyanide `K4(Fe(CN)6)`. Nesting is exactly what a **stack** handles:\n\n- start with a stack holding one empty dict of counts;\n- on `(` push a new empty dict;\n- on an element, add its count to the dict on top;\n- on `)`, read the number after it (default 1), pop the top dict, and add each count × number into the dict below.\n\nWalk through the string with an index `i`, reading multi-letter symbols and multi-digit numbers with small inner loops. The molar mass is then Σ count × atomic mass: for water, 2 × 1.008 + 15.999 = 18.015 g/mol.",
   "task": "### Task\n1. `parse_formula(formula)` returns a dict mapping each element to its total number of atoms, handling (possibly nested) parentheses. `parse_formula(\"Al2(SO4)3\")` → `{\"Al\": 2, \"S\": 3, \"O\": 12}`.\n2. `molar_mass(formula)` returns the molar mass in g/mol using the `ATOMIC_MASS` table in the starter. Raise `ValueError` if the formula contains an element that is not in the table.\n\nExample: `molar_mass(\"C6H12O6\")` → `180.156`.",
   "starter": "ATOMIC_MASS = {\n    \"H\": 1.008, \"He\": 4.0026, \"Li\": 6.94, \"B\": 10.81, \"C\": 12.011,\n    \"N\": 14.007, \"O\": 15.999, \"F\": 18.998, \"Na\": 22.990, \"Mg\": 24.305,\n    \"Al\": 26.982, \"Si\": 28.085, \"P\": 30.974, \"S\": 32.06, \"Cl\": 35.45,\n    \"K\": 39.098, \"Ca\": 40.078, \"Mn\": 54.938, \"Fe\": 55.845, \"Cu\": 63.546,\n    \"Zn\": 65.38, \"Br\": 79.904, \"Ag\": 107.87, \"I\": 126.90, \"Ba\": 137.33,\n}\n\n\ndef parse_formula(formula):\n    \"\"\"Map element -> number of atoms, e.g. 'Ca(OH)2' -> {'Ca': 1, 'O': 2, 'H': 2}.\"\"\"\n    counts = {}\n    return counts\n\n\ndef molar_mass(formula):\n    \"\"\"Molar mass in g/mol.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "Formulas without brackets",
     "code": "cases = {\"H2O\": {\"H\": 2, \"O\": 1}, \"C6H12O6\": {\"C\": 6, \"H\": 12, \"O\": 6},\n         \"NaCl\": {\"Na\": 1, \"Cl\": 1}, \"C12H22O11\": {\"C\": 12, \"H\": 22, \"O\": 11}}\nfor f, want in cases.items():\n    got = parse_formula(f)\n    assert got == want, f\"parse_formula({f!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Formulas with brackets",
     "code": "cases = {\"Ca(OH)2\": {\"Ca\": 1, \"O\": 2, \"H\": 2}, \"Al2(SO4)3\": {\"Al\": 2, \"S\": 3, \"O\": 12},\n         \"(CH3)3COH\": {\"C\": 4, \"H\": 10, \"O\": 1}, \"Mg(OH)2\": {\"Mg\": 1, \"O\": 2, \"H\": 2}}\nfor f, want in cases.items():\n    got = parse_formula(f)\n    assert got == want, f\"parse_formula({f!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Nested brackets",
     "code": "cases = {\"K4(Fe(CN)6)\": {\"K\": 4, \"Fe\": 1, \"C\": 6, \"N\": 6},\n         \"Mg3(Fe(CN)6)2\": {\"Mg\": 3, \"Fe\": 2, \"C\": 12, \"N\": 12}}\nfor f, want in cases.items():\n    got = parse_formula(f)\n    assert got == want, f\"parse_formula({f!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Molar masses",
     "code": "cases = {\"H2O\": 18.015, \"C6H12O6\": 180.156, \"NaCl\": 58.44, \"Ca(OH)2\": 74.092, \"Al2(SO4)3\": 342.132, \"C12H22O11\": 342.297}\nfor f, want in cases.items():\n    got = molar_mass(f)\n    assert approx(got, want), f\"molar_mass({f!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Unknown elements raise ValueError",
     "code": "try:\n    molar_mass(\"Xy2O\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"molar_mass('Xy2O') should raise ValueError: Xy is not an element in the table\")\n"
    }
   ],
   "hints": [
    "Keep `stack = [{}]` and an index `i`. If `formula[i]` is upper-case, the symbol continues while the next characters are lower-case; the count is the run of digits after it (`int(...)`, or 1 if there are none).",
    "On `\"(\"` do `stack.append({})`. On `\")\"`, read the multiplier after it, then `group = stack.pop()` and add `count * mult` for each element into `stack[-1]`.",
    "`molar_mass`: loop over `parse_formula(formula).items()`; if an element is missing from `ATOMIC_MASS` raise `ValueError`, otherwise add `ATOMIC_MASS[el] * n`."
   ],
   "solution": "ATOMIC_MASS = {\n    \"H\": 1.008, \"He\": 4.0026, \"Li\": 6.94, \"B\": 10.81, \"C\": 12.011,\n    \"N\": 14.007, \"O\": 15.999, \"F\": 18.998, \"Na\": 22.990, \"Mg\": 24.305,\n    \"Al\": 26.982, \"Si\": 28.085, \"P\": 30.974, \"S\": 32.06, \"Cl\": 35.45,\n    \"K\": 39.098, \"Ca\": 40.078, \"Mn\": 54.938, \"Fe\": 55.845, \"Cu\": 63.546,\n    \"Zn\": 65.38, \"Br\": 79.904, \"Ag\": 107.87, \"I\": 126.90, \"Ba\": 137.33,\n}\n\n\ndef _read_number(s, i):\n    \"\"\"Read digits starting at s[i]; return (number or 1, next index).\"\"\"\n    j = i\n    while j < len(s) and s[j].isdigit():\n        j += 1\n    return (int(s[i:j]) if j > i else 1), j\n\n\ndef parse_formula(formula):\n    \"\"\"Map element -> number of atoms, e.g. 'Ca(OH)2' -> {'Ca': 1, 'O': 2, 'H': 2}.\"\"\"\n    stack = [{}]\n    i = 0\n    while i < len(formula):\n        ch = formula[i]\n        if ch == \"(\":\n            stack.append({})\n            i += 1\n        elif ch == \")\":\n            mult, i = _read_number(formula, i + 1)\n            group = stack.pop()\n            for el, n in group.items():\n                stack[-1][el] = stack[-1].get(el, 0) + n * mult\n        elif ch.isupper():\n            j = i + 1\n            while j < len(formula) and formula[j].islower():\n                j += 1\n            el = formula[i:j]\n            n, i = _read_number(formula, j)\n            stack[-1][el] = stack[-1].get(el, 0) + n\n        else:\n            raise ValueError(f\"unexpected character {ch!r} in {formula!r}\")\n    if len(stack) != 1:\n        raise ValueError(f\"unbalanced parentheses in {formula!r}\")\n    return stack[0]\n\n\ndef molar_mass(formula):\n    \"\"\"Molar mass in g/mol.\"\"\"\n    total = 0.0\n    for el, n in parse_formula(formula).items():\n        if el not in ATOMIC_MASS:\n            raise ValueError(f\"unknown element {el!r}\")\n        total += ATOMIC_MASS[el] * n\n    return total\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-04",
   "track": "py-sci-problems",
   "title": "Chemistry: pH of solutions",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "logarithms",
    "pH",
    "weak acids",
    "quadratic equations",
    "buffers"
   ],
   "theory": "### pH in a few lines of Python\npH = −log₁₀[H⁺], with concentrations in mol/L. At 25 °C water's ion product is [H⁺][OH⁻] = 10⁻¹⁴, so pH + pOH = 14.\n\n- **Strong acid** (HCl, fully dissociated): [H⁺] = c, so pH = −log₁₀ c.\n- **Strong base** (NaOH): [OH⁻] = c, so pH = 14 + log₁₀ c.\n- **Weak acid** HA with dissociation constant Ka: if x = [H⁺], then Ka = x² / (c − x), i.e. x² + Ka·x − Ka·c = 0. Take the positive root x = (−Ka + √(Ka² + 4·Ka·c)) / 2.\n- **Buffer** (Henderson–Hasselbalch): pH = pKa + log₁₀([A⁻] / [HA]).\n\n```python\nimport math\nka, c = 1.8e-5, 0.1                     # acetic acid (vinegar is about 0.8 M)\nx = (-ka + math.sqrt(ka**2 + 4*ka*c)) / 2\nprint(round(-math.log10(x), 3))         # 2.875\nprint(round(-math.log10(math.sqrt(ka * c)), 3))   # 2.872 (textbook shortcut)\n```\n\nThe shortcut x ≈ √(Ka·c) assumes x ≪ c; it fails for dilute or stronger acids, so solve the quadratic. (We ignore the H⁺ from water itself, which only matters below about 10⁻⁶ M.)",
   "task": "### Task\nWrite, using `math.log10` and `math.sqrt`:\n\n1. `ph_strong_acid(c)`\n2. `ph_strong_base(c)`\n3. `ph_weak_acid(c, ka)`, solving the quadratic exactly (not the √(Ka·c) shortcut)\n4. `buffer_ph(pka, base_conc, acid_conc)`\n\nExamples: `ph_strong_acid(0.01)` → `2.0`, `ph_weak_acid(0.1, 1.8e-5)` → `2.8753...`, `buffer_ph(4.76, 0.2, 0.1)` → `5.061...`.",
   "starter": "import math\n\n\ndef ph_strong_acid(c):\n    \"\"\"pH of a strong monoprotic acid of concentration c (mol/L).\"\"\"\n    return 7.0\n\n\ndef ph_strong_base(c):\n    \"\"\"pH of a strong base giving c mol/L of OH-.\"\"\"\n    return 7.0\n\n\ndef ph_weak_acid(c, ka):\n    \"\"\"pH of a weak acid, solving x² + Ka x - Ka c = 0.\"\"\"\n    return -math.log10(math.sqrt(ka * c))   # the shortcut: replace it\n\n\ndef buffer_ph(pka, base_conc, acid_conc):\n    \"\"\"Henderson-Hasselbalch buffer pH.\"\"\"\n    return pka\n",
   "tests": [
    {
     "name": "Strong acids",
     "code": "for c, want in [(0.01, 2.0), (1e-3, 3.0), (0.5, 0.30103)]:\n    got = ph_strong_acid(c)\n    assert approx(got, want, tol=1e-5), f\"ph_strong_acid({c}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Strong bases",
     "code": "for c, want in [(0.01, 12.0), (1e-4, 10.0), (0.05, 12.69897)]:\n    got = ph_strong_base(c)\n    assert approx(got, want, tol=1e-5), f\"ph_strong_base({c}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Acetic acid",
     "code": "got = ph_weak_acid(0.1, 1.8e-5)\nassert approx(got, 2.875277, tol=1e-5), f\"ph_weak_acid(0.1, 1.8e-5) should be about 2.8753, got {got}\"\n"
    },
    {
     "name": "Dilute weak acid: the shortcut is not good enough",
     "code": "got = ph_weak_acid(1e-4, 1.8e-5)\nassert approx(got, 4.463814, tol=1e-5), f\"ph_weak_acid(1e-4, 1.8e-5) should be about 4.4638 (the shortcut gives 4.372), got {got}\"\n"
    },
    {
     "name": "A very strong 'weak' acid behaves like a strong one",
     "code": "got = ph_weak_acid(0.01, 1e3)\nassert approx(got, 2.0, tol=1e-4), f\"With a huge Ka the acid dissociates fully: pH ≈ 2, got {got}\"\n"
    },
    {
     "name": "Buffers",
     "code": "assert approx(buffer_ph(4.76, 0.1, 0.1), 4.76), f\"Equal amounts give pH = pKa, got {buffer_ph(4.76, 0.1, 0.1)}\"\ngot = buffer_ph(4.76, 0.2, 0.1)\nassert approx(got, 4.76 + 0.30103, tol=1e-5), f\"buffer_ph(4.76, 0.2, 0.1) should be about 5.06103, got {got}\"\ngot = buffer_ph(7.21, 0.05, 0.5)\nassert approx(got, 6.21), f\"buffer_ph(7.21, 0.05, 0.5) should be 6.21, got {got}\"\n"
    }
   ],
   "hints": [
    "The strong cases are one line each: `-math.log10(c)` and `14 + math.log10(c)`.",
    "Weak acid: `x = (-ka + math.sqrt(ka ** 2 + 4 * ka * c)) / 2`, then return `-math.log10(x)`.",
    "Buffer: `pka + math.log10(base_conc / acid_conc)`."
   ],
   "solution": "import math\n\n\ndef ph_strong_acid(c):\n    \"\"\"pH of a strong monoprotic acid of concentration c (mol/L).\"\"\"\n    return -math.log10(c)\n\n\ndef ph_strong_base(c):\n    \"\"\"pH of a strong base giving c mol/L of OH-.\"\"\"\n    return 14 + math.log10(c)\n\n\ndef ph_weak_acid(c, ka):\n    \"\"\"pH of a weak acid, solving x² + Ka x - Ka c = 0.\"\"\"\n    x = (-ka + math.sqrt(ka ** 2 + 4 * ka * c)) / 2\n    return -math.log10(x)\n\n\ndef buffer_ph(pka, base_conc, acid_conc):\n    \"\"\"Henderson-Hasselbalch buffer pH.\"\"\"\n    return pka + math.log10(base_conc / acid_conc)\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-05",
   "track": "py-sci-problems",
   "title": "Biology: GC content and reverse complement",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "DNA strings",
    "counting",
    "str.translate",
    "validation"
   ],
   "theory": "### DNA as text\nA DNA strand is a string over the alphabet A, C, G, T. Two quick but important computations:\n\n**GC content**, the percentage of G and C bases. G–C pairs have three hydrogen bonds (A–T only two), so GC-rich DNA melts at higher temperatures, and GC content varies characteristically between organisms.\n\n**Reverse complement.** The two strands of the double helix run in opposite directions, with A pairing with T and C with G. To read the partner strand in the usual 5′→3′ direction, complement every base and reverse the string:\n\n```\n5'-AAAACCCGGT-3'   strand\n3'-TTTTGGGCCA-5'   partner (complement)\n   ACCGGGTTTT      partner read 5'->3' (reverse complement)\n```\n\n```python\ntable = str.maketrans(\"ACGT\", \"TGCA\")\nprint(\"GATTACA\".translate(table))        # CTAATGT\nprint(\"GATTACA\"[::-1])                   # ACATTAG\nprint(\"gattaca\".upper().count(\"A\"))      # 3\n```\n\nReal sequence files contain lower-case letters (often marking repeats) and sometimes junk, so normalise the case and validate the characters before trusting your results.",
   "task": "### Task\n1. `gc_content(dna)` returns the percentage (0 to 100) of bases that are G or C, ignoring case. Return `0.0` for an empty string.\n2. `reverse_complement(dna)` returns the reverse complement in upper case. Raise `ValueError` if the string contains anything other than A, C, G, T (in either case).\n\nExamples: `gc_content(\"AGCTATAG\")` → `37.5`; `reverse_complement(\"AAAACCCGGT\")` → `\"ACCGGGTTTT\"`.",
   "starter": "def gc_content(dna):\n    \"\"\"Percentage of G and C bases (case-insensitive).\"\"\"\n    return dna.count(\"G\") + dna.count(\"C\")\n\n\ndef reverse_complement(dna):\n    \"\"\"Reverse complement of a DNA string, in upper case.\"\"\"\n    return dna[::-1]\n",
   "tests": [
    {
     "name": "GC content of short strands",
     "code": "for s, want in [(\"AGCTATAG\", 37.5), (\"GGCC\", 100.0), (\"ATAT\", 0.0), (\"acgt\", 50.0), (\"GcGcAt\", 200 / 3)]:\n    got = gc_content(s)\n    assert approx(got, want), f\"gc_content({s!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "GC content of an empty string",
     "code": "got = gc_content(\"\")\nassert got == 0.0, f\"gc_content('') should be 0.0, got {got}\"\n"
    },
    {
     "name": "GC content of a longer sequence",
     "code": "s = \"CCACCCTCGTGGTATGGCTAGGCATTCAGGAACCGGAGAACGCTTCAGACCAGCCCGGACTGGGAACCTGCGGGCAGTAGGTGGAAT\"\ngot = gc_content(s)\nassert approx(got, 60.919540, tol=1e-6), f\"Expected 60.919540, got {got}\"\n"
    },
    {
     "name": "Reverse complements",
     "code": "for s, want in [(\"AAAACCCGGT\", \"ACCGGGTTTT\"), (\"GATTACA\", \"TGTAATC\"), (\"atgc\", \"GCAT\"), (\"GAATTC\", \"GAATTC\"), (\"\", \"\")]:\n    got = reverse_complement(s)\n    assert got == want, f\"reverse_complement({s!r}) should be {want!r}, got {got!r}\"\n"
    },
    {
     "name": "Invalid characters raise ValueError",
     "code": "for bad in [\"ATGX\", \"ACGU\", \"AC GT\"]:\n    try:\n        reverse_complement(bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f\"reverse_complement({bad!r}) should raise ValueError\")\n"
    }
   ],
   "hints": [
    "Upper-case first: `s = dna.upper()`. GC content is `100 * (s.count(\"G\") + s.count(\"C\")) / len(s)`, guarded for the empty string.",
    "Validate with `if set(s) - set(\"ACGT\"): raise ValueError(...)`, then `s.translate(str.maketrans(\"ACGT\", \"TGCA\"))[::-1]`."
   ],
   "solution": "def gc_content(dna):\n    \"\"\"Percentage of G and C bases (case-insensitive).\"\"\"\n    s = dna.upper()\n    if not s:\n        return 0.0\n    return 100 * (s.count(\"G\") + s.count(\"C\")) / len(s)\n\n\ndef reverse_complement(dna):\n    \"\"\"Reverse complement of a DNA string, in upper case.\"\"\"\n    s = dna.upper()\n    if set(s) - set(\"ACGT\"):\n        raise ValueError(f\"invalid DNA characters: {sorted(set(s) - set('ACGT'))}\")\n    return s.translate(str.maketrans(\"ACGT\", \"TGCA\"))[::-1]\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-06",
   "track": "py-sci-problems",
   "title": "Biology: from DNA to protein",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "transcription",
    "translation",
    "codons",
    "dictionaries",
    "string slicing"
   ],
   "theory": "### The central dogma in code\n**Transcription** copies DNA into messenger RNA, which uses U (uracil) instead of T. **Translation** reads the RNA three bases at a time; each triplet (a **codon**) stands for one amino acid, written as a one-letter code. `AUG` codes for methionine (M) and usually marks the start; `UAA`, `UAG` and `UGA` are **stop** codons.\n\n```python\nrna = \"AUGGCCUAA\"\ncodons = [rna[i:i + 3] for i in range(0, len(rna) - 2, 3)]\nprint(codons)                  # ['AUG', 'GCC', 'UAA']\n```\n\nThe starter builds `CODON_TABLE`, a dict of all 64 codons, from two short strings (a neat trick worth reading: the codon `abc` sits at position 16·i + 4·j + k when the bases are numbered U=0, C=1, A=2, G=3). Stop codons map to `\"*\"`.\n\nTo find a gene in raw DNA, transcribe it, look for the first `AUG` (`str.find`), and translate from there until the first stop codon. Real genes can start in any of six reading frames (three on each strand); here we use only the first `AUG` on the given strand.",
   "task": "### Task\n1. `transcribe(dna)` returns the RNA: upper case, with every T replaced by U.\n2. `translate(rna)` translates codons from the start of the string into a protein string, stopping at (and not including) the first stop codon. Ignore an incomplete codon at the end.\n3. `protein_from_dna(dna)` transcribes the DNA, finds the first `AUG`, and translates from there. Return `\"\"` if there is no `AUG`.\n\nExample: `translate(\"AUGUUUUAA\")` → `\"MF\"`.",
   "starter": "BASES = \"UCAG\"\nAMINO = \"FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG\"\n# The standard genetic code: 'UUU' -> 'F', ..., '*' marks a stop codon.\nCODON_TABLE = {a + b + c: AMINO[16 * i + 4 * j + k]\n               for i, a in enumerate(BASES)\n               for j, b in enumerate(BASES)\n               for k, c in enumerate(BASES)}\n\n\ndef transcribe(dna):\n    \"\"\"DNA -> RNA (T becomes U).\"\"\"\n    return dna\n\n\ndef translate(rna):\n    \"\"\"Translate RNA codons until the first stop codon.\"\"\"\n    return \"\"\n\n\ndef protein_from_dna(dna):\n    \"\"\"Protein encoded from the first AUG of the transcribed DNA.\"\"\"\n    return \"\"\n",
   "tests": [
    {
     "name": "transcribe",
     "code": "got = transcribe(\"GATGGAACTTGACTACGTAAATT\")\nassert got == \"GAUGGAACUUGACUACGUAAAUU\", f\"Expected 'GAUGGAACUUGACUACGUAAAUU', got {got!r}\"\nassert transcribe(\"atgc\") == \"AUGC\", f\"transcribe('atgc') should be 'AUGC', got {transcribe('atgc')!r}\"\n"
    },
    {
     "name": "translate short messages",
     "code": "for rna, want in [(\"AUGUUUUAA\", \"MF\"), (\"AUGGC\", \"M\"), (\"\", \"\"), (\"UAAAUG\", \"\"), (\"GGGAAACCC\", \"GKP\")]:\n    got = translate(rna)\n    assert got == want, f\"translate({rna!r}) should be {want!r}, got {got!r}\"\n"
    },
    {
     "name": "translate a longer message",
     "code": "rna = \"AUGGCCAUGGCGCCCAGAACUGAGAUCAAUAGUACCCGUAUUAACGGGUGA\"\ngot = translate(rna)\nassert got == \"MAMAPRTEINSTRING\", f\"Expected 'MAMAPRTEINSTRING', got {got!r}\"\n"
    },
    {
     "name": "protein_from_dna finds the start codon",
     "code": "for dna, want in [(\"CCATGGCCTGA\", \"MA\"), (\"TTTATGAAATAGGG\", \"MK\"), (\"GGGCCC\", \"\"), (\"atgtggtaa\", \"MW\")]:\n    got = protein_from_dna(dna)\n    assert got == want, f\"protein_from_dna({dna!r}) should be {want!r}, got {got!r}\"\n"
    }
   ],
   "hints": [
    "`transcribe` is `dna.upper().replace(\"T\", \"U\")`.",
    "In `translate`, loop `for i in range(0, len(rna) - 2, 3)`, look up `aa = CODON_TABLE[rna[i:i + 3]]`, `break` if `aa == \"*\"`, otherwise append it. Join at the end.",
    "`protein_from_dna`: `rna = transcribe(dna)`, `start = rna.find(\"AUG\")`; if `start == -1` return `\"\"`, else `translate(rna[start:])`."
   ],
   "solution": "BASES = \"UCAG\"\nAMINO = \"FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG\"\n# The standard genetic code: 'UUU' -> 'F', ..., '*' marks a stop codon.\nCODON_TABLE = {a + b + c: AMINO[16 * i + 4 * j + k]\n               for i, a in enumerate(BASES)\n               for j, b in enumerate(BASES)\n               for k, c in enumerate(BASES)}\n\n\ndef transcribe(dna):\n    \"\"\"DNA -> RNA (T becomes U).\"\"\"\n    return dna.upper().replace(\"T\", \"U\")\n\n\ndef translate(rna):\n    \"\"\"Translate RNA codons until the first stop codon.\"\"\"\n    protein = []\n    for i in range(0, len(rna) - 2, 3):\n        aa = CODON_TABLE[rna[i:i + 3]]\n        if aa == \"*\":\n            break\n        protein.append(aa)\n    return \"\".join(protein)\n\n\ndef protein_from_dna(dna):\n    \"\"\"Protein encoded from the first AUG of the transcribed DNA.\"\"\"\n    rna = transcribe(dna)\n    start = rna.find(\"AUG\")\n    if start == -1:\n        return \"\"\n    return translate(rna[start:])\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-07",
   "track": "py-sci-problems",
   "title": "Biology: point mutations",
   "difficulty": 1,
   "mode": "function",
   "concepts": [
    "Hamming distance",
    "zip",
    "mutations",
    "transitions and transversions"
   ],
   "theory": "### Counting differences\nWhen two DNA sequences of equal length are aligned base by base, the number of positions where they differ is the **Hamming distance**, a simple measure of how many point mutations separate them. `zip` walks through two sequences in step:\n\n```python\na, b = \"GATTACA\", \"GACTATA\"\ndiffs = [(x, y) for x, y in zip(a, b) if x != y]\nprint(len(diffs), diffs)     # 2 [('T', 'C'), ('C', 'T')]\n```\n\nNot all substitutions are equally likely. The bases come in two chemical families: **purines** (A, G, two rings) and **pyrimidines** (C, T, one ring).\n\n- A **transition** swaps within a family: A↔G or C↔T.\n- A **transversion** swaps between families, e.g. A↔C or G↔T.\n\nTransitions are chemically easier, so in real genomes the transition/transversion ratio is typically around 2, and much higher in some regions. Comparing this ratio with what random mutation would give (there are twice as many possible transversions) is a quick check on evolutionary models.",
   "task": "### Task\n1. `hamming(a, b)` returns the number of positions where the strings differ. Raise `ValueError` if their lengths differ.\n2. `ti_tv_ratio(a, b)` returns (number of transitions) / (number of transversions) as a float for two equal-length DNA strings. Return `None` if there are no transversions.\n\nExamples: `hamming(\"GATTACA\", \"GACTATA\")` → `2`; `ti_tv_ratio(\"GATTACA\", \"CATGACG\")` → `0.5`.",
   "starter": "def hamming(a, b):\n    \"\"\"Number of positions at which a and b differ.\"\"\"\n    return 0\n\n\ndef ti_tv_ratio(a, b):\n    \"\"\"Transitions / transversions, or None if there are no transversions.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "Hamming distances",
     "code": "for a, b, want in [(\"GATTACA\", \"GACTATA\", 2), (\"GAGCCTACTAACGGGAT\", \"CATCGTAATGACGGCCT\", 7), (\"ACGT\", \"ACGT\", 0), (\"\", \"\", 0)]:\n    got = hamming(a, b)\n    assert got == want, f\"hamming({a!r}, {b!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Different lengths raise ValueError",
     "code": "try:\n    hamming(\"ACGT\", \"ACG\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"hamming('ACGT', 'ACG') should raise ValueError\")\n"
    },
    {
     "name": "Transition/transversion ratios",
     "code": "for a, b, want in [(\"GATTACA\", \"CATGACG\", 0.5), (\"AAAAA\", \"GGCTA\", 1.0), (\"ACGT\", \"CATG\", 0.0)]:\n    got = ti_tv_ratio(a, b)\n    assert got is not None and approx(got, want), f\"ti_tv_ratio({a!r}, {b!r}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Only transitions gives None",
     "code": "got = ti_tv_ratio(\"AGCT\", \"GATC\")\nassert got is None, f\"AGCT -> GATC has 4 transitions and no transversions, so the ratio should be None, got {got}\"\ngot = ti_tv_ratio(\"ACGT\", \"ACGT\")\nassert got is None, f\"identical sequences have no transversions, expected None, got {got}\"\n"
    }
   ],
   "hints": [
    "`hamming`: check the lengths, then `sum(1 for x, y in zip(a, b) if x != y)`.",
    "Define `purines = {\"A\", \"G\"}`. For each differing pair, it is a transition if both bases are purines or both are not purines; otherwise it is a transversion."
   ],
   "solution": "def hamming(a, b):\n    \"\"\"Number of positions at which a and b differ.\"\"\"\n    if len(a) != len(b):\n        raise ValueError(\"sequences must have equal length\")\n    return sum(1 for x, y in zip(a, b) if x != y)\n\n\ndef ti_tv_ratio(a, b):\n    \"\"\"Transitions / transversions, or None if there are no transversions.\"\"\"\n    purines = {\"A\", \"G\"}\n    ti = tv = 0\n    for x, y in zip(a, b):\n        if x == y:\n            continue\n        if (x in purines) == (y in purines):\n            ti += 1\n        else:\n            tv += 1\n    if tv == 0:\n        return None\n    return ti / tv\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-08",
   "track": "py-sci-problems",
   "title": "Biology: counting k-mers",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "k-mers",
    "sliding window",
    "dictionaries",
    "Counter"
   ],
   "theory": "### Words in a genome\nA **k-mer** is a substring of length k. Sliding a window of width k along a sequence of length n gives n − k + 1 overlapping k-mers:\n\n```python\nfrom collections import Counter\n\nseq, k = \"GATTACA\", 3\nkmers = [seq[i:i + k] for i in range(len(seq) - k + 1)]\nprint(kmers)                 # ['GAT', 'ATT', 'TTA', 'TAC', 'ACA']\nprint(Counter(\"ACGTTACG\"[i:i + 2] for i in range(7)).most_common(1))\n# [('AC', 2)]\n```\n\nk-mer counts are everywhere in bioinformatics: genome assemblers stitch reads together through shared k-mers, and unusually frequent short words can mark biological signals. A famous example: the replication origin of bacteria contains repeated 9-mers called **DnaA boxes**, where the protein that starts DNA copying binds.\n\n`collections.Counter` is a dict that counts; `dict.get(key, 0) + 1` works just as well. To find **all** most frequent k-mers, compute the maximum count first, then collect every k-mer that reaches it. `str.find` and `str.count` skip overlapping matches (`\"AAAA\".count(\"AA\")` is 2, not 3), so use a sliding window for overlapping occurrences.",
   "task": "### Task\n1. `kmer_counts(seq, k)` returns a dict mapping each k-mer (overlapping) to its count; `{}` if `k > len(seq)`.\n2. `most_frequent_kmers(seq, k)` returns the **sorted** list of all k-mers with the highest count.\n3. `positions(seq, pattern)` returns the list of 0-based start positions of every (possibly overlapping) occurrence of `pattern` in `seq`.\n\nExample: `positions(\"GATATATGCATATACTT\", \"ATAT\")` → `[1, 3, 9]`.",
   "starter": "def kmer_counts(seq, k):\n    \"\"\"Counts of all overlapping k-mers of seq.\"\"\"\n    return {}\n\n\ndef most_frequent_kmers(seq, k):\n    \"\"\"Sorted list of the most frequent k-mers.\"\"\"\n    return []\n\n\ndef positions(seq, pattern):\n    \"\"\"0-based start positions of all (overlapping) occurrences of pattern.\"\"\"\n    return [seq.find(pattern)]\n",
   "tests": [
    {
     "name": "kmer_counts",
     "code": "got = kmer_counts(\"GATTACA\", 2)\nwant = {\"GA\": 1, \"AT\": 1, \"TT\": 1, \"TA\": 1, \"AC\": 1, \"CA\": 1}\nassert got == want, f\"kmer_counts('GATTACA', 2) should be {want}, got {got}\"\nassert kmer_counts(\"AAAA\", 2) == {\"AA\": 3}, f\"overlapping k-mers count: 'AAAA' has 3 'AA's, got {kmer_counts('AAAA', 2)}\"\nassert kmer_counts(\"ACG\", 5) == {}, \"k longer than the sequence gives {}\"\n"
    },
    {
     "name": "Most frequent 4-mers",
     "code": "got = most_frequent_kmers(\"ACGTTGCATGTCGCATGATGCATGAGAGCT\", 4)\nassert got == [\"CATG\", \"GCAT\"], f\"Expected ['CATG', 'GCAT'], got {got}\"\n"
    },
    {
     "name": "Most frequent k-mers: ties and single letters",
     "code": "assert most_frequent_kmers(\"ACGT\", 1) == [\"A\", \"C\", \"G\", \"T\"], f\"all four bases tie, got {most_frequent_kmers('ACGT', 1)}\"\nassert most_frequent_kmers(\"GGGTT\", 1) == [\"G\"], f\"G is most frequent, got {most_frequent_kmers('GGGTT', 1)}\"\n"
    },
    {
     "name": "Overlapping positions",
     "code": "for seq, pat, want in [(\"GATATATGCATATACTT\", \"ATAT\", [1, 3, 9]), (\"AAAA\", \"AA\", [0, 1, 2]), (\"ACGT\", \"TTT\", []), (\"CATCAT\", \"CAT\", [0, 3])]:\n    got = positions(seq, pat)\n    assert got == want, f\"positions({seq!r}, {pat!r}) should be {want}, got {got}\"\n"
    }
   ],
   "hints": [
    "Loop `for i in range(len(seq) - k + 1)` and count `seq[i:i + k]` with `counts[kmer] = counts.get(kmer, 0) + 1`.",
    "`best = max(counts.values())`, then `sorted(km for km, c in counts.items() if c == best)`.",
    "`positions`: `[i for i in range(len(seq) - len(pattern) + 1) if seq[i:i + len(pattern)] == pattern]`."
   ],
   "solution": "def kmer_counts(seq, k):\n    \"\"\"Counts of all overlapping k-mers of seq.\"\"\"\n    counts = {}\n    for i in range(len(seq) - k + 1):\n        kmer = seq[i:i + k]\n        counts[kmer] = counts.get(kmer, 0) + 1\n    return counts\n\n\ndef most_frequent_kmers(seq, k):\n    \"\"\"Sorted list of the most frequent k-mers.\"\"\"\n    counts = kmer_counts(seq, k)\n    if not counts:\n        return []\n    best = max(counts.values())\n    return sorted(km for km, c in counts.items() if c == best)\n\n\ndef positions(seq, pattern):\n    \"\"\"0-based start positions of all (overlapping) occurrences of pattern.\"\"\"\n    m = len(pattern)\n    return [i for i in range(len(seq) - m + 1) if seq[i:i + m] == pattern]\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-09",
   "track": "py-sci-problems",
   "title": "Maths: the Collatz conjecture",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "while loops",
    "memoisation",
    "caching",
    "experimental mathematics"
   ],
   "theory": "### A simple rule nobody can explain\nStart with any positive integer n. If it is even, halve it; if it is odd, replace it with 3n + 1. Repeat. Starting from 6:\n\n6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1   (8 steps)\n\nThe **Collatz conjecture** says every starting number eventually reaches 1. It has been checked by computer for every n up to about 2⁶⁸, yet nobody has a proof. Some small numbers take surprisingly long: 27 needs 111 steps and climbs as high as 9232 on the way.\n\nSearching for the longest chain below a limit repeats a lot of work, because chains merge: once 6 reaches 3, the rest of its path is the path of 3. **Memoisation** stores every answer you compute in a dict so it is never computed twice:\n\n```python\ncache = {1: 0}\n\ndef steps(n):\n    if n not in cache:\n        nxt = n // 2 if n % 2 == 0 else 3 * n + 1\n        cache[n] = 1 + steps(nxt)\n    return cache[n]\n```\n\n`functools.lru_cache` does the same with one decorator line. Exploring a conjecture numerically like this is called experimental mathematics.",
   "task": "### Task\n1. `collatz_sequence(n)` returns the list of numbers visited from `n` down to 1, including both. `collatz_sequence(6)` → `[6, 3, 10, 5, 16, 8, 4, 2, 1]`.\n2. `collatz_steps(n)` returns the number of steps to reach 1 (`collatz_steps(1)` is 0). Raise `ValueError` if `n < 1`.\n3. `longest_chain(limit)` returns `(start, steps)` for the starting value `1 <= start < limit` with the most steps; on a tie, the smaller start. Use a cache so that `longest_chain(10000)` is quick.\n\nExample: `longest_chain(10)` → `(9, 19)`.",
   "starter": "def collatz_sequence(n):\n    \"\"\"Numbers visited from n down to 1.\"\"\"\n    seq = [n]\n    return seq\n\n\ndef collatz_steps(n):\n    \"\"\"Number of Collatz steps from n to 1.\"\"\"\n    return 0\n\n\ndef longest_chain(limit):\n    \"\"\"(start, steps) with the most steps for 1 <= start < limit.\"\"\"\n    return (1, 0)\n",
   "tests": [
    {
     "name": "collatz_sequence",
     "code": "got = collatz_sequence(6)\nassert got == [6, 3, 10, 5, 16, 8, 4, 2, 1], f\"collatz_sequence(6) should be [6, 3, 10, 5, 16, 8, 4, 2, 1], got {got}\"\nassert collatz_sequence(1) == [1], f\"collatz_sequence(1) should be [1], got {collatz_sequence(1)}\"\nassert max(collatz_sequence(27)) == 9232, \"starting from 27 the sequence peaks at 9232\"\n"
    },
    {
     "name": "collatz_steps",
     "code": "for n, want in [(1, 0), (2, 1), (6, 8), (27, 111), (97, 118)]:\n    got = collatz_steps(n)\n    assert got == want, f\"collatz_steps({n}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Invalid starting values raise ValueError",
     "code": "for bad in (0, -5):\n    try:\n        collatz_steps(bad)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f\"collatz_steps({bad}) should raise ValueError\")\n"
    },
    {
     "name": "Longest chains for small limits",
     "code": "for limit, want in [(2, (1, 0)), (10, (9, 19)), (100, (97, 118)), (1000, (871, 178))]:\n    got = longest_chain(limit)\n    assert tuple(got) == want, f\"longest_chain({limit}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Longest chain below 10000",
     "code": "got = longest_chain(10000)\nassert tuple(got) == (6171, 261), f\"longest_chain(10000) should be (6171, 261), got {got}\"\n"
    }
   ],
   "hints": [
    "`collatz_sequence`: `while n != 1:` update n with the rule and append it.",
    "For speed, keep a module-level `cache = {1: 0}`. In `collatz_steps`, walk forward until you hit a number already in the cache, remembering the path, then fill in the cache for the path backwards.",
    "`longest_chain`: loop `for start in range(1, limit)` and keep the best `(start, steps)`, replacing it only when the steps are strictly larger (that keeps the smaller start on ties)."
   ],
   "solution": "_cache = {1: 0}\n\n\ndef collatz_sequence(n):\n    \"\"\"Numbers visited from n down to 1.\"\"\"\n    seq = [n]\n    while n != 1:\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n        seq.append(n)\n    return seq\n\n\ndef collatz_steps(n):\n    \"\"\"Number of Collatz steps from n to 1.\"\"\"\n    if n < 1:\n        raise ValueError(\"n must be a positive integer\")\n    path = []\n    while n not in _cache:\n        path.append(n)\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n    steps = _cache[n]\n    for m in reversed(path):\n        steps += 1\n        _cache[m] = steps\n    return steps\n\n\ndef longest_chain(limit):\n    \"\"\"(start, steps) with the most steps for 1 <= start < limit.\"\"\"\n    best = (1, 0)\n    for start in range(1, limit):\n        s = collatz_steps(start)\n        if s > best[1]:\n            best = (start, s)\n    return best\n",
   "packages": []
  },
  {
   "id": "py-sci-problems-10",
   "track": "py-sci-problems",
   "title": "Maths: Pascal's triangle and binomial probabilities",
   "difficulty": 2,
   "mode": "function",
   "concepts": [
    "Pascal's triangle",
    "binomial coefficients",
    "lists of lists",
    "probability"
   ],
   "theory": "### Each number is the sum of the two above it\n```\n        1\n       1 1\n      1 2 1\n     1 3 3 1\n    1 4 6 4 1\n```\n\nRow n of Pascal's triangle lists the **binomial coefficients** C(n, 0), C(n, 1), ..., C(n, n): the number of ways to choose k items out of n. Each new row starts and ends with 1, and every inner entry is the sum of the two entries above it:\n\n```python\nrow = [1, 3, 3, 1]\nnxt = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]\nprint(nxt)        # [1, 4, 6, 4, 1]\n```\n\nOnly additions are needed, so the numbers stay exact integers. Checks: row n sums to 2ⁿ and is symmetric.\n\n**Binomial probabilities.** If an event has probability p in each of n independent trials, the chance of exactly k successes is C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ. Genetics example: two carrier parents (Aa × Aa) have a 1/4 chance per child of an affected (aa) child, so for 4 children P(exactly one affected) = 4 × 0.25 × 0.75³ ≈ 0.42.",
   "task": "### Task\nBuild the coefficients by addition (don't use `math.comb`):\n\n1. `pascal_row(n)` returns row `n` as a list (row 0 is `[1]`).\n2. `pascal_triangle(n_rows)` returns the first `n_rows` rows as a list of lists (`[]` for 0 rows).\n3. `binomial_pmf(n, k, p)` returns C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ, taking C(n, k) from `pascal_row(n)`.\n\nExample: `pascal_row(4)` → `[1, 4, 6, 4, 1]`; `binomial_pmf(4, 2, 0.5)` → `0.375`.",
   "starter": "def pascal_row(n):\n    \"\"\"Row n of Pascal's triangle.\"\"\"\n    return [1] * (n + 1)\n\n\ndef pascal_triangle(n_rows):\n    \"\"\"The first n_rows rows of Pascal's triangle.\"\"\"\n    return []\n\n\ndef binomial_pmf(n, k, p):\n    \"\"\"Probability of exactly k successes in n trials.\"\"\"\n    return 0.0\n",
   "tests": [
    {
     "name": "First rows",
     "code": "for n, want in [(0, [1]), (1, [1, 1]), (2, [1, 2, 1]), (4, [1, 4, 6, 4, 1])]:\n    got = pascal_row(n)\n    assert got == want, f\"pascal_row({n}) should be {want}, got {got}\"\n"
    },
    {
     "name": "Big rows are exact",
     "code": "import math\nrow = pascal_row(30)\nassert row[15] == math.comb(30, 15), f\"pascal_row(30)[15] should be {math.comb(30, 15)}, got {row[15]}\"\nassert sum(pascal_row(20)) == 2 ** 20, \"row 20 should sum to 2**20\"\nr = pascal_row(25)\nassert r == r[::-1], \"rows are symmetric\"\n"
    },
    {
     "name": "pascal_triangle",
     "code": "want = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]\ngot = pascal_triangle(5)\nassert got == want, f\"pascal_triangle(5) should be {want}, got {got}\"\nassert pascal_triangle(0) == [], \"pascal_triangle(0) should be []\"\n"
    },
    {
     "name": "Binomial probabilities",
     "code": "assert approx(binomial_pmf(4, 2, 0.5), 0.375), f\"binomial_pmf(4, 2, 0.5) should be 0.375, got {binomial_pmf(4, 2, 0.5)}\"\ngot = binomial_pmf(4, 1, 0.25)\nassert approx(got, 0.421875), f\"One affected child out of 4 (p = 1/4): expected 0.421875, got {got}\"\nassert approx(binomial_pmf(5, 0, 0.1), 0.9 ** 5), \"zero successes: (1 - p)**n\"\n"
    },
    {
     "name": "Probabilities add up to 1",
     "code": "total = sum(binomial_pmf(10, k, 0.3) for k in range(11))\nassert approx(total, 1.0), f\"The probabilities for k = 0..10 should sum to 1, got {total}\"\n"
    }
   ],
   "hints": [
    "Start with `row = [1]` and repeat n times: `row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]`.",
    "`pascal_triangle(n_rows)` can be `[pascal_row(n) for n in range(n_rows)]`.",
    "`binomial_pmf`: `pascal_row(n)[k] * p ** k * (1 - p) ** (n - k)`."
   ],
   "solution": "def pascal_row(n):\n    \"\"\"Row n of Pascal's triangle.\"\"\"\n    row = [1]\n    for _ in range(n):\n        row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]\n    return row\n\n\ndef pascal_triangle(n_rows):\n    \"\"\"The first n_rows rows of Pascal's triangle.\"\"\"\n    return [pascal_row(n) for n in range(n_rows)]\n\n\ndef binomial_pmf(n, k, p):\n    \"\"\"Probability of exactly k successes in n trials.\"\"\"\n    return pascal_row(n)[k] * p ** k * (1 - p) ** (n - k)\n",
   "packages": []
  }
 ],
 "examples": [
  {
   "id": "ex-projectiles",
   "title": "Projectile trajectories (plot)",
   "description": "Trajectories of a ball thrown at 20 m/s at five different angles, drawn with Matplotlib. Try adding air resistance or changing g to the Moon's 1.62 m/s².",
   "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\ng = 9.81        # m/s²\nv0 = 20.0       # launch speed in m/s\n\nfig, ax = plt.subplots(figsize=(7, 4))\nfor angle in [15, 30, 45, 60, 75]:\n    th = np.radians(angle)\n    t_flight = 2 * v0 * np.sin(th) / g\n    t = np.linspace(0, t_flight, 200)\n    x = v0 * np.cos(th) * t\n    y = v0 * np.sin(th) * t - 0.5 * g * t ** 2\n    ax.plot(x, y, label=f\"{angle}°  (range {x[-1]:.1f} m)\")\n\nax.set_xlabel(\"horizontal distance (m)\")\nax.set_ylabel(\"height (m)\")\nax.set_title(\"Projectiles launched at 20 m/s\")\nax.set_ylim(bottom=0)\nax.grid(alpha=0.3)\nax.legend()\nplt.show()\n"
  },
  {
   "id": "ex-damped-oscillator",
   "title": "Damped harmonic oscillator (plot)",
   "description": "Solves x'' + 2ζωx' + ω²x = 0 with a hand-written RK4 solver and plots under-, critically and over-damped motion.",
   "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\n\ndef rk4(f, y0, t):\n    \"\"\"Integrate dy/dt = f(t, y) over the time grid t with RK4.\"\"\"\n    y = np.zeros((len(t), len(y0)))\n    y[0] = y0\n    for i in range(len(t) - 1):\n        h = t[i + 1] - t[i]\n        k1 = f(t[i], y[i])\n        k2 = f(t[i] + h / 2, y[i] + h * k1 / 2)\n        k3 = f(t[i] + h / 2, y[i] + h * k2 / 2)\n        k4 = f(t[i] + h, y[i] + h * k3)\n        y[i + 1] = y[i] + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)\n    return y\n\n\nomega = 2.0                        # natural angular frequency (rad/s)\nt = np.linspace(0, 12, 1200)\n\nfig, ax = plt.subplots(figsize=(7, 4))\nfor zeta, label in [(0.1, \"underdamped, ζ = 0.1\"),\n                    (1.0, \"critically damped, ζ = 1\"),\n                    (2.0, \"overdamped, ζ = 2\")]:\n    def f(t, y, zeta=zeta):\n        x, v = y\n        return np.array([v, -omega ** 2 * x - 2 * zeta * omega * v])\n    y = rk4(f, np.array([1.0, 0.0]), t)\n    ax.plot(t, y[:, 0], label=label)\n\nax.axhline(0, color=\"gray\", lw=0.8)\nax.set_xlabel(\"time (s)\")\nax.set_ylabel(\"displacement x\")\nax.set_title(\"Damped oscillator, x(0) = 1, v(0) = 0\")\nax.legend()\nplt.show()\n"
  },
  {
   "id": "ex-histogram",
   "title": "Histogram of random samples (plot)",
   "description": "Draws 10 000 normally distributed values from a seeded generator, plots their histogram and overlays the theoretical bell curve.",
   "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nrng = np.random.default_rng(2026)          # seeded: same plot every run\nmu, sigma = 165.0, 8.0                      # e.g. heights in cm\nsamples = rng.normal(mu, sigma, size=10_000)\nprint(f\"sample mean = {samples.mean():.2f}, sample std = {samples.std(ddof=1):.2f}\")\n\nx = np.linspace(mu - 4 * sigma, mu + 4 * sigma, 300)\npdf = np.exp(-(x - mu) ** 2 / (2 * sigma ** 2)) / (sigma * np.sqrt(2 * np.pi))\n\nfig, ax = plt.subplots(figsize=(7, 4))\nax.hist(samples, bins=50, density=True, alpha=0.6, label=\"10 000 samples\")\nax.plot(x, pdf, lw=2, label=\"normal distribution\")\nax.set_xlabel(\"value\")\nax.set_ylabel(\"probability density\")\nax.set_title(\"Random samples versus theory\")\nax.legend()\nplt.show()\n"
  },
  {
   "id": "ex-phase-portrait",
   "title": "Pendulum phase portrait (plot)",
   "description": "Streamlines of the pendulum equation θ'' = −(g/L) sin θ in the (θ, ω) plane, with the separatrix that divides swinging from spinning motion.",
   "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\ng_over_L = 1.0\ntheta = np.linspace(-2 * np.pi, 2 * np.pi, 41)\nomega = np.linspace(-3, 3, 31)\nTH, OM = np.meshgrid(theta, omega)\n\ndtheta = OM                          # dθ/dt = ω\ndomega = -g_over_L * np.sin(TH)      # dω/dt = -(g/L) sin θ\nspeed = np.sqrt(dtheta ** 2 + domega ** 2)\n\nfig, ax = plt.subplots(figsize=(8, 4.5))\nax.streamplot(TH, OM, dtheta, domega, color=speed, cmap=\"viridis\", density=1.3, linewidth=1)\n\n# Energy E = ω²/2 - (g/L) cos θ; the separatrix has E = g/L\nth_fine = np.linspace(-2 * np.pi, 2 * np.pi, 400)\nw_sep = np.sqrt(2 * g_over_L * (1 + np.cos(th_fine)))\nax.plot(th_fine, w_sep, \"r--\", lw=1.5, label=\"separatrix\")\nax.plot(th_fine, -w_sep, \"r--\", lw=1.5)\n\nax.set_xticks([-2 * np.pi, -np.pi, 0, np.pi, 2 * np.pi])\nax.set_xticklabels([\"-2π\", \"-π\", \"0\", \"π\", \"2π\"])\nax.set_xlabel(\"angle θ (rad)\")\nax.set_ylabel(\"angular velocity ω (rad/s)\")\nax.set_title(\"Phase portrait of a pendulum\")\nax.legend(loc=\"upper right\")\nplt.show()\n"
  },
  {
   "id": "ex-sympy-calculus",
   "title": "Symbolic calculus with SymPy",
   "description": "Derivatives, integrals, limits, series, exact roots, an ODE and matrix eigenvalues, all solved symbolically.",
   "code": "import sympy as sp\n\nx, t = sp.symbols(\"x t\")\nf = sp.sin(x) * sp.exp(-x)\n\nprint(\"f(x)           =\", f)\nprint(\"f'(x)          =\", sp.simplify(sp.diff(f, x)))\nprint(\"integral of f  =\", sp.simplify(sp.integrate(f, x)))\nprint(\"f from 0 to oo =\", sp.integrate(f, (x, 0, sp.oo)))\nprint(\"sin(x)/x, x->0 :\", sp.limit(sp.sin(x) / x, x, 0))\nprint(\"cos(x) series  :\", sp.series(sp.cos(x), x, 0, 8))\nprint(\"roots of x³ - 6x² + 11x - 6:\", sp.solve(x ** 3 - 6 * x ** 2 + 11 * x - 6, x))\n\n# Radioactive decay dN/dt = -k N, solved exactly\nk = sp.symbols(\"k\", positive=True)\nN = sp.Function(\"N\")\nprint(\"decay law      :\", sp.dsolve(sp.Eq(N(t).diff(t), -k * N(t)), N(t)))\n\n# Eigenvalues of a symmetric matrix (e.g. two coupled oscillators)\nM = sp.Matrix([[2, -1], [-1, 2]])\nprint(\"eigenvalues    :\", M.eigenvals())\n"
  },
  {
   "id": "ex-pandas-climate",
   "title": "A small pandas table: Bengaluru's climate",
   "description": "Builds a DataFrame of approximate monthly climate normals for Bengaluru, adds a season column, then summarises it with describe, groupby and sorting.",
   "code": "import pandas as pd\n\n# Approximate monthly climate normals for Bengaluru (illustrative values)\ndf = pd.DataFrame({\n    \"month\": [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\",\n              \"Jul\", \"Aug\", \"Sep\", \"Oct\", \"Nov\", \"Dec\"],\n    \"max_temp_C\": [27.9, 30.7, 33.1, 34.0, 32.7, 29.2,\n                   27.6, 27.6, 28.4, 28.0, 27.0, 26.1],\n    \"rain_mm\": [3, 7, 15, 46, 117, 106, 110, 147, 212, 168, 61, 17],\n})\n\nseason = {\"Dec\": \"winter\", \"Jan\": \"winter\", \"Feb\": \"winter\",\n          \"Mar\": \"summer\", \"Apr\": \"summer\", \"May\": \"summer\",\n          \"Jun\": \"SW monsoon\", \"Jul\": \"SW monsoon\", \"Aug\": \"SW monsoon\", \"Sep\": \"SW monsoon\",\n          \"Oct\": \"NE monsoon\", \"Nov\": \"NE monsoon\"}\ndf[\"season\"] = df[\"month\"].map(season)\n\nprint(df.to_string(index=False))\nprint(\"\\nSummary statistics:\")\nprint(df[[\"max_temp_C\", \"rain_mm\"]].describe().round(1))\nprint(\"\\nBy season:\")\nprint(df.groupby(\"season\").agg(mean_max_temp=(\"max_temp_C\", \"mean\"),\n                               total_rain=(\"rain_mm\", \"sum\")).round(1))\nprint(\"\\nHottest month:\", df.loc[df[\"max_temp_C\"].idxmax(), \"month\"])\nprint(\"Three wettest months:\")\nprint(df.nlargest(3, \"rain_mm\")[[\"month\", \"rain_mm\"]].to_string(index=False))\n"
  },
  {
   "id": "ex-monte-carlo-pi",
   "title": "Monte Carlo estimate of π",
   "description": "Estimates π from random points for growing sample sizes and shows that the error shrinks roughly like 1/√n.",
   "code": "import numpy as np\n\nrng = np.random.default_rng(42)\nprint(f\"{'n':>10} {'estimate':>10} {'error':>10} {'1/sqrt(n)':>10}\")\nfor n in [100, 1_000, 10_000, 100_000, 1_000_000]:\n    x = rng.random(n)\n    y = rng.random(n)\n    estimate = 4 * np.mean(x ** 2 + y ** 2 <= 1)\n    print(f\"{n:>10} {estimate:>10.5f} {abs(estimate - np.pi):>10.5f} {1 / np.sqrt(n):>10.5f}\")\n"
  },
  {
   "id": "ex-circuit",
   "title": "Solving linear equations: a resistor circuit",
   "description": "Mesh analysis of a three-loop resistor circuit leads to A·I = V, which NumPy solves in one call. The script also checks the residual and the condition number.",
   "code": "import numpy as np\n\n# Resistances in ohms and battery voltages in volts\nR1, R2, R3, R4, R5 = 10.0, 20.0, 30.0, 40.0, 50.0\nV1, V2 = 12.0, 9.0\n\n# Kirchhoff's voltage law around each loop (mesh currents I1, I2, I3)\nA = np.array([\n    [R1 + R2, -R2,           0.0],\n    [-R2,      R2 + R3 + R4, -R4],\n    [0.0,     -R4,           R4 + R5],\n])\nb = np.array([V1, 0.0, -V2])\n\nI = np.linalg.solve(A, b)\nfor k, current in enumerate(I, start=1):\n    print(f\"I{k} = {1000 * current:8.3f} mA\")\n\nprint(\"residual |A I - b| =\", np.linalg.norm(A @ I - b))\nprint(\"condition number   =\", round(np.linalg.cond(A), 2))\nprint(\"power in R2 (W)    =\", round(R2 * (I[0] - I[1]) ** 2, 5))\n"
  },
  {
   "id": "ex-prime-counting",
   "title": "Counting primes with a NumPy sieve",
   "description": "Sieves all primes below one million with boolean NumPy arrays, compares the prime-counting function π(x) with x / ln x, and counts twin primes.",
   "code": "import numpy as np\n\nN = 1_000_000\nis_p = np.ones(N + 1, dtype=bool)\nis_p[:2] = False\nfor p in range(2, int(N ** 0.5) + 1):\n    if is_p[p]:\n        is_p[p * p::p] = False          # cross out all multiples at once\nprimes = np.flatnonzero(is_p)\n\nprint(\"primes below one million:\", len(primes), \" largest:\", int(primes[-1]))\nprint(f\"{'x':>9} {'pi(x)':>8} {'x/ln x':>10} {'ratio':>7}\")\nfor x in [10, 100, 1_000, 10_000, 100_000, 1_000_000]:\n    count = int(np.searchsorted(primes, x, side=\"right\"))\n    estimate = x / np.log(x)\n    print(f\"{x:>9} {count:>8} {estimate:>10.1f} {count / estimate:>7.3f}\")\n\ntwins = int(np.sum(np.diff(primes) == 2))\nprint(\"twin prime pairs below one million:\", twins)\n"
  },
  {
   "id": "ex-dna-toolkit",
   "title": "A tiny DNA toolkit",
   "description": "GC content, reverse complement, transcription, translation and k-mer counts for a short gene, in plain Python.",
   "code": "from collections import Counter\n\nBASES = \"UCAG\"\nAMINO = \"FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG\"\nCODON = {a + b + c: AMINO[16 * i + 4 * j + k]\n         for i, a in enumerate(BASES) for j, b in enumerate(BASES) for k, c in enumerate(BASES)}\n\ndna = \"ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG\"\n\ngc = 100 * (dna.count(\"G\") + dna.count(\"C\")) / len(dna)\nrevcomp = dna.translate(str.maketrans(\"ACGT\", \"TGCA\"))[::-1]\nrna = dna.replace(\"T\", \"U\")\n\nprotein = \"\"\nfor i in range(0, len(rna) - 2, 3):\n    aa = CODON[rna[i:i + 3]]\n    if aa == \"*\":\n        break\n    protein += aa\n\nkmers = Counter(dna[i:i + 3] for i in range(len(dna) - 2))\n\nprint(\"DNA:               \", dna)\nprint(f\"length {len(dna)} bp, GC content {gc:.1f} %\")\nprint(\"reverse complement:\", revcomp)\nprint(\"mRNA:              \", rna)\nprint(\"protein:           \", protein)\nprint(\"most common 3-mers:\", kmers.most_common(3))\n"
  },
  {
   "id": "ex-root-race",
   "title": "Bisection versus Newton: a convergence race",
   "description": "Solves cos x = x with both methods and prints the error at every step, showing linear versus quadratic convergence.",
   "code": "import math\n\nf = lambda x: math.cos(x) - x\ndf = lambda x: -math.sin(x) - 1\nroot = 0.7390851332151607\n\nprint(\"step   bisection error    Newton error\")\na, b = 0.0, 1.0\nx = 1.0\nfor step in range(1, 11):\n    m = (a + b) / 2\n    if f(a) * f(m) <= 0:\n        b = m\n    else:\n        a = m\n    if abs(f(x)) > 0:\n        x = x - f(x) / df(x)\n    print(f\"{step:4d}   {abs((a + b) / 2 - root):15.2e}   {abs(x - root):13.2e}\")\n"
  }
 ],
 "roadmap": [
  {
   "stage": 1,
   "title": "Python foundations",
   "when": "Semester 1–2",
   "goals": [
    "Finish the Python Foundations track here and write a little code most days",
    "Read error messages and tracebacks calmly; fix bugs by testing small pieces",
    "Use functions, lists, dictionaries and files without looking up the syntax",
    "Automate one boring task from your own coursework (unit conversions, marks, lab tables)"
   ],
   "resources": [
    {
     "title": "CS50's Introduction to Programming with Python (CS50P)",
     "url": "https://cs50.harvard.edu/python/"
    },
    {
     "title": "MIT 6.100L Introduction to CS and Programming using Python (OCW)",
     "url": "https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/"
    },
    {
     "title": "The official Python tutorial",
     "url": "https://docs.python.org/3/tutorial/"
    }
   ]
  },
  {
   "stage": 2,
   "title": "The command line and Git",
   "when": "Semester 2",
   "goals": [
    "Navigate, search and edit files from a terminal (Linux, macOS or WSL on Windows)",
    "Write code in a real editor such as VS Code and run scripts from the shell",
    "Put every project under Git version control and push it to GitHub with a README",
    "Learn SSH, so you can work on remote machines and lab servers"
   ],
   "resources": [
    {
     "title": "The Missing Semester of Your CS Education (MIT)",
     "url": "https://missing.csail.mit.edu/"
    },
    {
     "title": "Software Carpentry: The Unix Shell",
     "url": "https://swcarpentry.github.io/shell-novice/"
    },
    {
     "title": "Software Carpentry: Version Control with Git",
     "url": "https://swcarpentry.github.io/git-novice/"
    },
    {
     "title": "Pro Git (free book)",
     "url": "https://git-scm.com/book/en/v2"
    }
   ]
  },
  {
   "stage": 3,
   "title": "Data structures and algorithms",
   "when": "Semester 2 to summer after year 1",
   "goals": [
    "Finish the Problem Solving & Algorithms track here",
    "Estimate the running time of your code before you run it (Big-O)",
    "Solve two or three problems a week; read other people's solutions afterwards",
    "Take part in a few online contests to practise thinking under time pressure"
   ],
   "resources": [
    {
     "title": "NPTEL: Programming, Data Structures and Algorithms using Python",
     "url": "https://nptel.ac.in/courses/106106145"
    },
    {
     "title": "CSES Problem Set",
     "url": "https://cses.fi/problemset/"
    },
    {
     "title": "Codeforces",
     "url": "https://codeforces.com/"
    },
    {
     "title": "LeetCode",
     "url": "https://leetcode.com/"
    },
    {
     "title": "Project Euler",
     "url": "https://projecteuler.net/"
    }
   ]
  },
  {
   "stage": 4,
   "title": "Scientific Python",
   "when": "Summer after year 1",
   "goals": [
    "Finish the Scientific Computing and Science Problems tracks here",
    "Work in Jupyter notebooks; make clear, labelled Matplotlib figures",
    "Load and clean real lab data with pandas instead of spreadsheets",
    "Reproduce a figure from one of your lab courses or a paper you are reading"
   ],
   "resources": [
    {
     "title": "Scientific Python Lectures",
     "url": "https://lectures.scientific-python.org/"
    },
    {
     "title": "NumPy: the absolute basics for beginners",
     "url": "https://numpy.org/doc/stable/user/absolute_beginners.html"
    },
    {
     "title": "Software Carpentry: Programming with Python",
     "url": "https://swcarpentry.github.io/python-novice-inflammation/"
    },
    {
     "title": "Matplotlib tutorials",
     "url": "https://matplotlib.org/stable/tutorials/index.html"
    }
   ]
  },
  {
   "stage": 5,
   "title": "Numerical methods and simulation",
   "when": "Year 2 (Semesters 3–4)",
   "goals": [
    "Understand errors: round-off, truncation, stability and convergence order",
    "Use SciPy's solvers (optimize, integrate, linalg) and know what they do inside",
    "Simulate a system from your major: orbits, reaction kinetics, population models",
    "Biology-minded? Work through the Rosalind bioinformatics problems"
   ],
   "resources": [
    {
     "title": "Python Programming and Numerical Methods (UC Berkeley, free online)",
     "url": "https://pythonnumericalmethods.berkeley.edu/notebooks/Index.html"
    },
    {
     "title": "MIT 18.06 Linear Algebra (OCW)",
     "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
    },
    {
     "title": "SciPy User Guide",
     "url": "https://docs.scipy.org/doc/scipy/tutorial/index.html"
    },
    {
     "title": "Rosalind bioinformatics problems",
     "url": "https://rosalind.info/problems/list-view/"
    }
   ]
  },
  {
   "stage": 6,
   "title": "Machine learning basics",
   "when": "Year 2–3",
   "goals": [
    "Implement linear and logistic regression from scratch with NumPy",
    "Use scikit-learn: train/test splits, cross-validation, overfitting and baselines",
    "Train a small neural network and understand gradient descent",
    "Finish one small project on a scientific dataset and write it up"
   ],
   "resources": [
    {
     "title": "scikit-learn: Getting Started",
     "url": "https://scikit-learn.org/stable/getting_started.html"
    },
    {
     "title": "Kaggle Learn",
     "url": "https://www.kaggle.com/learn"
    },
    {
     "title": "Practical Deep Learning for Coders (fast.ai)",
     "url": "https://course.fast.ai/"
    },
    {
     "title": "Dive into Deep Learning",
     "url": "https://d2l.ai/"
    }
   ]
  },
  {
   "stage": 7,
   "title": "Reproducible research code",
   "when": "Year 3 / first research project",
   "goals": [
    "Organise projects: separate data, code and results; use virtual environments",
    "Write tests with pytest for the functions your results depend on",
    "Document code, record parameters, and make every figure regenerable from a script",
    "Share code on GitHub with a licence, and ask your lab mates for code review"
   ],
   "resources": [
    {
     "title": "Good Enough Practices in Scientific Computing (PLOS Comp. Biol.)",
     "url": "https://doi.org/10.1371/journal.pcbi.1005510"
    },
    {
     "title": "pytest documentation",
     "url": "https://docs.pytest.org/"
    },
    {
     "title": "Software Carpentry lessons",
     "url": "https://software-carpentry.org/lessons/"
    }
   ]
  },
  {
   "stage": 8,
   "title": "Performance: C/C++ and computing clusters",
   "when": "Year 3–4",
   "goals": [
    "Profile before optimising; vectorise with NumPy or compile hot loops with Numba",
    "Learn C or C++: types, memory, pointers, compiling and linking",
    "Understand parallelism (multiprocessing, MPI, GPUs) at a conceptual level",
    "Run batch jobs on a cluster, such as the supercomputing facilities at IISc's SERC"
   ],
   "resources": [
    {
     "title": "CS50x (includes C)",
     "url": "https://cs50.harvard.edu/x/"
    },
    {
     "title": "Learn C++",
     "url": "https://www.learncpp.com/"
    },
    {
     "title": "Numba documentation",
     "url": "https://numba.readthedocs.io/"
    }
   ]
  }
 ],
 "cheatsheet": [
  {
   "title": "Printing and f-strings",
   "code": "name, t = \"Bengaluru\", 23.456\nprint(\"Hello\", name, sep=\", \", end=\"!\\n\")   # Hello, Bengaluru!\nprint(f\"{name}: {t:.1f} °C\")                 # Bengaluru: 23.5 °C\nprint(f\"{42:5d}|{3.14159:8.3f}|{'ok':>4}\")   # '   42|   3.142|  ok'\nprint(f\"{6.022e23:.3e}  {0.256:.1%}\")         # 6.022e+23  25.6%\nprint(f\"{t=}\")                                # t=23.456 (debugging)\n"
  },
  {
   "title": "Strings",
   "code": "s = \"  Indian Institute of Science  \"\ns.strip(), s.lower(), s.upper()\ns.split()                    # ['Indian', 'Institute', 'of', 'Science']\n\"-\".join([\"UM\", \"101\"])      # 'UM-101'\ns.replace(\"Science\", \"Sc.\")\n\"GATTACA\".count(\"A\"), \"GATTACA\".find(\"TA\")   # 3, 3\n\"abc\"[::-1], \"abc\"[1:]       # 'cba', 'bc'\n\"42\".isdigit(), \"x\".isalpha()\n"
  },
  {
   "title": "Lists and tuples",
   "code": "xs = [3, 1, 4, 1, 5]\nxs.append(9); xs.extend([2, 6]); xs.insert(0, 0)\nxs.pop(), xs.pop(0)          # remove from end / front\nxs[1:3], xs[-1], len(xs), sum(xs), max(xs)\nsorted(xs), sorted(xs, reverse=True)   # new lists\nxs.sort()                    # in place, returns None\npoint = (2.0, 3.5)           # tuple: immutable\nx, y = point                 # unpacking\nx, y = y, x                  # swap two variables\n"
  },
  {
   "title": "Dictionaries and sets",
   "code": "mass = {\"H\": 1.008, \"O\": 15.999}\nmass[\"C\"] = 12.011\nmass.get(\"Fe\", 0.0)          # default when missing\nfor el, m in mass.items():\n    print(el, m)\n\"H\" in mass                  # True (fast)\n\nA, B = {1, 2, 3}, {2, 3, 4}\nA | B, A & B, A - B, A ^ B   # union, intersection, difference, sym. diff\nunique = set([1, 1, 2])      # {1, 2}\n"
  },
  {
   "title": "Loops: range, enumerate, zip",
   "code": "for i in range(5):            # 0..4\n    pass\nfor i in range(10, 0, -2):    # 10, 8, 6, 4, 2\n    pass\nfor i, name in enumerate([\"a\", \"b\"], start=1):\n    print(i, name)\nfor x, y in zip([1, 2, 3], \"abc\"):\n    print(x, y)\nwhile True:\n    break                     # leave the loop\n"
  },
  {
   "title": "Comprehensions",
   "code": "squares = [n * n for n in range(10)]\nevens = [n for n in range(20) if n % 2 == 0]\nlengths = {w: len(w) for w in [\"DNA\", \"enzyme\"]}\nbases = {ch for ch in \"GATTACA\"}\ngrid = [[0] * 3 for _ in range(2)]   # NOT [[0] * 3] * 2\ntotal = sum(x * x for x in range(100))   # generator, no list\n"
  },
  {
   "title": "Functions",
   "code": "def energy(m, v, *, unit=\"J\"):\n    \"\"\"Kinetic energy; unit is keyword-only.\"\"\"\n    e = 0.5 * m * v ** 2\n    return e if unit == \"J\" else e / 1000\n\nenergy(2, 3)                 # 9.0\nenergy(2, 3, unit=\"kJ\")      # 0.009\n\ndef stats(*values):          # any number of arguments\n    return min(values), max(values)\n\nlo, hi = stats(4, 8, 1)\nsquare = lambda x: x * x     # small anonymous function\n"
  },
  {
   "title": "Exceptions",
   "code": "text = \"3.5\"\ntry:\n    value = float(text)\nexcept ValueError:\n    value = None\nelse:\n    print(\"parsed fine\")\nfinally:\n    print(\"always runs\")\n\ndef concentration(n, volume):\n    if volume <= 0:\n        raise ValueError(\"volume must be positive\")\n    return n / volume\n"
  },
  {
   "title": "Classes",
   "code": "class Particle:\n    def __init__(self, mass, x=0.0, v=0.0):\n        self.mass, self.x, self.v = mass, x, v\n\n    def step(self, force, dt):\n        self.v += force / self.mass * dt\n        self.x += self.v * dt\n\n    def __repr__(self):\n        return f\"Particle(m={self.mass}, x={self.x:.2f})\"\n\np = Particle(2.0)\np.step(force=1.0, dt=0.1)\nprint(p)\n"
  },
  {
   "title": "Files and CSV",
   "code": "with open(\"data.txt\", \"w\") as f:       # closes automatically\n    f.write(\"t,temp\\n0,23.5\\n1,24.1\\n\")\n\nwith open(\"data.txt\") as f:\n    for line in f:\n        print(line.strip())\n\nimport csv\nwith open(\"data.txt\", newline=\"\") as f:\n    rows = list(csv.DictReader(f))     # [{'t': '0', 'temp': '23.5'}, ...]\ntemps = [float(r[\"temp\"]) for r in rows]\n"
  },
  {
   "title": "collections and sorting",
   "code": "from collections import Counter, defaultdict, deque\n\nCounter(\"GATTACA\").most_common(2)    # [('A', 3), ('T', 2)]\ngroups = defaultdict(list)\ngroups[\"UM\"].append(\"UM 101\")        # no KeyError\nq = deque([1, 2]); q.append(3); q.popleft()   # fast queue\n\npeople = [(\"Asha\", 21), (\"Ravi\", 19)]\nsorted(people, key=lambda p: p[1])   # by age\nmax(people, key=lambda p: p[1])      # oldest\n"
  },
  {
   "title": "NumPy essentials",
   "code": "import numpy as np\na = np.array([1.0, 2.0, 3.0])\nnp.zeros(3), np.ones((2, 2)), np.arange(0, 1, 0.25), np.linspace(0, 1, 5)\na * 2, a ** 2, np.sqrt(a), np.exp(a)       # element-wise\na.sum(), a.mean(), a.std(ddof=1), a.max(), a.argmax()\na[a > 1.5]                                  # boolean mask\nM = np.arange(6).reshape(2, 3)\nM.shape, M.T, M[:, 0], M.sum(axis=0)       # column sums\nM - M.mean(axis=0)                          # broadcasting\n"
  },
  {
   "title": "NumPy linear algebra and random numbers",
   "code": "import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 3.0]])\nb = np.array([3.0, 5.0])\nx = np.linalg.solve(A, b)          # solve A x = b\nA @ x                              # matrix product\nnp.linalg.det(A), np.linalg.inv(A)\nvals, vecs = np.linalg.eig(A)\ncoef = np.polyfit([0, 1, 2], [1, 3, 5], 1)   # least-squares line\n\nrng = np.random.default_rng(42)    # seeded generator\nrng.random(3), rng.normal(0, 1, 5), rng.integers(1, 7, 10)\nrng.choice([\"A\", \"C\", \"G\", \"T\"], size=8)\n"
  },
  {
   "title": "Matplotlib quick plot",
   "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(0, 2 * np.pi, 200)\nfig, ax = plt.subplots(figsize=(6, 4))\nax.plot(x, np.sin(x), label=\"sin x\")\nax.plot(x, np.cos(x), \"--\", label=\"cos x\")\nax.scatter([1, 2], [0.5, -0.5], color=\"red\", label=\"data\")\nax.set_xlabel(\"x\"); ax.set_ylabel(\"y\"); ax.set_title(\"Trig functions\")\nax.legend(); ax.grid(alpha=0.3)\nplt.show()\n"
  },
  {
   "title": "SciPy one-liners",
   "code": "import numpy as np\nfrom scipy import optimize, integrate\n\nroot = optimize.brentq(lambda x: np.cos(x) - x, 0, 1)      # 0.739085...\narea, err = integrate.quad(np.sin, 0, np.pi)                # 2.0\nsol = integrate.solve_ivp(lambda t, y: -0.5 * y, (0, 10), [100.0])\nsol.t, sol.y[0]                                             # decay curve\n\ndef model(t, A, k):\n    return A * np.exp(-k * t)\nt = np.linspace(0, 5, 20)\nparams, cov = optimize.curve_fit(model, t, model(t, 3.0, 0.7))   # ≈ [3.0, 0.7]\n"
  }
 ]
};
