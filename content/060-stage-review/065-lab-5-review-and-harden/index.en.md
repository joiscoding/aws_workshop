---
title: "Lab 5: Review and Harden"
weight: 65
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this lab, you will review your Task Management API code using the Writer/Reviewer pattern, perform a security review, and use multi-model review to catch issues that a single pass might miss.

## Actors

- You, in the role of Code Reviewer / Security Engineer

## Deliverables

- Reviewed code with all Critical/High issues fixed
- Security hardening applied
- A /review Skill configured
- Clean PR ready for merge

## Exercise

### Part 1: Create a PR branch (5 min)

If you haven't already, commit your work and create a branch:

::::code{showCopyAction=true}
```bash
git init
git add .
git commit -m "Task Management API - implementation and tests"
git checkout -b feature/task-api
```
::::

### Part 2: Fresh-context review (10 min)

Clear your context (`/clear`) to start fresh as a reviewer. Then:

::::code{showCopyAction=true}
```
I'm reviewing code I didn't write. Review all files in src/handlers/ 
against the requirements in @prd.md.

For each file, check:
1. Does the logic correctly implement the requirement?
2. Are all error paths handled with proper status codes?
3. Is input validation comprehensive (types, lengths, required fields)?
4. Are there any security issues?
5. Is the code consistent across all handlers?

Report issues as: [CRITICAL/HIGH/MEDIUM/LOW] file:line - description
```
::::

### Part 3: Security review (5 min)

::::code{showCopyAction=true}
```
Perform a security-focused review of this project:

1. Check all handlers for input validation gaps
2. Check for any hardcoded secrets or credentials
3. Verify error messages don't leak internal details
4. Review the CDK stack for overly broad IAM permissions
5. Check if .cursorignore exists and protects sensitive files

For each finding, provide the fix.
```
::::

Fix all Critical and High issues the agent finds.

### Part 4: Multi-model review (5 min)

Switch to a different model (if using Sonnet, switch to Opus, or vice versa). Start a fresh chat:

::::code{showCopyAction=true}
```
Review the code in src/handlers/ for issues that a standard review might miss:
- Subtle logic errors
- Race conditions or concurrency issues
- Assumptions that break at scale
- DynamoDB access pattern anti-patterns
```
::::

Compare findings with Part 2. Fix any new Critical/High issues.

### Part 5: Create /review Skill (5 min)

Create `.cursor/skills/review.md`:

::::code{showCopyAction=true}
```markdown
# /review

Run a comprehensive code review.

1. Check diff against main: `git diff main...HEAD`
2. Review each changed file for: correctness, security, performance, testing
3. Report findings by severity
4. Suggest fixes for Critical/High issues
```
::::

## Verification

- [ ] All Critical issues identified and fixed
- [ ] All High issues identified and fixed (or documented as accepted risk)
- [ ] Security review completed, no hardcoded secrets, input validation present
- [ ] .cursorignore file exists with sensible entries
- [ ] /review Skill created and tested
- [ ] Tests still pass after fixes (`npm test`)

::alert[Your code is now reviewed and hardened. Lab 6 will deploy it.]
