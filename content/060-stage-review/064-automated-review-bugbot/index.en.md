---
title: "Automated Review: Bugbot"
weight: 64
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Bugbot is Cursor's automated PR review agent. It runs on every pull request, detects issues, and can even auto-fix them. This brings AI review into your CI pipeline, every PR gets reviewed whether or not a human is available.

## Actors

- Development teams, DevOps, anyone managing PR workflows

## Deliverables

- Understanding of Bugbot's capabilities
- Knowledge of learned rules and autofix
- Awareness of CI integration options

## What Bugbot does

When a PR is created or updated, Bugbot:
1. Analyzes the diff across all changed files
2. Checks for security vulnerabilities, quality issues, and potential bugs
3. Leaves inline comments with issue descriptions and fix suggestions
4. Can auto-fix issues and push commits to the PR branch

## Learned rules

Bugbot learns from your team's feedback:

::::code{showCopyAction=true}
```
@cursor remember: In this repo, all API responses must include 
a requestId header for tracing. Flag any handler that doesn't set it.
```
::::

Over time, Bugbot accumulates project-specific knowledge that makes its reviews more relevant.

## Autofix

When Bugbot identifies an issue it knows how to fix:
- A Cloud Agent creates a fix
- The fix is pushed to the PR branch
- You review the fix just like any other commit

Cursor reports >35% merge rate on Bugbot autofix commits, they're usually correct.

## GitHub integration

Tag `@Cursor` in a GitHub PR comment to trigger review or request a fix:

```
@Cursor please review this change for security issues
```

```
@Cursor fix the error handling in src/handlers/update-task.ts
```

## Setting up automated review

### Creating a /review Skill

Create `.cursor/skills/review.md`:

::::code{showCopyAction=true}
```markdown
# /review

Comprehensive code review of current changes.

Steps:
1. Run `git diff main...HEAD` to see all changes
2. For each changed file, check:
   - Logic correctness against @prd.md
   - Security issues (injection, secrets, permissions)
   - Error handling completeness
   - Test coverage (are new behaviors tested?)
   - Performance at scale
3. Report findings grouped by severity
4. For Critical/High issues, suggest specific fixes
```
::::

## Quality gates

Combine Bugbot with CI checks for a full quality gate:
- Bugbot reviews for quality and security
- CI runs tests (your /test Skill)
- Coverage thresholds enforce minimum test coverage
- All three must pass before merge is allowed
