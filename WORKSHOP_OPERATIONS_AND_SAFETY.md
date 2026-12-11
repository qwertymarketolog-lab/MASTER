# MASTER — Workshop Operations and Safety v1.1

**Status:** PROPOSED operating control framework. It is not a safety certification, occupational-safety opinion or substitute for site-specific instructions.

## 1. Operating principle

A digital listing does not make a workshop safe or legally ready. The Party that actually owns, operates, controls, maintains and grants access to a facility/resource must be identified from facts and contracts. Responsibilities cannot be shifted by a generic platform disclaimer.

MASTER may coordinate records and workflow. It must not claim to perform inspections, supervise work, train users or control a site unless it actually undertakes and is equipped to perform those functions.

## 2. Before activation

For each facility/resource, record and review proportionate evidence:
- identity of owner and actual operator;
- authority to provide access and use the premises/equipment;
- site address, permitted activities and operating hours;
- resource inventory, manuals and manufacturer restrictions;
- condition, maintenance status and inspection schedule;
- electrical, fire, ventilation, dust/noise, chemical and other category-specific hazards;
- emergency contacts, evacuation instructions and first-aid arrangements as applicable;
- access restrictions, supervision, age limits and required qualifications;
- insurance/coverage claims only when evidenced and current;
- incident reporting, shutdown and maintenance process;
- contract, tariff, cancellation and damage procedure.

A checklist is evidence collection, not automatic certification. Missing critical evidence means resource status REVIEW_REQUIRED or SUSPENDED.

## 3. User admission and safe-use briefing

Before access, evaluate resource-specific prerequisites. A briefing record should include user, resource, briefing version, instructor/responsible person (if applicable), timestamp, language, acknowledgement and expiry/revalidation rule.

A checkbox is not proof of competence. High-risk equipment may require observed instruction, supervised practice, credential review or a prohibition on unsupervised use. The policy is category- and equipment-specific and requires professional review.

## 4. Check-in, use and check-out

- Verify reservation and identity/authority at the approved assurance level.
- Confirm resource is available and not blocked by maintenance or incident.
- Record pre-use condition and visible defects.
- Confirm permitted process/material and supervision status.
- Record start/end of use and any abnormal event.
- Perform post-use inspection where required; capture evidence and responsible reviewer.
- Quarantine equipment where condition is uncertain or unsafe.

Do not let a reservation override an equipment lockout.

## 5. Incidents and damage

Incident record: incident_id, facility/resource/asset, reservation, involved Parties, observed facts, timestamps, immediate protective action, evidence references, notifications, investigator, status and resolution history.

Separate:
- safety incident or near miss;
- equipment failure;
- property damage;
- disagreement about pre-existing condition;
- alleged misuse.

Do not automatically debit a user's payment method or declare liability from an incident report. Preserve evidence, notify relevant parties, suspend use if needed, and follow a separately reviewed claims process.

## 6. Maintenance and inspection

Proposed entities:
- InspectionRecord;
- MaintenanceWorkOrder;
- MaintenanceEvent;
- Incident;
- ResourceConditionSnapshot;
- SafetyCredential;
- SafetyBriefing;
- ResourceAccessGrant.

A maintenance work order may move OPEN → TRIAGED → SCHEDULED → IN_PROGRESS → VERIFIED → CLOSED, with CANCELLED/ON_HOLD alternatives. Only an authorized reviewer may return a blocked resource to ACTIVE, based on documented completion evidence.

## 7. Responsibility matrix (must be completed per site)

| Function | Candidate responsible Party | Required resolution |
|---|---|---|
| Premises rights and permitted use | Owner / lawful holder | Evidence and counsel review |
| Daily operation and access | Actual operator | Contract and operating procedure |
| Equipment condition and maintenance | Asset owner and/or operator | Asset-level assignment |
| Training and supervision | Actual training/supervision provider | Scope, competence and legal review |
| Platform listing accuracy | MASTER for claims it publishes/controls | Verification and correction process |
| Incident response | Site operator plus relevant responsible parties | Emergency procedure and contacts |
| Personal data and audit records | Each controller/processor as determined by facts | Data map and 152-FZ review |

This table is intentionally not a final allocation of statutory duties.

## 8. MVP operations

The pilot can start with manual facility onboarding, manual reservation approval, manual check-in/out, a paper or digital safety briefing, and a human inspection log. Assign a named operational owner for every live facility and a fallback contact. No unattended access, automatic door codes, high-risk machinery, chemical processes or unsupervised activities should be enabled without a specific reviewed safety case.

## 9. Stop conditions

Immediately pause a resource when required authority/evidence expires, a critical defect is reported, a serious incident occurs, maintenance is overdue under its policy, access control is compromised, or the operator cannot provide the promised supervision. Reopening requires recorded review; elapsed time alone is not clearance.
