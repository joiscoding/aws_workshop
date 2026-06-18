---
title: "AI-Augmented Manual Coding"
weight: 42
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

AI Driven Development isn't just about prompting agents. When you're typing code manually, Cursor's Tab autocomplete predicts your next edit in real-time, making even manual coding significantly faster. This is the "pair programmer" experience where AI anticipates your intent.

## Actors

- Developers writing code manually

## Deliverables

- Mastery of Tab autocomplete and inline suggestions
- Understanding of when to use autocomplete vs. Agent Mode
- The developer control advantage

## Tab autocomplete: how it works

As you type, Cursor's AI predicts what you'll write next based on:
- Your current file context
- Recent edits you've made
- Other files in your project
- The patterns and conventions in your codebase

Predictions appear as greyed-out text ahead of your cursor.

## Key interactions

| Action | Shortcut | When to use |
|--------|----------|-------------|
| Accept full suggestion | `Tab` | The suggestion is exactly right |
| Accept word-by-word | `Cmd+Right` | First part is right, want to see more |
| Reject suggestion | `Escape` | Wrong prediction, you'll type it yourself |
| Trigger suggestion | Just keep typing | Suggestions appear automatically |

## When to use autocomplete vs. Agent Mode

| Situation | Use |
|-----------|-----|
| Implementing a function you know well | Autocomplete, faster than prompting |
| Writing boilerplate (imports, config) | Autocomplete, it predicts patterns |
| Complex feature spanning multiple files | Agent Mode, needs planning and multi-file awareness |
| Writing tests for existing code | Either, Agent for comprehensive suites, autocomplete for individual tests |
| Refactoring a pattern across files | Agent Mode, needs to find and update all instances |
| Adding a method similar to existing ones | Autocomplete, it mimics nearby patterns |

## The developer control advantage

Unlike CLI-only AI tools, Cursor keeps you in a visual editor where:
- You see every edit before accepting
- You can accept partial suggestions
- You can mix manual typing with AI predictions fluidly
- You maintain fine-grained control over every line

This is the spectrum between:
- **Full agent autonomy**, "Build this feature" → agent does everything
- **AI-augmented manual coding**, You type, AI predicts your next keystrokes
- **Pure manual coding**, You type everything (with AI turned off)

The best AI Driven Developers move fluidly between all three based on the task.

## Practice tip

Try implementing a simple utility function using ONLY Tab autocomplete (no agent prompts):
1. Type the function signature
2. Let autocomplete predict the body
3. Accept or reject each suggestion
4. Notice how it learns from your patterns

This builds your intuition for when autocomplete is sufficient vs. when you need the agent.
