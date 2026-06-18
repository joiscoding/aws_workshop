---
title: "Lab 7: Create Launch Assets"
weight: 84
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this final lab, you will generate a complete launch package for the Task Management API, all derived from the code and documentation you built in Labs 1-6. This demonstrates the full AIDD lifecycle: from requirements to launch communication.

## Actors

- You, in the role of GTM / Developer Advocate

## Deliverables

- Release notes (`RELEASE_NOTES.md`)
- Technical blog post draft (`blog-post.md`)
- Presentation slide outline (`presentation.md`)
- All derived from actual code context

## Exercise

### Part 1: Generate release notes (5 min)

::::code{showCopyAction=true}
```
Generate release notes for the Task Management API v1.0 launch.

Read the git history and project files to include:
- Version number and date
- Summary (2-3 sentences)
- Features list (from the handlers we implemented)
- Technical details (AWS services used, performance characteristics)
- Known limitations (from the "Out of Scope" in @prd.md)
- Getting started (curl example to test the API)

Save as RELEASE_NOTES.md
```
::::

### Part 2: Write a blog post (10 min)

::::code{showCopyAction=true}
```
Write a technical blog post announcing the Task Management API.

Read @prd.md, @architecture-plan.md, and @api-docs.md for context.

Structure:
1. Hook - the problem this solves (1 paragraph)
2. What we built - high-level overview (2 paragraphs)
3. Architecture - Mermaid diagram + brief explanation
4. Quick Start - curl examples that work against the deployed API
5. What's next - future plans (from out-of-scope items)

Target: 800-1000 words. Tone: technical but accessible.
Save as blog-post.md
```
::::

Review the draft. Iterate on specific sections:

::::code{showCopyAction=true}
```
The Quick Start section needs real curl examples using our 
deployed API URL. Make them copy-pasteable and include 
expected response bodies.
```
::::

### Part 3: Create presentation outline (10 min)

::::code{showCopyAction=true}
```
Create a 7-slide presentation in Marp format for an engineering 
leadership audience.

Slides:
1. Title + one-line value prop
2. Problem we solved (customer pain)
3. Solution overview (architecture diagram)
4. Demo highlights (key endpoints, response times)
5. Development approach (AIDD lifecycle we followed)
6. Metrics (development time, test coverage, cost per request)
7. Next steps and ask (v2 features, resource needs)

For each slide: title, 3-4 bullets, speaker notes, suggested visual.
Save as presentation.md
```
::::

## Verification

- [ ] `RELEASE_NOTES.md` exists with accurate feature list
- [ ] `blog-post.md` exists with proper structure and working code examples
- [ ] `presentation.md` exists with 7 slides and speaker notes
- [ ] All content is derived from the actual code (not generic)
- [ ] Code examples in the blog post actually work against your deployed API

## Congratulations

You have completed the full AI Driven Development lifecycle:

1. **DEFINE**: Created a PRD and user stories
2. **DESIGN**: Architected the system with Plan Mode
3. **BUILD**: Implemented with agents and autocomplete
4. **VERIFY**: Tested and debugged with AI assistance
5. **REVIEW**: Reviewed with multi-model and security patterns
6. **SHIP**: Deployed to production on AWS
7. **COMMUNICATE**: Generated launch materials from code

This is AI Driven Development in practice. Proceed to the summary for next steps and resources.
