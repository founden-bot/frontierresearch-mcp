#!/usr/bin/env node
/**
 * frontier-citations v1.32.1
 * Zero-dependency CLI and stdio MCP bridge for Frontier's live OpenAlex + ORCID
 * independent-citation, biotech claim-diligence, h-index percentile, and expert-witness APIs.
 *
 * Website & interactive checks: https://frontierresearch.co
 * Remote Streamable HTTP MCP (34 tools, keyless): https://frontierresearch.co/api/mcp
 */

import { readFileSync, realpathSync } from "node:fs";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";

const VERSION = "1.32.1";
const USER_AGENT = `frontier-citations-cli/${VERSION}`;
const PERCENTILE_API = "https://frontierresearch.co/api/percentile";
const MCP_URL = "https://frontierresearch.co/api/mcp";
const OFFER_BASE = "https://frontierresearch.co/pro";

function partnerOfferUrl(item) {
  const qs = new URLSearchParams({
    promo: "MCP30",
    item,
    via: "mcp-readme",
    utm_source: "npm-cli",
    utm_medium: "partner",
    utm_campaign: "jan2027-partner-unlock",
  });
  return `${OFFER_BASE}?${qs.toString()}#plans`;
}

const OFFERS_BLOCK = [
  "",
  "---",
  "Verified PDF / Word / CSV Dossiers & Pro Tracking (30% off first purchase with code MCP30):",
  `  - Single Citation or Claim Diligence Dossier ($49 -> $34.30 first purchase; valid 12 months): ${partnerOfferUrl("report")}`,
  `  - Complete USCIS / Tenure / Grant Bundle ($149 -> $104.30 first purchase; valid 12 months): ${partnerOfferUrl("bundle")}`,
  `  - Frontier Pro Yearly ($190/yr regular renewal -> $133.00 first year): ${partnerOfferUrl("annual")}`,
  `  - 10-Client Firm / Lab Pass ($499 -> $349.30 first purchase; valid 12 months): ${partnerOfferUrl("pass")}`,
  "  - Interactive browser checks: https://frontierresearch.co/diligence/claim-check | https://frontierresearch.co/check/researcher",
].join("\n");

function usage() {
  console.log([
    `frontier-citations v${VERSION} (Frontier OpenAlex & ORCID CLI + stdio MCP bridge, zero key)`,
    "",
    "Commands:",
    '  claim <DOI|arXiv|PMID|title> [--claim "..."] [--json]     Audit independent-lab citations & replication signals for a paper',
    "  researcher <ORCID|OpenAlex|name> [--purpose <kind>] [--filing-date YYYY-MM-DD] [--json]",
    "                                                            Audit independent vs. co-author & self-citations for a researcher",
    "  paper <DOI|arXiv|PMID|title> [--json]                     Read live FWCI, citations, and open-citation metadata for a paper",
    '  witness <ORCID|name> [--compare "<other>"] [--json]       Vet an expert witness and check co-authorship/institution overlap',
    "  software <DOI_or_CITATION.cff_path> [--author <ORCID>] [--name <pkg>] [--json]",
    "                                                            Separate software release citations from methodology paper citations",
    '  percentile <field> [stage_years] [h_index] [--json]       Look up 249-subfield career-stage h-index percentiles',
    "  orcid <ORCID_OR_OPENALEX_ID> [--json]                     Live OpenAlex + career-stage percentile snapshot",
    "  fields [--json]                                           List all 26 OpenAlex disciplines",
    '  search <query> [--field <slug>] [--limit <1-20>] [--json] Search Frontier scored breakthroughs index',
    "  mcp                                                       Run stdio-to-HTTP MCP bridge for Claude Desktop, Cursor, Cline, Codex",
    "  offers [--json]                                           Show verified self-serve Stripe dossier & Pro links (code MCP30)",
    "",
    "Examples:",
    "  npx frontier-citations claim 10.1038/s41586-025-10014-0",
    '  npx frontier-citations researcher "0000-0001-9161-999X" --purpose grant',
    '  npx frontier-citations percentile "Molecular Biology" 10 14',
    "  npx frontier-citations mcp",
    "",
    "Remote MCP server (34 tools, keyless): https://frontierresearch.co/api/mcp",
  ].join("\n"));
}

function parseFlags(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--json") {
      flags.json = true;
    } else if (token.startsWith("--") && token.includes("=")) {
      const idx = token.indexOf("=");
      flags[token.slice(2, idx)] = token.slice(idx + 1);
    } else if (token.startsWith("--") && i + 1 < argv.length) {
      flags[token.slice(2)] = argv[i + 1];
      i += 1;
    } else {
      positionals.push(token);
    }
  }
  return { positionals, flags };
}

async function parseMcpResponse(res) {
  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  const raw = await res.text();
  if (!res.ok) {
    throw new Error(`Frontier MCP returned HTTP ${res.status}: ${raw.slice(0, 300)}`);
  }
  if (!raw.trim()) return null;
  if (contentType.includes("text/event-stream") || raw.includes("\ndata: ") || raw.startsWith("event:")) {
    const messages = [];
    for (const line of raw.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        const payload = line.slice(5).trim();
        if (payload) {
          try {
            messages.push(JSON.parse(payload));
          } catch {
            // ignore keepalive comments
          }
        }
      }
    }
    return messages.length === 1 ? messages[0] : messages.length > 1 ? messages[messages.length - 1] : null;
  }
  return JSON.parse(raw);
}

async function callMcpTool(name, toolArgs) {
  const body = {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name, arguments: toolArgs },
  };
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": USER_AGENT,
    },
    body: JSON.stringify(body),
  });
  const msg = await parseMcpResponse(res);
  if (!msg) throw new Error("Empty response from Frontier MCP server");
  if (msg.error) {
    throw new Error(msg.error.message || JSON.stringify(msg.error));
  }
  return msg.result;
}

function renderMcpResult(result, asJson) {
  if (asJson) {
    console.log(JSON.stringify({
      result,
      offers: {
        promoCode: "MCP30",
        discountPercent: 30,
        reportUrl: partnerOfferUrl("report"),
        bundleUrl: partnerOfferUrl("bundle"),
        annualUrl: partnerOfferUrl("annual"),
        passUrl: partnerOfferUrl("pass"),
      },
    }, null, 2));
    return;
  }
  const chunks = Array.isArray(result?.content) ? result.content : [];
  const text = chunks
    .filter((c) => c && c.type === "text" && typeof c.text === "string")
    .map((c) => c.text)
    .join("\n\n");
  if (result?.isError) {
    console.error(text || JSON.stringify(result));
    process.exitCode = 1;
    return;
  }
  console.log(text || JSON.stringify(result, null, 2));
  console.log(OFFERS_BLOCK);
}

async function runStdioMcpBridge() {
  let sessionId = null;
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  let chain = Promise.resolve();

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    chain = chain.then(async () => {
      let parsed;
      try {
        parsed = JSON.parse(trimmed);
      } catch {
        process.stdout.write(
          JSON.stringify({
            jsonrpc: "2.0",
            id: null,
            error: { code: -32700, message: "Parse error" },
          }) + "\n"
        );
        return;
      }
      const hasId = Object.prototype.hasOwnProperty.call(parsed, "id") && parsed.id !== undefined;
      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "User-Agent": USER_AGENT,
      };
      if (sessionId) headers["Mcp-Session-Id"] = sessionId;

      try {
        const res = await fetch(MCP_URL, {
          method: "POST",
          headers,
          body: JSON.stringify(parsed),
        });
        const nextSession = res.headers.get("mcp-session-id");
        if (nextSession) sessionId = nextSession;
        if (!hasId) {
          await res.text().catch(() => "");
          return;
        }
        const msg = await parseMcpResponse(res);
        if (msg) {
          process.stdout.write(JSON.stringify(msg) + "\n");
        }
      } catch (err) {
        if (hasId) {
          process.stdout.write(
            JSON.stringify({
              jsonrpc: "2.0",
              id: parsed.id,
              error: { code: -32603, message: err instanceof Error ? err.message : String(err) },
            }) + "\n"
          );
        }
      }
    });
  });

  await new Promise((resolve) => rl.on("close", resolve));
  await chain;
}

export async function run(argv = process.argv.slice(2)) {
  const { positionals, flags } = parseFlags(argv);
  const [cmd, ...rest] = positionals;
  const asJson = Boolean(flags.json);

  if (!cmd || cmd === "-h" || cmd === "--help" || flags.help) {
    usage();
    return;
  }

  if (cmd === "-v" || cmd === "--version") {
    console.log(VERSION);
    return;
  }

  if (cmd === "mcp") {
    await runStdioMcpBridge();
    return;
  }

  if (cmd === "offers" || cmd === "buy") {
    if (asJson) {
      console.log(JSON.stringify({
        promoCode: "MCP30",
        discountPercent: 30,
        duration: "once",
        creditValidityMonths: 12,
        offers: {
          report: { standardUsd: 49, firstPurchaseUsd: 34.3, url: partnerOfferUrl("report") },
          bundle: { standardUsd: 149, firstPurchaseUsd: 104.3, url: partnerOfferUrl("bundle") },
          annual: { regularRenewalUsd: 190, firstYearUsd: 133.0, url: partnerOfferUrl("annual") },
          pass: { standardUsd: 499, firstPurchaseUsd: 349.3, url: partnerOfferUrl("pass") },
        },
      }, null, 2));
    } else {
      console.log(OFFERS_BLOCK.trim());
    }
    return;
  }

  if (cmd === "claim" && rest.length >= 1) {
    const toolArgs = { paper: rest.join(" ") };
    if (flags.claim) toolArgs.claim = flags.claim;
    const result = await callMcpTool("audit_scientific_claim", toolArgs);
    renderMcpResult(result, asJson);
    return;
  }

  if (cmd === "researcher" && rest.length >= 1) {
    const toolArgs = { researcher: rest.join(" ") };
    if (flags.purpose) toolArgs.purpose = flags.purpose;
    if (flags["filing-date"]) toolArgs.filing_date = flags["filing-date"];
    const result = await callMcpTool("check_independent_citations", toolArgs);
    renderMcpResult(result, asJson);
    return;
  }

  if (cmd === "paper" && rest.length >= 1) {
    const result = await callMcpTool("check_paper", { paper: rest.join(" ") });
    renderMcpResult(result, asJson);
    return;
  }

  if (cmd === "witness" && rest.length >= 1) {
    const toolArgs = { expert: rest.join(" ") };
    if (flags.compare) toolArgs.compare_with = flags.compare;
    const result = await callMcpTool("vet_expert_witness", toolArgs);
    renderMcpResult(result, asJson);
    return;
  }

  if (cmd === "software" && rest.length >= 1) {
    let records = rest.join(" ");
    if (records.endsWith(".cff") || records.endsWith(".yaml") || records.endsWith(".yml")) {
      try {
        records = readFileSync(records, "utf8");
      } catch {
        // treat as literal string if file does not exist
      }
    }
    const toolArgs = { records };
    if (flags.author) toolArgs.author = flags.author;
    if (flags.name) toolArgs.software_name = flags.name;
    const result = await callMcpTool("check_software_citations", toolArgs);
    renderMcpResult(result, asJson);
    return;
  }

  if (cmd === "search" && rest.length >= 1) {
    const toolArgs = { query: rest.join(" ") };
    if (flags.field) toolArgs.field = flags.field;
    if (flags.limit) toolArgs.limit = Number(flags.limit);
    const result = await callMcpTool("search_breakthroughs", toolArgs);
    renderMcpResult(result, asJson);
    return;
  }

  if (cmd === "percentile" || cmd === "orcid" || cmd === "fields") {
    const params = new URLSearchParams();
    if (!asJson) params.set("format", "md");
    if (cmd === "percentile") {
      if (rest.length < 1) {
        usage();
        process.exitCode = 1;
        return;
      }
      params.set("field", rest[0]);
      if (rest[1]) params.set("stage", rest[1]);
      if (rest[2]) params.set("h", rest[2]);
    } else if (cmd === "orcid") {
      if (rest.length < 1) {
        usage();
        process.exitCode = 1;
        return;
      }
      params.set("orcid", rest[0]);
    }
    const qs = params.toString();
    const url = qs ? `${PERCENTILE_API}?${qs}` : PERCENTILE_API;
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    const text = await res.text();
    if (!res.ok) {
      console.error(`HTTP ${res.status}: ${text}`);
      process.exitCode = 1;
      return;
    }
    console.log(text);
    if (!asJson) console.log(OFFERS_BLOCK);
    return;
  }

  usage();
  process.exitCode = 1;
}

const isMain =
  process.argv[1] &&
  pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url;

if (isMain) {
  run().catch((err) => {
    console.error("Failed to query Frontier:", err?.message || err);
    process.exitCode = 1;
  });
}
