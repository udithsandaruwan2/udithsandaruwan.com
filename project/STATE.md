---
project: "udithsandaruwan.me"
phase: 0-intake
phase_name: "Intake"
status: awaiting-approval
updated: "2026-12-19"
owner: "Udith Sandaruwan"
gates:
  G0: pending
  G1: pending
  G2: pending
  G3: pending
  G4: pending
  G5: pending
  G6: pending
next_action: "Human: review project/00-brief.md and project/01-discovery.md, then approve G0 and G1 or request changes."
---

# Project state

> Single source of truth for **where we are**. Agents read this first. Keep it under one screen.

## Current focus

G0 and G1 drafts are ready and proposed together. No product code until G4 is approved.

## Gate log

| Gate | Status | Date | Approved by | Notes |
|---|---|---|---|---|
| G0 Brief | pending | | | Proposed 2026-12-19 |
| G1 Discovery | pending | | | Proposed 2026-12-19 |
| G2 Product | pending | | | |
| G3 Architecture | pending | | | |
| G4 Plan / build | pending | | | |
| G5 Merge | pending | | | |
| G6 Release | pending | | | |

## Blockers

- none

## Recent decisions

| Date | Decision | ADR |
|---|---|---|
| 2026-12-20 | Owner approved replacing the live site with the new portfolio and pushing `main`. It moved from `portfolio-v2/` to the repo root; the old site and its demo login, register and dashboard pages were removed (last version: `6e374b9`) | — |
| 2026-12-20 | Owner approved promoting `portfolio-v2/` through the frontend track to `main`, ahead of G4 | — |
| 2026-12-20 | Owner requested a second portfolio design directly, ahead of G4. It lives in `portfolio-v2/` (port 5180); the live site at the repo root is unchanged and nothing is deployed | — |
| 2026-12-19 | Owner requested content updates and small refinements directly, ahead of G4, and approved release to `main` | — |
| 2026-12-19 | DevOpt 1.5.0 added to the existing site; site stays at the repo root | — |

## Next action

See `next_action` in the frontmatter. Update both together when the action changes.

## Links

- Brief: `00-brief.md`
- Discovery: `01-discovery.md`
- PRD: `02-prd.md`
- Catalog: `02-product-catalog.md`
- Plan: `05-plan.md`
- Specs: `06-specs/`
- Handoffs: `handoffs/`

## Rules for updating this file

- Update at every phase change, gate approval, blocker, and handoff.
- Keep the body short; detail belongs in the artifact.
- The YAML frontmatter is machine-readable; keep keys stable.
- Never mark a gate `approved` without human approval.
