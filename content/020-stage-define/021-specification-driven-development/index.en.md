---
title: "Specification-Driven Development"
weight: 21
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In AI Driven Development, the specification is not just documentation, it's the primary input that determines the quality of everything downstream. A well-written PRD produces better architecture, better code, and better tests from AI.

## Actors

- Product Managers, Tech Leads, anyone writing specifications

## Deliverables

- Understanding of what makes a spec "AI-consumable"
- Knowledge of the graduated specification approach

## Why specs matter more in AIDD

When a human developer reads a vague requirement, they fill in gaps with experience and judgment. When an AI reads a vague requirement, it guesses, and those guesses are often called hallucinations: confident-sounding but incorrect assumptions that compound across an entire project.

The quality of your specification directly determines:
- Architecture quality (does the AI design the right system?)
- Implementation quality (does the AI build what you actually want?)
- Test coverage (does the AI know what to verify?)

## What makes a spec AI-consumable

| Characteristic | Bad for AI | Good for AI |
|---------------|-----------|-------------|
| Structure | Paragraph of prose | Structured sections with clear headers |
| Acceptance criteria | "Should work well" | "Returns 200 with JSON body containing `id`, `title`, `status`" |
| Edge cases | Not mentioned | Explicitly listed with expected behavior |
| Constraints | Assumed | Stated (max response time, supported formats, error codes) |
| Dependencies | Implied | Explicitly referenced with links |

## Graduated specification

You don't need to write a 50-page spec upfront. The graduated approach:

1. **Start minimal**, Enough to generate a working prototype
2. **Test and observe**, See what the AI produces, identify gaps
3. **Add detail where iteration is costly**, Tighten specs for components where getting it wrong is expensive to fix
4. **Leave open where iteration is cheap**, UI details, copy, styling can stay loose

## The PRD as project prompt

Think of your PRD as the system prompt for your entire project. It should contain:

- **Problem statement**, What user pain are we solving?
- **Success criteria**, How do we know it works? (testable!)
- **Scope**, What's in, what's explicitly out
- **Technical constraints**, Performance, security, compatibility requirements
- **User stories**, Who does what, and what do they expect?

In the next section, you'll use Cursor to create one.
