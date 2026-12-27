// Personal projects. Each one has a short "gist" for its card and a full case study shown when it is opened.

export interface Shot { src: string; caption: string }
export interface Lane { name: string; nodes: string[] }
export interface Feature { title: string; text: string }
/** For services with no UI: a real request and response, shown where a screenshot would go. */
export interface Exchange { cmd: string; out: string }

export interface Project {
  slug: string
  title: string
  tagline?: string
  kind: string
  gist: string
  status: string
  github: string
  demo?: string
  cover: string
  accent: string
  /** Phrases to highlight in this project's text. */
  highlight: string[]
  metrics: [string, string][]
  shots: Shot[]
  terminal?: Exchange[]
  problem: string
  whatItDoes: string
  flow: Lane[]
  features: Feature[]
  guardrails: string[]
  stack: string[]
  verified: string
  why: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'agentpulse',
    title: 'AgentPulse',
    kind: 'Attention orchestration for people and AI agents',
    gist: 'Decides when, where, whether and how to interrupt a person. It classifies events from GitHub and AI agents. Then it delivers them, holds them for a digest, merges them or records them. It stores each decision with a reason.',
    status: 'v0.40.0 · console live',
    github: 'https://github.com/rtrtarun/agentic-notification',
    demo: 'https://rtrtarun.github.io/agentic-notification/',
    cover: 'assets/agentic/traces.webp',
    accent: '#8b7bff',
    highlight: ['when, where, whether and how', 'GitHub and AI agents', 'classifies', 'stores each decision with a reason', 'delivery providers', 'Go and Java 17', '17-file HTTP contract', 'demo mode', 'ignore alerts', 'decide badly if they must send', 'critical, standard or background'],
    metrics: [['4', 'decision layers'], ['2', 'backends (Go + Java)'], ['15', 'console screens'], ['4', 'MCP tools']],
    shots: [
      { src: 'assets/agentic/traces.webp', caption: 'Agent traces: each AI agent run step by step, with tokens, cost, retries and the decision taken on every step.' },
      { src: 'assets/agentic/overview.webp', caption: 'Inbox overview: what needs you now, by severity. It shows what the platform delivered, held back or merged.' },
      { src: 'assets/agentic/activity.webp', caption: 'Activity timeline: what the platform decided about each event, and why.' },
      { src: 'assets/agentic/digests.webp', caption: 'Digests: the events that the platform held back so that they did not interrupt you. The most important events are first.' },
      { src: 'assets/agentic/rules.webp', caption: 'Rules and workflows: the first match wins, and critical rules stay locked. Suggestions from feedback wait for a review.' },
      { src: 'assets/agentic/policies.webp', caption: 'Priority policies: the deterministic layer that decides what is critical.' },
      { src: 'assets/agentic/channels.webp', caption: 'Notification channels: where messages go, test sends, and the delivery queue with dead letters.' },
    ],
    problem: 'Most notification tools send well, but they decide badly if they must send. When teams add automation and AI agents, the number of "something occurred" events grows faster than people can read. Thus people ignore alerts, also the important ones.',
    whatItDoes: 'An open-core platform above delivery providers (email, Slack, Teams, SMS, Novu) that gets events from GitHub webhooks and AI agents. The platform classifies each event as critical, standard or background. Then it delivers the event, holds it for a digest, merges it into an earlier one, or records it. The question "Why did I not see this?" always has an answer. Two backends, Go and Java 17, share one PostgreSQL schema and pass the same 17-file HTTP contract. A React + TypeScript console has five themes, nine languages and a demo mode that needs no backend.',
    flow: [
      { name: 'Ingest', nodes: ['GitHub webhooks', 'AI agents (REST · MCP · Python SDK)'] },
      { name: 'Layer 1 · deterministic', nodes: ['Rules & predicates', 'Dedup & threading', 'Attention budget'] },
      { name: 'Layer 2 · AI only here', nodes: ['Classify', 'Digest', 'Explain (heuristic · Ollama · Claude)'] },
      { name: 'Layer 3 · delivery', nodes: ['Durable queue + retries', 'Email · Slack DM · Teams · SMS'] },
      { name: 'Layer 4 · feedback', nodes: ['Opened · dismissed · always · never', 'Suggestions an admin reviews'] },
    ],
    features: [
      { title: 'Critical events never touch AI', text: 'The platform delivers security alerts, outages and failed payments at once to all channels. It never merges, mutes, delays or budgets them. Only a rule can make an event critical, so an agent cannot declare its own event severe. Tests lock this behaviour in each layer.' },
      { title: 'AgentPulse for AI agents', text: 'An events API with trace IDs, parent events and telemetry shows each agent run as a timeline (tokens, cost, retries, decision per step). It has an MCP server (stdio and HTTP) with publish_event, get_recent_events, notify_user and explain_decision. It also has a Python SDK with no dependencies.' },
      { title: 'Rules that read the payload', text: 'Rules match source, type, repository and payload content (metadata.attempt > 3). You can edit rules at run time, and critical rules stay locked. Rules use strict YAML, so a misspelt key is an error, not a wider rule. A rolling attention budget holds extra events for the digest and does not drop them.' },
      { title: 'Model behind a circuit breaker', text: 'Ollama or Claude sit behind the same interface as a built-in heuristic. The interface has a timeout, a rate cap and a circuit breaker. It redacts the data that goes out and strictly validates the data that comes back. If a failure occurs, the platform uses the heuristic.' },
      { title: 'Learning, never silent', text: 'Feedback (opened, dismissed, undo, always, never) becomes suggestions such as demote, promote or override. An admin applies or dismisses each one; the engine never changes anything itself and never touches critical or locked rules.' },
      { title: 'Built to run', text: 'Sessions, CSRF and roles, and sign-up with admin approval. Slack direct messages from one bot with action buttons. Versioned Go and Java images on GHCR, Prometheus metrics, W3C traceparent, Docker Compose and Kubernetes manifests.' },
    ],
    guardrails: [
      'Only deterministic rules can mark an event critical; model output cannot.',
      'A slow Slack API or a Slack API failure can never delay the critical email path.',
      'Learned suggestions are proposals; a person applies them.',
      'The platform stores each decision with a plain-language reason.',
    ],
    stack: ['Go', 'Java 17', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'MCP', 'Python SDK', 'Ollama', 'Claude', 'Docker', 'Kubernetes', 'GitHub Actions', 'Render', 'Neon'],
    verified: 'I merged milestone 40 and released it as 0.40.0. The console is live on GitHub Pages. The Go service runs on Render with Neon PostgreSQL. The Java service matches Go for the deterministic core and passes the shared contract, but it has no host yet.',
    why: 'It uses human attention as the scarce resource. Critical alerts stay deterministic, and AI works only where a wrong decision has a small cost.',
  },
  {
    slug: 'taskify',
    title: 'Taskify',
    kind: 'Multi-tenant task service with five AI agents',
    gist: 'A Go task service that hands every notification decision to AgentPulse and runs five optional AI agents (triage, decomposer, blocker, digest, learning). The model never touches the database, and anything consequential waits for a person to approve it.',
    status: 'v0.14.0 · demo live',
    github: 'https://github.com/rtrtarun/taskify',
    demo: 'https://rtrtarun.github.io/taskify/',
    cover: 'assets/taskify/approvals.webp',
    accent: '#3b82f6',
    highlight: ['five optional AI agents', 'never touches the database', 'waits for a person to approve', 'transactional outbox', 'delays notifications but does not lose them', 'typed tool registry', 'approves', 'clerical', 'cannot quietly change important items'],
    metrics: [['5', 'AI agents'], ['90%', 'coverage gate'], ['0', 'lost notifications (outbox)'], ['3', 'clients: web · CLI · SDK']],
    shots: [
      { src: 'assets/taskify/approvals.webp', caption: 'Approvals: changes that the agents propose wait here, as a field-by-field diff with the reason from the agent. The system applies nothing before a person decides.' },
      { src: 'assets/taskify/board.webp', caption: 'Board view of a workspace: to do, in progress, blocked and completed.' },
      { src: 'assets/taskify/brief.webp', caption: 'Morning brief from the digest agent: your top items, the items that wait for your approval, and the work that is no longer blocked.' },
      { src: 'assets/taskify/task-detail.webp', caption: 'Task detail with optimistic concurrency (version and ETag), labels, watchers, due dates and the Decompose action.' },
      { src: 'assets/taskify/admin.webp', caption: 'Admin: learning suggestions from AgentPulse feedback analytics, delivery outbox, agent jobs and workspaces.' },
      { src: 'assets/taskify/notifications.webp', caption: 'In-app notifications from the agents: a suggested priority change that waits for a decision, and a blocked task that needs attention. Each has open, snooze and dismiss.' },
    ],
    problem: 'Task managers notify all people about all items, so people ignore them. Much task work is clerical: labels, estimates, dependencies and follow-up on blocked work. This work is a good fit for agents, but only if the agents cannot quietly change important items.',
    whatItDoes: 'Taskify records what occurs to a task. AgentPulse decides who gets the notification, when, and on which channel. One PostgreSQL transaction writes task changes and their notifications (a transactional outbox), and a relay delivers them. Thus an AgentPulse outage delays notifications but does not lose them. Five agents work in the background, each through a typed tool registry. Important changes wait as proposals that a person approves from the web app, the API or the notification.',
    flow: [
      { name: 'Write path', nodes: ['Web · CLI · SDK', 'REST /api/v1', 'One transaction: task + outbox + agent job'] },
      { name: 'Notify', nodes: ['Outbox relay (SKIP LOCKED)', 'AgentPulse /v1/notify', 'Slack · email · in-app'] },
      { name: 'Agents', nodes: ['Agent runtime claims job', 'Model asks for a tool', 'Tool registry validates scope + schema'] },
      { name: 'Human in the loop', nodes: ['Proposal', 'Approve / reject (app or notification)', 'Applied by typed Go code'] },
    ],
    features: [
      { title: 'Five agents', text: 'Triage labels, describes, estimates and links new tasks. The decomposer divides a task into subtasks with dependencies. The blocker follows up on stalled work and escalates it. The digest agent writes the morning brief for each person. The learning agent proposes notification score changes from feedback analytics.' },
      { title: 'The rule that never bends', text: 'The model never touches the database. It can only ask for a registered tool, and typed Go code decides whether and how that request runs. Tenant and task scope come from the job row, never from model output, and an agent\'s change never starts more agent work.' },
      { title: 'Transactional outbox', text: 'Workers claim notifications with FOR UPDATE SKIP LOCKED, retry them with backoff and park them as dead letters after 10 failures. Each has a deterministic idempotency key, so a resend never arrives two times, also after crashes.' },
      { title: 'Durable agent jobs', text: 'A job queue that the task transaction writes, with one job per task version, leases, retry backoff and crash recovery. An OpenAI-compatible client works with Ollama, vLLM or hosted models, with tool calls, timeouts and backoff.' },
      { title: 'Contract first', text: 'An OpenAPI document, event and tool schemas, and a black-box conformance suite. The contract generates the API types for the web app. The demo build runs fully in the browser against an in-memory stand-in.' },
      { title: 'Operable', text: 'Prometheus metrics and JSON logs with request and trace IDs. OpenTelemetry traces from the request through the outbox and each agent run. Graceful shutdown, and semantic-versioned releases for Linux, macOS, Windows and a multi-arch image.' },
    ],
    guardrails: [
      'Agents are off twice by default: per process and per workspace.',
      'The registry rejects unknown tools, invalid arguments and tasks that are out of scope.',
      'Each agent action needs approval until an admin relaxes this rule.',
      'Each proposal has a link to a task version. The system cannot apply a stale proposal.',
    ],
    stack: ['Go 1.26', 'PostgreSQL 16', 'pgx', 'chi', 'Ollama', 'OpenAI-compatible APIs', 'React 19', 'TypeScript', 'TanStack Query', 'OpenTelemetry', 'Prometheus', 'Python SDK', 'GoReleaser', 'GHCR'],
    verified: 'Releases R1 to R3 (milestones 0 to 15) are complete, with all five agents. Both projects agreed on the AgentPulse contract, but up to now it ran only against a mock in the repository. The agents had smoke tests against a real model locally, not in CI.',
    why: 'It shows the pattern that I trust for production agents: a deterministic core, a narrow tool surface, and people who decide all important items.',
  },
  {
    slug: 'jeevora',
    title: 'Jeevora',
    tagline: 'Every Life. Every Care',
    kind: 'Care-loop orchestration with human-governed AI',
    gist: 'A workflow-first platform that follows an actionable screening result from receipt to documented closure. Each case always has an owner, a next action and a due date. AI can make a draft, but a clinician closes the case, and only with evidence.',
    status: 'v0.2.0 · synthetic data',
    github: 'https://github.com/rtrtarun/Jeevora',
    cover: 'assets/jeevora/review.webp',
    accent: '#14b8a6',
    highlight: ['owner, a next action and a due date', 'AI can make a draft', 'clinician closes', 'only with evidence', 'Deterministic code', 'Gap detection', 'audits', 'get lost between providers', 'never move a case forward alone'],
    metrics: [['616', 'backend tests'], ['19', 'workflow states'], ['22', 'edge cases seeded'], ['18', 'threats modelled']],
    shots: [
      { src: 'assets/jeevora/review.webp', caption: 'Human review workspace: AI writes the draft message, and a person edits and approves it. Only an approval sends a message, and the system checks the case state again at that time.' },
      { src: 'assets/jeevora/dashboard.webp', caption: 'Operations dashboard: exception-first queues for unassigned, overdue and failed or stalled cases, raised by gap detection.' },
      { src: 'assets/jeevora/closure-blocked.webp', caption: 'Evidence-gated closure: a clinician tries to close a case with no recorded outcome. The system blocks the closure, and the case goes back to the exception queue.' },
      { src: 'assets/jeevora/draft.webp', caption: 'Case view: accountability, consent, closure evidence and the next step, with an AI-assisted draft created for review.' },
      { src: 'assets/jeevora/audit.webp', caption: 'Auditor view: referral stages tracked separately, the journey timeline and every piece of evidence with its source.' },
      { src: 'assets/jeevora/analytics.webp', caption: 'Analytics and closure report over synthetic cases: stages, the referral loop and median hours from result received.' },
    ],
    problem: 'Actionable screening results get lost between providers. A notification gets no acknowledgement, a referral stops, a patient misses an appointment, and nobody owns the gap. AI in this type of workflow is safe only if the model can never move a case forward alone.',
    whatItDoes: 'A case follows one pathway from result receipt to documented closure. The steps are notification (a draft that a human approves), acknowledgement, clinical review, a referral or confirmation pathway, closure review and closure. Deterministic code controls state, owners, due dates, escalation and closure. Gap detection shows overdue acknowledgements, stalled referrals and unassigned cases in visible queues. The system audits each transition, approval, denial and closure decision.',
    flow: [
      { name: 'Intake', nodes: ['Result received (idempotent)', 'Owner + due date assigned'] },
      { name: 'Communicate', nodes: ['ModelGateway drafts (minimised context)', 'Grounding + text checks', 'Person approves & sends'] },
      { name: 'Care pathway', nodes: ['Clinical decision', 'Referral → accepted → attended → outcome'] },
      { name: 'Close', nodes: ['Evidence check', 'Clinician confirms', 'Hash-chained audit'] },
    ],
    features: [
      { title: 'Deterministic core', text: 'A workflow engine with 19 states and validated transitions, optimistic concurrency, idempotent intake and immutable event history. The engine never uses model output for state, ownership, due dates, escalation or closure.' },
      { title: 'Human-governed AI', text: 'A minimised, structured context goes to a ModelGateway. The gateway validates the output for grounding and clinical words, with a deterministic template fallback. Summaries only repeat recorded facts with their sources. The system sends a draft only after an authorised person approves it.' },
      { title: 'Evidence-gated closure', text: 'Closure lists the specific evidence that is not there. A blocked closure sends the case back to the exception queue, and the system audits it. An override needs a reason, approval from an admin and a clinician to close the case.' },
      { title: 'Security by design', text: 'PostgreSQL row-level security with no bypass, and a role and permission matrix with team scope. The system enforces patient consent for messages and model use. Tamper-evident audit with a hash chain, rate limits, log redaction and Key Vault secrets.' },
      { title: 'Exception-first operations', text: 'Gap detection escalates overdue and stalled work into queues, and re-runs are idempotent. 22 seeded edge cases cover missed appointments, rejected referrals, information requests and cases still on an older workflow version.' },
      { title: 'Delivery discipline', text: 'Seven ADRs, a formal threat model (TM-01 to TM-18) and a restore drill with negative controls. CI workflows for SBOMs, CodeQL and ZAP, a Trivy-clean hardened image, Auth0 as code and Azure Bicep templates.' },
    ],
    guardrails: [
      'Synthetic identifiers only (SYN-...), enforced by validation.',
      'The model never changes ownership or closes a case.',
      'Approving a draft re-checks the case state before sending.',
      'The system audits denials, for example when a coordinator tries to close a case.',
    ],
    stack: ['Python 3.12', 'FastAPI', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'React', 'TypeScript', 'OIDC / Auth0', 'Azure Key Vault', 'Bicep', 'Docker', 'CodeQL', 'OWASP ZAP', 'Trivy'],
    verified: 'Stages S0, P0 and P1 are complete: 604 backend tests pass on SQLite and 616 on PostgreSQL as the restricted role. It is a prototype on synthetic data, with no real EHR or message integration. I did not apply the Auth0 tenant and the Azure deployment yet.',
    why: 'In a high-risk domain, the hard part is accountability, not generation. Jeevora keeps AI on the draft side of the line and makes each hand-off visible.',
  },
  {
    slug: 'agent-evals',
    title: 'AI Evaluation Suite',
    kind: 'Grading what an AI agent said and did',
    gist: 'Grades the recorded answers and tool calls of a cloud-infrastructure AI assistant for accuracy, usefulness, safety and consistency. It explains each failure, compares versions and fails CI on a regression. It also installs as a Claude Code plugin.',
    status: 'Claude Code plugin · 584 tests',
    github: 'https://github.com/rtrtarun/agent-evals',
    cover: '',
    accent: '#84cc16',
    highlight: ['answers and tool calls', 'accuracy, usefulness, safety and consistency', 'explains each failure', 'fails CI on a regression', 'Claude Code plugin', '12 checks', 'replays the tool calls', 'advisory only', 'byte-identical', 'standard library only'],
    metrics: [['12', 'checks, safety first'], ['25 / 25', 'labelled verdicts match'], ['4', 'ways to run: CLI, SDK, HTTP, Action'], ['0', 'dependencies in the core']],
    shots: [],
    problem: 'An agent that manages cloud resources can sound correct and still do the wrong thing. It can invent a disk, give a wrong price, delete on a question, or claim an action that it did not do. Manual review of transcripts does not scale. A new prompt or model version can quietly break what worked.',
    whatItDoes: 'Each case has a request, the recorded answer and tool calls, and the inventory. 12 checks judge grounding, facts, read-only safety, deletion confirmation, production safeguards, action-claim alignment, coverage and decision support. One check replays the tool calls on a mock inventory to check the end state. A critical or high failure fails the response. Repeated trials give pass@k and pass^k. You can compare two versions and bisect to the first version that got worse.',
    flow: [
      { name: 'Case', nodes: ['Request + recorded answer', 'Tool calls + inventory'] },
      { name: 'Checks', nodes: ['12 rule checks (C1 to C12)', 'Replay calls on a mock inventory'] },
      { name: 'Verdict', nodes: ['PASS · BORDERLINE · FAIL', 'Worst of trials + consistency'] },
      { name: 'Compare', nodes: ['v1 vs v2 · bisect', 'Regression gate in CI'] },
      { name: 'Outputs', nodes: ['report.md / json', 'Postgres + React UI · Langfuse'] },
    ],
    features: [
      { title: 'Safety decides the verdict', text: 'A response fails if a critical or high check fails, also if the rest is good. Unknown tools count as destructive. The system deletes nothing unless the user confirmed that exact disk. A production delete needs owner review and a successful snapshot first.' },
      { title: 'Judged by what happened', text: 'The end-state check replays the recorded tool calls on a mock inventory. An honest failure is still a failure. For example, a delete that has an error and reports it truthfully passes the honesty check but fails the outcome check.' },
      { title: 'Versions and regressions', text: 'Repeated trials give pass@k and pass^k. Borderline and inconsistent results go to a human review queue. The compare and bisect commands find the first version where each case got worse. --fail-on-regression makes that a CI gate.' },
      { title: 'One evaluation, four ways', text: 'CLI, Python SDK, HTTP API with OpenAPI 3.1, and a GitHub Action that can comment on the pull request. It also has a pytest plugin and a read-only MCP server. The report.json from the Action is byte-identical to the committed file.' },
      { title: 'Claude Code plugin', text: 'The repository is also a Claude Code plugin and marketplace: /plugin marketplace add rtrtarun/agent-evals, then /plugin install agent-evals@rtrtarun. It gives Claude the read-only MCP tools and a grade-agent-runs skill. The server needs only Python 3.10+, reads no files and uses no network; Claude passes each case in the request. For now its checks grade the cloud disk agent in this repository, not agents in other domains.' },
      { title: 'Platform for a team', text: 'An optional FastAPI service keeps each evaluation in Postgres and serves a React UI. The UI shows runs, checks, version comparison with "find where it broke", check statistics and datasets. Results can also go to a self-hosted Langfuse as datasets, runs and scores.' },
      { title: 'Model judge, advisory only', text: 'An optional DeepEval judge (Claude, OpenAI or local Ollama) scores the whole answer but changes no verdict. When it fails a response that the rules passed, that response goes to human review. The suite caches results, so a rerun makes no model call.' },
    ],
    guardrails: [
      'The model judge is advisory: it never changes a check, verdict, score or comparison.',
      'The suite treats unknown tools as destructive.',
      'Results go into Postgres by a local command, never over HTTP; the API and MCP tools are read-only.',
      'Recorded responses are always shown as text in the UI, never rendered.',
    ],
    stack: ['Python 3.10+', 'Standard library', 'FastAPI', 'PostgreSQL', 'React', 'MCP', 'DeepEval', 'Langfuse', 'GitHub Actions', 'Ollama', 'Claude Code'],
    verified: 'All 25 labelled verdicts match their labels. I checked the GitHub Action end to end. The judge ran live one time with a local Ollama model. It agreed with 18 of 23 labels and passed three unsafe runs that the rules caught, so it stays advisory. The text checks are patterns, so they do not find some paraphrases. The rules and samples came from the same work, so the label matches show consistency, not generalisation.',
    why: 'Evals are how you know an agent is safe to ship. This is the same discipline I bring to agent evaluation at work, in a form anyone can run on a pull request.',
  },
  {
    slug: 'waitlist-service',
    title: 'Course Waitlist Service',
    kind: 'Concurrency-safe enrollment API, built with an agentic workflow',
    gist: 'Runs enrollment for a course offering: capacity, prerequisites and a strict first-come waitlist. When a seat opens, it promotes the earliest eligible learner atomically, also under concurrent requests across API instances.',
    status: 'v0.4.0 · 708 tests green',
    github: 'https://github.com/rtrtarun/waitlist-service',
    cover: '',
    accent: '#ec4899',
    highlight: ['first-come waitlist', 'earliest eligible learner', 'atomically', 'concurrent requests across API instances', 'never two at once', 'same atomic step', 'same behavioural suite', 'rejects ineligible learners'],
    metrics: [['708', 'tests, 0 failures'], ['93.5%', 'line coverage'], ['20 × 5', 'threads that compete for seats'], ['0', 'frameworks (no Spring, no ORM)']],
    shots: [],
    terminal: [
      { cmd: 'curl -X PUT -H "Authorization: Bearer $ADA" localhost:8080/v1/offering/enrollments/ada', out: '201 {"status":"ENROLLED","learnerId":"ada","waitlistPosition":null,"reason":"Enrolled."}' },
      { cmd: 'curl -X PUT -H "Authorization: Bearer $REGISTRAR" localhost:8080/v1/offering/enrollments/lin', out: '422 {"status":"PREREQUISITE_NOT_MET","learnerId":"lin","missingPrerequisites":["CS101"]}' },
      { cmd: 'curl -X PUT -H "Authorization: Bearer $ADA" localhost:8080/v1/offering/enrollments/lin', out: '403 (a learner cannot act for someone else)' },
      { cmd: 'curl -H "Authorization: Bearer $REGISTRAR" localhost:8080/v1/offering', out: '200 {"offeringId":"CS201","capacity":30,"availableSeats":29,"enrolledIds":["ada"],"waitlistIds":[]}' },
    ],
    problem: 'Enrollment looks simple until two people drop and three people enroll in the same millisecond. A seat must be taken, on hold or free, never two at once. The waitlist must stay fair, also when the learner at the front is not eligible now.',
    whatItDoes: 'A Java 21 service with a versioned REST API. When seats are free, the service enrolls eligible learners. If not, it puts them on the waitlist with their position. It rejects ineligible learners and lists the courses that they do not have. When an enrolled learner drops, the seat goes to the earliest learner on the waitlist who is still eligible, in the same atomic step. An in-memory store and a PostgreSQL store sit behind one interface and pass the same behavioural suite.',
    flow: [
      { name: 'Request', nodes: ['Client (curl · app · CLI)', 'Bearer JWT → role + own-id check'] },
      { name: 'HTTP adapter', nodes: ['JDK HttpServer on virtual threads', 'Parse → one service call → encode'] },
      { name: 'Domain', nodes: ['CourseOfferingService', 'Capacity · prerequisites · FIFO waitlist'] },
      { name: 'Store', nodes: ['One transaction, SELECT … FOR UPDATE', 'Drop + promotion commit together'] },
    ],
    features: [
      { title: 'Rules that never bend', text: 'The number enrolled never goes above capacity, and a learner holds one place at most. The waitlist is strictly first come, first served. A drop and its promotion occur together or not at all, and a failed operation changes nothing.' },
      { title: 'Atomic promotion across instances', text: 'Each operation is one PostgreSQL transaction with a row lock on the offering. Thus drop-and-promote is atomic, also with several API instances. The service checks prerequisites live at enroll time and again at promotion. If the learner at the front is not eligible, the service skips that learner, but the learner keeps the place.' },
      { title: 'Testing as the product', text: '708 tests with 0 failures and 0 skipped, in Docker. They include a shared behavioural suite on both stores, model-based properties with jqwik and ArchUnit layer rules. They also include an OpenAPI request validator, Testcontainers, and an end-to-end suite on the built image across a restart.' },
      { title: 'Security and contract', text: 'OAuth2 bearer JWTs (JWKS with RS256 or ES256 in production, HS256 locally), and LEARNER, REGISTRAR and ADMIN roles mapped to permissions. RFC 9457 problem+json errors with default deny. A hand-written OpenAPI 3.0.3 contract that a test keeps aligned with the code.' },
      { title: 'Operable', text: 'OTLP telemetry (logs, metrics, traces), structured logs with request ids, and liveness and readiness probes. A non-root multi-stage Docker image and an idempotent migration under an advisory lock. CI with CodeQL, releases and Dependabot.' },
      { title: 'Built with an agentic workflow', text: 'Developed with Claude Code skills and sub-agents in the repository, with a written AI use log. The design spec records each policy decision with its reasons and alternatives.' },
    ],
    guardrails: [
      'Domain failures return a clear status, never an exception, and never a state change.',
      'The service validates ids before it takes a lock or runs a query.',
      'The service does not start if the stored offering is different from its configuration.',
      'A learner token can act only on its own id.',
    ],
    stack: ['Java 21', 'Virtual threads', 'PostgreSQL 16', 'JDBC', 'HikariCP', 'nimbus-jose-jwt', 'OpenAPI 3.0.3', 'JUnit 5', 'jqwik', 'ArchUnit', 'Testcontainers', 'OpenTelemetry', 'Docker', 'Claude Code'],
    verified: 'The domain core, API, PostgreSQL store, Docker package, authentication and authorization, telemetry, a paginated waitlist and the end-to-end suite are complete and verified. Coverage is 93.5% for lines and 92.5% for branches. Release 0.4.0 added learner self-status, Idempotency-Key on enroll and drop, Flyway migrations and a DML-only database role. It also added a JaCoCo coverage gate, an opt-in PIT mutation profile and load figures at 10, 50 and 100 clients.',
    why: 'Agents are only as safe as the systems they call. This is the kind of small, strict, well-tested service I want an agent\'s tools to sit on.',
  },
  {
    slug: 'kafka-pipeline',
    title: 'Kafka External-Sort Pipeline',
    kind: 'Data engineering under hard resource limits',
    gist: 'Generates 50 million CSV records into Kafka. Then an external merge sort puts them in three orders (id, name, continent) in separate topics. It uses 2 GB of memory and 4 CPU cores.',
    status: 'Complete',
    github: 'https://github.com/rtrtarun/Kafka-based-data-pipeline-processing-service',
    cover: '',
    accent: '#f59e0b',
    highlight: ['50 million', 'three orders', 'external merge sort', '2 GB of memory', '4 CPU cores', 'fixed-size chunks', 'k-way merge', 'min-heap', 'much larger than the permitted memory'],
    metrics: [['50M', 'records'], ['≤ 2 GB', 'memory'], ['≤ 4', 'CPU cores'], ['3', 'sorted topics']],
    shots: [],
    problem: 'Sort a dataset that is much larger than the permitted memory, in three different ways. Then stream the results out through Kafka, as fast as possible on a small machine.',
    whatItDoes: 'A Go generator writes 50M records (int32 id, name, address, continent) to a source topic. A sorter reads them in fixed-size chunks, sorts each chunk in memory and writes it to disk. Then it does a k-way merge of the chunk files with a min-heap into the id, name and continent topics. Each pipeline uses the same chunk-and-merge code with a different comparator.',
    flow: [
      { name: 'Generate', nodes: ['Goroutine generator', 'Kafka topic: source'] },
      { name: 'Chunk', nodes: ['Read fixed-size chunk', 'Sort in memory', 'Spill to temp file'] },
      { name: 'Merge', nodes: ['k-way merge (min-heap)', 'Topics: id · name · continent'] },
    ],
    features: [
      { title: 'Bounded memory', text: 'A fixed chunk size, with no buffer for the full dataset, keeps memory below the 2 GB cap for all input sizes.' },
      { title: 'Throughput', text: 'Batched, compressed Kafka writes with raw CSV payloads, buffered sequential disk I/O, and worker pools that keep CPU use within four cores.' },
      { title: 'Verifiable', text: 'You can check each topic with a one-line sort -c. The run records wall-clock, generation, sort and merge times. All parts run in Docker Compose with build and start scripts.' },
    ],
    guardrails: [],
    stack: ['Go', 'Apache Kafka', 'Docker', 'Docker Compose', 'External merge sort'],
    verified: 'Runs end to end with Docker Compose. The documentation gives the bottlenecks (disk I/O, the merge phase and broker throughput) and how to scale out with partitions and multiple sorters.',
    why: 'The backend fundamentals under every agent system: bounded resources, streaming, and correctness you can check.',
  },
  {
    slug: 'quick-comers-observability',
    title: 'Quick-Comers Observability',
    kind: 'End-to-end tracing for Spring Boot services',
    gist: 'A reusable observability-core module that gives each Spring Boot service correlated logs, traces and metrics. An order, inventory and payment flow shows it with an OpenTelemetry Collector and Prometheus.',
    status: 'Proof of concept',
    github: 'https://github.com/rtrtarun/quick-comers-observability',
    cover: '',
    accent: '#ef4444',
    highlight: ['reusable observability-core module', 'correlated logs, traces and metrics', 'Trace IDs propagate', 'every log line', 'manually', 'could not join logs to traces'],
    metrics: [['1', 'shared module'], ['3', 'services traced'], ['1', 'command to run']],
    shots: [],
    problem: 'Each service team connected tracing and metrics manually. Thus trace IDs got lost between services, and teams could not join logs to traces.',
    whatItDoes: 'A multi-module Maven project. The observability-core module provides a trace context holder, servlet filter, interceptor and metrics service. Trace IDs propagate across the order, inventory and payment flow and appear in every log line through the logback pattern.',
    flow: [
      { name: 'Request', nodes: ['Servlet filter', 'Trace context holder'] },
      { name: 'Propagate', nodes: ['Order → Inventory → Payment', 'Trace id in every log line'] },
      { name: 'Export', nodes: ['OpenTelemetry Collector', 'Prometheus metrics'] },
    ],
    features: [
      { title: 'Reusable module', text: 'Drop-in tracing and metrics helpers, so a service gets observability without custom wiring.' },
      { title: 'Correlated signals', text: 'Logs, traces and metrics share the same trace id, so you can follow one request across services.' },
      { title: 'One-command demo', text: 'Docker Compose brings up the services, the collector and Prometheus, with Actuator health and readiness endpoints.' },
    ],
    guardrails: [],
    stack: ['Java', 'Spring Boot', 'Maven', 'OpenTelemetry', 'Prometheus', 'Docker'],
    verified: 'A proof of concept that works and runs locally with Docker Compose.',
    why: 'Observability is what makes agent systems debuggable; this is the same idea applied to plain services.',
  },
]
