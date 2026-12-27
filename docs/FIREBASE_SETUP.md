# Firebase setup — Namdapha House

The site has two modes and picks one automatically:

| Mode | When | Data | Auth |
| --- | --- | --- | --- |
| **Demo** | no `NEXT_PUBLIC_FIREBASE_*` keys | `localStorage` (seeded from `src/content/site.ts`) | demo Super Admin profile, no login |
| **Firebase** | keys present | Firestore | Firebase Auth (email/password + Google) |

Demo mode exists so the whole portal — including every admin screen — can be
reviewed before a project is created. Demo data never leaves the browser.

---

## 1. Create the free project

1. Go to <https://console.firebase.google.com> → **Add project**.
2. Keep Google Analytics off (not needed) and finish.
3. **Build → Firestore Database → Create database** → *Production mode* →
   region `asia-south1` (Mumbai).
4. **Build → Authentication → Get started**.
   - Enable **Email/Password**.
   - Enable **Google** (optional) and set the support email.
   - Under **Settings → Authorized domains**, add `localhost` and your
     production domain (e.g. `namdapha.vercel.app`).
5. **Project settings → Your apps → Web (`</>`)** → register the app →
   copy the `firebaseConfig` values.

## 2. Point the site at it

```bash
cp .env.local.example .env.local
```

Fill in all six values:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=namdapha.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=namdapha
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=namdapha.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

Restart `npm run dev`. The banner at the top of `/admin` changes from
“Demo mode” to your project id.

## 3. Deploy the security rules

The rules encode the three admin roles; do not skip this step.

```bash
npm i -g firebase-tools
firebase login
firebase use --add           # pick the project, alias it "default"
firebase deploy --only firestore:rules,firestore:indexes,storage
```

## 4. Create the first Super Admin

Firestore writes are role-gated, so the very first admin has to be created
outside the app. Two steps:

1. **Create the login** — Authentication → Users → *Add user*:
   email `you@example.com`, a password. Copy the **User UID**.
2. **Create the profile** — Firestore → *Start collection* `users` →
   document ID = the UID → fields:

   | Field | Type | Value |
   | --- | --- | --- |
   | `uid` | string | the same UID |
   | `email` | string | your email |
   | `name` | string | your name |
   | `role` | string | `super_admin` |
   | `domains` | array | *(empty)* |
   | `active` | boolean | `true` |
   | `createdAt` | string | `2026-10-25T09:00:00.000Z` |

Sign in at `/login`, then open `/admin`.

> Every later account can self-register at `/login` and arrives as a
> `student`. Promote them from **Admin → People**; only a Super Admin can
> change roles or domains.

### Roles at a glance

| Role | Can do |
| --- | --- |
| `super_admin` | everything, including roles, settings and audit logs |
| `web_admin` | content, council, domains, events, results, points, resources, certificates, email, moderation, people (not roles), audit |
| `moderator` | events, results, points, certificates, email and moderation **inside assigned domains only** |
| `student` | public pages + the Hub community |

## 5. Seed the starter content

In `/admin` (as Super Admin) press **Load starter data** on the overview page.
That writes the content, council, domains, events, students, activities,
resources, threads, certificates and email templates from
`src/lib/data/seed.ts` into Firestore. It is safe to run once; re-running
overwrites the same document ids.

## 6. Optional: local emulators

```bash
firebase emulators:start
```

Then add `NEXT_PUBLIC_FIREBASE_EMULATOR=1` to `.env.local` and use the
emulator config block already present in `src/lib/firebase/client.ts`.

## 7. Free-tier notes

- Firestore free tier: 50k reads / 20k writes / 20k deletes per day,
  1 GiB stored. The site subscribes to small collections only.
- Firebase Auth email/password and Google sign-in are free.
- Cloud Functions require the Blaze plan, so this build deliberately avoids
  them: certificates, email drafting, CSV validation and audit logging all run
  client-side under the rules above.
- Real email delivery is not wired to a provider. The drafter produces the
  message, opens your mail client (`mailto:` with BCC) and records the send in
  `emailLogs`. Add a provider key later if you want server-side sending.

## 8. Deploying

Vercel (recommended for Next.js):

1. Push the repo, import it in Vercel.
2. Add the same six `NEXT_PUBLIC_FIREBASE_*` variables.
3. Deploy, then add the Vercel domain to **Authentication → Authorized domains**.

Firebase Hosting also works with the Next.js web-framework experiment, but
Vercel is the shortest path for this app.
