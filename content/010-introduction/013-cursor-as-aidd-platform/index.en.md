---
title: "Cursor as an AIDD Platform"
weight: 13
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Cursor is an AI-native code editor built for the AI Driven Development workflow. Unlike tools that bolt AI onto existing editors, Cursor is designed from the ground up for the agent-human collaboration model.

## Actors

- All workshop participants

## Deliverables

- Understanding of Cursor's key capabilities mapped to AIDD stages
- Awareness of how Cursor differs from CLI-only AI coding tools

## Cursor features mapped to the AIDD lifecycle

| AIDD Stage | Cursor Features |
|------------|----------------|
| **DEFINE** | Agent Mode, Plan Mode, MCP (Jira/Notion/Slack), Web Search, Voice Input |
| **DESIGN** | Plan Mode, Ask Mode, Codebase Intelligence, Canvas, Browser Development Tool |
| **BUILD** | Agent Mode, Tab Autocomplete, Multi-Agent, Cloud Agents, Checkpoints, Cursor CLI |
| **VERIFY** | Debug Mode, Terminal Integration, /test Skill |
| **REVIEW** | Bugbot, Cursor PR Review, Cursor Review, Multi-model comparison, Security Reviewer |
| **SHIP** | Deploy plugin, Automations, Cloud Agents, Cursor Review |
| **COMMUNICATE** | Slack/Linear/GitHub integrations, Cloud Agent Artifacts, Canvas |

## Key differentiators

**Model neutrality**, Choose the optimal model for each task. Use Claude Opus for complex architecture, Claude Sonnet for general coding, and Composer for fast iteration. Switch mid-conversation.

**Developer control**, Unlike CLI-only tools, Cursor gives you a visual IDE where you see every edit, accept/reject changes, and stay in control. The spectrum from full agent autonomy to manual coding with AI assist is fluid.

**Multi-agent with clean UI**, Run up to 8 parallel agents in separate worktrees. See all agents' progress in a clean interface. No terminal juggling.

**Cloud Agents**, Run long-running work off your local machine while keeping artifacts and progress visible in Cursor.

**Automations**, Trigger AI workflows from events like merges, Slack messages, and issue updates so Cursor supports the lifecycle beyond interactive coding.

**Enterprise governance**, Rules, Skills, Hooks for team standards. SOC 2 certified. Privacy Mode. .cursorignore for sensitive files.

**MCP ecosystem**, Connect to 30+ external tools via Model Context Protocol. Jira, Notion, Slack, AWS, databases, and more.

## Key shortcuts you will use

| Shortcut | Action |
|----------|--------|
| `Cmd+L` / `Ctrl+L` | Open agent chat |
| `Cmd+I` / `Ctrl+I` | Inline edit |
| `Tab` | Accept autocomplete suggestion |
| `Escape` | Reject suggestion / stop agent |
| `Shift+Tab` | Toggle Plan Mode |
