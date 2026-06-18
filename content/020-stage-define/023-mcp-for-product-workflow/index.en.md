---
title: "MCP for Product Workflow"
weight: 23
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

Model Context Protocol (MCP) connects Cursor to external tools, allowing the agent to interact with your product workflow directly, creating Jira tickets, updating Notion docs, or posting to Slack without leaving the editor.

## Actors

- Product Managers, Tech Leads, anyone managing project workflows

## Deliverables

- Understanding of MCP and how it extends Cursor's capabilities
- Knowledge of relevant MCP integrations for the DEFINE stage
- (Optional) A configured MCP server

## What is MCP?

MCP (Model Context Protocol) is an open standard that lets AI agents connect to external tools and data sources. In Cursor, MCP servers provide the agent with additional capabilities beyond file editing and terminal access.

## Relevant MCP integrations for DEFINE

| Integration | What it does |
|------------|--------------|
| **Jira** | Create issues, update tickets, query backlog from Cursor |
| **Notion** | Publish PRDs, update pages, query existing documentation |
| **Slack** | Post updates, share specs with team, gather feedback |
| **Linear** | Create and manage issues, update project status |
| **Confluence** | Publish and update documentation |

## How to configure MCP

MCP servers are configured in `.cursor/mcp.json` at your project root:

::::code{showCopyAction=true}
```json
{
  "mcpServers": {
    "jira": {
      "command": "npx",
      "args": ["-y", "@anthropic/mcp-server-jira"],
      "env": {
        "JIRA_URL": "https://your-org.atlassian.net",
        "JIRA_TOKEN": "${JIRA_TOKEN}"
      }
    }
  }
}
```
::::

## Using MCP in practice

Once configured, you can ask the agent to use these tools naturally:

::::code{showCopyAction=true}
```
Create Jira tickets for each user story in @user-stories.md. 
Use project key "TASK" and set priority based on the story points.
```
::::

The agent will use the MCP tool to create tickets directly in Jira.

::alert[MCP configuration is optional for this workshop. If your environment doesn't have MCP access configured, you can still complete all labs by working with local files.]
