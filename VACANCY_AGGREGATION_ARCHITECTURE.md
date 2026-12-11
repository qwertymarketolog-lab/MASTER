# MASTER — Vacancy Aggregation and Distribution Architecture v1.0

**Status:** target architecture / source-policy proposal. No source access, feed, API, employer relationship, republication right or production ingestion is implied.

## 1. Product decision
MASTER is primarily a **multi-source vacancy aggregator and discovery platform**, not an employer-acquisition portal. People of all experience levels use one catalogue to discover jobs published by known brands, enterprises, factories, networks, SMEs and other organizations.
An employer does **not** need to register with MASTER for a vacancy to appear. MASTER may ingest and display vacancy records from sources where access and display are permitted. Employer workspace, direct application, employer-confirmed outcomes and employer-funded referral programs are optional enhanced integrations—not prerequisites for catalogue inclusion.
The first catalogue covers multiple segments and regions incrementally. A 3–5 employer partnership cohort is not a launch dependency.

## 2. Three independent relationships
| Concept | Meaning | Does not mean |
|---|---|---|
| Source organization | Organization named by source as employer/recruiter | It has partnered with MASTER |
| Source publisher | Official career site, authorized ATS/feed/API, public board or licensed provider | Publisher is necessarily the employer |
| MASTER partner | Organization with agreement and verified representatives/integration | Partner status inferred from a listing |
| Referral sponsor | Entity authorizing a referral campaign and defining payer/terms | A share link creates reward entitlement |
Every listing distinguishes source, employer identity confidence, freshness and partner status. Never imply endorsement without evidence.

## 3. Source acquisition policy
Potential source classes, subject to source-specific review: official employer career pages where terms permit; employer-authorized ATS APIs/XML/JSON feeds/webhooks/exports; licensed distributors; public job boards where API/license/terms permit intended use; manual submissions as leads pending provenance review.
For each source maintain SourceRegistry: operator, type, canonical domain, access method, permission/license evidence, allowed fields/display/logo use, retention, refresh interval, attribution/backlink, rate limits, terms review, contact, last review and status.
**Public accessibility does not automatically permit scraping, storing, republishing, logo use, bypassing authentication/CAPTCHA or reuse of personal data.** No circumvention, credential sharing, anti-bot evasion or unapproved bulk scraping. If rights are unclear, retain a minimal lead and link only where permitted, or do not ingest.

## 4. Ingestion and normalization
Lifecycle: DISCOVERED → SOURCE_REVIEW → CONNECTED → FETCHED → PARSED → NORMALIZED → DEDUPLICATED → VALIDATED → PUBLISHED → REFRESHED. Exceptions: REVIEW_REQUIRED, SOURCE_BLOCKED, PARSE_FAILED, STALE, WITHDRAWN, EXPIRED, REMOVED.
Fetch only through approved methods and within source limits. Preserve raw payload only where permitted; otherwise retain normalized allowed fields and provenance. Normalize employer-as-published, title, occupation, location, schedule, compensation, engagement type, requirements, application URL and dates. Deduplicate deterministically without merging distinct vacancies solely by similar title. Quarantine ambiguous records. Refresh, detect closure/disappearance and expire stale listings with audit history.

## 5. Canonical vacancy fields
vacancy_id, source_id, source_record_id, source_url, employer_name_as_published, optional verified organization_id, employer_identity_status, title, permitted description/excerpt, occupation, location, work_mode, engagement_type, schedule, compensation/currency/period, requirements, experience_level, published_at, deadline, first_seen_at, last_seen_at, last_checked_at, application_mode, application_url, source_permission_status, content_display_policy, freshness_status, dedup_cluster_id, partner_status, content_hash, normalization_version and moderation_status.
Keep source text and normalized values distinguishable. Store only permitted fields. Minimize personal contact details.

## 6. Candidate experience and application routing
Default MVP is **click-through to the original official application destination**. Show source and open employer/source ATS page. Record only permitted aggregate outbound-click events; a click is not an application or hire.
Direct in-platform application is enabled only where the employer/source explicitly authorizes it, applicant-data roles/notices are approved and a supported submission API/workflow exists. Do not proxy forms, harvest credentials or collect CVs for an employer without an approved purpose and data model.
Apply route states: DIRECT_LINK, AUTHORIZED_IN_PLATFORM, UNAVAILABLE, BROKEN_LINK, SOURCE_REQUIRES_ACCOUNT.

## 7. Freshness, quality and ranking
Show last checked and source-specific freshness. If source is unavailable, do not claim vacancy is open. Mark uncertain and recheck. Expire on confirmed closure or policy-defined disappearance. Ranking uses transparent candidate-selected fit (role, skills, location, schedule, compensation, experience); explain reasons. Sponsored placement, if ever allowed, is labelled and does not falsify suitability. Employer verification, source freshness and MASTER partnership are separate signals.

## 8. Referral layer is separate
Sharing a public vacancy organically is not a paid referral and creates no reward entitlement. Paid referral is enabled only when a sponsor authorizes it and terms specify eligible vacancies/referrers, attribution, qualifying event, evidence, payer, reward, tax/documentation, privacy, disputes and payout. For outbound applications, attribution may prove only a click unless an approved callback/code/employer confirmation exists. Never report application, interview or hire from a click. No wallet or automated payout in MVP.

## 9. Monetization hypotheses
Potential models subject to source rights and legal/commercial review: licensed distribution/traffic referral, employer or ATS feed integration, labelled sponsored placement, employer subscription/campaign services, success-based recruitment/referral only under approved contract and evidence. Do not charge candidates to search/apply, sell applicant data or assume a public vacancy authorizes commission.

## 10. Modular monolith components
Source Registry & Rights Policy; Source Adapters/Scheduler; Ingestion Jobs/Retry Queue; Parsing/Normalization; Deduplication/Vacancy Identity; Moderation/Provenance; Search/Ranking; Freshness/Expiry; Outbound Redirect/Analytics; optional Employer/ATS Integration; optional Referral Management. Adapters are replaceable and vendor-specific details stay outside canonical domain.

## 11. Legal and operational gates
Before connecting each source, record permission/terms assessment, allowed use, display scope, limits and retention. Counsel reviews copyright/database rights, terms, advertising/endorsement, personal data, recruitment/intermediary classification, redirect analytics and referral/payment/tax implications as applicable. Source-specific review is required; this is not a legal opinion.

## 12. MVP sequence
1. Admin source registry and per-source rights review.
2. Connect a small number of approved official sources/feeds and licensed distributors.
3. Ingest, normalize, deduplicate, moderate, search/filter and link to original apply pages.
4. Show source, employer-as-listed, last checked, engagement type and freshness.
5. Add broken-link, stale-vacancy, takedown and user-report operations.
6. Add in-platform applications only where explicitly authorized.
7. Add paid referral only for sponsor-authorized programs with approved terms and payout/legal route.

## 13. Acceptance tests
- SRC-01: source without documented access/display permission cannot be activated.
- SRC-02: adapter enforces rate limits and does not bypass access controls/CAPTCHA.
- SRC-03: every published vacancy has provenance and source URL.
- SRC-04: source terms/license change suspends affected ingestion pending review.
- ING-01: parse failure quarantines record; missing values are not invented.
- ING-02: duplicates are clustered without merging distinct vacancies.
- ING-03: repeated ingestion is idempotent.
- ING-04: source closure/disappearance updates freshness/status correctly.
- ING-05: source attribution and last-checked timestamp appear on listing.
- APP-01: default apply opens original destination and records only permitted redirect analytics.
- APP-02: in-platform application is blocked without explicit authorization.
- APP-03: broken/expired destination is reported and listing flagged.
- REF-01: ordinary sharing creates no reward entitlement.
- REF-02: paid referral is disabled without sponsor authority and versioned terms.
- REF-03: click alone never marks application, hire or qualifying event.
- REF-04: no candidate identity appears in public referral URL.
- SEC-01: source credentials are scoped, encrypted and never exposed to client.
- SEC-02: raw payload retention follows source rights.
- OPS-01: adapter failures retry safely; one source outage does not stop catalogue.
- OPS-02: metrics distinguish sourced, verified, partner, sponsored and referral-enabled listings.