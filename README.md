# AI-Driven Development with Cursor — Workshop

## Overview

This workshop teaches **AI-Driven Development (AIDD)** — a fundamentally different approach to building software where AI is the primary creator and humans are architects, verifiers, and decision-makers. It follows the full development lifecycle across 7 hands-on labs.

Based on established best practices from **Andrew Ng**, **Anthropic**, and **OpenAI**.

## Workshop Structure

| Stage | Lab | Time | Description |
|-------|-----|------|-------------|
| Introduction | — | 20 min | AIDD principles, Cursor platform, environment setup |
| DEFINE | Lab 1 | 30 min | Create PRD and user stories with AI |
| DESIGN | Lab 2 | 25 min | Design architecture using Plan Mode |
| BUILD | Lab 3 | 50 min | Implement with agents and autocomplete |
| VERIFY | Lab 4 | 30 min | Test and debug with AI assistance |
| REVIEW | Lab 5 | 25 min | Code review with multi-agent patterns |
| SHIP | Lab 6 | 20 min | Deploy and set up automations |
| COMMUNICATE | Lab 7 | 25 min | Generate docs, blog, and slides |
| Optimization | — | 15 min | Cost, differentiation, next steps |

**Total duration**: ~4 hours

## Repo structure

```bash
.
├── contentspec.yaml                  <-- Specifies the version of the content
├── README.md                         <-- This instructions file
├── plan.md                           <-- Workshop planning, research, and action items
├── static                            <-- Directory for static assets (images, etc)
└── content                           <-- Directory for workshop content markdown
    ├── index.en.md                   <-- Landing page
    ├── 010-introduction/             <-- AIDD principles and setup
    ├── 020-stage-define/             <-- Stage 1: Requirements & Specification
    ├── 030-stage-design/             <-- Stage 2: Architecture & Planning
    ├── 040-stage-build/              <-- Stage 3: Implementation & Coding
    ├── 050-stage-verify/             <-- Stage 4: Testing & Debugging
    ├── 060-stage-review/             <-- Stage 5: Code Review & Security
    ├── 070-stage-ship/               <-- Stage 6: Deployment & Operations
    ├── 080-stage-communicate/        <-- Stage 7: Documentation & GTM
    ├── 090-optimization/             <-- Cost and differentiation
    └── 100-summary/                  <-- Summary and next steps
```

## Local preview (Cursor theme)

Run the local preview server to browse workshop content with Cursor branding:

```bash
cd preview
npm install
npm start
```

Then open `http://localhost:4173`.

## How to create content

Under the `content` folder, each folder requires at least one `index.en.md` file with frontmatter:

```yaml
---
title: "Page Title"
weight: 10
---
```

The title appears in the navigation panel. The weight determines page order.

## Delivery Model

This workshop is designed to be delivered with an accompanying PowerPoint deck:

1. **Deck** introduces AIDD concept for each stage
2. **Lab** provides hands-on practice
3. Repeat for each of the 7 stages

## Target Audience

- AWS Solutions Architects
- Enterprise Developers
- Customers evaluating AI-Driven Development
