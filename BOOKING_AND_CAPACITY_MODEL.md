# MASTER — Booking and Capacity Model v1.1

**Status:** PROPOSED. Booking is a separate domain lifecycle, not a subtype of Order or Payment.

## 1. Domain separation

- **Order:** agreement to perform a service or deliverable between relevant Parties.
- **Reservation / Booking:** time-bounded allocation of a Resource or ProductionCapacity.
- **Access grant:** permission to enter/use a resource for a defined reservation and time window.
- **Payment:** independent financial process with provider-confirmed evidence.
- **Production job:** optional later grouping of work, resources, materials and milestones.

A service Order may exist without a resource booking; a resource booking may exist without a service Order. A single workflow may link them, but no lifecycle is inferred from another.

## 2. Reservation record

Minimum fields: id, resource_id, requester_party_id, acting_party_snapshot, start_at, end_at, timezone, units/capacity, status, hold_expires_at, confirmed_rate_snapshot, terms_version, access_policy_snapshot, linked_order_id (nullable), idempotency_key, created_at, updated_at, event_sequence.

Use UTC instants for storage and preserve the Facility timezone for display and local operating rules. Reject invalid intervals, ambiguous local-time inputs and intervals outside published availability.

## 3. Lifecycle

Primary path:

`REQUESTED → HELD → CONFIRMED → CHECKED_IN → IN_USE → CHECKED_OUT → INSPECTION → COMPLETED`

Alternative outcomes: REJECTED, EXPIRED, CANCELLED, NO_SHOW, INCIDENT, DAMAGE_REVIEW.

Not every booking requires check-in or inspection; policy may define a shorter valid path. Every transition is an explicit command with authorization, preconditions, actor, timestamp, reason and immutable event. Do not mutate state directly from a client form.

Keep these dimensions separate:
- BookingStatus — allocation and fulfilment lifecycle.
- PaymentStatus — provider financial evidence.
- AccessStatus — whether access was granted/revoked.
- ResourceCondition — condition before/after use.
- IncidentStatus — separate incident investigation.

## 4. Concurrency and reservation integrity

1. Prevent overlapping active reservations for the same exclusive capacity.
2. For capacity greater than one, enforce aggregate reserved units ≤ available capacity for every overlapping interval.
3. Create/extend HOLD and confirm atomically in a database transaction.
4. HOLD has a server-calculated expiry; expiry releases capacity through a reliable worker and a safe on-read fallback.
5. Confirmation revalidates availability, policy, rate version, user eligibility and required credentials.
6. Idempotency keys prevent duplicate reservation creation/confirmation after retries.
7. Cancellation, extension and rescheduling re-check capacity and preserve prior events.
8. Never rely on a frontend calendar check as the concurrency control.
9. A PostgreSQL exclusion constraint is a possible implementation for exclusive resources only if PostgreSQL is selected; aggregate capacity may require a transactional allocation/locking strategy. Final SQL design depends on the actual database.

## 5. Access and eligibility

Access is not implied by a confirmed booking alone. Before granting access, evaluate:
- active reservation and time window;
- acting Party and authorized human operator;
- facility/resource access policy;
- category-specific qualification or safety briefing;
- supervision requirement and availability;
- outstanding restrictions, incident hold or maintenance block.

Issue a scoped ResourceAccessGrant with validity interval, reservation reference, allowed actions and revocation event. Never expose door codes or exact access instructions before the approved disclosure point.

## 6. Pricing and financial separation

Freeze the applicable tariff and commercial terms at confirmation. Payment may be absent, direct to the resource provider, or processed through a separately approved provider flow. A booking becoming CONFIRMED must not imply that funds were settled. Refunds, cancellation fees, deposits and damage claims have separate evidence and legal/accounting rules.

## 7. Cancellation and no-show

Publish cancellation windows, operator cancellation rights, late arrival rules, grace period and no-show treatment before confirmation. Record who initiated cancellation and reason. Do not automatically retain or charge funds unless the approved payment/contract model expressly permits it.

## 8. Minimum API contract

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /facilities | Search published facilities |
| GET | /facilities/{facilityId} | Facility detail and public rules |
| GET | /resources | Search resources |
| GET | /resources/{resourceId} | Resource detail |
| GET | /resources/{resourceId}/availability | Availability and capacity |
| POST | /reservations | Request/hold a reservation with idempotency key |
| GET | /reservations/{reservationId} | Authorized reservation detail |
| POST | /reservations/{reservationId}/confirm | Confirm after server-side revalidation |
| POST | /reservations/{reservationId}/cancel | Cancel under current terms |
| POST | /reservations/{reservationId}/check-in | Record authorized arrival |
| POST | /reservations/{reservationId}/check-out | End use and initiate inspection if required |
| POST | /resources/{resourceId}/inspections | Record inspection |
| POST | /resources/{resourceId}/incidents | Record incident |
| POST | /resources/{resourceId}/maintenance | Open maintenance work order |
| GET | /me/reservations | Current Party's authorized reservations |
| GET | /me/resource-access | Active access grants |

Commands return the resulting state and event reference. API versioning, pagination, error codes, authorization and rate limits follow the platform API conventions.

## 9. Acceptance criteria for future implementation

- Two concurrent requests cannot reserve the same exclusive slot.
- Capacity-limited resources never exceed configured capacity.
- Expired HOLD releases capacity exactly once.
- Replayed idempotency key returns the original logical result.
- Booking confirmation does not set PaymentStatus to SETTLED.
- Access grant is denied when credentials, policy or reservation is invalid.
- Cancellation and extension preserve a complete audit trail.
- Time-zone and daylight-saving boundary tests pass for each supported facility zone.
- Authorization tests cover requester, operator, owner, staff and unrelated Party.
