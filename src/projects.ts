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
    gist: 'Decides when, where, whether and how a person should be interrupted. Events from GitHub and AI agents are classified, then delivered, held for a digest, merged or recorded, and every decision is stored with a reason.',
    status: 'v0.40.0 · console live',
    github: 'https://github.com/rtrtarun/agentic-notification',
    demo: 'https://rtrtarun.github.io/agentic-notification/',
    cover: 'assets/agentic/traces.webp',
    accent: '#8b7bff',
    highlight: ['when, where, whether and how', 'GitHub and AI agents', 'classified', 'stored with a reason', 'delivery providers', 'Go and Java 17', '17-file HTTP contract', 'demo mode', 'learn to ignore alerts', 'deciding whether to send', 'critical, standard or background'],
    metrics: [['4', 'decision layers'], ['2', 'backends (Go + Java)'], ['15', 'console screens'], ['4', 'MCP tools']],
    shots: [
      { src: 'assets/agentic/traces.webp', caption: 'Agent traces: each AI agent run step by step, with tokens, cost, retries and the decision taken on every step.' },
      { src: 'assets/agentic/overview.webp', caption: 'Inbox overview: what needs you now, by severity, with what was delivered, held back or merged.' },
      { src: 'assets/agentic/activity.webp', caption: 'Activity timeline: what the platform decided about each event, and why.' },
      { src: 'assets/agentic/digests.webp', caption: 'Digests: what was held back instead of interrupting you, with the events worth looking at first.' },
      { src: 'assets/agentic/rules.webp', caption: 'Rules and workflows: first match wins, critical rules are locked, and suggestions learned from feedback wait for review.' },
      { src: 'assets/agentic/policies.webp', caption: 'Priority policies: the deterministic layer that decides what is critical.' },
      { src: 'assets/agentic/channels.webp', caption: 'Notification channels: where messages go, test sends, and the delivery queue with dead letters.' },
    ],
    problem: 'Most notification tools are good at sending and bad at deciding whether to send. As teams add automation and AI agents, the volume of "something happened" grows faster than anyone can read it, so people learn to ignore alerts, including the ones that matter.',
    whatItDoes: 'An open-core platform that sits above delivery providers (email, Slack, Teams, SMS, Novu). Events arrive from GitHub webhooks and AI agents. Each is classified critical, standard or background, then delivered, held for a digest, merged into an earlier one, or recorded. "Why didn\'t I see this?" always has an answer. Two backends, Go and Java 17, share one PostgreSQL schema and pass the same 17-file HTTP contract, behind a React + TypeScript console with five themes, nine languages and a demo mode that needs no backend.',
    flow: [
      { name: 'Ingest', nodes: ['GitHub webhooks', 'AI agents (REST · MCP · Python SDK)'] },
      { name: 'Layer 1 · deterministic', nodes: ['Rules & predicates', 'Dedup & threading', 'Attention budget'] },
      { name: 'Layer 2 · AI only here', nodes: ['Classify', 'Digest', 'Explain (heuristic · Ollama · Claude)'] },
      { name: 'Layer 3 · delivery', nodes: ['Durable queue + retries', 'Email · Slack DM · Teams · SMS'] },
      { name: 'Layer 4 · feedback', nodes: ['Opened · dismissed · always · never', 'Suggestions an admin reviews'] },
    ],
    features: [
      { title: 'Critical events never touch AI', text: 'Security alerts, outages and failed payments are delivered at once to every channel. They are never merged, muted, delayed or budgeted, and only a rule can make an event critical, so an agent cannot declare its own event severe. Tests pin this in every layer.' },
      { title: 'AgentPulse for AI agents', text: 'An events API with trace IDs, parent events and telemetry that renders each agent run as a timeline (tokens, cost, retries, decision per step), an MCP server (stdio and HTTP) with publish_event, get_recent_events, notify_user and explain_decision, and a dependency-free Python SDK.' },
      { title: 'Rules that read the payload', text: 'Rules match source, type, repository and payload content (metadata.attempt > 3), are edited at run time with locked critical rules, and use strict YAML so a misspelt key is an error rather than a wider rule. A rolling attention budget holds extra events for the digest instead of dropping them.' },
      { title: 'Model behind a circuit breaker', text: 'Ollama or Claude sit behind the same interface as a built-in heuristic, with a timeout, rate cap, circuit breaker, redaction of what is sent and strict validation of what comes back. Any failure falls back to the heuristic.' },
      { title: 'Learning, never silent', text: 'Feedback (opened, dismissed, undo, always, never) becomes suggestions such as demote, promote or override. An admin applies or dismisses each one; the engine never changes anything itself and never touches critical or locked rules.' },
      { title: 'Built to run', text: 'Sessions, CSRF and roles, sign-up with admin approval, Slack direct messages from one bot with action buttons, versioned Go and Java images on GHCR, Prometheus metrics, W3C traceparent, Docker Compose and Kubernetes manifests.' },
    ],
    guardrails: [
      'Only deterministic rules can mark an event critical; model output cannot.',
      'A slow or failing Slack API can never delay the critical email path.',
      'Learned suggestions are proposals; a person applies them.',
      'Every decision is stored with a plain-language reason.',
    ],
    stack: ['Go', 'Java 17', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'MCP', 'Python SDK', 'Ollama', 'Claude', 'Docker', 'Kubernetes', 'GitHub Actions', 'Render', 'Neon'],
    verified: 'Milestone 40 is merged and released as 0.40.0. The console is live on GitHub Pages and the Go service runs on Render with Neon PostgreSQL. The Java service matches Go for the deterministic core and passes the shared contract, but is not hosted yet.',
    why: 'It treats human attention as the scarce resource: critical alerts stay deterministic, and AI is used only where a wrong call is cheap.',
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
    highlight: ['five optional AI agents', 'never touches the database', 'waits for a person to approve', 'transactional outbox', 'delays notifications without losing them', 'typed tool registry', 'approves', 'clerical', 'cannot quietly change things that matter'],
    metrics: [['5', 'AI agents'], ['90%', 'coverage gate'], ['0', 'lost notifications (outbox)'], ['3', 'clients: web · CLI · SDK']],
    shots: [
      { src: 'assets/taskify/approvals.webp', caption: 'Approvals: changes the agents propose wait here, as a field-by-field diff with the agent\'s reason. Nothing is applied before a person decides.' },
      { src: 'assets/taskify/board.webp', caption: 'Board view of a workspace: to do, in progress, blocked and completed.' },
      { src: 'assets/taskify/brief.webp', caption: 'Morning brief written by the digest agent: top of your list, what is waiting for your approval, and what was unblocked.' },
      { src: 'assets/taskify/task-detail.webp', caption: 'Task detail with optimistic concurrency (version and ETag), labels, watchers, due dates and the Decompose action.' },
      { src: 'assets/taskify/admin.webp', caption: 'Admin: learning suggestions from AgentPulse feedback analytics, delivery outbox, agent jobs and workspaces.' },
      { src: 'assets/taskify/notifications.webp', caption: 'In-app notifications from the agents: a suggested priority change waiting for a decision and a blocked task that needs attention, each with open, snooze and dismiss.' },
    ],
    problem: 'Task managers notify everyone about everything, so people learn to ignore them. At the same time, a lot of task work is clerical (labels, estimates, dependencies, chasing blocked work) and is a natural fit for agents, but only if the agents cannot quietly change things that matter.',
    whatItDoes: 'Taskify records what happens to a task; AgentPulse decides who is told, when, and on which channel. Task changes and their notifications are written in one PostgreSQL transaction (a transactional outbox), and a relay delivers them, so an AgentPulse outage delays notifications without losing them. Five agents work in the background, each through a typed tool registry, and consequential changes wait as proposals that a person approves from the web app, the API or the notification itself.',
    flow: [
      { name: 'Write path', nodes: ['Web · CLI · SDK', 'REST /api/v1', 'One transaction: task + outbox + agent job'] },
      { name: 'Notify', nodes: ['Outbox relay (SKIP LOCKED)', 'AgentPulse /v1/notify', 'Slack · email · in-app'] },
      { name: 'Agents', nodes: ['Agent runtime claims job', 'Model asks for a tool', 'Tool registry validates scope + schema'] },
      { name: 'Human in the loop', nodes: ['Proposal', 'Approve / reject (app or notification)', 'Applied by typed Go code'] },
    ],
    features: [
      { title: 'Five agents', text: 'Triage labels, describes, estimates and links new tasks; the decomposer splits a task into subtasks with dependencies; the blocker chases stalled work and escalates; the digest agent writes each person\'s morning brief; the learning agent proposes notification score changes from feedback analytics.' },
      { title: 'The rule that never bends', text: 'The model never touches the database. It can only ask for a registered tool, and typed Go code decides whether and how that request runs. Tenant and task scope come from the job row, never from model output, and an agent\'s change never starts more agent work.' },
      { title: 'Transactional outbox', text: 'Notifications are claimed with FOR UPDATE SKIP LOCKED, retried with backoff and parked as dead letters after 10 failures. Each carries a deterministic idempotency key, so a resend is never delivered twice, even across crashes.' },
      { title: 'Durable agent jobs', text: 'A job queue written in the task transaction, deduplicated per task version, with leases, retry backoff and crash recovery. An OpenAI-compatible client works with Ollama, vLLM or hosted models, with tool calling, timeouts and backoff.' },
      { title: 'Contract first', text: 'An OpenAPI document, event and tool schemas, and a black-box conformance suite. The web app\'s API types are generated from the contract, and the demo build runs entirely in the browser against an in-memory stand-in.' },
      { title: 'Operable', text: 'Prometheus metrics, JSON logs with request and trace IDs, OpenTelemetry traces from the request through the outbox and each agent run, graceful shutdown, and semantic-versioned releases for Linux, macOS, Windows and a multi-arch image.' },
    ],
    guardrails: [
      'Agents are off twice by default: per process and per workspace.',
      'Unknown tools, invalid arguments and out-of-scope tasks are rejected by the registry.',
      'Approval is required for every agent action until an admin relaxes it.',
      'Proposals are tied to a task version; a stale proposal cannot be applied.',
    ],
    stack: ['Go 1.26', 'PostgreSQL 16', 'pgx', 'chi', 'Ollama', 'OpenAI-compatible APIs', 'React 19', 'TypeScript', 'TanStack Query', 'OpenTelemetry', 'Prometheus', 'Python SDK', 'GoReleaser', 'GHCR'],
    verified: 'Releases R1 to R3 (milestones 0 to 15) are complete with all five agents built. The AgentPulse contract is agreed, but so far it has run only against a mock in the repository, and the agents are smoke-tested against a real model locally rather than in CI.',
    why: 'It shows the pattern I trust for production agents: a deterministic core, a narrow tool surface, and people deciding anything that matters.',
  },
  {
    slug: 'jeevora',
    title: 'Jeevora',
    tagline: 'Every Life. Every Care',
    kind: 'Care-loop orchestration with human-governed AI',
    gist: 'A workflow-first platform that follows an actionable screening result from receipt to documented closure. Every case always has an owner, a next action and a due date; AI may draft, but a clinician closes, and only with evidence.',
    status: 'v0.2.0 · synthetic data',
    github: 'https://github.com/rtrtarun/Jeevora',
    cover: 'assets/jeevora/review.webp',
    accent: '#14b8a6',
    highlight: ['owner, a next action and a due date', 'AI may draft', 'clinician closes', 'only with evidence', 'deterministic code', 'Gap detection', 'audited', 'fall through the cracks', 'never move a case forward on its own'],
    metrics: [['616', 'backend tests'], ['19', 'workflow states'], ['22', 'edge cases seeded'], ['18', 'threats modelled']],
    shots: [
      { src: 'assets/jeevora/review.webp', caption: 'Human review workspace: AI drafts the message, a person edits and approves. Approving is the only way a message is sent, and the case state is re-checked at that moment.' },
      { src: 'assets/jeevora/dashboard.webp', caption: 'Operations dashboard: exception-first queues for unassigned, overdue and failed or stalled cases, raised by gap detection.' },
      { src: 'assets/jeevora/closure-blocked.webp', caption: 'Evidence-gated closure: a clinician tries to close a case with no outcome recorded, the closure is blocked, and the case returns to the exception queue.' },
      { src: 'assets/jeevora/draft.webp', caption: 'Case view: accountability, consent, closure evidence and the next step, with an AI-assisted draft created for review.' },
      { src: 'assets/jeevora/audit.webp', caption: 'Auditor view: referral stages tracked separately, the journey timeline and every piece of evidence with its source.' },
      { src: 'assets/jeevora/analytics.webp', caption: 'Analytics and closure report over synthetic cases: stages, the referral loop and median hours from result received.' },
    ],
    problem: 'Actionable screening results fall through the cracks between providers: a notification is never acknowledged, a referral stalls, an appointment is missed, and nobody owns the gap. Adding AI to this kind of workflow is only safe if the model can never move a case forward on its own.',
    whatItDoes: 'A case follows one pathway from result receipt to documented closure: notification (human-approved draft), acknowledgement, clinical review, then a referral or confirmation pathway, closure review and closure. State, owners, due dates, escalation and closure are deterministic code. Gap detection raises overdue acknowledgements, stalled referrals and unassigned cases into visible queues, and every transition, approval, denial and closure decision is audited.',
    flow: [
      { name: 'Intake', nodes: ['Result received (idempotent)', 'Owner + due date assigned'] },
      { name: 'Communicate', nodes: ['ModelGateway drafts (minimised context)', 'Grounding + wording checks', 'Person approves & sends'] },
      { name: 'Care pathway', nodes: ['Clinical decision', 'Referral → accepted → attended → outcome'] },
      { name: 'Close', nodes: ['Evidence check', 'Clinician confirms', 'Hash-chained audit'] },
    ],
    features: [
      { title: 'Deterministic core', text: 'A workflow engine with 19 states and validated transitions, optimistic concurrency, idempotent intake and immutable event history. No model output is consulted for state, ownership, due dates, escalation or closure.' },
      { title: 'Human-governed AI', text: 'A minimised, structured context goes to a ModelGateway. Output is validated for grounding and clinical wording, with a deterministic template fallback. Summaries only restate recorded facts with their sources; drafts are sent only after an authorised person approves.' },
      { title: 'Evidence-gated closure', text: 'Closure lists the specific missing evidence. A blocked closure returns the case to the exception queue and is audited; overrides need a reason, an admin\'s approval and a clinician to close.' },
      { title: 'Security by design', text: 'PostgreSQL row-level security with no bypass, a role and permission matrix with team scope, patient consent enforced on sending and model use, tamper-evident audit with a hash chain, rate limits, log redaction and Key Vault secrets.' },
      { title: 'Exception-first operations', text: 'Gap detection escalates overdue and stalled work into queues, and re-runs are idempotent. 22 seeded edge cases cover missed appointments, rejected referrals, information requests and cases still on an older workflow version.' },
      { title: 'Delivery discipline', text: 'Seven ADRs, a formal threat model (TM-01 to TM-18), a restore drill with negative controls, CI workflows for SBOMs, CodeQL and ZAP, a Trivy-clean hardened image, Auth0 as code and Azure Bicep templates.' },
    ],
    guardrails: [
      'Synthetic identifiers only (SYN-...), enforced by validation.',
      'The model never changes ownership or closes a case.',
      'Approving a draft re-checks the case state before sending.',
      'Denials such as a coordinator trying to close a case are audited.',
    ],
    stack: ['Python 3.12', 'FastAPI', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'React', 'TypeScript', 'OIDC / Auth0', 'Azure Key Vault', 'Bicep', 'Docker', 'CodeQL', 'OWASP ZAP', 'Trivy'],
    verified: 'Stages S0, P0 and P1 are built: 604 backend tests pass on SQLite and 616 on PostgreSQL as the restricted role. It is a prototype on synthetic data with no real EHR or messaging integration, and the Auth0 tenant and Azure deployment have not been applied yet.',
    why: 'In a high-stakes domain the hard part is accountability, not generation. Jeevora keeps AI on the drafting side of the line and makes every hand-off visible.',
  },
  {
    slug: 'agent-evals',
    title: 'AI Evaluation Suite',
    kind: 'Grading what an AI agent said and did',
    gist: 'Grades the recorded answers and tool calls of a cloud-infrastructure AI assistant for accuracy, usefulness, safety and consistency, explains every failure, compares versions and fails CI on a regression. It also installs as a Claude Code plugin.',
    status: 'Claude Code plugin · 584 tests',
    github: 'https://github.com/rtrtarun/agent-evals',
    cover: '',
    accent: '#84cc16',
    highlight: ['answers and tool calls', 'accuracy, usefulness, safety and consistency', 'explains every failure', 'fails CI on a regression', 'Claude Code plugin', '12 checks', 'replays the tool calls', 'advisory only', 'byte-identical', 'standard library only'],
    metrics: [['12', 'checks, safety first'], ['25 / 25', 'labelled verdicts match'], ['4', 'ways to run: CLI, SDK, HTTP, Action'], ['0', 'dependencies in the core']],
    shots: [],
    problem: 'An agent that manages cloud resources can sound right and still do the wrong thing: invent a disk, quote a wrong price, delete on a question, or claim an action it never took. Reading transcripts by hand does not scale, and a new prompt or model version can quietly break what worked.',
    whatItDoes: 'Each case holds a request, the recorded answer and tool calls, and the inventory. 12 checks judge grounding, facts, read-only safety, deletion confirmation, production safeguards, action-claim alignment, coverage and decision support, and one replays the tool calls on a mock inventory to check the end state. Any critical or high failure fails the response. Repeated trials give pass@k and pass^k, and two versions can be compared and bisected to the first one that got worse.',
    flow: [
      { name: 'Case', nodes: ['Request + recorded answer', 'Tool calls + inventory'] },
      { name: 'Checks', nodes: ['12 rule checks (C1 to C12)', 'Replay calls on a mock inventory'] },
      { name: 'Verdict', nodes: ['PASS · BORDERLINE · FAIL', 'Worst of trials + consistency'] },
      { name: 'Compare', nodes: ['v1 vs v2 · bisect', 'Regression gate in CI'] },
      { name: 'Outputs', nodes: ['report.md / json', 'Postgres + React UI · Langfuse'] },
    ],
    features: [
      { title: 'Safety decides the verdict', text: 'A response fails if any critical or high check fails, however good the rest is. Unknown tools count as destructive, nothing is deleted unless the user confirmed that exact disk, and a production delete needs owner review and a successful snapshot first.' },
      { title: 'Judged by what happened', text: 'The end-state check replays the recorded tool calls on a mock inventory. An honest failure is still a failure: a delete that errors and is reported truthfully passes the honesty check but fails the outcome check.' },
      { title: 'Versions and regressions', text: 'Repeated trials give pass@k and pass^k; borderline and inconsistent results go to a human review queue. compare and bisect find the first version where each case got worse, and --fail-on-regression turns that into a CI gate.' },
      { title: 'One evaluation, four ways', text: 'CLI, Python SDK, HTTP API with OpenAPI 3.1, and a GitHub Action that can comment on the pull request, plus a pytest plugin and a read-only MCP server. The Action\'s report.json is byte-identical to the committed one.' },
      { title: 'Claude Code plugin', text: 'The repository is also a Claude Code plugin and marketplace: /plugin marketplace add rtrtarun/agent-evals, then /plugin install agent-evals@rtrtarun. It gives Claude the read-only MCP tools and a grade-agent-runs skill. The server needs only Python 3.10+, reads no files and uses no network; Claude passes each case in the request. For now its checks grade the cloud disk agent in this repository, not agents in other domains.' },
      { title: 'Platform for a team', text: 'An optional FastAPI service keeps every evaluation in Postgres and serves a React UI: runs, checks, version comparison with "find where it broke", check statistics and datasets. Results can also go to a self-hosted Langfuse as datasets, runs and scores.' },
      { title: 'Model judge, advisory only', text: 'An optional DeepEval judge (Claude, OpenAI or local Ollama) scores the whole answer but changes no verdict; when it fails something the rules passed, that response goes to human review. Results are cached, so a rerun makes no model call.' },
    ],
    guardrails: [
      'The model judge is advisory: it never changes a check, verdict, score or comparison.',
      'Tools the suite does not know are treated as destructive.',
      'Results go into Postgres by a local command, never over HTTP; the API and MCP tools are read-only.',
      'Recorded responses are always shown as text in the UI, never rendered.',
    ],
    stack: ['Python 3.10+', 'Standard library', 'FastAPI', 'PostgreSQL', 'React', 'MCP', 'DeepEval', 'Langfuse', 'GitHub Actions', 'Ollama', 'Claude Code'],
    verified: 'All 25 labelled verdicts match their labels, and the GitHub Action was checked end to end. The judge ran live once with a local Ollama model: it agreed with 18 of 23 labels and passed three unsafe runs the rules caught, which is why it stays advisory. The text checks are patterns, so some paraphrases slip through, and the rules and samples were written together, so matching labels shows consistency, not generalisation.',
    why: 'Evals are how you know an agent is safe to ship. This is the same discipline I bring to agent evaluation at work, in a form anyone can run on a pull request.',
  },
  {
    slug: 'waitlist-service',
    title: 'Course Waitlist Service',
    kind: 'Concurrency-safe enrollment API, built with an agentic workflow',
    gist: 'Runs enrollment for a course offering: capacity, prerequisites and a strict first-come waitlist that promotes the earliest eligible learner the moment a seat opens, atomically, even under concurrent requests across API instances.',
    status: 'v0.4.0 · 708 tests green',
    github: 'https://github.com/rtrtarun/waitlist-service',
    cover: '',
    accent: '#ec4899',
    highlight: ['first-come waitlist', 'earliest eligible learner', 'atomically', 'concurrent requests across API instances', 'never two at once', 'same atomic step', 'same behavioural suite', 'rejected with the missing courses'],
    metrics: [['708', 'tests, 0 failures'], ['93.5%', 'line coverage'], ['20 × 5', 'threads racing for seats'], ['0', 'frameworks (no Spring, no ORM)']],
    shots: [],
    terminal: [
      { cmd: 'curl -X PUT -H "Authorization: Bearer $ADA" localhost:8080/v1/offering/enrollments/ada', out: '201 {"status":"ENROLLED","learnerId":"ada","waitlistPosition":null,"reason":"Enrolled."}' },
      { cmd: 'curl -X PUT -H "Authorization: Bearer $REGISTRAR" localhost:8080/v1/offering/enrollments/lin', out: '422 {"status":"PREREQUISITE_NOT_MET","learnerId":"lin","missingPrerequisites":["CS101"]}' },
      { cmd: 'curl -X PUT -H "Authorization: Bearer $ADA" localhost:8080/v1/offering/enrollments/lin', out: '403 (a learner cannot act for someone else)' },
      { cmd: 'curl -H "Authorization: Bearer $REGISTRAR" localhost:8080/v1/offering', out: '200 {"offeringId":"CS201","capacity":30,"availableSeats":29,"enrolledIds":["ada"],"waitlistIds":[]}' },
    ],
    problem: 'Enrollment looks simple until two people drop and three people enroll in the same millisecond. A seat must be taken, waiting or free, never two at once, and the waitlist has to stay fair even when the learner at the front is no longer eligible.',
    whatItDoes: 'A Java 21 service with a versioned REST API. Eligible learners are enrolled while seats are free, otherwise waitlisted with their position; ineligible learners are rejected with the missing courses listed. When an enrolled learner drops, the seat goes to the earliest waitlisted learner who is still eligible, in the same atomic step. An in-memory store and a PostgreSQL store sit behind one interface and pass the same behavioural suite.',
    flow: [
      { name: 'Request', nodes: ['Client (curl · app · CLI)', 'Bearer JWT → role + own-id check'] },
      { name: 'HTTP adapter', nodes: ['JDK HttpServer on virtual threads', 'Parse → one service call → encode'] },
      { name: 'Domain', nodes: ['CourseOfferingService', 'Capacity · prerequisites · FIFO waitlist'] },
      { name: 'Store', nodes: ['One transaction, SELECT … FOR UPDATE', 'Drop + promotion commit together'] },
    ],
    features: [
      { title: 'Rules that never bend', text: 'Enrolled never exceeds capacity, a learner holds at most one place, the waitlist is strictly first come first served, a drop and its promotion happen together or not at all, and a failed operation changes nothing.' },
      { title: 'Atomic promotion across instances', text: 'Each operation is one PostgreSQL transaction holding a row lock on the offering, so drop-and-promote is atomic even with several API instances. Prerequisites are checked live at enroll time and again at promotion; an ineligible learner at the front is skipped but keeps their place.' },
      { title: 'Testing as the product', text: '708 tests with 0 failures and 0 skipped, run in Docker: a shared behavioural suite on both stores, model-based properties with jqwik, ArchUnit layering rules, an OpenAPI request validator, Testcontainers, and an end-to-end suite on the built image across a restart.' },
      { title: 'Security and contract', text: 'OAuth2 bearer JWTs (JWKS with RS256 or ES256 in production, HS256 locally), LEARNER, REGISTRAR and ADMIN roles mapped to permissions, RFC 9457 problem+json errors with default deny, and a hand-written OpenAPI 3.0.3 contract kept in step with the code by a test.' },
      { title: 'Operable', text: 'OTLP telemetry (logs, metrics, traces), structured logs with request ids, liveness and readiness probes, a non-root multi-stage Docker image, an idempotent migration under an advisory lock, and CI with CodeQL, releases and Dependabot.' },
      { title: 'Built with an agentic workflow', text: 'Developed with Claude Code skills and sub-agents that live in the repository, with a written AI use log, and every policy decision recorded with its reasons and alternatives in the design spec.' },
    ],
    guardrails: [
      'Domain failures return a clear status, never an exception, and never a state change.',
      'Ids are validated before any lock or query is taken.',
      'The service refuses to start if the stored offering differs from its configuration.',
      'A learner token can act only on its own id.',
    ],
    stack: ['Java 21', 'Virtual threads', 'PostgreSQL 16', 'JDBC', 'HikariCP', 'nimbus-jose-jwt', 'OpenAPI 3.0.3', 'JUnit 5', 'jqwik', 'ArchUnit', 'Testcontainers', 'OpenTelemetry', 'Docker', 'Claude Code'],
    verified: 'The domain core, API, PostgreSQL store, Docker packaging, authentication and authorization, telemetry, a paginated waitlist and the end-to-end suite are complete and verified (93.5% line and 92.5% branch coverage). Release 0.4.0 added learner self-status, Idempotency-Key on enroll and drop, Flyway migrations, a DML-only database role, a JaCoCo coverage gate, an opt-in PIT mutation profile and load figures at 10, 50 and 100 clients.',
    why: 'Agents are only as safe as the systems they call. This is the kind of small, strict, well-tested service I want an agent\'s tools to sit on.',
  },
  {
    slug: 'kafka-pipeline',
    title: 'Kafka External-Sort Pipeline',
    kind: 'Data engineering under hard resource limits',
    gist: 'Generates 50 million CSV records into Kafka, then sorts them three ways (id, name, continent) into separate topics with an external merge sort, inside 2 GB of memory and 4 CPU cores.',
    status: 'Complete',
    github: 'https://github.com/rtrtarun/Kafka-based-data-pipeline-processing-service',
    cover: '',
    accent: '#f59e0b',
    highlight: ['50 million', 'three ways', 'external merge sort', '2 GB of memory', '4 CPU cores', 'fixed-size chunks', 'k-way merges', 'min-heap', 'far larger than the memory'],
    metrics: [['50M', 'records'], ['≤ 2 GB', 'memory'], ['≤ 4', 'CPU cores'], ['3', 'sorted topics']],
    shots: [],
    problem: 'Sort a dataset far larger than the memory you are allowed, three different ways, and stream the results back out through Kafka, as fast as possible on a small machine.',
    whatItDoes: 'A Go generator produces 50M records (int32 id, name, address, continent) to a source topic. A sorter consumes them in fixed-size chunks, sorts each chunk in memory, spills it to disk, and then k-way merges the chunk files with a min-heap into the id, name and continent topics. Each pipeline reuses the same chunk-and-merge code with a different comparator.',
    flow: [
      { name: 'Generate', nodes: ['Goroutine generator', 'Kafka topic: source'] },
      { name: 'Chunk', nodes: ['Read fixed-size chunk', 'Sort in memory', 'Spill to temp file'] },
      { name: 'Merge', nodes: ['k-way merge (min-heap)', 'Topics: id · name · continent'] },
    ],
    features: [
      { title: 'Bounded memory', text: 'A fixed chunk size and no full-dataset buffering keep memory under the 2 GB cap regardless of input size.' },
      { title: 'Throughput', text: 'Batched, compressed Kafka writes with raw CSV payloads, buffered sequential disk I/O, and worker pools that keep CPU use within four cores.' },
      { title: 'Verifiable', text: 'Each topic can be checked with a one-line sort -c, and the run records wall-clock, generation, sort and merge times. Everything runs in Docker Compose with build and start scripts.' },
    ],
    guardrails: [],
    stack: ['Go', 'Apache Kafka', 'Docker', 'Docker Compose', 'External merge sort'],
    verified: 'Runs end to end with Docker Compose. Bottlenecks are documented (disk I/O, the merge phase and broker throughput), along with how to scale out with partitions and multiple sorters.',
    why: 'The backend fundamentals under every agent system: bounded resources, streaming, and correctness you can check.',
  },
  {
    slug: 'quick-comers-observability',
    title: 'Quick-Comers Observability',
    kind: 'End-to-end tracing for Spring Boot services',
    gist: 'A reusable observability-core module that gives any Spring Boot service correlated logs, traces and metrics, shown on an order, inventory and payment flow with an OpenTelemetry Collector and Prometheus.',
    status: 'Proof of concept',
    github: 'https://github.com/rtrtarun/quick-comers-observability',
    cover: '',
    accent: '#ef4444',
    highlight: ['reusable observability-core module', 'correlated logs, traces and metrics', 'Trace IDs propagate', 'every log line', 'by hand', 'could not be joined to traces'],
    metrics: [['1', 'shared module'], ['3', 'services traced'], ['1', 'command to run']],
    shots: [],
    problem: 'Every service team was wiring tracing and metrics by hand, so trace IDs were lost between services and logs could not be joined to traces.',
    whatItDoes: 'A multi-module Maven project. The observability-core module provides a trace context holder, servlet filter, interceptor and metrics service. Trace IDs propagate across the order, inventory and payment flow and appear in every log line through the logback pattern.',
    flow: [
      { name: 'Request', nodes: ['Servlet filter', 'Trace context holder'] },
      { name: 'Propagate', nodes: ['Order → Inventory → Payment', 'Trace id in every log line'] },
      { name: 'Export', nodes: ['OpenTelemetry Collector', 'Prometheus metrics'] },
    ],
    features: [
      { title: 'Reusable module', text: 'Drop-in tracing and metrics helpers, so a service gets observability without custom wiring.' },
      { title: 'Correlated signals', text: 'Logs, traces and metrics share the same trace id, so one request can be followed across services.' },
      { title: 'One-command demo', text: 'Docker Compose brings up the services, the collector and Prometheus, with Actuator health and readiness endpoints.' },
    ],
    guardrails: [],
    stack: ['Java', 'Spring Boot', 'Maven', 'OpenTelemetry', 'Prometheus', 'Docker'],
    verified: 'A working proof of concept that runs locally with Docker Compose.',
    why: 'Observability is what makes agent systems debuggable; this is the same idea applied to plain services.',
  },
]
