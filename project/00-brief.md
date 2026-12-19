# Project brief

> Phase 0 · Gate G0 · Draft for approval. **(assumed)** marks a default the owner has not confirmed.

## Identity

- **Project:** udithsandaruwan.me
- **Owner:** Udith Sandaruwan
- **Date:** 2026-12-19
- **One-liner:** Personal portfolio for Udith Sandaruwan, with a demo student dashboard (LMS) attached.

## Current state

An existing product, not a new build, live at https://udithsandaruwan.com on Netlify. React 19 + Vite + Tailwind single-page site at the repo root, no backend. The portfolio is real content; login, registration and the dashboard run on mock data.

## Problem

**(assumed)** Recruiters, clients and students need a quick, credible way to see Udith's work and make contact. The site does this today, but the unfinished LMS demo and several defects (see `01-discovery.md`) weaken that credibility.

## Outcome

**(assumed)** A visitor can review the work and send a message without hitting anything broken or fake. Metric: contact messages per month. Baseline: TBD (no analytics in the repo). Target: TBD.

## Users

| Segment | Job to be done | Current workaround |
|---|---|---|
| Recruiters and clients **(assumed)** | Judge skills and experience, then get in touch | LinkedIn, GitHub, CV link |
| Students | Access learning material, leave feedback | TBD; the dashboard only shows sample data |

## Scope

**In scope for v1 (assumed)**
- Keep the existing portfolio pages and content
- Fix the verified defects listed in `01-discovery.md`

**Out of scope (assumed)**
- A real LMS (accounts, file storage, progress), because no student demand is evidenced yet
- A Django backend, because nothing in v1 needs one
- Moving the site to `apps/web`, because it changes deployment for no visitor benefit

## Constraints

- Deadline: none stated
- Budget: none stated
- Stack: React + Vite + Netlify. Django + DRF is the default **if** a backend is approved
- Git: promotion tracks (`dev/*` → `prod/*` → `main`)
- Compliance: TBD. The contact form collects names and emails
- Team: one owner plus AI agents

## Success and stop conditions

- **Success:** TBD, blocked on a baseline for contact messages
- **Guardrail:** existing pages keep working on desktop and mobile
- **Stop if:** TBD by owner

## Riskiest assumption

The portfolio matters more than the LMS right now. Confidence: medium. Impact if wrong: high, because a real LMS needs a backend and a different plan.

## Decision

- [ ] Proceed to discovery
- [ ] Pivot
- [ ] Stop

**Approved by:** pending
