// All editable portfolio content. Projects live in projects.ts.
import { PROJECTS } from './projects'

export const PORTFOLIO = {
  "name": "Rongali Tarun",
  "role": "Agentic AI Engineer",
  "tagline": "I build AI agents that are safe to use in production. They have deterministic cores, narrow tool surfaces, evals, observability and a person in the loop for important steps.",
  "about": [
    "I am an AI engineer with 5+ years of experience. I build agentic systems, RAG and LLM platforms on a strong backend base in Python, Go, Java (Spring Boot), Node.js and TypeScript. I work with SQL and NoSQL stores (PostgreSQL, MongoDB, DynamoDB). I deliver event-driven, cloud-native systems on AWS and Azure.",
    "At Vertex, I worked on an agent evaluation platform, the internal agents platform (Vapor) and DB-Agent. I own DB-Agent end to end. Earlier at Vertex, I worked on O-Series: AuthZ custom roles, REST V3 APIs and shared OpenTelemetry/Datadog observability. Before that, I worked with WBD on a digital supply chain platform (with a RAG assistant) and an OTT recommendation engine.",
    "I work across the full SDLC on agent platforms, microservices, event-driven architectures and CI/CD on AWS and Azure. I focus on reliability, evaluation and developer efficiency, work closely with cross-functional teams, and ship clean, testable code in Agile teams. B.Tech, IIT Bhubaneswar (2021)."
  ],
  "resumeUrl": "resume_sde_detailed.pdf",
  "photo": "assets/tarun.jpg",
  "bookCallUrl": "",
  "skillInfo": {
    "Go": {
      "what": "A fast, simple language from Google, popular for backend services and cloud tools.",
      "like": "A sturdy delivery van: no frills, starts quickly and carries a lot."
    },
    "Java": {
      "what": "A long-established, strongly typed language that runs almost anywhere and powers many enterprise systems.",
      "like": "A standard container: you pack it one time, and it fits on all ships."
    },
    "TypeScript": {
      "what": "JavaScript with types, so many mistakes are caught before the code runs.",
      "like": "A spell-checker for code."
    },
    "Node.js": {
      "what": "Runs JavaScript on servers, good at handling many connections at once.",
      "like": "One waiter who never stops at a table and always goes to the next order."
    },
    "Python": {
      "what": "A clear language that people use a lot for scripts, data and AI work.",
      "like": "A Swiss Army knife that is easy to pick up."
    },
    "SQL": {
      "what": "The language that you use to ask relational databases questions and to change their data.",
      "like": "Asking a very organised librarian for exactly the books you need."
    },
    "Spring Boot": {
      "what": "A Java framework that sets up a production-ready web service with very little configuration.",
      "like": "A kitchen that is ready to use: you start to cook, and you do not make the cabinets first."
    },
    "Hibernate": {
      "what": "Maps Java objects to database tables so you rarely write SQL by hand.",
      "like": "A translator between two languages."
    },
    "React": {
      "what": "A library for building user interfaces out of small reusable components.",
      "like": "Building with LEGO bricks, where each brick manages its own piece of the screen."
    },
    "GraphQL": {
      "what": "An API style where the client asks for exactly the fields it needs.",
      "like": "Ordering à la carte instead of a fixed set menu."
    },
    "AWS": {
      "what": "Amazon's cloud platform for servers, storage, queues, databases and more.",
      "like": "You rent power tools for one hour at a time. You do not buy a workshop."
    },
    "Azure": {
      "what": "Microsoft's cloud platform, strong in enterprise and hybrid setups.",
      "like": "A rival workshop with a different layout but the same tools."
    },
    "Terraform": {
      "what": "Describes cloud infrastructure in code, so that people can review it and use it again.",
      "like": "A blueprint that builds the same house every time."
    },
    "Kubernetes": {
      "what": "Runs and heals containers across many machines automatically.",
      "like": "An air-traffic controller for your containers."
    },
    "Docker": {
      "what": "Packages an app and everything it needs into a container that runs the same everywhere.",
      "like": "A lunchbox: the meal arrives exactly as packed, wherever you open it."
    },
    "Redis": {
      "what": "An in-memory data store used for caching and fast lookups.",
      "like": "A note on your monitor: it is faster than a walk to the file cabinet."
    },
    "Maven": {
      "what": "A Java build tool that manages dependencies and packages projects.",
      "like": "A list of parts and an assembly line in one."
    },
    "Microservices": {
      "what": "You divide an application into small services. Each service does one job, and you can deploy each service alone.",
      "like": "A food court of special stalls, not one kitchen that does all the work."
    },
    "Event-driven architecture": {
      "what": "Services react to events (something occurred). They do not call each other directly.",
      "like": "A noticeboard: all interested people read the notice, and the writer does not need to know who they are."
    },
    "Distributed systems": {
      "what": "Software spread across many machines that must work together despite delays and failures.",
      "like": "A relay team where any runner might trip, and the race still has to finish."
    },
    "AI agent development": {
      "what": "Building AI that can plan, call tools and carry out multi-step tasks, not just answer questions.",
      "like": "Hiring an assistant who can do the errand, not just describe it."
    },
    "Agentic workflows": {
      "what": "Pipelines where AI steps decide what to do next, with checks and guardrails around them.",
      "like": "A factory line where some stations think for themselves, supervised by a foreman."
    },
    "Claude": {
      "what": "The AI models from Anthropic. I use them to build and evaluate agents.",
      "like": "A very capable colleague you brief in plain language."
    },
    "Claude Code": {
      "what": "The coding agent from Anthropic. It works in the terminal and in your editor to read, write and test code.",
      "like": "A pair-programmer who can use the keyboard."
    },
    "Kafka": {
      "what": "A durable stream of events that many systems can read independently.",
      "like": "A conveyor belt that keeps every parcel, so each team can rewind and re-read."
    },
    "PostgreSQL": {
      "what": "A reliable open-source relational database with rich SQL features.",
      "like": "A file cabinet in good order that never loses a document."
    },
    "MongoDB": {
      "what": "A document database that stores flexible JSON-like records.",
      "like": "A folder of loose notes where each note can look different."
    },
    "DynamoDB": {
      "what": "AWS's managed key-value database that scales with very low latency.",
      "like": "A coat-check: hand over a ticket and get your item back instantly."
    },
    "OpenTelemetry": {
      "what": "A standard way to collect traces, metrics and logs from software while it runs.",
      "like": "A flight recorder for every request."
    },
    "Datadog": {
      "what": "A monitoring platform that shows metrics, logs and traces in one place.",
      "like": "A control-room dashboard for your whole system."
    },
    "RAG": {
      "what": "Retrieval-augmented generation: the model looks up relevant documents before answering.",
      "like": "An open-book exam, not answers from memory."
    },
    "MCP": {
      "what": "Model Context Protocol, a standard way for AI models to use tools and data sources.",
      "like": "A universal plug that lets any AI connect to any tool."
    },
    "LangGraph": {
      "what": "A framework for building stateful, multi-step agents as graphs of steps.",
      "like": "A flowchart the agent actually follows, with save points."
    },
    "Langfuse": {
      "what": "Traces, scores and cost records for LLM applications.",
      "like": "A flight recorder plus a receipt for every agent run."
    },
    "LLM evaluation": {
      "what": "Measuring how good, safe and consistent a language model's answers are.",
      "like": "Marking a student's answers against an answer key."
    },
    "Ollama": {
      "what": "Runs open-source language models on your own machine, with no cloud account or per-call cost.",
      "like": "You keep a chef in your own kitchen. You do not order food from outside."
    },
    "Golden datasets": {
      "what": "A fixed set of questions and correct answers that a person checked. Each time the AI system changes, it gets a grade against this set.",
      "like": "The answer key a teacher marks every exam against."
    },
    "Regression gates": {
      "what": "Automatic checks in CI that block a change if the AI got worse on cases it used to handle well.",
      "like": "A bouncer who stops a new version at the door if it forgot something the old one knew."
    },
    "Agent tracing": {
      "what": "A record of each step that an AI agent does (its plan, each tool call, tokens, cost and result). You can replay the run and find the errors.",
      "like": "A flight recorder for an AI agent."
    },
    "Prometheus": {
      "what": "Collects numbers from services over time (requests, errors, latency). You can show them on graphs and set alerts on them.",
      "like": "A nurse who measures the pulse of a patient every few seconds and writes it down."
    },
    "Transactional outbox": {
      "what": "Saves a message in the same database transaction as the change. It sends the message later, so a crash cannot lose or duplicate it.",
      "like": "You write a letter and put it in the outbox at the same time. The postman collects it, also if you leave the room."
    },
    "Testcontainers": {
      "what": "Starts real databases and services in temporary Docker containers for tests. Thus the tests use the real system, not a fake.",
      "like": "Rehearsing on the actual stage instead of a chalk outline on the floor."
    },
    "PostgreSQL row-level security": {
      "what": "Rules inside the database that decide which rows each user can see or change, enforced on every query.",
      "like": "A file cabinet that opens only the drawers that you have permission for, for all users."
    }
  },
  "contact": {
    "formUrl": "https://script.google.com/macros/s/AKfycbzuZPIeoTsjyWihqcx-6PS7KgzIl6-d1ajZtAdx9JJ2wFwTl--1AxifYLYEZf911XY/exec",
    "reasons": [
      "Hiring: I have a job opportunity",
      "Project or freelance work",
      "Career guidance",
      "Knowledge sharing",
      "Just saying hi"
    ],
    "role": "Agentic AI Engineer",
    "location": "India",
    "openToWork": true
  },
  "links": {
    "github": "https://github.com/rtrtarun",
    "linkedin": "https://www.linkedin.com/in/rongalitulasiramtarun/",
    "email": "rongalitulasiramtarun@gmail.com",
    "twitter": "",
    "credly": "https://www.credly.com/users/rongali-tulasi-ram-tarun"
  },
  "keywords": [
    "AI Agents",
    "MCP",
    "RAG",
    "LLM Evaluation",
    "LangGraph",
    "Langfuse",
    "Python",
    "Java",
    "Golang",
    "React",
    "Azure",
    "Terraform",
    "Observability"
  ],
  "skills": {
    "Languages": [
      "Python",
      "Java",
      "Go",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "SQL"
    ],
    "Frameworks & Web": [
      "FastAPI",
      "Spring Boot",
      "Hibernate",
      "React",
      "HTMX",
      "Tailwind CSS",
      "OpenAPI",
      "GraphQL",
      "REST APIs",
      "Vite"
    ],
    "Cloud & Infra": [
      "AWS (Lambda, ECS, EKS, EC2, S3, RDS, SQS, SNS, Kinesis, Step Functions, CloudWatch)",
      "Azure",
      "Docker",
      "Terraform",
      "Terragrunt",
      "Pulumi",
      "Kubernetes",
      "Helm"
    ],
    "Data & Messaging": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "DynamoDB",
      "Kafka",
      "Redis",
      "Debezium (CDC)",
      "SQLAlchemy",
      "Flyway",
      "PostgreSQL row-level security"
    ],
    "Observability & CI/CD": [
      "OpenTelemetry",
      "Datadog",
      "Langfuse",
      "AWS CloudWatch",
      "GitHub Actions",
      "Maven",
      "Jenkins",
      "CircleCI",
      "Jira",
      "Prometheus"
    ],
    "Testing": [
      "Unit testing",
      "JUnit",
      "Mockito",
      "Karate",
      "Jest",
      "pytest",
      "Testcontainers",
      "Property-based testing (jqwik)",
      "ArchUnit",
      "Postman",
      "End-to-end testing"
    ],
    "Architecture & Practices": [
      "Microservices",
      "Event-driven architecture",
      "Distributed systems",
      "Agile / Scrum",
      "Transactional outbox",
      "Idempotent APIs",
      "Contract-first design",
      "OAuth2 / OIDC, JWT and RBAC"
    ],
    "AI": [
      "AI agent development",
      "Agentic workflows",
      "LangGraph",
      "deepagents",
      "LangChain",
      "MCP",
      "Human-in-the-loop",
      "Guardrails",
      "RAG",
      "Hybrid retrieval",
      "Reranking",
      "ChromaDB",
      "Prompt engineering",
      "LLM evaluation",
      "LLM-as-a-Judge",
      "DeepEval",
      "Ragas",
      "Golden datasets",
      "Regression gates",
      "Agent tracing",
      "FinOps",
      "Claude",
      "Claude Code",
      "Azure OpenAI",
      "AWS Bedrock",
      "Ollama"
    ]
  },
  "experience": [
    {
      "title": "Application Development Senior Analyst",
      "org": "Accenture",
      "client": "Vertex GCC",
      "team": "O-Series · Tax Determination (Configuration) + AI CoE",
      "location": "",
      "period": "Oct 2025 - Present",
      "summary": "Worked on the configuration side of O-Series tax determination: observability, REST V3 APIs, and later internal AI platform work.",
      "items": [
        {
          "title": "Agent Evals Platform",
          "summary": "I led the architecture and API design. This design moved an AI agent evaluation capability from a prototype that worked toward a production-ready platform.",
          "tags": [
            "Python",
            "FastAPI",
            "GraphQL",
            "PostgreSQL",
            "SQLAlchemy",
            "LLM-as-judge",
            "Azure Key Vault",
            "Mermaid"
          ],
          "details": [],
          "highlights": [
            "Led the architecture and gap analysis across the library, API service and infrastructure.",
            "Automated agent quality checks on pull requests with a DeepEval + Ragas harness and an LLM-as-a-Judge wrapper. The GitHub Actions job has structured JSON parsing that prevents NaN scores, retries, concurrency and result caching.",
            "Benchmarked a frontier model against an open-source model on the same evaluation suite across quality, latency and cost to inform model selection.",
            "Verified every design claim against the code, and recorded 25 conflicts and open decisions.",
            "Found the true root cause of a run-save failure and corrected the team's assumption.",
            "Designed the REST API, the registration flow and the authentication approach.",
            "Sequenced delivery into a critical path with two clear milestones."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Teams built AI agents, but they had no reliable method to prove that the agents worked. An evaluation library and a results service existed. But three design documents described three different systems. Nobody could say what the team built, what was only a plan, or why the service could not save results reliably. Evals did not run automatically, so they could not protect a release."
            },
            {
              "h": "My role",
              "t": "I led the technical analysis and design. I owned two questions. What is the real state of this platform? What is the shortest safe path to production? I worked across the library, the API service and the infrastructure. Thus the answer covered the whole system, not one repository."
            },
            {
              "h": "How I approached it",
              "t": "I used the code as the source of truth. I used the design documents as claims to verify. I divided the capability into seven feature domains: definition, authoring, execution, capture, grading, results and consumption. Then I marked each of the 27 features as implemented, partial, designed-only or conflicting, with evidence. I drew the system as C4 diagrams. Thus engineers, architects and managers could all work from the same picture."
            },
            {
              "h": "What I found",
              "t": "The core evaluation chain worked, but the platform around it did not. There were no evaluations for CI to run and no repeated trials for nondeterministic agents. The API had no authentication, and there was no release gate. I also found the true cause of a persistent failure to save runs. The catalog stored readable IDs, but runs stored content-hash IDs, so the two could never match. The team thought that the cause was a CI step that did not exist, so this changed the fix."
            },
            {
              "h": "What I designed",
              "t": "A REST API of about 24 endpoints so clients no longer need direct database access, with pagination, soft delete and ID validation. A target registration flow with admission checks, kept separate from simple persistence. Bearer-token authentication backed by Azure Key Vault. Then I ordered the work into a critical path with two milestones: one evaluation runs and saves, then evaluations can block a release."
            },
            {
              "h": "Why it matters",
              "t": "The team now has one agreed picture of the platform, a prioritised list of gaps, and a build order that avoids rework. The main output is the clarity to make decisions, which is why the analysis, documents and API plans are the deliverables here. Implementation of the milestones is ongoing."
            }
          ]
        },
        {
          "title": "Vertex Internal Agents Platform",
          "summary": "A platform to deploy, observe, score and A/B test internal AI agents, with the Azure infrastructure for it.",
          "tags": [
            "AI agents",
            "MCP",
            "Langfuse",
            "FinOps",
            "Evals",
            "Terraform",
            "Azure",
            "Kubernetes",
            "GitHub Actions"
          ],
          "details": [
            "I helped to build the internal platform that lets teams deploy and run AI agents at Vertex. Without it, each team must connect its own tools. I scoped the architecture and delivery path. I found ownership, infrastructure and SDK-coupling risks before the implementation started.",
            "Teams configure an agent with a prompt, a schedule and the model that they want. The platform runs the agent and records what occurred, so teams can compare results."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Each team that wanted an AI agent connected its own runtime, its own tool access and its own cost records. Thus there were no shared safety rules, no record of agent actions, and no method to compare agents or models."
            },
            {
              "h": "My role",
              "t": "I scoped the architecture and delivery path. I found ownership, infrastructure and SDK-coupling risks before the implementation started. I built the Azure infrastructure and CI/CD for it. For the wider platform, I was a contributor, not the owner."
            },
            {
              "h": "What the platform does",
              "t": "One async FastAPI service in front of one PostgreSQL database stores agents as signed, immutable, content-hashed versions and runs them in-process on LangGraph and deepagents. It governs every tool call, holds the MCP registry and credential vault, and reports to Langfuse and Datadog."
            },
            {
              "h": "Safety and governance",
              "t": "Three autonomy levels and a policy matrix decide if a tool call runs, stops for a human, or stops with a refusal. Each decision is an audited record. PII redaction, a prompt-injection guard and schema-enforced output are around the model."
            },
            {
              "h": "Tools, cost and quality",
              "t": "An approval-gated MCP registry scans tools for risky behaviour. A sticky selector sends only the top 5 tool schemas per turn to save context. The platform tracks cost per run with cached-token pricing and tenant budgets. A scorecard rates agents against 10 readiness standards."
            },
            {
              "h": "My infrastructure work",
              "t": "Terraform and Terragrunt modules for dev and prod: PostgreSQL, Blob Storage, Cosmos DB, Log Analytics and federated credentials. It also has reusable build, test and security-scan workflows, Helm promotion, and a Key Vault plus External Secrets Operator flow."
            },
            {
              "h": "Honest limits",
              "t": "Agents have no real code-execution sandbox, and budget enforcement is only advisory at this time. I also found deep coupling to an internal SDK. I proposed to remove it or to replace it with a deliberate no-op."
            }
          ],
          "highlights": [
            "Standardised agent deployment: an async FastAPI + PostgreSQL service runs agents in-process on LangGraph and deepagents as HMAC-signed, content-hashed immutable versions with verify-on-read.",
            "Containment: 3 autonomy levels, a 5-class policy matrix (read, publish, write, unknown, destructive), human approve/edit/reject and an audited record for every decision.",
            "Safety: input/output PII redaction, a prompt-injection guard that blocks, forbidden tool parameters and JSON-schema-enforced output.",
            "Approval-gated MCP registry with risk scans in 5 categories: shell, file write, exfiltration, credential access and injection. It has 5 hosted connectors (GitHub, Jira, Confluence, Datadog, Snowflake) and an OpenAPI-to-MCP connector factory.",
            "Context and cost: a sticky selector sends only the top 5 relevant tool schemas per turn. The cost per run uses cached-token pricing, effective-dated model prices, and tenant budgets with a kill switch.",
            "Agent telemetry with Langfuse and FinOps integration, so every run has traces and cost attached.",
            "Scorecard: each agent gets a score against 10 Agent Readiness Standards. The score combines a static score, observed runtime rules and conformance cases (for example, L2 pauses on write). The result sets the trust tier.",
            "Infrastructure: Terraform modules (Blob Storage, Cosmos DB, GitHub federated credentials, Log Analytics, PostgreSQL) wired through Terragrunt for dev and prod.",
            "CI/CD: reusable build, test, security-scan and code-quality workflows, with a Helm chart published to a promotions repo.",
            "Secrets: Key Vault storage for an API bearer token, External Secrets Operator discovery tags, and secure propagation through GitHub Actions.",
            "Found deep coupling to an internal SDK and proposed to remove it or to replace it with a deliberate no-op."
          ]
        },
        {
          "title": "AuthZ Custom Roles Integration",
          "summary": "Event-driven sync of custom roles from AuthZ into the right O-Series environment, with a stable Platform UID.",
          "tags": [
            "Java",
            "Spring",
            "Event-driven",
            "OpenAPI",
            "REST V3",
            "AuthZ"
          ],
          "details": [],
          "story": [
            {
              "h": "The problem",
              "t": "AuthZ became the source of record for custom roles, but O-Series still enforced its own roles. When AuthZ created, changed or deleted a role, the change had to go to the correct O-Series environment. No component did that reliably."
            },
            {
              "h": "What I built",
              "t": "I worked on the event handler that receives custom role events from AuthZ and applies them to O-Series. Create and update use the bulk role upsert. Delete first finds the role and then removes it. I also built the step that reads the environment ID from the event, finds the correct O-Series pod and saves the role there. This step replaced a hard-coded target. I ran the create flow end to end and showed it in a demo, with the new O-Series role ID."
            },
            {
              "h": "A stable identifier",
              "t": "The current role UUID could change when roles moved between environments. Thus it was not possible to use it as an external identifier. I designed a Platform UID that the caller supplies and that the role stores, with a lookup API by Platform UID. The design covered persistence, the V3 role APIs and OpenAPI contract, caching, create, update and delete behaviour, and rules for uniqueness and immutability."
            },
            {
              "h": "Users with only custom roles",
              "t": "Users with only AuthZ custom roles had no rows in the current role tables. Thus, partition-access queries returned no results. I designed a fallback that keeps the current database behaviour first and asks AuthZ only when the database returns nothing. The design included unit, development and regression test scenarios."
            },
            {
              "h": "End-to-end testing",
              "t": "I supported the wider end-to-end tests. They found issues: AuthZ accepted an update, but O-Series continued to show the old name and permissions. AuthZ also accepted role names over 64 characters, but these roles did not get to O-Series. The team fixed several issues, and some scenarios were in retest."
            }
          ],
          "highlights": [
            "Event-driven propagation of custom role create, update and delete from AuthZ to O-Series.",
            "Environment-aware pod resolution instead of a hard-coded target.",
            "Designed a stable Platform UID and dedicated lookup API.",
            "Designed partition-access fallback for users with only custom roles.",
            "Supported end-to-end testing and defect resolution across both systems."
          ]
        },
        {
          "title": "REST V3 API Modernisation",
          "summary": "High-priority V3 APIs in TaxConfigAPI, and a reusable AST-based filter framework for list and search.",
          "tags": [
            "Java",
            "Spring",
            "OpenAPI",
            "JUnit",
            "Karate",
            "AST filtering"
          ],
          "details": [
            "Delivered several high-priority REST V3 APIs in TaxConfigAPI, for example Flex Fields, Tax Mappings and Tax Drivers. The work covered feature development, data model alignment, search improvements, customer and vendor improvements, bug fixes and consistency across entities."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "The older tax configuration APIs had contracts that were not consistent. Each endpoint had its own list and search filter. Thus, each new entity was slower and more risky to add."
            },
            {
              "h": "What I delivered",
              "t": "High-priority V3 APIs in TaxConfigAPI: Flex Fields, Tax Mappings and Tax Drivers. Tax Mappings has create and get-by-ID, reusable resolvers and ID-based customer and vendor caching. Tax Drivers has OpenAPI contracts, a create flow, partition-aware authorisation, uniqueness checks and audit logging."
            },
            {
              "h": "The filtering framework",
              "t": "I proposed and built a reusable AST-based filter layer. The layer parses a filter expression into a tree with AND, OR, nested parentheses, equality, IN and contains. Then it applies the tree in the same way for each entity. You can add NOT and more operators without changes to endpoints. I also told the team about the trade-off between GraphQL and REST filters."
            },
            {
              "h": "Quality",
              "t": "JUnit and Karate suites cover positive and negative scenarios. In review I caught a null-party dereference and a taxpayer-required contract mismatch before release."
            },
            {
              "h": "Why it matters",
              "t": "Future V3 entities can use one shared filter layer with little effort, and the APIs are consistent across entities. I reviewed the work and showed it in sprint discussions."
            }
          ],
          "highlights": [
            "Tax Drivers: OpenAPI contracts and the create flow with partition-aware authorisation, validation, uniqueness checks and audit logging.",
            "Tax Mappings: create and get-by-ID, with reusable resolvers for parties, categories, drivers, impositions, flex fields and filing categories.",
            "Proposed and built a reusable AST-based filter framework for V3 list and search: AND, OR, nested parentheses, equality, IN and contains. It is ready for more operators.",
            "Replaced the filters in each endpoint with one shared layer that future V3 entities can use with little effort. Reviewed and shown in sprint discussions.",
            "Strengthened automation and testing (JUnit and Karate positive and negative scenarios) and caught contract mismatches in review.",
            "Took part in architecture reviews, sprint plans and solution design."
          ]
        },
        {
          "title": "DB-Agent",
          "summary": "Database and repository intelligence platform: schema extraction, code-to-table mapping, grounded hybrid RAG, text-to-SQL and 17 MCP tools. I owned it end to end.",
          "tags": [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "ChromaDB",
            "LangGraph",
            "RAG",
            "MCP",
            "SQLGlot"
          ],
          "details": [
            "DB-Agent helps engineers understand large, unfamiliar databases. It shows how the schema fits together, which code touches which tables, and what a query really does. I owned it end to end: architecture, specs, prototypes, development, test strategy and roadmap."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "When engineers join a large, unfamiliar database, they spend days to learn how the schema fits together. They must find which code touches which tables, and what a change can break. Generic chatbots guess, but this work needed answers with evidence."
            },
            {
              "h": "My role",
              "t": "I own DB-Agent end to end: architecture, specs, prototypes, development, test strategy and roadmap. It is a Python 3.11 and FastAPI service with a React Native client. We removed the earlier Streamlit portal."
            },
            {
              "h": "Architecture",
              "t": "Entry points (FastAPI, MCP, the client) send requests to an orchestrator. The orchestrator routes intent, records a uniform trace and calls separate RAG, SQL, diagram, lineage and code-intelligence engines. The boundaries are strict: RAG never imports SQL, database access is read-only, and MCP output stays protocol-pure."
            },
            {
              "h": "Grounded retrieval",
              "t": "The search uses TF-IDF and ChromaDB vectors on typed chunks. It merges results with Reciprocal Rank Fusion and reranks them with a cross-encoder, in a context budget. Answers use only evidence: the system refuses questions without evidence. Each endpoint-to-table mapping has a confidence score and an evidence reference."
            },
            {
              "h": "Text-to-SQL and safety",
              "t": "A schema linker, synthesizer and validator make SQL with up to 2 self-correction retries. The system never executes the SQL. A sqlglot analyser flags SELECT *, updates and deletes with no WHERE clause, and cartesian joins."
            },
            {
              "h": "Agents and MCP",
              "t": "17 versioned MCP tools: 8 for schema, SQL, diagrams and lineage, and 9 for repository intelligence. There is also an 11-endpoint REST bridge with request-ID tracing, bearer auth and rate limiting. A LangGraph planner/critic path runs over a read-only tool registry. It is behind a flag, it falls back to the deterministic loop if it fails, and a golden-question evaluation harness gates it."
            },
            {
              "h": "Scale",
              "t": "A monorepo of about 30K files needed 6+ GB and hours. Now it takes 284 s at about 250 MB peak. Directory pruning, a 2 MB file cap and an inverted-index linker with a document-frequency filter make this possible."
            },
            {
              "h": "Honest status",
              "t": "Only PostgreSQL has an implementation; MySQL and MSSQL are stubs. Metadata-first filters are in the plan. It is a strong foundation, but it is not yet ready for customers in tax-intelligence scenarios."
            }
          ],
          "highlights": [
            "Modular architecture: schema engine, intelligence engine, SQL analyzer, diagram engine and RAG engine behind an agent orchestrator with intent routing and request tracing.",
            "Decreased monorepo analysis from 6+ GB and hours to 284 s at about 250 MB peak for about 30K files. It uses directory pruning, a 2 MB file cap and an inverted-index linker.",
            "Hybrid retrieval (TF-IDF plus ChromaDB vectors, Reciprocal Rank Fusion, cross-encoder reranking, pluggable embeddings) with a context-window budget. The target is 2 s P95 retrieval. Answers use evidence, with an extractive fallback.",
            "Code intelligence that maps REST endpoints to database tables, with confidence scores and evidence.",
            "PostgreSQL schema extraction into a canonical model, plus ER diagram and lineage graph generation.",
            "SQL analysis that flags anti-patterns, for example SELECT * and no WHERE clause.",
            "17 versioned MCP tools and an 11-endpoint FastAPI bridge with request-ID tracing, bearer auth and rate limiting. Copilot, CI and a React Native client can use it.",
            "Text-to-SQL with schema linking, self-correction from a validator (2 retries), LRU caching and an audit log. The system never executes the SQL that it makes.",
            "LangGraph planner/critic path over a read-only tool registry. It has bounded iterations and a feature flag, and it falls back to the deterministic loop if it fails. A golden-question evaluation harness gates it.",
            "Scaled the repository analysis to monorepos of about 30k files with bounded memory.",
            "Spec-first development with contract validation and test traceability; groundwork for a multi-agent design."
          ]
        },
        {
          "title": "O-Series Observability",
          "summary": "Datadog and OpenTelemetry telemetry library, validated in the cloud.",
          "tags": [
            "Java",
            "OpenTelemetry",
            "Datadog",
            "Maven",
            "Kubernetes"
          ],
          "details": [
            "Started with a full-stack proof of concept for backend services, Kubernetes workloads and browser apps. Then made it into a reusable shared library."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Customer issues in O-Series were slow to triage because logs, metrics and traces were not correlated, and each service instrumented itself differently."
            },
            {
              "h": "What I built",
              "t": "I started with a full-stack proof of concept for backend services, Kubernetes workloads and browser apps. Then I made it into a shared Java telemetry API with a Maven BOM and automated publication. I moved the current OpenTelemetry calls to it."
            },
            {
              "h": "Enrichment",
              "t": "The library adds runtime attributes from system properties or environment variables to each trace. Customer context (pod and partition mapped to a client name) goes into cloud logs through SLF4J MDC. This is off by default. It has no change for On-Prem or On-Demand and no measurable regression."
            },
            {
              "h": "Validation",
              "t": "I validated logs, spans and custom metrics with log-to-trace correlation in Datadog for CDT and a Tax Config bulk update. I showed it to the team in a demo."
            },
            {
              "h": "Targets",
              "t": "The programme aims for 15% lower MTTR, 15% faster issue detection and 50% more custom traces and metrics. These are programme targets, not results I measured myself."
            }
          ],
          "highlights": [
            "Built a shared Java telemetry API, a Maven BOM and automated publication. Moved the current instrumentation to it.",
            "Validated logs, metrics and traces with log-to-trace correlation in a cloud environment, and demoed it to the team.",
            "Added runtime attribute enrichment so system properties or env vars appear on every trace.",
            "Added client-name enrichment to cloud logs via MDC, off by default, with no behaviour change for On-Prem or On-Demand.",
            "Programme targets: 15% lower MTTR, 15% faster issue detection, 50% more custom traces and metrics."
          ]
        }
      ]
    },
    {
      "title": "Application Development Analyst",
      "org": "Accenture",
      "client": "Warner Bros. Discovery (WBD)",
      "team": "Digital Supply Chain Overview",
      "location": "Hyderabad, Telangana",
      "period": "Feb 2024 - Oct 2025",
      "summary": "A discovery and traceability platform for the global media supply chain. It gives one view of the data and events from many systems and destinations. I built event-driven AWS services and monitoring tools for it. I worked across the full SDLC, from requirements to production deployment through CI/CD, in Agile Scrum teams with Jira.",
      "items": [
        {
          "title": "Event-driven Microservices & Integrations",
          "summary": "Serverless and containerised services that connect many applications and improve cross-team observability.",
          "tags": [
            "Node.js",
            "TypeScript",
            "Java",
            "Go",
            "MongoDB",
            "AWS Lambda",
            "AWS SAM",
            "ECS",
            "EC2",
            "S3"
          ],
          "details": [
            "Built and deployed event-driven microservices in Java, Go, Node.js and TypeScript on AWS Lambda (with AWS SAM), ECS and EC2, with MongoDB. They connect multiple applications and improve cross-team observability.",
            "Designed architectures that connect databases and SDS, connected third-party APIs, and wrote custom Node.js scripts to correct and transform data when requirements changed."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "The supply chain data came from many systems and destinations, and each had its own events. Teams had no single view. To fix bad data, they had to write ad hoc scripts."
            },
            {
              "h": "What I built",
              "t": "Event-driven microservices connect those systems. Serverless workflows on Lambda and SAM handle spiky load. ECS or EC2 run the services that must run continuously. I connected third-party APIs and wrote Node.js scripts that correct data to dynamic requirements."
            },
            {
              "h": "Scope",
              "t": "Work ranged from small utilities to large backend API services, always on cloud-native, scalable architecture, with services managed for high availability and operational resilience."
            },
            {
              "h": "How we worked",
              "t": "From requirements to end-to-end development, complex bug fixes, unit tests and production deployment through CI/CD. I did sprint plans and issue tracking in Jira under Scrum."
            }
          ],
          "architecture": {
            "steps": [
              "Source applications and third-party APIs",
              "Events",
              "Lambda (AWS SAM) and ECS or EC2 services",
              "MongoDB",
              "Cross-team observability"
            ],
            "note": "Serverless where load is spiky, containers where services run continuously."
          },
          "highlights": [
            "Improved cross-team observability: events connect many applications.",
            "Contributed to the full SDLC, from requirements to production deployment through CI/CD.",
            "Planned and delivered iteratively in Scrum with Jira."
          ]
        },
        {
          "title": "Data Archiving Pipeline",
          "summary": "Automated archive of historical data from MongoDB to S3.",
          "tags": [
            "AWS Step Functions",
            "S3",
            "MongoDB",
            "Node.js"
          ],
          "details": [
            "Built an automated archive workflow with AWS Step Functions. It moves historical data to S3 and keeps MongoDB collections small."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Historical records increased in MongoDB. They made queries slow, and a manual clean-up took about 20 hours each quarter."
            },
            {
              "h": "What I built",
              "t": "An AWS Step Functions workflow selects old data, writes it to S3 and then removes it from the collections. You can retry and see each step."
            },
            {
              "h": "Result",
              "t": "The workflow removed 1.8 million records from MongoDB collections. The manual work of about 20 hours every three months stopped."
            }
          ],
          "architecture": {
            "steps": [
              "MongoDB collections",
              "Step Functions workflow",
              "Amazon S3 archive",
              "Records removed from MongoDB"
            ],
            "note": "The workflow first archives historical records to S3, then removes them. The collections stay small."
          },
          "highlights": [
            "Removed 1.8 million records from MongoDB collections.",
            "Saves about 20 hours of manual data removal every three months."
          ]
        },
        {
          "title": "Backfilling API",
          "summary": "A reusable API that replaces manual data-correction scripts.",
          "tags": [
            "Node.js",
            "TypeScript",
            "MongoDB",
            "AWS"
          ],
          "details": [
            "Turned one-off data-correction scripts into a reusable backfill API driven by defined requirements."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "When data needed a correction, a person wrote a one-time script, ran it manually and hoped that it was correct. Each time, this cost about 20 hours."
            },
            {
              "h": "What I built",
              "t": "A reusable backfill API in Node.js and TypeScript that uses defined requirements. A correction becomes a request with known inputs, not a new script."
            },
            {
              "h": "Result",
              "t": "It saves about 20 hours each time a backfill is necessary. The process is repeatable, and people can review it."
            }
          ],
          "architecture": {
            "steps": [
              "Backfill request with defined requirements",
              "Reusable API (Node.js, TypeScript)",
              "Transform and correct data",
              "MongoDB"
            ],
            "note": "Replaces one-off correction scripts with a single repeatable entry point."
          },
          "highlights": [
            "Saves about 20 hours of manual effort every time a backfill is needed."
          ]
        },
        {
          "title": "Tags API",
          "summary": "Global, group and individual tags for launches and hypercare.",
          "tags": [
            "AWS ECS",
            "SQS",
            "Lambda",
            "Node.js"
          ],
          "details": [
            "Designed and built the Tags API from scratch. It started on AWS Lambda and moved to ECS with sqs-consumer for reliable queue polling.",
            "You can create and delete tags at global, group and individual level."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "During launches and hypercare, teams needed to mark offerings at global, group and individual level so problem events stood out immediately."
            },
            {
              "h": "What I built",
              "t": "I designed and built the API from the start. It began on AWS Lambda. When Lambda limits did not fit the workload, it moved to ECS with sqs-consumer for reliable queue polling."
            },
            {
              "h": "Result",
              "t": "It helped to find 100% of problem events in real time. Thus the team found and fixed issues faster."
            }
          ],
          "architecture": {
            "steps": [
              "Tag request (global, group or individual)",
              "SQS queue",
              "ECS service with sqs-consumer",
              "Tag added or deleted"
            ],
            "note": "The first version ran on AWS Lambda; it moved to ECS with sqs-consumer for reliable queue polling."
          },
          "highlights": [
            "Helped to find 100% of problem events in real time, for faster issue detection and mitigation."
          ]
        },
        {
          "title": "Audit Connector",
          "summary": "Go service that sends Kafka audit messages to the downstream ecosystem.",
          "tags": [
            "Go",
            "Kafka",
            "Protobuf",
            "AWS ECS",
            "SNS"
          ],
          "details": [
            "A Go application on ECS that consumes audit messages from Kafka Cloud, deserialises the Protobuf payloads to JSON and publishes them to an SNS topic."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Audit messages lived on Kafka as Protobuf, which downstream consumers could not read directly."
            },
            {
              "h": "What I built",
              "t": "A Go service on ECS that consumes from Kafka Cloud, deserialises the Protobuf payloads to JSON and publishes them to an SNS topic."
            },
            {
              "h": "Result",
              "t": "Audit data reaches the downstream ecosystem in a format every consumer can use."
            }
          ],
          "architecture": {
            "steps": [
              "Kafka Cloud",
              "Go service on ECS",
              "Protobuf deserialised to JSON",
              "SNS topic",
              "DISCO ecosystem"
            ],
            "note": "Relays audit messages from Kafka into the downstream ecosystem."
          },
          "highlights": [
            "Protobuf to JSON transformation.",
            "Delivers audit data to the downstream ecosystem."
          ]
        },
        {
          "title": "CDC Service",
          "summary": "Streaming MongoDB changes to Kinesis; Java 17 and Debezium upgrades.",
          "tags": [
            "Java 17",
            "MongoDB",
            "Debezium",
            "AWS Kinesis"
          ],
          "details": [
            "Contributed to the Change Data Capture service that streams real-time MongoDB changes to AWS Kinesis streams."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "The service that streams MongoDB changes to Kinesis ran on an old Java version and an old Debezium release."
            },
            {
              "h": "What I did",
              "t": "I led the upgrade to Java 17 and migrated Debezium to its latest stable version."
            },
            {
              "h": "Result",
              "t": "Better compatibility, security and reliability while real-time change streaming kept working."
            }
          ],
          "architecture": {
            "steps": [
              "MongoDB change stream",
              "Debezium",
              "Java 17 CDC service",
              "AWS Kinesis streams"
            ],
            "note": "Streams real-time data changes to the appropriate Kinesis stream."
          },
          "highlights": [
            "Led the upgrade to Java 17.",
            "Migrated Debezium to its latest stable version for compatibility, security and reliability."
          ]
        },
        {
          "title": "ELS (Executive Live Stream)",
          "summary": "A live view of supply chain status for executives, built with Java, React and MongoDB.",
          "tags": [
            "Java",
            "React",
            "MongoDB"
          ],
          "details": [
            "Worked on ELS (Executive Live Stream), a live view for executives built with Java, React.js and MongoDB."
          ],
          "architecture": {
            "steps": [
              "React.js front end",
              "Java backend",
              "MongoDB"
            ],
            "note": "A three-tier live view for executives."
          },
          "highlights": [
            "Full-stack work across a Java backend, a React.js front end and MongoDB."
          ]
        },
        {
          "title": "Offering Analysis Assistant",
          "summary": "Summaries in conversation that tell why an offering is late.",
          "tags": [
            "LLM",
            "RAG",
            "Prompt engineering"
          ],
          "details": [
            "A natural-language feature that answers questions such as \"Why is video delivery still pending?\". It summarises status at overall, delivery and video-delivery levels.",
            "It analyses blockers, explains status codes, surfaces related tickets and Slack discussions from the knowledge base, and points users to the right team to contact."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Support staff used much time to find why an offering was late. They read status codes, tickets and Slack threads."
            },
            {
              "h": "What I built",
              "t": "My first GenAI feature: a natural-language assistant on AWS Bedrock with RAG over the status dictionary, related tickets and Slack discussions. It answers questions such as \"Why is video delivery still pending?\". It summarises status at overall, delivery and video-delivery levels."
            },
            {
              "h": "Summaries at different levels",
              "t": "Different support groups own different parts of the supply chain, so a person may need only video delivery. The assistant gives summaries at overall, delivery and video-delivery level. It uses text summarisation, prompt engineering and RAG to get current descriptions from the status dictionary."
            },
            {
              "h": "Analysis of what blocks delivery",
              "t": "It also finds what prevents the delivery of an offering. This includes blockers and issues with upstream dependencies, for example open tickets for known problems with workarounds. It tells what a status code and its detail mean. It also explains non-status data and where it comes from."
            },
            {
              "h": "Tickets and who to contact",
              "t": "It shows open tickets for the offering and gets relevant ticket and Slack snippets from the knowledge base. It finds the team or person to contact. The offering summary will become a feature of that larger knowledge base."
            },
            {
              "h": "Result",
              "t": "It explains blockers, recommends fixes and sends users to the correct team. This decreased support investigation time by about 40%."
            }
          ],
          "architecture": {
            "steps": [
              "User question in natural language",
              "Prompt engineering and RAG retrieval",
              "Status dictionary, tickets and Slack",
              "LLM on AWS Bedrock",
              "Summary, blockers, fixes and point of contact"
            ],
            "note": "Retrieval keeps the answer on current status descriptions and discussions."
          },
          "highlights": [
            "Text summarisation and RAG over the status dictionary, tickets and Slack.",
            "Recommends fixes and points of contact.",
            "Reduced support investigation time by about 40%."
          ]
        },
        {
          "title": "Monitoring UI (Go + HTMX)",
          "summary": "Server-side rendered panel that cut API calls and latency.",
          "tags": [
            "Go",
            "HTMX",
            "Tailwind CSS",
            "SAML 2.0",
            "OAuth 2.0"
          ],
          "details": [
            "Redesigned the front-end panel. Server-side Go now queries the database layer directly, with HTMX partial updates, and unnecessary API calls are gone.",
            "Changed the authentication architecture with a new session manager. This fixed critical security flaws and kept SAML 2.0 and OAuth 2.0 compliance."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "The monitoring panel made many API calls for each view. This added latency and backend load."
            },
            {
              "h": "What I built",
              "t": "I redesigned it to query the database layer directly from server-side Go with HTMX partial updates, styled with Tailwind."
            },
            {
              "h": "Security",
              "t": "I replaced the session manager (icza/session to alexedwards/scs). This fixed critical security flaws and kept SAML 2.0 and OAuth 2.0 compliance."
            },
            {
              "h": "Result",
              "t": "Lower backend overhead and latency, and a sounder authentication path."
            }
          ],
          "architecture": {
            "steps": [
              "Browser with HTMX",
              "Go server (session via scs, SAML 2.0 and OAuth 2.0)",
              "Database layer",
              "HTML partial returned to the page"
            ],
            "note": "Server-side Go queries the database directly, so the panel no longer makes extra API calls."
          },
          "highlights": [
            "Lower backend overhead and latency.",
            "Session manager migration for security."
          ]
        }
      ]
    },
    {
      "title": "Application Development Analyst",
      "org": "Accenture",
      "client": "Warner Bros. Discovery (WBD)",
      "team": "Recommendation Engine",
      "location": "Bengaluru",
      "period": "Jan 2022 - Feb 2024",
      "summary": "Built recommendation features for an OTT platform and modernised its infrastructure and CI/CD.",
      "items": [
        {
          "title": "Recommendation Features",
          "summary": "Top 10, RFY, data pinning and hero banners with Amazon Personalize.",
          "tags": [
            "Java",
            "Go",
            "Amazon Personalize",
            "AWS"
          ],
          "details": [
            "Contributed high-impact features to a scalable OTT recommendation engine with Amazon Personalize and an in-house ML platform. The features: Top 10, Recommended For You, YAML-based configuration, data pinning, hero banner and personalised banner pages."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "The OTT app needed personalised rows and curated placements to keep viewers watching."
            },
            {
              "h": "What I built",
              "t": "Top 10, Recommended For You, YAML-based configuration, data pinning and hero banner pages, with Amazon Personalize and an in-house ML platform, in Java and Go."
            },
            {
              "h": "Result",
              "t": "Increased average session time in the app by about 30 minutes."
            }
          ],
          "architecture": {
            "steps": [
              "Viewer in the OTT app",
              "Go microservices on AWS",
              "Amazon Personalize and in-house ML platform",
              "Top 10, RFY, pinned rows and hero banners"
            ],
            "note": "YAML-based configuration controls the rows, and data pinning sets curated placements."
          },
          "highlights": [
            "Increased average session time in the app by 30 minutes."
          ]
        },
        {
          "title": "Platform Modernisation",
          "summary": "ECS to Kubernetes on EKS and CircleCI to GitHub Actions.",
          "tags": [
            "EKS",
            "Kubernetes",
            "GitHub Actions",
            "Pulumi",
            "CircleCI"
          ],
          "details": [
            "Led the move of Go microservices from ECS to Kubernetes on EKS, and from CircleCI to GitHub Actions for CI/CD. Pulumi manages the infrastructure as code.",
            "Contributed across the full SDLC: development, complex bug fixes, unit tests and production deployments through CI/CD."
          ],
          "story": [
            {
              "h": "The problem",
              "t": "Services ran on ECS with CircleCI pipelines. This limited scaling control and made the infrastructure harder to reproduce."
            },
            {
              "h": "What I did",
              "t": "I led the move from ECS to Kubernetes on EKS and from CircleCI to GitHub Actions. Pulumi manages the infrastructure as code. I contributed across the SDLC: development, complex bug fixes, unit tests and production deployments."
            },
            {
              "h": "Result",
              "t": "A microservice platform on EC2, ECS, EKS, S3 and Lambda with repeatable CI/CD."
            }
          ],
          "architecture": {
            "steps": [
              "Code pushed to GitHub",
              "GitHub Actions CI/CD",
              "Container image",
              "Kubernetes on EKS"
            ],
            "note": "Moved from ECS and CircleCI. Pulumi defines the infrastructure as code."
          },
          "highlights": [
            "Microservice architecture in Go on EC2, ECS, EKS, S3 and Lambda, with Pulumi, CircleCI and GitHub."
          ]
        }
      ]
    }
  ],
  "projects": PROJECTS,
  "education": [
    {
      "degree": "Bachelor of Technology (B.Tech)",
      "field": "Mechanical Engineering",
      "school": "Indian Institute of Technology Bhubaneswar",
      "short": "IIT Bhubaneswar",
      "period": "Graduated 2021",
      "location": "Bhubaneswar, Odisha, India"
    }
  ],
  "certifications": [
    {
      "title": "Claude Partner Badge - Claude Code",
      "org": "Anthropic",
      "period": "Oct 2026",
      "about": "Anthropic partner badge for work with Claude Code, the agentic coding tool from Anthropic.",
      "skills": ["Claude Code", "Agentic coding", "MCP", "Prompt engineering"],
      "url": "https://www.credly.com/badges/aaa1eff0-c52e-4f7d-a2b2-dcb985edc647"
    },
    {
      "title": "Add Agents to Gemini Enterprise",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Covers how to add AI agents to a Gemini Enterprise deployment and connect them.",
      "skills": ["Gemini Enterprise", "AI agents", "Google Cloud"],
      "url": "https://www.credly.com/badges/ee7586d6-eee2-49c3-a66b-735a2a19af90"
    },
    {
      "title": "Certified Partner Specialist Gemini Enterprise Deployment",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Partner specialist credential to deploy Gemini Enterprise for an organisation.",
      "skills": ["Gemini Enterprise", "Deployment", "Google Cloud", "Google Workspace"],
      "url": "https://www.credly.com/badges/ef0e03cf-912c-40de-9bd3-df53ded7f45c"
    },
    {
      "title": "Deploy Gemini Enterprise with Workspace Data Sources and Model Armor",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Connect Workspace data sources to Gemini Enterprise and protect them with Model Armor.",
      "skills": ["Gemini Enterprise", "Google Workspace", "Model Armor", "AI security"],
      "url": "https://www.credly.com/badges/e4c0c7ba-2c29-402c-910b-2a67ae8d3a47"
    },
    {
      "title": "Govern Agent Access with Gemini Enterprise Agent Platform",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Controlling who and what AI agents can access on the Gemini Enterprise agent platform.",
      "skills": ["Agent governance", "Access control", "Gemini Enterprise", "Google Cloud"],
      "url": "https://www.credly.com/badges/0269051a-952f-4955-8d63-95ae45c07d58"
    },
    {
      "title": "Accelerate Development with Antigravity",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Using Google Antigravity to speed up software development with AI assistance.",
      "skills": ["Antigravity", "AI-assisted development", "Google Cloud"],
      "url": "https://www.credly.com/badges/b950f47f-9a27-46ed-9bfe-af1add1962cf"
    },
    {
      "title": "Certified Partner Specialist Gemini Enterprise Agent Development",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Partner specialist credential for building custom agents on Gemini Enterprise.",
      "skills": ["Gemini Enterprise", "AI agents", "Agent Development Kit (ADK)", "Google Cloud"],
      "url": "https://www.credly.com/badges/4c75ca61-6b49-4ba1-84ef-ea0a39ed97e3"
    },
    {
      "title": "Deploy an Agent with Agent Development Kit (ADK)",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Build an agent with the Agent Development Kit from Google and deploy it.",
      "skills": ["Agent Development Kit (ADK)", "AI agents", "Deployment", "Google Cloud"],
      "url": "https://www.credly.com/badges/ce3e6899-50ab-4eb1-9c27-fe25856423f7"
    },
    {
      "title": "Evaluate and Improve Agent Development Kit Agents",
      "org": "Google Cloud",
      "period": "Oct 2026",
      "about": "Measure the quality of an ADK agent and improve it step by step.",
      "skills": ["Agent Development Kit (ADK)", "Agent evaluation", "AI agents", "Google Cloud"],
      "url": "https://www.credly.com/badges/bcf6e770-878d-47ae-a3b0-8b92be43fa04"
    },
    {
      "title": "Claude Certified Architect - Foundations",
      "org": "Anthropic",
      "period": "Oct 2026",
      "about": "Anthropic certification on the foundations of application and agent design with Claude.",
      "skills": ["Claude", "LLM application design", "Prompt engineering", "MCP", "AI agents"],
      "url": "https://www.credly.com/badges/83a8a8bd-a020-48cc-bdaf-72f96145a630"
    },
    {
      "title": "Reinvention with Agentic AI",
      "org": "Accenture",
      "period": "Feb 2026",
      "about": "Accenture credential on how to change work and systems with agentic AI.",
      "skills": ["Agentic AI", "Generative AI", "AI strategy"],
      "url": "https://www.credly.com/badges/ebf74f5d-cc3f-4b09-bf71-66183fcdfaef"
    }
  ],
  "devHighlight": {
    "badge": "Software engineering experience",
    "title": "Full-stack and cloud engineering",
    "intro": "The foundation under my AI work. I build scalable, event-driven backends, the pipelines, observability and APIs around them, and the front ends people use to work with them.",
    "points": [
      "Frontend and full-stack: ELS (Executive Live Stream), a live supply-chain view on Java, React.js and MongoDB. A Go + HTMX monitoring UI with Tailwind and server-side partial updates. A React Native client for DB-Agent, and a React + TypeScript front end on Agentic Notification.",
      "Supply Chain Monitoring (WBD): event-driven services on AWS Lambda, ECS and Kinesis, and a Go and HTMX monitoring UI. Also a Go audit connector from Kafka to SNS, and a Java 17 CDC service on Debezium.",
      "Automation that saved real time: MongoDB-to-S3 archive (1.8 million records removed, about 20 hours saved each quarter). Also a reusable backfill API (about 20 hours saved for each backfill).",
      "Tags API: designed from scratch, moved from Lambda to ECS with sqs-consumer, and helped identify 100% of problematic events in real time.",
      "OTT Recommendations (WBD): Top 10, Recommended For You, pinning and hero banners on Amazon Personalize. Average session time increased by 30 minutes. Also the move from ECS to EKS and from CircleCI to GitHub Actions.",
      "Vertex O-Series: event-driven sync of AuthZ custom roles, and REST V3 APIs with a reusable AST-based filter framework. Also a shared OpenTelemetry and Datadog observability library.",
      "Full SDLC in Agile Scrum teams: requirements, development, unit, integration and end-to-end tests, and production deployment through CI/CD."
    ]
  },
  "aiHighlight": {
    "title": "AI engineering",
    "intro": "My current focus. I design the systems around AI agents: how to evaluate, ground, secure and deploy them.",
    "points": [
      "Agent Evals platform: architecture and gap analysis. Also a REST API for runs, datasets, experiments and suites, so evaluation clients do not need direct database access.",
      "DB-Agent (owner): hybrid RAG over database schemas, code-to-table intelligence, SQL analysis and an MCP server with 17 tools, built toward a multi-agent design.",
      "Offering Analysis Assistant: natural-language summaries and RAG that explain what blocks content deliveries and who to contact.",
      "Vertex Internal Agents Platform: deploy agents on schedules with a selected model, MCP and connector access. It has Langfuse telemetry, FinOps and criteria-based scores for A/B tests, on Azure with Terraform and CI/CD.",
      "Personal builds: AgentPulse (attention orchestration with agent traces and an MCP server) and Taskify (five task agents behind a tool registry and human approval). Also Jeevora (human-governed AI in a care workflow) and an AI Evaluation Suite. The suite grades agent answers and tool calls with safety first, and has regression gates in CI.",
      "Certified: Claude Certified Architect, Claude Code partner badge, and Google Cloud Gemini Enterprise and Agent Development Kit credentials."
    ]
  }
}

export type Portfolio = typeof PORTFOLIO
