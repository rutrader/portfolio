import type { Metadata } from 'next';

import styles from './page.module.css';

const SLUG = 'moltxgbfz0b4';

const STRIPS = ['Комикс', 'Экзамен', 'Трактор как план', 'Планшет', 'Тест', 'Браслет'];

export const metadata: Metadata = {
  title: 'Три брата и бревно',
  description: 'Эпизод 2. Комикс в шести стрипах: Гус, Лёва и Боря.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Три брата и бревно',
    description: 'Эпизод 2. Комикс в шести стрипах: Гус, Лёва и Боря.',
    images: [{ url: `/${SLUG}/s1p1.jpg`, width: 768, height: 768 }],
  },
};

/** An unlisted page: not linked, not in the sitemap, noindex. The address is the only key. */
export default function Page() {
  return (
    <div className={styles.page} lang="ru">
      <main className={styles.shell}>
        <header className={styles.head}>
          <p className={styles.kicker}>Комикс &middot; Эпизод 2 &middot; 6 стрипов</p>
          <h1 className={styles.title}>Три брата и бревно</h1>
          <p className={styles.lede}>Гус, Лёва и Боря. Бревно есть в каждом кадре.</p>
        </header>

        {STRIPS.map((title, i) => (
          <section key={title} className={styles.strip}>
            <h2 className={styles.stripTitle}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              {title}
            </h2>
            <div className={styles.panels}>
              {[1, 2, 3, 4].map((n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={n}
                  src={`/${SLUG}/s${i + 1}p${n}.jpg`}
                  width={768}
                  height={768}
                  alt={`Стрип ${i + 1}, кадр ${n}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
