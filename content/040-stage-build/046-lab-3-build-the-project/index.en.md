---
title: "Lab 3: Build the Project"
weight: 46
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this lab, you will implement the Task Management API from your Lab 2 architecture plan. You'll use Agent Mode for major implementation, Tab autocomplete for manual refinements, and configure Rules and Skills for your project.

## Actors

- You, in the role of Developer

## Deliverables

- Working Task Management API (Lambda handlers + CDK infrastructure)
- API documentation (`api-docs.md`)
- Project Rules and at least one Skill configured
- Demonstrated use of both Agent Mode and Tab autocomplete

## Exercise

### Part 1: Scaffold the project (10 min)

Reference your architecture plan and let the agent build the project structure:

::::code{showCopyAction=true}
```
Set up the project according to @architecture-plan.md.

1. Initialize a CDK TypeScript project
2. Create the directory structure for handlers, models, and tests
3. Set up package.json with required dependencies
4. Create a basic CDK stack with the DynamoDB table from @data-model.md
5. Install all dependencies

After scaffolding, show me the project structure.
```
::::

### Part 2: Configure Rules (5 min)

Create a Rule for your project. Create the file `.cursor/rules/project-standards.mdc`:

::::code{showCopyAction=true}
```markdown
---
description: Project coding standards
globs: ["src/**/*.ts"]
---

- Use TypeScript strict mode with explicit return types
- Lambda handlers follow the pattern: validate input → business logic → format response
- All errors return structured JSON: { error: string, statusCode: number }
- Use UUID v4 for task IDs
- DynamoDB operations use DocumentClient
- Log all errors with context (requestId, operation, input)
```
::::

### Part 3: Implement handlers with Agent Mode (20 min)

Implement your API handlers one by one:

::::code{showCopyAction=true}
```
Implement the Create Task handler according to @architecture-plan.md.
The handler should:
1. Parse and validate the request body (title required, status defaults to "pending")
2. Generate a UUID for the task ID
3. Write to DynamoDB with a timestamp
4. Return 201 with the created task

After implementing, write a basic test for this handler.
```
::::

Repeat for Read, Update, Delete, and List/Filter handlers. Between each, review the code and use Tab autocomplete to make any manual adjustments.

### Part 4: Use Tab autocomplete for refinements (5 min)

Open one of the handler files and try adding a helper function manually. Notice how Tab autocomplete:
- Predicts the function body based on similar handlers
- Suggests import statements
- Completes error handling patterns you've already established

### Part 5: Generate API documentation (5 min)

::::code{showCopyAction=true}
```
Generate API documentation for our Task Management API. 
Read all handler files in src/handlers/ and create api-docs.md with:
- Each endpoint (method, path, description)
- Request body schema with examples
- Response format with status codes
- Error responses
- A curl example for each endpoint
```
::::

### Part 6: Create a Skill (5 min)

Create a `/build` Skill at `.cursor/skills/build.md`:

::::code{showCopyAction=true}
```markdown
# /build

Compile and verify the project builds successfully.

Steps:
1. Run `npm run build` to compile TypeScript
2. If compilation fails, read the errors and fix them
3. Run `cdk synth` to verify the CDK stack synthesizes
4. Report: number of handlers compiled, stack resources generated
```
::::

Test it by typing `/build` in the agent chat.

## Verification

- [ ] Project compiles with `npm run build`
- [ ] CDK stack synthesizes with `cdk synth`
- [ ] All CRUD handlers are implemented
- [ ] API documentation exists in `api-docs.md`
- [ ] At least one Rule file exists in `.cursor/rules/`
- [ ] At least one Skill file exists in `.cursor/skills/`
- [ ] You used both Agent Mode and Tab autocomplete during this lab

::alert[Keep this project intact, Labs 4, 5, 6, and 7 all build on this implementation.]
