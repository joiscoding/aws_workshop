---
title: "Blog Posts and Content"
weight: 82
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Technical blog posts communicate your work to a broader audience. AI can draft these from code context, ensuring technical accuracy while saving hours of writing time.

## Actors

- Developer Advocates, Technical Writers, Developers

## Deliverables

- Techniques for generating blog content with Cursor
- Understanding of iterating on tone and structure

## Writing a technical blog post

### Step 1: Provide context and constraints

::::code{showCopyAction=true}
```
Write a technical blog post announcing our Task Management API.

Context:
- Read @prd.md for the product requirements
- Read @architecture-plan.md for the technical approach
- The API is deployed and live

Blog requirements:
- Target audience: developers who might use this API
- Tone: professional but accessible, not overly formal
- Length: 800-1200 words
- Structure: Problem → Solution → How it works → Getting started → What's next
- Include code examples showing how to use the API (curl commands)
- Include the architecture diagram
```
::::

### Step 2: Iterate on tone and structure

After the first draft, refine:

::::code{showCopyAction=true}
```
The intro is too generic. Make it more specific:
- Lead with the problem we solved (not "we built an API")
- Include a specific metric or stat that hooks the reader
- Remove corporate jargon
```
::::

### Step 3: Add code examples from real implementation

::::code{showCopyAction=true}
```
Add a "Quick Start" section with real, working code examples 
taken from our actual API. Show:
1. Creating a task
2. Listing tasks with a filter
3. Updating task status

Use curl examples that work against our deployed endpoint.
```
::::

## Content iteration tips

| Issue | Fix prompt |
|-------|-----------|
| Too long | "Cut this to 800 words, keep the most valuable sections" |
| Too technical | "Rewrite for a developer who hasn't used AWS Lambda before" |
| No hook | "Add a compelling opening that starts with the problem, not the solution" |
| Boring | "Add a specific real-world scenario in the intro" |
| Generic | "Include specific numbers: response time, cost, lines of code saved" |

## Using Canvas for editing

For longer content, Canvas provides an interactive editing surface:
- Edit sections independently
- Reorder paragraphs visually
- Get AI suggestions for specific sections
- Export to markdown when done
