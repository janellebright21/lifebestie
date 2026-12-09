# Project memory

## Product intent & audience

- Wellness/companion app ("Bolt"-generated, Vite + React + TypeScript) featuring an AI bestie character **Emma** (3D model viewer, chat, empathy poses like "body-empathetic", "body-proud"), workout tracking, daily planner, meal/grocery/budget suggestions, receipt scanning, and Stripe subscriptions.
- Workout feature is sensitive: existing options, labels, Emma assets, and progress tracking must remain untouched.

## Brand personality & voice

- Empathetic, supportive companion tone (pose names imply emotional states; "prepare-for-tomorrow", "besties" component naming).
- Emma character is central to brand identity; her assets are protected from changes.

## Visual design & UX direction

- 3D character rendering via `EmmaModelViewer.tsx` (React + 3D viewer); pose playback currently blends between discrete JSON pose targets (`body-empathetic.json`, etc.), which reads as cycling stills.
- Preview page already searches GLB animation clips by names like "idle" and "wave" — authored clips with those names would activate continuous playback without code changes.
- Preferred upgrade path: skeletal animation clips embedded in `Emma-Master.glb` (authored in Blender) with crossfading; fallback is procedural sinusoidal bone offsets (breath/sway) layered on pose targets.

## Decisions, constraints & rationale

- Keep preview private; nothing published or merged per user instruction.
- ESLint 9 flat config (`eslint.config.js`) added for React/TypeScript; lint pipeline now active.
- Minimal-fix policy honored: only lint errors fixed in `EmmaModelViewer.tsx` (empty catch blocks, ambiguous expression); 5 warnings left as-is; workout options/labels, Emma assets, progress tracking untouched.
- Secrets are managed in Supabase Edge Function secrets, never in code; values are never guessed or exposed.
- Baseline health at last run: typecheck passes, 91/91 tests pass, build succeeds (pre-existing large-bundle warnings only).
- Groq AI key already configured; Anthropic + Stripe are missing (7 secrets: `ANTHROPIC_API_KEY`, `AI_DAILY_LIMIT`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_MONTHLY_PRICE_ID`, `STRIPE_TRIAL_DAYS`, `APP_URL`).

## Open questions & assumptions

- Awaiting user-supplied values for the 7 missing secrets; without `AI_DAILY_LIMIT`, AI features may fall back to defaults or fail.
- Stripe integration blocked on webhook endpoint creation and monthly plan price ID.
- Does the user have (or plan to author) a GLB with `idle`/`wave` animation clips for continuous pose playback? If not, procedural motion stopgap may be requested.
- 5 remaining lint warnings (stale disable comments, one hook dependency note) — user may want these cleaned up later.