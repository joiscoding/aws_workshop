#!/usr/bin/env node
// Local preview server for the AI-Driven Development with Cursor workshop.
//
// Renders the AWS Workshop Studio markdown tree (content/**/index.en.md) into a
// browsable site with weight-ordered navigation. It understands the two
// Workshop Studio directives used by this content:
//   - ::::code{showCopyAction=true} ... ::::   (wraps a fenced code block)
//   - ::alert[ ... ]                            (callout box)
//
// This is a local development convenience only (see .gitignore note about the
// `preview/` app). The real site is rendered by AWS Workshop Studio.

import { createServer } from "node:http";
import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CONTENT_DIR = join(ROOT, "content");
const STATIC_DIR = join(ROOT, "static");
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || "0.0.0.0";

marked.setOptions({ gfm: true, breaks: false });

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".css": "text/css",
  ".js": "text/javascript",
  ".ico": "image/x-icon",
};

function listDirs(dir) {
  return readdirSync(dir)
    .map((name) => join(dir, name))
    .filter((p) => statSync(p).isDirectory());
}

// Convert a content directory path into a clean URL path.
function urlForDir(dir) {
  const rel = relative(CONTENT_DIR, dir).split("/").filter(Boolean);
  if (rel.length === 0) return "/";
  return "/" + rel.join("/") + "/";
}

// Build the navigation tree from the content directory.
function buildTree(dir) {
  const indexPath = join(dir, "index.en.md");
  let title = relative(CONTENT_DIR, dir) || "Home";
  let weight = 0;
  let hasContent = false;
  if (existsSync(indexPath)) {
    hasContent = true;
    try {
      const { data } = matter(readFileSync(indexPath, "utf8"));
      if (typeof data.title === "string") title = data.title;
      if (typeof data.weight === "number") weight = data.weight;
    } catch {
      /* fall back to defaults */
    }
  }
  const children = listDirs(dir)
    .map(buildTree)
    .sort((a, b) => a.weight - b.weight);
  return { dir, url: urlForDir(dir), title, weight, hasContent, children };
}

function flatten(node, acc = []) {
  if (node.hasContent) acc.push(node);
  for (const c of node.children) flatten(c, acc);
  return acc;
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Translate Workshop Studio directives into HTML/markdown that marked renders.
function preprocess(md) {
  // ::alert[ ... ] -> callout box (inline markdown inside)
  md = md.replace(/^::alert\[([\s\S]*?)\]\s*$/gm, (_m, body) => {
    return `\n<div class="ws-alert">${marked.parseInline(body.trim())}</div>\n`;
  });
  // Strip ::::code{...} opener and the matching :::: closer; the inner fenced
  // code block is rendered normally and gets a copy button client-side.
  md = md.replace(/^::::code\{[^}]*\}[ \t]*$/gm, "");
  md = md.replace(/^::::[ \t]*$/gm, "");
  return md;
}

function renderNav(tree, currentUrl) {
  function renderNode(node, depth) {
    const items = node.children
      .map((c) => renderNode(c, depth + 1))
      .join("");
    if (node.url === "/") {
      // Root handled separately as the home link.
      return items;
    }
    const active = node.url === currentUrl ? " active" : "";
    const link = node.hasContent
      ? `<a class="nav-link depth-${depth}${active}" href="${node.url}">${escapeHtml(node.title)}</a>`
      : `<span class="nav-link depth-${depth} disabled">${escapeHtml(node.title)}</span>`;
    return `<li>${link}${items ? `<ul>${items}</ul>` : ""}</li>`;
  }
  const homeActive = currentUrl === "/" ? " active" : "";
  const rootItems = tree.children
    .map((c) => renderNode(c, 0))
    .join("");
  return `<ul class="nav-root"><li><a class="nav-link depth-0${homeActive}" href="/">${escapeHtml(
    tree.title
  )}</a></li>${rootItems}</ul>`;
}

function pageShell({ title, navHtml, bodyHtml, prev, next }) {
  const pager =
    prev || next
      ? `<nav class="pager">${
          prev
            ? `<a class="pager-prev" href="${prev.url}">&larr; ${escapeHtml(prev.title)}</a>`
            : "<span></span>"
        }${
          next
            ? `<a class="pager-next" href="${next.url}">${escapeHtml(next.title)} &rarr;</a>`
            : "<span></span>"
        }</nav>`
      : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#f7f7f4" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#14120b" media="(prefers-color-scheme: dark)" />
<title>${escapeHtml(title)} — AIDD with Cursor</title>
<link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="/static/css/cursor-theme.css" />
</head>
<body>
<header class="site-header">
  <a class="logo" href="/">
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="m410.344 159.545-146.38-84.5111c-4.7-2.7145-10.5-2.7145-15.2 0l-146.373 84.5111c-3.9515 2.282-6.391 6.501-6.391 11.071v170.418c0 4.569 2.4395 8.789 6.391 11.07l146.379 84.512c4.701 2.714 10.501 2.714 15.201 0l146.38-84.512c3.951-2.281 6.391-6.501 6.391-11.07v-170.418c0-4.57-2.44-8.789-6.391-11.071zm-9.195 17.902-141.308 244.751c-.955 1.65-3.477.976-3.477-.934v-160.261c0-3.203-1.711-6.164-4.487-7.772l-138.786-80.127c-1.65-.956-.976-3.478.934-3.478h282.616c4.013 0 6.522 4.35 4.515 7.828h-.007z" fill="currentColor"/></svg>
    <span class="logo-text">AI-Driven Development <span>with Cursor</span></span>
  </a>
  <span class="badge">Workshop</span>
</header>
<div class="layout">
  <aside>
    <div class="sidebar-label">Contents</div>
    ${navHtml}
  </aside>
  <main>
    ${bodyHtml}
    ${pager}
  </main>
</div>
<script>
  document.querySelectorAll('pre').forEach(function(pre){
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function(){
      var code = pre.querySelector('code');
      navigator.clipboard.writeText((code ? code.innerText : pre.innerText)).then(function(){
        btn.textContent = 'Copied!';
        setTimeout(function(){ btn.textContent = 'Copy'; }, 1200);
      });
    });
    pre.appendChild(btn);
  });
</script>
</body>
</html>`;
}

function renderMarkdownPage(node, tree) {
  const raw = readFileSync(join(node.dir, "index.en.md"), "utf8");
  let data = {};
  let content = raw;
  try {
    ({ data, content } = matter(raw));
  } catch {
    // Malformed frontmatter: render the raw file so the page is still viewable.
    content = raw;
  }
  const title = typeof data.title === "string" ? data.title : node.title;
  const empty = content.trim() === "" ? `<p><em>(This page has no content yet.)</em></p>` : "";
  const bodyHtml = `<h1>${escapeHtml(title)}</h1>\n` + empty + marked.parse(preprocess(content));

  const order = flatten(tree);
  const idx = order.findIndex((n) => n.url === node.url);
  const prev = idx > 0 ? order[idx - 1] : null;
  const next = idx >= 0 && idx < order.length - 1 ? order[idx + 1] : null;

  return pageShell({
    title,
    navHtml: renderNav(tree, node.url),
    bodyHtml,
    prev,
    next,
  });
}

function serveStatic(res, urlPath) {
  const filePath = join(STATIC_DIR, urlPath.replace(/^\/static\//, ""));
  if (!filePath.startsWith(STATIC_DIR) || !existsSync(filePath) || statSync(filePath).isDirectory()) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[extname(filePath)] || "application/octet-stream" });
  res.end(readFileSync(filePath));
}

const server = createServer((req, res) => {
  // Rebuild the tree per request so content edits show up on refresh.
  const tree = buildTree(CONTENT_DIR);
  let urlPath = decodeURIComponent(req.url.split("?")[0]);

  if (urlPath.startsWith("/static/")) return serveStatic(res, urlPath);
  if (urlPath === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }
  if (!urlPath.endsWith("/")) urlPath += "/";

  const node = flatten(tree).find((n) => n.url === urlPath);
  if (!node) {
    res.writeHead(404, { "content-type": "text/html" });
    res.end(
      pageShell({
        title: "Not found",
        navHtml: renderNav(tree, urlPath),
        bodyHtml: `<h1>404</h1><p>No page for <code>${escapeHtml(urlPath)}</code>.</p>`,
        prev: null,
        next: null,
      })
    );
    return;
  }

  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(renderMarkdownPage(node, tree));
});

server.listen(PORT, HOST, () => {
  const pages = flatten(buildTree(CONTENT_DIR)).length;
  console.log(`Workshop preview running at http://localhost:${PORT}/  (${pages} pages)`);
});
