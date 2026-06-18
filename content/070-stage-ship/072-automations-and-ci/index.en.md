---
title: "Automations and CI"
weight: 72
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Cursor Automations are always-on agents triggered by events, extending AI beyond interactive coding into operational workflows. They can respond to PR merges, Slack messages, PagerDuty alerts, and scheduled triggers.

## Actors

- DevOps Engineers, Platform Teams, Tech Leads

## Deliverables

- Understanding of Cursor Automations
- Knowledge of event-driven AI workflows
- Awareness of operational AI beyond development

## What are Automations?

Automations are agents that run without you in the loop:
- **Triggered by events**: PR merge, Slack message, schedule, GitHub action
- **Run autonomously**: Execute tasks, create PRs, send notifications
- **Learn over time**: Use memory tools to improve across runs

## Example automations

| Trigger | What the automation does |
|---------|-------------------------|
| PR merged to main | Run tests, update changelog, notify Slack |
| Slack message "@cursor deploy" | Trigger deployment pipeline |
| Schedule (daily) | Check for dependency updates, create PR if needed |
| PagerDuty alert | Read logs, diagnose issue, suggest fix in Slack |
| Linear issue assigned | Read issue, create branch, start implementation |

## Setting up an automation

Automations are configured in Cursor's settings and can be triggered by integrations:

### Slack-triggered automation

::::code{showCopyAction=true}
```
Set up an automation that triggers when someone messages "@cursor" 
in our #deployments Slack channel. The automation should:
1. Read the message for deploy instructions
2. Run the test suite
3. If tests pass, run cdk deploy
4. Report success/failure back to the Slack thread
```
::::

### PR-merge automation

::::code{showCopyAction=true}
```
Set up an automation triggered on PR merge to main:
1. Update the CHANGELOG.md with the PR description
2. If API handlers changed, regenerate api-docs.md
3. Commit the documentation updates
4. Notify #releases channel in Slack
```
::::

## CI integration

Automations complement (don't replace) traditional CI:

| CI Pipeline | Cursor Automation |
|------------|-------------------|
| Run tests on every PR | Analyze test failures and suggest fixes |
| Build artifacts | Generate deployment documentation |
| Security scanning | Deep security analysis with code context |
| Linting | Context-aware code quality analysis |

The key difference: CI runs deterministic checks; Automations apply AI reasoning.
