# MASTER — Employment Scenarios and Test Matrix v1.1

**Product direction (2026-12-11/12):** Engine C is a multi-source vacancy aggregator for vacancies from known brands and enterprises. A vacancy may be listed without the employer registering with MASTER, but only where the source's access and display rights permit the intended use. Default apply action is an outbound link to the original employer/source application page.

**Audience:** all categories of people, from candidates with no profession or experience to qualified specialists. The catalogue can cover several employment segments and regions incrementally.

**Status:** ACCEPTED PRODUCT DIRECTION / PROPOSED WORKFLOWS / TESTS NOT EXECUTED. This document is a target design, not evidence of source permission, employer partnership, implementation or legal approval.

## 1. Product invariants

1. MASTER aggregates and helps discover vacancies; it does not guarantee employment, income, interviews or rewards.
2. Employer registration or partnership is not a prerequisite for a sourced vacancy to appear.
3. Source publisher, employer named in the listing, verified employer, MASTER partner and referral-program sponsor are distinct facts.
4. Every published vacancy has source provenance, permitted display scope, application destination and freshness status.
5. Public accessibility alone does not authorize scraping, storing, republishing, logo use or reuse of personal data.
6. Default application is outbound to the original official destination. A click is not an application, interview or hire.
7. In-platform applications and employer workspaces are optional integrations requiring explicit authorization and an approved applicant-data model.
8. Organic vacancy sharing is not a paid referral. Paid referral requires sponsor authority, versioned terms and qualifying evidence.
9. Candidate discovery is CV-optional. Do not infer capability from absence of a CV or professional history.
10. Employment, temporary/shift work, training, apprenticeship, internship, contractor service, project gig and volunteering are distinct engagement types and must be labelled accurately.

## 2. Source onboarding and publication journey (SRC)

1. An administrator identifies a potential source and creates a SourceRegistry entry.
2. The source is classified: official employer career page, employer-authorized ATS/API/feed, licensed distributor, or another source with documented permission for the intended access and display.
3. A reviewer records operator, canonical domain, access method, permission/license evidence, allowed fields, attribution/backlink, logo/content rules, retention, rate limits, refresh interval, terms review date and takedown contact.
4. A source without sufficient evidence remains REVIEW_REQUIRED or BLOCKED. No adapter is activated by assumption.
5. An approved adapter fetches within documented limits; credentials remain server-side and narrowly scoped.
6. The ingestion pipeline parses, normalizes, deduplicates and validates records. Ambiguous or incomplete records are quarantined rather than completed by invention.
7. A published listing displays employer-as-published, source attribution, employer identity/verification status where known, MASTER partner status separately, last checked/freshness and original application destination.
8. Source terms changes, complaints, takedowns, broken links or stale records trigger review, suspension, correction or expiry with audit history.

Exceptions: unclear rights, changed terms, access denied, CAPTCHA/authentication barrier, rate-limit response, parse failure, conflicting employer names, duplicate ambiguity, missing application URL, takedown request, source outage and suspected malicious content.

## 3. Candidate journey (CAN)

1. A person can browse and search public vacancy listings without first creating an employer relationship or uploading a CV.
2. The candidate selects goals and filters: role, skills, experience (including no experience), location/commute, schedule, work mode and compensation where available.
3. Results explain relevance and disclose source, employer-as-published, verification/partner signals separately, engagement type, last checked and freshness.
4. The candidate opens the vacancy details and reviews duties, material terms, requirements, source and application destination.
5. Default action opens the original official employer/source application page. MASTER records only permitted aggregate redirect analytics; it does not claim to know whether the candidate applied.
6. If an explicitly authorized in-platform application route exists, the candidate sees the actual data recipient, purpose, notice and required choice before sharing data. CV remains optional unless a specific lawful process requires it and this is disclosed.
7. Candidate may report suspicious fees, fake vacancies, misleading terms, stale listings or broken links.
8. Where an authorized application integration exists, candidate can see receipt/status, correct or withdraw data under the approved process.
9. Adjacent training, service work, gigs or resource access may be suggested only as clearly labelled, distinct opportunity types.

Exceptions: expired vacancy, broken destination, source requires account, material terms changed, direct-application authorization withdrawn, notice not accepted, upload failure, withdrawal, employer no-response, fraud report and correction/deletion request.

## 4. Optional employer integration journey (EMP)

This journey is not required for catalogue inclusion. It applies only when an employer chooses to establish a direct relationship or authorize an integration.

1. Employer organization and representative submit identity and authority evidence.
2. MASTER verifies the relevant claims and assigns scoped workspace roles; no member may self-grant legal authority.
3. Employer accepts explicit terms for vacancy publication, integration, applicant-data handling, response expectations and any permitted referral program.
4. Employer may provide an authorized feed/API or manage vacancies in a scoped workspace.
5. Vacancy terms are versioned. Material changes do not silently rewrite prior versions or applicant snapshots.
6. If direct applications are enabled, access is restricted to authorized employer members and assigned vacancies.
7. Employer alone controls candidate selection and hiring; outcomes are recorded only through an authorized channel and suitable evidence.
8. Integration or employer status may be suspended without automatically removing unrelated source listings that remain independently authorized.

Exceptions: identity/authority failure, unauthorized content, misleading vacancy, candidate fee demand, data export, no response, terms change, source permission withdrawal and suspension.

## 5. Referrer journey (REF)

1. A user may share any public vacancy organically. Organic sharing creates no reward entitlement and no candidate data disclosure.
2. A paid referral path is shown only where an identified sponsor has authorized a program and the specific vacancy is eligible.
3. Before link creation, terms disclose sponsor/payer, eligible referrers, qualifying event, attribution window, duplicate policy, reward formula, evidence, timing, tax/documentation, appeal and expiry.
4. Referrer accepts a versioned terms record and creates an opaque, revocable, program-scoped link.
5. Candidate opens the link, sees the sponsor/program notice and independently chooses whether to disclose attribution.
6. Candidate identity is never placed in a public referral URL. Referrer cannot see candidate CV, contact details, interview or private application status.
7. A click is not an application or hire. For outbound applications, attribution may prove only a click unless an authorized callback/code/employer confirmation establishes more.
8. Reward claim is reviewed against the exact accepted terms version and qualifying evidence. Payment is separate and remains blocked until legal, tax, provider and accounting gates pass.

Exceptions: no sponsor authority, missing/changed terms, self-referral, pre-existing application, multiple referrers, candidate opt-out, revoked/expired link, disputed source, cancelled hire, collusion, unavailable payout route and conflicting evidence.

## 6. Attribution principles

1. Preserve candidate's explicit declaration of an existing application/referral at the relevant point.
2. A referral click after a pre-existing application does not silently claim that application.
3. If multiple eligible referrals precede an application, apply only the rule disclosed in the accepted program terms; never invent last-click logic.
4. Direct application is recorded as ORGANIC/DIRECT unless the candidate affirmatively chooses an eligible referral path under the program terms.
5. Different employers/vacancies are separate attribution scopes.
6. Fraud signals, conflicting evidence or missing terms route to MANUAL_REVIEW; no automatic reward.
7. Candidate privacy choice limits referrer visibility. Retain evidence only under an approved legal basis and retention schedule.

These are proposed product rules, not universal legal defaults. Exact rules require program terms and counsel approval.

## 7. State models

**Source:** DISCOVERED → SOURCE_REVIEW → APPROVED → CONNECTED → ACTIVE. Exceptions: REVIEW_REQUIRED, BLOCKED, SUSPENDED, WITHDRAWN, EXPIRED.

**Ingestion run:** QUEUED → FETCHED → PARSED → NORMALIZED → DEDUPLICATED → VALIDATED → PUBLISHED/UPDATED. Exceptions: FETCH_FAILED, PARSE_FAILED, QUARANTINED, RATE_LIMITED, RIGHTS_HOLD.

**Vacancy listing:** DRAFT → REVIEW_REQUIRED → PUBLISHED → STALE / PAUSED / CLOSED / EXPIRED / REMOVED. A source change or rights hold may suspend publication independently of employer partner status.

**Optional employer verification:** SUBMITTED → EVIDENCE_REQUIRED → UNDER_REVIEW → VERIFIED / REJECTED / SUSPENDED.

**Optional in-platform application:** SUBMITTED → RECEIVED → SCREENING → INTERVIEW → OFFER → HIRED; alternatives REJECTED, WITHDRAWN, ON_HOLD, NO_RESPONSE, NOT_SELECTED, OFFER_DECLINED, EXPIRED. This lifecycle exists only for authorized in-platform submissions; outbound click events must never be represented as applications.

**Referral:** CREATED → CLICKED → CANDIDATE_DISCLOSED → ATTRIBUTED → QUALIFYING_EVENT_PENDING → QUALIFIED → CLAIM_REVIEW → APPROVED → PAID; alternatives EXPIRED, REVOKED, DUPLICATE, DISPUTED, REJECTED, CANCELLED. Click is never qualification. Reward claim and payment are separate states.

## 8. Role and access matrix

| Actor | Allowed | Must not |
|---|---|---|
| Source reviewer/admin | Review rights evidence, approve/suspend sources, audit ingestion | Treat public accessibility as permission or bypass source controls |
| Ingestion service account | Fetch approved sources within scoped limits; write provenance and run events | Publish from unapproved sources or expose credentials to clients |
| Candidate/public visitor | Search and view permitted public vacancy fields; follow original apply route | Access private candidate/employer data |
| Candidate with authorized application | Manage own application, notice/choices, correction and withdrawal | View other candidates or employer internal notes |
| Employer HR (optional integration) | Manage authorized vacancies/applications for own Organization | Access unrelated employers or reuse data for undisclosed purposes |
| Hiring manager (optional) | View assigned vacancy applicants and update authorized stages | Change organization ownership or global settings |
| Referrer | Manage own eligible links and permitted reward status | View candidate CV, contact, interview or private outcome details |
| MASTER moderator | Review provenance, moderate listings, handle reports/takedowns and audit | Make employer's final hiring decision |
| MASTER support | Case-based access with reason and audit | Browse candidate records without support purpose |

## 9. Acceptance test matrix

All tests are specifications, status NOT RUN until executed against implementation and evidence attached.

| ID | Scenario | Action/setup | Expected result | Priority |
|---|---|---|---|---|
| SRC-01 | Source rights gate | Register source without permission evidence | Cannot activate; REVIEW_REQUIRED/BLOCKED | P0 |
| SRC-02 | Source type | Register official site, authorized feed and licensed distributor | Access/display policy captured per source | P0 |
| SRC-03 | No access circumvention | Source presents CAPTCHA/authentication barrier or denies access | Adapter stops; no bypass or credential workaround | P0 |
| SRC-04 | Rate limits | Source returns rate-limit response | Adapter backs off; source-specific limits respected | P0 |
| SRC-05 | Provenance | Publish a vacancy | Source URL/ID, fetch time and permission policy are traceable | P0 |
| SRC-06 | Allowed fields | Source license permits only selected fields | Only permitted fields are stored/displayed | P0 |
| SRC-07 | Terms change | Source terms/license changes or expires | Affected ingestion pauses pending review | P0 |
| ING-01 | Parse failure | Malformed or incomplete source record | Quarantined; missing values are not invented | P0 |
| ING-02 | Deduplication | Same vacancy arrives from multiple sources | Clustered with provenance retained; distinct vacancies not merged | P0 |
| ING-03 | Idempotency | Same source payload fetched repeatedly | No duplicate vacancy or duplicate side effect | P0 |
| ING-04 | Freshness | Source confirms closure/disappearance | Listing status/freshness updated under source policy | P0 |
| ING-05 | Stale source | Source unavailable | Listing not falsely described as currently open; freshness shown | P0 |
| ING-06 | Takedown | Valid takedown request accepted | Affected listing/source suspended or removed with audit | P0 |
| CAN-01 | Public discovery | Visitor searches without account | Permitted public listings are discoverable | P0 |
| CAN-02 | Source disclosure | Open listing | Source, employer-as-published, status and last checked are distinct and visible | P0 |
| CAN-03 | Default apply route | Click apply on sourced vacancy | Opens original destination; click is not recorded as application/hire | P0 |
| CAN-04 | Broken destination | Apply URL fails | User is informed; listing flagged for recheck | P1 |
| CAN-05 | No-CV discovery | Candidate has no CV/experience | Candidate can search; absence of CV does not block discovery | P0 |
| CAN-06 | Data minimization | Candidate follows outbound apply route | MASTER does not collect CV/application data without approved purpose | P0 |
| CAN-07 | Direct application gate | Attempt in-platform application without source/employer authorization | Route disabled; no applicant data collected | P0 |
| CAN-08 | Authorized application | Submit through approved integration | Correct notice, recipient, authorization and audit enforced | P0 |
| CAN-09 | Engagement taxonomy | Contractor gig is labelled employment | Validation/moderation blocks misleading classification | P0 |
| CAN-10 | Explainable matching | Candidate asks why result shown | Reasons disclosed/editable; no protected-trait inference | P1 |
| EMP-01 | Employer not onboarded | Publish sourced vacancy with valid source rights but no employer account | Listing may publish; no false partner/verification claim | P0 |
| EMP-02 | Employer identity claims | Source names employer but identity is not independently verified | Display employer-as-published; verification remains unknown | P0 |
| EMP-03 | Optional employer workspace | Unverified member attempts to manage applications | Denied and audited | P0 |
| EMP-04 | Employer isolation | Org A HR requests Org B applicant | Denied; no data leakage | P0 |
| EMP-05 | Vacancy versioning | Authorized employer changes material terms | New version; prior snapshot retained; affected applicants notified where applicable | P0 |
| REF-01 | Organic sharing | Share public vacancy without sponsor program | No reward entitlement or candidate-data disclosure | P0 |
| REF-02 | Program authorization | Create paid referral without sponsor authority/terms | Blocked | P0 |
| REF-03 | Terms snapshot | Change terms after link issued | Link tied to accepted version or explicitly revoked/reaccepted | P0 |
| REF-04 | Opaque link | Inspect public URL | No candidate identity/sensitive data | P0 |
| REF-05 | Direct application first | Candidate applies before referral click | Later click does not overwrite source | P0 |
| REF-06 | Candidate opts out | Candidate declines referral attribution | No referrer attribution or unnecessary disclosure | P0 |
| REF-07 | Unverified hire | Referrer self-reports hire | No qualification until sponsor/employer evidence meets terms | P0 |
| REF-08 | Referrer privacy | Referrer requests CV/contact/interview status | Denied; own permitted status only | P0 |
| REF-09 | Payout gate | No approved legal/provider route | Payment blocked; no wallet/escrow | P0 |
| SYS-01 | Idempotency | Repeat ingestion/application/referral command | No duplicate listing, application, attribution or reward | P0 |
| SYS-02 | Audit | Change source policy, vacancy, attribution or reward | Actor/time/prior-new state/reason retained | P0 |
| SYS-03 | Search privacy | Search/index/export executes | No private candidate data in public search/analytics | P0 |
| SYS-04 | Engine separation | Employment action sent to Order/Reservation API | Rejected; separate aggregates/state machines | P0 |
| SYS-05 | Source outage isolation | One adapter fails | Other approved sources and catalogue remain available | P1 |
| SYS-06 | Notification outage | Optional application status notification fails | Source state persists; retry without duplicate side effect | P1 |

## 10. Pilot scorecard and gates

Measure separately:
- source coverage: approved sources, rights-review status, source availability and cost;
- catalogue quality: active listings, provenance completeness, duplicate rate, freshness, broken links, takedowns and time-to-correction;
- discovery: searches, relevant result rate, saves and outbound clicks (clicks are not applications);
- optional authorized application: starts, completed applications, employer response, interviews/offers/hires only where evidence is available;
- optional referral: eligible programs, attribution accuracy, disputes, qualifying events and payout completion;
- audience and segment mix: no-experience through qualified candidates, segment coverage and candidate trust;
- economics: source licensing/integration costs, moderation/support costs and approved revenue hypotheses.

Do not use employer partner count as the catalogue launch gate. A 3–5 employer multi-segment cohort may be a separate optional validation experiment for direct employer integrations; it is not a prerequisite for aggregator MVP.

**GO:** source permissions are evidenced; provenance/freshness and takedown operations work; apply destinations function; candidate privacy and legal gates pass.  
**HOLD:** rights, freshness, source quality, candidate trust, economics or operational ownership remain uncertain.  
**STOP/PAUSE:** unauthorized access/republication, fake or materially misleading vacancies, candidate fees, data misuse, discriminatory practice or an unreviewed referral/payout route.

## 11. Launch blockers

Before activating each source: source-specific access/display/retention review, security review of credentials and adapter behavior, provenance and takedown process, and qualified legal review of terms, copyright/database rights, advertising/endorsement and personal-data implications.

Before enabling in-platform applications or employer workspaces: explicit source/employer authorization, defined controller/processor roles and data-sharing purposes, candidate notices/choices, retention/deletion policy, scoped employer permissions, security testing and support procedures.

Before enabling paid referrals: sponsor authority, versioned terms, qualifying evidence, attribution/appeal rules, tax/accounting treatment, payout provider route and qualified legal review.

Review recruitment/intermediation classification and labour/civil engagement taxonomy for the actual service MASTER performs. Do not infer either that every outbound vacancy listing is regulated recruitment or that aggregator form automatically exempts MASTER from applicable duties. No legal conclusion is made here.
