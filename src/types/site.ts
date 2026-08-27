export type LinkTarget = "_self" | "_blank";

export interface LinkItem {
  label: string;
  href: string;
  target?: LinkTarget;
  rel?: string;
}

export interface ActionLink extends LinkItem {
  ariaLabel?: string;
}

export interface BrandConfig {
  name: string;
  role: string;
  initials: string;
  logo?: string;
  description?: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface SeoConfig {
  title: string;
  description: string;
  siteUrl?: string;
  canonical?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
  noindex?: boolean;
}

export interface ThemeConfig {
  colorScheme: "light" | "dark";
  variables: Record<`--${string}`, string>;
}

export interface SiteAssetsConfig {
  faviconSvg?: string;
  faviconIco?: string;
  preloadImages?: string[];
}

export interface HeaderConfig {
  cta?: ActionLink;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroConfig {
  eyebrow: string;
  title: string;
  lead: string;
  image?: ImageAsset;
  primaryAction: ActionLink;
  secondaryAction?: ActionLink;
  stats?: HeroStat[];
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  lead?: string;
}

export interface BenefitItem {
  title: string;
  text: string;
  icon: string;
}

export interface ProductItem {
  title: string;
  text: string;
  image: ImageAsset;
  bullets?: string[];
  usageExamples?: string[];
  action: ActionLink;
}

export interface MetalworkConfig {
  title: string;
  text: string;
  itemTitle: string;
  itemText: string;
  image?: ImageAsset;
  action?: ActionLink;
}

export interface ProductsConfig {
  intro: SectionIntro;
  items: ProductItem[];
  metalwork?: MetalworkConfig;
}

export interface AboutConfig extends SectionIntro {
  body: string[];
  highlights: string[];
  image?: ImageAsset;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface ProcessConfig {
  intro: SectionIntro;
  steps: ProcessStep[];
}

export interface GalleryItem {
  title: string;
  category: string;
  image: ImageAsset;
}

export interface GalleryConfig {
  intro: SectionIntro;
  items: GalleryItem[];
}

export interface TrustItem {
  value: string;
  label: string;
}

export interface TrustConfig {
  intro: SectionIntro;
  items: TrustItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqConfig {
  intro: SectionIntro;
  items: FaqItem[];
}

export interface CtaConfig {
  eyebrow: string;
  title: string;
  text: string;
  primaryAction: ActionLink;
  secondaryAction?: ActionLink;
}

export interface ContactConfig extends SectionIntro {
  company: string;
  address: string[];
  email?: string;
  phone: string;
  city?: string;
  emailActionLabel?: string;
}

export interface LegalConfig {
  title: string;
  description: string;
  lead: string;
  operatorName: string;
  brandName: string;
  address: string;
  email?: string;
  phone?: string;
  taxNumber?: string;
  registrationAuthority?: string;
  registrationNumber?: string;
  hostingProvider?: string;
  hostingProviderAddress?: string;
  hostingProviderEmail?: string;
  activity: string;
  updatedAt: string;
}

export interface FooterConfig {
  description: string;
  phone: string;
  email?: string;
  facebook?: LinkItem;
  copyright?: string;
  links: LinkItem[];
}

export type LandingSectionId =
  | "hero"
  | "benefits"
  | "products"
  | "about"
  | "process"
  | "gallery"
  | "trust"
  | "faq"
  | "cta"
  | "contact";

export interface LandingSectionConfig {
  id: LandingSectionId;
  enabled?: boolean;
}

export interface LandingConfig {
  sections: LandingSectionConfig[];
}

export interface SiteConfig {
  lang: string;
  seo: SeoConfig;
  brand: BrandConfig;
  theme: ThemeConfig;
  assets: SiteAssetsConfig;
  header: HeaderConfig;
  navigation: LinkItem[];
  landing: LandingConfig;
  hero: HeroConfig;
  benefitsIntro: SectionIntro;
  benefits: BenefitItem[];
  products: ProductsConfig;
  about: AboutConfig;
  process: ProcessConfig;
  gallery: GalleryConfig;
  trust: TrustConfig;
  faq: FaqConfig;
  cta: CtaConfig;
  contact: ContactConfig;
  legal: LegalConfig;
  footer: FooterConfig;
  schema?: Record<string, unknown>;
}
