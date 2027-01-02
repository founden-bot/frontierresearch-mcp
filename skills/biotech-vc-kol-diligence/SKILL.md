---
name: biotech-vc-kol-diligence
description: Run scientific founder, SAB nominee, and pharma Medical Affairs KOL / clinical investigator (PI) due diligence using Frontier primary-source OpenAlex, Crossref, Retraction Watch, ORCID, and USPTO PatentsView data via MCP or CLI.
---

# Biotech VC Founder, SAB & Pharma KOL Scientific Due Diligence

Use this skill when vetting a biotech or deep-tech startup scientific founder, Scientific Advisory Board (SAB) candidate, or pharmaceutical Medical Affairs Key Opinion Leader (KOL) / Principal Investigator (PI) ahead of investment committee sign-off or clinical trial onboarding (21 CFR 312.53 context).

## Live Zero-Signup Endpoints
- **Streamable HTTP MCP (34 tools, no API key required):** `https://frontierresearch.co/api/mcp`
- **Keyless CLI & stdio MCP bridge:** `npx frontier-citations researcher <ORCID_OR_NAME>` | `npx frontier-citations claim <DOI>`
- **Biotech & Deep-Tech VC Founder / SAB Diligence:** `https://frontierresearch.co/diligence/biotech-vc`
- **Pharma Medical Affairs KOL & PI Screening:** `https://frontierresearch.co/diligence/kol-screening`
- **Scientific Claim & Replication Audit:** `https://frontierresearch.co/diligence/claim-check?q=<DOI>`

## Five-Point Scientific Diligence Workflow
1. **Separate senior authorship from middle-author consortium credit (`vet_investigator_kol` / `check_researcher`):** Inspect first, last/senior, corresponding, and sole authorship across up to 400 works alongside paper-level FWCI so consortium papers do not inflate founder or KOL leadership claims.
2. **Strip self-citations and former lab co-authors (`check_independent_citations`):** Exclude the investigator and every prior co-author in OpenAlex, then benchmark h-index against career-stage percentiles in their exact subfield across 249 OpenAlex subfields (`grant_visa_percentile_lookup`).
3. **Audit flagship platform papers for independent replication vs. contradictions (`audit_scientific_claim`):** Separate independent-lab empirical replications from originating-group follow-ups, failed replications, Matters Arising, Technical Comments, and Retraction Watch / Crossref notices.
4. **Verify external US pharma/biotech patent citations and 5-year clinical momentum (`vet_investigator_kol`):** Check USPTO PatentsView non-patent literature citations by external companies, 5-year publication velocity, and ORCID peer-review service.
5. **Confirm zero co-author conflict on blind reference calls & SAB nominees (`vet_expert_witness` / overlap check):** Verify whether a founder and any prospective blind reference or SAB nominee share co-authored papers before scheduling diligence calls.

## Self-Serve IC-Ready Stripe Dossiers & Multi-Deal Packs
Instant Stripe Checkout billed by O-mega Enterprise, Inc. with numbered PDF tax invoice (EIN/VAT collected at checkout, no sales call, no auto-renewal on dossiers or packs):
- **Single Verified Claim or Investigator Diligence Report ($49):** `https://buy.stripe.com/7sYdRa5TDgxndZHfxk67S0p`
- **Complete Research & Diligence Dossier ($149, Exhibits A-O, Word .docx + CSVs):** `https://buy.stripe.com/9B66oI95Pa8Z3l398W67S0q`
- **Multi-Deal & Fund Packs ($299 for 5 / $649 for 15 / $1,499 for 50, valid 12 months):** `https://frontierresearch.co/packs`
- **10-Investigator IC Pass / 6-Month 100-KOL Team Monitoring License ($499):** `https://buy.stripe.com/00w9AUci1ftjdZH5WK67S0r`
