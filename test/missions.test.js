const test = require('node:test');
const assert = require('node:assert/strict');
const { missions } = require('../server');

test('mission records expose dashboard-safe status fields', () => {
	const records = missions();
	assert.ok(records.length > 0);
	assert.ok(records.every(item => item.id && item.name && item.status && item.progress >= 0 && item.progress <= 100));
});
