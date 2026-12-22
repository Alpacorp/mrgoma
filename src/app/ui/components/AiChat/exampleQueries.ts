/**
 * The prompts each assistant offers a visitor who hasn't typed anything yet.
 *
 * Kept as data rather than inline in the component so the route tests can drive
 * themselves from this exact array. That matters here: until 2026-08-06 tapping
 * a prompt the interface itself suggested made the assistant ask for a tire size
 * instead of searching. A suggestion the chat cannot honour should fail a test,
 * not a customer.
 */

/**
 * The client's six opening questions (065): English is the main language, with
 * **exactly one** example in Spanish to show that it is spoken too.
 */
export const PUBLIC_EXAMPLE_QUERIES = [
  'Used Michelin tires under $100',
  '255/45/19 tires for my Tesla',
  'New vs. used tires: how much can I save?',
  'Can I get free shipping on my tires?',
  'How much does a wheel alignment cost?',
  '¿Tienen llantas usadas con garantía?',
];

/** Behind "More questions", so the first view stays short. English only. */
export const PUBLIC_MORE_QUERIES = [
  'I need used tires with at least 6/32',
  'Where are you located in Miami?',
  "What's the warranty?",
  'How fast can you ship my order?',
  "What's your return policy?",
  'Do you carry used off-lease return tires?',
];

export const DASHBOARD_EXAMPLE_QUERIES = [
  '275/55/20',
  'used tires under $80',
  'new tires rim 17',
  'Bridgestone 195/65/15',
  'tires at Orlando store',
  'used with more than 50% life',
];
