import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-jwk-thumbprint', () => {
  assert.equal(mod.octThumbprint('abc').length, 43);
});
