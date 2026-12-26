#!/usr/bin/env node
/**
 * frontier-citations: Zero-dependency Node CLI for Frontier's open citation percentile API
 * (https://frontierresearch.co/api/percentile, CC BY 4.0, OpenAlex + ORCID).
 *
 * Usage:
 *   npx github:founden-bot/frontierresearch-mcp percentile "Molecular Biology" 10 14
 *   npx github:founden-bot/frontierresearch-mcp orcid 0000-0001-9161-999X
 *   npx github:founden-bot/frontierresearch-mcp fields
 *   (append --json for raw JSON output)
 */

const API_BASE = "https://frontierresearch.co/api/percentile";
const args = process.argv.slice(2);
const asJson = args.includes("--json");
const clean = args.filter((a) => a !== "--json");

function usage() {
  console.log([
    "frontier-citations (Frontier OpenAlex & ORCID CLI, zero key)",
    "",
    "Commands:",
    '  percentile <field> [stage_years] [h_index] [--json]  Look up 249-subfield career-stage h-index percentiles',
    "  orcid <ORCID_OR_OPENALEX_ID> [--json]                Live OpenAlex + career-stage percentile snapshot",
    "  fields [--json]                                      List all 26 OpenAlex disciplines",
    "",
    "Examples:",
    '  npx github:founden-bot/frontierresearch-mcp percentile "Molecular Biology" 10 14',
    "  npx github:founden-bot/frontierresearch-mcp orcid 0000-0001-9161-999X",
    "",
    "Remote MCP server (Claude, Gemini CLI, Cursor, ChatGPT): https://frontierresearch.co/api/mcp",
  ].join("\n"));
}

async function run() {
  const [cmd, ...rest] = clean;
  if (!cmd || cmd === "-h" || cmd === "--help") {
    usage();
    return;
  }

  const params = new URLSearchParams();
  if (!asJson) params.set("format", "md");

  if (cmd === "percentile" && rest.length >= 1) {
    params.set("field", rest[0]);
    if (rest[1]) params.set("stage", rest[1]);
    if (rest[2]) params.set("h", rest[2]);
  } else if (cmd === "orcid" && rest.length >= 1) {
    params.set("orcid", rest[0]);
  } else if (cmd === "fields") {
    // directory endpoint
  } else {
    usage();
    process.exitCode = 1;
    return;
  }

  const qs = params.toString();
  const url = qs ? `${API_BASE}?${qs}` : API_BASE;
  const res = await fetch(url, {
    headers: { "User-Agent": "frontier-citations-cli/1.20.0" },
  });
  const text = await res.text();
  if (!res.ok) {
    console.error(`HTTP ${res.status}: ${text}`);
    process.exitCode = 1;
    return;
  }
  console.log(text);
}

run().catch((err) => {
  console.error("Failed to query Frontier API:", err?.message || err);
  process.exitCode = 1;
});
