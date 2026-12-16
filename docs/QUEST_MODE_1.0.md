# MSIM 1.0 — Quest Mode

## Design contract

Quest Mode is a run-scoped challenge system. It complements Full Journey and does not replace degree requirements or career eligibility rules.

### Quest lifecycle

`Available → Active → Completed | Abandoned | Expired`

- A run may hold at most three active quests.
- A quest can define `prerequisites` (completed quest IDs), `programs` (eligible program IDs), `availableFromMonth`, `availableUntilMonth`, `suggestedMonths`, `repeatable`, and `noDeadline`.
- Suggested duration creates a deadline from the acceptance month. It is a challenge window, not a hard academic deadline. A quest is expired only after its deadline month has passed and the objective remains incomplete.
- Abandoned and expired records remain in the current run history and do not award points.
- Completed quests record the run ID and completion month. Account Achievement Hall can separately record quest evidence.

### Objectives

A simple quest uses `metric` and `target`. Multi-condition quests use:

```json
{
  "logic": "all",
  "conditions": [
    {"metric": "researchMonths", "target": 3},
    {"metric": "strongReferences", "target": 1}
  ]
}
```

`logic: "any"` supports alternative routes. Progress is shown per condition; all conditions are evaluated against the current evidence metrics.

### Campaigns

- One active Campaign per run.
- Campaign stages advance in order and use the same `all` / `any` condition model.
- Completed Campaigns are archived with stage history and completion month.
- A Campaign may be replayed in the same run unless `oncePerRun: true` is set.
- Abandoned Campaigns are archived separately from completed Campaigns.

### Random draw

Random draw selects only currently eligible quests: not active, not completed (unless repeatable), prerequisites satisfied, program allowed, and availability window open. It avoids the immediately previous draw when another eligible quest exists.

### Scoring and balance

Quest Points are a run-level record. They do not modify GPA, course grades, RA/TA hiring, Predoc competitiveness, PhD admission, or the final degree multiplier. Quest completion can unlock achievements, but achievement rewards remain cosmetic / collection-only.

## Campus Calendar

Campus Calendar is an in-game planner for academic events, research milestones, applications, campus activities, and personal tasks. External `.ics` export was removed in 1.0 because the generated all-day dates did not provide enough value and could be misleading for a simulated academic timeline. Normal game-save JSON backup remains available.

## Regression coverage

`tests/quest-v1.cjs` checks prerequisites, duplicate acceptance, active capacity, deadline creation, expiry, abandonment, random eligibility, campaign stage advancement, campaign archive and replay. `npm test` also runs data validation, MFE → Finance Predoc, MEng → Finance RA → Predoc, calendar/achievement, integration, and standalone-build checks.
