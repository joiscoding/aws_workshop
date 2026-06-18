---
title: "Explore-Plan Pattern"
weight: 31
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Anthropic's recommended workflow begins with exploration and planning before any implementation. Cursor's Plan Mode is purpose-built for this pattern, it lets the agent think, analyze, and design without making any code changes.

## Actors

- Developers, Architects

## Deliverables

- Mastery of Plan Mode for design work
- Understanding of when to plan vs. when to just build

## Plan Mode in Cursor

Plan Mode is activated with `Shift+Tab`. When active, the agent:
- Reads and analyzes files
- Creates structured plans
- Generates diagrams (Mermaid)
- Evaluates trade-offs
- Does NOT edit any files or run any commands

This makes it safe for exploration, you can't accidentally break anything.

## How to use Plan Mode effectively

### Starting a plan

Toggle Plan Mode on, then describe what you want to design:

::::code{showCopyAction=true}
```
I need to design a serverless REST API for task management. 
Read @prd.md for the requirements. Create an architecture plan that includes:
- Component breakdown
- Data model
- API endpoint design
- AWS service selection with rationale
- Potential risks and mitigations
```
::::

### Editing a plan

Plans are living documents. After the agent produces a plan, you can:
- Ask it to expand a section
- Challenge a decision ("Why DynamoDB instead of Aurora?")
- Add constraints ("We need to support offline sync later")
- Request alternatives ("Show me an option without API Gateway")

### Saving a plan

When satisfied, tell the agent:

::::code{showCopyAction=true}
```
Save this plan as architecture-plan.md in the project root.
```
::::

### Converting plan to implementation

Turn off Plan Mode and reference the saved plan:

::::code{showCopyAction=true}
```
Implement the architecture described in @architecture-plan.md. 
Start with the CDK stack and DynamoDB table definition.
```
::::

## When to plan vs. when to just build

| Situation | Approach |
|-----------|----------|
| New project or major feature | Always plan first |
| Simple bug fix | Skip planning, fix directly |
| Uncertain about approach | Plan to evaluate options |
| Well-understood pattern | Build directly, plan is implicit |
| Multiple people involved | Plan for alignment |
| Reversible change | Build and iterate |
| Irreversible change (DB schema, API contract) | Plan carefully |

::alert[Rule of thumb: If getting it wrong would cost more than 30 minutes to fix, spend 5 minutes planning first.]
