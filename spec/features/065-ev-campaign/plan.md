# Plan — EV campaign

> Spec: [spec.md](./spec.md)

- **Home:** `Home.tsx` keeps one server-rendered `<h1>`; the subhead is a `<p>`
  fed by `HOME_SUBHEAD` in `brandClaims.ts`.
- **Facts live once:** `src/app/utils/evTires.ts` holds the 22 campaign FAQs
  (`EV_CAMPAIGN_FAQS`) and Tesla's factory sizes (`TESLA_SIZES`). The prompt
  reads both; the guide reads the sizes.
- **Prompt:** new sections "STORE POLICIES" and "TESLA / EV CAMPAIGN", and an
  exception in RULE ZERO: a question about policy is not a search. The store
  directory gains `City:` so "in Miami" can be answered.
- **Chat UI:** `AiChat` takes `moreQueries`; a disclosure button reveals them.
  The empty state changes from `h-full` to `min-h-full`: centred content taller
  than the panel would lose its top.
- **Guide:** an entry in `guidesConfig.ts` (`buying-guide`, so `/guides` keeps
  its three sections) and a `links` section type for the size pages.
- **Search:** the guide is added to the home cards and "More Guides", never
  swapped in, so no guide loses a link. `sitemap.ts` reads `guidesConfig`.
- **Risk:** wording in a prompt cannot be proven by unit tests, so the suggested
  questions are also run once against the live model.
