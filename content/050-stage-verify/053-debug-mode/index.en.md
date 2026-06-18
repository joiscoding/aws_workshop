---
title: "Debug Mode"
weight: 53
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

When things break, Debug Mode helps you find root causes using AI driven hypothesis generation and runtime instrumentation, rather than manually adding console.log statements.

## Actors

- Developers debugging issues

## Deliverables

- Understanding of Debug Mode's workflow
- Ability to use it for systematic bug diagnosis

## How Debug Mode works

Activate Debug Mode with `/debug` or by describing the bug. The agent:

1. **Generates hypotheses**, Based on the error and codebase context, lists likely causes
2. **Instruments the code**, Adds targeted logging/breakpoints to verify hypotheses
3. **Runs the code**, Executes to collect runtime data
4. **Analyzes results**, Narrows down the cause from runtime evidence
5. **Proposes fix**, Suggests and implements the fix

## When to use Debug Mode

| Situation | Approach |
|-----------|----------|
| Test fails with unclear error | Debug Mode, let it diagnose |
| You know exactly what's wrong | Fix directly, Debug Mode is overkill |
| Runtime error in production logs | Debug Mode, reproduce and diagnose |
| Intermittent/flaky issue | Debug Mode, instruments to catch timing issues |

## Using Debug Mode effectively

### Describe symptoms, not guesses

Good:
::::code{showCopyAction=true}
```
/debug The Create Task handler returns 500 when the title contains 
special characters like & or <. The error in CloudWatch is 
"ValidationException" from DynamoDB.
```
::::

Bad: "I think there's a serialization bug", let the AI form hypotheses.

### Provide reproduction steps

::::code{showCopyAction=true}
```
/debug This test fails:
npm test -- --testPathPattern=create-task --testNamePattern="special characters"

Error output:
Expected: 201
Received: 500
```
::::

## Codebase understanding with Ask Mode

Before debugging unfamiliar code, use Ask Mode to understand:

::::code{showCopyAction=true}
```
/ask Explain the request flow for the Create Task endpoint. 
Trace from API Gateway through to DynamoDB, including all 
validation and transformation steps.
```
::::

This uses the "Explore" phase: understand before you fix.
