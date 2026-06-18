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
<title>${escapeHtml(title)} — AIDD with Cursor</title>
<style>
  :root { --bg:#f7f7f4; --fg:#26251e; --accent:#f54e00; --card:#f2f1ed; --border:#e1e0db; }
  * { box-sizing: border-box; }
  body { margin:0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color:var(--fg); background:var(--bg); }
  .layout { display:flex; min-height:100vh; }
  aside { width:300px; flex:0 0 300px; background:var(--card); border-right:1px solid var(--border); padding:20px 14px; overflow-y:auto; height:100vh; position:sticky; top:0; }
  aside .brand { font-weight:700; font-size:15px; margin:4px 8px 16px; line-height:1.3; }
  aside .brand .accent { color:var(--accent); }
  ul { list-style:none; padding-left:0; margin:0; }
  aside ul ul { padding-left:12px; }
  .nav-link { display:block; padding:5px 8px; border-radius:6px; color:var(--fg); text-decoration:none; font-size:13.5px; opacity:0.85; }
  .nav-link:hover { background:var(--border); opacity:1; }
  .nav-link.active { background:var(--accent); color:#fff; opacity:1; }
  .nav-link.disabled { opacity:0.5; cursor:default; }
  .nav-link.depth-0 { font-weight:600; opacity:1; margin-top:6px; }
  main { flex:1; padding:36px 48px; max-width:920px; }
  main h1, main h2, main h3 { line-height:1.25; }
  main h1 { font-size:30px; border-bottom:2px solid var(--border); padding-bottom:10px; }
  main h2 { font-size:23px; margin-top:32px; }
  main h3 { font-size:18px; margin-top:24px; }
  main p, main li { line-height:1.65; font-size:15.5px; }
  a { color:var(--accent); }
  code { background:var(--card); padding:2px 5px; border-radius:4px; font-size:13.5px; }
  pre { position:relative; background:#1b1913; color:#edecec; padding:16px; border-radius:8px; overflow:auto; }
  pre code { background:transparent; color:inherit; padding:0; }
  pre .copy-btn { position:absolute; top:8px; right:8px; background:#2b2923; color:#edecec; border:1px solid #3a3830; border-radius:5px; font-size:12px; padding:3px 8px; cursor:pointer; }
  pre .copy-btn:hover { background:var(--accent); border-color:var(--accent); }
  table { border-collapse:collapse; width:100%; margin:18px 0; }
  th, td { border:1px solid var(--border); padding:8px 12px; text-align:left; font-size:14.5px; }
  th { background:var(--card); }
  blockquote { border-left:4px solid var(--accent); margin:16px 0; padding:4px 16px; background:var(--card); }
  .ws-alert { border-left:4px solid var(--accent); background:#fdeee6; padding:12px 16px; border-radius:6px; margin:18px 0; font-size:15px; }
  ul li input[type=checkbox] { margin-right:8px; }
  .pager { display:flex; justify-content:space-between; margin-top:48px; padding-top:20px; border-top:1px solid var(--border); gap:12px; }
  .pager a { text-decoration:none; font-weight:600; }
</style>
</head>
<body>
<div class="layout">
  <aside>
    <div class="brand">AI-Driven Development<br/><span class="accent">with Cursor</span></div>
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
