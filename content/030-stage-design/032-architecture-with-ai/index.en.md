---
title: "Architecture with AI"
weight: 32
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Using the agent to design system architecture, prompting with your PRD, getting component breakdowns, evaluating trade-offs, and creating implementation plans module by module.

## Actors

- Developers, Architects

## Deliverables

- Techniques for AI driven architecture design
- Module-by-module planning approach

## The module-by-module approach

Andrew Ng recommends designing systems module by module:

1. Use AI to design the overall system architecture
2. Break it into independent modules
3. Design each module's interface (inputs, outputs, contracts)
4. Implement each module separately
5. Test each module independently
6. Assemble the modules

This approach works perfectly with AI because each module becomes a focused, well-scoped prompt.

## Architecture prompting techniques

### Start with constraints, not solutions

::::code{showCopyAction=true}
```
Design an architecture for the requirements in @prd.md.

Constraints:
- Must be serverless (no always-on servers)
- AWS services only
- Response time < 200ms at p99
- Must handle 1000 concurrent users
- Budget: < $50/month at expected load

Don't jump to a solution. First, list the architectural decisions 
we need to make and the trade-offs for each option.
```
::::

### Ask for trade-offs explicitly

::::code{showCopyAction=true}
```
For the data layer, compare these options:
1. DynamoDB (single table design)
2. DynamoDB (multiple tables)
3. Aurora Serverless v2

For each, evaluate: cost at our scale, query flexibility, 
scaling behavior, operational complexity.
```
::::

### Generate diagrams

::::code{showCopyAction=true}
```
Create a Mermaid architecture diagram showing:
- Client → API Gateway → Lambda → DynamoDB flow
- Include error handling paths
- Show async operations (if any)
```
::::

### Challenge the AI's decisions

Don't accept the first answer. Push back:

- "Why this approach over X?"
- "What happens when this fails?"
- "How does this handle 10x our expected load?"
- "What's the migration path if we need to change this later?"

## Component breakdown template

A good architecture plan breaks the system into:

| Component | Responsibility | Interface | Dependencies |
|-----------|---------------|-----------|--------------|
| API Layer | Request routing, validation | REST endpoints | Auth, Business Logic |
| Business Logic | Core operations | Function calls | Data Layer |
| Data Layer | Storage, queries | CRUD + query interface | AWS DynamoDB |
| Infrastructure | Deployment, networking | CDK/CloudFormation | AWS account |
