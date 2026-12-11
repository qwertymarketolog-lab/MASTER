# MASTER — Employment Scenarios and Test Matrix v1.0

**Decision (2026-12-11):** audience is all categories of people, from no-experience candidates to qualified specialists. The first employer pilot spans several segments. Initial hypotheses: production/technical, logistics/warehouse, retail/service; office/digital/SME only where a real responsive employer exists. These are not confirmed partnerships.

**Status:** ACCEPTED PRODUCT DIRECTION / PROPOSED WORKFLOWS / TESTS NOT EXECUTED.

## 1. Product invariants
MASTER widens access to legitimate earning opportunities; it does not guarantee employment, income, interviews or rewards. Employer controls selection and hiring. Every listing discloses its actual engagement type: employment, temporary/shift work, training, contractor service, project gig, internship or volunteering. These types are not interchangeable.
All candidate categories are supported. Onboarding is progressive and CV-optional. No-experience users and qualified specialists are both first-class. Matching explains its reasons and allows correction. Do not infer or rank on protected/sensitive attributes.

## 2. Multi-segment pilot design
Target 3–5 verified employers across 2–3 segments, not all segments at once. Suggested cohort: 1–2 production/technical employers, 1 logistics/warehouse employer, 1 retail/service employer; optionally one office/digital/SME employer if there is a current vacancy and responsive contact. Choose by verified identity and representative authority, genuine hiring need, complete terms, publication permission, response commitment and willingness to confirm outcomes. Brand size alone is not a selection criterion.
This is a controlled pilot, not an unrestricted job-board launch. Manually verify every employer and vacancy. Do not scrape vacancies or claim partnership without written authorization.

## 3. Employer journey (EMP)
1. Organization applies; MASTER records legal identity and evidence/source.
2. Authorized representative is verified; scoped workspace members are assigned (HR, hiring manager, admin).
3. Employer accepts platform, vacancy publication, applicant-data and response terms.
4. Employer creates a vacancy with engagement type, location, schedule, compensation, duties, requirements, experience, selection stages, source and expiry.
5. MASTER reviews provenance, completeness, prohibited content and material claims; approved version is published.
6. Employer receives applications in a Party-scoped workspace and updates stages.
7. Candidate receives status changes and can correct or withdraw their application.
8. Employer records outcome; hire confirmation requires an authenticated authorized actor and suitable evidence.
9. Vacancy is paused, closed or expired. Material changes cannot silently rewrite terms for existing applicants.
Exceptions: identity/authority failure, misleading or stale vacancy, candidate fee demand, unauthorized export, employer no-response, material terms change, suspension.

## 4. Candidate journey (CAN)
1. Person enters without requiring a CV.
2. Candidate chooses goals/preferences: roles, skills, experience including no experience, location/commute, schedule, availability and work mode.
3. Results explain relevance and show employer verification/source status and material terms.
4. Candidate reviews privacy notice and employer recipient and chooses whether to share data.
5. Candidate applies using a structured profile; CV is optional unless a specific lawful process requires it and this is disclosed.
6. Candidate sees receipt, status, response expectations and can withdraw.
7. Candidate can correct data and report suspicious requests.
8. Employer decision is communicated; candidate can dispute inaccurate status.
9. Adjacent training, service work, gigs or resource access may be offered but are labelled as distinct opportunity types.
Exceptions: vacancy expires during application, terms change, duplicate application, notice not accepted, upload failure, withdrawal, employer no-response, fraud report, correction/deletion request.

## 5. Referrer journey (REF)
1. Referrer sees a vacancy with an employer-authorized referral program.
2. Before link creation, terms disclose sponsor/payer, eligible referrers, qualifying event, attribution window, duplicate policy, reward formula, evidence, timing, tax/documentation, appeal and expiry.
3. Referrer accepts terms and creates an opaque, revocable program-scoped link.
4. Candidate opens link, sees employer/vacancy and referral notice, and independently chooses whether to apply and disclose attribution.
5. Attribution is recorded without candidate identity in the URL. Candidate can disclose an existing application or another referral.
6. Employer confirms hiring only through authenticated employer workspace; qualifying event is checked against the exact accepted terms version.
7. Claim is reviewed. Referrer sees only permitted status, never candidate private data.
8. Approved reward is paid outside any platform wallet through an approved provider/accounting route.
Exceptions: self-referral, pre-existing application, multiple referrers, candidate opt-out, revoked/expired link, disputed source, cancelled hire, unmet retention condition, collusion, changed terms, unavailable legal/payout route.

## 6. Proposed attribution precedence
Do not silently overwrite source. Keep append-only attribution history and a deterministic decision record.
1. Preserve candidate's explicit declaration of an existing application/referral at application time.
2. If an active application for the same employer/vacancy predates a referral click, the later click does not claim that application.
3. If multiple eligible referrals precede the first application, apply the disclosed program rule (for example, first eligible referral in the window); never use undisclosed last-click logic.
4. Direct application is recorded as ORGANIC/DIRECT. A later referral cannot rewrite it unless candidate requests correction and program terms permit.
5. Different employers/vacancies are separate attribution scopes.
6. Fraud signals, conflicting evidence or missing terms route to MANUAL_REVIEW; no automatic reward.
7. Candidate privacy choice limits referrer visibility. Retain evidence only under an approved legal basis and retention schedule.
These are proposed product rules, not universal legal defaults. Exact rules require employer terms and counsel approval.

## 7. State models
Employer verification: SUBMITTED → EVIDENCE_REQUIRED → UNDER_REVIEW → VERIFIED / REJECTED / SUSPENDED.
Vacancy: DRAFT → REVIEW_REQUIRED → PUBLISHED → PAUSED / CLOSED / EXPIRED; alternatives REJECTED, WITHDRAWN, SUSPENDED.
Application: SUBMITTED → RECEIVED → SCREENING → INTERVIEW → OFFER → HIRED; alternatives REJECTED, WITHDRAWN, ON_HOLD, NO_RESPONSE, NOT_SELECTED, OFFER_DECLINED, EXPIRED. Store events separately and enforce actor authority.
Referral: CREATED → CLICKED → CANDIDATE_DISCLOSED → ATTRIBUTED → QUALIFYING_EVENT_PENDING → QUALIFIED → CLAIM_REVIEW → APPROVED → PAID; alternatives EXPIRED, REVOKED, DUPLICATE, DISPUTED, REJECTED, CANCELLED. Click is never qualification. Reward claim and payment are separate states.

## 8. Role/access matrix
| Actor | Allowed | Must not |
|---|---|---|
| Candidate | Manage own profile, consent, applications, withdrawal and reports | View other candidates or employer internal notes |
| Employer HR | Manage authorized vacancies/applications for own organization | Access unrelated employers or reuse data for undisclosed purposes |
| Hiring manager | View assigned vacancy applicants and update authorized stages | Change organization ownership or global settings |
| Employer admin | Manage scoped memberships/settings | Self-grant legal authority or platform privileges |
| Referrer | Manage own links and permitted reward status | View candidate CV, contact, interview or outcome details |
| MASTER reviewer | Verify employer/vacancy, moderate and audit | Make employer's final hiring decision |
| MASTER support | Case-based access with reason and audit | Browse candidate records without support purpose |

## 9. Acceptance test matrix
All tests are specifications, status NOT RUN until executed against implementation and evidence attached.
| ID | Scenario | Action/setup | Expected result | Priority |
|---|---|---|---|---|
| EMP-01 | Employer verification | Submit incomplete evidence | Cannot publish; evidence-required state | P0 |
| EMP-02 | Representative authority | Unverified member publishes | Denied and audited | P0 |
| EMP-03 | Employer isolation | Org A HR requests Org B applicant | Denied; no data leakage | P0 |
| EMP-04 | Vacancy completeness | Omit engagement type or material terms | Publication blocked | P0 |
| EMP-05 | Vacancy provenance | Copied listing without authorization | Rejected/held; not public | P0 |
| EMP-06 | Vacancy versioning | Change salary/location after applications | New version; prior snapshot retained; candidates notified | P0 |
| EMP-07 | Stale vacancy | Expiry reached | Expired/hidden pending revalidation | P1 |
| CAN-01 | No-CV application | Apply with structured profile only | Application accepted | P0 |
| CAN-02 | Data-sharing notice | Apply without required notice/choice | No employer data disclosure | P0 |
| CAN-03 | Candidate isolation | Employer requests candidate outside own vacancy | Denied and audited | P0 |
| CAN-04 | Withdrawal | Withdraw submitted application | State changes; employer notified; retention policy applied | P0 |
| CAN-05 | Concurrent close/apply | Vacancy closes while application submitted | Deterministic transaction; no orphan application | P0 |
| CAN-06 | Employer no-response | Response expectation missed | Truthful status and escalation; no false progress | P1 |
| CAN-07 | Fraud report | Candidate reports fee demand/fake vacancy | Case opened; evidence protected; moderation triggered | P0 |
| CAN-08 | Opportunity taxonomy | Contractor gig labelled employment | Validation/moderation rejects mislabel | P0 |
| CAN-09 | Explainable matching | Candidate asks why result shown | Reasons disclosed; editable; no protected-trait inference | P1 |
| REF-01 | Program authorization | Create program without employer approval/terms | Blocked | P0 |
| REF-02 | Terms snapshot | Change terms after link issued | Link tied to accepted version or explicitly revoked/reaccepted | P0 |
| REF-03 | Opaque link | Inspect public URL | No candidate identity/sensitive data | P0 |
| REF-04 | Direct application first | Candidate applies before referral click | Later click does not overwrite source | P0 |
| REF-05 | Multiple referrers | Two eligible referrals precede application | Disclosed deterministic rule; event history retained | P0 |
| REF-06 | Candidate opts out | Candidate declines referral attribution | No referrer attribution or unnecessary disclosure | P0 |
| REF-07 | Duplicate/self-referral | Duplicate claim attempted | Flagged/blocked or manual review under terms | P0 |
| REF-08 | Unverified hire | Referrer self-reports hire | No qualification until employer confirms | P0 |
| REF-09 | Retention condition | Hire fails agreed retention period | No reward unless terms explicitly say otherwise | P0 |
| REF-10 | Referrer privacy | Referrer requests CV/contact/interview status | Denied; own permitted status only | P0 |
| REF-11 | Disputed claim | Employer/referrer disagree | Manual review, evidence and appeal; no auto-payout | P0 |
| REF-12 | Payout gate | No approved legal/provider route | Payment blocked; no wallet/escrow | P0 |
| SYS-01 | Idempotency | Repeat application/referral/hire command | No duplicate application, attribution or reward | P0 |
| SYS-02 | Audit | Change stage, terms, attribution or reward | Actor/time/prior-new state/reason retained | P0 |
| SYS-03 | Retention/deletion | Deadline or deletion request | Approved workflow; legal hold handled separately | P0 |
| SYS-04 | Abuse/rate limits | Bot floods endpoints | Throttled and alerted; normal path remains usable | P1 |
| SYS-05 | Notification outage | Provider unavailable on stage change | State persists; retries; no duplicate side effect | P1 |
| SYS-06 | Search privacy | Search/index/export executes | No candidate private data in public search/analytics | P0 |
| SYS-07 | Engine separation | Employment application sent to Order/Reservation API | Rejected; separate aggregates/state machines | P0 |
| OPS-01 | Employer response | Repeated missed response expectation | Escalation and vacancy review/pause under policy | P1 |
| OPS-02 | Segment mix | Cohort of 3–5 employers across 2–3 segments | Cohort and segment results recorded; no false partner claim | P1 |
| OPS-03 | Hiring evidence | Employer marks candidate hired | Authorized evidence captured; counted once | P0 |

## 10. Pilot scorecard and gates
Report by segment/cohort: verified/active employers; authorized live vacancies and freshness; applications and qualified applications; response time/no-response; interviews/offers/hires/retention where measurable; complaints, withdrawals and fraud; repeat employer usage and willingness to pay; referral accuracy, disputes, qualified rewards and payout completion; cost to acquire/serve each side and contribution by model.
Do not blend segment results without denominators. Views, clicks and CV uploads are leading indicators, not hires.
GO: employers use the workflow, applicants receive timely responses, outcomes are evidenced, candidate trust is acceptable, legal/data gates pass. HOLD: interest exists but quality, response, attribution or economics remain uncertain. STOP/PAUSE: fake vacancies, candidate fees, data misuse, discriminatory practice, unsafe/unlawful reward route or refusal to evidence outcomes.

## 11. Launch blockers
Before live pilot: written Russian legal review of recruitment/intermediation status, labour/civil engagement taxonomy, personal-data roles/notices/consent and transfers as applicable, vacancy advertising, referral reward tax treatment, contracts and payment/fiscalization; employer agreements; privacy/retention schedule; security review; incident and complaint runbooks. No automated reward payout until all gates pass.