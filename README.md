# Frontier MCP Server & Cursor / Grok / Claude Plugin (v1.29.0, 34 tools)

[![Frontier MCP connector](https://glama.ai/mcp/connectors/co.frontierresearch/frontier/badges/score.svg)](https://glama.ai/mcp/connectors/co.frontierresearch/frontier)

**Zero-install npm CLI & stdio MCP bridge (`frontier-citations@1.32.1`, MIT):**
- npm package: `https://www.npmjs.com/package/frontier-citations` (`npx frontier-citations claim 10.1038/s41586-025-10014-0` | `npx frontier-citations researcher 0000-0001-9161-999X --purpose grant` | `npx -y frontier-citations mcp`)
- 30% off first verified PDF/Word/CSV dossier or Pro yearly plan with code `MCP30` (credits valid 12 months): `https://frontierresearch.co/pro?promo=MCP30&item=report&via=mcp-readme&utm_source=npm-cli&utm_medium=partner&utm_campaign=jan2027-partner-unlock#plans`

**Remote Streamable HTTP MCP endpoints:**
- **One-click OAuth 2.1 connect (Cursor, Grok Bot, Claude, Codex):** `https://frontierresearch.co/api/mcp/connect` (RFC 9728 / RFC 8414 / RFC 7591 Dynamic Client Registration + PKCE S256)
- **Public + Hybrid OAuth 2.1 endpoint:** `https://frontierresearch.co/api/mcp` (32 read-only research, prior-art, patent, and citation verification tools open without auth + 2 OAuth-protected dossier tools: `get_my_dossiers` and `unlock_verified_dossier`)
- **Agent discovery & instant self-serve dossiers (Claude, Gemini, Perplexity, A2A v0.3):**
  - A2A v0.3 Agent Card: `https://frontierresearch.co/.well-known/agent-card.json` (alias `/.well-known/agent.json`) | MCP Server Card: `https://frontierresearch.co/.well-known/mcp.json` | LLM Index: `https://frontierresearch.co/llms.txt`
  - Self-serve verified reports (instant email link, PDF/CSV/QR, 14-day refund): Single Verified Citation or Claim Diligence Report ($49: https://buy.stripe.com/7sYdRa5TDgxndZHfxk67S0p) | Complete USCIS Evidence Bundle ($149: https://buy.stripe.com/9B66oI95Pa8Z3l398W67S0q) | Firm / Lab 5-Report Pack ($499: https://buy.stripe.com/00w9AUci1ftjdZH5WK67S0r) | Live Claim Audit: `https://frontierresearch.co/diligence/claim-check`

Frontier gives AI assistants (Cursor, Grok Bot, Claude, Gemini CLI, Perplexity, ChatGPT, Claude Code, Windsurf, Cline, and any Streamable HTTP MCP client) live access to:

1. **Independent citation & researcher impact checks** from [OpenAlex](https://openalex.org), ORCID, Crossref, Semantic Scholar, and Europe PMC: paper FWCI and retractions, whole-record researcher h-index and top-10% papers, and **self-citation / past-co-author citation separation** (`check_independent_citations`) and **scientific/medical expert-witness verification** (`vet_expert_witness`: FRCP 26 10-year publications, own-record retractions, subfield percentiles, USPTO patent citations, and two-researcher co-author overlap for Daubert / Rule 702 and patent litigation).
- `grant_literature_synthesis`: Given a single grant topic or specific aim (for NIH R01 Feb 5, NSF, ERC, or fellowship deadlines) plus optional draft DOIs/BibTeX, returns 28 DOI-verified foundational and 2024-2027 frontier papers from OpenAlex, Europe PMC, and Crossref with verified NIH Public Access PMCIDs, Crossref retraction screening, 2019-2026 field momentum, sparse sub-theme gap signals, DORA-compliant Rigor text, and 1-click Stripe checkout links for the full `.bib`/`.ris`/NIH NLM/CSV pack ($49 single, $199 5-pack, or $590/yr Lab & Grant Team). Live web tool: https://frontierresearch.co/check/grant-literature
- `audit_scientific_claim`: Verifies for biotech BD, deep-tech VC, IP/patent researchers, and R&D leads whether a cited breakthrough paper (and optional pitch or vendor claim) holds up against independent lab replication (excluding originating authors and institutions), newer contradicting studies, failed replications, PubMed CommentIn formal commentaries, publisher notices, preprint status, and external USPTO patent citations. Live web audit & shareable $49 dossier: https://frontierresearch.co/diligence/claim-check
- `audit_reference_file_prior_art`: Audit a BibTeX (`.bib`), RIS (`.ris`), Zotero CSL-JSON, or patent NPL/IDS reference file (up to 25 works) for citation independence, cross-file author/lab concentration, formal retraction/concern/correction notices, preprint published editions, contradicting/critical citers, and external granted US patent citations (USPTO PatentsView CC BY 4.0).
- `audit_proposal_prior_work`: Audits both halves of a grant or fellowship proposal's prior work (NIH R01/K99/F32, NSF CAREER/GRFP, ERC/Horizon, MSCA, UKRI, Wellcome): verifies the applicant's own co-author-excluded independent citations AND screens up to 25 key cited papers for FWCI, field percentile, authorship independence from the applicant and their co-author network, and Crossref/OpenAlex notices. Live web audit & $49 dossier: https://frontierresearch.co/check/proposal-prior-work
- `audit_post_notice_claims`: Audits papers carrying formal errata, corrigenda, expressions of concern, or retractions, separating post-notice independent citing passages into supportive, critical, and background claims. Live web audit: https://frontierresearch.co/check/post-notice-claims
- `check_joint_team_impact`: Combines 2 to 10 researchers into a single deduplicated citation audit across shared publications and multi-paper citing works. Live web audit: https://frontierresearch.co/check/joint-impact
- `check_software_citations`: Separates citations of research software releases (Zenodo, Bioconductor, CRAN, CITATION.cff) from related methods papers. Live web audit: https://frontierresearch.co/check/software-citations
- `vet_investigator_kol`: Audits a scientific founder, PI, KOL, or SAB candidate for biotech/deep-tech VC diligence or pharma Medical Affairs (5-year velocity, career works, first/last/corresponding author leadership share, own-record retractions, subfield percentiles, external USPTO patent citations, ORCID peer reviews, and optional co-author overlap). Live web hub: https://frontierresearch.co/diligence
2. **What the USCIS Policy Manual says about citations, word for word** (EB-1A, EB-1B, EB-2 NIW, O-1A and requests for evidence), beside h-index figures by field from OpenAlex and national wages from the Bureau of Labor Statistics. USCIS sets no citation count, h-index or percentile, so no tool here scores a petition.
3. **What fourteen other countries ask of a researcher's papers** (UAE, Australia, UK, Japan, Taiwan, Singapore, Hong Kong, France, Saudi Arabia, Bahrain, South Korea, Austria, Slovenia, Panama), quoted from their official pages.
4. **What learned societies ask of someone who nominates a colleague for Fellow** (IEEE, AGU, AAAS, the American Physical Society, and sixteen others in short), quoted from their own pages, with the deadline, and a draft of the nomination form from the colleague's papers.
5. **Free computing time for research**: who can apply to ACCESS, the NAIRR Pilot, EuroHPC, the EU AI Factories, INCITE and ALCC, how much, when and what to send, each from the programme's own page.
6. **The Frontier Breakthrough Index**: newly published papers from top journals (Nature, Science, Cell, NEJM, The Lancet, PNAS and their families), scored 0 to 100 across evidence, impact, and novelty, updated daily.

- **Server URL:** `https://frontierresearch.co/api/mcp` (remote, Streamable HTTP, stateless)
- **Authentication:** none. Public, read-only data; no account or API key required.
- **Docs and setup:** [frontierresearch.co/assistants](https://frontierresearch.co/assistants)
- **Official MCP Registry:** `co.frontierresearch/frontier` (`v1.29.0`)
- **No ORCID iD required:** `check_independent_citations`, `check_researcher`, and `GET https://frontierresearch.co/api/percentile?q=<name_or_paper_doi>&format=md` all accept a researcher's name, one of their paper DOIs/URLs/titles, or an ORCID iD.
- **Claude Code / Gemini CLI quick connect:** `claude mcp add --transport http frontier https://frontierresearch.co/api/mcp` | `gemini mcp add --transport http frontier https://frontierresearch.co/api/mcp`
- **Open dataset (CC BY 4.0):** h-index percentiles by field and career stage, 249 subfields, with 95% intervals: [10.5281/zenodo.25645435](https://doi.org/10.5281/zenodo.25645435)


## Q1 2027 Biotech, Biomedicine & NIH R01 Evidence Briefs (Claude, Perplexity & Gemini)

- **353-Paper Scored Breakthrough Dataset & Replication Audit Kit (CC BY 4.0):** [`biotech-evidence-2027/`](biotech-evidence-2027/README.md) (211 Biomedicine & Health, 84 Neuroscience, 58 AI & Computing; [`biotech-breakthroughs-2027.csv`](biotech-evidence-2027/data/biotech-breakthroughs-2027.csv), [`jpm-2027-biotech-evidence-brief.md`](biotech-evidence-2027/briefs/jpm-2027-biotech-evidence-brief.md), [`nih-r01-feb-2027-grant-evidence-checklist.md`](biotech-evidence-2027/briefs/nih-r01-feb-2027-grant-evidence-checklist.md), and zero-dependency CLI [`scripts/audit_biotech_claims.py`](biotech-evidence-2027/scripts/audit_biotech_claims.py)).
- **Connect directly in Claude Code / Claude Desktop / Gemini CLI / Perplexity:**
  - Claude Code: `claude mcp add --transport http frontier https://frontierresearch.co/api/mcp`
  - Gemini CLI: `gemini mcp add --transport http frontier https://frontierresearch.co/api/mcp`
  - Perplexity / REST Open API: `GET https://frontierresearch.co/api/frontier/breakthroughs?field=bio&sort=score&limit=50`
  - Self-serve verified IC & grant exports: [`/diligence/claim-check`](https://frontierresearch.co/diligence/claim-check?utm_source=github&utm_medium=readme&utm_campaign=biotech-2027) ($49), [`/diligence/biotech-vc`](https://frontierresearch.co/diligence/biotech-vc?utm_source=github&utm_medium=readme&utm_campaign=biotech-2027) ($49-$899), [`/check/grant-literature`](https://frontierresearch.co/check/grant-literature?utm_source=github&utm_medium=readme&utm_campaign=biotech-2027) ($49 / $590/yr Lab Plan).

## Core tools (34 total live on v1.29.0)

### Citation Impact & Independent Citations
| Tool | What it does | Try asking |
|------|--------------|------------|
| `check_paper` | Any paper's citations, field-weighted citation impact (FWCI), citation percentile, and retraction or correction status | "What is the FWCI of 10.1038/s41586-026-11174-3, and has it been retracted?" |
| `check_researcher` | A researcher's whole publication record by name, paper DOI/title, ORCID iD, or OpenAlex author id (no ORCID iD required): papers, citations, h-index, mean FWCI, top-10% papers | "What is Jennifer Doudna's h-index and mean FWCI?" |
| `vet_expert_witness` | Audits an expert witness's 10-year publications (FRCP 26), own-record retractions, subfield percentiles, USPTO patent citations, ORCID peer reviews, and optional co-author overlap with a second researcher. | "Vet ORCID 0000-0002-1864-3851 as a scientific expert witness for a Daubert review and check co-author overlap with Drew Weissman." |
| `vet_investigator_kol` | A scientific founder's or investigator's record for a company or an investor: papers of the last five years, senior authorship, retractions, standing in the subfield, US patents that cite the work, co-author overlap | "What does the record of ORCID 0000-0002-1864-3851 show, and has any paper been retracted?" |
| `check_independent_citations` | Sorts every citing paper into self-citations, past co-author citations, and independent citations from a researcher name, paper DOI/title, or ORCID iD (no ORCID iD required), returning countries, institutions, journals, citing quotes, filing-date cutoffs, ORCID peer reviews, and direct exhibit-ready preview links (`/check/citations/preview`) | "Check independent citations for Jennifer Doudna (or the first author of 10.1126/science.1225829) for an EB-1A petition." |
| `check_citation_percentile` | Where an h-index stands among researchers of the same subfield with about as many papers | "Where does an h-index of 18 with 25 papers stand in Artificial Intelligence?" |
| `grant_visa_percentile_lookup` | What h-index is typical, top 25%, top 10% and top 5% in 249 subfields, 5, 10, 15, 20 or 30 years after a first paper, with the 95% interval, and where one h-index stands | "Is an h-index of 14 good in molecular biology ten years after a first paper?" |
| `paper_citation_benchmark` | How many citations put a paper in the top 1%, 5%, 10%, 25% or 50% of its field and year, 2016 to 2025 | "Is 50 citations good for a 2022 paper in medicine?" |
| `check_references` | Takes a reference list and says which works cannot be found in any index, which are cited with a wrong author, year, journal or DOI, and which were retracted | "Check this reference list before I submit." |
| `check_retraction` | Whether one paper was retracted, reinstated, corrected or put under an expression of concern, with the date and the notice | "Has 10.1111/j.1751-7176.2008.07572.x been retracted, and when?" |
| `suggest_reviewers` | People who could peer-review a manuscript, with its authors' co-authors and colleagues left out | "Suggest reviewers for my manuscript: here are its title, abstract and the authors' ORCID iDs." |

### Petitions, Nominations and Research Grants
| Tool | What it does | Try asking |
|------|--------------|------------|
| `get_uscis_field_benchmark` | A field's h-index figures at three levels of output, beside what the USCIS Policy Manual says about citations | "What do researchers in Biomedical Engineering reach for h-index, and what does USCIS say about it for an EB-1A?" |
| `get_uscis_rfe_rebuttal_guide` | The USCIS Policy Manual's sentences on citations, papers, judging, letters or a request for evidence, quoted word for word with their chapter | "Quote what the USCIS Policy Manual says about judging the work of others for an EB-1A." |
| `get_specialty_visa_benchmarks` | h-index figures and national wages (Bureau of Labor Statistics, May 2025) for ten occupations | "What does the top tenth of AI researchers earn in the US, and what h-index do they reach?" |
| `talent_visa_requirements` | What the talent visas of fourteen countries outside the United States ask of a researcher's papers, word for word from the official page, with one researcher's own figures beside it | "What does the UAE Golden visa ask of a scientist's papers, and where does ORCID 0000-0001-9161-999X stand?" |
| `fellow_nomination` | What IEEE, AGU, AAAS or APS asks of someone who nominates a colleague for Fellow, word for word, with its deadline; and, with the colleague's ORCID iD, a draft of the form's boxes from their papers and Fellows who cite the work | "Draft an IEEE Fellow nomination for ORCID 0000-0002-2225-7275: what does IEEE ask, and what did the papers change?" |
| `match_research_grants` | Programmes that give researchers and companies free GPU and supercomputer time, and the official pages where grants are announced (no amounts or deadlines for grants) | "Where can a US graduate student apply for free GPU time, and what do they send in?" |

### Frontier Breakthrough Index

[Which papers would you read before funding a prototype?](examples/technology-scouting) Screen 414 papers by field, compare two quantum experiments and inspect their sources with `get_breakthrough`. [View the Quantum brief](https://frontierresearch.co/teams/briefing/quantum?via=scout-github&utm_source=github&utm_medium=referral&utm_campaign=q1_2027_scouting).

| Tool | What it does | Try asking |
|------|--------------|------------|
| `latest_breakthroughs` | Newly scored papers added to the Frontier Index, optionally filtered by field | "What's new in neuroscience research this week?" |
| `search_breakthroughs` | Search the index by topic, ranked by Frontier Score or newest first | "Find recent high-impact papers on CRISPR gene editing." |
| `get_breakthrough` | One entry in full: plain-language summary, authors, score breakdown, and primary sources | "Explain the Frontier entry W7221139068." |
| `list_fields` | The scientific fields the index covers | "Which fields does Frontier cover?" |
| `explain_frontier_score` | Exact scoring formula (Evidence 25%, Impact 25%, Novelty 50%, recency decay, integrity gate) | "How does Frontier compute a paper's Frontier Score?" |

Every tool is read-only (`readOnlyHint: true`). Every answer includes links to its corresponding page on frontierresearch.co and primary DOIs where available.

**Not legal advice.** Figures and quotations for petitions come from public sources (OpenAlex, the Bureau of Labor Statistics, the USCIS Policy Manual). For advice on a petition, ask a licensed immigration attorney.

## Connect It

**Claude (web and desktop):** Settings -> Connectors -> Add custom connector -> Name: `Frontier`, URL: `https://frontierresearch.co/api/mcp`, leave authentication empty.

**Claude Code:**

```bash
claude mcp add --transport http frontier https://frontierresearch.co/api/mcp
```

**Cursor, Windsurf, Cline, and other Streamable HTTP MCP clients:**

```json
{ "mcpServers": { "frontier": { "url": "https://frontierresearch.co/api/mcp" } } }
```

**stdio-only MCP clients:**

```bash
npx -y mcp-remote https://frontierresearch.co/api/mcp
```

**ChatGPT:** Frontier is live in the ChatGPT plugin directory (v1.1.0), or connect directly via Settings -> Apps -> Developer mode using `https://frontierresearch.co/api/mcp`.


**Gemini CLI & A2A discovery:**

```bash
gemini mcp add --transport http frontier https://frontierresearch.co/api/mcp
# A2A Agent Card: https://frontierresearch.co/.well-known/agent.json
```

**Zero-dependency Node / npx CLI & open HTTP API (no key, CC BY 4.0):**

```bash
npx github:founden-bot/frontierresearch-mcp percentile "Molecular Biology" 10 14
npx github:founden-bot/frontierresearch-mcp orcid 0000-0001-9161-999X
curl "https://frontierresearch.co/api/percentile?field=Artificial+Intelligence&stage=10&h=14&format=md"
```

## Data and Limits

- Figures come from OpenAlex (CC0), ORCID, Crossref, Semantic Scholar, Europe PMC, OpenCitations, and BLS OEWS May 2025. FWCI compares a paper's citations with papers of the same field, year, and document type (1.0 is the world average).
- Live paper, researcher, and independent-citation checks (`check_paper`, `check_researcher`, `check_independent_citations`) are rate-limited per connection because each reads OpenAlex live.
- The server stores no prompts or personal query history: [privacy policy](https://frontierresearch.co/legal/privacy).

## Open Methodology & 2027 Reference Guides

- [OpenAlex FWCI & h-Index Peer Benchmarks for 2027 Faculty Reviews (SciVal/InCites Alternative)](https://frontierresearch.co/blog/free-scival-incites-alternative-fwci-2027-faculty-reviews)
- [2027 EB-1A, O-1A & NIW Independent Citation Workflow & USCIS FOIA Guide](https://frontierresearch.co/blog/law-firm-eb1a-niw-independent-citation-workflow-2027)
- [The h-index and citations of new IEEE Fellows](https://frontierresearch.co/fellow-nomination/ieee/citations) and [of new APS Fellows](https://frontierresearch.co/fellow-nomination/aps/citations)
- [h-index Percentiles by Field and Career Stage (249 subfields, CC BY 4.0 CSV, JSON & Python lookup)](https://github.com/founden-bot/h-index-percentiles) | Archival DOI: [10.5281/zenodo.25645435](https://doi.org/10.5281/zenodo.25645435) | Web table: [frontierresearch.co/citation-percentiles-2027](https://frontierresearch.co/citation-percentiles-2027?utm_source=github&utm_medium=mcp-readme&utm_campaign=h-index-percentiles)
- [Sample Citation Dossier (Grants, Tenure & EB-1A/NIW/O-1A, no sign-up)](https://frontierresearch.co/eb1a-niw-citations/sample?utm_source=github&utm_medium=mcp-readme&utm_campaign=h-index-percentiles)
- [Multi-Dossier Credit Packs (5 / 15 / 50) & Yearly Lab / Immigration-Practice Plans ($590-$1,190/yr)](https://frontierresearch.co/subscriptions?utm_source=github&utm_medium=mcp-readme&utm_campaign=h-index-percentiles) ([credit packs](https://frontierresearch.co/packs?utm_source=github&utm_medium=mcp-readme&utm_campaign=h-index-percentiles))

## About

Frontier is operated by O-mega Enterprise, Inc. Questions: hello@frontierresearch.co. This repository documents the hosted server; the live server runs at [frontierresearch.co/api/mcp](https://frontierresearch.co/api/mcp).


## Companion Daily-Workflow Researcher Tools (Free, Open Source)

- **Zotero plugin (`v1.1.0`):** [FWCI for Zotero](https://github.com/founden-bot/zotero-fwci) ([install page](https://frontierresearch.co/tools/zotero-fwci)) adds sortable FWCI, citation percentile, independent citations, retraction warnings, and direct grant/EB-1A dossier links inside Zotero 9-11.
- **Browser add-on & userscript (`v1.3.0`):** [FWCI for Google Scholar, PubMed, arXiv, bioRxiv & medRxiv](https://github.com/founden-bot/pubmed-fwci) ([install page](https://frontierresearch.co/tools/fwci-google-scholar)).
- **Overleaf & LaTeX (`v1.1.0`):** [cvcitations](https://github.com/founden-bot/cvcitations) (`\cvgrantline{}`, `\cvcitations{}`, `\cvhindex{}`) with one-click Overleaf NIH/NSF/ERC grant biosketch starter.
- **Agent skills (`v1.6.0`):** [citation-skills](https://github.com/founden-bot/citation-skills) (`npx skills add founden-bot/citation-skills`, 7 skills including `grant-readiness`).
- **Verified Dossiers & Annual Lab Plans:** Single verified PDF/Word/CSV dossiers at [frontierresearch.co/grant-impact](https://frontierresearch.co/grant-impact) ($49 once), multi-dossier packs at [/packs](https://frontierresearch.co/packs) ($299-$1,499), and Lab/Practice annual plans at [/subscriptions](https://frontierresearch.co/subscriptions) ($590-$1,190/yr).

- Use `MCP30` for 30% off [Citation Evidence Report](https://frontierresearch.co/pro?promo=MCP30&item=report&via=mcp-readme&utm_source=mcp-readme&utm_medium=partner&utm_campaign=jan2027-partner-unlock#plans) ($49 to $34.30), [Complete USCIS & Tenure Bundle](https://frontierresearch.co/pro?promo=MCP30&item=bundle&via=mcp-readme&utm_source=mcp-readme&utm_medium=partner&utm_campaign=jan2027-partner-unlock#plans) ($149 to $104.30), [10-Client Firm Pass](https://frontierresearch.co/pro?promo=MCP30&item=pass&via=mcp-readme&utm_source=mcp-readme&utm_medium=partner&utm_campaign=jan2027-partner-unlock#plans) ($499 to $349.30), or [Frontier Pro Annual](https://frontierresearch.co/pro?promo=MCP30&item=annual&via=mcp-readme&utm_source=mcp-readme&utm_medium=partner&utm_campaign=jan2027-partner-unlock#plans) ($133 for the first year, then $190/year). Report credits are valid for 12 months.


## Interactive Google Colab Notebook (2027 Scientific Evidence & Citation Benchmarks)

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/founden-bot/frontierresearch-mcp/blob/main/notebooks/frontier_evidence_audit.ipynb)

Run live OpenAlex FWCI checks, filter Frontier's 648 scored scientific breakthroughs, and query 1,245 subfield & career-stage h-index percentile cohorts (NIH R01/R21, NSF CAREER, ERC, EB-1A/O-1A/NIW) directly in Python with no API key. For reviewer-verifiable exports, jump straight to the [$19 QR-verified h-index sheet](https://frontierresearch.co/check/h-index?utm_source=github&utm_medium=colab-kit&utm_campaign=q1-2027-evidence-audit), [$49 Claim & Replication Diligence Dossier](https://frontierresearch.co/diligence/claim-check?utm_source=github&utm_medium=colab-kit&utm_campaign=q1-2027-evidence-audit), [$49 Grant-Deadline Literature Synthesis Pack](https://frontierresearch.co/check/grant-literature?utm_source=github&utm_medium=colab-kit&utm_campaign=q1-2027-evidence-audit), or [$590/yr Lab & Grant Team plan](https://frontierresearch.co/subscriptions?plan=lab&utm_source=github&utm_medium=colab-kit&utm_campaign=q1-2027-evidence-audit).

## Q1 2027 Worked Teardowns & Open Audit Data

- [Q1 2027 Biotech & AI-Biology Citation Independence Audit](worked-teardowns/q1-2027-biotech-grant-citation-audit.md) ([CSV](worked-teardowns/q1-2027-biotech-citation-independence.csv)): Raw vs. independent-lab citations across AlphaGenome (97.5% independent), Evo 2 (72.5% independent, 27.5% co-author/same-institution), AI Co-Scientist (79.5%), IQ-TREE 3 (95.0%), Hallmarks of Cancer 2026 (99.5%), and live Claim Diligence on *Sci Transl Med* `10.1126/scitranslmed.adx0302` (26/27 independent labs, 0 confirmed replications).
