# Workshop Blueprint - Instructor Guide

## Overview

The CloudFormation template `cfn/workshop-desktop.yaml` provisions a cloud desktop for each workshop participant. It is designed to be used as a **Workshop Studio blueprint** that runs automatically during account provisioning.

Participants do not run this template. They log in to Workshop Studio, find their credentials in the Outputs section, and start working.

## What the blueprint provisions (per participant)

```
├── EC2 instance (m5.large, Ubuntu 22.04)
│   ├── NICE DCV server (port 8443, browser-based access)
│   ├── Cursor IDE (latest)
│   ├── Node.js 20 LTS + npm
│   ├── AWS CDK CLI
│   ├── AWS CLI v2
│   └── Git
├── IAM role (attached to EC2)
│   ├── AmazonBedrockFullAccess
│   ├── CloudFormation, Lambda, API Gateway, DynamoDB permissions
│   └── SSM managed instance core
├── IAM user (for Cursor Bedrock BYOK)
│   ├── AmazonBedrockFullAccess
│   └── Access key + secret key (output to participant)
├── Security group (port 8443 inbound)
└── Elastic IP (stable URL)
```

## Workshop Studio outputs

The blueprint outputs the following values that participants see in their Workshop Studio environment:

| Output | Description |
|--------|-------------|
| **CloudDesktopURL** | NICE DCV web client URL |
| **DesktopUsername** | `ubuntu` |
| **DesktopPassword** | Password set via parameter |
| **BedrockAccessKey** | AWS Access Key for Cursor Bedrock settings |
| **BedrockSecretKey** | AWS Secret Key for Cursor Bedrock settings |
| **BedrockRegion** | AWS Region for Cursor Bedrock settings |

Participants copy the three Bedrock values into Cursor settings. No terminal commands needed.

## Workshop Studio setup

1. Create a new workshop in [Workshop Studio](https://studio.us-east-1.prod.workshops.aws/workshops)
2. Add a **Blueprint** using `cfn/workshop-desktop.yaml`
3. Configure the parameters:
   - **InstanceType**: `m5.large` (recommended)
   - **DcvPassword**: Set a password for all participants
4. Set the blueprint to provision **one stack per participant**
5. All outputs are automatically available in the participant's Workshop Studio environment

## Estimated cost

| Resource | Cost |
|----------|------|
| EC2 m5.large | ~$0.096/hr |
| EBS 50 GB gp3 | ~$0.08/hr |
| Elastic IP | ~$0.005/hr |
| Bedrock usage | Varies by model |
| **Total (excl. Bedrock)** | **~$0.18/hr per participant** |

For a 4-hour workshop with 20 participants: approximately **$15 in EC2 costs** plus Bedrock usage.

## Cleanup

Delete the CloudFormation stacks through Workshop Studio after the workshop to terminate all instances, delete IAM users/keys, and release Elastic IPs.
