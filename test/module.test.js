const assert = require('node:assert/strict');
const test = require('node:test');

test('resolves registered validators by namespace and name', () => {
  const registry = new (require('..'))({appdir: '/tmp'});
  registry.add('text', 'nonempty', value => Boolean(value));
  assert.equal(registry.get('text', 'nonempty')('value'), true);
  assert.equal(registry.get('missing', 'name'), null);
});
