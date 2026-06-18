# AGENTS.md

## Cursor Cloud specific instructions

This repository is **AWS Workshop Studio content** for the "AI-Driven Development with
Cursor" workshop. It is not an application: the source of truth is the markdown tree under
`content/**/index.en.md` (one page per directory, ordered by the `weight` frontmatter and
titled by `title`). The published site is rendered server-side by AWS Workshop Studio; there
is no production build step in this repo.

### Local dev tooling (committed)

A small, dependency-light Node toolchain was added so the workshop can be linted and previewed
locally (Node is already installed; `npm install` is handled by the startup update script):

- **Preview the workshop**: `npm run dev` (alias `npm run preview`) starts a local server on
  `http://localhost:8080/` (override with `PORT`). It walks `content/`, builds weight-ordered
  sidebar navigation, and renders each page with `marked` + `gray-matter`. It understands the
  two Workshop Studio directives this content uses: `::::code{...} ... ::::` (rendered as a
  code block with a client-side Copy button) and `::alert[...]` (callout box). The tree is
  re-read on every request, so editing a markdown file and refreshing the browser is enough —
  no restart needed.
- **Lint the content**: `npm run lint` validates that every content directory has an
  `index.en.md` with a non-empty `title` and a numeric `weight`, and warns on empty bodies.

### Known pre-existing content issues (not tooling bugs)

`npm run lint` currently exits non-zero because a few pages are incomplete in the repo as
checked in (do **not** treat this as a broken environment):

- `content/050-stage-verify/index.en.md`, `content/030-stage-design/033-model-selection-strategy/index.en.md`,
  `content/040-stage-build/044-context-management/index.en.md`,
  `content/060-stage-review/061-writer-reviewer-pattern/index.en.md` are empty (no frontmatter/body).
- `content/090-optimization/092-cursor-vs-alternatives/index.en.md` has malformed frontmatter
  (`## title:` instead of `title:` and no closing `---`).

The preview server renders these pages gracefully instead of crashing. Fix the content itself
if/when authoring those sections; the linter will then pass.

### Notes

- The maintainers reserve the gitignored `preview/` directory for a throwaway local preview
  app. The committed tooling here lives in `scripts/` + root `package.json` instead so it is
  reproducible across Cloud Agent sessions; `node_modules/` is gitignored.
- There are no automated tests in this repo. "Lint" = content frontmatter validation; "run" =
  the local preview server above.
