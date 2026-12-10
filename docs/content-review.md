# Content review

Lines on the site that Claude wrote in Mohit's voice: reasons, opinions, and
descriptions of people. Facts come from the repo and docs; these lines are
wording that only Mohit can confirm. Nothing here should go live until it is
marked **approved**, rewritten, or deleted.

How to review: change `status` to `approved`, or rewrite the line and mark
it `approved`, or mark it `delete`.

## Saroh case study (`app/work/saroh/page.tsx`)

The five rules come from `lib/data/work.ts`. The "Why." lines are new.

| # | Rule | "Why." line | status |
|---|---|---|---|
| 1 | An issued invoice never changes. | A GST invoice is a record the business has already sent and filed. Editing it would leave the books saying something the customer never received. | draft |
| 2 | A payment settles once. | A browser redirect can be lost or retried. Asking the provider makes it the source of truth, and settling once means a repeated webhook can't count the money twice. | draft |
| 3 | A refund can't be sent twice. | Paying back the same money twice is a loss a small business notices. | draft |
| 4 | Turning a module off deletes nothing. | Owners try things. Turning bookings off for a month shouldn't wipe a year of history. | draft |
| 5 | AI proposes; the owner confirms. | It's the owner's business and the owner's name on it. AI can do the typing; a person makes the call. | draft |

Also on this page:

| Line | Source | status |
|---|---|---|
| "Software that touches a business's money has to be boring in the right places." | new | draft |
| Customer side: "Yash, my brother, runs sales, onboarding and talking to customers." | earlier canvas copy | draft |

## Home (`app/page.tsx`)

| Line | Source | status |
|---|---|---|
| Career, Saroh: "Started Saroh in 2023 alongside my day jobs. Full time since Aug 2026." | new wording of known dates | draft |
| "Built with Yash. Yash, my brother, worked on Saroh's code early on and now runs the customer side … He talks to customers; I build." | earlier canvas copy | draft |

## Work (`app/work/page.tsx`)

| Line | Source | status |
|---|---|---|
| Before the web: "I started in Unity, making scenes, lighting and animation for driving games, before AI tools. Early on I also shipped native Android in Kotlin, and I'm back on Android now with a PDF app and puzzle games, coming soon." | combined from About and Home | draft |

## About (`app/about/page.tsx`)

| Line | Source | status |
|---|---|---|
| "Today I lead engineering on Saroh, software that runs a small business. I own its product and engineering direction, and my brother Yash runs the customer side. It started as somewhere I could try out architecture and product decisions without somebody else setting the constraints, which is also the only reliable way to find out which of my habits were any good." | reworded from the old About page | draft |

## Writing (`app/writing/page.tsx`)

| Line | Source | status |
|---|---|---|
| Heading: "Notes from what I build." | new; the old heading said Saroh only | draft |
| "New posts are written in my own Saroh business and read here through its storefront API. Older tutorials live on blogs.himohit.me." | new | draft |
