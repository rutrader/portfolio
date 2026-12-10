import type { Metadata } from 'next';

import type { Article, Writing } from '@/types';

/**
 * Every self-hosted piece, newest first.
 *
 * Adding an article means adding an entry here and a `page.tsx` under a folder
 * named for its slug. The sitemap and the homepage Writing rows are derived
 * from this list, so nothing about a piece is typed twice.
 */
export const ARTICLES: Article[] = [
  {
    slug: 'half-life',
    title: 'The rule that didn’t fade',
    kicker: 'Half-life · Field notes',
    lede: 'Does a “never” rule from a real AGENTS.md fade once the context fills with that repo’s own code? I buried one under 256 KB of source and tested four Claude price tiers.',
    summary: 'One vitest rule, four Claude tiers, 256 KB of padding, and no decay.',
    date: '2026-10-16',
    meta: ['vitest AGENTS.md', '4 Claude tiers', '$106 at list prices'],
  },
  {
    slug: 'the-delegation-tax',
    title: 'The orchestrator’s paraphrase is the bug',
    kicker: 'Delegation tax · Field notes',
    lede: 'An agent that hands work to subagents also hands them its own retelling of the task. I ran ten coding tasks both ways and found the sentences where that retelling broke the code.',
    summary: 'Ten coding tasks, solo against orchestrator, and three handoffs that broke the work.',
    date: '2026-10-10',
    meta: ['FeatureBench · pandas', '10 tasks', 'Opus 5.5, both arms'],
  },
  {
    slug: 'what-never-costs',
    title: 'What ‘never’ costs',
    kicker: 'Don’t · Explainer',
    lede: 'A repo with 43,000 stars tells its AI assistant never to stack prose across comment lines. I rewrote that rule to say the same thing forwards, ran both versions 40 times, and counted which one got broken more.',
    summary: 'One instruction rewritten forwards, 296 runs, and a gap that reversed on the next model.',
    date: '2026-08-29',
    meta: ['zod + remeda', '296 runs', '$156 on Sonnet'],
    revised: '2026-12-10',
    revisionNote:
      'I ran the zod test again on Sonnet 5.5. The 3.4x gap reversed: the don’t version now gets broken less than the do version. The model makes a different mistake now, and the wording that wins is the one that names it. The figures below are from August and stay as they were. The new run has its own section near the end.',
  },
  {
    slug: 'what-the-typechecker-cant-see',
    title: 'What the typechecker can’t see',
    kicker: 'Piecework · Explainer',
    lede: 'I broke a large open-source monorepo on purpose, seven times, to find where free tools run out and a paid model starts to earn its keep.',
    summary: 'Seven breaks injected into WordPress/gutenberg, and what four tools found.',
    date: '2026-08-24',
    meta: ['WordPress/gutenberg', '102 packages', '7 injected breaks'],
    revised: '2026-08-27',
    revisionNote:
      'The model was re-run twice — once with a clean prompt, once with the answer in the prompt — and the two now score separately. Every model figure below moved, and the ladder gained a row. What changed is listed at the foot of the piece.',
  },
];

export const ARTICLES_BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));

/** The homepage Writing rows for self-hosted pieces, so nothing is typed twice. */
export const ARTICLE_WRITINGS: Writing[] = ARTICLES.map((a) => ({
  title: a.title,
  source: 'Research',
  href: `/writing/${a.slug}`,
  langs: ['EN'],
  description: a.summary,
  internal: true,
}));

/** Throws rather than returning undefined: a missing slug is a build-time bug. */
export function getArticle(slug: string): Article {
  const article = ARTICLES_BY_SLUG.get(slug);
  if (!article) throw new Error(`No article registered for slug "${slug}" in app/writing/_articles.ts`);
  return article;
}

/**
 * Page metadata for an article, derived from its one registry entry.
 *
 * The OG image is not named here: Next picks up the `opengraph-image.tsx` that
 * sits beside the article's `page.tsx`.
 */
export function articleMetadata(slug: string): Metadata {
  const article = getArticle(slug);
  const url = `/writing/${article.slug}`;

  return {
    title: article.title,
    description: article.lede,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: article.lede,
      publishedTime: article.date,
      ...(article.revised && { modifiedTime: article.revised }),
      authors: ['Ruslan Ishemgulov'],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.lede,
    },
  };
}

/** The dateline format: "24 August 2026". Fixed locale so SSR and client agree. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
