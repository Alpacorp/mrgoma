import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import ReadingProgress, { readingProgress } from './ReadingProgress';

describe('readingProgress', () => {
  // A 3000px article, an 800px screen and a 64px header: 2264px to scroll.
  const at = (top: number) => readingProgress({ top, height: 3000 }, 800, 64);

  it('is empty until the article reaches the header', () => {
    expect(at(500)).toBe(0);
    expect(at(64)).toBe(0);
  });

  it('is full when the last line is on screen, and stays full below it', () => {
    expect(at(800 - 3000)).toBe(1);
    expect(at(-5000)).toBe(1);
  });

  it('is half way in the middle', () => {
    expect(at(64 - 2264 / 2)).toBeCloseTo(0.5);
  });

  it('copes with an article shorter than the screen', () => {
    expect(readingProgress({ top: 300, height: 200 }, 800, 64)).toBe(0);
    expect(readingProgress({ top: 10, height: 200 }, 800, 64)).toBe(1);
  });
});

describe('ReadingProgress', () => {
  afterEach(() => vi.unstubAllGlobals());

  const setup = () => {
    render(
      <main>
        <ReadingProgress articleId="a" />
        <article id="a">text</article>
      </main>
    );
    return screen.getByTestId('reading-progress');
  };

  it('is hidden from assistive technology', () => {
    expect(setup().closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('follows the scroll itself where the browser cannot', async () => {
    vi.stubGlobal('CSS', { supports: () => false });
    const bar = setup();
    const article = document.getElementById('a')!;
    article.getBoundingClientRect = () => ({ top: -9999, height: 3000 }) as DOMRect;

    await act(async () => {
      window.dispatchEvent(new Event('scroll'));
      await new Promise(resolve => requestAnimationFrame(resolve));
    });

    expect(bar.style.transform).toBe('scaleX(1)');
  });

  it('adds no scroll listener where CSS does the work', () => {
    vi.stubGlobal('CSS', { supports: () => true });
    const listen = vi.spyOn(window, 'addEventListener');
    setup();

    expect(listen.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(0);
    listen.mockRestore();
  });
});
