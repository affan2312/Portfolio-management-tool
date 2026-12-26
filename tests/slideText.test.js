import assert from 'node:assert/strict';
import { test } from 'node:test';
import { structure } from '../src/lib/slideText.js';

test('a list becomes bullets', () => {
  const { box } = structure('3 points: revenue up 40%; two new customers; CFO hired');
  assert.equal(box.type, 'bullets');
  assert.equal(box.items.length, 3);
});

test('a metric becomes a key figure', () => {
  const { box } = structure('Key metric: ARR ₹17 Cr, up 3x YoY');
  assert.equal(box.type, 'kpi');
  assert.equal(box.value, '₹17 Cr');
});

test('anything else becomes plain text, and undo is recognised', () => {
  assert.equal(structure('The team moved to a new office').box.type, 'text');
  assert.equal(structure('undo').undo, true);
});
