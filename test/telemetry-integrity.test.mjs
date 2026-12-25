import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { verifyTelemetry } from '../analysis/verify_telemetry.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

test('1. Recomputes all KPIs from 60 prompt verdicts and verifies Scorecard/JSON/CSV parity', () => {
  const res = verifyTelemetry();
  assert.equal(res.ok, true);
  assert.ok(res.snapshotsVerified >= 1);
  assert.equal(res.summary[0].brandMentionRatePct, 23.3);
  assert.equal(res.summary[0].domainCitationRatePct, 21.7);
  assert.equal(res.summary[0].brandAccuracyScore, 54.7);
  assert.equal(res.summary[0].staleLegacyPriceMentions, 33);
});

test('2. CHECKSUMS.sha256 verifies every listed file byte-for-byte', () => {
  const checksumPath = path.join(REPO_ROOT, 'CHECKSUMS.sha256');
  assert.ok(fs.existsSync(checksumPath), 'CHECKSUMS.sha256 must exist');
  const lines = fs
    .readFileSync(checksumPath, 'utf8')
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);
  assert.ok(lines.length >= 6, 'CHECKSUMS.sha256 must cover snapshots, data, charts, and license');

  for (const line of lines) {
    const m = line.match(/^([a-f0-9]{64})  (.+)$/);
    assert.ok(m, `Malformed checksum line: ${line}`);
    const [, expectedHash, relPath] = m;
    const fullPath = path.join(REPO_ROOT, relPath);
    assert.ok(fs.existsSync(fullPath), `Missing file in CHECKSUMS.sha256: ${relPath}`);
    const actualHash = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
    assert.equal(actualHash, expectedHash, `SHA-256 mismatch for ${relPath}`);
  }
});

test('3. Strict public hygiene: zero local home-directory paths, zero literal legacy price, zero em/en-dashes, zero secrets', () => {
  const stalePrice = `${String.fromCharCode(36)}950`;
  const localPathRe = new RegExp('/' + 'Users/', 'i');
  const secretRe = new RegExp(
    '\\b(' +
      [
        'sk-[A-Za-z0-9]{20,}',
        'sk' + '_live_[A-Za-z0-9]{12,}',
        'pplx-[A-Za-z0-9]{20,}',
        'gh' + 'p_[A-Za-z0-9]{20,}',
        'gh' + 'o_[A-Za-z0-9]{20,}',
        're_[A-Za-z0-9]{20,}',
        'vercel_blob_rw_[A-Za-z0-9_-]{10,}',
      ].join('|') +
      ')\\b',
  );

  for (const f of walkFiles(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, f);
    const txt = fs.readFileSync(f, 'utf8');
    assert.equal(localPathRe.test(txt), false, `Local path leak found in ${rel}`);
    assert.equal(txt.includes(stalePrice), false, `Literal legacy price found in ${rel}`);
    assert.equal(/[\u2014\u2013]/.test(txt), false, `Em/en-dash found in ${rel}`);
    assert.equal(secretRe.test(txt), false, `Secret token pattern found in ${rel}`);
  }
});

test('4. Day-0 SVG chart exists with 1200x630 viewBox and zero script tags', () => {
  const svgPath = path.join(REPO_ROOT, 'charts/day0-baseline-2026-12-25.svg');
  assert.ok(fs.existsSync(svgPath), 'charts/day0-baseline-2026-12-25.svg must exist');
  const svg = fs.readFileSync(svgPath, 'utf8');
  assert.ok(svg.includes('viewBox="0 0 1200 630"'));
  assert.equal(/<script\b/i.test(svg), false);
});
