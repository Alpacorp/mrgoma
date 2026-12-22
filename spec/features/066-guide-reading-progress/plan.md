# Plan — Reading progress on the guides

> Spec: [spec.md](./spec.md)

- **`ReadingProgress`** (`src/app/ui/components/`), rendered once in
  `guides/[slug]/page.tsx`, so all guides share it.
- **Movement in CSS:** a view timeline on the `<article>` drives `scaleX`
  (modern-web-guidance: native scroll-driven animation, compositor-only
  property). A small scroll listener runs only where CSS lacks it (iOS < 26).
- **Position:** a zero-height sticky wrapper at 4rem, the compact header's
  height. The same 4rem is the timeline's inset: change both together.
- **Color:** the brand green (`#9dfb40`, owner's request) on a dark track; on
  the white page alone it would barely show.
