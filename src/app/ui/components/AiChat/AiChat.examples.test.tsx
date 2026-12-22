import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

beforeAll(() => {
  process.env.NEXT_PUBLIC_AI_CHAT_ENABLED = 'true';
});

/** The opening screen of the public assistant (065). */
describe('the suggested questions', () => {
  const open = async (moreQueries?: string[]) => {
    const { default: AiChat } = await import('./AiChat');
    const user = userEvent.setup();
    render(<AiChat surface="site" exampleQueries={['First']} moreQueries={moreQueries} />);
    await user.click(screen.getByRole('button', { name: 'Open AI Tire Assistant' }));
    return user;
  };

  it('names the assistant "AI Tire Assistant"', async () => {
    await open();
    expect(screen.getByRole('dialog', { name: 'AI Tire Assistant' })).toBeInTheDocument();
  });

  it('keeps the extra questions one tap away', async () => {
    const user = await open(['Second']);
    expect(screen.queryByRole('button', { name: 'Second' })).toBeNull();

    await user.click(screen.getByRole('button', { name: 'More questions' }));

    expect(screen.getByRole('button', { name: 'Second' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'More questions' })).toBeNull();
  });

  it('offers no "More questions" when there are none', async () => {
    await open();
    expect(screen.queryByRole('button', { name: 'More questions' })).toBeNull();
  });
});
