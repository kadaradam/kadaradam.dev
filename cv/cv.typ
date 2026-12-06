#set document(title: "Adam Kadar – CV", author: "Adam Kadar", date: none)
#let outdent = 0.55cm
#set page(paper: "a4", margin: (left: 1.5cm + outdent, right: 1.5cm, y: 1.3cm))
#set text(font: "New Computer Modern", size: 11pt, lang: "en")
#set par(justify: false, leading: 0.55em, spacing: 0.75em)
#set list(indent: 0.35cm, body-indent: 0.5em, spacing: 0.7em)

#show heading.where(level: 1): it => block(above: 1.5em, below: 0.8em, pad(left: -outdent)[
  #set text(size: 11.5pt, weight: "regular")
  #smallcaps(it.body)
  #v(-0.75em)
  #line(length: 100%, stroke: 0.5pt)
])

#let role(employer, title, dates: none) = block(above: 1.3em, below: 0.7em)[
  #grid(columns: (1fr, auto), strong(employer), dates)
  #v(-0.45em)
  #emph(title)
]

// The build must fail rather than ship a two-page CV.
#context assert.eq(counter(page).final().first(), 1, message: "cv.typ overflows one page")

#pad(left: -outdent, align(center)[
  #text(size: 24pt, tracking: 0.06em)[#upper[Adam Kadar]] \
  #v(-0.2em)
  #text(size: 12pt)[AI Engineer] \
  #set text(size: 10pt)
  Budapest · #link("mailto:contact@kadaradam.dev")[contact\@kadaradam.dev] ·
  #link("https://kadaradam.dev")[kadaradam.dev] ·
  #link("https://www.linkedin.com/in/kadaradam/")[linkedin.com/in/kadaradam] ·
  #link("https://github.com/kadaradam")[github.com/kadaradam]
  #v(0.1em)
  Eight years of full-stack development, now building LLM agent and retrieval systems end to end on AWS.
])

= Experience

#role("Apex Lab", "AI Engineer", dates: "Mar 2025 – Present")

AI and cloud consultancy. I build for clients mostly alone or in small teams, talk to the client every week and steer delivery day to day with a project manager.

- Core engineer on a live multi-agent platform for contract and project teams, my largest project: AI assistants read a company's contracts and documents, keep memory, and write back tasks, risks and document edits.
- Full stack on it: React UI, API, LangGraph agents on Bedrock AgentCore, Terraform across dev, staging and production.
- Built its contract-obligation tracking (tasks with computed deadlines), prompt-injection scanning for uploaded agent skills, and the security hardening after an audit.
- Wrote most of a document-scoring MVP in five weeks: Claude on Bedrock reads sales documents and scores readiness from 0 to 100.
- Built a hotel-search chat assistant over about 18,000 listings: vector search fed by a Step Functions ingestion pipeline.
- Co-built billing for an EV-charging network: Stripe Connect payouts, automatic invoices, VAT and payment retries.
- Migrated a production legal-AI platform from DynamoDB to Aurora PostgreSQL, and built client prototypes including a document Q&A assistant, alone, in three days.

#role("Betsson Group", "Frontend Developer", dates: "May 2024 – Feb 2025")

- Frontends for multiple brand websites worldwide (Angular, StencilJS).

#role("Digital Thinkers", "Senior Full Stack Developer", dates: "May 2023 – Apr 2024")

- Took over a Danish strategic-planning tool: learned PHP and Laravel to build its API, handled client discussions and the data migration.

#role("Earlier roles", "Full Stack Developer")

- *Freelance*, Dec 2022 – Apr 2023. Designed and built a drag-and-drop story-writing app (React, NestJS).
- *ViddL* and *Cogito Technologies*, in parallel, Jun 2021 – Dec 2022. A parcel notification service (Messenger, email, SMS), a React Native courier app and an e-learning platform.
- *Chamaileon*, Sep 2018 – Jun 2021. REST microservices (Express, MongoDB), a white-labeling SDK and a real-time Vue.js drag-and-drop editor.

= Skills

#set par(hanging-indent: 1em)

*AI:* LangGraph, Bedrock AgentCore, agents and guardrails, Claude, RAG, vector search (OpenSearch, pgvector)

*Cloud:* AWS (Lambda, Step Functions, ECS Fargate, DynamoDB, Aurora PostgreSQL, Cognito), Terraform, CI/CD

*Code:* TypeScript, Python, React, Next.js, Node.js, NestJS, React Native, PostgreSQL, Playwright
