#!/usr/bin/env python3
"""Compute reproducible theme, audience, domain, thread, and quote_type counts from data/tags.csv."""
import csv
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TAGS_CSV = ROOT / "data" / "tags.csv"

rows = list(csv.DictReader(TAGS_CSV.open(encoding="utf-8")))
total = len(rows)

aud = Counter(r["audience"] for r in rows)
src = Counter(r["source"] for r in rows)
dom = Counter(r["domain"] for r in rows)
qtype = Counter(r["quote_type"] for r in rows)
threads = Counter(r["thread_id"] for r in rows)
nt_roles = Counter(r["role_basis"] for r in rows if r["audience"] == "non_tech_user")

theme_all = defaultdict(list)
theme_nontech = defaultdict(list)
theme_builder = defaultdict(list)

nt_total = aud["non_tech_user"]
b_total = aud["builder_or_vendor"]

for r in rows:
    qid = int(r["id"])
    for t in [x.strip() for x in r["themes"].split("|") if x.strip()]:
        theme_all[t].append(qid)
        if r["audience"] == "non_tech_user":
            theme_nontech[t].append(qid)
        elif r["audience"] == "builder_or_vendor":
            theme_builder[t].append(qid)

top6 = threads.most_common(6)
top6_sum = sum(c for _, c in top6)

print(f"Total quotes: {total} across {len(threads)} unique threads")
print("By source:", dict(src))
print("By audience:", dict(aud))
print(f"Non-tech role basis (n={nt_total}):", dict(nt_roles))
print("By quote_type:", dict(qtype))
print(f"Top 6 threads supply {top6_sum}/{total} quotes:", top6)

print("\nBy domain:")
for k, v in dom.most_common():
    print(f"  {k:24s}: {v}")

print(f"\nThemes across ALL {total} quotes (non_tech_user n={nt_total}, builder_or_vendor n={b_total}):")
for t, ids in sorted(theme_all.items(), key=lambda x: (-len(x[1]), x[0])):
    pct = round(100 * len(ids) / total)
    nt_n = len(theme_nontech[t])
    nt_pct = round(100 * nt_n / nt_total)
    b_n = len(theme_builder[t])
    b_pct = round(100 * b_n / b_total)
    print(
        f"  {t:30s}: {len(ids):2d}/{total} ({pct:2d}%) | "
        f"non_tech: {nt_n:2d}/{nt_total} ({nt_pct:2d}%) | "
        f"builder: {b_n:2d}/{b_total} ({b_pct:2d}%) | ids={ids}"
    )
