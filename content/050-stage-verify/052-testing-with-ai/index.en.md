---
title: "Testing with AI"
weight: 52
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Using Cursor's agent to generate comprehensive test suites, create reusable test Skills, and set up continuous verification workflows.

## Actors

- Developers

## Deliverables

- Techniques for prompting AI to generate good tests
- A /test Skill for repeatable execution
- Hook for auto-testing

## Generating tests with the agent

### Prompt for comprehensive coverage

::::code{showCopyAction=true}
```
Generate unit tests for @src/handlers/create-task.ts.

Cover:
1. Happy path - valid task creation
2. Validation failures - missing required fields, invalid types
3. DynamoDB errors - write failures, conditional check failures
4. Edge cases - empty strings, maximum length, special characters
5. Response format - correct status code, headers, body structure

Use Jest. Mock DynamoDB DocumentClient. Each test should have a clear 
description explaining what it verifies.
```
::::

### Prompt for edge cases specifically

::::code{showCopyAction=true}
```
I have tests for the happy path. Now add edge case tests:
- What happens with a title of exactly 0 characters?
- What happens with a title of 1000 characters?
- What happens with unicode/emoji in the title?
- What happens if DynamoDB is throttled?
- What happens with concurrent creates for the same ID?
```
::::

## Creating a /test Skill

Create `.cursor/skills/test.md`:

::::code{showCopyAction=true}
```markdown
# /test

Run the test suite and iterate until all tests pass.

Steps:
1. Run `npm test -- --coverage`
2. If any tests fail:
   - Read the failure output
   - Identify the root cause (test issue vs. code issue)
   - Fix the issue
   - Re-run tests
3. Repeat until all tests pass
4. Report: total tests, passed, failed, coverage percentage
```
::::

## Hook for auto-testing

Add to `.cursor/hooks.json`:

::::code{showCopyAction=true}
```json
{
  "hooks": {
    "afterSave": {
      "glob": "src/**/*.ts",
      "command": "npm test -- --bail --watchAll=false",
      "description": "Run tests when source files change"
    }
  }
}
```
::::

## The iterate-until-green pattern

The most powerful testing workflow in AIDD:

::::code{showCopyAction=true}
```
Run /test. If any tests fail, fix the code (not the tests) 
and re-run until all pass. Do not modify existing test expectations 
unless they are testing the wrong behavior.
```
::::

This gives the agent a clear loop: run tests → see failure → fix → repeat. The tests act as an oracle that the agent can use to self-correct.
