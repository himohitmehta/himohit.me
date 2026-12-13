# himohit.me

Source for [himohit.me](https://himohit.me), the portfolio of Mohit Mehta, Lead Engineer at Saroh.
Hiring? [Book a 30-minute call](https://himohit.me/book).

## Apps

| App | What it is |
|---|---|
| `apps/website` | [himohit.me](https://himohit.me): Next.js 15, Tailwind |
| `apps/blogs` | Source for the older tutorials (`pages/*.mdx`). They render on [himohit.me/writing](https://himohit.me/writing); blogs.himohit.me redirects there. |
| `apps/docs` | [docs.himohit.me](https://docs.himohit.me) |

Turborepo and pnpm, deployed on Vercel.

## Run it locally

```sh
pnpm install
cp apps/website/.env.example apps/website/.env   # add your Saroh keys
pnpm dev
```

## Where content comes from

- **Writing:** Saroh blog posts plus `apps/blogs/pages/*.mdx`, merged in `apps/website/lib/posts.ts`.
- **Booking:** the Saroh public API (`apps/website/lib/saroh.ts`). The secret key stays on the server.
- Posts are fetched at build time, so a new post shows up after the next deploy.

## Branches

Work goes on a feature branch → pull request into `development` → `development` into `main` to release.
`main` and `development` are protected: no deletes, no force pushes, and pull requests need the owner's approval.
