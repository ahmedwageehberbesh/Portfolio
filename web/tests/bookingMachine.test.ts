import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  bookingReducer,
  HOLD_MS,
  initialState,
  type BookingAction,
} from '../src/components/booking-demo/bookingMachine.ts';

const run = (...actions: BookingAction[]) => actions.reduce(bookingReducer, initialState);
const select: BookingAction = { type: 'select', seat: 7 };
const hold: BookingAction = { type: 'hold', now: 1000 };

test('a hold expires on time and frees the seat', () => {
  const before = run(select, hold, { type: 'tick', now: 1000 + HOLD_MS - 1 });
  assert.equal(before.phase, 'held');
  const after = bookingReducer(before, { type: 'tick', now: 1000 + HOLD_MS });
  assert.equal(after.phase, 'browsing');
  assert.equal(after.notice, 'expired');
  assert.equal(after.noticeSeat, 7);
  assert.ok(!after.taken.includes(7));
});

test('releasing a hold frees the seat', () => {
  const state = run(select, hold, { type: 'release' });
  assert.deepEqual(state, initialState);
});

test('holding a seat someone else took is a conflict and refreshes the map', () => {
  const stale = run(select, { type: 'rival' });
  assert.ok(!stale.taken.includes(7));
  const state = bookingReducer(stale, hold);
  assert.equal(state.notice, 'conflict');
  assert.equal(state.seat, null);
  assert.ok(state.taken.includes(7));
});

test('a rival cannot take a held seat', () => {
  const state = run(select, hold, { type: 'rival' }, { type: 'confirm', now: 2000 });
  assert.equal(state.phase, 'confirmed');
  assert.equal(state.seat, 7);
});

test('confirming needs a hold that is still valid', () => {
  assert.equal(run(select, { type: 'confirm', now: 1 }).phase, 'selected');
  const late = run(select, hold, { type: 'confirm', now: 1000 + HOLD_MS });
  assert.equal(late.notice, 'expired');
});

test('taken seats cannot be selected, and changing seat drops the hold', () => {
  assert.deepEqual(run({ type: 'select', seat: 2 }), initialState);
  const moved = run(select, hold, { type: 'select', seat: 8 });
  assert.equal(moved.phase, 'selected');
  assert.equal(moved.expiresAt, null);
});
