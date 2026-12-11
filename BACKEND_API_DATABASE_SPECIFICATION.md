# MASTER — Backend, API and Database Specification v0.1

**Status:** DRAFT FOR REVIEW  
**Target branch:** `docs/backend-api-db-spec-v0.1`  
**Baseline:** Foundation v1.4 / aggregator-first direction  
**Scope:** backend contract and logical data model; documentation only  
**Implementation status:** NOT IMPLEMENTED  
**Verification status:** NOT RUN  
**Decision status:** proposed engineering specification; not a production schema, legal opinion, or launch approval

---

## 1. Purpose and governing decisions

This document translates the existing MASTER product and architecture direction into a reviewable backend contract. It is a specification for implementation planning, not authorization to launch every described domain.

Binding design constraints carried forward:

1. MASTER is a modular monolith initially. No microservices are introduced without measured justification.
2. Engine C — vacancy aggregation and employment discovery — is the near-term product priority.
3. The catalogue is aggregator-first: a vacancy from an approved source may be displayed without the employer registering with MASTER.
4. Source publisher, employer-as-listed, verified employer, MASTER partner and referral sponsor are distinct concepts and statuses.
5. Default application flow is an outbound link to the original application destination. A click is not an application, interview or hire.
6. In-platform applications, employer workspaces and paid referral programs are optional integrations requiring explicit authorization and separate data/contract review.
7. Engine A (services/orders) and Engine B (facilities/resources/reservations) retain separate domain models and lifecycles. They are not collapsed into Vacancy, Application or a universal transaction.
8. `Opportunity` may be a read/search/recommendation projection only; it is not a write aggregate or lifecycle owner.
9. No wallet, escrow, custody of third-party funds, automatic payout, payment orchestration or applicant-data sale is in this scope.
10. Historical decisions remain intact. This specification adds detail; it does not silently supersede earlier ADRs.

### 1.1 Status vocabulary

- **CONFIRMED DIRECTION** — directly supported by an explicit product decision already recorded in project materials.
- **PROPOSED** — engineering choice recommended here; requires review before implementation.
- **NOT VERIFIED** — depends on repository/code inspection, interviews, source permissions, provider capability, legal review or runtime evidence not yet established.
- **BLOCKED** — must not be activated until the named evidence or approval exists.
- **OUT OF SCOPE** — intentionally excluded from this specification/MVP.

A proposed table or endpoint does not mean it exists in code.

---

## 2. Delivery boundary and sequencing

### Phase 0 — contract and evidence (current)

- Review this specification against the conceptual map, vacancy aggregation architecture, identity model and security baseline.
- Resolve open questions that materially affect public interfaces, personal data, source rights or data ownership.
- Validate product assumptions through interviews; do not expand the schema solely to make the platform appear universal.
- Select exact runtime/database versions only after repository inspection.

### Phase 1 — aggregator catalogue foundation

**Proposed first implementation slice:**

- Account authentication and session lifecycle using a replaceable identity adapter.
- Person / Party / Organization references sufficient for candidate accounts and platform operations.
- Scoped authorization and audit events.
- Source registry and permission review records.
- Source ingestion jobs using only approved access methods.
- Canonical vacancy versions, provenance, deduplication, freshness and moderation.
- Public vacancy search/detail and safe outbound application redirect.
- Admin source/vacancy moderation.
- Operational health, retry, idempotency and takedown controls.

Employer registration is not a prerequisite for catalogue inclusion. Candidate accounts may be optional for public vacancy discovery unless a separately approved feature requires an account.

### Phase 2 — optional authorized employment integrations

Only after explicit approval:

- Employer organization workspace and representative authority.
- Employer-authored vacancies and controlled editing.
- In-platform applications and candidate data access.
- Employer-confirmed application/interview/hire outcomes.
- Sponsor-authorized referral programs with versioned terms and qualifying evidence.

Each capability has its own authorization, notice/consent, retention and legal gate. Do not enable by merely adding a role or boolean flag.

### Phase 3 — other engines

Engine A (services/orders) and Engine B (facilities/resources/reservations) are separate bounded modules. Their implementation contracts must be detailed and accepted independently before production implementation. This document records integration boundaries only; it is not a complete executable specification for their state machines.

---

## 3. Proposed technical shape

### 3.1 Deployment

**PROPOSED:** one backend application (modular monolith), one relational primary database, background worker process, object storage only where permitted, and a web frontend. Use a transactional outbox for reliable internal-to-external side effects where needed.

Do not introduce a message broker, search cluster, microservices, event sourcing platform or distributed cache before measured requirements justify them. Database-backed jobs and relational search may be sufficient for the first catalogue.

### 3.2 Database

**PROPOSED DEFAULT:** PostgreSQL as the relational system of record.

This is a recommendation, not a verified repository choice. Confirm the actual application stack, hosting, data residency, provider terms, backup/restore, expected query volume and operational ownership before selecting a production service/version.

Use migrations as the only schema-change path. Store UTC instants in timezone-aware timestamp columns; preserve source-provided local dates/time zones separately where their meaning matters. Store money as integer minor units plus ISO currency and period; never use floating point for money.

### 3.3 API

**PROPOSED:** versioned REST API under `/api/v1`, JSON request/response, OpenAPI 3.1 contract, consistent error envelope, cursor pagination for large lists, and explicit idempotency for retried write operations.

Do not expose database models directly. API DTOs are versioned public contracts. Internal module calls use typed application services/commands and must not bypass domain authorization.

### 3.4 Module ownership

| Module | Owns | Must not own |
|---|---|---|
| Identity & Access | Account, credentials adapter, sessions, authorization evaluation | Vacancy or employer business rules |
| Parties & Organizations | Person, Party, Organization, Membership, Representation | Login credentials |
| Source Registry | Source identity, rights/permission evidence, allowed access/display policy | Vacancy publication decision alone |
| Vacancy Ingestion | Source adapters, jobs, fetch attempts, parse/normalize pipeline | Candidate application lifecycle |
| Vacancy Catalogue | Canonical vacancy, versions, provenance, moderation, freshness | Employer partnership inference |
| Search & Discovery | Read models, filters, ranking explanations | Authoritative vacancy state |
| Outbound Apply | Safe redirect and permitted aggregate click telemetry | Claiming an application/hire |
| Employment Integration (optional) | Employer workspace, authorized applications and outcomes | Default aggregator ingestion |
| Referral Management (optional) | Sponsor terms, attribution, qualifying evidence and claims | General-purpose wallet/payout |
| Audit & Compliance | Audit, consent/legal-basis references, retention workflows | Domain state ownership |
| Admin & Support | Moderation and operational workflows | Unscoped access to candidate data |

Cross-module writes go through the owning module's application service. A module must not update another module's tables directly.

---

## 4. Logical database model

This is a logical model. Names are provisional; final SQL types, constraints and migration ordering are implementation work.

### 4.1 Shared identity and access

Reuse the existing conceptual model; do not create parallel user tables for every cabinet.

| Table | Key fields (logical) | Notes |
|---|---|---|
| `accounts` | id, status, created_at, updated_at | Authentication principal; no profile/organization semantics |
| `account_auth_methods` | id, account_id, provider, subject, status, linked_at | Unique provider + subject; no provider password stored |
| `sessions` | id, account_id, created_at, expires_at, revoked_at, device metadata | Store only necessary session/security metadata |
| `persons` | id, account_id, status, created_at | Human identity; one active Account per Person is the current MVP assumption |
| `parties` | id, kind, status, created_at | INDIVIDUAL or ORGANIZATION participant |
| `individual_parties` | party_id, person_id | Natural person acting in own name |
| `organizations` | party_id, organization_type, display_name, legal attributes, status | A workspace/container is not automatically a separate legal person |
| `memberships` | id, person_id, organization_party_id, status, valid_from, valid_until | Membership is not proof of signing authority |
| `role_definitions` | id, code, version, status | Versioned role vocabulary |
| `permission_definitions` | id, code, description | Specific operation/resource permissions |
| `role_assignments` | id, subject_type, subject_id, role_id, scope_type, scope_id, valid_from, valid_until | Scoped, time-bounded grants |
| `representations` | id, represented_party_id, representative_person_id, scope, evidence_id, status, valid_from, valid_until, revoked_at | Separate from Membership |
| `verification_claims` | id, subject_type, subject_id, claim_type, source, status, checked_at, valid_until, evidence_ref | Claim-specific, not one universal trust score |
| `contact_points` | id, person_id, type, encrypted_value/reference, verification_status, purpose, visibility | Separate lifecycle and retention |
| `audit_events` | id, actor_account_id, actor_person_id, acting_party_id, action, target_type, target_id, occurred_at, correlation_id, metadata_ref | Append-only; minimize personal data in metadata |

The schema must preserve event-time ActingParty/authority snapshots for consequential actions. A revoked membership must not rewrite historical attribution. Retention/tombstone rules require approved policy; do not retain identifying data indefinitely by default.

### 4.2 Source registry and permissions

| Table | Key fields (logical) | Notes |
|---|---|---|
| `vacancy_sources` | id, name, publisher_type, canonical_domain, source_status, owner_contact_ref | Source publisher is not necessarily the employer |
| `source_access_methods` | id, source_id, method_type, endpoint_ref, credential_ref, status | Credentials stored in managed secret storage, never plaintext in DB/logs |
| `source_permission_reviews` | id, source_id, reviewer, reviewed_at, status, terms_version, evidence_ref, next_review_at | No activation without recorded approval |
| `source_policy_versions` | id, source_id, version, allowed_access, allowed_fields, display_policy, attribution_policy, logo_policy, retention_policy, rate_limit, effective_from, effective_until | Immutable versioned policy |
| `source_fetch_jobs` | id, source_id, idempotency_key, scheduled_at, status, attempts, started_at, finished_at | Retryable, idempotent job |
| `source_fetch_attempts` | id, job_id, outcome, http_status, fetched_at, duration_ms, error_code, response_ref | Do not store raw payload unless permitted |
| `source_records` | id, source_id, external_record_key, source_url, source_updated_at, content_hash, last_seen_at, status | Unique source + external key where stable |
| `source_evidence` | id, source_id, record_id, evidence_type, reference, captured_at, policy_version_id | Provenance and rights evidence |

Source permission must be evaluated against the exact access method, fields, display, attribution, storage, retention and refresh behavior. A public URL is not a permission grant. If rights are unclear or lapse, suspend ingestion/public display as required by the policy and preserve an auditable reason.

### 4.3 Vacancy catalogue

| Table | Key fields (logical) | Notes |
|---|---|---|
| `vacancies` | id, canonical_key, employer_name_as_published, optional employer_party_id, employer_identity_status, moderation_status, current_version_id, created_at | Employer Party link is optional |
| `vacancy_versions` | id, vacancy_id, version_no, title, permitted_description, occupation, location fields, work_mode, engagement_type, schedule, compensation fields, experience_level, requirements, published_at, deadline, source_id, source_record_id, source_url, application_mode, application_url, content_hash, normalization_version, created_at | Immutable material content versions |
| `vacancy_provenance` | id, vacancy_version_id, source_id, source_record_id, policy_version_id, attribution_text, observed_at | Every public listing traces to source evidence |
| `vacancy_status_events` | id, vacancy_id, from_status, to_status, reason, actor, occurred_at | Append-only state history |
| `vacancy_dedup_clusters` | id, canonical_key, status, reviewed_at | Cluster similar records without destructive merge |
| `vacancy_dedup_members` | cluster_id, vacancy_id, match_method, confidence | Distinct source records remain traceable |
| `vacancy_reports` | id, vacancy_id, reporter_ref, reason, status, created_at, resolved_at | Broken, stale, misleading, rights/privacy concerns |
| `vacancy_moderation_actions` | id, vacancy_id, action, reason, moderator, occurred_at | Audited publish/hold/remove actions |

Separate source-provided text from normalized values. Store only fields allowed by the active source policy. Do not invent missing compensation, employer identity, vacancy status, dates or requirements. Keep the original source URL and last-checked timestamp.

### 4.4 Search projection and outbound application

| Table | Key fields (logical) | Notes |
|---|---|---|
| `vacancy_search_documents` | vacancy_id, version_id, searchable fields, indexed_at | Rebuildable read model; not authoritative |
| `outbound_apply_events` | id, vacancy_id, version_id, destination_host, occurred_at, coarse analytics fields | Only if permitted; avoid candidate identity unless separately justified/approved |
| `redirect_tokens` | id, opaque_token_hash, vacancy_version_id, expires_at, used_at, status | Optional anti-tamper token; no PII in URL |

Redirect handler must resolve a stored, validated destination from the active vacancy version; it must not accept arbitrary client-supplied URLs. Use an allowlist/policy check, safe HTTP redirect behavior and abuse controls. Never expose credentials or internal source endpoints. A click event is analytics only.

### 4.5 Optional employment integrations (not Phase 1)

| Table | Key fields (logical) | Notes |
|---|---|---|
| `employer_profiles` | organization_party_id, verification_status, profile_fields | Optional; not needed for sourced listing |
| `employer_data_access_grants` | id, organization_party_id, purpose, data_scope, granted_by, valid_from, valid_until, revoked_at | Explicit and revocable |
| `candidate_profiles` | person_id, visibility, structured profile fields | Purpose-limited; private by default |
| `candidate_consents` | id, person_id, purpose, notice_version, legal_basis_ref, granted_at, withdrawn_at | Consent is not a substitute for another required legal basis |
| `job_applications` | id, vacancy_id, candidate_person_id, submission_mode, status, submitted_at | Only for authorized in-platform flow |
| `application_events` | id, application_id, event_type, actor, occurred_at, evidence_ref | Auditable application lifecycle |
| `hiring_outcomes` | id, application_id, outcome_type, confirmed_by, evidence_ref, confirmed_at | Never infer from click or referrer claim |

Do not create these tables merely to support a future-looking UI. Enable only after the applicant-data controller/processor roles, purpose, notices, access, retention, deletion, source/employer authority and operational workflow have been reviewed.

### 4.6 Optional referral integration (not Phase 1)

| Table | Key fields (logical) | Notes |
|---|---|---|
| `referral_programs` | id, sponsor_party_id, status, starts_at, ends_at | Sponsor authority required |
| `referral_terms_versions` | id, program_id, version, terms, qualifying_event, payer, reward_terms, effective_at | Immutable terms |
| `referral_attributions` | id, program_id, vacancy_id, referrer_party_id, opaque_code_hash, attributed_at, status | No candidate PII in public URL |
| `referral_qualification_events` | id, attribution_id, event_type, evidence_ref, verified_at | Click alone is not qualification |
| `referral_reward_claims` | id, qualification_event_id, status, decision_ref | Not a wallet balance or payout instruction |

Any actual payout is outside this scope and requires separate approved legal, tax, accounting, contractual and provider design.

### 4.7 Other engines

Engine A and Engine B reuse Account, Person, Party, Organization, Membership, Representation, Evidence and Audit. They retain distinct domain tables and APIs:

- Engine A: ServiceCategory, Request, Offer, AgreementSnapshot, Order, OrderEvent, ChangeRequest, Deliverable, Complaint/Case.
- Engine B: Facility, SpaceZone, Resource, EquipmentAsset, AvailabilityRule, Reservation, ReservationEvent, ResourceAccessGrant, Inspection, MaintenanceWorkOrder, Incident.

No table named `opportunities` may become the authoritative owner of vacancy, application, order, reservation, referral or payment state. A search projection may carry a typed reference to its source domain record.

---

## 5. Core invariants and database constraints

The implementation must enforce these invariants in domain logic and, where possible, database constraints:

1. Every tenant-owned record has an owning Party or an explicit platform-global classification.
2. A client-supplied `party_id`, `organization_id` or tenant identifier never establishes authority by itself.
3. Organization access requires active Membership plus a scoped Role Assignment and, where legally/operationally required, valid Representation.
4. Roles are scoped and time-bounded; no global "employer" or "master" role grants access to all resources.
5. Source activation requires a current approved source-policy version.
6. A published vacancy must have source provenance, permitted display fields, a source URL or approved destination, moderation state and freshness metadata.
7. Employer identity confidence and MASTER partner status are separate fields/signals.
8. A vacancy content change creates a new immutable version; material terms are not silently overwritten.
9. Ingestion retries are idempotent by source/job/record identity. Replaying the same input does not create duplicate published vacancies/events.
10. Deduplication never destroys source provenance and never merges records solely because titles look similar.
11. A source policy suspension can stop ingestion and suppress/withdraw affected listings without deleting audit evidence.
12. Outbound redirect destinations are server-resolved and validated; open redirects are prohibited.
13. A click cannot transition a JobApplication or HiringOutcome.
14. Optional in-platform application is rejected unless the source/employer integration and data-access grant are active.
15. Referral reward qualification requires active versioned sponsor terms and verified qualifying evidence.
16. Public referral tokens contain no candidate identity or sensitive data.
17. Audit events are append-only; corrections are new events.
18. Personal data is purpose-limited, classified, access-controlled and governed by approved retention/deletion schedules.
19. Search indexes, caches, exports, object storage and background jobs enforce the same access boundaries as the primary API.
20. Engine A, Engine B, Engine C and financial records retain independent state machines.

Recommended uniqueness/index patterns (exact SQL to be decided in implementation):

- unique normalized identity for each external auth provider + subject;
- unique `(source_id, external_record_key)` where the source provides a stable key;
- unique idempotency key within operation/actor scope;
- unique `(vacancy_id, version_no)`;
- indexes on published status + freshness + location/occupation filters;
- indexes on source status + next fetch time;
- indexes on tenant/Party ownership + created_at for operational queries;
- foreign keys and check constraints for valid status/enum values;
- partial indexes for active Membership/Role Assignment where supported.

Avoid over-indexing before query plans and realistic data are available.

---

## 6. API contract

All paths below are **PROPOSED**. Exact schemas and OpenAPI definitions are implementation deliverables.

### 6.1 Public catalogue

| Method | Path | Purpose | Access |
|---|---|---|---|
| GET | `/api/v1/vacancies` | Search/filter published vacancies | Public |
| GET | `/api/v1/vacancies/{vacancyId}` | Vacancy detail + source/freshness labels | Public |
| GET | `/api/v1/vacancies/{vacancyId}/apply` | Safe outbound redirect to stored destination | Public, rate-limited |
| POST | `/api/v1/vacancy-reports` | Report stale/broken/misleading listing | Public with abuse controls |
| GET | `/api/v1/catalogue/filters` | Available filter values | Public |

Search filters should be allowlisted and bounded: query, occupation/category, region/location, work mode, engagement type, schedule, experience level, compensation range where source data supports it, freshness and sort. Reject unknown/unbounded sort fields. Return cursor pagination and explain any ranking reason.

### 6.2 Candidate account (minimal Phase 1)

| Method | Path | Purpose | Access |
|---|---|---|---|
| GET | `/api/v1/me` | Current account/person summary | Authenticated |
| PATCH | `/api/v1/me/contact-points/{id}` | Manage own contact point | Owner + step-up where needed |
| GET | `/api/v1/me/privacy` | View privacy/consent controls available to user | Owner |

No CV upload or employer-visible candidate profile is included in Phase 1.

### 6.3 Source and catalogue administration

| Method | Path | Purpose | Access |
|---|---|---|---|
| GET/POST | `/api/v1/admin/sources` | List/create source draft | Source administrator |
| GET/PATCH | `/api/v1/admin/sources/{sourceId}` | View/update source metadata | Scoped source administrator |
| POST | `/api/v1/admin/sources/{sourceId}/permission-reviews` | Record rights review/evidence | Authorized reviewer |
| POST | `/api/v1/admin/sources/{sourceId}/activate` | Activate approved policy version | Separate approver or explicit dual control |
| POST | `/api/v1/admin/sources/{sourceId}/suspend` | Suspend source | Authorized operator |
| GET | `/api/v1/admin/ingestion/jobs` | Inspect ingestion health/jobs | Operations |
| POST | `/api/v1/admin/ingestion/jobs/{jobId}/retry` | Retry eligible job | Operations; idempotent |
| GET | `/api/v1/admin/vacancies` | Search moderation queue | Moderator |
| POST | `/api/v1/admin/vacancies/{id}/publish` | Publish approved record | Moderator |
| POST | `/api/v1/admin/vacancies/{id}/hold` | Quarantine/hold record | Moderator |
| POST | `/api/v1/admin/vacancies/{id}/withdraw` | Withdraw listing with reason | Moderator |
| GET | `/api/v1/admin/audit-events` | Search authorized audit metadata | Restricted auditor |

Source review/activation should support separation of duties where operationally feasible. A single user must not silently approve unclear rights and activate a source without an auditable decision.

### 6.4 Optional employer/application/referral API

Not enabled in Phase 1. Proposed namespaces if and when separately approved:

- `/api/v1/employer/*`
- `/api/v1/applications/*`
- `/api/v1/referral-programs/*`
- `/api/v1/referral-attributions/*`

Before enabling, publish the OpenAPI contract, role matrix, event/state model, data inventory, notices/legal basis, retention/deletion and integration authority.

### 6.5 API error envelope

**PROPOSED** stable shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request is invalid.",
    "request_id": "opaque-correlation-id",
    "details": []
  }
}
```

Do not return stack traces, SQL, secrets, source credentials, private moderation notes or another Party's data. Use stable machine-readable codes; localized user messages belong in the presentation layer.

Common codes: `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `VALIDATION_ERROR`, `CONFLICT`, `IDEMPOTENCY_CONFLICT`, `SOURCE_NOT_ACTIVE`, `SOURCE_PERMISSION_REQUIRED`, `VACANCY_NOT_PUBLISHED`, `RATE_LIMITED`, `DEPENDENCY_UNAVAILABLE`.

### 6.6 Pagination and idempotency

- List APIs use bounded cursor pagination; default and maximum page sizes are documented.
- Mutating endpoints that may be retried accept an `Idempotency-Key` and persist operation outcome within an appropriate actor/scope.
- Same key + same canonical request returns the original outcome; same key + different request returns conflict.
- Never use client timestamps or client-supplied status as authoritative state.

---

## 7. State machines

### 7.1 Source lifecycle

`DRAFT → REVIEW_REQUIRED → APPROVED → ACTIVE`

Other transitions: `SUSPENDED`, `REVIEW_EXPIRED`, `REJECTED`, `REVOKED`.

Activation requires current permission evidence and an effective policy version. Suspension immediately prevents new fetches and triggers policy-defined handling of existing listings.

### 7.2 Ingestion job lifecycle

`QUEUED → RUNNING → SUCCEEDED`

Failure states: `RETRY_WAIT`, `FAILED_FINAL`, `CANCELLED`, `BLOCKED_POLICY`.

Use bounded retries with backoff and jitter, per-source concurrency/rate limits, lease/timeout recovery and idempotent writes. A failed source must not block ingestion from other sources.

### 7.3 Vacancy lifecycle

`DISCOVERED → REVIEW_REQUIRED → PUBLISHED → STALE → EXPIRED`

Alternative terminal/exception states: `WITHDRAWN`, `REMOVED`, `REJECTED`, `BROKEN_DESTINATION`.

Transitions depend on evidence and policy. Disappearance from one fetch is not automatically proof of closure unless the source policy defines it. Preserve status history and user-facing freshness.

### 7.4 Optional application lifecycle

Only for an authorized in-platform application: `DRAFT → SUBMITTED → RECEIVED`, then employer-controlled stages such as `IN_REVIEW`, `INTERVIEW`, `OFFERED`, `REJECTED`, `WITHDRAWN`, `HIRED`.

The exact stages are employer/integration-specific. MASTER must not infer stages from page visits, redirects or unverified messages. Employer controls hiring decisions.

### 7.5 Other engines

Order, Reservation, Payment and Referral each have independent state machines. This document does not define their complete transitions. No shared generic status enum is permitted across these domains.

---

## 8. Authorization model

Use deny-by-default authorization with scoped RBAC plus relationship/attribute checks. Evaluate authorization server-side for every object and operation.

### 8.1 Proposed Phase 1 permissions

| Actor/scope | Allowed examples | Explicitly not implied |
|---|---|---|
| Anonymous visitor | Read published vacancies; outbound apply; submit bounded report | Candidate private data or admin functions |
| Candidate account | Manage own account/contact points | Employer visibility or internal application |
| Source operator | View/manage assigned source operations | Approve own unclear legal rights automatically |
| Source reviewer | Review source evidence/policy in assigned scope | Read candidate private data |
| Vacancy moderator | Publish/hold/withdraw vacancy with reason | Change source permission evidence |
| Platform auditor | Read scoped audit metadata | Modify domain records |
| Platform security admin | Manage security controls with step-up and audit | Routine business-data access by default |

Optional employer permissions are per Organization Party and per granted data scope. Referrers never receive candidate private data by default. Platform staff access to personal data requires purpose, scope, time limit, audit and support/incident workflow.

### 8.2 Enforcement

- Derive acting Party and tenant scope from authenticated server-side context and verified relationships.
- Check object ownership/relationship after loading the target record; avoid IDOR by design.
- Apply equivalent checks to background jobs, exports, storage downloads, search, admin tools and support tooling.
- Use short-lived signed object URLs only after authorization; do not make private buckets public.
- Separate staff/admin privileges from customer/provider/employer roles.
- Require MFA/step-up for privileged operations where supported.
- Log authorization denials and sensitive access without leaking personal data.

---

## 9. Security, privacy and operations

### 9.1 Security baseline

- Passwords (if locally managed) use a modern adaptive password hash; prefer established identity libraries and never implement cryptography manually.
- Secure, HttpOnly, SameSite cookies for browser sessions; CSRF protection for cookie-authenticated state changes; rotate/revoke sessions on credential/security events.
- Rate-limit authentication, search abuse, reports, redirects and admin operations.
- Validate and normalize inputs; encode output; defend against SQL injection, XSS, CSRF, SSRF, open redirects and file-upload abuse.
- Source adapters use allowlisted hosts/egress, DNS/IP validation and redirect re-validation to mitigate SSRF. Never fetch arbitrary URLs supplied by a public user.
- Source credentials and provider secrets live in managed secret storage and are scoped/rotated.
- Webhook endpoints (if introduced) verify signatures, timestamps, replay protection and idempotency.
- Redact secrets, tokens, candidate data and private source payloads from logs.
- Dependency scanning, static checks and security review are required before production.

### 9.2 Personal data

Before collection, document each category's purpose, data subject, source, controller/processor roles, legal basis, recipient, storage location, access, retention, deletion/anonymization, backup expiry and cross-border flows.

Phase 1 should minimize candidate data: public browsing should not require CV, phone, passport, birth date or employer-visible profile. Outbound apply must not harvest CVs or scrape destination forms.

Russian personal-data, employment/recruitment, advertising, copyright/database rights, consumer, tax, retention and localization questions require qualified review against actual flows and providers. This specification is not a legal conclusion. Production activation is blocked until the relevant written review and source-specific permission evidence exist.

### 9.3 Observability

Minimum operational signals:

- source fetch success/failure/latency and last successful fetch;
- parse/normalization failures and quarantined records;
- number of active sources by permission status;
- vacancy counts by freshness/moderation state;
- deduplication clusters and collision review;
- broken outbound destinations and reports;
- queue depth, retry age and stuck jobs;
- API latency/error rate and authorization denials;
- backup completion and restore-test evidence.

Metrics must distinguish source listings, verified employer claims, MASTER partners, outbound clicks, authorized applications and confirmed hiring outcomes.

### 9.4 Reliability and recovery

- Health/readiness endpoints expose no secrets or internal topology.
- Database backups are encrypted and access-controlled.
- Define RPO/RTO only after operational requirements are agreed; prove recovery with restore drills.
- Use bounded retries, circuit breaking where justified and per-source isolation.
- Keep ingestion jobs recoverable after worker restart.
- Define incident, source-rights revocation, takedown, data breach and credential-compromise runbooks before production.
- Production, staging, test and local data are separated; no production personal data in fixtures.

---

## 10. Acceptance criteria and test matrix

All criteria below are **NOT RUN** until implemented and tested. A document entry is not a test pass.

| ID | Acceptance criterion | Evidence required | Priority |
|---|---|---|---|
| BE-001 | Anonymous visitor can search/read only published vacancies | API integration test | P0 |
| BE-002 | Candidate browsing does not require CV or personal contact details | UX/API test + data-flow review | P0 |
| BE-003 | Vacancy may be listed without employer account if source policy allows it | Source integration test | P0 |
| BE-004 | Source cannot activate without current permission review/evidence | Negative API + DB test | P0 |
| BE-005 | Public listing shows source attribution and last-checked/freshness | API/UI test | P0 |
| BE-006 | Employer partner status is never inferred from source listing | Domain/UI test | P0 |
| BE-007 | Ingestion replay is idempotent | Repeated job integration test | P0 |
| BE-008 | Parse failure quarantines record; missing fields are not invented | Parser tests | P0 |
| BE-009 | Similar vacancies are clustered without losing source provenance | Deduplication tests | P0 |
| BE-010 | Source suspension blocks new fetches and applies configured listing policy | State + worker test | P0 |
| BE-011 | Redirect uses stored validated destination and blocks arbitrary URL injection | Security integration test | P0 |
| BE-012 | Outbound click cannot create application or hiring outcome | Domain/API test | P0 |
| BE-013 | Cross-Party and cross-tenant object access is denied | Authorization matrix/IDOR tests | P0 |
| BE-014 | Client-supplied tenant/Party ID cannot grant access | Negative authorization test | P0 |
| BE-015 | Admin actions are scoped, audited and require reason where defined | Admin integration test | P0 |
| BE-016 | Secrets and private payloads are absent from logs/client bundles | Secret/log scan + review | P0 |
| BE-017 | Rate limits and source-specific concurrency are enforced | Load/adapter tests | P1 |
| BE-018 | One source outage does not stop other source ingestion | Resilience test | P1 |
| BE-019 | Stale/closed/withdrawn vacancy transitions are auditable | Lifecycle tests | P0 |
| BE-020 | Data retention/deletion workflow is configurable by approved policy | Privacy test + policy evidence | P0 before production |
| BE-021 | Authorized in-platform application cannot run without active employer/source grant | Negative integration test | P0 if enabled |
| BE-022 | Referral reward cannot qualify on click alone | Domain test | P0 if enabled |
| BE-023 | Engine A Order and Engine B Reservation state remain independent | Contract/domain tests | P1 |
| BE-024 | Backup restoration is successfully rehearsed | Restore report | P0 before production |

### 10.1 Required test layers

- Unit: normalization, validation, status transitions, deduplication, policy evaluation.
- Integration: database constraints, migrations, idempotent jobs, source adapters, redirect handling.
- Contract: OpenAPI request/response/error compatibility and adapter contracts.
- Authorization: anonymous/authenticated, owner/non-owner, member/non-member, expired/revoked membership, cross-Party and staff roles.
- Security: IDOR, SSRF, open redirect, XSS, CSRF, rate limit, secret/log leakage, replay.
- Resilience: source outage, malformed response, worker restart, retry exhaustion, policy revocation.
- End-to-end: source approval → ingest → moderation → publish → search → outbound apply → stale/withdrawal.
- Operations: backup restore, alert/runbook exercise, takedown and credential revocation.

---

## 11. Migration and release discipline

1. Inspect the actual repository, application manifest, conventions, CI and current database before selecting implementation dependencies.
2. Create additive migrations with explicit ownership and rollback/forward-recovery notes.
3. Never run destructive schema changes against production without a reviewed backup, migration rehearsal and recovery plan.
4. Use expand → migrate → contract for breaking schema evolution.
5. Seed only non-sensitive reference data; do not seed fake real-world employer partnerships or active vacancies as production facts.
6. Use clearly labelled synthetic fixtures in development and tests.
7. Deploy behind disabled feature flags until source permission, security and legal gates are met.
8. Verify the exact release commit and all relevant CI jobs; do not treat a successful documentation commit as implementation evidence.
9. Keep `main` protected and changes in reviewable branches/PRs.

---

## 12. Open decisions before implementation freeze

| ID | Question | Current status | Required owner/evidence |
|---|---|---|---|
| O-01 | What framework/runtime already exists in the repository? | NOT VERIFIED | Repository inspection |
| O-02 | Confirm PostgreSQL and exact version/hosting | PROPOSED | Technical + hosting/data-residency review |
| O-03 | Confirm auth provider/session strategy | PROPOSED | Security/technical review |
| O-04 | Confirm source-by-source access/display rights and permitted fields | BLOCKED per source | Written permission/terms review |
| O-05 | Confirm Russian personal-data roles, localization and retention | BLOCKED | Qualified legal review/data inventory |
| O-06 | Confirm recruitment/intermediary and employment-law classification for actual features | BLOCKED | Qualified legal review |
| O-07 | Confirm whether candidate accounts are needed for any Phase 1 action | PROPOSED optional | Product interviews |
| O-08 | Define exact source freshness/expiry policy per source | NOT VERIFIED | Source contracts/operational evidence |
| O-09 | Confirm expected catalogue scale and search requirements | NOT VERIFIED | Pilot measurements |
| O-10 | Confirm operator roles, separation of duties and incident ownership | PROPOSED | Operations/security review |
| O-11 | Confirm Engine A/B MVP sequencing and bounded scope | NOT VERIFIED | Product interviews and separate specs |
| O-12 | Confirm hosting, backups, RPO/RTO and restoration ownership | NOT VERIFIED | Operations review |

No open item is silently resolved by this document.

---

## 13. Definition of ready for backend implementation

A Phase 1 implementation ticket is ready only when:

- it maps to an accepted product requirement and a module owner;
- input/output schema and error behavior are defined;
- authorization scope and data classification are explicit;
- source permission and privacy gates are satisfied where relevant;
- state transitions, idempotency and failure behavior are specified;
- migration/rollback and audit needs are understood;
- acceptance tests are traceable and reproducible;
- the implementation does not introduce wallet, payment custody, unauthorized scraping, applicant-data harvesting or false partner claims.

## 14. Explicit non-goals

- Microservices, Kubernetes or distributed event infrastructure by default.
- Universal ATS or employer CRM.
- AI candidate scoring or automated hiring decisions.
- CV harvesting, candidate-data sale or public candidate profiles by default.
- Unauthorized scraping, CAPTCHA/authentication bypass or unlicensed republication.
- Wallet, escrow, payment collection, payouts or automatic referral rewards.
- Merging Vacancy, Application, Order, Reservation, Project and Payment into one generic aggregate.
- Treating a click as an application, hire or referral qualification.
- Claiming legal compliance, source permission, employer partnership or production readiness from this specification.

---

## 15. Change history

- **v0.1 — 2026-12-12:** Initial backend/API/logical database specification aligned to Foundation v1.4 aggregator-first direction. Documentation only; no implementation or tests claimed.
