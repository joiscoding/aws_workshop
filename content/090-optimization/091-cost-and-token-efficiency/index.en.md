---
title: "Cost and Token Efficiency"
weight: 91
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Cost optimization is the #1 concern for enterprise teams adopting AI driven development (35% of customer inquiries). Understanding token economics and management strategies is essential for sustainable AIDD adoption.

## Actors

- Engineering Leaders, Finance, Tech Leads

## Deliverables

- Understanding of token pricing and cost drivers
- Practical cost reduction strategies
- Model selection for cost optimization

## Understanding token costs

Every interaction with AI models consumes tokens (roughly 4 characters per token). Cost depends on:
- **Model choice**, Claude Opus costs significantly more per token than Claude Sonnet or Composer
- **Context size**, Larger prompts = more input tokens
- **Output length**, Longer responses = more output tokens
- **Frequency**, How often you invoke the agent

## Cost reduction strategies

### 1. Model selection by task

| Task | Model | Cost impact |
|------|-------|-------------|
| Architecture decisions | Claude Opus | High cost, but worth it for deep reasoning |
| General implementation | Composer | Cursor's own model; cost-efficient default for most coding versus Claude Opus |
| Fast iteration, simple edits | Composer | Cursor's own model, fast and cost-efficient |
| Alternate-provider perspective | GPT | Useful for multi-model review and diversity |
| Code review | GPT | Structured findings; alternate perspective for review |
| Documentation generation | Gemini | Concise docs work well; often cost-efficient |

### 2. Context management

- **Clear between tasks**, Don't let context accumulate
- **Use @-mentions**, Reference files instead of pasting content
- **Keep Rules concise**, Long Rules files consume context every session
- **Start fresh for review**, Don't carry implementation context into review

### 3. Efficient prompting

- Be specific upfront, unclear prompts lead to back-and-forth (2-3x tokens)
- Provide verification criteria, agent can self-check without asking you
- Use Plan Mode first, planning is cheaper than re-implementing

### 4. Autocomplete over Agent for small tasks

Tab autocomplete uses smaller, faster models. For simple edits and pattern completion, autocomplete is both faster and cheaper than invoking the full agent.

### 5. Batch related work

Instead of 5 separate prompts for 5 similar changes, batch them:

::::code{showCopyAction=true}
```
Update all handlers in src/handlers/ to:
1. Add requestId to response headers
2. Add structured logging with context
3. Normalize error response format

Do all handlers in one pass.
```
::::

## Measuring ROI

The cost of AI is offset by:
- Developer time saved (typically 30-50% faster for implementation)
- Fewer bugs in production (verification-first approach)
- Faster onboarding (AI explains codebases to new developers)
- Reduced context switching (AI handles routine tasks)

Track: tokens consumed vs. developer hours saved per sprint.
