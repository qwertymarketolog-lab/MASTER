# MASTER — Architecture v1.1 (Foundation)

**Status:** target architecture; not implemented. Identity & Organization details are proposed in IDENTITY_AND_ORGANIZATION_MODEL.md.

## 1. Architecture goals

- One coherent product with independent service domains.
- Core identity, Party, access, order, evidence, trust, and audit capabilities reused across categories.
- External providers replaceable without leaking vendor-specific concepts into the domain core.
- Small operational footprint for the Lesnoy pilot.
- Explicit security, privacy, legal, and failure boundaries.

## 2. Initial deployment shape

Start with a **modular monolith**: one deployable backend, a relational primary database, background worker(s), object storage, and a web/PWA frontend. Keep module boundaries strict in code and data access. Do not start with microservices; extract a module only when scale, security isolation, team ownership, or operational evidence justifies the cost.

## 3. Logical modules

- **Identity & Access:** Account, Person, IdentityLink, sessions, authentication adapters, authorization context, role/permission catalogue.
- **Parties & Organizations:** Individual Party, Organization, Membership, Role Assignment, Representation, business-status claims.
- **Customer & Provider Profiles:** public and operational profiles, service areas, availability, business/qualification claims.
- **Service Catalog:** categories, domain-specific schemas, eligibility rules, workflow definitions.
- **Matching & Dispatch:** search, ranking, availability, notifications.
- **Orders:** offers, agreement snapshots, state machine, cancellation.
- **Change Requests:** versioned scope/price/deadline changes.
- **Projects & Teams (later):** project grouping, tasks, dependencies, participant permissions and cross-Party resource grants.
- **Evidence:** uploads, metadata, provenance, hashes, retention, access.
- **Trust & Reputation:** verified attributes, completed-order metrics, feedback, risk signals.
- **Complaints & Expert Panel:** case workflow, expert selection, recusals, opinions, appeal/review.
- **Payments Adapter:** payment intents/references/status webhooks; no card data.
- **Compliance:** notices, legal-basis records, provider eligibility checks, retention/deletion workflows.
- **Notifications:** email/SMS/messenger/push adapters.
- **Admin & Support:** audited operational tools.
- **Audit & Observability:** append-only business audit events, technical logs, metrics, traces.

## 4. Identity, Party, and authorization boundaries

Account is an authentication principal; Person is the human identity; Party is the participant in a domain relationship; Organization is a non-human Party represented by people. Membership, Role Assignment, and Representation are separate relationships. A person may be both customer and provider and may participate in several Organizations.

The Identity & Access module owns authentication and authorization contracts. Parties & Organizations owns Party, Organization, Membership, and Representation lifecycle. Other modules must not infer access from profile fields or duplicate role logic. Domain modules ask the shared authorization interface to evaluate the actor, acting Party, action, resource, relationship, and policy attributes.

Use scoped RBAC combined with relationship checks and ABAC conditions. Deny by default. A role label alone never grants access to all resources. Platform staff privileges are separate from customer/provider/organization roles. Organization membership does not automatically prove legal signing authority.

Tenant isolation follows resource ownership by Party and explicit cross-Party grants. The tenant context is derived and validated server-side; a client-supplied tenant identifier is never trusted as authority. Apply equivalent boundaries to database queries, object storage, search, caches, exports, background jobs, and analytics.

## 5. Domain extensibility

A service category is data/configuration plus a versioned domain package: request schema, required questions, eligibility rules, workflow/state extensions, deliverable types, acceptance checklist, evidence requirements, warranty/complaint guidance, and risk classification. The generic order engine owns identity, authorization, immutable agreement snapshots, event history, and common transitions. Category-specific code must not modify generic core behavior without an architecture decision.

## 6. Provider adapters

Define internal interfaces for identity, payment, messaging, storage, verification, maps/geocoding, and monitoring. Adapter contract tests must verify timeout, retry, idempotency, signature validation, error mapping, and provider outage behavior. Keep provider IDs and raw payloads at adapter boundaries; store only necessary normalized references in domain records.

MAX, VK, banks, and other services are candidates only. Availability of OAuth/ID, bot, notification, and business APIs must be verified against current official documentation and contractual access before committing to an integration. A messaging channel is not automatically an identity provider.

## 7. Data and transaction principles

- Relational database is the source of truth for accounts, parties, memberships, agreements, orders, and state transitions.
- Object storage holds evidence files; database stores metadata, access policy, content hash, and lifecycle.
- Use transactional outbox or equivalent reliable event delivery for external side effects.
- Webhooks are authenticated, idempotent, replay-protected, and reconciled.
- Store immutable snapshots of agreed terms and append-only audit events.
- Do not rely on a notification or browser redirect as proof of payment.
- All timestamps are stored in UTC with explicit display timezone; money uses integer minor units and currency codes.

## 8. Security boundaries

Separate public web, application, database, object storage, background workers, and provider credentials. Enforce tenant/user/object-level authorization on every request. Admin access is least-privilege and audited. Secrets belong in managed secret storage, never in source code or logs.

## 9. API and compatibility

Version external APIs. Define schemas and compatibility policy. Use additive changes by default; breaking changes require versioning, migration plan, consumer inventory, deprecation window, and rollback strategy. Database migrations must be forward/backward considered and tested against realistic data.

## 10. Reliability

Define service-level objectives after pilot traffic is measured. Before launch implement health checks, structured logs, alerting, backups, restore drills, provider timeouts, bounded retries, rate limits, graceful degradation, and operational runbooks. A backup is not proven until restoration has been tested.

## 11. Deployment environments

Separate local development, test/CI, staging, and production. Production data must not be copied into development without approved anonymization. Use infrastructure-as-code when deployment topology stabilizes. Enforce protected main branch and reviewable pull requests.

## 12. Architecture evolution

Every material architecture choice is recorded in ARCHITECTURE_DECISIONS.md. Before changing a decision, use CHANGE_MANAGEMENT.md and inspect affected modules, data, APIs, security, legal obligations, integrations, tests, migration, and rollback. No new domain may require a rewrite of the shared core by default.


## 13. Foundation v1.1 — infrastructure bounded contexts

Add the following bounded modules to the modular monolith: Facility Management, Resource & Equipment Management, Availability & Capacity, Booking & Reservation, Access Management, Safety Operations, Maintenance & Incidents. These modules reuse Identity & Access, Parties & Organizations, Agreements, Evidence, Compliance, Audit and Financial Records.

Booking must not be embedded in Orders or Payments. Resource access is granted by a dedicated, scoped authorization record after server-side policy and eligibility checks. Owner, operator, access provider and equipment owner are scoped Party relationships, not global account types.

Do not introduce microservices, IoT, warehouse ERP or production planning for MVP. Detailed conceptual contracts are in SPACE_AND_EQUIPMENT_MODEL.md, BOOKING_AND_CAPACITY_MODEL.md and WORKSHOP_OPERATIONS_AND_SAFETY.md.


## Foundation v1.2 — Employment & Referral bounded contexts

Add Employment & Opportunity and Referral Management to the modular monolith. These modules reuse Identity & Access, Parties & Organizations, Evidence, Consent, Trust, Compliance, Audit, Notifications and Financial Records. Employer is an Organization/Party capability; candidate and referrer are existing Person/Party actors with scoped permissions, not new authentication types.

Keep vacancy, application, hiring outcome, referral attribution and reward claim lifecycles separate from Order, Reservation and Payment. The employer controls hiring decisions. No unapproved scraping, access-control bypass, automated final candidate selection or reward payout is assumed for MVP. See EMPLOYMENT_AND_REFERRAL_ENGINE.md.

## 12. Foundation v1.3 — employment-first, all-audience architecture

The near-term priority is Engine C — Vacancy Aggregation, Employment & Referrals. MASTER serves **all categories of people**, from people with no profession/experience to qualified specialists. The vacancy catalogue may cover several segments incrementally. The earlier target of 3–5 verified employers across 2–3 segments (production/technical, logistics/warehouse, retail/service; office/digital/SME optional) is only an optional validation cohort for direct employer integrations, not a launch dependency or evidence of signed partnerships.

Add bounded modules to the modular monolith: **Vacancy Aggregation** (source registry/rights policy, approved adapters, ingestion, normalization, deduplication, provenance, freshness, search and outbound redirects), with optional **Employment & Opportunity** (employer verification, authorized direct applications and hiring pipeline) and **Referral Management** (sponsor-authorized terms, opaque links, attribution, qualification and reward claims). Reuse Identity & Access, Parties & Organizations, Evidence, Consent/Legal Basis, Notifications, Audit, Compliance and Financial Records. Employer, candidate and referrer are scoped capabilities of existing actors, not new login principals. Preserve separate aggregates/state machines for VacancySource/VacancyRecord, JobApplication, ReferralRewardClaim, Order and Reservation. Employer controls hiring; MASTER facilitates and audits.

See EMPLOYMENT_SCENARIOS_AND_TEST_MATRIX.md for journeys, attribution precedence, role matrix, pilot and acceptance tests. Target design only; not implementation evidence.


## Foundation v1.4 — aggregator-first source architecture

Engine C is centred on Vacancy Aggregation: Source Registry/Rights Policy, source adapters/scheduler, ingestion queue, parser/normalizer, deduplication, provenance moderation, search/ranking, freshness/expiry and outbound redirect analytics. Employer Workspace and direct application are optional integration modules, not dependencies for catalogue inclusion. Sources include official employer career sites, authorized ATS/API/feed and licensed distributors subject to source-specific permission. Public accessibility is not permission to scrape or republish. Separate SourceOrganization, SourcePublisher, EmployerPartner and ReferralProgramSponsor. Default apply route is an outbound link. Direct application requires explicit authorization and reviewed data sharing. Ordinary sharing is not a paid referral. See VACANCY_AGGREGATION_ARCHITECTURE.md.


## Foundation v1.4 — backend/API contract

The implementation-facing backend contract is documented in `BACKEND_API_DATABASE_SPECIFICATION.md`. It defines proposed module ownership, Phase 1 aggregator scope, logical tables, REST endpoint inventory, authorization boundaries, lifecycle rules, security/privacy controls and acceptance evidence.

The document is a proposed specification only. PostgreSQL, REST/OpenAPI 3.1 and exact runtime choices remain subject to repository and operational review. No physical schema, API, adapter, legal approval or implementation is claimed. Engine A and Engine B remain separate bounded contexts; their complete implementation specifications are not replaced by the Phase 1 aggregator contract.
