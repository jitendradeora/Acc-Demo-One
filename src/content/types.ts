/** Content model for the club site. All copy lives in the sibling data modules. */
import type { IconName } from '@/components/icons';

/** An image path relative to MEDIA (the club CMS uploads folder) plus its alt text. */
export interface MediaRef {
  src: string;
  alt: string;
}

export interface NavLink {
  label: string;
  href: string;
  /** Path of the page on the live site, where it differs from href. */
  livePath?: string;
}

export interface SocialLink {
  icon: Extract<IconName, 'youtube' | 'instagram' | 'x' | 'facebook' | 'linkedin'>;
  label: string;
  url: string;
}

export interface SiteInfo {
  name: string;
  logoAlt: string;
  metaDescription: string;
  footerAbout: string;
  address: string;
  phone: string;
  email: string;
  legalEmail: string;
  maps: string;
  copyright: string;
  social: SocialLink[];
  popularSearches: string[];
  searchPlaceholder: string;
}

export interface HomeContent {
  intro: string;
  heroImg: MediaRef;
  slides: { title: string; url: string | null }[];
  missionTitle: string;
  mission: string;
  missionImg: MediaRef;
  objectives: string[];
  missionMore: { label: string; href: string };
  newsletterTitle: string;
  newsletterText: string;
  newsletterPlaceholder: string;
  newsletterBtn: string;
}

export interface AboutContent {
  title: string;
  lead: string;
  chairmanImg: MediaRef;
  blocks: { title: string; text: string }[];
  valuesTitle: string;
  values: { title: string; text: string }[];
  boardTitle: string;
  boardLead: string;
  board: { name: string; role: string; img: string; alt: string }[];
  historyTitle: string;
  historyLead: string;
  history: { title: string; text: string; img: string }[];
  closing: string;
}

/**
 * Rich text is a list of lines: a line starting with "## " is a sub-heading,
 * anything else is a paragraph. `null` means the body still has to be migrated.
 */
export type Body = string[] | null;

export interface NewsItem {
  id: number;
  cat: string;
  date: string;
  title: string;
  img: string;
  excerpt: string;
  body: Body;
  /** false = reachable by URL but not shown in the listing (as on the live site). */
  listed: boolean;
  tags: string[];
}

export interface EventItem {
  id: number;
  cat: string;
  date: string;
  time: string;
  mode: string;
  title: string;
  img: string;
  body: string[];
  facts: { label: string; value: string }[];
}

export interface ArticleItem {
  id: number;
  date: string;
  author: string;
  title: string;
  img: string;
  excerpt: string;
  body: Body;
}

export interface GalleryContent {
  title: string;
  lead: string;
  cats: string[];
  items: { title: string; cat: string; img: string }[];
}

export type ProgramKey = 'kids' | 'social' | 'culture' | 'art' | 'sport';

export interface ProgramsContent {
  title: string;
  lead: string;
  items: { key: ProgramKey; title: string; text: string; items: string[] }[];
}

export interface ServicesContent {
  title: string;
  lead: string;
  cta: string;
  items: { icon: IconName; title: string; text: string; href: string }[];
}

export interface BenefitsContent {
  title: string;
  lead: string;
  subTitle: string;
  subLead: string;
  items: { icon: IconName; title: string; text: string }[];
  ctaTitle: string;
  ctaText: string;
}

export interface PublicationsContent {
  url: string;
  about: string;
  tabs: string[];
  items: { title: string; slug: string }[];
}

/* ---------------------------------------------------------------- forms */
interface FieldBase {
  label: string;
  name: string;
  required: boolean;
  /** Span both columns of the form grid. */
  full?: boolean;
}
export type FieldSpec =
  | (FieldBase & { type: 'text' | 'email' | 'tel' | 'number' | 'date' | 'time' | 'textarea' | 'checkbox' })
  | (FieldBase & { type: 'select' | 'radio'; options: string[] })
  | (FieldBase & { type: 'cards'; options: { title: string; note: string }[] })
  | (FieldBase & { type: 'file'; hint: string });

export interface FormSection {
  title: string;
  fields: FieldSpec[];
}

export interface JoinForm {
  title: string;
  lead: string;
  fields: FieldSpec[];
  submit: string;
  back: string;
}

export interface ContactForm {
  title: string;
  lead: string;
  fields: FieldSpec[];
  submit: string;
  mapsLabel: string;
}

export interface RegistrationForm {
  title: string;
  lead: string;
  sections: FormSection[];
  agree: string;
  declaration: string;
  terms: string[];
  submit: string;
}

export interface BookingForm {
  title: string;
  lead: string;
  noticeTitle: string;
  notice: string[];
  sections: FormSection[];
  termsTitle: string;
  terms: string;
  sign: string;
  agree: string;
  submit: string;
  asideTitle?: string;
  aside?: string[];
}

export interface LegalContent {
  title: string;
  lead: string;
  updated: string;
  blocks: { kind: 'h2' | 'h3' | 'p' | 'li'; text: string }[];
}
