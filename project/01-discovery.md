# Discovery note

> Phase 1 · Gate G1 · Draft for approval. Evidence comes from this repo and a local run on 2026-12-19. No user interviews or analytics exist yet.

## Problem

See `00-brief.md`. The audience problem is assumed; the defects below are verified.

## Evidence

| # | Source | Type | What it shows | Link |
|---|---|---|---|---|
| E1 | Local run | observation | Login is lost on page refresh: the user is saved but never restored | `src/context/AuthContext.jsx` |
| E2 | Code | observation | Any email and password is accepted; all LMS content is hard-coded | `src/context/AuthContext.jsx`, `src/pages/Dashboard.jsx` |
| E3 | Code | observation | No logout control, though a logout function exists | `src/components/Navbar.jsx` |
| E4 | Local run | observation | `/favicon.ico` is referenced but missing | `index.html` |
| E5 | Local run | observation | Contact form depends on Netlify Forms; it returns 404 on the dev server | `src/components/Contact.jsx` |
| E6 | `npm audit` | measurement | 23 advisories in total; production ones are React Router, high severity | `package.json` |
| E7 | `npm run lint` | measurement | 17 errors in `src`, mostly false "unused `motion`" reports | `eslint.config.js` |
| E8 | Code | observation | All 6 listed projects have an empty live demo link | `src/data/projects.js` |
| E10 | Live check | observation | udithsandaruwan.com serves the same bundle as a fresh build of `src`; the committed `dist/` is older | `dist/index.html` |
| E9 | Code | observation | 6 student testimonials praise teaching; none mention an LMS | `src/components/Testimonials.jsx` |

## Current alternatives

| Segment | Today | Pain | Switching cost |
|---|---|---|---|
| Recruiters and clients | LinkedIn, GitHub | TBD | none |
| Students | TBD | TBD | TBD |

## Users and jobs

| Segment | Job to be done | Trigger | Success |
|---|---|---|---|
| Recruiters and clients (assumed) | Assess fit and make contact | Hiring or project need | Message sent |
| Students | Get course material | A class | TBD |

## Assumptions

| # | Assumption | Confidence | Impact if wrong | Test | Result |
|---|---|---|---|---|---|
| A1 | Portfolio matters more than the LMS | medium | high | Ask the owner | pending |
| A2 | Students do not need an LMS from this site now | low | high | Ask 3-5 current students | pending |
| A3 | Contact messages arrive in production | medium | high | Owner sends one test message on the live site | pending |

## Constraints

- Frontend only; no tests or typecheck exist
- Netlify Forms ties the contact form to Netlify hosting

## Non-goals

- Same as "Out of scope" in `00-brief.md`

## Success metrics

- **Primary:** contact messages per month, baseline TBD → target TBD
- **Guardrail:** existing pages keep working on desktop and mobile

## Recommendation

- [x] Proceed (proposed): fix verified defects first, decide on the LMS after A1 and A2
- [ ] Pivot
- [ ] Stop

## Open questions

1. Is the LMS a real product goal or only a demo? Default: demo. Owner: Udith
2. How many contact messages arrive per month? Default: check Netlify Forms. Owner: Udith
3. Should login and the dashboard stay public while they are mock? Default: hide the links. Owner: Udith

**Approved by:** pending
