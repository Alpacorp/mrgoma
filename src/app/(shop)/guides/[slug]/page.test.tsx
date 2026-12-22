import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { guides } from '@/app/(shop)/guides/guidesConfig';

import GuidePage from './page';

/** The bar finds the article by id (066): without the pair it stays empty, silently. */
describe('every guide shows its reading progress', () => {
  it.each(guides.map(g => g.slug))('%s', async slug => {
    const { container } = render(await GuidePage({ params: Promise.resolve({ slug }) }));

    expect(screen.getAllByTestId('reading-progress')).toHaveLength(1);
    expect(
      container.querySelector('article#guide-article.reading-progress-article')
    ).not.toBeNull();
    expect(container.querySelector('main')).toHaveClass('reading-progress-scope');
  });
});
