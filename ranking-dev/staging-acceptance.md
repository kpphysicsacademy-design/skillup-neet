# Isolated staging acceptance (no deployment authorized)

Require an explicitly approved staging project ID and independently verified project number, distinct from production. Use dedicated credentials with no production IAM permissions. Never use the default Firebase project or deploy from repository root. Confirm billing limits, budget alerts, App Check provider, allowed staging origin, private scheduler invoker and dedicated OIDC identity. No production data import or production rules deployment. No real answer keys in Git or Pages.

## Synthetic end-to-end qualification

Use generated synthetic NEET and JEE banks only, with separate test identities A/B/C. Publish immutable daily papers through the admin-only publisher. Verify identical paper fingerprints, no answer keys in responses, one attempt per account, authenticated clock, save and refresh recovery, deadline enforcement, repeated submission idempotency, exact scores, cross-account denial, provisional rank and final rank after expiry processing. Test wrong App Check, invalid scheduler audience, direct Firestore access denial, historical recovery, rate limiting, TTL, index availability and artifact exclusion. Record request IDs, paper fingerprints, expected/actual scores and anonymized ranks. Test 60-second and foreground clock resync with synthetic browser time. Run cohort load tests with agreed budget and capacity before production approval.

## Release gate

All tests must pass on isolated staging. Record actual project ID, project number, region, IAM evidence, App Check evidence, scheduler results, cost/load evidence and rollback plan. No cloud deployment has been performed. Existing emulator suites are not evidence of actual cloud attestation. Production release requires separate explicit approval.
