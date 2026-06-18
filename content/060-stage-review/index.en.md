---
title: "Stage 5: REVIEW. Code Review & Security"
weight: 60
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In AI Driven Development, code review is even more critical because AI-generated code can contain subtle issues that look correct on the surface. The Writer/Reviewer pattern, implementing in one session and reviewing in a fresh session, provides the fresh perspective needed to catch what the implementer missed.

## Actors

- Senior Developers
- Security Engineers
- Tech Leads
- Anyone responsible for code quality gates

## Deliverables

- Reviewed and hardened code
- Security assessment
- Clean PR ready to merge
- Automated review workflow configured

## AIDD Principles Applied

- **Writer/Reviewer separation**, Fresh context catches implementation blind spots
- **Multi-agent collaboration**, Multiple models catch different issues
- **Guardrails as layered defense**, Multiple review layers, not just one pass
- **Plan for human intervention**, Human makes the final merge decision

## Cursor Features Used

- **Bugbot**, Automated PR review with learned rules
- **Agent Review**, In-editor "Review > Find Issues" for diff analysis
- **Multi-model comparison**, Run review across multiple models
- **Security Reviewer** (Enterprise), Always-on security analysis
- **.cursorignore**, Exclude sensitive files from AI access
- **Privacy Mode**, Prevent code from being sent to training

## In this section

- [Writer-Reviewer Pattern](/060-stage-review/061-writer-reviewer-pattern), Separation of concerns for review
- [Security Review](/060-stage-review/062-security-review), Finding vulnerabilities with AI
- [Multi-Agent Review](/060-stage-review/063-multi-agent-review), Multiple models for diverse perspectives
- [Automated Review: Bugbot](/060-stage-review/064-automated-review-bugbot), CI-integrated automated review
- [Lab 5: Review and Harden](/060-stage-review/065-lab-5-review-and-harden), Hands-on: review your code and fix issues
