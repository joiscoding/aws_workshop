---
title: "Customization: Rules, Skills, Hooks"
weight: 45
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Making AI follow your team's standards automatically, without repeating instructions every session. Rules, Skills, and Hooks are Cursor's customization layer that turns one-off instructions into persistent team behavior.

## Actors

- Developers, Tech Leads setting up team workflows

## Deliverables

- Ability to create Rules for persistent AI behavior
- Ability to create Skills for reusable commands
- Understanding of Hooks for event-driven automation

## Rules

Rules are persistent instructions stored in `.cursor/rules/` that apply automatically based on file patterns.

Create `.cursor/rules/coding-standards.mdc`:

::::code{showCopyAction=true}
```markdown
---
description: TypeScript coding standards for this project
globs: ["src/**/*.ts"]
---

- Use TypeScript strict mode
- Prefer interfaces over type aliases for object shapes
- All functions must have explicit return types
- Use descriptive variable names (no single letters except loop counters)
- Error handling: use custom error classes, never throw raw strings
- Async functions must handle errors with try/catch
```
::::

Rules apply automatically whenever the agent works with matching files, no need to repeat these instructions.

## Skills

Skills are reusable command packages invoked with `/`. Create `.cursor/skills/test.md`:

::::code{showCopyAction=true}
```markdown
# /test

Run the test suite and report results.

Steps:
1. Run `npm test` in the terminal
2. If tests fail, analyze the failure output
3. Suggest or implement fixes
4. Re-run until all tests pass
```
::::

Now typing `/test` in chat executes this workflow.

## Hooks

Hooks run at specific points in the agent's lifecycle:

Create `.cursor/hooks.json`:

::::code{showCopyAction=true}
```json
{
  "hooks": {
    "afterSave": {
      "command": "npx prettier --write ${file}",
      "description": "Format file on save"
    }
  }
}
```
::::

| Hook point | Use case |
|-----------|----------|
| `afterSave` | Format code, run linter |
| `beforeCommit` | Run tests, check for secrets |
| `afterGenerate` | Validate output, apply transformations |

## When to use each

| Need | Use |
|------|-----|
| "Always follow this coding style" | Rule |
| "I want a reusable /deploy command" | Skill |
| "Auto-format every file the agent touches" | Hook |
| "Remind the agent about our API conventions" | Rule (glob-matched to API files) |
