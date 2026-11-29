# Laurel — reputation and work-experience concept

**Language:** [English](laurel-reputation.md) · [Español](laurel-reputation.es.md) · [Português](laurel-reputation.pt.md)

**Status:** Internal planning draft for the Workars prototype. Not a live service, legal policy, or advice. No submissions, verification, moderation, or public records are active.

## Purpose and boundaries

Laurel is the proposed shared wall inside each Workars profile, not a separate profile or account. Industries and Portfolios lead to the same Workars profile; each comment or review on its wall is a **Laurel**, connected to a work experience where possible. Laurel can describe experiences involving workers, employers, and businesses. It is not a verdict system or a substitute for legal, regulatory, workplace, or safety reporting channels. A report must not create an automatic score, hiring recommendation, or other consequential decision.

Laurel is intended to be a Workars product. Aura Trust is also intended for Workars and possible future projects in its group. The implementation and ownership structure are unconfirmed concepts, not established corporate facts.

## A report is not proof

Keep these states distinct in both interface and operations:

- **Unclaimed mini-profile:** A subject page created by a report. It indicates only that a report was submitted; it does not confirm the subject exists, is correctly identified, or did what the report says.
- **Contributor identity checked:** If ever implemented, this could describe a limited check of the contributor's identity or account. It does not establish that the contributor's account of events is accurate.
- **First-person experience:** A contributor's account of an interaction. Attribute it as a report, not as an independently established fact.
- **Opinion:** A clearly labeled view or interpretation, not a factual finding.
- **Allegation:** A specific claim that remains unsubstantiated unless supported and reviewed. Do not label it as a proven fact.
- **Corroborated evidence:** A narrowly scoped finding that identifies the supporting material, method, reviewer, date, and limitations. It must not be generalized into a verdict about a person.
- **Verified subject profile:** A limited check of a stated identity or account-control claim. It does not confirm the truth of reports about that subject.

No aggregate Laurel score is defined. Do not feed Laurel reports into Aura Trust Points (ATP), or treat a Veritas Core content finding as an automatic judgment about a worker or business.

## Participation and response

The requested concept is to allow a contributor to participate under a public pseudonym only after an identity check. This is not implemented. If considered later, public pseudonymity must not be described as absolute anonymity: the design needs data minimization, access controls, retention limits, security, and clear handling of lawful requests and safety exceptions.

Under the requested in-Laurel response rule, a subject may reply within Laurel only through a subject profile that has completed a clearly scoped verification. That rule must not make a verified account the only way to raise an issue. People need separate routes to request correction, report mistaken identity, raise privacy or safety concerns, and appeal moderation decisions, including when a mini-profile is unclaimed.

Verification confirms only the exact claim and method stated. It does not show that a person is honest, that an event happened as described, or that a report is legally actionable.

## Evidence handling and moderation

Before any real reports are accepted, a future service needs:

- clear prompts for dates, relationship context, and first-hand knowledge without soliciting unnecessary sensitive data;
- permission and safety checks for supporting material, with redaction of private identifiers and confidential information;
- human review, conflict-of-interest controls, reasoned decisions, notice where safe, correction, and appeal;
- processes for mistaken identity, harassment, retaliation, privacy violations, unlawful material, and credible threats;
- a retention schedule and clear rules for limiting, correcting, or removing content and records.

Do not promise that a report can never be removed or that a contributor is immune from legal consequences. Do not make a public record permanent by default. Qualified legal and security review is required for relevant jurisdictions before any launch.

## Relationship to Veritas Core and Aura Trust

Veritas Core concerns content-level evidence review; Aura Trust concerns contextual work relationships and experiences. Any future exchange would require specific authorization, a narrow purpose, source attribution, and visible limitations. A Veritas finding about a document or media item must not become an automatic reputation judgment about the person or business mentioned. Laurel has no current technical connection to either system and no ATP calculation.

## Static prototype limits

`profile.html` has a local selector with explicitly chosen fictional presets for man, woman, non-binary, institution/entity, and neutral/not specified. The sample identity type is never inferred from a name or appearance. The displayed count equals the number of fixed mock Laurels; the distribution and decorative leaves reflect their fictional positive/neutral/negative labels. This is a visual demonstration only: no score, thresholds, or ATP are calculated. `laurel.html` and the profile contain invented examples only. There are no identity checks, accounts, report or response forms, anonymous-submission mechanism, permanent public record, evidence verification, moderation team, appeals channel, or production safeguards. Do not enter real names, allegations, contact details, identity documents, or work records.

## Open decisions

1. Define the precise legal, privacy, safety, and moderation model before collecting any report.
2. Resolve how corrections, mistaken identity, appeals, and lawful removal work for unclaimed profiles.
3. Determine whether pseudonymous public attribution is feasible without promising anonymity.
4. Keep Laurel and Aura Trust outside C-12's FOSS tools while retaining them as C-12 products. Define any usage and licensing terms separately; no license or exclusive-use rights are selected in this prototype.
5. Decide whether and how any profile representation type is optional, user-selected, and minimized in a real service; do not infer gender or identity from appearance or names.
