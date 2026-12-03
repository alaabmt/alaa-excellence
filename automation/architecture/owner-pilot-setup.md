# SUPERSEDED — owner requires zero incremental spending
Do not follow the previous paid setup below. No OpenAI API key, paid budget, private remote credential or billing setup is requested. Use the zero-cost handoff in `zero-cost-handoff.md`.

# Owner handoff — one-time protected draft pilot setup (not production activation)
 
The owner asked the implementation team not to request routine per-stage approvals. All local fixture runs and candidate checks are free of OpenAI API charges. No public publication schedule is installed. The manual private-draft pilot is designed to run automatically through research, analysis, writing, critique, assembly, one bounded revision, independent model review and candidate technical QA. It cannot push to the website.
 
## Owner-only prerequisite bundle
1. Create a dedicated private repository such as `alaabmt/tamayuz-publishing-checkpoints` (no Pages). Create a fine-grained token restricted to that repository, Contents read/write and Metadata read. Never authorize the public site through this token.
2. Create a dedicated OpenAI API project with restricted project key and a funded billing account. The pilot uses gpt-5.4-mini and search. Approve a one-run reservation ceiling, recommended USD 10–15 for initial trial; this is a conservative software reservation, not a guarantee of the provider's invoice or a provider hard limit. Pricing reference: https://developers.openai.com/api/docs/pricing .
3. In website repository Settings → Environments → `tenx-pilot`, restrict deployment branches to main. Add environment secrets `OPENAI_API_KEY` and `TENX_CHECKPOINT_TOKEN`; environment variables `TENX_CHECKPOINT_REPO` (owner/name), `TENX_PILOT_BUDGET_MICROUSD` (e.g. 15000000 = USD 15), and `TENX_PILOT_APPROVED` (true). Do not paste keys in chat, code, commits or issues. The current connector cannot create private repos or configure secrets/environments.
4. After reviewed code is merged to main, run **Tamayuz 10X — private draft pilot (manual only)** in Actions. No schedule or production write permission. Check only status in public logs; editorial payloads are private. Remove approval variable or rotate token if pilot ends.
 
## Mandatory remaining acceptance, not owner routine approvals
- Inspect actual paid-run API compatibility, source quality, language and real cost; resolve any failed draft stage and production-grade review rules before publication.
- Complete durable screenshot/evidence retention, actual production release and Pages adapters, postrelease TTS/video/social and independent review handling. Keep production schedule off until real quality and security review; no draft auto-publish.
- Run real one-case deployment and verify exact release head, Pages and live content. Only then enable one daily native schedule and run seven-day pilot. Do not claim a seven-day pilot before elapsed seven actual days. Legacy Chat stays paused.
 
The owner-only setup is not authorization to publish automatically or a claim that production is ready. The engineering team must complete remaining code and acceptance checks; no need for the owner to authorize every ordinary development step.
