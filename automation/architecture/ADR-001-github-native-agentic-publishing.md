# ADR-001 — GitHub-Native Agentic Publishing Architecture

Status: Accepted by owner, 2026-12-03. Implementation pending.

## Decision
GitHub Actions schedules the daily cases pipeline at 08:00 Asia/Dubai (04:00 UTC, subject to GitHub scheduling delays). A Python orchestrator owns state transitions, bounded retries, budgets, leases, checkpoints, idempotency and publication. OpenAI API agents produce research, analysis, bilingual editorial content and critique; their outputs are validated before any transition. Preserve existing editorial standards, evidence requirements, repository and Pages infrastructure.

## Migration controls
The legacy daily Chat task remains paused during migration; do not create parallel schedules. Existing ordinary Chat recovery instructions remain applicable to authorized manual recovery until cutover. Do not activate the new schedule until dry-run, credentials, cost ceiling, quality gates and deployment tests pass. No hourly recovery schedule. Keep unrelated workflows unchanged.

## Implementation sequence
1. Audit existing workflows, scripts, state schema and publication interfaces.
2. Implement deterministic stage controller, durable checkpoints, concurrency and bounded retry with explicit failure status. Treat model output as untrusted data; no direct model-controlled shell or publication credentials.
3. Integrate API research and editorial stages with structured output validation and source verification. Configure secrets outside repository content; owner must supply API credentials and approve budget.
4. Dry-run end-to-end without public writes. Test interrupted execution, duplicate prevention, malformed outputs, missing images and deployment failure.
5. Test authorized publication with atomic bilingual release, generated images, final-head CI and Pages, and live HTTP checks. Preserve independent mobile/audio/social followups and existing quality rules.
6. Run seven-day pilot, zero routine manual interventions, zero duplicate publications, zero quality bypasses, explicit failures and bounded cost. Evaluate before expanding to other workflows.

## Acceptance
A completed model response is not a completed workflow. Success requires verified stage artifacts and publication evidence; otherwise persist a truthful failure or resumable state. Do not force a weak case to meet quota. No claim of guaranteed reliability or exact schedule timing.

## Open prerequisites
API credentials, approved budget, repository audit, implementation and tests. This ADR does not activate a workflow or authorize spending beyond an approved budget.

## Owner cost constraint — 2026-12-03
The owner explicitly rejects additional monetary expenditure. This supersedes the paid API pilot and budget recommendation: approved incremental spend is USD 0. Do not create billing arrangements, provision paid API credentials, dispatch the paid pilot, or enable any paid service. Retain the tested controller, deterministic QA, rendering and release rehearsal. Evaluate a zero-incremental-cost model adapter (existing authorized ChatGPT allowance, or local inference on existing hardware) and demonstrate its quality, reliable execution, privacy and permitted use before activating it. Do not assume GitHub can invoke a ChatGPT subscription as an API. If no supported autonomous inference path meets these constraints, document that limitation rather than promise unattended publication. Keep existing schedules unchanged during evaluation; no parallel schedule, no reduction of quality gates. This is a cost constraint, not approval of an untested replacement architecture.

## Zero-spend implementation decision
Adopt the existing ordinary Chat daily task for research and editorial work, and the event-driven GitHub native handoff for deterministic candidate QA and release. No API keys or billing. Paid pilot disabled. See automation/architecture/zero-cost-handoff.md. Native permission rehearsal and real publication are separate acceptance tests; do not claim autonomous editorial completion until demonstrated.
