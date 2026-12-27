# A HubSpot workflow that knows when to stop

**Setting:** enterprise AI and ERP consultancy, cloud ERP campaign. Team project.
**Tools:** HubSpot workflows and email.
**Size:** 70 steps, 10 emails (4 consideration, 6 decision), each with one planned resend.
**Status:** new campaign, no results to report yet.

## How it works

1. A contact enrols and is set as a marketing contact.
2. After each email the workflow waits three business days, then checks opens or clicks.
3. Engaged contacts move ahead, sometimes jumping past emails they no longer need.
4. Quiet contacts wait 30 days and get those emails once more.
5. If they still don't respond, they are set as non-marketing and leave the workflow. Contacts who reach the end are also set as non-marketing.

## Shape of one block

![Map of the first section: two emails, a 30 day wait, both resent, then a jump ahead or an exit](../hubspot-map.svg)

```mermaid
flowchart TD
  A[Email 1, wait 3 days] --> B{Opened?}
  B -->|yes| N[Next email]
  B -->|no| C[Email 2, wait 3 days]
  C --> D{Opened?}
  D -->|yes| N
  D -->|no| W[Wait 30 days]
  W --> E[Resend email 1, then email 2]
  E --> F{Either one clicked?}
  F -->|yes| J[Jump ahead]
  F -->|no| X[Set as non-marketing]
```

## The design choice

Every path has an exit. Contacts who don't respond stop receiving email, and the active marketing list stays small.
