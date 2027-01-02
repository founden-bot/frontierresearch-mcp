---
name: nih-grant-literature-audit
description: Audit NIH R01, R21, SBIR, STTR, and ERC grant reference lists and PI citation track records for retractions, co-author-excluded independent citations, FWCI, and career-stage subfield h-index percentiles using Frontier's live OpenAlex, Crossref, Retraction Watch, and ORCID MCP server.
---

# NIH & Q1 Grant Literature Evidence Audit (Frontier MCP)

Use this skill when a researcher, grant writer, biotech founder, or sponsored-research office needs to verify a grant bibliography, preliminary-data citations, or PI/Co-I bibliometric standing before Q1 submission deadlines.

## MCP Server Configuration

Connect Frontier's open Streamable HTTP MCP server (no API key required for single checks):

```json
{
  "mcpServers": {
    "frontier": {
      "url": "https://frontierresearch.co/api/mcp"
    }
  }
}
```

## Core Workflow

1. **Screen key cited papers for retractions and citation velocity:**
   Call `check_paper` with `{"paper": "<DOI, PubMed ID, arXiv ID, or title>"}`.
   Verify Crossref/Retraction Watch notices so retracted high-citation papers (for example, `10.1038/s41586-023-05742-0`, 189 citations, FWCI 21.4, retracted) never enter a grant Specific Aims or Significance section.
2. **Audit claim independence and replication standing:**
   Call `audit_scientific_claim` with `{"paper": "<DOI>"}` to separate early citation velocity from verified independent-lab replications (for example, `10.1126/scitranslmed.adx0302`, FWCI 53.6, clean notice status, zero verified independent replications yet).
3. **Benchmark PI and Co-I h-index percentiles by career stage:**
   Call `check_researcher` to compare a PI's h-index and citation impact against 249 OpenAlex subfields stratified by publication-count cohort.

## Live Interactive Tools & Self-Serve Dossiers

- Grant literature synthesis & PMCID/BibTeX check: https://frontierresearch.co/check/grant-literature?utm_source=mcp-directory&utm_medium=skill&utm_campaign=q1-2027-grant-audit
- Interactive single-DOI claim & retraction check: https://frontierresearch.co/diligence/claim-check?utm_source=mcp-directory&utm_medium=skill&utm_campaign=q1-2027-grant-audit
- Full self-serve dated citation & claim diligence dossiers ($49 single report, $149 complete bundle, $499 10-client firm pass): https://frontierresearch.co/pro?item=report&utm_source=mcp-directory&utm_medium=skill&utm_campaign=q1-2027-grant-audit#plans
