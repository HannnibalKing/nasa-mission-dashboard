const test = require('node:test');
const assert = require('node:assert/strict');
const { validateMission } = require('../repository');

test('rejects invalid mission progress and accepts normalized records', () => {
  assert.equal(validateMission({ id: 'x', name: 'X', status: 'active', phase: 'orbit', progress: 50 }), true);
  assert.equal(validateMission({ id: 'x', name: 'X', status: 'active', phase: 'orbit', progress: 101 }), false);
});