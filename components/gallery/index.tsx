"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  galleryTopic,
  photosMessage,
  topicFromAlt,
  waLink,
} from "@/lib/whatsapp";

/* Results galleries: category pills (current page highlighted, one
   swipeable row on phones) and an even grid of blurred patient photos; "View"
   opens WhatsApp with a ready-made message. Styles: public/assets/css/gallery.css. */

type Link = { key: string; label: string; href: string };
type Photo = {
  key: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

const clean = (p: string) => p.replace(/\/+$/, "") || "/";

export function GalleryFilterBar({ links }: { links: Link[] }) {
  const path = clean(usePathname() ?? "/");
  const row = useRef<HTMLDivElement>(null);
  // Keep the current category in view on phones.
  useEffect(() => {
    row.current
      ?.querySelector<HTMLElement>('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [path]);
  return (
    <nav className="rv-filters" aria-label="Result categories">
      <div className="rv-filters__row" ref={row}>
        {links.map((l) => (
          <a
            key={l.key}
            href={l.href}
            className="rv-filters__pill"
            aria-current={clean(l.href) === path ? "page" : undefined}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function GalleryPhotos({
  photos,
  whatsapp,
}: {
  photos: Photo[];
  whatsapp?: string;
}) {
  const pageTopic = galleryTopic(usePathname() ?? "/");
  return (
    <section className="rv-gallery">
      <p className="rv-gallery__count">
        {photos.length}{" "}
        {photos.length === 1 ? "transformation" : "transformations"} · photos
        are blurred to protect patient privacy. Press View and we will share
        them with you on WhatsApp
      </p>
      <ul className="rv-gallery__grid">
        {photos.map((p, i) => {
          // Each photo asks about its own treatment (named in its alt text); the page's topic is the fallback.
          const href = waLink(
            whatsapp,
            photosMessage(topicFromAlt(p.alt) ?? pageTopic),
          );
          return (
            <li key={p.key}>
              <div className="rv-gallery__card is-blurred">
                <img
                  src={p.src}
                  alt={p.alt || `Before and after result ${i + 1}`}
                  width={p.width}
                  height={p.height}
                  loading={i < 6 ? "eager" : "lazy"}
                  decoding="async"
                />
                {href ? (
                  <a
                    className="rv-view"
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label="View these photos on WhatsApp"
                  >
                    View
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
