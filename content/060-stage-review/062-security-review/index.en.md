---
title: "Security Review"
weight: 62
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

AI-generated code can introduce security vulnerabilities that are syntactically correct but semantically dangerous. A security-focused review pass catches issues that functional testing misses.

## Actors

- Security Engineers, Senior Developers

## Deliverables

- Security review of the Task Management API
- Understanding of .cursorignore and Privacy Mode
- Awareness of enterprise security features

## Security review with Cursor

### Prompt for security analysis

::::code{showCopyAction=true}
```
Perform a security review of all files in src/handlers/. 
Check for:

1. Input validation - are all user inputs validated and sanitized?
2. Injection - any DynamoDB injection or command injection risks?
3. Information disclosure - do error messages leak internal details?
4. Authentication/Authorization - any bypass possibilities?
5. Hardcoded secrets - API keys, tokens, passwords in code?
6. Dependency risks - known vulnerable packages?
7. Least privilege - are IAM permissions too broad?

For each issue, provide: severity (Critical/High/Medium/Low), 
location (file:line), description, and recommended fix.
```
::::

## Protecting sensitive files

### .cursorignore

Prevent the AI from reading sensitive files:

::::code{showCopyAction=true}
```
# .cursorignore
.env
.env.*
**/secrets/**
**/credentials/**
*.pem
*.key
```
::::

Files listed here will never be sent to the AI model, even if referenced.

### Privacy Mode

When enabled, code is not stored or used for model training. Essential for proprietary code and regulated industries.

## Common security issues in AI-generated code

| Issue | How AI introduces it | How to catch it |
|-------|---------------------|-----------------|
| Missing input validation | AI generates happy-path code | Ask specifically for validation review |
| Overly broad error messages | AI includes debug info in responses | Check all error returns |
| Hardcoded values | AI puts config directly in code | Grep for strings that look like secrets |
| Broad IAM permissions | AI uses `*` for convenience | Review all IAM policy documents |
| Missing rate limiting | AI doesn't add it unless asked | Explicitly check API protection |

## Enterprise security features

For production teams:
- **SOC 2 Type II certified**, Cursor meets enterprise compliance
- **SSO/SAML**, Enterprise authentication
- **Audit logs**, Track who used AI for what
- **Self-hosted code indexing**, Code never leaves your infrastructure
- **Security Reviewer agent**, Always-on agent that reviews every PR
