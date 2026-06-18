---
title: "Lab 1: Create Specification"
weight: 24
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this lab, you will use Cursor to create a complete Product Requirements Document and user stories for a Task Management API. The output of this lab becomes the input for Lab 2 (Architecture Design).

## Actors

- You, in the role of Product Manager

## Deliverables

- A structured PRD (`prd.md`)
- User stories with acceptance criteria (`user-stories.md`)
- A clear, AI-consumable specification ready for architecture design

## Setup

### Step 1: Create a new project directory

Open Cursor's terminal (`Ctrl+`` `) and run:

::::code{showCopyAction=true}
```bash
mkdir task-api && cd task-api
```
::::

Then open this directory in Cursor:

::::code{showCopyAction=true}
```bash
cursor .
```
::::

### Step 2: Create your raw requirements

Create a file called `requirements-raw.md` with the following content:

::::code{showCopyAction=true}
```markdown
# Task Management API - Initial Ideas

- Need a REST API for managing tasks/todos
- Users should be able to create, read, update, delete tasks
- Tasks have a title, description, status (pending/in-progress/done), priority
- Need to filter tasks by status and priority
- Should be serverless on AWS (Lambda + DynamoDB)
- Need authentication eventually but not in v1
- Should handle at least 1000 concurrent users
- API response time should be under 200ms
```
::::

## Exercise

### Part 1: Generate the PRD (10 min)

Open the agent (`Cmd+L`) and use Plan Mode (`Shift+Tab`) to structure your thinking first:

::::code{showCopyAction=true}
```
I have raw requirements in @requirements-raw.md for a Task Management API. 
Help me create a proper Product Requirements Document (PRD) that includes:

1. Problem Statement - what user pain does this solve?
2. Success Criteria - measurable, testable outcomes
3. Functional Requirements - what the system must do
4. Non-Functional Requirements - performance, scalability, security constraints
5. Scope - what's in v1 and what's explicitly out
6. API Contract - endpoints, request/response formats

Identify any gaps in my requirements and ask me about them before writing the PRD.
```
::::

Answer the agent's questions, then let it generate the PRD. Save the output as `prd.md`.

### Part 2: Generate user stories (10 min)

Turn off Plan Mode (`Shift+Tab`) and prompt:

::::code{showCopyAction=true}
```
From @prd.md, generate user stories in this format:

## [Story Title]
**As a** [role]
**I want** [action]  
**So that** [benefit]

### Acceptance Criteria
- [ ] [Testable condition 1]
- [ ] [Testable condition 2]

### Edge Cases
- [Edge case and expected behavior]

### Size: [S/M/L]

Generate stories for all CRUD operations, filtering, and error handling.
```
::::

Save the output as `user-stories.md`.

### Part 3: Validate and iterate (10 min)

Ask the agent to review your spec for quality:

::::code{showCopyAction=true}
```
Review @prd.md and @user-stories.md together. For each acceptance criterion, 
confirm it is testable by an automated test. Flag any that are vague or 
unmeasurable. Also check: are there missing error scenarios? Missing edge cases 
for the filtering feature?
```
::::

Make any improvements the agent suggests.

## Verification

At the end of this lab, you should have:

- [ ] `prd.md`, A structured PRD with problem statement, success criteria, requirements, scope, and API contract
- [ ] `user-stories.md`, User stories with testable acceptance criteria and edge cases
- [ ] Both documents are specific enough that a developer (or AI agent) could implement from them without further questions

::alert[Keep these files, they are the input for Lab 2 where you will design the architecture.]
