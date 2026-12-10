# Tamayuz 10X Work Automation Checkpoints

This directory is the durable source of truth for resumable scheduled workflows. The 10X cases workflow runs in ordinary Chat only under the owner's current instruction. Conversation memory is useful but never authoritative.

## Registry and states

- `workflows-registry.json` maps every active automation to its state file and artifact root.
- Each primary task reads its state before starting a cycle.
- The general hourly coordinator must not select or resume `tenx_cases`. Its existing dedicated Chat task now runs hourly for read-only monitoring outside 18:00 Asia/Dubai, and daily production/recovery at 18:00; no additional schedule may be created. Other workflows retain their own documented cadence.

Valid states are `completed`, `in_progress`, `retry_waiting`, `blocked`, `reconciling`, and `idle`.

## Checkpoint boundary

After every completed stage, save the artifacts, re-read the state and branch head, update the completed stage and `next_action`, then commit both state and artifacts before beginning the next stage. Never mark a stage complete before its artifacts exist.

## Lease and concurrency

Acquire a 110-minute committed lease containing `owner`, `acquired_at`, and `expires_at`. Skip a workflow with an unexpired lease. Re-read the state before every write. If it changed, reconcile with the newer state instead of overwriting it. A lease never substitutes for a required platform confirmation.

## Interruptions and uncertain effects

Resume only from a completed stage boundary. If an external write may have succeeded, use `reconciling`, inspect the target, and never blindly replay it. On a usage limit, keep the last valid checkpoint. If a safe write remains possible, set `retry_waiting`, preserve `next_action`, record the blocker, and release the lease. For `tenx_cases`, retry at the next existing daily Chat execution only; other workflows follow their separately authorized schedule.

## Starting cycles

Primary schedules start cycles. The coordinator must exclude `tenx_cases`, whose owner-authorized dedicated schedule is hourly read-only monitoring and daily 18:00 production/recovery, Asia/Dubai, in ordinary Chat only (10 December 2026). Other workflows retain their separately authorized recovery rules. A new cycle requires the previous one to be `completed` or explicitly `blocked`, plus the workflow's cadence and duplicate checks.

Publication completes only after final commit, checks, GitHub Pages, live pages, indexes and bilingual counterparts are verified. Monitoring and document workflows complete when their dated artifacts exist and delivery is recorded.

## Chat publication recovery

For owner-authorized 10X case publication from ordinary Chat, apply [Chat publication recovery playbook](chat-publication-recovery-playbook.md). It documents fenced lease takeover, atomic publication, reconciliation, and truthful reporting of pending tests. It does not change other workflows' schedules or authorize bypassing quality gates.

## 10 December 2026 — hourly status monitoring
The existing tenx_cases task reports status each hour; except for 18:00 Dubai, it must not write, acquire a lease, retry execution, research, publish or promote. The separate general coordinator remains excluded. The one-case-per-date production guard is unchanged; the explicit Bangladesh exception has been consumed. The existing private Publishing Studio v1.1.0 follows this contract.
