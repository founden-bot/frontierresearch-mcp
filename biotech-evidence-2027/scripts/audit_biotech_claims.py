#!/usr/bin/env python3
"""
Zero-dependency CLI to query Frontier's live evidence-scored biotech/biomedicine index
and run open replication/claim diligence audits via Frontier's public API and MCP server.

No API key or account required.
Source: https://frontierresearch.co (CC BY 4.0)
"""
import argparse
import json
import sys
import urllib.parse
import urllib.request

BASE = "https://frontierresearch.co"
UA = "FrontierBiotechAuditCLI/2027.1"


def fetch_json(url, data=None, headers=None):
    hdrs = {"User-Agent": UA}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, data=data, headers=hdrs)
    with urllib.request.urlopen(req, timeout=45) as resp:
        raw = resp.read().decode("utf-8", "replace").strip()
    for line in raw.splitlines():
        if line.startswith("data:"):
            return json.loads(line[5:].strip())
    return json.loads(raw)


def cmd_top(args):
    params = urllib.parse.urlencode({
        "field": args.field,
        "sort": args.sort,
        "limit": args.limit,
    })
    res = fetch_json(f"{BASE}/api/frontier/breakthroughs?{params}")
    items = res.get("data", [])
    print(f"Frontier Live Index | field={args.field} | total={res.get('pagination', {}).get('total', len(items))} | showing={len(items)}")
    print("-" * 100)
    for i, it in enumerate(items, 1):
        doi = (it.get("doi") or "").replace("https://doi.org/", "")
        print(f"{i:2d}. [Score {it.get('frontierScore')}/100 | E:{it.get('evidence')} I:{it.get('impact')} N:{it.get('novelty')}] {it.get('title')}")
        print(f"    {it.get('journal')} ({it.get('publishedDate')}) | Citations: {it.get('citations')} | DOI: {doi or 'n/a'}")
        print(f"    Entry: {it.get('url')}")
        if doi:
            print(f"    Claim Diligence: {BASE}/diligence/claim-check?q={urllib.parse.quote(doi)}")


def cmd_audit(args):
    payload = json.dumps({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {
            "name": "audit_scientific_claim",
            "arguments": {"paper": args.paper}
        }
    }).encode("utf-8")
    res = fetch_json(
        f"{BASE}/api/mcp",
        data=payload,
        headers={"Content-Type": "application/json", "Accept": "application/json, text/event-stream"}
    )
    content = res.get("result", {}).get("content", [])
    for block in content:
        if block.get("type") == "text":
            print(block.get("text", ""))
    if not content:
        print(json.dumps(res, indent=2))


def cmd_percentile(args):
    url = f"{BASE}/api/percentile?q={urllib.parse.quote(args.query)}&format=md"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=25) as resp:
        print(resp.read().decode("utf-8", "replace"))


def main():
    p = argparse.ArgumentParser(description="Query Frontier live scored biotech breakthroughs and claim audits.")
    sub = p.add_subparsers(dest="cmd", required=True)

    p_top = sub.add_parser("top", help="List top evidence-scored breakthroughs")
    p_top.add_argument("--field", default="bio", choices=["bio", "neuro", "ai", "physics", "quantum", "materials", "climate", "space", "math"])
    p_top.add_argument("--sort", default="score", choices=["score", "newest"])
    p_top.add_argument("--limit", type=int, default=10)
    p_top.set_defaults(func=cmd_top)

    p_aud = sub.add_parser("audit", help="Run live scientific claim replication & contradiction audit via Frontier MCP")
    p_aud.add_argument("paper", help="Paper DOI, arXiv ID, PubMed ID, or title")
    p_aud.set_defaults(func=cmd_audit)

    p_pct = sub.add_parser("percentile", help="Check researcher or paper citation percentile (Markdown)")
    p_pct.add_argument("query", help="Researcher name, ORCID iD, or paper DOI")
    p_pct.set_defaults(func=cmd_percentile)

    args = p.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
