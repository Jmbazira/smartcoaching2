This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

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
