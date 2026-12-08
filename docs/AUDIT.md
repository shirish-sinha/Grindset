# Grindset: Project Audit

Grindset · v0.3 · 8 Dec 2026 · Source of truth for you, me and Antigravity

## 1. How to use this audit

Items in this document are tagged:

- **[YOU]** — you said it. This is a requirement.
- **[PROPOSED]** — my suggestion. Not a requirement until you approve it.
- **[VERIFY]** — I'm not certain. Check an official source before relying on it.

**Stop-me rule:** if I, or Antigravity's agent, state something that isn't in this document or can't be traced to a source, say **Audit check** and ask: which tag is that, and where does it come from? Anything untagged and unsourced is a guess.

Save this file in your project (for example `docs/AUDIT.md`) and keep it updated. Changes go in the decision log at the end.

## 2. Requirements register (what you asked for)

| ID | Requirement | Tag |
|---|---|---|
| R1 | Login and signup pages | [YOU] |
| R2 | Database that stores user data | [YOU] |
| R3 | Home page that summarises progress like a game progress indicator | [YOU] |
| R4 | Tasks tab | [YOU] |
| R5 | Projects tab | [YOU] |
| R6 | Focus (Pomodoro) tab | [YOU] |
| R7 | Fitness tab: tracks progress for lifting or bodyweight training, over time | [YOU] |
| R8 | Level-up system, deliberately slow: about 2 years to reach level 100 (max) | [YOU] |
| R9 | Your chosen colour theme (see section 5) | [YOU] |
| R10 | Animated, but not overwhelming; readable, no too-much-information screens | [YOU] |
| R11 | AI integration (parked for now): does tasks for the user across the app, checks progress, helps with fitness, plus “some other features” | [YOU] |
| R12 | User-picked reward they can treat themselves with after completing a task (a free-text label the user writes) | [YOU] |
| R13 | Built in Antigravity, with Claude helping on prompting and staying on track | [YOU] |

**Note:** you said the AI's extra features aren't decided yet. Current direction: automate tasks, track progress, and give tips when asked. Anything beyond that is not a requirement until you list it.

## 3. What I found when analysing the project

1. **Scope is large.** Five major areas plus AI is a lot for one build. Build in phases (section 10) so you always have a working app, and add AI last because it depends on everything else. [PROPOSED]
2. **Platform is decided.** Responsive web app first, runnable on mobile later. [YOU]
3. **“AI does tasks for the user” is the riskiest requirement.** It needs rules about what the AI may change and when the user must confirm (section 8). [PROPOSED]
4. **Login security.** Use a managed auth service rather than writing password handling yourself. API keys must never sit in frontend code. [PROPOSED]
5. **Sensitive data.** Goals, habits and fitness logs are personal. Don't ask for or store a diagnosis, and include a delete-my-data option. [PROPOSED]
6. **Slow levelling can kill motivation.** If level 2 takes weeks, people quit. The curve in section 6 is fast early and slow late. [PROPOSED]
7. **Streak punishment.** Streaks that reset to zero often cause shame and abandonment. Missed days should cost nothing. [PROPOSED]
8. **Timers in background tabs.** Browsers can slow down timers in tabs the user isn't looking at, so a Pomodoro that counts ticks will drift. Store an end timestamp and compute remaining time from the clock. [VERIFY with a quick test in your target browsers]
9. **“Progress” on Home is undefined.** Which numbers does it show? Section 5 proposes a small set. [PROPOSED]
10. **Not a medical product.** The app is a productivity aid. Don't claim it treats ADHD, autism or any condition. [PROPOSED]
11. **Users can be under 18.** Children's data has stricter rules in many countries, and India's Digital Personal Data Protection Act 2023 has specific rules on it, including parental consent. I'm not a lawyer, so check the current rules before sharing the link widely. See D9. [VERIFY]

## 4. Decisions

| ID | Decision | Answer | Tag |
|---|---|---|---|
| D1 | Platform | Responsive web app first, runnable on mobile later | [YOU] |
| D2 | Tech stack | Approved: React (built with Vite) + Tailwind CSS + Supabase for database and login (section 9) | [YOU] |
| D3 | AI provider and budget | Parked with the AI phase. Free when it returns; code stays provider-agnostic (section 8) | [YOU] |
| D4 | App name | Grindset | [YOU] |
| D5 | Users | You and your classmates first; other users later; users can be under 18 | [YOU] |
| D6 | The AI's other features | Parked. Direction when it returns: automate tasks, track progress, give tips when asked | [YOU] |
| D7 | Hosting | You deploy it and share a link with classmates (section 9) | [YOU] |
| D8 | Rewards | A free-text label the user writes for themselves | [YOU] |
| D9 | Under-18 users | Approved: ask for an age range at signup (under 18 / 18+). Collect only what the app needs. No ads or third-party tracking. Add a parental-consent step for under-18 accounts if the law requires it (check first). No weight-loss or calorie targets for under-18s in the fitness tab. | [YOU] |
| D10 | Deadline | None. Personal project | [YOU] |
| D11 | Repository | Public on GitHub, so secrets are never committed (section 9) | [YOU] |

## 5. Design system

Colours read from your screenshot:

| Hex | RGB | Proposed role |
|---|---|---|
| #290044 | 41, 0, 68 | Page background |
| #500071 | 80, 0, 113 | Cards, panels, primary buttons |
| #8A2A78 | 138, 42, 120 | Accent: progress fills, XP bar, highlights |
| #EEE3B0 | 238, 227, 176 | Text, icons, key highlights |

**Contrast (my own calculation, approximate. Verify with a contrast checker):**

- Cream #EEE3B0 on #290044: about 13.8:1. Passes comfortably.
- Cream on #500071: about 10.3:1. Passes.
- Cream on #8A2A78: about 6.0:1. Passes for normal text.
- #8A2A78 on #290044: about 2.3:1. **Fails** the 3:1 minimum for UI elements. Don't use magenta alone for text, thin icons or borders on the dark background. Use it as a fill with cream on top.
- #500071 on #290044: about 1.3:1. Cards will barely separate from the background, so add a subtle border or shadow.

You asked me to choose the extra colours. You approved these five, and each passes contrast on the dark background (my own calculation; verify with a checker). Never rely on colour alone: pair each status colour with an icon and a word. The keyboard focus ring reuses cream #EEE3B0. [YOU] approved 8 Dec 2026.

| Hex | Role | Contrast on #290044 | Contrast on #500071 |
|---|---|---|---|
| #7FD1A0 | Success (done, saved) | about 9.8:1 | about 7.3:1 |
| #F2B84B | Warning (careful, almost due) | about 10.0:1 | about 7.4:1 |
| #FF7A7A | Error (failed, destructive actions) | about 7.1:1 | about 5.3:1 |
| #B9A6C9 | Muted text (hints, secondary labels) | about 8.0:1 | about 5.9:1 |
| #8B5CA8 | Borders and dividers | about 3.6:1 | about 2.7:1 |

The border colour meets 3:1 only against the page background. On cards it is decoration, never the only way to tell something apart.

**Animation rules** [PROPOSED]

- Animate to give feedback (task done, XP gained, level up), not for decoration.
- Respect the operating system's reduced-motion setting, and add an in-app **Calm mode** switch.
- Nothing loops forever, flashes or auto-plays. Keep ordinary transitions short (roughly 200–500 ms).
- One animated thing at a time.

**Information-density rules** [PROPOSED]

- Home shows at most four things: level and XP bar, today's focus (max 3 tasks), one “next action” button, one small weekly summary.
- One primary button per screen. Details sit behind a tap, not on the page.
- Short labels, generous spacing, consistent layout between tabs.

## 6. Level system spec

All numbers here are **[PROPOSED] starting values to tune**, not facts.

**Formula:** total XP needed to reach level L = 74 × (L − 1)^1.5

| Level | Total XP | Days at ~100 XP/day |
|---|---|---|
| 2 | 74 | about 1 |
| 5 | 593 | about 6 |
| 10 | 2,001 | about 20 |
| 25 | 8,714 | about 87 |
| 50 | 25,420 | about 254 (~8 months) |
| 75 | 47,170 | about 472 (~15 months) |
| 100 | 72,890 | about 729 (~2 years) |

- **Daily XP cap of 150** stops anyone speed-running. The fastest possible path to level 100 is then about 486 days (~16 months). Typical users take about 2 years, and casual users longer.
- **Example XP values** (tune after real use): small task 5, medium task 15, large task 30, finished 25-minute focus session 10, logged workout 40, project milestone 50. A decent day lands around 100 XP.
- **XP ledger:** store every XP award as its own row (what, when, how much) and calculate the level from the total. Then you can change the curve later without breaking anyone's account.
- **Rules:** XP is never taken away. No streak resets. XP is awarded only on completion, with diminishing returns on lots of tiny tasks (so nobody farms XP). The level-up celebration is short and skippable.
- **One function** calculates levels and has unit tests. No other file may contain the formula.

## 7. Fitness tab spec

R7 only says “tracks progress based on lifting or bodyweight.” The details below are [PROPOSED].

- Each workout is tagged **Lifting** or **Bodyweight**.
- **Lifting** logs exercise, sets, reps and weight. Track volume (sets × reps × weight), personal records, and estimated one-rep max using the Epley formula: weight × (1 + reps ÷ 30). It's a rough estimate and gets less accurate above about 10 reps.
- **Bodyweight** logs exercise, sets, reps (or hold time) and variation (for example, knee push-ups → push-ups). Track total reps, best set and progression.
- **Over time:** one simple line chart per exercise plus a weekly consistency view. Show one chart at a time.
- Kilograms/pounds setting.
- **AI limits:** general training guidance based on what the user logged. No medical advice, no injury diagnosis (point to a professional), no extreme diets or crash goals.

## 8. AI integration rules (parked for now)

1. **AI calls run on the server only.** API keys never appear in frontend code or in git.
2. **The AI acts through a fixed list of tools**, not free-form database access. Starter list: create task, edit task, complete task, break a task into small steps, start a focus session, log a workout, read progress summary. [PROPOSED]
3. **The AI never states a progress number it didn't get from a tool call.** No guessing, no remembering.
4. **Confirm before changing things.** The AI proposes; the user taps confirm, especially for deleting or bulk edits.
5. **The AI can't award XP.** XP comes only from the same code path as manual completion.
6. **Log every AI action** so the user can see what it did.
7. **Rate limit and cost cap** per user. [VERIFY provider pricing and limits]
8. **Tone:** short, kind, concrete. No shame. Prefer a tiny first step over a big plan.
9. **Not therapy, not medical advice.** No diagnosing.

**AI provider (D3):** undecided, and you want a free option for now. Phases 0–6 need no AI, so the choice can wait until Phase 7. Put the AI call behind one small function so the provider can be swapped later. Free tiers change often and usually have usage limits and their own rules on how your data is used, so read the current terms before choosing, especially because users' goals and fitness logs are personal. [VERIFY]

## 9. Suggested architecture (one reasonable option, decision D2)

- **Front end:** React-based web app, Tailwind CSS for the colour tokens, plain CSS or an animation library for motion. [PROPOSED]
- **Back end, database and login:** Supabase (hosted Postgres with built-in login and row-level security, so each user can only read their own rows). [PROPOSED] [VERIFY current free-tier limits and docs]
- **AI:** server-side function that calls the provider and runs the tools in section 8.
- **Starter tables:** profiles, tasks, projects, rewards, focus_sessions, workouts, exercise_sets, xp_events, ai_action_log.
- **Rule:** every table has a user_id and a row-level security policy. Test with two accounts and confirm neither can see the other's data.

**Hosting (D7):** deploy a first version in Phase 1, not at the end, so problems with login redirects and secret keys show up early. Secret keys go in the host's environment settings, never in the code. Pick a host with a free tier and check its current limits first. [VERIFY]

**Keys and env files (public repo, D11):** the repo is public, so anything committed, even in an old commit, is visible to everyone. Secrets live only in env files that `.gitignore` excludes (`.env` and `.env.*`; only `.env.example` is allowed in git). Vite sends variables whose names start with `VITE_` to the browser, so only public values may use that prefix. Supabase's public key (called anon or publishable) is designed for the browser and is protected by row-level security. The service-role key must never go in frontend code or in a `VITE_` variable. [VERIFY in the Vite and Supabase docs]

## 10. Build phases

Each phase ends with a working app and a git commit.

| Phase | Build | Done means |
|---|---|---|
| 0 | Project setup, colour tokens in one file, layout shell with empty tabs, this audit saved in the repo | App runs; palette defined in one place. Done 8 Dec 2026. |
| 1 | Signup, login, logout, database, profile row, first deploy to a shared link (R1, R2) | Two test users can't see each other's data, and the deployed link works for someone else |
| 2 | Tasks and rewards (R4, R12) | Create, edit, complete tasks; attach a reward; reward shows on completion |
| 3 | XP, levels and Home (R3, R8) | Level function has passing tests; Home shows the four items from section 5 |
| 4 | Projects (R5) | Tasks can belong to a project; progress rolls up |
| 5 | Focus timer (R6) | Timer survives a refresh and a background tab; finished sessions award XP |
| 6 | Fitness (R7) | Log both workout types; charts show change over time |
| 7 | AI assistant (R11), parked for now | Every tool works, confirmations appear, no keys in frontend |
| 8 | Polish (R10) | Calm mode, reduced motion, contrast check, empty states, tested with a few real users |

## 11. Hallucination red flags

**Challenge me when I:**

- give a version number, config path, price, limit or Antigravity feature without a source link
- add a feature that doesn't map to R1–R13
- say something works without having run it
- give numbers (XP, contrast, days) without showing the calculation
- change the palette or level formula without asking

**Challenge Antigravity's agent when it:**

- imports a package or function that you can't find in the official docs or package registry
- uses fake or hard-coded data and calls the feature done
- puts a key or secret in frontend code
- skips the per-user data rules
- edits files unrelated to the task
- says tests pass without showing the output

**Phrases to use:** “Audit check: what's the source?” · “Which requirement ID is this?” · “Run it and show me the output.” · “Show me where that's in the audit.”

**Habits that catch problems early:** run the app after every prompt, read the list of changed files, commit after each working step, and give one feature per prompt.

## 12. Antigravity prompting guide

I haven't verified Antigravity's current interface, so check its own docs for where it keeps persistent project rules and whether it has a planning mode. [VERIFY] Until you know, save this audit in the repo and tell the agent to read it first.

**Master prompt (paste at the start of a session):**

```
You are helping me build a web app that helps neurodivergent people set goals and finish tasks. I am a first-semester student, so keep code simple and explain choices briefly.

First read docs/AUDIT.md. It is the source of truth.

Rules:
1. Only build what is in the requirements register (R1-R13) and the current phase. If you think something extra is needed, ask me first.
2. Do not invent packages, APIs or config. If you are unsure something exists, check the official docs and give me the link.
3. Never put secrets or API keys in frontend code.
4. Use only the colour tokens from the design system section. Do not add colours without asking.
5. Work on one feature at a time. After each change tell me which files changed, how to run it, and how to test it. Never say something works unless you ran it.
6. If a requirement is unclear, ask me one question instead of guessing.
7. Prefer simple code over clever code.
```

**Phase prompt template:**

```
Phase: [number and name]
Goal: [one sentence]
Requirements: [R-IDs]
Do: [short list]
Do not: [short list]
Done when: [checks from section 10]
After finishing: list changed files, how I run it, and anything you could not verify.
```

**Example (Phase 1):**

```
Phase: 1 Auth and database
Goal: users can sign up, log in and log out, and only see their own data.
Requirements: R1, R2
Do: set up signup, login, logout; create a profiles table linked to the user; add per-user access rules.
Do not: build tasks, XP or AI yet; store passwords yourself.
Done when: two test accounts cannot see each other's rows.
After finishing: list changed files, how I run it, and anything you could not verify.
```

## 13. Open questions

1. Which hosting service do you want for the Phase 1 deploy? (I'll compare options when we get there.)
2. With AI parked, is there anything in the requirements register you want to add, change or drop?

## 14. Decision log

| Date | Decision | By |
|---|---|---|
| 7 Dec 2026 | Audit v0.1 drafted. Requirements R1–R13 recorded from your message. Palette recorded from your screenshot. All [PROPOSED] items await your approval. | Claude |
| 8 Dec 2026 | D1–D6 answered: responsive web app first, mobile later; stack left to Claude (React + Supabase proposed); AI provider undecided, free for now; name Grindset; initial users you and classmates; AI's extra features undecided. | You |
| 8 Dec 2026 | Classmates reach the app through a shared link you deploy (D7); rewards are a free-text label (D8). Deadline still unclear. | You |
| 8 Dec 2026 | Users can be under 18 (D9 proposed). AI parked until later. No deadline (D10). Extra colours delegated to Claude (section 5). Stack narrowed to React with Vite, Tailwind and Supabase (D2). | You / Claude |
| 8 Dec 2026 | D2, the five extra colours and the under-18 rules (D9) approved. Repository is public (D11). Phase 0 complete: visual checks passed, all nine colours match section 5, .env files now ignored by git. | You / Claude |
