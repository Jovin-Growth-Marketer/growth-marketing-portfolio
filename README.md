# Growth marketing automation portfolio

Jovin J, Senior Growth Marketing Specialist (B2B demand generation, marketing automation, SEO).

This repository holds my portfolio website, four case studies, and a small demo of the lead-nurture logic behind one of them. Employers and customers are anonymous, and there is no customer data here.

## Case studies

| Project | Channel | Result |
| --- | --- | --- |
| [A HubSpot workflow that knows when to stop](case-studies/hubspot-workflow.md) | Email, HubSpot | 70 steps, 10 emails; new campaign, no results yet |
| [Three-stage email nurture for ERP buyers](case-studies/email-nurture.md) | Email | About 2 leads a week from SAP campaigns |
| [LinkedIn outreach that qualifies first](case-studies/linkedin-qualification.md) | LinkedIn | Pitch only after confirming ERP and timing |
| [SEO and content](case-studies/seo-lead-generation.md) | Search | About 8 leads a week |

## Run the demo

The demo recreates the nurture rules with made-up contacts. It is not production code from any employer, and it was written with AI assistance.

```bash
node demo/simulate.js     # walk sample contacts through the flow
node --test demo/*.test.js         # check the rules
```

Needs Node.js 20 or later, with nothing to install.

To see the same rules in n8n, import [`n8n/lead-nurture-demo.json`](n8n/lead-nurture-demo.json) and run it. It uses built-in sample contacts and connects to nothing.

![n8n editor after a successful run: four sample contacts in, two leads handed over, two kept in nurture](n8n-workflow.png)

## How a lead moves

```mermaid
flowchart TD
  M[Mail for the current stage] --> Q{What happens?}
  Q -->|opened| N[Next stage: awareness, consideration, decision]
  Q -->|not opened| R[Same mail, new subject line]
  R -->|still not opened| W[Rest 30 days]
  Q -->|form filled in| L[Lead]
  L -->|marketing accepts| MAL
  MAL -->|details checked| MQL
  MQL -->|sales accepts| SAL
  SAL -->|interested and good fit| SQL
```

MAL is a marketing accepted lead, MQL a marketing qualified lead, SAL a sales accepted lead and SQL a sales qualified lead.

## Contact

jjovin56@gmail.com | [LinkedIn](https://www.linkedin.com/in/jovin-john-digital-marketing/)
