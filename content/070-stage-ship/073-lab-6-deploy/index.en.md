---
title: "Lab 6: Deploy"
weight: 73
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

In this lab, you will deploy the Task Management API to AWS and set up a basic automation for post-deployment documentation updates.

## Actors

- You, in the role of Developer/DevOps

## Deliverables

- Deployed Task Management API on AWS
- Working API endpoint (tested with curl)
- Understanding of Automations setup

## Exercise

### Part 1: Review infrastructure (5 min)

Ask the agent to review your CDK stack before deploying:

::::code{showCopyAction=true}
```
Review my CDK stack in lib/. Check for:
1. Are IAM permissions least-privilege?
2. Is DynamoDB configured with on-demand billing?
3. Are Lambda functions configured with appropriate memory and timeout?
4. Is CORS configured correctly on API Gateway?
5. Are there any missing CloudWatch alarms?

Fix any issues you find.
```
::::

### Part 2: Get cost estimate (5 min)

::::code{showCopyAction=true}
```
Estimate the monthly cost for this infrastructure at:
- 1000 requests/day average
- 5000 requests/day peak
- 100 tasks stored in DynamoDB

Break down by service and total.
```
::::

### Part 3: Deploy (5 min)

::::code{showCopyAction=true}
```
Deploy the CDK stack to AWS. Run:
1. cdk bootstrap (if needed)
2. cdk deploy --require-approval never
3. Capture the API Gateway endpoint URL from the output
4. Test the deployed API with a curl request to create a task
```
::::

### Part 4: Verify deployment (5 min)

Test your deployed API:

::::code{showCopyAction=true}
```bash
# Replace with your actual API URL from deploy output
API_URL="https://xxxxx.execute-api.us-east-1.amazonaws.com/prod"

# Create a task
curl -X POST $API_URL/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Test task from workshop", "priority": "high"}'

# List all tasks
curl $API_URL/tasks
```
::::

### Part 5: Set up documentation automation (optional, 5 min)

Create a simple automation concept, in a real environment, this would be configured in Cursor's automation settings:

::::code{showCopyAction=true}
```
Create a script at scripts/post-deploy.sh that:
1. Regenerates api-docs.md from the current handler code
2. Updates CHANGELOG.md with today's date and "Deployed to production"
3. Commits and pushes the documentation updates

This represents what an Automation would do automatically on deploy.
```
::::

## Verification

- [ ] CDK stack deployed successfully
- [ ] API Gateway endpoint is accessible
- [ ] Create task endpoint works (returns 201)
- [ ] List tasks endpoint works (returns the created task)
- [ ] Cost estimate documented
- [ ] Infrastructure follows least-privilege principles

::alert[Your API is live. Lab 7 will use this deployed API as context for creating launch communication materials.]
