const express = require('express');
const path = require('path');
const { getAllPages, loadPage } = require('./lib/content');
const { renderMarkdown } = require('./lib/markdown');

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/assets', express.static(path.join(__dirname, 'public')));

function renderPage({ page, nav, activeSlug }) {
  const html = renderMarkdown(page.markdown);
  const isHome = activeSlug === 'index';

  const navHtml = nav.sections
    .map((section) => {
      const children = section.pages
        .map((item) => {
          const active = item.slug === activeSlug ? ' is-active' : '';
          return `<a class="nav-link nav-link-child${active}" href="${item.href}">${item.title}</a>`;
        })
        .join('');

      const sectionActive = section.href && activeSlug.startsWith(section.id)
        ? ' is-active'
        : '';

      return `
        <div class="nav-section">
          <a class="nav-link nav-link-section${sectionActive}" href="${section.href || '#'}">${section.title}</a>
          ${children}
        </div>
      `;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${page.title} — AI Driven Development with Cursor</title>
  <link rel="stylesheet" href="/assets/css/apple.css" />
</head>
<body>
  <div class="page-shell">
    <header class="global-header" data-sticky>
      <nav class="global-nav" aria-label="Global">
        <a class="nav-logo" href="/">Cursor Workshop</a>
        <div class="nav-items">
          <a class="nav-item" href="/">Overview</a>
          <a class="nav-item" href="/010-introduction">Introduction</a>
          <a class="nav-item" href="/020-stage-define/024-lab-1-create-specification">Labs</a>
          <a class="nav-item" href="/100-summary">Summary</a>
        </div>
      </nav>
    </header>

    <main class="main-content">
      ${isHome ? `
      <section class="hero">
        <p class="hero-eyebrow">Workshop</p>
        <h1 class="hero-title">AI Driven Development<br />with Cursor.</h1>
        <p class="hero-subtitle">Learn a fundamentally different approach to building software — where AI is the primary creator and humans are architects, verifiers, and decision-makers.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="/010-introduction">Get started</a>
          <a class="button button-secondary" href="/020-stage-define/024-lab-1-create-specification">Jump to Lab 1</a>
        </div>
      </section>
      ` : `
      <section class="page-hero">
        <p class="page-eyebrow">Workshop</p>
        <h1 class="page-title">${page.title}</h1>
      </section>
      `}

      <div class="content-layout">
        <aside class="sidebar" aria-label="Workshop navigation">
          <div class="sidebar-inner">
            ${navHtml}
          </div>
        </aside>

        <article class="article-content prose">
          ${html}
        </article>
      </div>
    </main>

    <footer class="global-footer">
      <div class="footer-inner">
        <p>AI Driven Development with Cursor Workshop</p>
        <p class="footer-muted">Built for hands-on learning across the full development lifecycle.</p>
      </div>
    </footer>
  </div>

  <script src="/assets/js/main.js"></script>
</body>
</html>`;
}

app.get('/', (req, res) => {
  const nav = getAllPages();
  const page = loadPage('index');
  if (!page) {
    res.status(404).send('Home page not found');
    return;
  }
  res.type('html').send(renderPage({ page, nav, activeSlug: 'index' }));
});

app.get('/*', (req, res) => {
  const slug = req.path.replace(/^\//, '');
  const nav = getAllPages();
  const page = loadPage(slug);

  if (!page) {
    res.status(404).send(renderNotFound(nav));
    return;
  }

  res.type('html').send(renderPage({ page, nav, activeSlug: slug }));
});

function renderNotFound(nav) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page not found</title>
  <link rel="stylesheet" href="/assets/css/apple.css" />
</head>
<body>
  <div class="page-shell">
    <header class="global-header" data-sticky>
      <nav class="global-nav">
        <a class="nav-logo" href="/">Cursor Workshop</a>
      </nav>
    </header>
    <main class="main-content">
      <section class="page-hero">
        <h1 class="page-title">Page not found.</h1>
        <p class="hero-subtitle">The page you're looking for doesn't exist.</p>
        <a class="button button-primary" href="/">Back to overview</a>
      </section>
    </main>
  </div>
</body>
</html>`;
}

app.listen(PORT, () => {
  console.log(`Workshop site running at http://localhost:${PORT}`);
});
