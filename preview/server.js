const express = require("express");
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { marked } = require("marked");

const ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content");
const PORT = process.env.PORT || 4173;

const app = express();

app.use("/static", express.static(path.join(ROOT, "static")));
app.use("/assets", express.static(path.join(__dirname, "public")));

function walkContent(dir, base = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const pages = [];

  for (const entry of entries) {
    const rel = path.join(base, entry.name);
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      pages.push(...walkContent(full, rel));
      continue;
    }

    if (!entry.name.endsWith(".en.md")) continue;

    const source = fs.readFileSync(full, "utf8");
    let data = {};
    let content = source;

    try {
      const parsed = matter(source);
      data = parsed.data || {};
      content = parsed.content;
    } catch (error) {
      console.warn(`Skipping frontmatter for ${full}: ${error.message}`);
    }
    const route =
      rel === "index.en.md"
        ? "/"
        : `/${rel.replace(/\\/g, "/").replace(/\/index\.en\.md$/, "").replace(/\.en\.md$/, "")}`;

    pages.push({
      route,
      title: data.title || entry.name,
      weight: Number(data.weight ?? 999),
      file: full,
      content,
    });
  }

  return pages.sort((a, b) => a.weight - b.weight || a.title.localeCompare(b.title));
}

function transformDirectives(html) {
  return html
    .replace(
      /<p>::alert\[(.*?)\]<\/p>/g,
      '<div class="alert alert-info"><span class="alert-icon">i</span><div class="alert-body">$1</div></div>'
    )
    .replace(
      /<pre><code class="language-([\w-]+)?">([\s\S]*?)<\/code><\/pre>/g,
      '<div class="code-block"><div class="code-header"><span class="code-lang">$1</span><button class="copy-btn" type="button">Copy</button></div><pre><code class="language-$1">$2</code></pre></div>'
    );
}

function renderMarkdown(markdown) {
  const html = marked.parse(markdown, { gfm: true, breaks: false });
  return transformDirectives(html);
}

function buildNav(pages, activeRoute) {
  return pages
    .map((page) => {
      const active = page.route === activeRoute ? "active" : "";
      return `<a class="nav-link ${active}" href="${page.route}">${escapeHtml(page.title)}</a>`;
    })
    .join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPage({ title, body, nav, route }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} · AI Driven Development with Cursor</title>
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/assets/css/cursor-theme.css" />
</head>
<body>
  <div class="layout">
    <aside class="sidebar">
      <a class="brand" href="/">
        <img src="/assets/cursor-logo.svg" alt="Cursor" class="brand-logo" />
        <div class="brand-copy">
          <span class="brand-title">Cursor Workshop</span>
          <span class="brand-subtitle">AI Driven Development</span>
        </div>
      </a>
      <nav class="nav">${nav}</nav>
      <div class="sidebar-footer">
        <a href="https://cursor.com" target="_blank" rel="noreferrer">cursor.com</a>
      </div>
    </aside>
    <main class="main">
      <header class="page-header">
        <p class="eyebrow">Workshop Guide</p>
        <h1>${escapeHtml(title)}</h1>
      </header>
      <article class="content prose" data-route="${escapeHtml(route)}">${body}</article>
    </main>
  </div>
  <script src="/assets/js/preview.js"></script>
</body>
</html>`;
}

const pages = walkContent(CONTENT_DIR);
const pageByRoute = new Map(pages.map((page) => [page.route, page]));

app.get("/assets/*", (req, res, next) => next());

for (const page of pages) {
  app.get(page.route, (req, res) => {
    const nav = buildNav(pages, page.route);
    const body = renderMarkdown(page.content);
    res.send(renderPage({ title: page.title, body, nav, route: page.route }));
  });
}

app.get("*", (req, res) => {
  const fallback = pageByRoute.get("/");
  if (!fallback) {
    res.status(404).send("No content found.");
    return;
  }
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Cursor-themed workshop preview running at http://localhost:${PORT}`);
});
