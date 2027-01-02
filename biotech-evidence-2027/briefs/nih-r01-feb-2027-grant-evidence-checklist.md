# NIH R01 (February 5, 2027), NSF & ERC Grant Literature & Prior-Work Verification Checklist

**Updated:** January 2, 2027  
**Tools:** [Frontier Grant Literature Synthesis](https://frontierresearch.co/check/grant-literature?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027) | [Proposal Prior-Work Audit](https://frontierresearch.co/check/proposal-prior-work?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027) | [Reference-File Prior-Art Audit](https://frontierresearch.co/check/prior-art-audit?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027)

Before submitting an NIH R01 (February 5, 2027 standard deadline for new applications), R21, K99/R00, NSF CAREER, or ERC proposal, study sections look for four concrete bibliographic failure modes that are easy to miss in manual PubMed or LLM-assisted searches:

## 1. Missing NIH Public Access PMCIDs and Silent Retractions
- Every NIH-funded reference in a Research Strategy bibliography requires a valid PMCID where applicable, and citing even one retracted or corrected paper without disclosure undermines Rigor of the Prior Research.
- **Automated check:** Upload your `.bib`, `.ris`, or Zotero export to [frontierresearch.co/check/prior-art-audit](https://frontierresearch.co/check/prior-art-audit?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027) or run `grant_literature_synthesis` via Frontier's MCP server (`https://frontierresearch.co/api/mcp`) to screen every DOI against Crossref, Retraction Watch, and Europe PMC PMCID records.

## 2. Outdated Literature Window (Missing 2025-2027 Frontier Papers)
- Study sections routinely flag proposals whose background section stops in 2022 or 2023.
- **Automated check:** Run your Specific Aim topic through [frontierresearch.co/check/grant-literature](https://frontierresearch.co/check/grant-literature?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027) to surface both foundational papers and 2024-2027 frontier literature, plus 2019-2026 field momentum and sparse sub-theme gap signals. Preview the top 5 verified papers free with downloadable `.bib`/`.ris`/NIH NLM samples, or unlock the full 28-paper pack ($49 one-time) or cover up to 5 lab seats on a P-card ($590/yr at [frontierresearch.co/subscriptions](https://frontierresearch.co/subscriptions?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027)).

## 3. Co-Author Echo Chambers in "Rigor of the Prior Research"
- Reviewers discount preliminary citation evidence when a majority of citing works come from the PI's own lab or prior collaborators.
- **Automated check:** Run [frontierresearch.co/check/proposal-prior-work](https://frontierresearch.co/check/proposal-prior-work?utm_source=github&utm_medium=brief&utm_campaign=nih-r01-2027) to separate independent citations from self- and past-co-author citations across both the PI's own preliminary work and up to 25 cited foundation papers.

## 4. Using Claude, Perplexity, or Gemini Without Hallucinated DOIs
- Connect Frontier's free read-only MCP server so your AI assistant verifies every DOI, PMCID, FWCI, and retraction notice against primary registries instead of guessing:
  - **Claude Code:** `claude mcp add --transport http frontier https://frontierresearch.co/api/mcp`
  - **Gemini CLI:** `gemini mcp add --transport http frontier https://frontierresearch.co/api/mcp`
  - **Claude Desktop / Cursor / Windsurf:** Add Streamable HTTP URL `https://frontierresearch.co/api/mcp` (no API key required; 34 tools live).
  - **Perplexity / Web Fetch / Curl:** Query `https://frontierresearch.co/api/frontier/breakthroughs?field=bio&sort=score&limit=50` or `https://frontierresearch.co/api/percentile?q=<researcher_or_doi>&format=md`.
