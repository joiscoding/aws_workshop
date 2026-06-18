---
title: "Deployment with AI"
weight: 71
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

AI driven deployment means the agent can generate infrastructure code, estimate costs, and execute deployment, all from natural language instructions.

## Actors

- Developers, DevOps Engineers

## Deliverables

- Understanding of AI driven deployment options
- Knowledge of the deploy-on-aws plugin
- Ability to deploy the Task Management API

## The deploy-on-aws plugin

The deploy-on-aws plugin provides Cursor with:
- **AWS Knowledge**, Best practices for AWS architecture
- **Pricing**, Cost estimation for your infrastructure
- **IaC Generation**, CDK/CloudFormation code generation

### Installing the plugin

::::code{showCopyAction=true}
```
Install the deploy-on-aws plugin and use it to review my CDK stack.
Provide a cost estimate for the infrastructure at 1000 requests/day.
```
::::

### Deployment flow

1. **Review infrastructure**, Agent reviews your CDK stack for best practices
2. **Cost estimate**, Plugin calculates expected monthly cost
3. **Deploy**, Agent runs `cdk deploy` and monitors output
4. **Verify**, Agent tests the deployed API endpoint

## AI-generated infrastructure

If you started without infrastructure code, the agent can generate it:

::::code{showCopyAction=true}
```
Generate a CDK stack for my Task Management API that includes:
- DynamoDB table (on-demand billing)
- Lambda functions for each handler
- API Gateway REST API with CORS
- IAM roles with least-privilege permissions
- CloudWatch alarms for errors and latency

Optimize for cost at low traffic (<1000 requests/day).
```
::::

## Cost awareness

A key concern for enterprise teams (35% of inquiries):

| AWS Service | Typical cost at 1000 req/day |
|-------------|------------------------------|
| Lambda | ~$0.20/month (free tier covers most) |
| DynamoDB (on-demand) | ~$1.25/month |
| API Gateway | ~$3.50/month |
| CloudWatch | ~$0.50/month |
| **Total** | **~$5.50/month** |

The agent can estimate costs before you deploy, no surprises.
