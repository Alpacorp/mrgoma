'use client';

import { useEffect, useRef } from 'react';

/** The compact header's height: the bar sits right under it. Same 4rem in globals.css. */
const HEADER_REM = 4;

/**
 * How far down the guide the reader is, 0 to 1. It starts when the article
 * reaches the header and ends when its last line is on screen, so the CTA and
 * the footer below don't count as reading.
 */
export function readingProgress(
  article: { top: number; height: number },
  viewportHeight: number,
  headerHeight: number
): number {
  const distance = article.height - (viewportHeight - headerHeight);
  if (distance <= 0) return article.top <= headerHeight ? 1 : 0;
  return Math.min(1, Math.max(0, (headerHeight - article.top) / distance));
}

/**
 * The reading progress bar of the guides (066).
 *
 * The movement is CSS (`.reading-progress-bar` in globals.css): the browser ties
 * it to the scroll with no JavaScript. The effect below only runs where that is
 * missing — iPhones before iOS 26 are the ones that matter.
 *
 * Hidden from assistive technology: it repeats what the scroll position says.
 */
export default function ReadingProgress({ articleId }: { articleId: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const native =
      typeof CSS !== 'undefined' &&
      CSS.supports?.('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
    const article = document.getElementById(articleId);
    if (native || !article) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const progress = readingProgress(
        article.getBoundingClientRect(),
        window.innerHeight,
        HEADER_REM * rem
      );
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [articleId]);

  return (
    // Zero height: it must not push the page down.
    <div aria-hidden="true" className="pointer-events-none sticky top-16 z-30 h-0">
      {/* The brand green disappears on the white page: the dark track, which
          reads as part of the header, is what makes it stand out. */}
      <div className="h-1 bg-[#0a0a0a]">
        <div
          ref={bar}
          data-testid="reading-progress"
          className="reading-progress-bar h-full origin-left transform-[scaleX(0)] bg-[#9dfb40] forced-colors:bg-[Highlight]"
        />
      </div>
    </div>
  );
}
