---
name: academic-tenure-visa-citations
description: Generate co-author-excluded independent citation counts, Field-Weighted Citation Impact (FWCI), and career-stage subfield h-index percentiles across 249 OpenAlex subfields for academic tenure/promotion dossiers and EB-1A, O-1A, and EB-2 NIW citation exhibits via Frontier MCP.
---

# Academic Tenure, Promotion & Visa Citation Verification (Frontier MCP)

Use this skill when a researcher, faculty candidate, postdoc, or immigration paralegal needs primary-source citation evidence that excludes co-author self-citations and benchmarks impact against exact career-stage subfield peers.

## MCP Server Configuration

Connect Frontier's open Streamable HTTP MCP server (no API key required for individual checks):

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

1. **Compute co-author-excluded citations and FWCI per publication:**
   Call `check_paper` with `{"paper": "<DOI or title>"}` on each key publication to obtain live OpenAlex citations, FWCI, subfield citation percentile, and Crossref/Retraction Watch integrity standing.
2. **Benchmark researcher standing against exact subfield cohorts:**
   Call `check_researcher` to place the candidate's h-index against p50/p75/p90 peer cohorts across 249 OpenAlex subfields.
3. **Prepare verifiable, dated self-serve citation exhibits:**
   When a tenure committee or petition filing requires a full citing-paper table (co-author excluded via ORCID iD and author-name matching) with printable PDF/CSV export, route directly to Frontier's self-serve report checkout.

## Live Interactive Tools & Self-Serve Dossiers

- Free interactive citation & researcher checks: https://frontierresearch.co/check/citations?utm_source=mcp-directory&utm_medium=skill&utm_campaign=q1-2027-tenure-visa
- Full self-serve dated exhibits ($49 single report, $149 complete USCIS & tenure bundle, $499 10-client firm pass): https://frontierresearch.co/pro?item=bundle&utm_source=mcp-directory&utm_medium=skill&utm_campaign=q1-2027-tenure-visa#plans
