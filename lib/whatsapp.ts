/* "View" on a blurred patient photo opens WhatsApp with a ready-made message,
   so the clinic can share the photos with the person who asks. */

/** A wa.me link to the same number as `base` (any wa.me link), carrying `message`. */
export function waLink(
  base: string | undefined,
  message: string,
): string | undefined {
  const number = base?.match(/wa\.me\/(\d+)/)?.[1];
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : undefined;
}

export const photosMessage = (topic: string) =>
  `Hi Reviva Skin & Surgery Clinic, I would like to see the ${topic} before & after photos. Could you please share them with me? Thank you.`;

/** The treatment named in a photo's alt text ("Laser hair reduction before and after result 3"), if it has one. */
export function topicFromAlt(alt: string | undefined): string | undefined {
  const t = alt?.match(/^(.+?) before and after result/i)?.[1]?.trim();
  if (!t) return undefined;
  // "Laser hair reduction" -> "laser hair reduction", but keep "Botox and filler" and "PRP" as written
  return /^(Botox|PRP|HIFU|[A-Z]{2,})/.test(t)
    ? t
    : t.charAt(0).toLowerCase() + t.slice(1);
}

/** What a results gallery is about, from its address. */
export function galleryTopic(path: string): string {
  const p = path.replace(/\/+$/, "");
  const map: Record<string, string> = {
    "/laserhairremovalgallery": "laser hair reduction",
    "/acnetreatmentgallery": "acne treatment",
    "/botoxfillergallery": "Botox and filler",
    "/hairtransplantgallery": "hair transplant and PRP",
    "/pigmentationgallery": "pigmentation treatment",
    "/skin-rejuvenation-gallery": "skin rejuvenation",
    "/xanthelasma-gallery": "xanthelasma removal",
  };
  return map[p] ?? "treatment";
}
