import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHECKS, COMPANIES, FUNDS } from '../src/data/portfolio.js';
import { num } from '../src/lib/format.js';

const sum = (rows, k) => rows.reduce((t, r) => t + (r[k] || 0), 0);

test('fund totals match the company pages, apart from the one planted gap', () => {
  const gap = (f, k, total) =>
    total -
    sum(
      COMPANIES.filter((c) => c.f === f.id),
      k,
    );
  const [one, two] = FUNDS;
  assert.ok(Math.abs(gap(one, 'committed', one.reportCommitted)) < 0.01);
  assert.ok(Math.abs(gap(one, 'holding', one.reportHolding)) < 0.01);
  assert.ok(Math.abs(gap(two, 'committed', two.reportCommitted) - 0.6) < 0.01);
  assert.ok(Math.abs(gap(two, 'holding', two.reportHolding) - 0.6) < 0.01);
});

test('MOIC equals value over the amount it is based on', () => {
  for (const c of COMPANIES.filter((x) => x.holding != null)) {
    const base = c.deployed ?? c.committed;
    assert.ok(Math.abs(c.holding / base - c.moic) < 0.01, c.name);
  }
});

test('entry price, stake and current price give the holding value', () => {
  for (const c of COMPANIES.filter((x) => x.status.startsWith('Marked'))) {
    assert.ok(Math.abs((num(c.current) * num(c.stake)) / 100 - c.holding) < 0.01, c.name);
  }
});

test('every check points at a real company in each fund it names', () => {
  for (const k of CHECKS)
    for (const f of k.funds)
      assert.ok(
        COMPANIES.some((c) => c.f === f && k.keys.includes(c.key)),
        k.tag,
      );
});
