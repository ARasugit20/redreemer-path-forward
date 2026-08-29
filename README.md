# Redreemer Path Forward

Hackathon **marketing site and caseworker-console prototype** for an SMS-based financial independence concept. Built with **Vite + React + TypeScript + shadcn/ui**.

**Award:** State Farm Financial Wellness track winner, [Innovation Hacks 2.0](https://innovation-hacks-2.devpost.com/) (ASU, April 2026). The award reflects the project concept and pitch; **this repository does not implement the full product described in hackathon materials.**

---

## What this repo actually is

| Claim | Evidence in this repo |
|-------|------------------------|
| Vite + React + TypeScript frontend | [`package.json`](package.json) — scripts `dev`, `build`; dependencies `react`, `vite` |
| shadcn/ui component library | [`src/components/ui/`](src/components/ui/) — Radix-based primitives; [`components.json`](components.json) |
| Marketing landing page | [`src/pages/Index.tsx`](src/pages/Index.tsx) composes landing sections from [`src/components/landing/`](src/components/landing/) |
| Caseworker dashboard route | [`src/App.tsx`](src/App.tsx) — `Route path="/dashboard"` → [`src/pages/Dashboard.tsx`](src/pages/Dashboard.tsx) |
| Mock client data only | [`src/pages/Dashboard.tsx`](src/pages/Dashboard.tsx) — `MOCK_CLIENTS` (Marcus, James, Darnell, Alex) with hardcoded phone numbers and transcripts |
| SMS send UI not wired | [`src/pages/Dashboard.tsx`](src/pages/Dashboard.tsx) lines 278–282 — message `<input>` and **Send** `<button>` have **no `onClick` handler and no `fetch` call** |
| Hackathon attribution in UI | [`src/components/landing/Footer.tsx`](src/components/landing/Footer.tsx) — "Built at InnovationHacks 2026" |

There is **no** `server/`, `api/`, `supabase/`, Twilio SDK, or Gemini client in [`package.json`](package.json).

---

## Live demo (PARTIAL)

**[redreemer.vercel.app](https://redreemer.vercel.app)** currently resolves and shows a mock caseworker UI (verified reachable).

**Boundary:** This repository contains **no** [`vercel.json`](.) or deployment config. The live URL may be deployed from a **sibling codebase**, not necessarily commits on `main` here. Treat it as a **UI concept demo** with mock data — not proof of SMS, AI routing, or persistence in **this** repo.

On-page copy (e.g. "Real AI", testimonials, impact counters) reflects the **product vision**, not implemented backend behavior in this repository.

---

## Current scope

**Implemented in this repo:**

- Static/marketing landing page and dashboard **UI shell**
- Hardcoded demo clients, conversations, and analytics views
- Local dev/build tooling (Vite, Vitest config, ESLint)

**Not implemented in this repo:**

- Twilio or any SMS provider
- Database or persistence (no Supabase, no API routes)
- Gemini or other LLM integration
- Authentication (Auth0 or otherwise)
- Detection / routing pipeline (no "20-layer" or adversarial test suite)
- Outbound messaging from the dashboard Send button

---

## Roadmap / not yet built

A production version would need, at minimum:

1. **Messaging provider** — inbound/outbound SMS (e.g. Twilio) with webhook handling
2. **Persistence** — store clients, messages, and audit logs (e.g. Postgres/Supabase)
3. **Authentication** — caseworker access control and tenant isolation
4. **Routing / safety layer** — deterministic checks and/or model-assisted classification with logged eval evidence
5. **Wire UI to real data** — replace `MOCK_CLIENTS` with API reads/writes

None of the above is in scope for this repository as it exists today.

---

## Run locally

```bash
npm install
npm run dev      # Vite dev server (default port from Vite, often 5173)
npm run build    # production build → dist/
npm run preview  # preview production build
```

Open `/` for the landing page and `/dashboard` for the caseworker console prototype.

---

## Tests and automation

| File | What it actually is |
|------|---------------------|
| [`src/test/example.test.ts`](src/test/example.test.ts) | Single placeholder test: `expect(true).toBe(true)` — **not** product coverage |
| [`playwright.config.ts`](playwright.config.ts) | Wraps `lovable-agent-playwright-config` — **no** Playwright spec files in this repo |
| [`vitest.config.ts`](vitest.config.ts) | Vitest wired for `src/**/*.test.ts` — only the placeholder test above exists |

Do **not** describe this project as having meaningful automated test coverage.

---

## Known limitations

- All dashboard clients and messages are **fabricated** ([`src/pages/Dashboard.tsx`](src/pages/Dashboard.tsx)).
- Send Message is **non-functional** (no handler, no network).
- Landing testimonials and stats are **presentational**, not sourced from real users ([`src/components/landing/Testimonials.tsx`](src/components/landing/Testimonials.tsx), [`StatsBanner.tsx`](src/components/landing/StatsBanner.tsx)).
- Package name is generic Lovable scaffold: `vite_react_shadcn_ts` ([`package.json`](package.json)).
- Resume/profile claims about Twilio SMS, detection pipelines, or large adversarial test suites **do not apply to this repository** unless backed by a different repo with that code.

---

## License

No `LICENSE` file in this repository as of this README.
