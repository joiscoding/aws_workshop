const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const CONTENT_ROOT = path.join(__dirname, '..', '..', 'content');

function walkMarkdownFiles(dir, base = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const rel = path.posix.join(base, entry.name);
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...walkMarkdownFiles(full, rel));
      continue;
    }

    if (entry.name.endsWith('.en.md')) {
      files.push({ rel, full });
    }
  }

  return files;
}

function slugFromRel(rel) {
  return rel
    .replace(/\.en\.md$/, '')
    .replace(/\/index$/, '')
    .replace(/\\/g, '/');
}

function buildNavTree(files) {
  const nodes = files.map(({ rel, full }) => {
    const slug = slugFromRel(rel);
    const raw = fs.readFileSync(full, 'utf8');
    const { data } = matter(raw);
    const parts = slug.split('/');
    const isIndex = rel.endsWith('/index.en.md') || rel === 'index.en.md';

    return {
      slug,
      href: slug === 'index' ? '/' : `/${slug}`,
      title: data.title || parts[parts.length - 1],
      weight: data.weight ?? 999,
      isIndex,
      section: parts.length > 1 ? parts[0] : slug === 'index' ? null : parts[0],
      depth: slug === 'index' ? 0 : slug.split('/').length,
    };
  });

  nodes.sort((a, b) => a.weight - b.weight || a.title.localeCompare(b.title));

  const sections = new Map();
  for (const node of nodes) {
    if (!node.section || node.slug === 'index') continue;

    if (!sections.has(node.section)) {
      sections.set(node.section, {
        id: node.section,
        title: formatSectionTitle(node.section),
        weight: node.weight,
        href: null,
        pages: [],
      });
    }

    const section = sections.get(node.section);

    if (node.isIndex && node.slug === node.section) {
      section.title = node.title;
      section.href = node.href;
      section.weight = node.weight;
    } else if (!node.isIndex) {
      section.pages.push(node);
    }
  }

  return {
    home: nodes.find((n) => n.slug === 'index'),
    sections: [...sections.values()].sort((a, b) => a.weight - b.weight),
    all: nodes,
  };
}

function formatSectionTitle(sectionId) {
  const match = sectionId.match(/^\d+-(.+)$/);
  const name = match ? match[1] : sectionId;
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function resolvePagePath(slug) {
  const normalized = slug === '/' || slug === '' ? 'index' : slug.replace(/^\//, '');

  const candidates = normalized === 'index'
    ? [path.join(CONTENT_ROOT, 'index.en.md')]
    : [
        path.join(CONTENT_ROOT, `${normalized}.en.md`),
        path.join(CONTENT_ROOT, normalized, 'index.en.md'),
      ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

function loadPage(slug) {
  const normalized = slug === '/' || slug === '' ? 'index' : slug.replace(/^\//, '');
  const filePath = resolvePagePath(normalized);

  if (!filePath) {
    return null;
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);

  return {
    slug: normalized,
    title: data.title || normalized,
    weight: data.weight ?? 999,
    markdown: content,
  };
}

function getAllPages() {
  const files = walkMarkdownFiles(CONTENT_ROOT);
  return buildNavTree(files);
}

module.exports = {
  CONTENT_ROOT,
  getAllPages,
  loadPage,
  slugFromRel,
};
