#!/usr/bin/env node
// Content linter for the AWS Workshop Studio markdown tree.
// Validates that every content directory exposes an `index.en.md` with the
// required frontmatter (`title` string + numeric `weight`) that Workshop
// Studio relies on for navigation ordering.

import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CONTENT_DIR = join(ROOT, "content");

const errors = [];
const warnings = [];
let pageCount = 0;

function listDirs(dir) {
  return readdirSync(dir)
    .map((name) => join(dir, name))
    .filter((p) => statSync(p).isDirectory());
}

function checkPage(dir) {
  const indexPath = join(dir, "index.en.md");
  const rel = relative(ROOT, indexPath);
  if (!existsSync(indexPath)) {
    errors.push(`${relative(ROOT, dir)}: missing index.en.md`);
    return;
  }
  pageCount += 1;
  let parsed;
  try {
    parsed = matter(readFileSync(indexPath, "utf8"));
  } catch (err) {
    errors.push(`${rel}: failed to parse frontmatter (${err.message})`);
    return;
  }
  const { title, weight } = parsed.data;
  if (typeof title !== "string" || title.trim() === "") {
    errors.push(`${rel}: frontmatter "title" must be a non-empty string`);
  }
  if (typeof weight !== "number" || Number.isNaN(weight)) {
    errors.push(`${rel}: frontmatter "weight" must be a number`);
  }
  if (parsed.content.trim() === "") {
    warnings.push(`${rel}: page body is empty`);
  }
}

function walk(dir) {
  checkPage(dir);
  for (const child of listDirs(dir)) walk(child);
}

if (!existsSync(CONTENT_DIR)) {
  console.error(`content/ directory not found at ${CONTENT_DIR}`);
  process.exit(1);
}

// Root content page + every nested stage/section directory.
checkPage(CONTENT_DIR);
for (const child of listDirs(CONTENT_DIR)) walk(child);

for (const w of warnings) console.warn(`warning: ${w}`);

if (errors.length > 0) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`\nContent lint FAILED: ${errors.length} error(s) across ${pageCount} page(s).`);
  process.exit(1);
}

console.log(`Content lint passed: ${pageCount} page(s) validated, ${warnings.length} warning(s).`);
