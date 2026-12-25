import test from 'node:test';
import assert from 'node:assert/strict';
import Link from '../models/Link.js';

test('status follows the expiry date', () => {
  const status = (expiresAt) => new Link({ expiresAt }).status;

  assert.equal(status(null), 'Active');
  assert.equal(status(new Date(Date.now() + 60_000)), 'Active');
  assert.equal(status(new Date(Date.now() - 60_000)), 'Expired');
});