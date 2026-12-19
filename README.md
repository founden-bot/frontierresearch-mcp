# Frontier MCP Server (v1.9.0, 16 Read-Only Tools)

[![Frontier MCP connector](https://glama.ai/mcp/connectors/co.frontierresearch/frontier/badges/score.svg)](https://glama.ai/mcp/connectors/co.frontierresearch/frontier)

Frontier gives AI assistants (Claude, ChatGPT, Claude Code, Cursor, Windsurf, Cline, and any Streamable HTTP MCP client) live access to:

1. **Independent citation & researcher impact checks** from [OpenAlex](https://openalex.org), ORCID, Crossref, Semantic Scholar, and Europe PMC: paper FWCI and retractions, whole-record researcher h-index and top-10% papers, and **self-citation / past-co-author citation separation** (`check_independent_citations`).
2. **2027 USCIS EB-1A, O-1A, and EB-2 NIW informational benchmarks & RFE guides** (not legal advice): output-matched OpenAlex subfield h-index percentiles across 28+ subfields, BLS OEWS May 2024 90th-percentile wage anchors across 10 specialties, published USCIS Policy Manual quotes, and 8-criterion / Matter of Dhanasar checklists.
3. **Non-dilutive R&D grant & GPU/HPC compute-credit matching**: 32 verified 2027 US/EU/global programs (SBIR/STTR, ERC, ARPA-H, NAIRR, NSF ACCESS, EuroHPC).
4. **The Frontier Breakthrough Index**: newly published papers from top journals (Nature, Science, Cell, NEJM, The Lancet, PNAS and their families), scored 0 to 100 across evidence, impact, and novelty, updated daily.

- **Server URL:** `https://frontierresearch.co/api/mcp` (remote, Streamable HTTP, stateless)
- **Authentication:** none. Public, read-only data; no account or API key required.
- **Docs and setup:** [frontierresearch.co/assistants](https://frontierresearch.co/assistants)
- **Official MCP Registry:** `co.frontierresearch/frontier` (`v1.9.0`)
- **Open benchmark dataset (CC BY 4.0):** [frontierresearch.co/data](https://frontierresearch.co/data#uscis-benchmarks-dataset)

## All 16 Read-Only Tools

### Citation Impact & Independent Citations
| Tool | What it does | Try asking |
|------|--------------|------------|
| `check_paper` | Any paper's citations, field-weighted citation impact (FWCI), citation percentile, and retraction or correction status | "What is the FWCI of 10.1038/s41586-026-11174-3, and has it been retracted?" |
| `check_researcher` | A researcher's whole publication record by ORCID iD or OpenAlex author id: papers, citations, h-index, mean FWCI, top-10% papers | "What is the h-index and mean FWCI for ORCID 0000-0001-9161-999X?" |
| `check_independent_citations` | Sorts every citing paper into self-citations, past co-author citations, and independent citations, with citing countries, institutions, and journals | "Separate independent citations from self and co-author citations for ORCID 0000-0001-9161-999X." |
| `check_citation_percentile` | Output-matched OpenAlex h-index peer percentile across 28+ research subfields | "What percentile is an h-index of 18 with 25 papers in Artificial Intelligence?" |

### Informational EB-1A, O-1A & EB-2 NIW Benchmarks & R&D Grants
| Tool | What it does | Try asking |
|------|--------------|------------|
| `get_uscis_field_benchmark` | 2027 OpenAlex subfield citation thresholds and USCIS Policy Manual references for EB-1A, O-1A, and EB-2 NIW | "What are the 2027 OpenAlex citation benchmarks for EB-1A in Biomedical Engineering?" |
| `grade_eb1a_criteria` | Informational 8-criterion EB-1A/O-1A and 3-prong Matter of Dhanasar NIW readiness rubric | "Evaluate these EB-1A criteria and flag common Kazarian Step 2 RFE risks." |
| `get_uscis_rfe_rebuttal_guide` | Published USCIS Policy Manual citations, 5-point RFE checklists, and exhibit maps | "Give me the USCIS Policy Manual checklist for an EB-1A original contributions RFE." |
| `compare_visa_eligibility` | Side-by-side informational comparison of EB-1A, O-1A, and EB-2 NIW criteria and published USCIS filing fees | "Compare EB-1A vs O-1A vs EB-2 NIW for an AI researcher with 14 papers and 420 citations." |
| `get_specialty_visa_benchmarks` | Role-specific OpenAlex citation percentiles and BLS OEWS May 2024 90th-percentile wage anchors across 10 technical specialties | "What are the citation and BLS 90th-percentile salary benchmarks for AI/ML engineers?" |
| `score_eb1a_criteria_scorecard` | Informational Kazarian Step 1 and Step 2 criteria scorecard rubric | "Score an EB-1A profile across judging, scholarly articles, and original contributions." |
| `match_research_grants` | Matches researchers and deep-tech founders to 32 verified 2027 non-dilutive R&D grants, GPU/HPC compute credits, patent fast-tracks, and wet-lab incubators | "Find 2027 non-dilutive grants and GPU compute credits for a US biotech researcher." |

### Frontier Breakthrough Index
| Tool | What it does | Try asking |
|------|--------------|------------|
| `latest_breakthroughs` | Newly scored papers added to the Frontier Index, optionally filtered by field | "What's new in neuroscience research this week?" |
| `search_breakthroughs` | Search the index by topic, ranked by Frontier Score or newest first | "Find recent high-impact papers on CRISPR gene editing." |
| `get_breakthrough` | One entry in full: plain-language summary, authors, score breakdown, and primary sources | "Explain the Frontier entry W7221139068." |
| `list_fields` | The scientific fields the index covers | "Which fields does Frontier cover?" |
| `explain_frontier_score` | Exact scoring formula (Evidence 25%, Impact 25%, Novelty 50%, recency decay, integrity gate) | "How does Frontier compute a paper's Frontier Score?" |

Every tool is read-only (`readOnlyHint: true`). Every answer includes links to its corresponding page on frontierresearch.co and primary DOIs where available.

**Not legal advice:** all visa, USCIS, and citation benchmark outputs are general informational estimates based on public bibliographic and government data (OpenAlex, ORCID, Semantic Scholar, BLS OEWS, and published USCIS Policy Manual text), not legal advice and not a substitute for a licensed immigration attorney.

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

## Data and Limits

- Figures come from OpenAlex (CC0), ORCID, Crossref, Semantic Scholar, Europe PMC, OpenCitations, and BLS OEWS May 2024. FWCI compares a paper's citations with papers of the same field, year, and document type (1.0 is the world average).
- Live paper, researcher, and independent-citation checks (`check_paper`, `check_researcher`, `check_independent_citations`) are rate-limited per connection because each reads OpenAlex live.
- The server stores no prompts or personal query history: [privacy policy](https://frontierresearch.co/legal/privacy).

## Open Methodology & 2027 Reference Guides

- [OpenAlex FWCI & h-Index Peer Benchmarks for 2027 Faculty Reviews (SciVal/InCites Alternative)](https://frontierresearch.co/blog/free-scival-incites-alternative-fwci-2027-faculty-reviews)
- [2027 EB-1A, O-1A & NIW Independent Citation Workflow & USCIS FOIA Guide](https://frontierresearch.co/blog/law-firm-eb1a-niw-independent-citation-workflow-2027)
- [2027 28-Subfield USCIS Citation Percentile Dataset (CC BY 4.0 CSV & JSON)](./datasets/uscis-citation-benchmarks-2027.csv)

## About

Frontier is operated by O-mega Enterprise, Inc. Questions: hello@frontierresearch.co. This repository documents the hosted server; the live server runs at [frontierresearch.co/api/mcp](https://frontierresearch.co/api/mcp).
