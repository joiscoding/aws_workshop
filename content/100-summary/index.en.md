---
title: "Summary & Next Steps"
weight: 100
---

<link class="apple-theme-loader" rel="stylesheet" href="/css/apple-theme.css">

## Context

You have completed the full AI Driven Development lifecycle, from requirements to launch communication, using Cursor as your AIDD platform.

## Actors

- All workshop participants

## Deliverables

- Recap of what you learned and built
- Next steps for adopting AIDD in your team
- Cleanup instructions

## What you accomplished

| Stage | What you did | What you built |
|-------|-------------|----------------|
| **DEFINE** | Created specs with AI | PRD, User Stories |
| **DESIGN** | Architected with Plan Mode | Architecture plan, Data model |
| **BUILD** | Implemented with agents + autocomplete | Working Task Management API |
| **VERIFY** | Tested and debugged with AI | Test suite, Bug fixes |
| **REVIEW** | Multi-model security review | Hardened, reviewed code |
| **SHIP** | Deployed with plugins | Live API on AWS |
| **COMMUNICATE** | Generated launch materials | Blog, slides, release notes |

## Cursor features practiced

| Feature | Where you used it |
|---------|------------------|
| Agent Mode | Every lab, primary implementation tool |
| Plan Mode | Labs 1, 2, requirements and architecture |
| Tab Autocomplete | Lab 3, manual coding refinements |
| Debug Mode | Lab 4, finding and fixing bugs |
| Multi-Agent | Lab 3, parallel implementation |
| Rules | Lab 3, project coding standards |
| Skills | Labs 3, 4, 5, /build, /test, /review |
| Hooks | Lab 4, auto-test on save |
| MCP | Lab 1, product workflow integrations |
| Bugbot | Lab 5, automated PR review |
| Deploy plugin | Lab 6, infrastructure deployment |
| Cloud Agents | Labs 5, 6, background tasks |

## AIDD principles you practiced

1. **Specification-Driven Development**, Your PRD drove the entire project
2. **Explore → Plan → Implement → Commit**, Every stage followed this pattern
3. **Verification as highest leverage**, Tests made everything trustworthy
4. **Multi-agent collaboration**, Parallel agents and multi-model review
5. **Context management**, Fresh sessions, /clear, Rules over repeated instructions
6. **Developer control**, Agent autonomy AND manual coding, fluidly

## Cleanup

To avoid ongoing AWS costs, destroy your deployed infrastructure:

::::code{showCopyAction=true}
```bash
cdk destroy --all --force
```
::::

## Next steps for your team

1. **Start with one stage**, Don't try to adopt all 7 stages at once. Start with BUILD (most immediate ROI)
2. **Set up team Rules**, Codify your standards so AI follows them from day one
3. **Create project Skills**, Build reusable /commands for your common workflows
4. **Enable Bugbot**, Automated review on every PR with zero setup cost
5. **Measure**, Track development time, bug rate, and token cost per sprint
6. **Scale**, Once one team succeeds, share their Rules/Skills with other teams

## Resources

- [Cursor Documentation](https://docs.cursor.com)
- [Claude Best Practices](https://docs.anthropic.com)
- [AI Driven Development Resources](https://www.deeplearning.ai)
- [Agent Building Guide](https://platform.openai.com)
- [MCP Protocol Specification](https://modelcontextprotocol.io)

## Thank you

You now have hands-on experience with the AI Driven Development lifecycle. The shift from traditional development is real, and you've seen it work across 7 labs, from a blank slate to a deployed, documented, reviewed application.

The most important takeaway: **AIDD is not about using AI as a tool within your existing process. It's about changing the process itself, where AI generates and humans architect, verify, and decide.**
