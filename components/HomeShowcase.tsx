import type { AnyBlock } from '@/components/blocks';

/* Home page photo blocks: the doctor, a side picture for two text sections,
   six treatment cards and the clinic. They sit inside the existing text
   sections of the Home article (see withHomeSlots), so they follow the same
   width and spacing, and they use the site's own pictures from
   /assets/images. The layout (photo beside the text) is in articles.css. */

type Slot = 'homeIntro' | 'homeDoctor' | 'homeTreatments' | 'homeAdvanced' | 'homeClinic';

/** Which Home section (found by words in its heading) gets which photo block after its text. */
const AFTER: { match: RegExp; slot: Slot }[] = [
  { match: /^reviva skin & surgery clinic$/i, slot: 'homeIntro' },
  { match: /^about dr/i, slot: 'homeDoctor' },
  { match: /comprehensive skin/i, slot: 'homeTreatments' },
  { match: /advanced dermatology/i, slot: 'homeAdvanced' },
  { match: /convenient location/i, slot: 'homeClinic' },
];

type RichBlock = { _type?: string; children?: { text?: string }[] };
const plain = (v: unknown) =>
  Array.isArray(v) ? (v as RichBlock[]).map((b) => (b.children ?? []).map((c) => c.text ?? '').join('')).join(' ') : typeof v === 'string' ? v : '';

/** Adds the photo blocks to the Home article. A section that is not found (renamed in the Studio) simply gets none. */
export function withHomeSlots(blocks?: AnyBlock[]): AnyBlock[] | undefined {
  const mapped = blocks?.map((b) => {
    if (b._type !== 'article' || !Array.isArray(b.sections)) return b;
    const sections = (b.sections as { _key: string; heading?: unknown; content?: unknown[] }[]).map((sec) => {
      const hit = AFTER.find((a) => a.match.test(plain(sec.heading).trim()));
      return hit ? { ...sec, content: [...(sec.content ?? []), { _type: 'articleSlot', _key: `slot-${hit.slot}`, slot: hit.slot }] } : sec;
    });
    return { ...b, sections };
  });
  return mapped && [...mapped, HOME_FAQ];
}

/* Home FAQ. Every answer is taken from the FAQs already on /noida and /ghaziabad
   (addresses, timings, phone numbers, doctor, treatments, cost, sessions), put
   together for both clinics. Nothing new is claimed. */
const para = (key: string, text: string) => [
  { _type: 'block', _key: key, style: 'normal', markDefs: [], children: [{ _type: 'span', _key: `${key}s`, marks: [], text }] },
];
const HOME_FAQ: AnyBlock = {
  _type: 'faq',
  _key: 'home-faq',
  variant: 'wrapper',
  heading: 'Frequently Asked Questions',
  items: [
    {
      _key: 'f1',
      question: 'Where are the Reviva clinics?',
      answer: para(
        'a1',
        'Noida: Gate No 4, Shop No 14, Ground Floor, Market, Amarpali Silicon City, Sector 76, Noida, Uttar Pradesh 201316. Ghaziabad: Shop No S-1, Ground Floor, Quantum Homes, Raj Nagar Extension, Ghaziabad, Uttar Pradesh 201003.',
      ),
    },
    {
      _key: 'f2',
      question: 'What are the clinic timings?',
      answer: para(
        'a2',
        'The Noida clinic is open Tuesday to Sunday from 11:00 AM to 8:00 PM and is closed on Mondays. The Ghaziabad clinic is open Friday to Wednesday from 11:00 AM to 8:00 PM and is closed on Thursdays.',
      ),
    },
    {
      _key: 'f3',
      question: 'How do I book an appointment?',
      answer: para(
        'a3',
        'Call +91 85958 56844 (Noida) or +91 78274 48711 (Ghaziabad), or send an enquiry through the contact page on this website. We suggest booking a time in advance so that you do not have to wait.',
      ),
    },
    {
      _key: 'f4',
      question: 'Who is the dermatologist at Reviva?',
      answer: para(
        'a4',
        'The clinic is led by Dr. Aarushi Kaushik Tyagi, who holds an MBBS, an MD in Dermatology, Venereology & Leprosy, and a DNB in Dermatology & Venereology, and has more than 9 years of experience.',
      ),
    },
    {
      _key: 'f5',
      question: 'Which treatments are available?',
      answer: para(
        'a5',
        'We offer acne and acne scar treatment, pigmentation and melasma care, laser hair removal, hair fall treatment including PRP and GFC, hair transplant, laser tattoo removal, HIFU skin tightening, Botox and fillers, facials and more.',
      ),
    },
    {
      _key: 'f6',
      question: 'How much does a treatment cost?',
      answer: para(
        'a6',
        'The cost depends on the treatment, the area being treated and how many sessions you need. We do not quote a single price without seeing you. The doctor explains the cost after your consultation.',
      ),
    },
    {
      _key: 'f7',
      question: 'How many sessions will I need?',
      answer: para(
        'a7',
        'It depends on your concern and how your skin or hair responds. Some problems improve with medicines in a few weeks. Procedures such as laser treatments need several sessions. The doctor tells you the likely number at your consultation.',
      ),
    },
  ],
};

const IMG = '/assets/images/';

/** A picture beside the text of its section. */
function Side({ img, w, h, alt }: { img: string; w: number; h: number; alt: string }) {
  return (
    <figure className="rv-hs-side">
      <img src={`${IMG}${img}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </figure>
  );
}

function Doctor() {
  return (
    <aside className="rv-hs-doctor">
      <div className="rv-hs-doctor__photo">
        <img src={`${IMG}arushi tyagi.webp`} alt="Dr. Aarushi Kaushik Tyagi, dermatologist at Reviva Skin & Surgery Clinic" width="344" height="457" loading="lazy" decoding="async" />
      </div>
      <div className="rv-hs-doctor__body">
        <p className="rv-hs-eyebrow">Your dermatologist</p>
        <p className="rv-hs-doctor__name">Dr. Aarushi Kaushik Tyagi</p>
        <p className="rv-hs-sub">MD, DNB Dermatology</p>
        <ul className="rv-hs-facts">
          <li>
            <strong>9+</strong>
            <span>Years experience</span>
          </li>
          <li>
            <strong>15+</strong>
            <span>Treatments</span>
          </li>
        </ul>
        <a className="rv-hs-btn" href="/contact">
          Book a consultation
        </a>
      </div>
    </aside>
  );
}

// The same six treatments the text list used to show, now as photo cards.
const TREATMENTS = [
  { title: 'Acne & Acne Scar Treatment', href: '/acne-treatment', img: 'acne treatment.webp', w: 2400, h: 1350, alt: 'Acne treatment at Reviva Skin & Surgery Clinic' },
  { title: 'Laser Hair Removal & Skin Rejuvenation', href: '/laser-hair-reduction', img: 'Laser Hair Reduction.webp', w: 612, h: 408, alt: 'Laser hair reduction treatment on the legs' },
  { title: 'Hair Fall Treatment & PRP Therapy', href: '/hair', img: 'hair transplant prp.webp', w: 608, h: 320, alt: 'PRP hair treatment on the scalp' },
  { title: 'Anti-Aging Treatments & Skin Tightening', href: '/antiageing', img: 'hifu facelift hero.webp', w: 1200, h: 628, alt: 'HIFU skin tightening treatment on the face' },
  { title: 'Pigmentation & Skin Brightening Solutions', href: '/pigmentation-treatment', img: 'pigmentation hero.webp', w: 1536, h: 1224, alt: 'Laser pigmentation treatment on the face' },
  { title: 'Hydrafacial & Advanced Cosmetic Procedures', href: '/hydra-facial', img: 'hydra facial hero.webp', w: 1024, h: 1024, alt: 'Hydrafacial treatment' },
];

function Treatments() {
  return (
    <div className="rv-hs-cards">
      {TREATMENTS.map((t) => (
        <a className="rv-hs-card" href={t.href} key={t.href}>
          <img src={`${IMG}${t.img}`} alt={t.alt} width={t.w} height={t.h} loading="lazy" decoding="async" />
          <span className="rv-hs-card__label">
            <span>{t.title}</span>
            <em aria-hidden="true">→</em>
          </span>
        </a>
      ))}
    </div>
  );
}

const CLINIC = [
  { img: 'noida 7.webp', alt: 'Reviva Skin & Surgery Clinic entrance in Noida' },
  { img: 'noida 2.webp', alt: 'Treatment room at Reviva Skin & Surgery Clinic, Noida' },
  { img: 'noida 3.webp', alt: 'Laser treatment room at Reviva Skin & Surgery Clinic, Noida' },
  { img: 'noida 4.webp', alt: 'Waiting area at Reviva Skin & Surgery Clinic, Noida' },
];

function Clinic() {
  return (
    <div className="rv-hs-block">
      <div className="rv-hs-clinic">
        {CLINIC.map((c) => (
          <figure key={c.img}>
            <img src={`${IMG}${c.img}`} alt={c.alt} width="1200" height="1600" loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <a className="rv-hs-btn" href="/noida">
        Clinic address &amp; timings
      </a>
    </div>
  );
}

export function HomeSlot({ slot }: { slot?: string }) {
  switch (slot) {
    case 'homeIntro':
      return <Side img="skin hero home.webp" w={1024} h={1024} alt="Skin treatment at Reviva Skin & Surgery Clinic" />;
    case 'homeDoctor':
      return <Doctor />;
    case 'homeTreatments':
      return <Treatments />;
    case 'homeAdvanced':
      return <Side img="fire and ice facial hero.webp" w={1080} h={1080} alt="Cooling facial treatment at Reviva Skin & Surgery Clinic" />;
    case 'homeClinic':
      return <Clinic />;
    default:
      return null;
  }
}
