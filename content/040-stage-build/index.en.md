---
title: "Stage 3: BUILD. Implementation & Coding"
weight: 40
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

This is where code gets written. In AI Driven Development, you work across a spectrum, from full agent autonomy (the AI implements entire features) to AI-augmented manual coding (you type, AI assists with predictions). The key shift: the AI generates, you verify. Your role is architect and quality gate, not typist.

## Actors

- Developers (primary)
- AI Agent as pair programmer

## Deliverables

- Working application code (Task Management API)
- Infrastructure as code (CDK/CloudFormation)
- API documentation
- Configured project with Rules and Skills

## AIDD Principles Applied

- **Agent generates, human verifies**, Let AI do the typing, you do the thinking
- **Give AI maximum autonomy with verification**, Checkpoints enable fearless delegation
- **Developer control** (Cursor differentiator), You stay in the editor with fine-grained control
- **Multi-agent collaboration**, Parallel agents for independent tasks
- **Context is your most important resource**, Manage it or performance degrades

## Cursor Features Used

- **Agent Mode**, Autonomous multi-file coding with tool access
- **Tab Autocomplete**, Real-time AI predictions as you type
- **Multi-Agent / Parallel Agents**, Up to 8 simultaneous agents in worktrees
- **Cloud / Background Agents**, Autonomous work in isolated VMs
- **Checkpoints**, Automatic snapshots for instant rollback
- **Rules**, Persistent behavior instructions for the agent
- **Skills**, Reusable command packages for common operations
- **Hooks**, Event-driven automation (format on save, test on commit)

## In this section

- [Agentic Implementation](/040-stage-build/041-agentic-implementation), Letting AI build while you verify
- [AI-Augmented Manual Coding](/040-stage-build/042-ai-augmented-manual-coding), Tab completions and inline suggestions
- [Multi-Agent Development](/040-stage-build/043-multi-agent-development), Parallel agents and Cloud Agents
- [Context Management](/040-stage-build/044-context-management), Managing your most critical resource
- [Customization: Rules, Skills, Hooks](/040-stage-build/045-customization-rules-skills-hooks), Configuring AI to follow your standards
- [Lab 3: Build the Project](/040-stage-build/046-lab-3-build-the-project), Hands-on: implement the Task Management API
