"""Find trade-offs between scientific papers in Frontier's open index. Standard library only."""
import argparse
import csv
import datetime as dt
import json
import sys
import urllib.request

SOURCE = "https://frontierresearch.co/data/frontier-index.json"
PILLARS = ("evidence", "novelty", "impact")


def dominates(a, b):
    """True if a matches or beats b in all three scores and beats it in at least one."""
    return all(a[k] >= b[k] for k in PILLARS) and any(a[k] > b[k] for k in PILLARS)


def shortlist(rows):
    # Keep ties, including distinct papers whose three scores are identical.
    return sorted(
        (b for b in rows if not any(dominates(a, b) for a in rows)),
        key=lambda r: (-r["novelty"], -r["evidence"], -r["impact"], r["slug"]),
    )


def cell(value):
    if isinstance(value, str) and value.lstrip().startswith(("=", "+", "-", "@")):
        return "'" + value
    return value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--field", required=True, help="Index field such as quantum or materials")
    parser.add_argument("--since", required=True, type=dt.date.fromisoformat, help="First publication date (YYYY-MM-DD)")
    parser.add_argument("--until", type=dt.date.fromisoformat, help="Last publication date (defaults to the dataset date)")
    parser.add_argument("--snapshot", help="Use a saved copy of the Frontier JSON export")
    args = parser.parse_args()
    with (open(args.snapshot, "rb") if args.snapshot else urllib.request.urlopen(SOURCE, timeout=30)) as response:
        data = json.load(response)
    fields = {r["field"] for r in data["records"]}
    if args.field not in fields:
        parser.error("Choose one of " + ", ".join(sorted(fields)))
    until = args.until or dt.date.fromisoformat(data["dateModified"][:10])
    if args.since > until:
        parser.error("The start date is after the end date.")
    rows = [
        r for r in data["records"]
        if r["field"] == args.field and r.get("publishedDate")
        and args.since <= dt.date.fromisoformat(r["publishedDate"][:10]) <= until
        and all(isinstance(r.get(k), (int, float)) and 0 <= r[k] <= 100 for k in PILLARS)
    ]
    chosen = shortlist(rows)
    print(f'{len(chosen)} of {len(rows)} papers, {args.field}, {args.since} to {until}. '
          f'Index dated {data["dateModified"]}. {data["attribution"]}', file=sys.stderr)
    cols = ("title", "field", "publishedDate", *PILLARS, "confidence", "doi", "url")
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow([*cols, "methodologyVersion", "indexDate", "source", "attribution"])
    for r in chosen:
        writer.writerow([cell(x) for x in [
            *(r.get(k, "") for k in cols), data["methodologyVersion"], data["dateModified"],
            SOURCE, data["attribution"],
        ]])


if __name__ == "__main__":
    main()
