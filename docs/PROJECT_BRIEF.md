# Grindset — Project Brief

> Source of truth: [AUDIT.md](file:///c:/Users/lenovo/VS%20stuff/Personal%20Projects/Grindset/Grindset/docs/AUDIT.md)

## What Grindset Is & Who It Is For
Grindset is a responsive web app (mobile later) designed to help neurodivergent people set goals and finish tasks without overwhelming them. It is a productivity aid, not a medical or diagnostic tool. Built by a first-semester student in phases, it will be deployed via a shared link first for you and your classmates, and later for other users (including users under 18).

## Tabs & Features (Requirements R1–R13)
- **Auth & Data (R1, R2):** Signup, login, and logout backed by a database with per-user data isolation (row-level security) and a delete-my-data option (`UNSURE` on exact deletion flow).
- **Home (R3):** Game-like progress summary. Proposed to show at most four items: level/XP bar, today's focus (max 3 tasks), one "next action" button, and a small weekly summary (`UNSURE` — `[PROPOSED]`, awaiting approval).
- **Tasks (R4, R12):** Create, edit, and complete tasks, with an optional user-written free-text reward label shown on completion (`UNSURE` on extra task fields like due dates or subtasks).
- **Projects (R5):** Group tasks under projects with rolled-up progress (`UNSURE` on project fields and rollup rules).
- **Focus / Pomodoro (R6):** Focus timer that computes remaining time from a stored end timestamp so it survives page refreshes and background tabs (`UNSURE` — `[VERIFY]` in target browsers); finished sessions award XP.
- **Fitness (R7):** Tracks Lifting (sets, reps, weight, volume, PRs, estimated 1RM via Epley formula) and Bodyweight (sets, reps/hold time, variation, total reps, best set) workouts over time with one chart at a time and kg/lbs toggle (`UNSURE` — `[PROPOSED]`, awaiting approval).
- **Level-Up System (R8):** Deliberately slow progression (~2 years to level 100 max). Proposed curve `74 × (L − 1)^1.5`, 150 daily XP cap, append-only XP ledger, one tested level function (`UNSURE` — `[PROPOSED]`, awaiting approval).
- **Theme & UX (R9, R10):** Chosen purple/cream palette; animated for feedback only, calm and readable, low information density.
- **Process (R13):** Built in Antigravity with Claude helping on prompting and staying on track.

## Parked for Later
- **AI Assistant (R11, D3, D6):** Parked until Phase 7. Intended to automate tasks, track progress, and give tips/fitness guidance via fixed server-side tools with user confirmation, action logging, rate limits, and no direct XP awarding. Provider (free tier) and "some other features" are `UNSURE` / undecided.

## Proposed Stack & Hosting (`[PROPOSED]`, `UNSURE` until approved)
- **Frontend:** React (built with Vite) + Tailwind CSS + plain CSS or an animation library.
- **Backend / Database / Auth:** Supabase (hosted Postgres, built-in auth, row-level security).
- **Hosting (D7):** Free-tier host deployed from Phase 1 (`UNSURE` — specific host not yet chosen).

## Key Rules
- **No secrets in frontend code:** API keys and secrets live only on the server / host environment settings, never in frontend code or git.
- **Under-18 users (D5, D9):** Users can be under 18. Proposed rules: ask age range at signup (under 18 / 18+), collect minimal data, no ads/tracking, no weight-loss/calorie targets for under-18s, and check legal parental-consent rules (e.g., India's DPDP Act 2023) before sharing widely (`UNSURE` — D9 awaiting approval and legal `[VERIFY]`).
- **No streak punishment:** XP is never removed and missed days never reset streaks.
- **Calm, readable design:** Respect OS reduced-motion, provide an in-app **Calm mode** switch, no looping/flashing animations (200–500 ms), one primary button per screen, and never rely on colour alone.
- **Design System Colour Tokens:**
  - Core `[YOU]`: `#290044` (page background), `#500071` (cards/panels/primary buttons), `#8A2A78` (accent fills/XP bar — do not use alone for text/borders on `#290044`), `#EEE3B0` (text, icons, highlights, focus ring).
  - Proposed extras (`UNSURE` — `[PROPOSED]` & `[VERIFY]` contrast): `#7FD1A0` (success), `#F2B84B` (warning), `#FF7A7A` (error), `#B9A6C9` (muted text), `#8B5CA8` (borders/dividers).

## Build Phases
- **Phase 0:** Project setup, colour tokens in one file, layout shell with empty tabs, audit in repo.
- **Phase 1:** Signup, login, logout, database, profile row, RLS, first deploy to shared link (R1, R2).
- **Phase 2:** Tasks and free-text rewards (R4, R12).
- **Phase 3:** XP, levels (tested function), and Home summary (R3, R8).
- **Phase 4:** Projects and progress rollup (R5).
- **Phase 5:** Focus timer (refresh/background-safe) + XP (R6).
- **Phase 6:** Fitness tab (Lifting & Bodyweight) + charts (R7).
- **Phase 7:** AI assistant (parked) (R11).
- **Phase 8:** Polish — Calm mode, reduced motion, contrast check, empty states, user testing (R10).
