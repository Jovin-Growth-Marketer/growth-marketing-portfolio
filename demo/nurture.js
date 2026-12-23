// Lead-nurture rules as a small state machine. Demo only, sample data only.
const STAGES = ['awareness', 'consideration', 'decision'];

// Lead -> MAL -> MQL -> SAL -> SQL
const HANDOVER = {
  LEAD: { on: 'marketing_accepts', to: 'MAL' },
  MAL: { on: 'details_ok', to: 'MQL' },
  MQL: { on: 'sales_accepts', to: 'SAL' },
  SAL: { on: 'interested_and_fit', to: 'SQL' },
};

const newContact = (name) => ({ name, status: 'nurturing', stage: 0, attempt: 1 });

// event: open, ignore, form, marketing_accepts, details_ok, sales_accepts, interested_and_fit
function next(c, event) {
  if (c.status === 'nurturing') {
    if (event === 'form') return { ...c, status: 'LEAD' };
    if (event === 'open') {
      return c.stage < STAGES.length - 1
        ? { ...c, stage: c.stage + 1, attempt: 1 }
        : { ...c, status: 'engaged_no_form' };
    }
    if (event === 'ignore') {
      return c.attempt === 1 ? { ...c, attempt: 2 } : { ...c, status: 'rest_30_days' };
    }
  }
  const step = HANDOVER[c.status];
  if (step && step.on === event) return { ...c, status: step.to };
  return c; // an event that does not apply changes nothing
}

const run = (name, events) => events.reduce(next, newContact(name));

module.exports = { STAGES, newContact, next, run };
