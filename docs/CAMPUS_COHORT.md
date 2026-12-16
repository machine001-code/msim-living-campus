# Campus & Cohort System — Prototype 0.4.0

## Design intent

The campus should feel like a small, changing community rather than a static list of buttons. Each run gets a deterministic set of classmates and alumni tied to the selected BSIM campus, program family, and run seed. Their identities and avatars remain stable within that save.

## Generated population

- 12 current graduate classmates from a 24-person template pool.
- 4 alumni contacts from an 8-person template pool.
- Up to 8 campus clubs, filtered by program-family relevance and open-to-all clubs.
- 8 event templates; one or more events are made available as the calendar advances.

The people and organizations are fictional game entities. Their monthly career milestones are seeded simulations, not real campus news.

## Relationship model

Every peer and alumnus has independent values:

- Familiarity: how well the player knows the person.
- Trust: whether the person trusts the player's reliability.
- Friendship: personal closeness.
- Respect: professional or academic respect.
- Collaboration: willingness and ability to work together.
- Interactions and last interaction month: relationship history and light decay input.

A high familiarity score alone does not automatically create trust or a strong recommendation.

## Player actions

| Action | AP | Main effect |
|---|---:|---|
| Coffee Chat | 1 | Familiarity, trust, network; alumni contacts become discoverable |
| Offer Help | 1 | Trust and friendship |
| Study Group | 1 | Requires an in-progress course; improves course mastery and collaboration |
| Collaborate | 2 | Advances a multi-session peer project; completed work enters the portfolio |
| Join Club | 1 | Maximum two active memberships |
| Attend Club Event | 1 | Once per club per month; builds contribution and network |
| Run for Officer | 1 | Requires three club-event contributions |
| Attend Campus Event | 1 | Applies event-specific network, skill, preparation and wellbeing effects |
| Ask Alumni Referral | 1 | Requires familiarity ≥18 and trust ≥8; one referral per alumnus |

A matching alumni referral adds a limited +8 application-fit bonus to one industry application in the alumnus's sector. It does not guarantee an interview or offer. The referral is consumed only when a matching application is submitted.

## Autonomous monthly simulation

When the player advances a month:

1. Classmates may reach a milestone such as an RA role, internship, club leadership or job interview.
2. A new campus event may be scheduled if the event board is running low.
3. Old, unused event listings expire after a limited window.
4. Relationships may lose a small amount of familiarity after long inactivity.
5. A campus-feed entry records the monthly transition.

The saved run RNG is used so the same save can be reproduced during debugging.

## Evidence and meta progression

Cohort metrics feed into campus quests, Achievement Hall and Achievement Hunt:

- peer contacts and stable peer friendships;
- study-group sessions;
- club memberships, events and leadership;
- distinct alumni contacts and referrals;
- unique campus connections;
- completed collaborative outputs;
- attended campus events.

Achievements and Quest Points are meta rewards only. They do not directly increase GPA, hiring odds, PhD admissions odds or graduation score.

## Known scope limits

Prototype 0.4.0 does not yet include roommate assignment, housing conflicts, a full weekly class timetable, free-form NPC dialogue, detailed club budgets, student-government elections, or a multi-year alumni world. These are future expansions, not implied current features.
