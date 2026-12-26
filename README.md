# CitedMetrics Public Self-Citation Log (0% to Cited Weekly Lab)

[![AI Crawler Ready](https://citedmetrics.com/api/badge.svg?domain=citedmetrics.com)](https://citedmetrics.com/check/?domain=citedmetrics.com)
[![Bing AI Citations (90d): 477,768 (52 owned sites)](https://citedmetrics.com/api/citations-badge.svg)](https://citedmetrics.com/proof-report/)

A dated, version-controlled log of how often live AI answer engines mention and cite CitedMetrics, starting from an unflattering Day-0 baseline.

| Field | Value |
| --- | --- |
| Canonical Live Dashboard | https://citedmetrics.com/dogfood/ |
| Verified First-Party Proof Report | https://citedmetrics.com/proof-report/ |
| Methodology | https://citedmetrics.com/methodology/ |
| Baseline Date | 2026-12-25 (Day 0) |
| Version | v1.0.0 |
| License | CC-BY-4.0 |
| Author | David King, Founder, CitedMetrics |
| Companion CLI | https://github.com/kingymon1/citedmetrics-check |
| Benchmark Dataset | https://github.com/kingymon1/us-b2b-ai-citation-benchmark-2026 |
| Errata and Questions | https://github.com/kingymon1/citedmetrics-self-citation-log/issues |

## Why This Repository Exists

CitedMetrics is a generative engine optimization (GEO) engineering desk. A firm that measures and improves AI citations for other companies should be willing to publish its own numbers, including the poor ones. On Day 0 those numbers were: `0.0%` brand mention on commercial shortlist prompts, `0.0%` on technical developer prompts, `0.0%` domain citation in Google AI Overviews, and `54.7/100` on brand accuracy. The engines also repeated a retired legacy audit price `33` times across `6` AI responses, because stale copies were still cached before the Dec 25 purge.

The baseline is stored in git so that it cannot be quietly revised later. Snapshots are dated, files are checksummed, and any edit leaves a visible commit. Weeks with no movement or a decline are logged the same way as weeks with a gain. The author's background is in jet-engine assembly quality and production management, and the working rule here is the same: record the measurement before changing the process.

## Day-0 Baseline Scorecard (2026-12-25, 60/60 Live Queries)

All 60 live queries succeeded with 0 errors. The snapshot was taken before the site changes and before the legacy-price purge shipped later the same day.

### Overall KPIs

| KPI | Result | Count |
| --- | --- | --- |
| Brand Mention Rate | 23.3% | 14/60 |
| Domain Citation Rate (`citedmetrics.com` URL cited) | 21.7% | 13/60 |
| Third-Party Entity Citation Rate | 5.0% | 3/60 |
| Bucket 1 Brand Accuracy Score | 54.7/100 | 15 responses |
| Stale legacy audit-price cache mentions | 33 | 6 AI responses, 0 Google organic SERP snippets |

The overall mention rate needs context. 13 of the 14 brand mentions came from Bucket 1, where the prompts are about CitedMetrics itself. Across the other three buckets, the brand was named in 1 of 45 responses (2.2%).

### Breakdown by Prompt Bucket (15 responses each)

| Bucket | Brand Mention | Domain Citation | Third-Party Entity Citation |
| --- | --- | --- | --- |
| 1. `brand_reputation` | 86.7% (13/15) | 53.3% (8/15) | 20.0% (3/15) |
| 2. `commercial_shortlists` | 0.0% (0/15) | 6.7% (1/15) | 0.0% (0/15) |
| 3. `research_attribution` | 6.7% (1/15) | 26.7% (4/15) | 0.0% (0/15) |
| 4. `technical_developer` | 0.0% (0/15) | 0.0% (0/15) | 0.0% (0/15) |

What the bucket numbers contain:

- **Bucket 1:** All 6 stale legacy-price responses occurred here. On prompt B1-5 (CitedMetrics vs Otterly AI vs Peec AI), Perplexity misclassified CitedMetrics as a software tracker, and ChatGPT conflated it with Cited (cited.io).
- **Bucket 2:** The single domain citation was silent. Perplexity cited a `citedmetrics.com` URL on B2-4 without naming the company.
- **Bucket 3:** Perplexity cited `citedmetrics.com` URLs on B3-1 through B3-4 but named the brand only on B3-3.
- **Bucket 4:** This was measured before the open-source CLI `citedmetrics-check` shipped.
- **Name collisions:** Across all 60 responses, citemetrix.com was cited 4 times (6.7%) and cited.io 3 times (5.0%).
- **Top rivals cited, Buckets 2-4 (share of voice):** First Page Sage 16.7%, Omniscient Digital 11.1%, Cloudflare 8.3%, Grow Law 8.3%.

### Breakdown by Live Engine (20 responses each)

| Engine | Brand Mention | Domain Citation | Third-Party Entity Citation | Stale Legacy-Price Responses |
| --- | --- | --- | --- | --- |
| `perplexity` (Perplexity Sonar) | 30.0% (6/20) | 45.0% (9/20) | 5.0% (1/20) | 1 |
| `chatgpt` (ChatGPT Web Search) | 25.0% (5/20) | 20.0% (4/20) | 10.0% (2/20) | 3 |
| `google_aio` (Google AI Overviews) | 15.0% (3/20) | 0.0% (0/20) | 0.0% (0/20) | 2 |

An AI Overview triggered on 17/20 Google queries. The rates above use all 20 queries as the denominator, so a query with no AI Overview counts as no mention and no citation. `citedmetrics.com` had 0/20 organic listings on Day 0.

![CitedMetrics Day-0 Self-Citation Baseline Chart (2026-12-25)](charts/day0-baseline-2026-12-25.svg)

Site and open-source changes shipped after this snapshot, also on 2026-12-25, are listed in `changelog.json`. None of them are reflected in the Day-0 figures.

### Context vs. Bing Webmaster Tools AI Performance (2026-12-26)

This repository tracks `60` fixed cross-engine prompts (Perplexity Sonar, ChatGPT Web Search, Google AI Overviews), where `citedmetrics.com` started at `0.0%` on Day-0 non-brand commercial shortlists. Separately, Bing Webmaster Tools AI Performance (`Microsoft Copilots and Partners`, audited `2026-12-26`) records `2,821` 90-day (`3,647` 6-month) citations for `citedmetrics.com` itself (rank `#18` across `74` founder-owned sites, including a `41.95%` citation rate on `"ai search audit pricing"`), within a wider first-party owned-site portfolio total of `477,768` 90-day (`580,982` 6-month) citations across `52/74` (`70.3%`) owned properties. These are founder-owned sites, not client case studies, and AI citations measure answer-share rather than direct referral clicks (the flagship owned site logged roughly `160` direct AI referral visits all year alongside `45,078` human visits). Full SHA-256-verified snapshot and evidence pack: https://citedmetrics.com/proof-report/.

## The 20-Prompt Stratified Weekly Protocol

Each weekly run sends 20 locked prompts to 3 live engines: Perplexity Sonar, ChatGPT Web Search, and Google AI Overviews. That produces 60 live queries per snapshot.

| Bucket | Prompts | Live Queries per Run | What It Tests |
| --- | --- | --- | --- |
| 1. Brand Reputation & CMO Vetting | 5 | 15 | Whether engines describe CitedMetrics correctly when asked directly |
| 2. High-Intent Commercial Shortlists | 5 | 15 | Whether CitedMetrics appears when a buyer asks for providers |
| 3. Original Research & Statistic Attribution | 5 | 15 | Whether published research is cited and credited by name |
| 4. Technical Developer & Crawler Solutions | 5 | 15 | Whether technical resources surface for implementation questions |

### Scoring rules

- **Brand mention:** The answer names CitedMetrics exactly. Similar names, including CiteMetrix and Cited, do not count.
- **Domain citation:** The answer cites a `citedmetrics.com` URL. It counts even if the brand is not named, so the two metrics can diverge.
- **Third-party entity citation:** The answer cites an independent external root domain that corroborates the brand.
- **Brand accuracy (Bucket 1 only, 0-100):** The rubric covers four areas:
  - the founder, David King
  - current pricing: $1,500 Blueprint, $5,000/mo Citation Desk, $10,000/mo Multi-Location Desk
  - done-for-you GEO positioning
  - absence of retired legacy pricing
- **Stale legacy-price cache detection:** Every mention of the retired legacy audit price is counted, along with the number of responses that contain one.

### Why the prompts stay locked

Changing the prompts between weeks would make the time series meaningless, because a better score could come from an easier question. The same 20 prompts run every week, including the ones where CitedMetrics scores zero.

### How this differs from the client protocol

This lab is a lightweight weekly tracker. It is not the protocol used for client engagements.

| | Public Weekly Lab | Client 3-Run Multi-Engine Verification Standard |
| --- | --- | --- |
| Prompts | 20 | 100 |
| Engines | 3 | 4 |
| Independent dated runs | 1 per weekly snapshot | 3 |
| Live answers | 60 per snapshot | 1,200 |
| Documentation | This repository | https://citedmetrics.com/methodology/ |

## Repository Structure

| Path | Contents |
| --- | --- |
| `snapshots/2026-12-25-day0-scorecard.json` | Day-0 aggregate KPIs, bucket and engine rollups, stale legacy-price cache count, rival share of voice |
| `snapshots/2026-12-25-day0-prompts.json` | All 20 locked prompts x 3 live engines = 60 dated verdicts |
| `data/dogfood-history.json` | Weekly longitudinal time series (JSON) |
| `data/dogfood-history.csv` | Weekly longitudinal time series (CSV) |
| `changelog.json` | Dated public engineering changelog of site and open-source deployments |
| `charts/day0-baseline-2026-12-25.svg` | Day-0 baseline chart, 1200x630 |
| `test/telemetry-integrity.test.mjs` | Zero-dependency Node test suite: checksums, 60/60 prompt verdicts, KPI parity, zero secrets, zero local paths |
| `.github/workflows/verify-telemetry.yml` | Automated CI verification workflow |
| `CHECKSUMS.sha256` | SHA-256 manifest for independent verification |
| `CITATION.cff` | Machine-readable citation metadata |
| `LICENSE` | CC-BY-4.0 license text |

## Independent Verification

Clone the repository:

```bash
git clone https://github.com/kingymon1/citedmetrics-self-citation-log.git
cd citedmetrics-self-citation-log
```

Verify checksums on Linux:

```bash
sha256sum -c CHECKSUMS.sha256
```

Verify checksums on macOS:

```bash
shasum -a 256 -c CHECKSUMS.sha256
```

Run the integrity test suite. It needs a Node.js release with the built-in test runner (18 or later) and no package install:

```bash
node --test
```

Inspect the scorecard and weekly history with Node.js. Save as `inspect.mjs` in the repository root and run `node inspect.mjs`:

```js
import { readFileSync } from "node:fs";

const scorecard = JSON.parse(
  readFileSync("snapshots/2026-12-25-day0-scorecard.json", "utf8")
);
console.log(JSON.stringify(scorecard, null, 2));

const lines = readFileSync("data/dogfood-history.csv", "utf8")
  .trim()
  .split(/\r?\n/);
console.log("Columns:", lines[0]);
console.log("Data rows:", lines.length - 1);
```

Inspect the same files with Python (standard library only):

```python
import csv
import json

with open("snapshots/2026-12-25-day0-scorecard.json", encoding="utf-8") as f:
    print(json.dumps(json.load(f), indent=2))

with open("data/dogfood-history.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row)
```

These checks confirm that the files are intact and internally consistent. They do not prove what an engine returned on a given date. To test that, run the prompts in `snapshots/2026-12-25-day0-prompts.json` against the live engines, and expect some variation.

## Limitations, Non-Guarantee & Conflict of Interest

- **Engine variance:** AI answers are probabilistic. The same prompt can return different text and sources minutes apart, and results can vary by location, session, and model version.
- **Small sample:** One response moves an overall rate by 1.7 points, an engine rate by 5.0 points, and a bucket rate by 6.7 points. A single-week change of that size should be read as noise until it persists.
- **Observation, not causation:** There is no control group. Several changes shipped on the same day, and engines update their models and indexes on their own schedules. A gain that follows a change is not proof that the change caused it.
- **Limited scope:** 20 prompts on 3 engines do not represent all buyer questions or all AI platforms.
- **No guarantee:** No gain logged here guarantees citations, mentions, rankings, traffic, or revenue for any client or any other site. No provider controls what these engines return.
- **Conflict of interest:** CitedMetrics sells GEO services and has a commercial interest in these numbers improving. It also selected the prompts, ran the queries, and scored the answers. The locked prompts, per-prompt verdicts, and checksums are published so that others can check the work.

Scoring errors can be reported at https://github.com/kingymon1/citedmetrics-self-citation-log/issues or https://citedmetrics.com/contact/.

## Citation, License (CC-BY-4.0) & Entity Disambiguation

Citation metadata is in `CITATION.cff`. A plain-text form:

> King, David (2026). CitedMetrics Public Self-Citation Log (0% to Cited Weekly Lab), v1.0.0. CitedMetrics. https://github.com/kingymon1/citedmetrics-self-citation-log

When quoting a figure, include the snapshot date and the denominator, for example "14/60 live responses, 2026-12-25".

The contents of this repository are licensed under Creative Commons Attribution 4.0 International (CC-BY-4.0). Reuse and adaptation, including commercial use, are permitted with attribution and an indication of any changes. See `LICENSE` for the full terms.

Published by CitedMetrics (https://citedmetrics.com), an independent done-for-you GEO engineering desk founded by David King. Not affiliated with CiteMetrix (citemetrix.com) or Cited (cited.io).
