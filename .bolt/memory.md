# Project memory

## Product intent & audience

- BestieLife wellness/companion app (Vite + React + TypeScript) featuring an AI bestie character **Emma** (3D model viewer, chat, empathy poses), workout tracking, daily planner, Brain Dump thought-organizer, meal/grocery/budget suggestions, receipt scanning, and Stripe subscriptions.
- Workout feature is sensitive: existing options, labels, Emma assets, and progress tracking must remain untouched.

## Brand personality & voice

- Empathetic, supportive companion tone; Emma is central to brand identity and her assets are protected.
- Brain Dump guided flow exemplifies voice: warm, brief, nonjudgmental, practical with gentle personality — no clinical therapy language ("Okay, we'll untangle it together…").
- Named patterns like "besties", "prepare-for-tomorrow", "FloatingBestie" reinforce the persona.

## Visual design & UX direction

- 3D Emma via existing reusable `EmmaModelViewer` (props: `modelSrc`, `waveRequest`, `expression`, `activity`, `framing`, callbacks); flat seated Emma artwork is deprecated as a fallback except where legacy code retains it.
- Brain Dump modal embeds 3D Emma in a compact lavender panel in both board and writing views: beside content on wide screens, above on mobile.
- Board view now has a single Emma visual: `BrainDumpEmmaPanel` 3D panel plus a compact lavender speech/message card ("Put it all here. We can make sense of it together." with rotating supportive replies) — no second Emma illustration.
- Emma presentation conventions: wave once on first open, calm empathetic idle; expression shifts (empathetic-listening during guided mode, thinking while organizing); panels accept `typing` so Emma reacts to writing.
- Guided conversations show one question at a time with visible conversation turns; Continue/Skip/Back controls always available — never trap the user.
- Review-before-save pattern: grouped editable suggestion cards (Tasks, Groceries, Notes/Reminders, Feelings/Thoughts), each pre-selected only if savable; nothing saves until explicit "Save selected."

## Decisions, constraints & rationale

- Minimal-fix policy: only fix lint/type/test issues caused by current work; preserve pre-existing warnings.
- Brain Dump guided mode extends existing `emma-chat` Edge Function (`brain_dump` mode, Groq-backed) — no new APIs or secrets; existing frontend invocation/error handling reused.
- Guided + free writing share one combined draft (`combineGuideDraft`); mode switching never erases work.
- AI-unavailable path: friendly retry plus local keyword-based `fallbackOrganize` sorter so organizer is never a dead end.
- Notes/feelings are review-only — the save orchestrator centrally blocks writing them anywhere; keywords classifier matches line-start / "to <verb>" patterns to avoid false task classification.
- Brain Dump storage stays local to signed-in user via existing pattern; no new cloud tables for conversation text.
- Groq AI key configured; Anthropic + Stripe remain missing (7 secrets: `ANTHROPIC_API_KEY`, `AI_DAILY_LIMIT`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_MONTHLY_PRICE_ID`, `STRIPE_TRIAL_DAYS`, `APP_URL`).
- Keep preview private; nothing published or merged.
- Emma 3D upgrade path (from prior work): prefer skeletal animation clips embedded in `Emma-Master.glb` with crossfading; fallback procedural sinusoidal bone offsets. Preferred viewer clip names: "idle", "wave".

## Open questions & assumptions

- Awaiting user-supplied values for the 7 missing secrets.
- Stripe integration blocked on webhook endpoint creation and monthly plan price ID.
- 3D Emma panel in Brain Dump board + guided writing views visually verified in preview (Version 242); no further visual check pending there.
- 5 pre-existing lint warnings (stale disable comments, one hook dependency note) — user may want these cleaned up later.
- Does the user have (or plan to author) a GLB with `idle`/`wave` clips for continuous pose playback? Otherwise procedural motion stopgap may be requested.