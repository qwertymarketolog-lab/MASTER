# MASTER — Requirements Traceability

This file maps requirements to design locations and future verification evidence. Update it with every material requirement or implementation change.

| ID | Requirement | Design reference | Verification evidence | Status |
|---|---|---|---|---|
| FR-001 | Customer can create a service request | SPECIFICATION §5 | Request-flow integration test | PROPOSED |
| FR-002 | Provider can submit an offer | SPECIFICATION §6 | Offer/authorization tests | PROPOSED |
| FR-003 | Agreed terms are versioned and immutable | SPECIFICATION §7–8; DATA_MODEL | Persistence and audit tests | PROPOSED |
| FR-004 | Scope/price changes require approvals | SPECIFICATION §8 | Change-request contract tests | PROPOSED |
| FR-005 | Evidence has provenance and access controls | SPECIFICATION §9; SECURITY | Upload/access/audit tests | PROPOSED |
| FR-006 | Complaint gives both parties a response path | SPECIFICATION §10 | Complaint workflow tests | PROPOSED |
| FR-007 | Expert panel supports recusal and inconclusive outcome | SPECIFICATION §10 | Expert-panel policy tests | PROPOSED |
| FR-008 | Category workflows are configurable/versioned | ARCHITECTURE §5 | Category contract tests | PROPOSED |
| FR-009 | Payment status comes from verified provider evidence | PAYMENT_MODEL; TRANSACTION_FINANCIAL_MODEL §§3–5 | Webhook/reconciliation tests | BLOCKED |
| FIN-001 | PaymentIntent, Payment, Transaction, Refund, Payout, Settlement, and Ledger are separate concepts | TRANSACTION_FINANCIAL_MODEL §3 | Domain schema and lifecycle contract tests | PROPOSED |
| FIN-002 | PartyType, OrganizationType, and TaxStatus constrain but do not determine legal payment flow | TRANSACTION_FINANCIAL_MODEL §2; BUSINESS_AND_LEGAL_MODEL | Scenario legal-role matrix and provider confirmation | BLOCKED |
| FIN-003 | Payment, Refund, Payout, and Settlement have independent evidence-driven state machines | TRANSACTION_FINANCIAL_MODEL §4 | State-transition and provider-adapter contract tests | PROPOSED |
| FIN-004 | Ledger uses balanced append-only double-entry records and is not a wallet | TRANSACTION_FINANCIAL_MODEL §§3.4, 5 | Accounting design review and journal invariant tests | PROPOSED |
| FIN-005 | Financial terminal states require authoritative provider/bank evidence and reconciliation | TRANSACTION_FINANCIAL_MODEL §§4–5 | Raw event, idempotency, reconciliation, and audit tests | PROPOSED |
| FIN-006 | Live flows require scenario-specific legal, provider, fiscalization, accounting, and security approval | TRANSACTION_FINANCIAL_MODEL §§2, 6–8; ADR-2026-011 | Written legal/provider approvals and end-to-end test evidence | BLOCKED |
| FIN-007 | Customer-facing supplier/MoR and statutory roles are resolved per scenario; ADR-2026-011 remains unapproved | ADR-2026-011; TRANSACTION_FINANCIAL_MODEL §2 | Written legal opinion, provider confirmation, fiscalization matrix | BLOCKED |
| FIN-008 | Provider eligibility distinguishes ordinary individual, NPD, IP individual profile, IP workspace, legal entity and TEAM patterns | TRANSACTION_FINANCIAL_MODEL §2.2 | Scenario-specific legal/tax/provider review | BLOCKED |
| FIN-009 | IP profile and legal counterparty mapping are frozen for each accepted Order | TRANSACTION_FINANCIAL_MODEL §2.2; IDENTITY_AND_ORGANIZATION_MODEL | Agreement snapshot and profile-switch regression tests | PROPOSED |
| FIN-010 | Ledger account catalogue and journal entries are source-backed, balanced and do not imply custody | TRANSACTION_FINANCIAL_MODEL §8.1 | Accounting opinion, journal invariant and reconciliation tests | PROPOSED |
| FIN-011 | Order, Payment, Payout and Settlement lifecycles are independent | TRANSACTION_FINANCIAL_MODEL §8.2 | Cross-lifecycle state and event contract tests | PROPOSED |
| FIN-012 | Hold/custody and dispute reserves are provider-controlled unless separately approved | TRANSACTION_FINANCIAL_MODEL §8.3 | Provider contract and legal review | BLOCKED |
| FIN-013 | Chargeback loss allocation and post-payout recourse are contractually defined before live processing | TRANSACTION_FINANCIAL_MODEL §8.4 | Provider contract, customer/provider terms, legal review | BLOCKED |
| FIN-014 | Reconciliation has defined cadence, accountable owner, exception handling and immutable source reports | TRANSACTION_FINANCIAL_MODEL §8.5 | Daily reconciliation evidence, exception register, monthly close | PROPOSED |
| FIN-015 | Pilot scope is bounded to approved domestic RUB provider routes; cards/SBP remain conditional | TRANSACTION_FINANCIAL_MODEL §8.6 | Provider capability and legal/data launch gates | PROPOSED |
| ID-016 | SERVICE Accounts have accountable owners and cannot be ActingParty independently | IDENTITY_AND_ORGANIZATION_MODEL §7; SECURITY | Machine-principal ownership and attribution tests | PROPOSED |
| ID-017 | Membership, RoleAssignment and Representation grant/revoke history is append-only and event-audited | IDENTITY_AND_ORGANIZATION_MODEL §7; future Evidence & Audit model | Grant/revoke audit integrity and historical authority reconstruction tests | PROPOSED |
| ID-001 | Account authentication is distinct from Person identity | IDENTITY_AND_ORGANIZATION_MODEL §2 | Account/person linking and recovery tests | PROPOSED |
| ID-002 | Party distinguishes individual and organization participants | IDENTITY_AND_ORGANIZATION_MODEL §2–3 | Party relationship and persistence tests | PROPOSED |
| ID-003 | One Person may act as customer and provider in different workflows | IDENTITY_AND_ORGANIZATION_MODEL §3 | Multi-capacity authorization tests | PROPOSED |
| ID-004 | Organization actions require active membership and scoped permissions | IDENTITY_AND_ORGANIZATION_MODEL §2.5–2.6 | Membership/role authorization matrix tests | PROPOSED |
| ID-005 | Representation is separate from membership and time/scope bounded | IDENTITY_AND_ORGANIZATION_MODEL §2.7 | Representation proof, expiry, and revocation tests | PROPOSED |
| ID-006 | Every consequential action records actor and acting Party | DATA_MODEL §4, §9 | Audit attribution tests | PROPOSED |
| ID-007 | Identity, membership, and representation data have separate purposes, access, and retention rules | DATA_PROTECTION §4; IDENTITY_AND_ORGANIZATION_MODEL | Data inventory and retention review | PROPOSED |
| ID-008 | Party kind and OrganizationType are distinct; SOLE_PROPRIETOR and TEAM containers do not assert separate legal personality | IDENTITY_AND_ORGANIZATION_MODEL §§2–4; GLOSSARY | Party taxonomy and legal-scenario review | PROPOSED |
| ID-009 | TaxStatus is time-bound, Party-scoped, source-backed, and snapshotted for consequential transactions | IDENTITY_AND_ORGANIZATION_MODEL §§2.8, 3; DATA_MODEL | Tax-status lifecycle and transaction snapshot tests; legal review | PROPOSED |
| ID-010 | All consequential actions use normalized ActingParty and immutable event-time snapshot | IDENTITY_AND_ORGANIZATION_MODEL §3; DATA_MODEL §§4, 9 | Cross-domain event schema and audit attribution tests | PROPOSED |
| ID-011 | Person/Organization verification claims are independent and source/time scoped | IDENTITY_AND_ORGANIZATION_MODEL; GLOSSARY | Verification policy and risk-gate tests | PROPOSED |
| ID-012 | ContactPoints have independent lifecycle, verification, privacy, and retention | GLOSSARY; DATA_MODEL; DATA_PROTECTION | Contact change, verification, access, and deletion tests | PROPOSED |
| ID-013 | Service Accounts are non-human principals without a required Person link | IDENTITY_AND_ORGANIZATION_MODEL; SECURITY | Machine-principal authorization and audit tests | PROPOSED |
| ID-014 | MVP enforces one active Account per Person; account merge is out of scope | IDENTITY_AND_ORGANIZATION_MODEL §2.1, §8 | Identity uniqueness and recovery tests | PROPOSED |
| ID-015 | Lawful pseudonymization preserves minimal historical transaction attribution via tombstone/reference | IDENTITY_AND_ORGANIZATION_MODEL §7; DATA_PROTECTION | Retention/deletion and historical audit tests; legal review | PROPOSED |
| SEC-001 | Cross-tenant access is denied unless explicitly granted | SECURITY §4 | API/database/storage/search/cache/export isolation tests | PROPOSED |
| SEC-002 | Membership and representation revocation blocks new actions | SECURITY §4 | Revocation and delayed-job authorization tests | PROPOSED |
| SEC-003 | Platform staff privileges are separate and audited | SECURITY §5 | Privilege boundary and access audit tests | PROPOSED |
| SEC-004 | Account takeover, stale authority, and forged representation are mitigated | THREAT_MODEL §Threat scenarios 15–19 | Account recovery, revocation, representation, and abuse tests | PROPOSED |
| NFR-001 | Every resource enforces object-level authorization | SECURITY §2–4 | Authorization matrix tests | PROPOSED |
| NFR-002 | Sensitive data is minimized and classified | DATA_MODEL; DATA_PROTECTION | Data inventory/privacy review | PROPOSED |
| NFR-003 | Russian localization and cross-border flows reviewed | DATA_PROTECTION §3–6 | Written legal/data-flow assessment | BLOCKED |
| NFR-004 | Backup restoration is tested | SECURITY §2 | Restore drill report | PROPOSED |
| NFR-005 | Provider integrations are replaceable | ARCHITECTURE §6 | Adapter contract tests | PROPOSED |
| GOV-001 | Material changes have impact analysis | CHANGE_MANAGEMENT | PR/ADR review | ACCEPTED |
| GOV-002 | CI evidence is tied to exact commit | CHANGE_MANAGEMENT §4–5 | CI run/job/artifact references | ACCEPTED |

**Status meanings:** PROPOSED = requirement defined, implementation absent; BLOCKED = dependent legal/provider decision unresolved; ACCEPTED = governance rule approved. PASS at design review means the principle is accepted, not that a requirement is implemented or verified. Do not mark IMPLEMENTED or VERIFIED without fresh evidence.


## Foundation v1.1 requirements (documentation baseline)

| ID | Requirement | Design reference | Verification evidence | Status |
|---|---|---|---|---|
| F11-01 | Engine A and Engine B have separate workflows and unit economics | MASTER_DUAL_ENGINE_ECONOMICS.md | Cross-document and KPI review | PROPOSED |
| F11-02 | Shared Party/identity model is reused; no duplicate user type | SPACE_AND_EQUIPMENT_MODEL.md; IDENTITY_AND_ORGANIZATION_MODEL.md | Schema/authorization review | PROPOSED |
| F11-03 | Facility owner, operator and access provider are distinct scoped Party roles | SPACE_AND_EQUIPMENT_MODEL.md | Role matrix and evidence review | PROPOSED |
| F11-04 | Resource is distinct from EquipmentAsset | SPACE_AND_EQUIPMENT_MODEL.md | ER model and examples | PROPOSED |
| F11-05 | Facility → SpaceZone → Resource is consistent | SPACE_AND_EQUIPMENT_MODEL.md | Data/API review | PROPOSED |
| F11-06 | Booking lifecycle is independent of Order and Payment | BOOKING_AND_CAPACITY_MODEL.md | State-machine contract tests | PROPOSED |
| F11-07 | Exclusive resource slots cannot be double-booked | BOOKING_AND_CAPACITY_MODEL.md | Concurrent integration test | PROPOSED |
| F11-08 | Capacity-limited resources cannot oversell | BOOKING_AND_CAPACITY_MODEL.md | Concurrent allocation test | PROPOSED |
| F11-09 | HOLD expiry and idempotency are reliable | BOOKING_AND_CAPACITY_MODEL.md | Retry/expiry tests | PROPOSED |
| F11-10 | Access requires reservation, policy and eligibility | BOOKING_AND_CAPACITY_MODEL.md; SECURITY.md | Authorization matrix tests | PROPOSED |
| F11-11 | Safety briefing/credentials are resource-specific | WORKSHOP_OPERATIONS_AND_SAFETY.md | Policy and test evidence | PROPOSED |
| F11-12 | Inspection, maintenance and incident can block a resource | WORKSHOP_OPERATIONS_AND_SAFETY.md | State-transition tests | PROPOSED |
| F11-13 | Owner/operator duties are reviewed per site | BUSINESS_AND_LEGAL_MODEL.md | Written legal/operational matrix | BLOCKED |
| F11-14 | No wallet, escrow or automatic damage debit is introduced | PAYMENT_MODEL.md; TRANSACTION_FINANCIAL_MODEL.md | Legal/provider/accounting review | PROPOSED |
| F11-15 | Relevant Russian legal applicability is assessed on actual flows | BUSINESS_AND_LEGAL_MODEL.md | Written Russian legal opinion | BLOCKED |
| F11-16 | MVP uses a bounded partner-resource experiment | ROADMAP.md; FOUNDATION_V1_1_ADDENDUM.md | Approved pilot scope and stop criteria | PROPOSED |
| F11-17 | Open founder decisions are resolved before affected features launch | FOUNDATION_V1_1_ADDENDUM.md | Recorded decisions | BLOCKED |
| F11-18 | Requirements map to implementation and reproducible verification | CHANGE_MANAGEMENT.md | Traceability and CI/test evidence | NOT IMPLEMENTED |

The checklist in F11_ACCEPTANCE_CHECKLIST.md is NOT EXECUTED. A proposed design row is not implementation or verification evidence.


## Foundation v1.2 employment and referral requirements

| ID | Requirement | Design reference | Verification evidence | Status |
|---|---|---|---|---|
| F12-01 | Engine C is distinct from service Orders and resource Reservations | EMPLOYMENT_AND_REFERRAL_ENGINE.md | Domain/state review | PROPOSED |
| F12-02 | Employer organization and representative are verified | EMPLOYMENT_AND_REFERRAL_ENGINE.md | Evidence-backed onboarding review | BLOCKED |
| F12-03 | Vacancy type and material terms are explicit/versioned | EMPLOYMENT_AND_REFERRAL_ENGINE.md | Vacancy contract tests | PROPOSED |
| F12-04 | Candidate can apply using structured skills without mandatory CV | EMPLOYMENT_AND_REFERRAL_ENGINE.md | UX acceptance test | PROPOSED |
| F12-05 | Employer controls hiring decision; MASTER does not guarantee placement | SPECIFICATION.md | UX/legal review | PROPOSED |
| F12-06 | Candidate data is purpose-limited and Party-scoped | SECURITY.md; DATA_MODEL.md | Access-control and privacy tests | NOT IMPLEMENTED |
| F12-07 | Referral program has signed terms and defined qualifying event | EMPLOYMENT_AND_REFERRAL_ENGINE.md | Employer contract and event evidence | BLOCKED |
| F12-08 | Referral attribution is auditable and resistant to duplicates/fraud | EMPLOYMENT_AND_REFERRAL_ENGINE.md | Abuse-case and integration tests | NOT IMPLEMENTED |
| F12-09 | No candidate-paid application fee or candidate-data sale | EMPLOYMENT_AND_REFERRAL_ENGINE.md | Contract, UX and policy review | PROPOSED |
| F12-10 | Recruitment, labour, privacy, tax and payment applicability reviewed | BUSINESS_AND_LEGAL_MODEL.md | Written Russian legal opinion | BLOCKED |
| F12-11 | Employer MVP is direct/authorized, limited and manually verified | ROADMAP.md | Pilot scope and source authorization | PROPOSED |
| F12-12 | Hiring funnel reports actual hires, not clicks/CVs | MASTER_DUAL_ENGINE_ECONOMICS.md | Metric definitions and source reconciliation | PROPOSED |

These requirements are documentation-level proposals. No employer, vacancy, referral payout, implementation or hiring result is VERIFIED by this table.

## Foundation v1.3 — scenario and test coverage

| ID | Requirement | Design / test reference | Evidence | Status |
|---|---|---|---|---|
| F13-01 | All candidate categories supported, including no experience and qualified specialists | EMPLOYMENT_SCENARIOS_AND_TEST_MATRIX.md; CAN-01…CAN-09 | UX tests across personas | NOT VERIFIED |
| F13-02 | Pilot spans several employer segments but remains bounded | EMPLOYMENT_SCENARIOS_AND_TEST_MATRIX.md; OPS-02 | Verified employer cohort | NOT VERIFIED |
| F13-03 | Employer identity and representative authority precede publication | EMP-01…EMP-03 | Verification/access tests | NOT VERIFIED |
| F13-04 | Vacancy provenance and material terms are verified/versioned | EMP-04…EMP-07 | Vacancy workflow tests | NOT VERIFIED |
| F13-05 | Candidate consent, correction, withdrawal and privacy enforced | CAN-01…CAN-07; SYS-03/SYS-06 | Privacy/security tests | NOT VERIFIED |
| F13-06 | Referrer cannot access candidate private data | REF-10 | Authorization test | NOT VERIFIED |
| F13-07 | Attribution conflicts resolved under disclosed terms | REF-04…REF-06; REF-11 | Attribution tests | NOT VERIFIED |
| F13-08 | Reward depends on verified qualifying event and approved payout route | REF-08…REF-12 | Employer evidence/finance reconciliation | BLOCKED |
| F13-09 | Cross-engine state/data boundaries remain separate | SYS-07 | Domain/API tests | NOT VERIFIED |
| F13-10 | Hiring funnel/economics reported by segment | OPS-03 and scorecard | Reconciled analytics | NOT VERIFIED |
| F13-11 | Legal, privacy, security and operational gates pass before launch | Launch blockers in test matrix | Written approvals/runbooks | BLOCKED |

F13 tests are specifications and remain NOT RUN until executed against an implementation. No pass or employer result is implied.


## Foundation v1.4 — aggregator requirements

| ID | Requirement | Design reference | Verification evidence | Status |
|---|---|---|---|---|
| AGG-01 | Approved sourced vacancies can appear without employer registration | VACANCY_AGGREGATION_ARCHITECTURE.md §§1–2 | Source-origin integration test | NOT VERIFIED |
| AGG-02 | Access/display rights recorded per source | §§3, 11 | Source registry review/audit | BLOCKED |
| AGG-03 | Every listing has provenance, source label and freshness | §§4–7 | Ingestion/UI tests | NOT VERIFIED |
| AGG-04 | Publisher, employer and MASTER partner are distinct | §§2, 5 | Domain/UI tests | NOT VERIFIED |
| AGG-05 | Default apply route opens original destination | §6 | Redirect integration test | NOT VERIFIED |
| AGG-06 | In-platform application requires explicit authorization | §6 | Authorization/data-flow test | NOT VERIFIED |
| AGG-07 | Duplicate, stale, closed and withdrawn vacancies handled | §§4, 7 | Ingestion lifecycle tests | NOT VERIFIED |
| AGG-08 | Ordinary sharing creates no paid referral entitlement | §8 | Referral boundary tests | NOT VERIFIED |
| AGG-09 | Paid referral requires sponsor authority and qualifying evidence | §8 | Program authorization tests | BLOCKED |
| AGG-10 | No unsupported partner/endorsement claims | §§2, 7 | Moderation tests | NOT VERIFIED |


## Backend/API specification v0.1

The following rows define proposed implementation evidence. All remain **NOT IMPLEMENTED / NOT RUN** until code and reproducible checks exist.

| ID | Requirement | Design reference | Required evidence | Status |
|---|---|---|---|---|
| BE-001 | Public catalogue exposes published vacancies only | BACKEND_API_DATABASE_SPECIFICATION.md §6.1 | API integration test | NOT IMPLEMENTED |
| BE-002 | Vacancy inclusion does not require employer registration when source policy permits | §§1, 2, 4.3 | Source-origin integration test | NOT VERIFIED |
| BE-003 | Source activation requires current access/display permission evidence | §§4.2, 5, 7.1 | Negative activation test + review evidence | BLOCKED |
| BE-004 | Every published vacancy has provenance, attribution and freshness | §§4.3, 5 | API/UI test | NOT IMPLEMENTED |
| BE-005 | Outbound apply uses a stored validated destination; arbitrary URLs are rejected | §§4.4, 5, 6.1 | Redirect security test | NOT IMPLEMENTED |
| BE-006 | Outbound click never becomes an application or hiring outcome | §§5, 7.4 | Domain/API test | NOT IMPLEMENTED |
| BE-007 | Cross-Party access is denied unless scoped authority exists | §§5, 8 | Authorization/IDOR test matrix | NOT IMPLEMENTED |
| BE-008 | Source ingestion is idempotent and isolated per source | §§4.2, 5, 7.2 | Replay and outage tests | NOT IMPLEMENTED |
| BE-009 | Employer workspace and in-platform applications require explicit data-access grant | §§2, 4.5, 6.4 | Negative integration/access tests | BLOCKED |
| BE-010 | Referral reward qualification requires sponsor terms and verified evidence | §§4.6, 5, 7.4 | Domain test + contract evidence | BLOCKED |
| BE-011 | Candidate data has purpose, access, retention and deletion controls | §§4.5, 9.2 | Data inventory + privacy/security tests | BLOCKED |
| BE-012 | Engine A Order and Engine B Reservation retain independent lifecycles | §§4.7, 5, 7.5 | Domain/contract tests | NOT IMPLEMENTED |
| BE-013 | Production readiness includes successful backup restoration | §9.4, BE-024 | Restore drill report | NOT VERIFIED |

These rows are specifications, not evidence of implemented controls. The complete acceptance matrix is in BACKEND_API_DATABASE_SPECIFICATION.md §10.
