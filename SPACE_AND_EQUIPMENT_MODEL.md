# MASTER — Space and Equipment Model v1.1

**Status:** PROPOSED target domain model. Not implemented; not a legal classification of premises, equipment rental, or workplace access.

## 1. Purpose and boundary

The Infrastructure Engine represents access to physical or partner-operated capabilities: premises, rooms, zones, workstations, machines, tools, storage and bounded production capacity. A resource may be a single asset or a composite capability. The model must not assume that MASTER owns, possesses, operates, leases or controls every listed resource.

The platform records discovery, eligibility, availability, reservation and evidence. The real-world provider of access and the party responsible for premises/equipment must be explicit for each scenario.

## 2. Resource hierarchy

`Facility → SpaceZone → Resource`

- **Facility:** a physical site or separately managed location.
- **SpaceZone:** a logical/physical subdivision such as sewing room, clean area, wood shop, classroom or loading area.
- **Resource:** a bookable unit/capability. Examples: workstation, machine, tool set, room, storage slot or production-capacity block.
- **Workstation:** a resource configured as a work position, potentially combining multiple assets.
- **EquipmentAsset:** an individually identifiable item with serial/inventory number, owner, condition and maintenance history.
- **ResourceCapability:** capability tags and constraints (process, material, dimensions, power, ventilation, skill level, permitted use).
- **ProductionCapacity:** a measurable capacity unit, such as machine-hours or supervised work slots, when a simple resource reservation is insufficient.

A Resource is not synonymous with EquipmentAsset. A workstation may reference several assets; one asset may be assigned to a resource over time. Asset replacement must not rewrite historical reservations.

## 3. Ownership and operation

Represent legal/operational roles as time-bounded relationships, not as a new user type.

- **FacilityPartyRole:** Party, Facility, role, validity interval, evidence and status.
- Candidate roles: OWNER, OPERATOR, ACCESS_PROVIDER, MAINTENANCE_PROVIDER, SAFETY_RESPONSIBLE, INVENTORY_CUSTODIAN.
- **ResourcePartyRole:** Party, Resource/EquipmentAsset, role and validity interval where responsibility differs from Facility-level roles.

Three operating patterns must be supported:
1. MASTER-owned and MASTER-operated facility (not presumed for MVP).
2. Partner-owned/partner-operated facility, with MASTER providing discovery/booking coordination.
3. Independently owned equipment hosted by a third-party facility.

The owner and operator may be different Parties. A listing does not prove title, lease rights, authority to grant access, or safety compliance.

## 4. Proposed conceptual entities

| Entity | Essential attributes / relationships |
|---|---|
| Facility | id, name, address/location, status, timezone, access policy, public description |
| FacilityPartyRole | facility_id, party_id, role, valid_from/to, evidence_ref, status |
| SpaceZone | id, facility_id, name, capacity, restrictions, status |
| Resource | id, zone_id, resource_type, name, capacity, booking_unit, status |
| ResourceCapability | resource_id, capability_code, constraints, evidence/status |
| EquipmentAsset | id, owner_party_id, facility_id, inventory_code, condition, lifecycle_status |
| ResourceAssetLink | resource_id, asset_id, valid_from/to, required/optional |
| AvailabilityRule | resource_id, recurrence/time window, capacity, exceptions, version |
| ResourceRate | resource_id, rate_unit, amount/currency, valid_from/to, payer, terms_version |
| ResourceAccessPolicy | resource_id/facility_id, prerequisites, supervision, age/category restrictions |
| ResourceEvidence | subject, evidence_type, issuer, issued_at, expires_at, storage_ref, verification_status |

All identifiers are opaque. Store only the minimum location precision required for discovery and booking; restrict exact access instructions to confirmed bookings.

## 5. Invariants

1. Every active Resource belongs to exactly one active Facility and optionally one SpaceZone.
2. Every bookable Resource has an explicit operator/access provider and an active access policy.
3. A resource cannot be published while ownership/authority or required safety evidence is unresolved.
4. EquipmentAsset condition and lifecycle are independent of Resource publication state.
5. An asset cannot be assigned to incompatible simultaneous resources unless capacity and physical feasibility are explicitly modeled.
6. Historical reservations retain the resource, rate, policy and asset-link snapshots that applied at confirmation.
7. Facility/Resource roles are scoped and time-bound; role revocation affects future actions and must not erase historical responsibility.
8. No client-supplied Party or tenant identifier is trusted as authorization.

## 6. Resource lifecycle

Proposed resource states: DRAFT → EVIDENCE_PENDING → REVIEW_REQUIRED → ACTIVE → PAUSED → RETIRED. Exception states include SUSPENDED and BLOCKED_MAINTENANCE.

Activation requires: identity of owner/operator, evidence of authority to provide access, facility/resource inventory, approved category restrictions, access and safety rules, tariff/terms, incident contact, maintenance owner and documented review. The precise evidence set depends on resource risk and jurisdiction.

## 7. Commercial terms

Rates may be hourly, per shift, daily, monthly, package-based or capacity-based. A price is versioned and frozen into a confirmed reservation. The UI must disclose who supplies access, who receives payment, what is included, consumables, supervision, cancellation, damage/incident process and any deposit. Deposits and damage charges require separate legal/accounting review; no automatic damage debit is assumed.

## 8. Out of scope for initial model

Marketplace inventory trading, complex warehouse management, machine telemetry/IoT, automated access-control hardware, dynamic yield pricing, predictive maintenance and production planning are later capabilities. Do not implement them merely because entities could support them.
