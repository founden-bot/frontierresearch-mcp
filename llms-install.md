# Installing the Frontier MCP Server (v1.9.0)

Frontier is a hosted, remote MCP server with 16 read-only tools for paper FWCI checks, researcher h-index and independent (co-author-excluded) citation audits, informational 2027 EB-1A/O-1A/NIW benchmarks, non-dilutive R&D grant matching, and the Frontier Breakthrough Index. There is nothing to clone, build, or run, and no API key is required.

Add this to your MCP settings (for Cline: `cline_mcp_settings.json`, or Claude Code: `claude mcp add --transport http frontier https://frontierresearch.co/api/mcp`):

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

Verify the connection by calling `list_fields`, `check_citation_percentile`, or asking: "Separate independent citations from self and co-author citations for ORCID 0000-0001-9161-999X" (tool `check_independent_citations`).

All 16 tools are read-only. Live OpenAlex checks (`check_paper`, `check_researcher`, `check_independent_citations`) are rate-limited per connection. Visa and USCIS benchmark tools are informational estimates only, not legal advice.
