# MASTER Foundation v1.1 — Acceptance Checklist

**Status:** NOT EXECUTED. This is a review checklist, not a claim that requirements have passed.

| ID | Acceptance criterion | Required evidence | Status |
|---|---|---|---|
| F11-01 | Engine A and Engine B have separate workflows and unit economics | Cross-document review and KPI definitions | NOT VERIFIED |
| F11-02 | Shared identity/Party model is reused; no duplicate user type | Data model and authorization review | NOT VERIFIED |
| F11-03 | FacilityPartyRole distinguishes owner, operator and access provider | Schema/role matrix review | NOT VERIFIED |
| F11-04 | Resource is distinct from EquipmentAsset | ER model and examples | NOT VERIFIED |
| F11-05 | Facility → SpaceZone → Resource hierarchy is consistent | Data/API review | NOT VERIFIED |
| F11-06 | Booking is independent of Order and Payment | State-machine and API review | NOT VERIFIED |
| F11-07 | Overlapping exclusive reservations are prevented | Concurrent integration test | NOT VERIFIED |
| F11-08 | Capacity-limited resources cannot oversell | Concurrent allocation test | NOT VERIFIED |
| F11-09 | HOLD expiry and idempotency are reliable | Retry/expiry integration tests | NOT VERIFIED |
| F11-10 | Access requires reservation, policy and eligibility | Authorization matrix tests | NOT VERIFIED |
| F11-11 | Safety briefing and credentials are resource-specific | Operations policy and tests | NOT VERIFIED |
| F11-12 | Inspection, maintenance and incident can block a resource | State-transition tests | NOT VERIFIED |
| F11-13 | Owner/operator and actual duties are reviewed per site | Written legal/operational matrix | NOT VERIFIED |
| F11-14 | No wallet, escrow or automatic damage debit is introduced | Financial/legal review | NOT VERIFIED |
| F11-15 | 103-FZ/54-FZ/152-FZ/289-FZ applicability is assessed on actual flows | Written Russian legal opinion | NOT VERIFIED |
| F11-16 | MVP uses a bounded partner-resource experiment | Approved pilot scope and stop criteria | NOT VERIFIED |
| F11-17 | Open founder decisions are resolved before affected features launch | Recorded decisions | NOT VERIFIED |
| F11-18 | Requirements map to implementation and reproducible verification | Traceability and CI/test evidence | NOT VERIFIED |

A status may change to PASS only with a linked, dated evidence record and accountable reviewer. Legal approval, operational approval, implementation and software verification are separate evidence dimensions.


## Foundation v1.2 — Employment Engine review checklist

**Status:** NOT EXECUTED. These checks do not replace the F11 checks.

| ID | Acceptance criterion | Required evidence | Status |
|---|---|---|---|
| F12-01 | Employment is distinct from Order and Reservation | Domain/state review | NOT VERIFIED |
| F12-02 | Employer and authorized representative verified | Employer evidence | NOT VERIFIED |
| F12-03 | Vacancy terms and engagement type are explicit/versioned | Vacancy review/tests | NOT VERIFIED |
| F12-04 | Structured candidate profile supports no-CV path | UX test | NOT VERIFIED |
| F12-05 | Employer retains hiring decision; no guarantee claims | Legal/UX review | NOT VERIFIED |
| F12-06 | Candidate data is Party-scoped and purpose-limited | Security/privacy tests | NOT VERIFIED |
| F12-07 | Referral program has written terms and qualifying event | Signed employer terms | NOT VERIFIED |
| F12-08 | Referral attribution and reward claim are auditable | Abuse and payout tests | NOT VERIFIED |
| F12-09 | No candidate application fee or data sale | Contract/UX/policy audit | NOT VERIFIED |
| F12-10 | Recruitment/labour/privacy/tax/payment review completed | Written Russian legal opinion | NOT VERIFIED |
| F12-11 | Pilot uses authorized vacancies and bounded employer cohort | Pilot approval | NOT VERIFIED |
| F12-12 | Funnel distinguishes applications, interviews and actual hires | Metric/data validation | NOT VERIFIED |



## Foundation v1.3 — audience, segment and scenario acceptance

**Status:** NOT EXECUTED. The companion test matrix is an executable specification target, not evidence of passing tests.

| ID | Acceptance criterion | Required evidence | Status |
|---|---|---|---|
| F13-01 | Candidate journeys support no-experience users and qualified specialists | Persona-based UX tests | NOT VERIFIED |
| F13-02 | Pilot spans 2–3 segments with a bounded verified employer cohort | Employer evidence and cohort report | NOT VERIFIED |
| F13-03 | Employer identity and representative authority precede vacancy publication | EMP-01…EMP-03 | NOT VERIFIED |
| F13-04 | Vacancy provenance and material terms are complete and versioned | EMP-04…EMP-07 | NOT VERIFIED |
| F13-05 | Candidate consent, privacy, correction and withdrawal work | CAN-01…CAN-07; SYS-03/SYS-06 | NOT VERIFIED |
| F13-06 | Referrers cannot access candidate private data | REF-10 | NOT VERIFIED |
| F13-07 | Attribution conflicts use disclosed deterministic rules | REF-04…REF-06; REF-11 | NOT VERIFIED |
| F13-08 | Reward requires verified qualifying event and approved payout route | REF-08…REF-12 | BLOCKED |
| F13-09 | Employment stays separate from Order and Reservation | SYS-07 | NOT VERIFIED |
| F13-10 | Hiring funnel and economics are reported by segment | OPS-03 and scorecard | NOT VERIFIED |
| F13-11 | Legal, privacy, security and operating gates pass before launch | Written approvals/runbooks | BLOCKED |

