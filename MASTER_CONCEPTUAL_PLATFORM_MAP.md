# MASTER — Conceptual Platform and Domain Map v1.0

**Status:** conceptual architecture map for review. It is not a physical ERD, database schema, API contract, implementation record or legal opinion.

## 1. Platform structure

MASTER is one platform with a shared identity, participation, trust and governance foundation and several independent domain engines.

```text
                         MASTER
                            |
       +--------------------+--------------------+
       |                    |                    |
 Shared platform       Engine C              Engine A
 foundation            Employment           Services & Orders
       |                & Referrals               |
       |                    |                     |
       |              Vacancy Sources       Request / Offer
       |              Vacancy Catalogue     Agreement / Order
       |              Optional Apply        Evidence / Case
       |              Referral Program
       |
       +-------------------- Engine B --------------------+
                            Infrastructure
                            Facility / Resource
                            Availability / Reservation
                            Access / Safety / Maintenance

       Later bounded domain: Project / Participation
       
       Opportunity = read/search projection across eligible
       source records; never a universal write aggregate.
```

## 2. Shared platform foundation

| Concept | Responsibility | Boundary |
|---|---|---|
| Account | Authentication principal and security lifecycle | Not a person, employer or provider role |
| Person | Human identity | May act in different capacities |
| Party | Participant in domain relationships | INDIVIDUAL or ORGANIZATION |
| Organization | Organizational Party/container | Does not by itself prove legal personality or authority |
| Membership | Person-to-Organization relationship | Does not itself grant signing authority |
| RoleAssignment | Scoped permissions for a defined resource/context | Never a global role flag trusted from the client |
| Representation | Time-bound, evidence-backed authority to act for a Party | Separate from membership |
| EvidenceItem | Source-backed evidence and provenance | Evidence is not automatically proof of truth |
| ConsentOrLegalBasisRecord | Purpose, notice/version and applicable data basis | Must be purpose- and flow-specific |
| AuditEvent | Actor, acting Party, action, target and time | Consequential history is append-only |
| VerificationClaim | Claim-specific status, source and validity | Identity, employer, qualification and authority are distinct claims |

Reuse existing shared concepts in DATA_MODEL.md and IDENTITY_AND_ORGANIZATION_MODEL.md. Do not create new login principals for employer, candidate, referrer, service provider, facility operator or equipment owner.

## 3. Independent domain models

### Engine C — vacancy aggregation, employment and referrals

**Core source/catalogue records**
- SourceRegistryEntry and SourcePermissionEvidence
- SourceFetchRun and permitted SourcePayloadReference
- VacancyRecord and VacancyVersion
- VacancyNormalization and VacancyDeduplicationCluster
- VacancyFreshnessEvent and VacancyModerationCase
- ApplyRoute and OutboundRedirectEvent
- SourceTakedownRequest

**Optional authorized employment records**
- EmployerProfile / EmployerVerification / EmployerMembership
- CandidateProfile / CandidateSkill / CandidatePreference
- JobApplication / ApplicationEvent / HiringOutcome
- EmployerDataAccessGrant / CandidateConsent

**Optional authorized referral records**
- ReferralProgram / ReferralProgramTermsVersion
- ReferralLink / ReferralAttribution
- ReferralRewardClaim / ReferralRewardDecision / ReferralPayoutReference

A sourced vacancy may be listed without the employer joining MASTER only where source access and display rights permit. The source publisher, employer named in the listing, verified employer and MASTER partner are separate facts. The default apply action is an outbound link to the original destination. A click is not an application or hire. Ordinary sharing is not a paid referral.

### Engine A — services and orders

- Request — customer's stated need
- Offer — provider's proposal
- AgreementSnapshot — accepted scope and terms
- Order — agreed service engagement and lifecycle
- ChangeRequest / ChangeApproval
- Milestone / Deliverable
- EvidenceItem / Complaint / Case / Review

An Order is not a vacancy, Reservation or generic Opportunity. Service terms and acceptance criteria belong to the service domain.

### Engine B — infrastructure and production access

- Facility / FacilityPartyRole
- SpaceZone
- Resource / ResourceCapability / ResourceAssetLink
- EquipmentAsset
- AvailabilityRule / ResourceRate / ResourceAccessPolicy
- Reservation / ReservationEvent
- ResourceAccessGrant
- InspectionRecord / MaintenanceWorkOrder / Incident
- ResourceConditionSnapshot / SafetyBriefing / SafetyCredential

A Resource is a bookable capability; an EquipmentAsset is a physical asset. Reservation, Payment, Access and ResourceCondition have independent states. An Order is not required for every Reservation, and a Reservation is not an Order subtype.

### Later domain — projects and participation

- Project
- ProjectTask
- ProjectParticipant
- ProjectRoleAssignment
- Participation / deliverable / milestone references as justified by validated scenarios

A Project may reference multiple domain records but must not erase each Party's agreement, ownership, responsibility or access scope. Keep this domain deferred until evidence justifies it.

## 4. Opportunity projection — read model only

`Opportunity` is a normalized discovery representation, not a universal business aggregate.

A projection record may contain:
- projection_id and source_domain;
- source_record_type and source_record_id;
- display title, summary and permitted location/compensation/schedule fields;
- source/provenance and verification signals;
- freshness and publication visibility;
- destination action type and destination reference;
- projection version and last_synced_at.

Rules:
1. The source domain remains authoritative for all lifecycle and permission decisions.
2. The projection stores a reference to the source record; it does not copy private candidate, employer or transaction data into public search.
3. Every result preserves its actual type: employment vacancy, service offer/request, resource availability or project participation.
4. The action is domain-specific: open source/apply route, view service/submit request, request reservation, or view project/participation.
5. Authorization is re-evaluated against the source record at action time; projection visibility is not authorization.
6. Projection generation is idempotent and rebuildable. Source deletion, withdrawal, expiry, rights change or access restriction invalidates the corresponding projection.
7. Ranking and recommendations may order discovery results but cannot change source truth, employer decisions, contract terms or booking allocation.

## 5. Cross-domain invariants

- Account ≠ Person ≠ Party ≠ Organization.
- Membership ≠ Representation ≠ RoleAssignment.
- Vacancy ≠ JobApplication ≠ ReferralRewardClaim.
- Vacancy ≠ Service Request/Offer/Order.
- Order ≠ Reservation ≠ Payment.
- Resource ≠ EquipmentAsset.
- Evidence ≠ verification conclusion.
- Search visibility ≠ permission to access or reuse source content.
- A common search card does not create a common legal relationship or lifecycle.
- No payment, payout, custody, escrow or commission model is implied by these conceptual entities.

## 6. Status and verification boundary

| Area | Status |
|---|---|
| Three-engine product direction | Recorded in project decisions; legal/market validation remains separate |
| Vacancy aggregation-first direction | Recorded in ADR-2026-019; source rights remain source-specific launch gates |
| Shared identity/Party foundation | Existing conceptual direction; implementation must be checked separately |
| Opportunity projection | Proposed architectural rule in ADR-2026-020 |
| Domain entities and relationships in this document | Conceptual / proposed; not a frozen ER schema |
| Database technology, physical schema and migrations | Not established by this document |
| API, authorization implementation and search indexing | Not implemented or verified by this document |
| Legal classification and source permissions | Require qualified, scenario- and source-specific review |

## 7. Required checks before schema freeze

1. Compare every shared entity against the actual implementation before adding or renaming it.
2. Resolve ownership, cardinality, identifiers, versioning, retention and deletion rules for each domain.
3. Define source-of-truth and projection invalidation contracts.
4. Complete domain-specific role/permission matrices and cross-tenant isolation tests.
5. Validate vacancy-source rights and personal-data flows independently from service and resource workflows.
6. Confirm legal roles, contracts, consumer disclosures, recruitment/intermediation and payment implications for the actual operating model.
7. Derive physical ERD and migrations only after these checks; do not treat this map as authorization to implement every listed entity.
