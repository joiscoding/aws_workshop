---
title: "Multi-Agent Review"
weight: 63
---

## Context

The multi-agent collaboration pattern applied to code review: different models catch different issues. Running the same review across Sonnet and Opus (or other model combinations) provides diverse perspectives that a single model might miss.

## Actors

- Senior Developers, Tech Leads

## Deliverables

- Understanding of multi-model review benefits
- Practical technique for comparing model outputs
- Knowledge of when multi-agent review adds value

## Why multi-model review works

Different models have different strengths:
- **Opus**, Better at deep reasoning, catches logical flaws and architectural issues
- **Sonnet**, Faster, good at pattern matching, catches common anti-patterns
- **Different providers**, Each has different training biases and blind spots

Running the same review prompt across two models is like getting two independent reviewers.

## How to do multi-model review in Cursor

### Step 1: Review with Model A

Select Sonnet, then prompt:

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

Switch to Opus (or another model), open a fresh chat, and run the same prompt.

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
