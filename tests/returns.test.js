import assert from 'node:assert/strict';
import { test } from 'node:test';
import { navOf, toDate, xirr } from '../src/lib/returns.js';

const near = (a, b, tol = 0.002) => assert.ok(Math.abs(a - b) < tol, `${a} is not close to ${b}`);

test('money that doubles in one year returns 100%', () => {
  near(
    xirr([
      [toDate('2024-01-01'), -1],
      [toDate('2025-01-01'), 2],
    ]),
    1,
    0.01,
  );
});

test('10% a year for five years', () => {
  near(
    xirr([
      [toDate('2020-01-01'), -100],
      [toDate('2025-01-01'), 100 * 1.1 ** 5],
    ]),
    0.1,
  );
});

test('a follow-on is weighted by when it was paid', () => {
  const early = xirr([
    [toDate('2022-01-01'), -1],
    [toDate('2022-06-01'), -1],
    [toDate('2025-01-01'), 4],
  ]);
  const late = xirr([
    [toDate('2022-01-01'), -1],
    [toDate('2024-06-01'), -1],
    [toDate('2025-01-01'), 4],
  ]);
  assert.ok(late > early);
});

test('a total loss is -100%, and very recent money has no IRR', () => {
  assert.equal(
    xirr([
      [toDate('2022-01-01'), -1],
      [toDate('2025-01-01'), 0],
    ]),
    -1,
  );
  assert.equal(
    xirr([
      [toDate('2025-01-01'), -1],
      [toDate('2025-01-10'), 1],
    ]),
    null,
  );
});

test('money not paid in yet never counts as value', () => {
  assert.equal(navOf({ status: 'Pending deployment', moic: 1, holding: 2.4, disb: 0 }), 0);
  assert.equal(navOf({ status: 'Written off', moic: 0, holding: 0, disb: 1 }), 0);
  assert.equal(navOf({ status: 'Marked up', moic: 3, holding: 6, disb: 2 }), 6);
});
