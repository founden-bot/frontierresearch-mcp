# Installing the Frontier MCP Server (v1.19.0)

Frontier is a hosted, remote MCP server with 22 read-only tools for paper FWCI and retraction checks, h-index percentiles by field and career stage, researcher h-index and independent (co-author-excluded) citation audits, scientific/medical expert-witness vetting (Daubert / Rule 702, FRCP 26 10-year publication audits, own-record retractions, USPTO patent citations, and two-researcher co-author overlap via `vet_expert_witness`), informational EB-1A/O-1A/NIW benchmarks, international talent visas, Fellow nominations, and the Frontier Breakthrough Index. There is nothing to clone, build, or run, and no API key is required.

Add this to your MCP settings (for Cline: `cline_mcp_settings.json`, Cursor, Windsurf, or Claude Code: `claude mcp add --transport http frontier https://frontierresearch.co/api/mcp`):

```json
{
  "mcpServers": {
    "frontier": {
      "type": "streamableHttp",
      "url": "https://frontierresearch.co/api/mcp"
    }
  }
}
```

Verify the connection by calling `list_fields`, `vet_expert_witness` (e.g., `expert: "0000-0002-1864-3851"`, `compare_with: "0000-0002-1501-6510"`), or `check_independent_citations`.

All 22 tools are read-only. Live OpenAlex checks (`check_paper`, `check_researcher`, `check_independent_citations`, `vet_expert_witness`) are rate-limited per connection. Legal, Daubert/Rule 702, and USCIS benchmark tools return public bibliographic facts only, not legal advice.
