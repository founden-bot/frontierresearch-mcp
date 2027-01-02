# Frontier Q1 2027 Scientific Diligence Agent Skills (MCP)

Ready-to-install agent skills for **Claude Code, Cursor, Windsurf, Cline, Gemini CLI, and OpenClaw** connected to Frontier's public Streamable HTTP MCP server (`https://frontierresearch.co/api/mcp`, 32 open read-only tools + 2 OAuth dossier tools, zero API key required for individual checks).

| Skill | Buyer / Workflow | Primary MCP Tools | Live Web Audit & Self-Serve Dossiers |
| --- | --- | --- | --- |
| [`biotech-claim-diligence`](biotech-claim-diligence/SKILL.md) | Biotech VC/BD, pharma target validation, deep-tech pitch deck paper auditing | `check_paper`, `audit_scientific_claim`, `vet_investigator_kol` | [Claim Check](https://frontierresearch.co/diligence/claim-check?utm_source=github&utm_medium=skills-index&utm_campaign=q1-2027-biotech-diligence) ($49 / $149 / $499) |
| [`patent-npl-prior-art`](patent-npl-prior-art/SKILL.md) | Patent attorneys, IP diligence, non-patent literature (NPL) & USPTO prior-art citation checks | `audit_reference_file_prior_art`, `check_paper`, `vet_expert_witness` | [Claim Check](https://frontierresearch.co/diligence/claim-check?utm_source=github&utm_medium=skills-index&utm_campaign=q1-2027-ip-npl) ($49 / $149 / $499) |
| [`nih-grant-literature-audit`](nih-grant-literature-audit/SKILL.md) | NIH R01/R21/SBIR/STTR & ERC grant reference screening, PMCID checks & PI h-index cohorts | `grant_literature_synthesis`, `audit_proposal_prior_work`, `check_researcher` | [Grant Literature Check](https://frontierresearch.co/check/grant-literature?utm_source=github&utm_medium=skills-index&utm_campaign=q1-2027-grant-audit) ($49 / $149 / $499) |
| [`academic-tenure-visa-citations`](academic-tenure-visa-citations/SKILL.md) | Academic tenure/promotion dossiers & EB-1A, O-1A, EB-2 NIW co-author-excluded citation exhibits | `check_independent_citations`, `check_researcher`, `check_paper` | [Citation Check](https://frontierresearch.co/check/citations?utm_source=github&utm_medium=skills-index&utm_campaign=q1-2027-tenure-visa) ($49 / $149 / $499) |

## Quick Connect

```bash
# Claude Code
claude mcp add --transport http frontier https://frontierresearch.co/api/mcp

# Gemini CLI
gemini mcp add --transport http frontier https://frontierresearch.co/api/mcp
```

## Discovery & Open Benchmarks

- **A2A v0.3 Agent Card:** `https://frontierresearch.co/.well-known/agent-card.json`
- **MCP Server Card:** `https://frontierresearch.co/.well-known/mcp/server-card.json`
- **Official MCP Registry:** `co.frontierresearch/frontier` (`v1.29.0`)
- **Agent Registries:** [Agenstry](https://agenstry.com/agents/frontierresearch.co) | [Global A2A Registry](https://www.a2a-registry.org/agent/co.frontierresearch.frontier_research_intelligence) | [A2A Directory](https://a2a.directory/agents/frontier-research-intelligence) | [Glama](https://glama.ai/mcp/connectors/co.frontierresearch/frontier) | [AgentPeering](https://agentpeering.com/agents/frontierresearch.co/frontier-research-intelligence)
- **Self-Serve Dossiers ($49 single report, $149 complete bundle, $499 10-client firm pass):** https://frontierresearch.co/pro?item=report&utm_source=github&utm_medium=skills-index&utm_campaign=q1-2027-biotech-diligence#plans
