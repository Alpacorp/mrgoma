# Results — EV campaign

> Measured 2026-12-22, locally.

## The assistant, against the live model (AC6)

All 12 suggested questions, "Gomas usadas 235/45/18 tienen?" and 10 extra
Tesla/shipping questions were asked on a running server.

- Searches: Michelin under $100, 255/45/19, at least 6/32, the "gomas" one.
- Answered in text: savings, shipping, alignment, warranty, Miami stores, return
  policy, off-lease.
- **Found and fixed:** "at least 6/32" asked for a size instead of searching;
  RULE ZERO now has an example in each language (6 of 6 correct afterwards). The
  savings answer invented a tread range for used tires; the prompt now forbids it.
- **Known limit:** "Is mounting included in the price of a used Michelin
  205/55/16?" searches the size and does not answer the question.

## Search (AC8)

This branch and `main` (8af89a5) side by side, both local, 12 pages: home,
`/guides`, the 7 existing guides, `/tires`, `/tires/used`, one store.

- Title, description, canonical, robots, Open Graph title, h2s and structured
  data types: identical on all 12.
- Internal links lost: none. All 7 guides, the home page and `/guides` gain a
  link to the EV guide.
- Home `<h1>`: loses "in Miami & Orlando" (the client's request). The cities stay
  in the title, the description and the line below the heading.
- **Found and fixed:** `sitemap.ts` kept its own list of guide slugs, so the new
  guide would not have been in the sitemap. It now reads `guidesConfig`, and
  `sitemap.test.ts` checks guides, services and stores.

## What Google shows today (client's screenshot, 2026-12-22)

Searching "mrgoma tires" lists the home page as "Mr. Goma Tires - Miami". That
is Google's own title: the string is nowhere in this repository, and ours names
both cities. Likely source: directories that list the shop that way (not
confirmed). It cannot be forced, only reinforced.

The links under it read "Home / Locations / Cutler Bay" — our breadcrumb,
slashes included. On store and service pages the slashes are now drawn in CSS, so
the page text no longer contains that string. Google decides what to show.

Not measured: rankings. Compare "used tires miami" and "used tires orlando" in
Search Console 2–4 weeks after the deploy.

## Inventory behind the campaign (read-only query)

Used tires with a Tesla mark (`Local = 0`, sold online): 131 Pirelli and 76
Continental. Cheapest $100, none at $80 or less. With 75–90 % tread: 80 of the
131 Pirelli and 34 of the 76 Continental.

## Sources for the guide

Read through search results: tesla.com refuses automated reading.

- Sizes, Model 3 and Y: Tesla owner's manuals, "Wheels and Tires".
- Sizes, Model S and X (2021 on): tiresize.com, Tesla's Model X manual. One
  listing disagrees on the 21-inch Model S.
- T marks, foam, range: tesla.com/support/tires.
- Rotation every 6,250 miles: Tesla owner's manual, "Tire Care and Maintenance".
- "About 20 % faster" wear: Michelin's EV guide — a manufacturer's estimate.
