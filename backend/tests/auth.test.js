import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { protect } from '../middlewares/auth.js';

process.env.JWT_SECRET = 'test-secret';

test('lets a valid token through', () => {
  const req = { cookies: { token: jwt.sign({ id: 'user1' }, 'test-secret') } };
  let called = false;

  protect(req, {}, () => { called = true; });

  assert.equal(called, true);
  assert.equal(req.userId, 'user1');
});

test('rejects a missing token', () => {
  let code;
  const res = { status(c) { code = c; return this; }, json() {} };

  protect({ cookies: {} }, res, () => assert.fail('should not continue'));

  assert.equal(code, 401);
});