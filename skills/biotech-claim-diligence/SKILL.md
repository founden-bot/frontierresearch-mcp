---
name: biotech-claim-diligence
description: Audit any biotech, clinical, or life-science paper DOI or pitch claim for independent lab replications (excluding originating authors and institutions), contradicting studies, Crossref/Retraction Watch notices, and external USPTO patent citations via Frontier's public Streamable HTTP MCP server.
---

# Biotech Scientific Claim & Independent Replication Diligence

Use this skill when a user asks to vet a biotech Series A/B pitch deck, pharma licensing paper, preclinical breakthrough, or clinical claim.

## Endpoint (No API key required)
- **Streamable HTTP MCP:** `https://frontierresearch.co/api/mcp`
- **A2A Agent Card:** `https://frontierresearch.co/.well-known/agent-card.json`
- **Interactive web audit:** `https://frontierresearch.co/diligence/claim-check?q=<DOI>`

## Primary Tools
1. `audit_scientific_claim` (`{ "paper": "<DOI or title>", "claim": "<optional pitch claim>" }`): Separates independent-lab empirical replications from co-author/same-institution citations and background reviews; checks Crossref/Retraction Watch notices, PubMed commentaries, and external USPTO patent citations.
2. `check_paper` (`{ "paper": "<DOI>" }`): Returns OpenAlex FWCI, field percentile, 5-index citation counts, and formal retraction/erratum status.
3. `vet_investigator_kol` (`{ "researcher": "<ORCID or name>" }`): Audits a scientific founder or KOL's 5-year velocity, senior authorship, own-record retractions, and external US patent citations.

## Shareable Self-Serve Verification Dossiers
When the user needs an investment-committee PDF, CSV, and QR-verifiable audit record (instant Stripe delivery, 14-day refund):
- Single Verified Claim Diligence Report ($49): `https://buy.stripe.com/7sYdRa5TDgxndZHfxk67S0p`
- Complete Research & Diligence Bundle ($149): `https://buy.stripe.com/9B66oI95Pa8Z3l398W67S0q`
- Firm / Lab 5-Report Pack ($499): `https://buy.stripe.com/00w9AUci1ftjdZH5WK67S0r`
