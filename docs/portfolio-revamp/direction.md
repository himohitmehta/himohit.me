# Saroh-first portfolio direction

Status: critique and proposal, not implemented. User confirms equal emphasis on jobs and client projects, Saroh as the sole featured product, and current Saroh development code as evidence authority.

## Positioning

Proposed headline: “I build software businesses can work with.”
Supporting copy: “I'm Mohit Mehta, a senior software engineer working across React, Next.js and TypeScript. Saroh is where I own the product and engineering decisions end to end.” Verify final current role and years before publishing.

The impression to earn is ownership and judgment. Avoid universal “build anything” promises. Pair every capability with an artifact, decision and limit.

## Page structure

1. First viewport: name, role, concise offer, real Saroh workflow capture, Explore Saroh, Work with me. Capture must match current development; mark demo data.
2. Saroh flagship: business problem, personal ownership, one working journey, three hard decisions. Internal case-study link before outbound product/source links.
3. Engineering evidence: publication boundaries, capability readiness, background jobs; each connected to code and writing.
4. Experience: short Dattam Labs and Hivepath role summaries. Preserve accurate frontend attribution and mentorship. No competing product showcase grid.
5. Writing: three substantive Saroh articles. Publish only finished articles; no links implying drafts exist.
6. About: brief personal arc and optional Unity reel with accurate scene/prototype labels.
7. Work together: equal paths for a role and a project, resume and email, clear availability. No invented turnaround promises.

## Saroh case study

Open with a 60-second overview, then offer depth: problem → scope and ownership → working workflow → architecture → tradeoffs → failure behavior and tests → current limitations → next decisions. Source-available is not open source. Code existence and test source are not proof of deployment or passing tests.

First capture candidate: edit a site → preview → publish → view public result → continue editing without changing the published result. Confirm this behavior in a runnable current environment before recording. Capture empty, loading, validation and failure states where applicable.

Current code evidence from /Users/mohit/Desktop/mohit/saroh.in at 0e961cd5d. Cached origin/development c6c979e86 is an ancestor; evidence files are identical between them. Local development a904e7664 is stale. No remote fetch or execution verification performed.

## Writing queue

1. Publishing a website without exposing drafts — immutable public snapshots, editor/render contract drift, real code and approval test sources. Evidence: apps/saroh.app/lib/publication.ts; apps/api.saroh.in/src/modules/sites/sites.service.ts; packages/block-contract.
2. Enabled isn't ready — rollout, installation, entitlement, authorization and derived readiness. Evidence: apps/api.saroh.in/src/modules/capabilities/module-registry.ts and readiness/module-readiness.registry.ts.
3. A PostgreSQL job queue: leases, retries and a timezone bug — atomic claims, worker fencing and the documented Asia/Kolkata comparison issue. Evidence: apps/api.saroh.in/src/modules/jobs/prisma-job-queue.ts and its DB test source. Do not claim exactly-once behavior or throughput.
4. Sharing a contract between a website editor and renderer — versioned section contracts, migrations and a concrete padding mismatch. Evidence: packages/block-contract/src.
5. Tenant context in Prisma without long-lived network transactions — AsyncLocalStorage, transaction-local settings, existing transactions. Evidence: packages/database/src/rls-proxy.ts and org-context.ts. Enforcement is flag-gated/off by default and depends on database roles; never imply verified active production isolation.

Each article: concrete failure or decision, user consequence, constraints, alternatives, chosen implementation, diagram/code, test evidence, limitations, conclusion. Link back to Saroh and Work with me. Existing calendar and monorepo tutorials remain an archive; review technical accuracy before resurfacing.

## Visual proposal

Preview: editorial-concept-v1.png; generation prompt and provenance: visual-concept.md. Warm ivory, dark ink, one vermilion accent; readable sans-serif body, expressive sans-serif titles, monospace only for annotations. Broad real product imagery and generous whitespace. The preview's illustrative panels are not product proof and must be replaced with current real captures. Prefer one legible workflow over four miniature screens. On mobile stack metadata above body rather than reserving a label column. Use brief purposeful transitions, reduced-motion support, and no scroll hijacking.

## Historical material

Portfolio commit 5a9ced4 records Unity scenes, vehicle AI experiments and Timeline/Cinemachine footage. 388fcc4 reorganises videos. Current made-with-unity-videos.ts lists A Long Drive, Night Driving — Part 2, and Car Drive in Night. Verify media availability and exact contribution before publishing. No basis here for claiming shipped commercial games.

## Open evidence

Saroh README and PRODUCT disagree about launch/signup status. Shared Customer/Contact across orders and bookings is explicitly incomplete in PRODUCT. Do not restore older broad “all-in-one” claims from stale portfolio data. Confirm deployment status, current workflow, ownership details and publishable metrics before final copy.

## Build order and success

Confirm workflow and visual direction; capture current Saroh; write case study and first article; implement home/case-study/contact; align about/writing; verify desktop/mobile, keyboard access, link behavior and performance. Evaluate qualified role/project enquiries, case-study engagement and contact clicks with privacy-respecting aggregate measurement. Contact clicks are intent, not confirmed enquiries. Establish a baseline before promising uplift.

