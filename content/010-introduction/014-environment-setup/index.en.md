---
title: "Environment Setup"
weight: 14
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Your workshop environment is pre-configured with Cursor connected to foundation models. This page walks you through verifying everything works.

## Actors

- All workshop participants

## Deliverables

- Confirmed working Cursor environment
- Successful test interaction with the AI agent

## Verify your environment

Your cloud desktop has Cursor pre-installed and configured. Follow these steps to confirm everything is working:

### Step 1: Open Cursor

Launch Cursor from your desktop. You should see the VS Code-based editor interface.

### Step 2: Open the agent

Press `Cmd+L` (Mac) or `Ctrl+L` (Windows/Linux) to open the agent chat panel.

### Step 3: Test the connection

Type the following prompt and press Enter:

::::code{showCopyAction=true}
```
Say "Hello, AIDD!" and tell me which model you are.
```
::::

You should receive a response identifying the model (e.g., Claude Sonnet, Claude Opus).

### Step 4: Test Plan Mode

Press `Shift+Tab` to toggle Plan Mode on. Type:

::::code{showCopyAction=true}
```
Plan a simple "Hello World" application in Python.
```
::::

You should see the agent produce a plan without making any code changes.

### Verification checklist

- [ ] Cursor opens successfully
- [ ] Agent chat panel opens with `Cmd+L`
- [ ] Agent responds to prompts
- [ ] Plan Mode activates with `Shift+Tab`

::alert[If any of these steps fail, raise your hand for facilitator assistance. Do not proceed to the labs until all checks pass.]

## You are ready

Your environment is set up. In the next section, we begin the AI Driven Development lifecycle with **Stage 1: DEFINE**.
