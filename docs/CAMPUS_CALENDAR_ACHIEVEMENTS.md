# Campus Calendar & Achievement Hall · 0.5.1

## Campus Calendar

The calendar is a month-view planner tied to the game's academic month, not a real university's official calendar. Month 1 defaults to August 2027; the start date advances by one real calendar month for each game turn.

### Event sources

- **Academic:** term registration, add/drop, midterm period, project checkpoint, finals and grade release.
- **Course:** assignment checkpoint, project milestone and final assessment reminders for enrolled courses.
- **Research:** faculty seminars, research showcases and active RA progress check-ins.
- **Teaching:** active TA / Grader progress check-ins.
- **Career:** career fairs and alumni networking evenings.
- **Campus:** cohort events and joined-club meetups.
- **Finance / Personal:** recurring rent review, monthly reflection and player-created items.

Generated reminders are scheduling aids. They do not claim to be real institution deadlines and do not automatically change GPA. Course grades and employment results remain controlled by their existing systems.

### Personal events and tasks

Players can add a personal task or a personal event with a title, academic month, day, category and note. A task can be completed before its due month; completion costs 1 AP. Personal events can be marked attended in their scheduled month and cost 1 AP. Tasks left incomplete at the end of their due month become `missed`; reminders simply become `past`.

The calendar is deterministic and idempotent: opening or refreshing a month does not create duplicate events. Cohort event attendance and club attendance are mirrored into the calendar. Existing saves are initialized lazily and keep their previous game data.

### Calendar achievement evidence

The calendar records tasks created/completed, on-time completions, missed tasks, events attended, seminar attendance, active months and perfect task months. These evidence metrics feed the calendar-related achievements. A “perfect month” requires at least one personal task due in that month and every such task completed by month close.

## Achievement Hall

The ledger is version 2 and separates two concepts:

- **Permanent collection (`unlocked`):** one record per achievement ID across the player's account. Permanent Achievement Points are awarded only on the first-ever unlock.
- **Per-run records (`runUnlocks`):** one record per achievement ID per run. Run-scoped achievements can be earned again in a new run and appear in that run's history, without farming permanent points.

Account-scoped achievements evaluate account-level evidence such as completed degree runs and distinct programs. Run-scoped achievements evaluate the active run's evidence. The UI distinguishes “earned this run”, “earned in another run”, and “not yet earned”.

The Achievement Hall supports category filtering, search, sorting by progress / points / name, hidden achievements, recent unlocks, and JSON export/import. The import path merges by achievement ID, run key, run ID and quest key to avoid duplicates. Version-1 archives are migrated to version 2.

Achievement rewards are cosmetic only. They do not modify GPA, skill levels, RA/TA selection, Predoc/PhD admissions, or industry recruiting.

## Test coverage

`npm test` includes dedicated tests for:

- run-scoped achievement repeatability across runs;
- one-time permanent point awards;
- account-scoped achievement idempotence;
- v1 Achievement Hall migration;
- academic month mapping and term milestones;
- calendar sync idempotence;
- personal task early completion, missed tasks and perfect-month accounting;
- cohort event attendance mirroring;
- calendar achievement evidence;
- calendar UI rendering and personal item persistence;
- standalone HTML bundling of the calendar engine.


## Version 0.5.2 additions

- Events are exported as all-day entries using the academic calendar's real Gregorian date mapping.
- Achievement Hall now displays permanent collection progress for each achievement category.


## MSIM 1.0 Quest Engine

- Quest 前置条件、专业适用范围、开放月份和建议期限。
- 每局最多3个 active quests；放弃与过期分别归档。
- 多条件 all/any 目标；可视化条件进度。
- Campaign 阶段自动推进、完成归档和重玩策略。
- 随机任务只从当前 eligible pool 抽取。
- Quest Points 为周目记录，不影响学术或招聘数值。
- Campus Calendar 不再提供 iCalendar 导出，保持为游戏内规划工具。
