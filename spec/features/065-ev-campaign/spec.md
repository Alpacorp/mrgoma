# Spec — EV campaign: home headline, assistant and Tesla guide

> Feature: `065-ev-campaign` · Status: Implemented, awaiting owner check · Created: 2026-12-22
> Branch: `feat/065-ev-campaign`

## Why — problem & value

The client sent one round of changes for December, whose campaign is EV
education (Tesla). Most online buyers are outside Miami/Orlando, and the home
page's headline spoke only to those two cities. The chat's suggested questions
were mostly raw filters, half of them in Spanish, and it had no answers about
shipping, returns or EV tires.

## Scope

- **In:** the home headline; the public assistant's name, suggested questions
  and answers; a guide on tires for Teslas and other EVs.
- **Out:** the page `<title>`, descriptions and the rest of the home page (they
  keep Miami & Orlando for local search); the trust pills ("focus on the
  locations"); the dashboard assistant's questions and prompt.

## Functional requirements

- **FR1:** The home `<h1>` reads "New & Used Tires at Unbeatable Prices", with no
  city. Below it: "Shop online or visit our 7 locations in Miami & Orlando."
- **FR2:** The assistant is called "AI Tire Assistant". English is its default.
- **FR3:** It opens with the client's six questions, exactly one in Spanish.
- **FR4:** The other suggested questions are one tap away ("More questions").
  "Gomas usadas 235/45/18 tienen?" is understood but not suggested, so FR3 holds.
- **FR5:** It answers shipping, returns, warranty, stores and savings with what
  the site already states. A fact we do not have (alignment price, off-lease
  origin) is said to be unknown and sent to the store — never invented.
- **FR6:** It answers the client's 22 Tesla FAQs. Those facts apply only to the
  EV campaign tires.
- **FR7:** A new guide explains EV tires, with Tesla's factory sizes. It carries
  no campaign price, because it outlives the campaign.

## Acceptance criteria (testable)

- [x] **AC1:** the `<h1>` has no "Miami" or "Orlando"; the line below has both.
- [x] **AC2:** exactly one of the six opening questions is in Spanish.
- [x] **AC3:** every suggested question has a test case for its answer type.
- [x] **AC4:** all 22 FAQs are in the prompt.
- [x] **AC5:** the return window in the prompt matches the legal page.
- [x] **AC6:** against the live model, a policy question is answered, and a
      question with a size is searched. (See results.md.)
- [x] **AC7:** the guide is on `/guides`, the home page and the sitemap.
- [x] **AC8:** no search signal is lost: against `main`, no page loses a title,
      description, canonical, structured data or internal link; the only heading
      that changes is the home `<h1>`. (See results.md.)

## Open questions (for the client — none blocks the code)

- "$80 per tire, installed", which the assistant now quotes: the cheapest Tesla-marked used tire in the
  inventory is $100, and about half have the promised 75–90 % tread (2026-12-22).
  Confirm before publishing.
- Price of a wheel alignment. Whether we carry off-lease return tires.

---

_The WHAT and WHY only. The HOW lives in [plan.md](./plan.md)._
