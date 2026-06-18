---
title: "Stage 2: DESIGN. Architecture & Planning"
weight: 30
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Agentic planning dramatically outperforms zero-shot coding. Before writing a single line of code, use AI to explore the problem space, evaluate trade-offs, and create a detailed implementation plan. This is Anthropic's "Explore → Plan" phase, the critical step between knowing what to build and building it.

## Actors

- Developers
- Software Architects
- Tech Leads

## Deliverables

- Architecture plan with component breakdown
- Data models and API contracts
- Technology decisions with rationale
- Implementation plan ready for the BUILD stage

## AIDD Principles Applied

- **Explore → Plan**, Understand before you build; plan before you implement
- **Agentic Planning**, Iterative planning achieves 95.1% vs 48.1% for zero-shot
- **Start with best model, optimize later**, Use the most capable model for architecture decisions

## Cursor Features Used

- **Plan Mode**, Generates plans without making code changes
- **Ask Mode**, Explores and researches without side effects
- **Codebase Intelligence**, Understands existing code for informed decisions
- **Web Search**, Researches best practices and current documentation

## In this section

- [Explore-Plan Pattern](/030-stage-design/031-explore-plan-pattern), Anthropic's workflow in practice
- [Architecture with AI](/030-stage-design/032-architecture-with-ai), Designing systems with agent assistance
- [Model Selection Strategy](/030-stage-design/033-model-selection-strategy), Choosing the right model for each task
- [Lab 2: Design Architecture](/030-stage-design/034-lab-2-design-architecture), Hands-on: design your project architecture
