# MASTER — Architecture Decisions v1.1

**Register status:** append-only proposal records. These records do not modify or supersede earlier ADRs. All four decisions below remain PROPOSED pending explicit review.

## ADR-2026-013 — Dual Economic Engine

- **Status:** PROPOSED
- **Date:** 2026-12-11
- **Context:** MASTER must support both service transactions and access to physical production infrastructure. Treating the latter as a feature of a service Order would conflate capacity, contracts, costs, safety and lifecycle.
- **Decision proposal:** Maintain Engine A (services/orders) and Engine B (facilities/resources/bookings) as distinct bounded domains with separate unit economics and KPIs, sharing identity, Party, agreements, evidence, trust, compliance, audit and financial records.
- **Alternatives:** Service-only marketplace; unrelated second application; one generic transaction object for all activity. Rejected because each either excludes the platform's infrastructure mission or creates duplication/conflation.
- **Consequences:** Shared platform core with engine-specific workflows, contracts, risk controls and reporting. No revenue model is selected.
- **Impact:** SPECIFICATION, ARCHITECTURE, DATA_MODEL, BUSINESS_VALIDATION_LAYER, ROADMAP, reporting and accounting.
- **Evidence:** Product direction confirmed for documentation on 2026-12-11. Market demand, legal classification and economics remain unverified.
- **Approval required:** Product owner; technical and accounting review; legal review of each actual operating model.

## ADR-2026-014 — Partner-Owned Infrastructure First

- **Status:** PROPOSED
- **Date:** 2026-12-11
- **Context:** Owning premises and equipment creates capital, maintenance, staffing, safety and legal exposure before local demand is established.
- **Decision proposal:** Validate Engine B initially through carefully selected partner-owned/partner-operated facilities and equipment where rights, roles, safety and commercial terms can be evidenced. Do not infer that partner-first removes MASTER's own duties.
- **Alternatives:** Buy equipment/lease premises immediately; list any unverified facility. Rejected as premature capital and trust risk.
- **Consequences:** Lower initial capital commitment but greater dependency on partner quality, availability and contract clarity. Each resource needs onboarding and suspension controls.
- **Impact:** Facility onboarding, commercial terms, safety operations, partner contracts, MVP and unit economics.
- **Evidence:** Founder direction to prioritize safe, staged launch; no partner, site or resource has been approved by this ADR.
- **Approval required:** Product owner; legal, safety, insurance and operational review for each partner/site.

## ADR-2026-015 — Resource and Capacity Domain Model

- **Status:** PROPOSED
- **Date:** 2026-12-11
- **Context:** A physical facility contains zones and bookable capabilities; an EquipmentAsset is not always the same thing as a bookable Resource. Composite workstations and constrained production capacity must be representable.
- **Decision proposal:** Model Facility → SpaceZone → Resource, with separate EquipmentAsset, ResourceCapability, ResourceAssetLink and optional ProductionCapacity. Model owner/operator/access-provider responsibilities as scoped, time-bounded Party relationships.
- **Alternatives:** One generic equipment table; one resource per user; facility as a flat listing. Rejected because these cannot represent composite resources, multiple assets, partner roles and changing inventory safely.
- **Consequences:** More explicit relationships and evidence; historical reservations must snapshot relevant asset links and policies. Final relational schema depends on the selected database.
- **Impact:** DATA_MODEL, API, access control, inventory, booking, maintenance and audit.
- **Evidence:** Conceptual design in SPACE_AND_EQUIPMENT_MODEL.md; no database or production schema selected.
- **Approval required:** Technical/data review, security review and site operations review.

## ADR-2026-016 — Independent Booking Lifecycle

- **Status:** PROPOSED
- **Date:** 2026-12-11
- **Context:** Resource allocation requires concurrency, capacity, expiry, check-in/out and condition handling that do not belong in Order or Payment state machines.
- **Decision proposal:** Introduce Reservation with an independent state machine, immutable ReservationEvent history, time-bounded ResourceAccessGrant, server-side eligibility checks, idempotency and transactional capacity allocation. Keep BookingStatus, PaymentStatus, AccessStatus and ResourceCondition independent.
- **Alternatives:** Represent booking as an Order subtype; reserve capacity only in frontend; use payment success as confirmation. Rejected because they create lifecycle and concurrency errors.
- **Consequences:** Requires transactional allocation and robust expiry handling. Specific database constraints must be selected only after confirming the actual DBMS and load/concurrency requirements.
- **Impact:** Booking API, data model, security, audit, operations, payment and support.
- **Evidence:** Conceptual lifecycle and acceptance criteria in BOOKING_AND_CAPACITY_MODEL.md; no implementation or test evidence.
- **Approval required:** Technical/data/security review and legal/operational review of cancellation, access and payment terms.


## ADR-2026-017 — Employment and Referral Engine as Near-Term Product Priority

- **Status:** PROPOSED
- **Date:** 2026-12-11
- **Context:** MASTER's mission is to widen access to earning opportunities. A vacancy/referral experience creates a direct channel to employment at enterprises and SMEs and complements services and infrastructure access.
- **Decision proposal:** Add Engine C — Employment and Referrals — as a distinct bounded domain and make it the near-term product/market priority. Keep Engine A (services/orders) and Engine B (infrastructure/production access) distinct and active as complementary opportunity paths. Reuse the shared identity, Party, Organization, evidence, consent, trust, audit and financial core.
- **Alternatives:** Remain a two-engine service/infrastructure platform; merge vacancies into generic service orders; build a standalone job board. Rejected as either missing the clarified mission, conflating legal/workflow types, or duplicating identity and trust.
- **Consequences:** Add employer verification, vacancy lifecycle, candidate profile/application pipeline, referral attribution and reward evidence. Employer acquisition and candidate UX become first priority. Legal and data risks increase; no scraping or referral payout is assumed.
- **Impact:** SPECIFICATION, ARCHITECTURE, DATA_MODEL, SECURITY, THREAT_MODEL, BUSINESS_AND_LEGAL_MODEL, BUSINESS_VALIDATION_LAYER, ROADMAP, economics and API.
- **Evidence:** Founder direction on 2026-12-11; target employer segments are hypotheses, not signed partners or validated demand.
- **Approval required:** Product owner; technical/security/data review; Russian employment/recruitment, personal-data, tax and payment counsel; employer pilot agreement.



## ADR-2026-018 — All-Audience Candidate Strategy and Multi-Segment Employer Pilot

- **Status:** PROPOSED
- **Date:** 2026-12-11
- **Context:** Founder decision is to serve all categories of people and test several employer segments in the first employment pilot. A single-industry launch would create avoidable dependency and prematurely narrow the mission; an unrestricted multi-industry launch would exceed validation and operations capacity.
- **Decision proposal:** Support candidates from no experience to qualified specialists. Run a bounded pilot of 3–5 verified employers across 2–3 segments, initially production/technical, logistics/warehouse and retail/service; optionally office/digital/SME where a real vacancy and responsive employer exist. Manually verify all employers/vacancies and report outcomes by segment.
- **Alternatives:** Restrict to entry-level candidates; restrict to qualified specialists; launch one industry only; launch a broad unverified job board. Rejected because they narrow the mission, create concentration risk or exceed trust/operational capacity.
- **Consequences:** Progressive candidate profile, CV-optional structured application, segment-level analytics, multi-segment employer acquisition and explicit pilot caps. No employer partnership is implied.
- **Impact:** README, SPECIFICATION, ARCHITECTURE, EMPLOYMENT_AND_REFERRAL_ENGINE, ROADMAP, economics, traceability and test matrix.
- **Evidence:** Founder decision recorded in project conversation on 2026-12-11.
- **Approval required:** Product owner; technical/security/data review; legal review; employer pilot agreements.


## ADR-2026-019 — Aggregator-First Employment Product

- **Status:** PROPOSED
- **Date:** 2026-12-12
- **Context:** The previous employment design over-weighted direct employer onboarding and a small partner cohort. Founder clarified that MASTER must collect vacancies from known brands and enterprises into one platform; employers need not join MASTER for a sourced vacancy to be listed.
- **Decision proposal:** Engine C's primary surface is a multi-source vacancy aggregator. Approved official career pages, authorized ATS/API/feeds and licensed distributors can supply listings subject to source-specific access/display rights. Default application route is outbound to the original official application page. Direct in-platform application, employer workspaces and paid referral programs are optional authorized extensions. Source publisher, named employer, verified employer and MASTER partner are distinct concepts. Organic sharing does not create a paid referral.
- **Alternatives:** Employer-partnership-first marketplace; unapproved bulk scraping; mandatory in-platform applications. Rejected because they misstate the founder's product intent, create avoidable dependency, or introduce source-rights/privacy risks.
- **Consequences:** Add source registry, rights evidence, adapters, canonical vacancy schema, provenance, deduplication, freshness/expiry, redirect analytics and takedown controls. Employer partner count is not the MVP gate. Source rights and legal review are per-source launch blockers.
- **Supersedes:** The employer-onboarding-first MVP sequence in earlier Engine C text and the bounded employer cohort as a launch dependency. It does not remove employer integrations where explicitly authorized.
- **Evidence:** Founder clarification recorded in project conversation on 2026-12-11.
- **Approval required:** Product owner; technical/security/data review; source-specific legal review before each source activation.


## ADR-2026-020 — Shared Opportunity Projection and Separate Domain Lifecycles

- **Status:** PROPOSED — platform design rule; implementation and schema remain unverified.
- **Date:** 2026-12-12
- **Context:** MASTER serves several distinct earning and participation scenarios: vacancies from known brands and enterprises, independent services/orders, access to facilities/equipment, and later project participation. A single universal transaction or opportunity aggregate would conflate source rights, employment applications, service agreements, physical reservations, access permissions and financial states.
- **Decision proposal:** Keep each domain's write model, ownership, permissions, evidence and state machine independent. A shared **Opportunity** concept may exist only as a read/search/recommendation projection that references its source domain record and exposes a normalized discovery view. It must not become the authoritative owner of vacancy, order, reservation, application, referral or payment state. Search results must preserve the source type, provenance, freshness, access policy and destination-specific action.
- **Domain boundaries:** (1) Vacancy aggregation and optional authorized employment/referral workflows; (2) Service Request/Offer/Agreement/Order; (3) Facility/Resource/Reservation/Access; (4) Project/Participation as a later bounded domain. No cross-domain lifecycle is inferred from a shared card, search result or recommendation.
- **Alternatives:** One generic Opportunity aggregate with polymorphic status; one generic Order for every transaction; separate unrelated applications with duplicated identity. Rejected because the first two erase legal/operational differences and the third duplicates shared identity, trust and access controls.
- **Consequences:** A common discovery experience remains possible while domain services retain authoritative records. Projection updates must be idempotent, rebuildable and traceable to source records; stale or inaccessible source records must not appear as actionable. Cross-domain analytics must not rewrite source truth.
- **Impact:** ARCHITECTURE.md, DATA_MODEL.md, SPECIFICATION.md, search/indexing, authorization, audit, analytics and future API contracts.
- **Evidence:** Product and architecture direction recorded in the MASTER project discussion on 2026-12-11/12; current target domains are documented in DATA_MODEL.md, EMPLOYMENT_SCENARIOS_AND_TEST_MATRIX.md, BOOKING_AND_CAPACITY_MODEL.md and VACANCY_AGGREGATION_ARCHITECTURE.md. No schema, implementation or test evidence is claimed.
- **Approval required:** Product owner; technical/data/security review; domain-specific legal review before each workflow is activated.


## ADR-2026-021 — Backend API and Logical Data Contract

- **Status:** PROPOSED — documentation baseline; not approved as a physical schema or implementation.
- **Date:** 2026-12-12
- **Context:** The aggregator-first product direction and shared platform model require a backend contract that prevents source ingestion, vacancy publication, candidate applications, service orders and resource reservations from collapsing into one lifecycle. The repository currently contains conceptual models but no verified production schema/API.
- **Decision proposal:** Define a versioned REST API under `/api/v1`, OpenAPI 3.1 as the API contract, and a modular-monolith backend with explicit module ownership. Recommend PostgreSQL as the default relational system of record, subject to repository, hosting, data-residency and operational review. Implement Phase 1 around approved source registry, ingestion, vacancy catalogue, provenance, freshness, moderation, search and safe outbound apply. Keep employer workspace, in-platform applications and paid referrals optional and disabled until explicit authority/data/legal gates pass. Keep Engine A and Engine B as separate bounded contexts.
- **Alternatives:** Begin coding without an agreed contract; create a universal Opportunity/Transaction model; introduce microservices and distributed infrastructure before measured need; make employer registration a catalogue prerequisite. Rejected because these approaches increase ambiguity, conflate domain lifecycles or contradict the aggregator-first product direction.
- **Consequences:** Adds a logical data model, endpoint inventory, authorization boundaries, state lifecycles, security/privacy requirements and acceptance matrix. Exact SQL schema, framework, runtime, provider selection and production hosting remain open. No implementation, legal approval or test pass is implied.
- **Impact:** BACKEND_API_DATABASE_SPECIFICATION.md, ARCHITECTURE.md, DATA_MODEL.md, SECURITY.md, API/OpenAPI, migrations, authorization, source adapters, tests and operational runbooks.
- **Evidence:** Existing Foundation v1.4 documents and founder-approved aggregator-first direction. Technical defaults in the specification are recommendations, not verified repository facts.
- **Approval required:** Product owner; technical/data/security review; source-specific and Russian legal review before relevant production activation.
