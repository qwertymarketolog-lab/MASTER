# MASTER — Employment and Referral Engine v1.2

**Status:** ACCEPTED AS PRODUCT PRIORITY / PROPOSED DOMAIN DESIGN. No employer partnership, vacancy, hiring outcome, referral payment, legal classification or production implementation is implied.

## 1. Mission and priority

MASTER's primary promise is to widen access to legitimate earning opportunities. Help people discover a next practical step even when they have no current profession, equipment, customer base or formal experience. This is access to opportunities and pathways, not guaranteed employment, income or hiring.

The near-term product and go-to-market priority is **Engine C — Employment and Referrals**. Engine A (services/orders) and Engine B (spaces/equipment/production access) remain distinct complementary engines. Target employer segments include large enterprises, factories, industrial groups, logistics and retail networks, service companies, banks, IT companies, SMEs and local businesses. These are target segments, not claimed partners. Publish employer names, logos and vacancies only with authorization and verified provenance.

## 2. Three distinct engines

- **Engine A — Services and orders:** customer engages a provider/Party for a service or deliverable.
- **Engine B — Infrastructure and production access:** user reserves a facility, workstation, equipment or production capacity.
- **Engine C — Vacancy aggregation, employment and referrals:** MASTER publishes permitted vacancy records from approved sources; employer onboarding and in-platform applications are optional authorized integrations; employer controls any hiring decision; paid referral is separate and sponsor-authorized.

Do not collapse employment into service Orders or represent a gig as employment. One person may use all three engines, but each opportunity must disclose its legal/commercial type.

## 3. Opportunity taxonomy and listing requirements

Every listing has an explicit type:
- EMPLOYMENT;
- TEMPORARY_EMPLOYMENT / SHIFT;
- APPRENTICESHIP_OR_TRAINING;
- CONTRACTOR_SERVICE;
- PROJECT_GIG;
- INTERNSHIP;
- VOLUNTEERING.

The type is not merely a UI label: it determines terms, lifecycle and legal review. Contractor work is not labelled employment; training is not represented as guaranteed hiring; volunteering is not disguised paid work.

Disclose employer name as published, source publisher, employer identity/verification status (including UNKNOWN where appropriate), location/remote mode, schedule, compensation or applicable disclosure policy, duties, requirements, engagement type, selection stages, expected start and deadline. Material changes to compensation, location, engagement type or requirements are versioned and communicated to affected candidates.

## 4. Candidate experience

The entry point asks what work the person seeks and what they can currently do. Candidate profile is progressive and minimal: skills/evidence, experience including "no experience yet", location/commute, remote/on-site/hybrid preference, availability, opportunity types, training interests and contact/application data needed for a specific employer.

A CV is not the only route. Support a structured skills profile and assisted completion. Matching should explain reasons and allow correction. A person without a marketable skill may be routed to entry-level vacancies, employer training, supervised practice, skills development, service orders or infrastructure access where appropriate — never silently excluded or promised a job.

Do not infer protected/sensitive characteristics or use them for ranking. Avoid passport scans, health data, family status and other sensitive data unless a documented necessity and legal basis exist for a specific process.

## 5. Optional employer onboarding and vacancy lifecycle

This section applies only when an employer chooses a direct workspace, authorized feed/API integration or in-platform application workflow. It is **not** a prerequisite for listing a vacancy from an independently approved source. For aggregator listings, source access/display rights, provenance, permitted fields and freshness are reviewed through the Source Registry; the employer may remain unregistered and unverified. Never imply partnership or verified employer status from the source listing alone.

Where a direct employer relationship exists, verify the employer organization and authorized representative; identify the actual employer/hiring decision-maker; agree vacancy, applicant-data, communication and referral terms; verify vacancy source and material claims; audit employer workspace administrators.

For employer-authored vacancies in an optional direct workspace, states may be DRAFT → REVIEW_REQUIRED → PUBLISHED → PAUSED / CLOSED / EXPIRED, with REJECTED, WITHDRAWN and SUSPENDED alternatives. Sourced aggregator records use the source/ingestion lifecycle in VACANCY_AGGREGATION_ARCHITECTURE.md and EMPLOYMENT_SCENARIOS_AND_TEST_MATRIX.md; do not force them through employer onboarding states. Revalidate stale vacancies. Do not fetch or display source content without permission for the intended access and display.

## 6. Optional in-platform application and hiring pipeline

The default aggregator apply route is an outbound link to the original employer/source application destination. This section applies only to explicitly authorized in-platform submissions. A redirect/click is not an application, and MASTER must not collect candidate CV or application data merely because a user follows an external link.

Application states: SUBMITTED → RECEIVED → SCREENING → INTERVIEW → OFFER → HIRED. Alternatives: REJECTED, WITHDRAWN, ON_HOLD, NO_RESPONSE, NOT_SELECTED, OFFER_DECLINED, EXPIRED.

Application is independent of Order, Reservation and Payment. Employer owns selection criteria and hiring decision. MASTER facilitates applications, scheduling, status notifications and audit; it does not become the employer and must not make automated final hiring decisions. Candidates see status and can correct inaccurate data. Employer access to candidate data is purpose-limited and disclosed.

## 7. Referral program models

Support separate, employer-authorized models:
1. Employer/employee referral under the employer's internal program.
2. Candidate-to-candidate sharing of an authorized vacancy.
3. MASTER sourcing/referral under a written employer agreement.
4. Partner/community referral under a separate agreement.

Terms must specify sponsor/payer, eligible roles/referrers, candidate notice/consent, attribution window, duplicate/conflict rules, qualifying event, evidence, reward formula, payment deadline, tax/documentation duties, lawful cancellation/clawback conditions, fraud review, appeal and end date.

A click or CV submission is not a reward event. The qualifying event may be verified hiring plus a defined retention period, but the signed program terms must decide. No reward is promised until evidenced and reviewed. Never charge a candidate a referral/application fee or deduct referral rewards from wages. Do not reward an employee in breach of employer policy or law.

## 8. Attribution, fraud and reward controls

Use opaque, revocable links tied to a program and referrer; avoid candidate identity in public URLs. Record candidate notice, source, timestamps, program version and evidence. Allow candidates to disclose an existing application/referral. Resolve duplicates using disclosed fair rules. Accept hiring confirmation only from an authenticated employer channel. Route reward claims to review after the qualifying event.

Controls include bot/duplicate detection, self-referral rules where applicable, collusion review, employer confirmation, manual exceptions, immutable events and privacy-preserving reporting. Do not expose candidate lists or hiring outcomes to unrelated referrers.

## 9. Monetization hypotheses

Employer-funded hypotheses: recruiter subscription, vacancy publication/campaign, qualified sourcing service, success-based recruitment/referral fee under written agreement, employer-funded reward administration. No candidate-paid application fee and no pay-to-be-considered ranking. Do not sell applicant data or create a platform-held referral wallet. Do not collect/distribute rewards until legal, tax, provider and accounting gates pass.

## 10. Candidate protection and trust

Verify source provenance and permission for every published listing. Verify employer identity and representative authority only where MASTER claims a verified employer status or enables a direct employer integration. Mark employer-as-published, source publisher, unverified identity, verified employer, partner-sourced and employer-confirmed claims distinctly. Prohibit candidate payment demands, suspicious advance fees, document harvesting, fake vacancies and deceptive compensation claims. Provide reporting, moderation, suspension and appeal. Do not promise hiring, income, interviews or rewards. Keep ranking explainable and reviewable; prohibit discriminatory criteria and protected-trait inference. Separate public profile from private applications; apply least privilege, retention limits, purpose limitation and audit to CVs, contact data, interview notes and hiring outcomes.

## 11. Data model additions

Conceptual entities, not a frozen schema:
- EmployerProfile, EmployerVerification, EmployerMembership, EmployerRepresentative;
- JobVacancy, VacancyVersion, VacancySourceEvidence, EmploymentOpportunityType, OpportunityTermsSnapshot;
- CandidateProfile, CandidateSkill, CandidateAvailability, CandidatePreference;
- JobApplication, ApplicationEvent, HiringPipelineStage, Interview, OfferRecord, HiringOutcome;
- ReferralProgram, ReferralProgramTermsVersion, ReferralLink, ReferralAttribution, CandidateReferral;
- ReferralQualificationEvent, ReferralRewardClaim, ReferralRewardDecision, ReferralPayoutReference;
- CandidateConsent, EmployerDataAccessGrant, VacancyReport.

Reuse Account, Person, Party, Organization, Membership, Representation, Evidence, ConsentOrLegalBasisRecord, AuditEvent, NotificationDelivery and PaymentReference. Employer is an Organization/Party capability, not a new authentication principal. Referrer is an existing Person/Party with scoped program permission.

## 12. Architecture and API

Engine C contains the Source Registry/Rights Policy, source adapters and scheduler, ingestion/normalization/deduplication, provenance moderation, search, freshness/expiry and outbound redirect analytics. Employer workspace, direct application and Referral Management are optional bounded integrations enabled only after their respective authorization and legal/data gates. Reuse identity, organization, evidence, consent, notification, audit and financial records. No MVP microservice.

Illustrative endpoints:
- GET /opportunities; GET /opportunities/{id};
- POST /employer/vacancies; PATCH /employer/vacancies/{id};
- POST /opportunities/{id}/applications; GET /me/applications;
- POST /employer/applications/{id}/stage;
- POST /employer/referral-programs; POST /referral-programs/{id}/links;
- POST /referrals/attribute; POST /employer/referrals/{id}/qualifying-event;
- GET /me/referrals.

Every endpoint needs Party-scoped authorization, idempotency for consequential commands, data minimization, audit and rate limits. Public vacancy search never exposes private candidate data.

## 13. MVP sequence — aggregator-first

1. Create a source registry and complete source-specific access/display/retention review before activation.
2. Connect a small number of approved official career pages, employer-authorized ATS/API/feeds or licensed distributors.
3. Ingest, normalize, deduplicate, moderate and index permitted vacancy fields with provenance and freshness.
4. Launch multi-segment public search with clear source/employer/verification/partner distinctions and outbound links to original application destinations.
5. Operate stale/broken-link detection, source takedown, user reporting, moderation and correction workflows.
6. Measure source coverage, catalogue quality, freshness, duplicate rate, search relevance, outbound clicks and operating cost. Do not count clicks as applications or hires.
7. Add direct employer workspaces and in-platform applications only as optional, explicitly authorized integrations with approved applicant-data controls.
8. Add paid referral only for a sponsor-authorized program with versioned terms, qualifying evidence and approved legal/tax/provider/accounting route.

Employer registration, partnership or a 3–5 employer cohort is not a prerequisite for catalogue inclusion. Do not use unapproved bulk scraping, access-control/CAPTCHA bypass, mass outreach, AI final candidate selection, automated reward payouts, payroll, HRIS, background checks or a universal ATS in the aggregator MVP. See VACANCY_AGGREGATION_ARCHITECTURE.md and EMPLOYMENT_SCENARIOS_AND_TEST_MATRIX.md.

## 14. Legal and compliance gate

Obtain qualified Russian legal review of the exact model: whether activity constitutes employment placement/recruitment services; rules for private employment agencies or other intermediaries; Labor Code and civil-law distinctions; candidate personal data and transfers; advertising and vacancy disclosure; anti-discrimination/equal opportunity; tax treatment of referral rewards; agency/commission contracts; payment/fiscalization. Determine whether licensing, accreditation, registration, notification or special contract forms apply; assume neither applicability nor exemption.

Employer remains responsible for its hiring decision and employment contract where it is the employer. MASTER's actual obligations depend on what it undertakes and does; a disclaimer cannot remove mandatory duties. Review employment, contractor services, temporary staffing, training and paid referrals separately. Candidate data is not shared with a referrer merely because a referral URL was used.

## 15. Metrics and stop conditions

Aggregator funnel: approved sources → fetch success → normalized/published vacancies → fresh listings → search impressions → outbound clicks. These are catalogue/discovery metrics; outbound clicks are not applications or hires. For optional authorized employer integrations, separately measure applications → qualified applications → interviews → offers → hires → retained hires where measurable. Report denominators/cohorts and never infer downstream outcomes from clicks.

Track candidate response, withdrawals, employer no-response, misleading vacancy reports, complaints, repeat employer usage and trust. Referral metrics: attribution accuracy, duplicates, qualifying events, disputed claims, confirmed rewards and payout completion.

Pause an employer/vacancy for identity or authority failure, fake or misleading terms, candidate-fee demands, data misuse, discrimination concerns or serious unresolved complaints. Pause reward claims where employer confirmation, terms, tax/payment route or attribution integrity is missing.

## 16. Decisions and remaining open questions

**Founder decisions recorded 2026-12-11:** audience includes all categories of people (no experience through qualified specialists); the catalogue may cover several segments rather than depend on one industry. The earlier target cohort of 3–5 verified employers across 2–3 segments (production/technical, logistics/warehouse, retail/service; office/digital/SME optional) is retained only as a possible validation experiment for direct employer integrations. Under ADR-2026-019 it is not a launch dependency for vacancy aggregation and is not a claim of signed partnerships.

Still OPEN and blocking affected live features: direct employer vs authorized recruitment partner scope; first referral model; qualifying event/retention period; exact attribution rule in signed terms; named pilot employers and vacancies; explicitly authorized integrations. Candidate onboarding supports both no-experience and experienced paths; neither is the exclusive priority.


## Foundation v1.4 — aggregator-first correction

The primary Engine C entry point is a multi-source vacancy catalogue. Employer registration is **not** required for a vacancy to appear when the source is approved for intended access and display. MASTER aggregates approved official career pages, authorized ATS/API/feeds and licensed distributors; public accessibility alone does not grant scraping or republication rights. Each listing shows source, employer-as-published, freshness, application destination and partner status separately.

Default apply route is outbound to the original official employer/source ATS page. Click-through is not an application or hire. Direct in-platform applications and employer workspaces are optional integrations requiring explicit authorization, a supported submission route and approved applicant-data model. Sharing is organic, not a paid referral. Paid referral is enabled only for a sponsor-authorized program with versioned terms and qualifying evidence. Employer partnership is not a launch gate. The aggregator-first sequence in VACANCY_AGGREGATION_ARCHITECTURE.md §12 supersedes the earlier employer-onboarding-first MVP sequence.
