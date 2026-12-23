const test = require('node:test');
const assert = require('node:assert');
const { run } = require('./nurture');
const status = (...e) => run('x', e).status;

test('an open moves the contact to the next stage', () => assert.equal(run('x', ['open']).stage, 1));
test('an unopened mail is resent once in the same stage', () => {
  const c = run('x', ['ignore']);
  assert.deepEqual([c.stage, c.attempt, c.status], [0, 2, 'nurturing']);
});
test('ignoring both versions rests the contact', () => {
  assert.equal(status('ignore', 'ignore'), 'rest_30_days');
  assert.equal(status('open', 'ignore', 'ignore'), 'rest_30_days');
});
test('the backup mail resets after a stage change', () => assert.equal(run('x', ['ignore', 'open']).attempt, 1));
test('a form at any stage creates a lead', () => {
  for (const before of [[], ['open'], ['open', 'open'], ['ignore']]) assert.equal(status(...before, 'form'), 'LEAD');
});
test('a lead cannot skip to sales qualified', () => {
  const path = ['form', 'marketing_accepts', 'details_ok', 'sales_accepts', 'interested_and_fit'];
  assert.equal(status('form', 'interested_and_fit'), 'LEAD');
  assert.deepEqual(path.map((_, i) => status(...path.slice(0, i + 1))), ['LEAD', 'MAL', 'MQL', 'SAL', 'SQL']);
});
