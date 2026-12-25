import test from 'node:test';
import assert from 'node:assert/strict';
import { createSchema, updateSchema } from '../validators/linkSchemas.js';

const originalUrl = 'https://example.com';

test('accepts a valid URL without an expiry', () => {
  assert.equal(createSchema.safeParse({ originalUrl }).success, true);
});

test('rejects unsafe or invalid URLs', () => {
  for (const bad of ['javascript:alert(1)', 'ftp://example.com', 'hello']) {
    assert.equal(createSchema.safeParse({ originalUrl: bad }).success, false, bad);
  }
});

test('rejects an expiry in the past', () => {
  const result = createSchema.safeParse({ originalUrl, expiresAt: '2000-01-01' });
  assert.equal(result.success, false);
});

test('allows removing an expiry when editing', () => {
  assert.equal(updateSchema.parse({ expiresAt: null }).expiresAt, null);
});