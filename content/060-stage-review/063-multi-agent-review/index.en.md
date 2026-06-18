---
title: "Multi-Agent Review"
weight: 63
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

The multi-agent collaboration pattern applied to code review: different models catch different issues. Running the same review across multiple agents — for example GPT, Opus, and Composer — provides diverse perspectives that a single model might miss.

## Actors

- Senior Developers, Tech Leads

## Deliverables

- Understanding of multi-model review benefits
- Practical technique for comparing model outputs
- Knowledge of when multi-agent review adds value

## Why multi-model review works

Different models have different strengths:
- **GPT**, Strong general-purpose reasoning, broad coding knowledge, and reliable structured output
- **Opus**, Deep reasoning, catches logical flaws and architectural issues
- **Composer**, Fast iteration, strong at pattern matching, catches common anti-patterns

Running the same review prompt across these models is like getting multiple independent reviewers, each with different training biases and blind spots.

## How to do multi-model review in Cursor

### Step 1: Review with Model A

Select Composer, then prompt:

::::code{showCopyAction=true}
```
Review the diff for this feature branch. Focus on:
- Logic errors
- Security vulnerabilities
- Performance issues
- Maintainability concerns

Rate each finding: Critical/High/Medium/Low
```
::::

### Step 2: Switch to Model B and review again

Switch to GPT (or another model like Opus), open a fresh chat, and run the same prompt.

### Step 3: Compare findings

Look for:
- Issues found by both models (high confidence, definitely fix)
- Issues found by only one model (investigate, may be false positive or genuine blind spot)
- Contradictions between models (need human judgment)

## When to use multi-model review

| Situation | Worth multi-model review? |
|-----------|--------------------------|
| Security-sensitive code (auth, payments) | Yes, always |
| Public-facing API changes | Yes, different models catch different edge cases |
| Internal utility function | No, single model is sufficient |
| Database schema changes | Yes, irreversible, worth extra scrutiny |
| UI changes | Usually no, unless security-relevant |
| Infrastructure/IAM changes | Yes, permission mistakes are critical |

## Best-of-N evaluation

For critical decisions, use Cursor's Best-of-N feature to run multiple attempts and select the best:
- Agent generates N solutions in parallel
- Results are compared automatically
- Best solution is selected (or you pick manually)

This applies the same principle to implementation, not just review.
