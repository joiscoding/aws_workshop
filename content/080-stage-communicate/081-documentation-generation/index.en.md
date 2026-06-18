---
title: "Documentation Generation"
weight: 81
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Documentation generated from code is always accurate. Instead of writing docs separately (and hoping they stay in sync), generate them directly from the implementation.

## Actors

- Developers, Technical Writers

## Deliverables

- Auto-generated API documentation
- Release notes from git history
- README generation from project structure

## Auto-generating API docs

The agent can read your handler code and produce documentation:

::::code{showCopyAction=true}
```
Read all handler files in src/handlers/ and generate comprehensive 
API documentation in api-docs.md.

For each endpoint include:
- HTTP method and path
- Description of what it does
- Request body schema (with types and required fields)
- Response format for success and error cases
- Example curl command
- Example response body
```
::::

## Release notes from git

::::code{showCopyAction=true}
```
Generate release notes from the git history since the last tag.
Run `git log --oneline` and categorize changes into:
- Features (new capabilities)
- Fixes (bug fixes)
- Improvements (performance, refactoring)

Format as a markdown release note suitable for GitHub Releases.
```
::::

## README generation

::::code{showCopyAction=true}
```
Generate a README.md for this project. Read the project structure, 
package.json, and CDK stack to include:
- Project description (from @prd.md)
- Architecture overview (from @architecture-plan.md)
- Getting started (setup steps)
- API reference (summary from @api-docs.md)
- Deployment instructions
- Contributing guidelines
```
::::

## Keeping docs in sync

The powerful pattern: set up an Automation that regenerates docs on every merge. This ensures documentation never drifts from the implementation.

A documentation automation would:
1. Trigger on PR merge to main
2. Read changed files
3. If handlers changed → regenerate api-docs.md
4. If infrastructure changed → update architecture diagram
5. Commit documentation updates automatically
