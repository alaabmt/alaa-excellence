# CPHQ owner-only dashboard: release gate

Scope: read-only bank counts, recent records, exact ID/range lookup and stored question preview. No learner account, grading, quota, RLS, existing function, source question, or database schema change. New isolated page and Edge Function only. No answer data in static assets, no public navigation link.

## Before deployment

- Obtain explicit owner approval for the production-sensitive change and independently verify the owner's existing Supabase Auth user UUID. Configure `CPHQ_ADMIN_USER_ID` as a server-side function secret, never in GitHub or browser code. Do not assume an email or another product's role grants CPHQ access. Missing configuration fails closed. Configure the optional private production register link as server-side `CPHQ_REGISTER_URL`; the link is returned only to the authorized owner. Keep existing Google Drive access restrictions.
- Confirm the target project and existing table RLS and API access. Deploy only the new `cphq-admin` function from the two versioned TypeScript files, with platform JWT verification enabled. The handler independently validates the bearer session against Supabase Auth and compares the current user UUID before querying the bank. Service-role credentials stay server-side; the operation is GET/HEAD only on fixed selected columns. Supabase Auth reference: https://supabase.com/docs/reference/javascript/auth-getuser
- Review the scoped diff under the cybersecurity guardian charter. Run tests and test unauthorized/anonymous/other authenticated users, invalid tokens, origin, malformed input, missing secret, limits, and owner access. Verify no answer data in non-owner responses. Use nonproduction synthetic records for tests; do not copy real question bank content to fixtures.
- Browser test at desktop and mobile sizes, keyboard navigation and sign-out/account switching. Verify owner range 110–129 shows 20 existing records if current DB still matches. A database row's `created_at` is not publication date; `published` status is not proof of live learner delivery or Mizan certification. No invented audit scores. Production register remains authoritative for Mizan review and daily production.
- After review and approval, merge the scoped PR and verify Pages deployment at the exact merge SHA, then verify the actual dashboard and access boundaries. Rollback: revert only this PR and disable/remove only the newly deployed function after authorization. Never widen RLS as a workaround.

## Status

Proposed implementation only; production deployment and live owner session not yet tested. No existing user access, data or policies changed by this branch.

## Local verification — 6 December 2026

- PASS: strict TypeScript check on handler.ts (`tsc --noEmit --strict --target es2022 --lib es2022,dom handler.ts`).
- PASS: 16/16 synthetic Node 22.16 tests for the authorization and read-only request contract. Test source and handler source were checked against their Git blob hashes; only the local test import path was adjusted for the test directory. Reproduce from repository root: `node --experimental-strip-types --test tests/cphq-admin-handler.test.mjs`.
- NOT TESTED: actual Supabase gateway, verified owner account, deployed API, real-browser desktop/mobile, live regression. This is not a full security certification. Production deployment remains blocked pending owner confirmation, approval, and integration checks.
