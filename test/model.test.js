'use strict';

// Model checks that need no network: run with `node --test`.
// The IMPLAN ratios must reproduce the July 2026 run in the Iran War Oil
// Cost Tracker sheet exactly. If someone edits the constants in build.js
// (e.g. after an IMPLAN rerun), update the expected values here from the
// new run's "National Summary" tab.

const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../build.js');

const JULY_INPUT_USD = 184383400000;

test('household factor reproduces $1,005.03 per household (National Summary)', () => {
  const perHousehold = JULY_INPUT_USD * Number(m.HOUSEHOLD_FACTOR);
  assert.equal(perHousehold.toFixed(2), '1005.03');
});

test('GDP factor reproduces $139,283,154,219 value added', () => {
  const gdp = JULY_INPUT_USD * Number(m.GDP_FACTOR);
  assert.ok(Math.abs(gdp - 139283154219) < 1, `got ${gdp}`);
});

test('jobs reproduce 1,018,937 at the IMPLAN run input', () => {
  assert.equal(m.jobsForAnnualSpend(JULY_INPUT_USD), 1018937);
});

test('jobs pace is zero at or below the $58 baseline (floor)', () => {
  assert.equal(m.jobsForAnnualSpend(m.annualIncrementalSpendUsd(58)), 0);
  assert.equal(m.jobsForAnnualSpend(m.annualIncrementalSpendUsd(50)), 0);
});

test('annual spend at current pace matches the tick rate', () => {
  const price = 101.36;
  const annual = m.annualIncrementalSpendUsd(price);
  assert.ok(Math.abs(annual - m.ANNUAL_EXPENDITURE_USD * (price / 58 - 1)) < 1e-3);
});

test('tracker.json carries the new fields as decimal strings', () => {
  const obs = [
    { date: '2026-02-27', price: 71.32 },
    { date: '2026-03-02', price: 77.24 },
  ];
  const { tracker } = m.buildTracker(obs, '2026-03-03T00:00:00.000Z');
  assert.match(tracker.gdp_factor, /^0\.\d{12}$/);
  assert.match(tracker.jobs_at_current_pace, /^\d+$/);
  const keys = Object.keys(tracker);
  assert.deepEqual(keys.slice(-2), ['gdp_factor', 'jobs_at_current_pace']);
});
