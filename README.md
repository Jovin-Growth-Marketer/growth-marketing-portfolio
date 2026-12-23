# Growth marketing automation portfolio

Jovin J, Senior Growth Marketing Specialist (B2B demand generation, marketing automation, SEO).

This repository holds my portfolio website, four case studies, and a small demo of the lead-nurture logic behind one of them. Employers and customers are anonymous, and there is no customer data here.

## Case studies

| Project | Channel | Result |
| --- | --- | --- |
| [A HubSpot workflow that knows when to stop](case-studies/hubspot-workflow.md) | Email, HubSpot | 70 steps, 10 emails; new campaign, no results yet |
| [Three-stage email nurture for ERP buyers](case-studies/email-nurture.md) | Email | About 2 leads a week from SAP campaigns |
| [LinkedIn outreach that qualifies first](case-studies/linkedin-qualification.md) | LinkedIn | Pitch only after confirming ERP and timing |
| [SEO, content and paid social](case-studies/seo-lead-generation.md) | Search, social | About 8 leads a week |

## Run the demo

The demo recreates the nurture rules with made-up contacts. It is not production code from any employer, and it was written with AI assistance.

```bash
node demo/simulate.js     # walk sample contacts through the flow
node --test demo/*.test.js         # check the rules
```

Needs Node.js 20 or later, with nothing to install.

To see the same rules in n8n, import [`n8n/lead-nurture-demo.json`](n8n/lead-nurture-demo.json) and run it. It uses built-in sample contacts and connects to nothing.

## How a lead moves

```mermaid
flowchart LR
  A[Awareness: Mail 1] -->|opened| C[Consideration: Mail 2]
  C -->|opened| D[Decision: Mail 3]
  A -->|not opened| A2[Mail 1.1, new subject]
  A2 -->|opened| C
  A2 -->|not opened| R[Rest 30 days]
  C -->|not opened| C2[Mail 2.1, new subject]
  C2 -->|opened| D
  C2 -->|not opened| R
  D -->|not opened| D2[Mail 3.1, new subject]
  D2 -->|not opened| R
  A & A2 & C & C2 & D & D2 -->|form filled in| L[Lead]
  L -->|marketing accepts| MAL[MAL: marketing accepted]
  MAL -->|details checked| MQL[MQL: marketing qualified]
  MQL -->|sales accepts| SAL[SAL: sales accepted]
  SAL -->|interested and good fit| SQL[SQL: sales qualified]
```

## Contact

jjovin56@gmail.com | [LinkedIn](https://www.linkedin.com/in/jovin-john-digital-marketing/)
