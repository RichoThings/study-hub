/* Small, safe Markdown renderer (escapes any raw HTML) + optional KaTeX maths.
   Supports: headings, paragraphs, **bold**, *italic*, `code`, ```fenced code```,
   lists (nested, task lists), > quotes, tables, links, --- rules, $inline$ and $$display$$ maths. */
(function () {
  "use strict";
  const App = window.App;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const LIST_RE = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

  function inline(text) {
    const slots = [];
    const keep = (html) => { slots.push(html); return "\u0000" + (slots.length - 1) + "\u0000"; };
    text = text.replace(/`([^`]+)`/g, (_, c) => keep("<code>" + esc(c) + "</code>"));
    text = text.replace(/\$\$([^$]+)\$\$/g, (m) => keep(esc(m)));
    text = text.replace(/(^|[^\\$\w])\$([^$\n]+?)\$(?!\w)/g, (m, pre, body) => pre + keep(esc("$" + body + "$")));
    text = esc(text);
    text = text.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|#)[^\s)]*)\)/g, (_, t, u) =>
      keep(`<a href="${u}" ${u.startsWith("#") ? "" : 'target="_blank" rel="noopener noreferrer"'}>${t}</a>`));
    text = text.replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,;:!?])/g, (_, pre, u) => pre + keep(`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`));
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_]+)__/g, "<strong>$1</strong>");
    text = text.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<em>$2</em>");
    text = text.replace(/(^|[^\w_])_([^_\s][^_]*?)_(?![\w_])/g, "$1<em>$2</em>");
    text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");
    return text.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[+i]);
  }

  function parseList(lines, start) {
    const first = lines[start].match(LIST_RE);
    const base = first[1].length;
    const ordered = /\d/.test(first[2]);
    let html = ordered ? "<ol>" : "<ul>";
    let i = start;
    while (i < lines.length) {
      const m = lines[i].match(LIST_RE);
      if (!m || m[1].length < base) break;
      if (m[1].length > base) {
        const res = parseList(lines, i);
        html = html.replace(/<\/li>$/, res.html + "</li>");
        i = res.next;
        continue;
      }
      let text = m[3];
      i++;
      while (i < lines.length && lines[i].trim() && !LIST_RE.test(lines[i]) && /^\s{2,}/.test(lines[i])) {
        text += " " + lines[i].trim();
        i++;
      }
      const task = text.match(/^\[([ xX])\]\s+(.*)$/);
      html += `<li>${task ? `<input type="checkbox" disabled ${task[1] !== " " ? "checked" : ""}> ${inline(task[2])}` : inline(text)}</li>`;
      if (i + 1 < lines.length && !lines[i].trim()) {
        const nm = lines[i + 1].match(LIST_RE);
        if (nm && nm[1].length >= base) i++;
      }
    }
    return { html: html + (ordered ? "</ol>" : "</ul>"), next: i };
  }

  function md(src) {
    const lines = String(src || "").replace(/\r\n?/g, "\n").split("\n");
    let html = "";
    let i = 0;
    const para = [];
    const flush = () => {
      if (para.length) { html += "<p>" + para.map(inline).join("<br>") + "</p>"; para.length = 0; }
    };
    while (i < lines.length) {
      const line = lines[i];
      let m = line.match(/^\s*```\s*([\w+#.-]*)\s*$/);
      if (m) {
        flush();
        const buf = [];
        i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++;
        html += `<pre><code class="lang-${esc(m[1] || "text")}">${esc(buf.join("\n"))}</code></pre>`;
        continue;
      }
      if (/^\s*\$\$\s*$/.test(line)) {
        flush();
        const buf = [];
        i++;
        while (i < lines.length && !/^\s*\$\$\s*$/.test(lines[i])) { buf.push(lines[i]); i++; }
        i++;
        html += `<div class="math-block">$$${esc(buf.join("\n"))}$$</div>`;
        continue;
      }
      if (!line.trim()) { flush(); i++; continue; }
      m = line.match(/^(#{1,6})\s+(.*)$/);
      if (m) { flush(); html += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`; i++; continue; }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { flush(); html += "<hr>"; i++; continue; }
      if (/^\s*>/.test(line)) {
        flush();
        const buf = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, "")); i++; }
        html += `<blockquote>${md(buf.join("\n"))}</blockquote>`;
        continue;
      }
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        flush();
        const cells = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
        let t = "<table><thead><tr>" + cells(line).map((c) => `<th>${inline(c)}</th>`).join("") + "</tr></thead><tbody>";
        i += 2;
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
          t += "<tr>" + cells(lines[i]).map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>";
          i++;
        }
        html += t + "</tbody></table>";
        continue;
      }
      if (LIST_RE.test(line)) { flush(); const r = parseList(lines, i); html += r.html; i = r.next; continue; }
      para.push(line.trim());
      i++;
    }
    flush();
    return html;
  }

  App.md = md;
  App.mdInline = inline;

  const KATEX = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
  let katexPromise = null;
  App.renderMath = function (el) {
    if (!el || !/\$|\\\(|\\\[/.test(el.textContent)) return;
    if (!katexPromise) {
      App.util.loadCSS(KATEX + "katex.min.css");
      katexPromise = App.util.loadScript(KATEX + "katex.min.js")
        .then(() => App.util.loadScript(KATEX + "contrib/auto-render.min.js"))
        .catch((e) => { console.warn("KaTeX unavailable (offline?)", e); katexPromise = null; throw e; });
    }
    katexPromise.then(() => {
      if (!window.renderMathInElement || !document.body.contains(el)) return;
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
      });
    }).catch(() => {});
  };
})();
