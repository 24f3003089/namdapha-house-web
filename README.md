# Namdapha House

The student house of the IIT Madras BS Degree Programme — public site plus a
staff-run operations portal.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Two data modes

The site picks a mode automatically at runtime:

| Mode | When | Data | Auth |
| --- | --- | --- | --- |
| **Demo** | no `NEXT_PUBLIC_FIREBASE_*` values | `localStorage`, seeded from `src/content/site.ts` | built-in demo Super Admin, no login |
| **Firebase** | keys present | Firestore | Firebase Auth (email/password + Google) |

Demo mode is the default checkout experience: every public page and every
dashboard screen works, and nothing leaves the browser. Add your Firebase keys
to `.env.local` to go live — see [docs/FIREBASE_SETUP.md](docs/FIREBASE_SETUP.md)
for project creation, rules deployment, the first Super Admin bootstrap and the
free-tier limits.

## Divisions

| Route | Division |
| --- | --- |
| `/` | Landing — House and Hub gateways only |
| `/the-house` | Division 1 — lore, pillars, council |
| `/the-legacy` | Division 2 — council timeline, regions, hall of fame |
| `/the-arena` | Division 3 — events, domains, leaderboard |
| `/the-hub` | Division 4 — grade predictor, vault, certificate check, community |
| `/verify` | Public certificate lookup |
| `/login`, `/account` | Member sign-in and profile |
| `/admin` | Central dashboard (staff only) |

## Dashboard

`/admin` covers content, council, domains, events, results, points (CSV import
with a validation report), the resource library, certificates, the email
drafter, community moderation, people & roles, and the audit log.

Three staff roles, enforced in the UI *and* in `firestore.rules`:

- **Super Admin** — everything, including roles, settings and audit logs
- **Web Admin** — all divisions, but cannot change roles
- **Domain Moderator** — events, results, points, certificates, email and
  moderation inside their assigned domains only

Public leaderboards are computed from verified activity records; the student
registry (with contact details) stays staff-only.

## Design

Warm tactile system: sand paper, forest ink, ochre accents, 2px borders, hard
shadows, Instrument Serif + JetBrains Mono + Caveat. Motion respects
`prefers-reduced-motion`, and every route passes axe with zero violations at
desktop and mobile widths.
