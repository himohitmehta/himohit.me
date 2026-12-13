# Writing (list and post) — UX audit

11 Dec 2026. Audited: `/writing` and `/writing/[slug]` (a hiring manager or engineer arriving from search or a shared link; repeat reader). Widths: 1440 and 390. States: loaded, Saroh down, post not found, no Saroh posts.

**Verdict: NOT DONE** — 6.3/10 before fixes, 8.7/10 after. 10 findings, 7 fixed; 3 need your decision.

## Scores

| Framework | Before | After | What cost points |
|---|---|---|---|
| UX heuristics (Krug, Nielsen) | 6 | 9 | Saroh outage = error page; dead end after a post; unstyled 404 |
| Design of Everyday Things | 6 | 9 | Thumbnail looked clickable but wasn't; tables unreadable on phone; no feedback when a post fails |
| Steve Jobs review | 7 (5/7) | 8 (6/7) | Back of the fence (404, error) was plywood; cover repeats the title |

## The One Thing

A reader who lands on a post should finish it convinced you think clearly about real engineering problems, and know what to do next. Before: the post ended in "← All writing". Now: it ends with the next post and "Book a call".

## What already works

- Plain, measured writing with real numbers and tables.
- 68-character line length, 1.75 line height, real HTML headings and lists.
- One list, newest first, dates on the left; old tutorials marked as off-site.

## Findings, worst first

| # | Sev | What happens | Fix | Status |
|---|---|---|---|---|
| 1 | 3 | If Saroh doesn't answer, `/writing` shows an error page. | Posts are now built once at deploy, so visitors never wait on Saroh; a build during an outage fails and the last deploy stays live. | Fixed (changed) |
| 2 | 3 | On a phone, the "three tiers" table was 1,553px wide (cells couldn't wrap). | Body cells wrap, headings stay on one line; now 465px. | Fixed |
| 3 | 2 | A post ends in a dead end. | "Keep reading" with the other posts, then the Book a call panel. | Fixed |
| 4 | 2 | Section headings (19px) barely differ from body (17px). | h2 24px, tighter leading. | Fixed |
| 5 | 2 | On the list, the cover thumbnail looks clickable but isn't. | It links to the post (kept out of the tab order, so keyboard users don't stop twice). | Fixed |
| 6 | 2 | A wrong post URL shows Next's bare "404: This page could not be found." | Site-wide 404 in the site's style, with links to Home, Work, Writing, Book a call. | Fixed |
| 7 | 1 | No sense of length before reading. | "4 min read" next to the date. | Fixed |
| 8 | 2 | "Caching API reads…" opens with "This is the second post in the series. In the first one…" but doesn't link to it. | Add the link in the post in Saroh. | Your call (post content) |
| 9 | 2 | The intro line explains the plumbing ("read here through its storefront API"), not what a reader gets. | Rewrite proposed in `docs/content-review.md`. | Your call (your voice) |
| 10 | 3 | Both posts are also live on the.saroh.app/blog, each claiming to be the original (from the SEO audit). | See the SEO decision. | Your call |

## Cut list (needs your yes)

- **Cover image on the post page.** It sits right under the H1 and repeats the title and the same words. It earns its place as the share card and list thumbnail; on the post itself it pushes the first sentence below the fold on a phone. Proposal: keep it for sharing and the list, drop it from the post page.

## Path to 10/10

1. Decide the duplicate posts (finding 10).
2. Link the first post from the second (finding 8).
3. Approve or rewrite the intro line (finding 9).
4. Cover cut: declined (13 Dec). The cover stays on the post page.
