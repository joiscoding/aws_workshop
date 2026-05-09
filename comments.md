# Overall

- Love the prompt eng.
- We should have the user learn the Agent window instead of the editor window, since the Agent window will be maintained better from now on.
- Should we include screenshots and screen recordings throughout the workshop?
- Every time the user inputs to the agent, we should instruct which model to choose with what reasoning level. Example: Opus 4.7 high for planning complex tasks.
- We can utilize the `/create-skill`, `/create-subagent`, `/create-rule`, and `/create-hook` commands.
- A lot of the terminal commands could actually be sent into the agent and have the agent run them. We could offer an either/or path: run the terminal command yourself, or have the agent run it.
- Suggest the user open a new chat for each new lab. A fresh context window is always better.

# Introduction

- I like how the flow is traditional dev -> AIDD -> Cursor -> setup. The flow is very smooth.
- Need to add "Cloud Agent" and "Automation" in key differentiators. Can remove Tab.

## Editted AIDD Lifecycle Feature Mapping


| AIDD Stage  | Cursor Features                                                                    |
| ----------- | ---------------------------------------------------------------------------------- |
| DEFINE      | Agent Mode, Plan Mode, MCP (Jira/Notion/Slack), Web Search, Voice Input            |
| DESIGN      | Plan Mode, Ask Mode, Codebase Intelligence, Canvas, Browser Development Tool       |
| BUILD       | Agent Mode, Tab Autocomplete, Multi-Agent, Cloud Agents, Checkpoints, Cursor CLI   |
| VERIFY      | Debug Mode, Terminal Integration, /test Skill                                      |
| REVIEW      | Bugbot, Cursor PR Review, Cursor Review, Multi-model comparison, Security Reviewer |
| SHIP        | Deploy plugin, Automations, Cloud Agents, Cursor Review                            |
| COMMUNICATE | Slack/Linear/GitHub integrations, Cloud Agent Artifacts, Canvas                    |


# Stage 1

- Step 1: Open Cursor - Once we launch Cursor, should we use the editor window, or should we let the user learn the Agent window?
- MCP for product workflow: Should we showcase this under Cursor settings, where we just need one click to authenticate MCP?

## Lab 1: Create Specification

- For step 1, should we have the user run terminal commands, or should we have them prompt the agent directly?
- It would be great for the user to generate part 1 with Opus 4.7, generate part 2 with Composer 2, and part 3 with GPT 5.5.
- Add an extra note stressing the importance of model neutrality. Having the same model grade its own work will introduce bias, no matter how intelligent the model is.

# Stage 2

## Lab 2

- We should specify which model the user should choose from: GPT 5.5, Opus 4.7, or Composer 2.

## Context Engineering

- Suggest adding a section on the importance of context engineering, and teach people to monitor their agent's context window.
- One task per chat.
- If the context window goes over ~70%, the agent tends to hallucinate.

# Stage 3

## Customization...

- We should also mention subagents and give examples.
- Example: use one subagent for code review, one for test running, and one for documentation updates.
- Example: use subagents to investigate frontend and backend work in parallel.

## Lab 3: Part 4

- Tab instructions are not super clear. Should we just remove Tab and not introduce it? I haven't seen high usage of Tab in Cursor, but if AWS folks think it is useful we can stick with it.

# Stage 3.5

## Advanced: Build a Frontend Dashboard with Cloud Agent

- Have the user build a frontend dashboard for the scaffold of the project using a Cloud Agent.
- Set up the Cloud Agent: cursor.com/onboard.
- Select the repo, toggle from local to cloud, input the prompt, choose a model, and kick off async.
- See the results of the PR, plus screenshots and screen recordings.

# Stage 4

## Testing with AI

- We can use the `/create-skill` and `/create-hook` commands.

## Debug Mode

- Really like this section. Debug Mode is explained really thoroughly.

# Stage 5

## Automated Review: Bugbot

- We should include setup/init steps for the user, starting with connecting to GitHub.

## Advanced: Cursor Security Review

- Add an advanced section for Cursor Security Review.
- Reference: [https://cursor.com/docs/security-review](https://cursor.com/docs/security-review)

# Stage 6

## Automations and CI

- Automations should be configured under cursor.com/automations.

# Stage 7

## Presentations with AI

- We can use `/canvas` to create presentations like slides and graphs.

## Lab 7

- Suggest adding a Part 4 that uses Canvas (e.g. generate slides or graphs for the deliverables).



