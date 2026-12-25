#!/usr/bin/env node
/**
 * analysis/verify_telemetry.mjs
 *
 * Independently recomputes every overall, bucket, and engine KPI from
 * snapshots/2026-12-25-day0-prompts.json and verifies 100% parity against
 * snapshots/2026-12-25-day0-scorecard.json, data/dogfood-history.json,
 * and data/dogfood-history.csv.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function round1(n) {
  return Math.round(n * 10) / 10;
}

export function verifyTelemetry() {
  const history = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'data/dogfood-history.json'), 'utf8'),
  );
  const csvLines = fs
    .readFileSync(path.join(REPO_ROOT, 'data/dogfood-history.csv'), 'utf8')
    .trim()
    .split(/\r?\n/);

  assert.ok(Array.isArray(history.entries) && history.entries.length >= 1, 'Expected >= 1 history entry');
  assert.equal(csvLines.length - 1, history.entries.length, 'CSV row count must equal history entry count');

  const csvHeader = csvLines[0].split(',');
  const summary = [];

  for (let idx = 0; idx < history.entries.length; idx += 1) {
    const entry = history.entries[idx];
    const scorecard = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, entry.snapshotFile), 'utf8'));
    const promptsDoc = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, entry.promptsFile), 'utf8'));

    assert.equal(promptsDoc.promptCount, 20, 'Expected 20 fixed prompts');
    assert.equal(promptsDoc.verdictCount, 60, 'Expected 60 verdicts (20 prompts x 3 engines)');
    assert.equal(promptsDoc.verdicts.length, 60);

    const verdicts = promptsDoc.verdicts;
    const brandMentions = verdicts.filter((v) => v.brandMentioned).length;
    const domainCitations = verdicts.filter((v) => v.domainCited).length;
    const thirdPartyEntityCitations = verdicts.filter((v) => v.thirdPartyEntityCited).length;
    const staleMentions = verdicts.reduce((s, v) => s + Number(v.staleLegacyPriceCount || 0), 0);

    assert.equal(brandMentions, scorecard.overall.brandMentions);
    assert.equal(round1((brandMentions / 60) * 100), scorecard.overall.brandMentionRatePct);
    assert.equal(domainCitations, scorecard.overall.domainCitations);
    assert.equal(round1((domainCitations / 60) * 100), scorecard.overall.domainCitationRatePct);
    assert.equal(thirdPartyEntityCitations, scorecard.overall.thirdPartyEntityCitations);
    assert.equal(
      round1((thirdPartyEntityCitations / 60) * 100),
      scorecard.overall.thirdPartyEntityCitationPct,
    );
    assert.equal(staleMentions, scorecard.overall.staleLegacyPriceMentionCount);

    // Bucket parity
    for (const bucket of ['brand_reputation', 'commercial_shortlists', 'research_attribution', 'technical_developer']) {
      const sub = verdicts.filter((v) => v.bucket === bucket);
      assert.equal(sub.length, 15);
      const bm = sub.filter((v) => v.brandMentioned).length;
      const dc = sub.filter((v) => v.domainCited).length;
      assert.equal(bm, scorecard.byBucket[bucket].brandMentions);
      assert.equal(round1((bm / 15) * 100), scorecard.byBucket[bucket].brandMentionRatePct);
      assert.equal(dc, scorecard.byBucket[bucket].domainCitations);
      assert.equal(round1((dc / 15) * 100), scorecard.byBucket[bucket].domainCitationRatePct);
    }

    // Engine parity
    for (const engine of ['perplexity', 'chatgpt', 'google_aio']) {
      const sub = verdicts.filter((v) => v.engine === engine);
      assert.equal(sub.length, 20);
      const dc = sub.filter((v) => v.domainCited).length;
      assert.equal(dc, scorecard.byEngine[engine].domainCitations);
      assert.equal(round1((dc / 20) * 100), scorecard.byEngine[engine].domainCitationRatePct);
    }

    // History JSON == Scorecard parity
    assert.equal(entry.brandMentions, scorecard.overall.brandMentions);
    assert.equal(entry.brandMentionRatePct, scorecard.overall.brandMentionRatePct);
    assert.equal(entry.domainCitationRatePct, scorecard.overall.domainCitationRatePct);
    assert.equal(entry.staleLegacyPriceMentions, scorecard.overall.staleLegacyPriceMentionCount);

    // History CSV == History JSON parity
    const rowVals = csvLines[idx + 1].split(',');
    assert.equal(rowVals.length, csvHeader.length);
    const csvMap = Object.fromEntries(csvHeader.map((k, i) => [k, rowVals[i]]));
    assert.equal(csvMap.run_date, entry.runDate);
    assert.equal(csvMap.label, entry.label);
    assert.equal(Number(csvMap.brand_mention_rate_pct), entry.brandMentionRatePct);
    assert.equal(Number(csvMap.domain_citation_rate_pct), entry.domainCitationRatePct);
    assert.equal(Number(csvMap.stale_legacy_price_mentions), entry.staleLegacyPriceMentions);

    summary.push({
      runDate: entry.runDate,
      label: entry.label,
      brandMentionRatePct: entry.brandMentionRatePct,
      domainCitationRatePct: entry.domainCitationRatePct,
      brandAccuracyScore: entry.brandAccuracyScore,
      staleLegacyPriceMentions: entry.staleLegacyPriceMentions,
    });
  }

  return { ok: true, snapshotsVerified: summary.length, summary };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const res = verifyTelemetry();
  console.log('CitedMetrics Self-Citation Telemetry Verification PASS:', JSON.stringify(res));
}
