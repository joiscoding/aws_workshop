---
title: "Requirements with AI"
weight: 22
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Using Cursor's agent to accelerate requirement gathering, from scattered notes and ideas to structured, AI-consumable specifications.

## Actors

- Product Managers, Tech Leads

## Deliverables

- Hands-on experience using Cursor for requirement structuring
- Techniques for prompting AI to improve specifications

## How to use Cursor for requirements

### Step 1: Start with raw input

Open Cursor and create a new file `requirements-raw.md`. Paste or dictate your initial ideas, bullet points, meeting notes, scattered thoughts. They don't need to be organized.

### Step 2: Ask the agent to structure

Open the agent (`Cmd+L`) and prompt:

::::code{showCopyAction=true}
```
Read @requirements-raw.md and help me structure this into a proper PRD. 
Identify gaps in the requirements, what questions would a developer ask 
that these notes don't answer? Organize into: Problem Statement, 
Success Criteria, User Stories, Technical Constraints, and Out of Scope.
```
::::

### Step 3: Iterate on gaps

The agent will identify missing information. For each gap, decide:
- Can you answer it now? Add the answer.
- Is it a decision to make later? Mark it as "TBD" with options.
- Is it out of scope? Add it to the "Out of Scope" section.

### Step 4: Generate user stories

Once the PRD is structured, ask:

::::code{showCopyAction=true}
```
From this PRD, generate user stories in the format:
"As a [role], I want [action] so that [benefit]"

For each story, include:
- Acceptance criteria (testable conditions)
- Edge cases
- Story points estimate (S/M/L)
```
::::

### Step 5: Validate testability

For every acceptance criterion, ask yourself: "Can an automated test verify this?" If not, rewrite it until it can be tested.

## Tips for better AI-generated requirements

- **Be specific about format**, Tell the agent exactly what structure you want
- **Use @-mentions**, Reference existing docs with `@filename` for context
- **Iterate in the same session**, Build on previous output rather than starting fresh
- **Ask for gaps**, "What's missing?" is one of the most powerful prompts for specs
