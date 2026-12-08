import { Inline, Lines, Rich, type Block, type RichValue } from '@/lib/rich';
import { pictureSize, pictureSrc, type Picture } from '@/lib/image';
import { GalleryFilterBar, GalleryPhotos } from '@/components/gallery';
import type { BlockData } from './index';

/* Heroes, galleries and legal pages. Original markup and class names. */

const Stars = () => (
  <div className="shooting-stars">
    {[1, 2, 3, 4, 5].map((n) => (
      <div className={`star s${n}`} key={n}></div>
    ))}
  </div>
);

/** One rich line (a heading with gold <span> words and line breaks). */
const Line = ({ value }: { value?: RichValue }) => {
  const block = value?.find((b) => b._type === 'block') as Block | undefined;
  return block ? <Inline block={block} /> : null;
};

export type PageHeroBlock = {
  _type: 'pageHero';
  _key: string;
  design?: { section?: string; stars?: 'inside' | 'outside' };
  eyebrow?: string;
  title?: RichValue;
  text?: string;
};
export function PageHero({ b }: { b: PageHeroBlock }) {
  const d = b.design ?? {};
  return (
    <section className={d.section ?? 'contact-hero'}>
      {d.stars === 'outside' ? <Stars /> : null}
      <div className="hero-content">
        {d.stars === 'inside' ? <Stars /> : null}
        <p className="small-heading">{b.eyebrow}</p>
        <h1>
          <Line value={b.title} />
        </h1>
        <div className="line"></div>
        <p className="hero-text">
          <Lines text={b.text} />
        </p>
      </div>
    </section>
  );
}

export type LegalHeroBlock = { _type: 'legalHero'; _key: string; eyebrow?: string; title?: string };
export function LegalHero({ b }: { b: LegalHeroBlock }) {
  return (
    <section className="privacy-hero">
      <div className="privacy-top-line">
        <span></span>
        <h5>{b.eyebrow}</h5>
        <span></span>
      </div>
      <h1>
        <Lines text={b.title} />
      </h1>
      <div className="hero-line"></div>
    </section>
  );
}

export type LegalContentBlock = { _type: 'legalContent'; _key: string; updated?: string; clauses?: { _key: string; heading?: string; body?: RichValue }[] };
export function LegalContent({ b }: { b: LegalContentBlock }) {
  return (
    <section className="privacy-content">
      {b.updated ? <p className="updated-text">{b.updated}</p> : null}
      {(b.clauses ?? []).map((c) => (
        <div className="policy-block" key={c._key}>
          <h2>{c.heading}</h2>
          <Rich value={c.body} />
        </div>
      ))}
    </section>
  );
}

export type GalleryFiltersBlock = { _type: 'galleryFilters'; _key: string; links?: { _key: string; label?: string; href?: string }[] };
export function GalleryFilters({ b }: { b: GalleryFiltersBlock }) {
  return <GalleryFilterBar links={(b.links ?? []).map((l) => ({ key: l._key, label: l.label ?? '', href: l.href ?? '#' }))} />;
}

export type GalleryGridBlock = { _type: 'galleryGrid'; _key: string; photos?: (Picture & { _key: string })[] };
export function GalleryGrid({ b, data }: { b: GalleryGridBlock; data: BlockData }) {
  return <GalleryPhotos photos={(b.photos ?? []).map((p) => ({ key: p._key, src: pictureSrc(p) ?? '', alt: p.alt ?? '', ...pictureSize(p) })).filter((p) => p.src)} whatsapp={data.whatsappUrl} />;
}
