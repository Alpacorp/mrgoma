# Spec — Reading progress on the guides

> Feature: `066-guide-reading-progress` · Status: Approved by the owner · Created: 2026-12-22
> Branch: `feat/066-guide-reading-progress`

## Why — problem & value

The guides take 4 to 7 minutes to read. The owner asked for an indicator that
shows how much is left, on every guide.

## Functional requirements

- **FR1:** Every guide shows a thin bar under the header that fills as the
  reader advances.
- **FR2:** It measures the article: 0 % when it reaches the header, 100 % when
  its last line (the FAQs) is on screen. The CTA and footer don't count.
- **FR3:** It works on browsers without scroll-driven animations too.

## Acceptance criteria (testable)

- [x] **AC1:** all guides have the bar; a new guide gets it with no extra work.
- [x] **AC2:** empty at the top, about half in the middle, full at the end.
- [x] **AC3:** it moves nothing on the page and covers no control.
- [x] **AC4:** hidden from screen readers (it repeats the scroll position).

## Out of scope

- The `/guides` list, a percentage number, analytics on reading depth.

---

_The WHAT and WHY only. The HOW lives in [plan.md](./plan.md)._
