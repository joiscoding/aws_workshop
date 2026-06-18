---
title: "AIDD Principles"
weight: 12
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

AI Driven Development is grounded in established best practices from industry leaders. These principles will guide every stage of this workshop.

## Actors

- All workshop participants

## Deliverables

- Knowledge of core AIDD principles
- Understanding of agentic design patterns
- Framework for applying principles throughout the lifecycle

## Core principles

### 1. Specification-Driven Development

Clear specifications produce better AI output. The PRD becomes the "prompt for the entire project." Graduated specification means: start minimal, add detail only when iteration becomes costly.

### 2. Explore → Plan → Implement → Commit

The four-phase workflow for AI development:
- **Explore**: Read, understand, ask questions without making changes
- **Plan**: Design the approach, get alignment before coding
- **Implement**: Let AI code, verify against the plan
- **Commit**: Review, test, ship

### 3. Verification is the highest-leverage practice

Give AI a way to verify its work, tests, screenshots, expected outputs. Without verification, you become the only feedback loop. AI generates faster, which means more code to verify, which means automated verification is essential.

### 4. Agentic design patterns

Four patterns that dramatically outperform single-shot prompting:
- **Reflection**, AI examines its own work to improve it
- **Tool use**, AI uses code execution, search, file systems
- **Planning**, AI creates and executes multi-step plans
- **Multi-agent collaboration**, Multiple agents work together on different aspects

::alert[Key finding: An agentic iterative loop achieves 95.1% on coding benchmarks vs 48.1% zero-shot, process design matters more than model capability.]

### 5. Start simple, add complexity

Maximize single-agent capabilities before splitting into multi-agent. Start with the best model, optimize for cost later. Add guardrails based on real-world failures, not hypothetical risks.

### 6. Context is your most important resource

Context fills up fast and performance degrades as it fills. Manage aggressively: clear when done, use subagents for isolation, keep instructions concise. Treat context like RAM, it's finite and precious.

### 7. Plan for human intervention

AI is not autonomous, it works best with human oversight at decision points. Define escalation triggers: when retries exceed thresholds, when actions are irreversible, when stakes are high.
