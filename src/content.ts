export const TICKER = [
  'One flat price',
  'Up to six pages',
  'Written with you',
  'Built by hand',
  'Yours to keep',
  'Fast on a phone',
  'Forms that arrive',
  'Upkeep, if you want it',
];

// Six copies per row: one row is always wider than the screen, so the loop
// never shows a gap between the last word and the first.
export const TICKER_RUN = Array.from({ length: 6 }).flatMap(() => TICKER);

export const PROBLEMS = [
  {
    n: '01',
    title: 'Nobody can change it.',
    body: 'The site ships. Then the person who built it moves on, and nobody left knows how to swap a photo or fix a price. So the page stays as it was, wrong.',
  },
  {
    n: '02',
    title: 'Every small change is a new invoice.',
    body: 'One new photo, one new page, one typo. Each one becomes a meeting, a quote and a three-week wait. Most people give up and live with the old page.',
  },
  {
    n: '03',
    title: 'It looks fine on the laptop.',
    body: 'Your customer opens it on a phone, on a weak signal, with one hand. If it loads slowly or slides sideways, they are gone before they read a word.',
  },
];
