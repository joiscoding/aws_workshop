---
title: "Lab 4: Test and Debug"
weight: 54
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this lab, you will add comprehensive tests to your Lab 3 code, then introduce and fix bugs using Debug Mode. This demonstrates the verification-first approach that makes AIDD reliable.

## Actors

- You, in the role of Developer/QA Engineer

## Deliverables

- Complete test suite with >80% coverage
- Three bugs found and fixed using Debug Mode
- A working /test Skill
- All tests passing

## Exercise

### Part 1: Generate test suite (10 min)

Generate tests for your handlers:

::::code{showCopyAction=true}
```
Generate comprehensive unit tests for all handlers in src/handlers/.

For each handler, test:
- Happy path (valid inputs, expected outputs)
- Validation errors (missing fields, invalid types, boundary values)
- DynamoDB errors (write failures, item not found, throttling)
- Response format (correct status codes, JSON structure, headers)

Use Jest with mocked DynamoDB. Aim for >80% line coverage.
Put tests in tests/ directory mirroring the src/ structure.
```
::::

Run the tests to establish a baseline:

::::code{showCopyAction=true}
```bash
npm test -- --coverage
```
::::

### Part 2: Create the /test Skill (5 min)

Create `.cursor/skills/test.md`:

::::code{showCopyAction=true}
```markdown
# /test

Run tests and iterate until passing.

1. Run `npm test -- --coverage --watchAll=false`
2. If failures: read output, fix the code, re-run
3. Repeat until all pass
4. Report: tests passed/total, coverage %
```
::::

### Part 3: Introduce and fix bugs (15 min)

Now the interesting part. Introduce 3 deliberate bugs:

**Bug 1**: In the Create handler, remove the UUID generation so tasks get created without an ID.

**Bug 2**: In the Update handler, change the DynamoDB update expression so it overwrites the entire item instead of updating fields.

**Bug 3**: In the List handler, break the filter so status filtering returns all tasks regardless of filter value.

After introducing each bug, use Debug Mode to find and fix it:

::::code{showCopyAction=true}
```
/debug The tests in tests/handlers/create-task.test.ts are failing.
The test "should generate a unique ID for each task" expects a UUID 
in the response but gets undefined. Find and fix the root cause.
```
::::

For each bug:
1. Run `/test` to see the failure
2. Use `/debug` with the test failure output
3. Let the agent diagnose and fix
4. Run `/test` again to confirm the fix

### Verification

- [ ] Test suite exists in `tests/` directory
- [ ] All tests pass (`npm test` exits 0)
- [ ] Coverage is >80% (check coverage report)
- [ ] `/test` Skill works and reports results
- [ ] All 3 bugs were found and fixed using Debug Mode
- [ ] You understand the Debug Mode workflow (symptoms → hypotheses → instrumentation → fix)

::alert[A passing test suite is your safety net for Labs 5 and 6. Keep it green.]
