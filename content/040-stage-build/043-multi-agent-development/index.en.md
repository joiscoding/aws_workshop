---
title: "Multi-Agent Development"
weight: 43
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

The multi-agent collaboration pattern applied in practice. Cursor supports running multiple agents in parallel, each working on independent tasks in isolated environments. This dramatically accelerates development when you have multiple independent work items.

## Actors

- Developers working on complex projects with independent components

## Deliverables

- Understanding of parallel agents, subagents, and Cloud Agents
- Knowledge of when to use multi-agent vs. single agent
- Practical patterns for parallel development

## Types of multi-agent in Cursor

### Parallel Agents (Worktrees)

Run up to 8 agents simultaneously, each in its own git worktree:
- Each agent has an isolated copy of the codebase
- Changes don't conflict between agents
- Merge results back when done

Use case: Implementing multiple independent features or modules simultaneously.

### Subagents

The primary agent delegates subtasks to specialized sub-agents:
- Main agent coordinates the work
- Sub-agents handle focused tasks (generate tests, update docs, refactor a module)
- Results flow back to the main agent

Use case: Complex tasks with independent sub-components within a single feature.

### Cloud / Background Agents

Agents running in isolated cloud VMs:
- Work continues even when you close Cursor
- Can build, test, and create PRs autonomously
- Use for long-running tasks you don't need to watch

Use case: Running comprehensive test suites, creating documentation PRs, CI-like tasks.

## When to use multi-agent

| Scenario | Approach |
|----------|----------|
| Independent modules to build | Parallel Agents |
| Feature + its tests + its docs | Subagents or Parallel |
| Long-running task (full test suite) | Cloud Agent |
| Simple feature, single concern | Single Agent (don't over-engineer) |
| Refactoring with consistent pattern | Single Agent or Parallel for scale |

## Practical example

Launching parallel agents for the Task Management API:

::::code{showCopyAction=true}
```
Agent 1: Implement the Create and Read handlers per @architecture-plan.md
Agent 2: Implement the Update and Delete handlers per @architecture-plan.md  
Agent 3: Set up the CDK infrastructure stack with DynamoDB table and API Gateway
```
::::

Each agent works independently. When all complete, you review and merge the results.

::alert[Start with a single agent until you understand the workflow. Multi-agent adds coordination overhead, only use it when tasks are truly independent.]
