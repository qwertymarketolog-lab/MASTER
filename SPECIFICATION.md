# MASTER — Product Specification v1.1 (Foundation)

**Status:** baseline proposal for review; not a statement of implemented behavior.

## 1. Product purpose

MASTER is a digital platform that helps customers discover independent service providers, create and agree work requests, coordinate delivery, preserve a reliable history, and resolve complaints through transparent procedures. The initial pilot is planned for Lesnoy, Sverdlovsk Oblast.

## 2. Product boundaries

MASTER is initially a marketplace and coordination intermediary. It is not assumed to be the employer of every provider, the contractor performing the work, a bank, an escrow institution, a state court, a certification body, or a universal guarantor. Actual legal roles depend on real workflows, contracts, control over pricing/acceptance/payments, and applicable law; these must be reviewed before launch.

## 3. Actors and identity concepts

- **Account:** authenticated platform principal used by a human to sign in; not a customer/provider role.
- **Person:** human identity linked to an Account through controlled identity resolution.
- **Party:** participant in a request, offer, agreement, order, project, or case.
- **Individual Party:** a natural person acting in their own name.
- **Organization:** an organizational Party/container that acts through authorized people; OrganizationType (LEGAL_ENTITY, SOLE_PROPRIETOR, TEAM, OTHER) does not itself decide legal personality or contracting-party status; it never shares a login.
- **ActingParty:** `(Party, optional Representation)`; consequential events retain an immutable event-time snapshot.
- **TaxStatus / Verification:** source-backed, time-bound, claim-specific checks evaluated for the relevant Party and transaction.
- **Membership:** a Person's scoped participation in an Organization.
- **Representation:** separately recorded authority to act on behalf of a Party; membership alone does not prove signing authority.
- **Customer / Provider:** contextual capabilities of a Party in a particular workflow. The same Person may act as a customer in one order and provider in another.
- **Expert:** a specialist assigned scoped access to a case.
- **Platform operations / administrator / support:** staff actors with separate, least-privilege platform roles.
- **External provider:** identity, payment, messaging, hosting, storage, monitoring, or verification partner.

Detailed definitions and invariants are in IDENTITY_AND_ORGANIZATION_MODEL.md and GLOSSARY.md.

## 4. Service domains

The core must not encode business rules for one trade. Initial pilot categories may include plumbing, electrical work, heating, small household repairs, and finishing. Later domains may include construction, IT/software, design, accounting, marketing, engineering, legal services, teams/projects, materials, and logistics. Each domain has its own qualification rules, workflow, deliverables, acceptance criteria, and restricted-activity checks.

## 5. Core customer journey

1. Sign in using an enabled identity method or another supported account flow.
2. Resolve the authenticated Account to a Person and select the Party in whose capacity the user is acting, where more than one Party is available.
3. Choose a category and describe the need using text, voice transcription, photos, or video where supported.
4. Provide only the location/contact data needed to fulfil the request.
5. Review clarifying questions and urgency guidance; emergency situations are directed to appropriate emergency/utility services.
6. Receive suitable provider offers or matching suggestions.
7. Compare provider profiles, verified attributes, availability, and relevant history.
8. Agree scope, price, schedule, materials, cancellation terms, and acceptance criteria with the relevant Parties.
9. Track milestones and approved changes.
10. Review completion evidence and accept, request correction, or open a complaint.
11. Leave feedback tied to a real platform order.

## 6. Provider journey

- Create an Account and establish the relevant Person/Individual Party context.
- Select service categories/coverage area.
- Complete proportionate identity, business-status, qualification, authority, and eligibility checks appropriate to the category and law.
- Where acting for an Organization, use an active Membership and the required scoped Role Assignment and Representation. The legal contracting Party and payment recipient must be resolved independently for each approved scenario; a TEAM or SOLE_PROPRIETOR workspace is not automatically the contracting party.
- Set availability and commercial terms.
- Review requests and submit an offer or decline as the relevant Party.
- Confirm the order terms before work begins.
- Record milestones, approved changes, materials, and completion evidence.
- Receive payment under the approved provider payment flow.
- Respond to complaints and maintain current profile information.

## 7. Order lifecycle

Minimum states: DRAFT → PUBLISHED → OFFERED → AGREED → IN_PROGRESS → SUBMITTED_FOR_ACCEPTANCE → COMPLETED. Alternative terminal or exception states: CANCELLED, EXPIRED, DISPUTED, REFUNDED/PARTIALLY_REFUNDED (only when supported by provider-confirmed financial evidence). State transitions must be explicit, authorized, timestamped, and auditable. A status label alone is not proof of payment or completion. Order and financial lifecycles remain separate.

## 8. Change requests

After agreement, scope, price, deadline, materials, or milestones may change only through a versioned change request. It records the initiator, acting Party, reason, old/new values, timestamp, and affirmative confirmation by all affected Parties. Never silently overwrite original terms.

## 9. Acceptance and evidence

Each service domain defines what constitutes a deliverable and acceptance. Evidence may include messages, structured checklists, photographs, videos, files, test results, timestamps, and confirmations. Preserve provenance and versions; distinguish user-supplied raw evidence from platform-generated summaries or AI-derived suggestions. Evidence insufficiency remains INCONCLUSIVE.

## 10. Complaints and expert panel

A complaint process gives both Parties notice and a fair opportunity to submit evidence and respond. A three-person independent expert panel may provide a reasoned non-judicial expert opinion where suitable experts are available. Conflict-of-interest disclosure, recusal, replacement, equal access to relevant case materials, deadlines, separate opinions, majority rationale, and an INCONCLUSIVE outcome are mandatory design requirements. Experts are paid for review effort, never for a desired outcome. The panel is not a state court; its opinion is not automatically enforceable and must not remove statutory consumer, court, or other rights.

## 11. Professional projects and teams

A future project object may group multiple orders, providers, tasks, milestones, budgets, deliverables, and dependencies. Each participant receives explicit Party-scoped access through a Project Role Assignment or resource grant. It must preserve each provider's distinct contract, responsibility, access scope, and payment. Do not launch team orchestration until project ownership, lead-provider responsibility, IP rights, confidentiality, and payment flows are legally reviewed.

## 12. Trust and reputation

Separate factual verification (identity/status/qualification/authority), completed-order history, customer feedback, complaint history, and platform risk signals. Never present an unverified claim as verified. Do not use raw star ratings as the sole quality measure. Provide correction/appeal paths and protect against retaliation, fake reviews, duplicate accounts, and discriminatory ranking.

## 13. AI boundaries

AI may classify requests, ask clarifying questions, draft task descriptions, suggest categories, and assist matching. AI must disclose uncertainty, allow human correction, and not independently certify identity, authority, qualifications, diagnose dangerous conditions, set binding prices, adjudicate disputes, or fabricate evidence. Human confirmation is required for consequential decisions.

## 14. Monetization hypotheses

Possible models include a transparent fee/commission for completed orders and separately agreed project-coordination fees. No monetization model is accepted until the legal role, payment/fiscalization flow, consumer disclosures, provider contract, and unit economics are reviewed.

## 15. Non-functional requirements

Security and privacy by design; Russian data-localization assessment for personal data of Russian citizens; accessibility on mobile; resilient operation; auditable state transitions; backups and tested restoration; observability; provider portability; versioned APIs; data export/deletion workflows; and documented incident response.

## 16. Non-goals for the first pilot

No custom bank/payment wallet, no storage of card data, no passport-scan archive, no claim of escrow, no automatic binding arbitration, no nationwide launch, no full native mobile apps, no autonomous AI adjudication, and no launch of all professional categories at once. Organization onboarding and delegation may remain disabled in the pilot UI pending separate legal and security approval.

## 17. Launch gates

Pilot launch requires approved legal/business model, reviewed privacy notices and contracts, confirmed payment and receipt responsibilities, security review, incident/backup procedures, provider eligibility rules, complaint handling, support ownership, and successful end-to-end tests. Identity/account linking, authorization, and cross-tenant isolation tests are required before exposing multi-Party or Organization workflows. UNKNOWN means HOLD, not approval.


## 18. Foundation v1.1 — infrastructure and production access

MASTER has two independent economic engines: (A) services and orders; (B) access to facilities, workstations, equipment and production capacity. They share identity, Party, agreements, evidence, trust, compliance and audit capabilities, but do not share one generic lifecycle.

A user may discover a service provider, accept an order, and separately reserve a partner resource. A reservation is not an Order subtype and does not prove payment. The user journey for infrastructure is: discover facility/resource → review operator, capability, restrictions and rate → request/hold slot → receive confirmation → satisfy access prerequisites → check in/use/check out → inspection/incident handling → close reservation.

The initial infrastructure experiment is partner-first and manually operated. No production category is preselected. See SPACE_AND_EQUIPMENT_MODEL.md, BOOKING_AND_CAPACITY_MODEL.md and WORKSHOP_OPERATIONS_AND_SAFETY.md. Four unresolved founder choices and the pilot gates are recorded in FOUNDATION_V1_1_ADDENDUM.md.


## Foundation v1.2 — employment-first product direction

MASTER's primary user-facing promise is to widen access to legitimate work and earning opportunities. The next product priority is Engine C — Employment and Referrals. Engine A (services/orders) and Engine B (infrastructure/production access) remain separate complementary engines. This is a prioritization change, not a claim that employment opportunities or employer partnerships already exist.

The first screen should help a person express what work they seek, what they can do today, their experience (including no experience), availability and location/remote preferences. A CV is not the only acceptable entry path. The platform may route a person to entry-level vacancies, employer training, supervised practice, skill development, service orders or access to production resources. MASTER offers access to opportunities; it does not guarantee hiring or income.

### Employment journey

1. Discover vacancies from approved sources by role, location, schedule, experience, compensation and engagement type; public catalogue browsing does not require employer onboarding.
2. Review employer-as-published, source publisher, verification/partner status, duties, terms, freshness and original application destination as separate facts.
3. Follow the default outbound route to the original employer/source application page. A click is not an application, and MASTER does not infer application or hiring outcomes from a redirect.
4. Create a minimal candidate profile only for features that need it. For an explicitly authorized in-platform application, show the data recipient and purpose-specific notice/choice before sharing a structured profile; attach a CV only where useful/required and disclosed.
5. Where the application is handled in an authorized integration, communicate/interview with the employer; employer alone controls selection and hiring.
6. Where a vacancy has an authorized referral program, share or use a scoped referral link and review its terms and qualifying event. Ordinary sharing creates no reward entitlement.
7. Track an in-platform application and, where applicable, referral attribution/reward decision separately; do not invent status for outbound applications.

### Opportunity type boundary

Every opportunity distinguishes employment, temporary/shift work, training/apprenticeship, internship, contractor service, project gig and volunteering. Contractor work is not labelled employment; training is not represented as guaranteed hiring. Each type has distinct terms, contract and legal review.

### Employer journey

Optional employer integration: organization and representative are verified; employer-authorized feed/workspace and applicant-data terms are reviewed; applicants are received in a Party-scoped employer workspace only where direct application is authorized; hiring stages and outcomes are recorded with audit. This workflow is not required for a sourced vacancy to appear in the catalogue. MASTER facilitates the workflow and does not become the employer by virtue of listing a vacancy.

Detailed states, API, data entities, referral attribution and legal/operational gates are in EMPLOYMENT_AND_REFERRAL_ENGINE.md.

## Foundation v1.3 — all-audience, multi-segment employment pilot

MASTER is open to **all categories of people**: people without a profession or experience, entry-level candidates, career changers, skilled workers, specialists and professionals. Onboarding is progressive and CV-optional. The product helps each person find a realistic next earning opportunity without guaranteeing employment or income.

The vacancy catalogue covers several employment segments and regions incrementally, for candidates from no experience to qualified specialists. The earlier target of 3–5 verified employers across 2–3 segments (production/technical, logistics/warehouse and retail/service; office/digital/SME optional) is retained only as a possible validation cohort for optional direct employer integrations. Under the aggregator-first decision in ADR-2026-019, that cohort is not a launch dependency and no partnership is implied.

Source journey: source rights and access method are reviewed before ingestion; every listing retains provenance, permitted fields, freshness and destination. Employer journey is optional: identity/authority verification and scoped workspace roles apply only where an employer chooses a direct integration or authorized application workflow. Candidate journey: public discovery first, clear source and terms, outbound application by default; purpose-specific data-sharing choices only for authorized in-platform applications. Referrer journey: organic sharing by default; paid referral only under a sponsor-authorized program with versioned terms, transparent attribution, qualifying evidence and reviewed reward route.

MASTER must not expose candidate data to referrers, charge candidates to apply, sell candidate data, bypass source access controls, republish without rights, promise hiring/rewards or automatically decide final hiring. Apply source-specific rights review and provenance/freshness moderation to aggregator listings. Use manual review for optional employer identity/authority claims, authorized hiring confirmation and referral claims. No employer partnership count is a catalogue launch gate.


## Foundation v1.4 — aggregator-first employment experience

The employment entry point is a unified vacancy catalogue populated from approved official career pages, authorized APIs/ATS feeds, licensed distributors and other sources only where access and display are permitted. Employer registration or partnership is not a prerequisite for a sourced vacancy. Each listing shows source attribution, employer-as-published, verification/partner status separately, freshness and original application destination. Default MVP application route is outbound to the original employer/source ATS page. A click is not an application or hire. In-platform applications are optional only after explicit authorization and an approved applicant-data model. Ordinary sharing is not a paid referral. See VACANCY_AGGREGATION_ARCHITECTURE.md.
