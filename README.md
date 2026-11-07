# Smart Coaching

Marketing site for Smart Coaching, a football performance-analysis service.
Live at [smartcoachingglobal.com](https://www.smartcoachingglobal.com).

## What it does

A visitor lands on the gate at `/`, picks a region and then a role, and is sent
to the page written for that combination. Each page explains the analysis
service, shows proof, and ends in an enquiry form that reaches the right inbox.

### Six pages from one codebase

Region and role live in the URL rather than in React state, so a refresh keeps
you in place, the back button works, and any variant can be linked directly.

| | `player` | `pro` | `agency` |
|---|---|---|---|
| `uk` | `/uk/player` | `/uk/pro` | `/uk/agency` |
| `global` | `/global/player` | `/global/pro` | `/global/agency` |

All six are statically generated at build time from `app/[region]/[role]`.

### What a page contains

Sections render in this order. Two are conditional, so the six pages differ in
structure as well as copy:

1. **Hero** — headline, subheadline and the page's own artwork
2. **Core services** — what the service is, and four service cards
3. **Process** — the three-step analysis journey
4. **See the game differently** — five feature cards
5. **Quality of our work** — the Performance 360 add-on
6. **Individual 1-to-1 training** — *UK pages only*; delivery modules and the EBT triangle
7. **Trusted by elite players** — eight featured athletes, expanding to a 31-strong roster
8. **Player profiling & data evaluation** — *agency pages only*
9. **Who's behind it** — credentials
10. **Results** — case studies
11. **Book your analysis** — the enquiry form
12. **Let's talk** — closing CTA

Region and role are also switchable from the header without returning to the
gate, so a visitor who picked wrong isn't stuck.

### Copy and content

Per-page copy lives in `components/smart-coaching/content.ts`, one entry per
variant. Every field is optional and falls back to the component's own default,
so a variant overrides only what differs. Today that is the hero artwork and,
for the Global pages, the hero subheadline — everything else is shared.

### The enquiry form

`POST /api/enquiry` validates the submission in `lib/enquiry.ts`, then routes it
by region: UK enquiries go to one inbox and Global to another, each falling back
to a default if its address isn't configured. That means routing can be turned
on or rolled back one region at a time without disturbing the primary recipient.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend credential for sending |
| `ENQUIRY_FROM` | Sender address |
| `ENQUIRY_TO` | Default inbox, and the fallback for either region |
| `ENQUIRY_TO_UK` | Inbox for enquiries from `/uk` pages |
| `ENQUIRY_TO_GLOBAL` | Inbox for enquiries from `/global` pages |
| `ENQUIRY_CC` | Optional extra recipient, for testing |

Vercel bakes environment variables in at deploy time, so changing one requires a
redeploy before it takes effect.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; the authoritative check
```

The dev server binds to `0.0.0.0`, so it is reachable from a phone on the same
network at `http://<your-LAN-ip>:3000`. `localhost` on a phone means the phone.

### Verifying changes

The production build is the check that matters — dev can serve a page that the
build rejects. Two traps worth knowing:

- **Headless Chrome will not lay out below ~600px on this machine.** It renders
  wider and crops, which looks exactly like a mobile overflow bug. Use real
  device emulation for anything narrower.
- **Next caches optimised images by URL.** Replacing an image in place shows no
  change locally or in production; rename the file instead. That is why one
  asset is `uk-pro-v2.jpg`.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4
(CSS-first `@theme`) · Resend · deployed on Vercel.

## Repositories and deployment

This project pushes to two GitHub repos. They are kept identical by pushing to
both from one `origin`; nothing synchronises them on GitHub's side.

| | Repo | Role |
|---|---|---|
| Canonical | `Devliamwiseo/smartcoaching2` (private) | source of truth; `origin` fetches from here |
| Mirror | `Jmbazira/smartcoaching2` (private) | receives the same commits |

`origin` has one fetch URL (work) and **two push URLs** (work, then personal), so
a single `git push` writes to both. Each repo is also reachable on its own as
`work` and `personal` for pushing to one deliberately.

Setting any push URL on a remote means its fetch URL is no longer used for
pushing, so both push URLs have to be listed explicitly. Dropping one leaves the
other silently un-pushed.

### Vercel deploys from the MIRROR, not the canonical repo

The Vercel project `smartcoaching2` is git-linked to **`Jmbazira/smartcoaching2`**
(repoId `1313088247`), i.e. the personal mirror. That binding lives in Vercel, is
recorded by repo ID, and does not follow the code.

## How this setup fails without telling you

- **Archiving, deleting or unlinking the personal repo stops deployments.**
  Vercel watches the mirror. `git push` will keep succeeding against both repos
  and report nothing unusual while the live site quietly stops updating.
- **The dual push depends on a collaborator grant.** The work account is a Write
  collaborator on the personal repo (invited and accepted 1 Sep 2026). Revoke it
  and pushes to the mirror fail with `remote: Repository not found` — GitHub
  reports a missing repo, not a permissions error, for private repos you cannot
  see. The two look identical and the second is far more likely.
- **git credentials do not follow `gh auth switch`.** git uses `osxkeychain`,
  which holds a single credential for `github.com` (currently `Devliamwiseo`).
  Switching the active `gh` account changes nothing for git. If that keychain
  entry is ever replaced with the personal account's, pushes to the *work* repo
  break in exactly the same misleading way.
- **`Everything up-to-date` does not mean both remotes are current.** git prints
  it when the first push URL has nothing to send, regardless of the second.
  Verify with:

  ```bash
  git rev-parse main
  git ls-remote https://github.com/Devliamwiseo/smartcoaching2.git main
  git ls-remote https://github.com/Jmbazira/smartcoaching2.git main
  ```

  All three hashes must match.
- **Recent production deploys were made with `vercel --prod` from the CLI**, which
  ignores git entirely. A working `git push` is therefore not evidence that the
  git-triggered deploy path works; earlier in this project the GitHub webhook
  silently skipped a commit.
