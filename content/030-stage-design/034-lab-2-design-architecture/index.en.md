---
title: "Lab 2: Design Architecture"
weight: 34
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this lab, you will take the PRD from Lab 1 and use Cursor's Plan Mode to design the architecture for the Task Management API. The output becomes the implementation plan for Lab 3.

## Actors

- You, in the role of Software Architect

## Deliverables

- `architecture-plan.md`, Detailed architecture with component breakdown
- `data-model.md`, DynamoDB table design with access patterns
- Implementation plan ready for the BUILD stage

## Exercise

### Part 1: Explore the design space (5 min)

Activate Plan Mode (`Shift+Tab`) and prompt:

::::code{showCopyAction=true}
```
Read @prd.md. I need to design a serverless architecture on AWS for this 
Task Management API.

Before proposing a solution, list:
1. The key architectural decisions we need to make
2. For each decision, what are the options and trade-offs?
3. What are the risks if we get each decision wrong?
```
::::

Review the options. Make your decisions (or let the agent recommend based on the constraints in your PRD).

### Part 2: Create the architecture plan (10 min)

::::code{showCopyAction=true}
```
Based on our discussion, create a detailed architecture plan. Include:

1. System overview with a Mermaid diagram
2. Component breakdown (API layer, business logic, data layer, infrastructure)
3. For each component: responsibility, interface, dependencies
4. AWS services selected with rationale
5. API endpoint design (method, path, request/response format)
6. Error handling strategy
7. Implementation order (which component to build first and why)
```
::::

Review the plan. Challenge any decisions you disagree with. Ask "what happens if..." for failure scenarios.

### Part 3: Design the data model (5 min)

::::code{showCopyAction=true}
```
Design the DynamoDB table for the Task Management API.

Include:
- Table name and key schema (partition key, sort key)
- Attributes and their types
- Global Secondary Indexes for the filtering requirements
- Access patterns mapped to query designs
- Example items showing the data shape
```
::::

### Part 4: Save your plans (5 min)

Turn off Plan Mode and ask the agent to save the plans:

::::code{showCopyAction=true}
```
Save our architecture plan as architecture-plan.md and the data model 
as data-model.md in the project root. Format them clearly with headers 
and the Mermaid diagrams included.
```
::::

## Verification

At the end of this lab, you should have:

- [ ] `architecture-plan.md`, Complete architecture with diagram, components, and implementation order
- [ ] `data-model.md`, DynamoDB table design with access patterns
- [ ] Clear understanding of what to build first in Lab 3
- [ ] All architectural decisions made and documented

::alert[Keep these files, Lab 3 will reference them directly when implementing the project.]
