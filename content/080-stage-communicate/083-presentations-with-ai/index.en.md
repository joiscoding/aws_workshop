---
title: "Presentations with AI"
weight: 83
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Presentations communicate work to non-technical stakeholders, team meetings, and external audiences. AI can generate slide structure, content, and speaker notes from your code and documentation context.

## Actors

- Developers presenting their work
- Product Managers, GTM teams
- Anyone creating presentations about technical projects

## Deliverables

- Techniques for generating presentation content with Cursor
- Understanding of markdown-to-slides tools
- Ability to create slide outlines from code context

## Generating slide content

### Prompt for a presentation outline

::::code{showCopyAction=true}
```
Create a 10-slide presentation about the Task Management API launch.

Context:
- @prd.md for the product requirements
- @architecture-plan.md for the technical approach
- @api-docs.md for the API details

Audience: Engineering leadership team
Goal: Get approval to expand the project to v2

For each slide provide:
- Slide title
- 3-4 bullet points (short, punchy)
- Speaker notes (what to SAY, not just what's on screen)
- Suggested visual (diagram, screenshot, or chart description)
```
::::

### Markdown-to-slides format (Marp)

Generate slides in Marp format for easy rendering:

::::code{showCopyAction=true}
```
Convert the presentation outline to Marp markdown format. Use:
- `---` for slide separators
- `# Title` for slide titles
- Bullet points for content
- ```mermaid``` blocks for diagrams
- <!-- speaker notes --> for presenter notes

Save as presentation.md
```
::::

## Slide content best practices

| Principle | How to prompt for it |
|-----------|---------------------|
| Less text, more visual | "Max 4 bullet points per slide, suggest a visual for each" |
| Tell a story | "Structure as: Problem → Journey → Solution → Results → Next" |
| One idea per slide | "If a slide has two ideas, split it" |
| Data over claims | "Include specific metrics: latency, cost, development time saved" |

## Canvas for presentations

Cursor's Canvas feature allows interactive creation of:
- Diagrams and flowcharts
- Architecture visualizations
- Data charts
- UI mockups

These can be generated from your code context and exported for presentations.

## From presentation to slide deck

The markdown output can be converted to actual slides using:
- **Marp**, Markdown to PDF/PPTX slides
- **reveal.js**, HTML presentations from markdown
- **Slidev**, Vue-powered slides from markdown
- **Manual**, Copy content into PowerPoint/Google Slides
