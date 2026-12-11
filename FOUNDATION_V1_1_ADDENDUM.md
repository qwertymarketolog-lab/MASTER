# MASTER — Foundation v1.1 Addendum

**Status:** ACCEPTED AS PRODUCT/ARCHITECTURAL DIRECTION FOR DOCUMENTATION. Individual ADRs remain PROPOSED unless stated otherwise. This addendum is not implementation approval, legal clearance or pilot authorization.

## 1. Product definition extension

MASTER is not only a service marketplace. It is a platform for access to work and production opportunities: customers can find services; skilled people can earn through customer demand or use of shared/partner infrastructure; owners/operators can make underused capacity available under explicit terms.

The product has two independent economic engines:
- Engine A — services and orders.
- Engine B — spaces, equipment and production capacity.

Both reuse the existing identity, Party, Organization, agreement, evidence, trust, compliance, audit and financial-record foundations. They must not become separate user databases or unrelated applications.

## 2. Architectural extension

Keep the modular monolith. Add bounded modules:
- Facility Management;
- Resource & Equipment Management;
- Availability & Capacity;
- Booking & Reservation;
- Access Management;
- Safety Operations;
- Maintenance & Incidents.

Do not add microservices, IoT, warehouse ERP, production planning or dynamic pricing to MVP.

## 3. Data and API impact

Use the conceptual entities and invariants in SPACE_AND_EQUIPMENT_MODEL.md and BOOKING_AND_CAPACITY_MODEL.md. The model distinguishes Facility, SpaceZone, Resource, Workstation, EquipmentAsset and ProductionCapacity. Owner/operator/access provider are scoped Party relationships, not new global user types.

Booking is independent of Order and Payment. Use immutable event history, explicit transitions, server-side authorization, idempotency and transactional capacity allocation. Exact SQL constraints remain pending confirmation of the selected database and its concurrency semantics.

## 4. Legal and operational boundaries

For every site and resource, resolve actual owner, operator, access provider, asset owner, training/supervision provider, customer-facing supplier and payment recipient. These roles may differ. Contract labels do not override actual conduct.

Mandatory review topics include, as applicable: 289-FZ, 103-FZ, 54-FZ, 152-FZ, 161-FZ, 115-FZ, NPD/IP/legal-entity status, consumer protection, civil-law rights to premises/equipment, occupational safety, fire safety, technical/manufacturer restrictions, insurance and tax/accounting. Applicability is not decided by this addendum. Obtain a written Russian legal opinion and site-specific operational/safety review before launch.

MASTER must not accept/hold customer funds, operate a wallet or represent itself as escrow by default. Do not automatically charge damage, retain deposits, split payments or collect statutory receipts until the actual flow is approved by counsel, accountant and provider.

## 5. MVP extension

Run two separately measured experiments in Lesnoy:
1. Existing limited home-service demand and provider workflow.
2. Demand for access to partner-owned/partner-operated workspaces and equipment.

Start with partner infrastructure where feasible. Do not buy equipment or lease a facility before demand, utilization and full costs are evidenced. Do not preselect a production category; choose it after customer/provider/partner discovery and risk review.

MVP infrastructure workflow: manually onboard one low-risk resource; publish availability; receive reservation request; manually approve; capture agreement/rate snapshot; verify eligibility and briefing; record check-in/out; inspect condition; handle incident/maintenance manually; reconcile engine-specific economics.

## 6. Open founder decisions retained

The following remain OPEN and must be decided before the corresponding feature is enabled:
1. Whether MASTER will ever act as operator of a facility, or only connect third-party operators.
2. Whether rates are set centrally, by each owner/operator, or by a disclosed hybrid.
3. Which first production category is validated alongside the existing home-service pilot.
4. Whether the first infrastructure offer includes only access, or also materials, storage, supervision, instruction and production coordination.

These are not blockers to documentation; they are blockers to selecting final contracts, UX disclosures, safety controls and live operating procedures.

## 7. Status model

Use separate statuses:
- PROPOSED — design proposal;
- LEGAL_REVIEW_REQUIRED — legal role/contract/regulatory applicability unresolved;
- PROVIDER_REVIEW_REQUIRED — payment, identity, access or other provider capability unresolved;
- OPERATIONAL_REVIEW_REQUIRED — site process, staffing or safety evidence incomplete;
- APPROVED_FOR_PILOT — named scope and conditions approved by accountable reviewers;
- ACTIVE / SUSPENDED / RETIRED — operational resource status;
- IMPLEMENTED / VERIFIED — software delivery and test evidence, not legal approval.

No status advances automatically because a document was committed.

## 8. Cross-document impact register

| Existing document | Required v1.1 alignment |
|---|---|
| SPECIFICATION.md | Product purpose, actors, user journeys, independent booking and MVP boundary |
| ARCHITECTURE.md | Facility/resource/booking/safety modules in modular monolith |
| DATA_MODEL.md | Facility, SpaceZone, Resource, EquipmentAsset, Reservation, events and grants |
| GLOSSARY.md | Facility, Resource, EquipmentAsset, Reservation, operator and capacity |
| BUSINESS_AND_LEGAL_MODEL.md | Owner/operator/access provider and customer/contracting-party distinctions |
| BUSINESS_VALIDATION_LAYER.md | Separate validation tracks and evidence classes for both engines |
| PAYMENT_MODEL.md | Access fee and booking do not imply platform custody or settlement |
| TRANSACTION_FINANCIAL_MODEL.md | Separate reservation and financial lifecycle; no wallet or automatic damage debit |
| SECURITY.md / THREAT_MODEL.md | Physical access, unsafe resource, booking concurrency and incident threats |
| ROADMAP.md | Partner-first resource pilot as a separate experiment |
| REQUIREMENTS_TRACEABILITY.md | F11 requirements and implementation/verification evidence |

This addendum is the v1.1 change map. The detailed domain contracts are in the four dedicated documents linked from README.


## 9. Foundation v1.2 — employment-first extension

The product priority is extended from two engines to three. Engine C — Employment and Referrals — becomes the near-term product and go-to-market priority, while Engine A (services/orders) and Engine B (infrastructure/production access) remain independent complementary engines.

The central mission is access to legitimate earning opportunities, including entry-level work and training pathways for people without a profession, equipment or customer base. This is not a promise or guarantee of employment or income. Target employer categories are not evidence of signed partnerships.

The domain contract, vacancy/application/referral lifecycles, data model, employer verification, candidate privacy, monetization hypotheses, API and legal gates are specified in EMPLOYMENT_AND_REFERRAL_ENGINE.md. This v1.2 extension is a product direction; its domain design and all referral/payment mechanisms remain subject to technical, legal, employer and operational review.

Open decisions: first employer segment and pilot employers; direct employer vs authorized recruitment partner scope; first referral model; qualifying event/retention period; candidate segment focus; permitted integrations.

