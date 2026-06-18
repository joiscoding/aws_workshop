---
title: "Verification as Highest Leverage"
weight: 51
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

When AI generates code at the speed it does, the bottleneck shifts from writing code to verifying code. Tests become the foundation that makes AI-generated code trustworthy.

## Actors

- Developers, QA Engineers

## Deliverables

- Understanding of why verification is even more important in AIDD
- The TDD loop with AI
- Mental model for what to verify and when

## The verification imperative

In traditional development, you write code slowly and can reason about it as you go. In AIDD:

- AI generates code faster than you can read it
- AI can introduce subtle bugs that look correct at a glance
- More code generated = more surface area for bugs
- Without automated verification, you are the only safety net

**The solution**: Make verification automated, continuous, and built into the workflow.

## The TDD loop with AI

The most effective pattern for AI Driven Development:

1. **Write the test first**, Define what "correct" looks like
2. **Confirm it fails**, Proves the test actually tests something
3. **Let the agent implement**, Agent codes until the test passes
4. **Confirm it passes**, Verification complete
5. **Repeat**, Next behavior, next test

This gives the agent a clear success criterion. Instead of implementing in the dark, it can run tests and self-correct.

## What to verify

| Layer | What to test | AI risk |
|-------|-------------|---------|
| Unit | Individual functions | AI may implement wrong logic that looks right |
| Integration | Components together | AI may miss interface mismatches |
| API contract | Request/response format | AI may deviate from spec |
| Error handling | Failure scenarios | AI often generates happy-path only |
| Edge cases | Boundary conditions | AI needs explicit prompting for these |

## The verification mindset

::alert[Every acceptance criterion in your PRD should map to at least one automated test. If a requirement isn't tested, it's not verified, and in AIDD, unverified means unreliable.]
