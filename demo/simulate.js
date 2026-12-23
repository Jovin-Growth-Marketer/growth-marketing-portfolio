const { STAGES, run } = require('./nurture');

const contacts = [
  ['Sample A', ['open', 'open', 'form', 'marketing_accepts', 'details_ok', 'sales_accepts', 'interested_and_fit']],
  ['Sample B', ['ignore', 'open', 'form', 'marketing_accepts', 'details_ok']],
  ['Sample C', ['ignore', 'ignore']],
  ['Sample D', ['open', 'ignore', 'open', 'open']],
];

console.table(contacts.map(([name, events]) => {
  const c = run(name, events);
  return { contact: name, events: events.join(' > '), 'last stage': STAGES[c.stage], result: c.status };
}));
