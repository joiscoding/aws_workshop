---
title: "Agentic Implementation"
weight: 41
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In Agent Mode, the AI autonomously searches your codebase, edits files, runs terminal commands, and iterates until the task is complete. Your role is to provide clear instructions and verify the output.

## Actors

- Developers

## Deliverables

- Understanding of Agent Mode's capabilities and loop
- Techniques for effective implementation prompting
- Knowledge of checkpoints for safe rollback

## How Agent Mode works

When you prompt the agent, it enters an autonomous loop:

1. **Analyze**, Reads relevant files, understands context
2. **Plan**, Decides what changes to make
3. **Execute**, Edits files, runs commands in terminal
4. **Verify**, Checks for errors, runs tests if available
5. **Iterate**, Repeats until the task is complete or it needs your input

The agent has access to:
- File reading and editing across your entire project
- Terminal command execution
- Web search for documentation
- Browser for UI testing
- Codebase-wide semantic search

## Prompting for implementation

### Be specific about the goal, not the steps

Good:
::::code{showCopyAction=true}
```
Implement the Create Task Lambda handler according to @architecture-plan.md.
It should validate the request body, generate a UUID, write to DynamoDB, 
and return the created task. Include error handling for validation failures 
and DynamoDB write errors.
```
::::

Avoid telling the agent HOW to implement (it knows). Tell it WHAT the result should be and HOW to verify it.

### Provide verifiable goals

::::code{showCopyAction=true}
```
Implement all CRUD handlers for the Task API. After implementation, 
run the tests to verify they pass. If any test fails, fix the issue 
and re-run until all tests are green.
```
::::

### Use @-mentions for context

- `@architecture-plan.md`, Reference your design
- `@prd.md`, Reference requirements
- `@src/handlers/`, Point to relevant code directory

## Checkpoints

Cursor automatically creates checkpoints before making changes. If the agent goes in a wrong direction:

- Click **Restore** on any checkpoint to roll back instantly
- No git commits needed, checkpoints are independent
- You can review what changed at each step

::alert[Checkpoints mean you can be bold. Let the agent try ambitious changes, you can always roll back in one click.]

## The implementation loop

For a typical feature implementation:

1. Reference your plan: "Implement X per @architecture-plan.md"
2. Watch the agent work, it will read files, make changes, run commands
3. When it completes, verify: read the code, run tests, check behavior
4. If something's wrong, tell it: "The error handling for 404 is incorrect, it should return a JSON body, not just a status code"
5. Iterate until satisfied
