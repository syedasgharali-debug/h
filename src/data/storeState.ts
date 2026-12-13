import { Candle, CandleCollection, CANDLES, STUDIO_IMAGERY } from './candles';

export interface ProductOverride {
  number?: string;
  name?: string;
  slug?: string;
  productType?: string;
  price?: number;
  originalPrice?: number;
  available?: boolean;
  collection?: CandleCollection;
  secondaryCollections?: CandleCollection[];
  tagline?: string;
  fragrance?: string;
  scentSummary?: string;
  shortSummary?: string;
  scentPyramid?: Candle['scentPyramid'];
  description?: string[];
  highlights?: string[];
  specs?: Candle['specs'];
  specRows?: { label: string; value: string }[];
  careList?: string[];
  image?: string;
  galleryImages?: string[];
  galleryLabels?: string[];
  fragranceVariants?: string[];
  variantSwatches?: { name: string; colorHex: string; image?: string }[];
}

export type ProductOverrideMap = Record<string, ProductOverride>;

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Reviewed' | 'Resolved';
  webhookDelivered?: boolean;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  source: 'homepage' | 'footer' | 'bath-body-waitlist';
  createdAt: string;
}

export interface SiteContentConfig {
  featuredProductIds: string[]; // Admin-selected 4–6 products for Homepage Section 3
  featuredCollectionSlug: CollectionSlug; // Admin-selected collection for Homepage Section 4
  ourStoryHeroSubtitle: string;
  ourStoryIntro: string;
  aboutUsSummary: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  contactHours: string;
  onlinePaymentEnabled: boolean;
  codPaymentEnabled: boolean;
}

export type CollectionSlug =
  | 'candles'
  | 'bath-body'
  | 'gift-sets'
  | 'festive'
  | 'sculptural'
  | 'premium-gifts'
  | 'botanical'
  | 'woody-amber'
  | 'floral-citrus'
  | 'gifts-under-499'
  | 'iced-cafe'
  | 'not-edible'
  | 'woody-botanical';

export interface CollectionMeta {
  slug: CollectionSlug;
  title: string;
  eyebrow: string;
  description: string;
  bannerImage: string;
  collectionFilter?: CandleCollection;
  isSpecial?:
    | 'all-candles'
    | 'gift-sets'
    | 'bath-body'
    | 'gifts-under-499'
    | 'iced-cafe'
    | 'not-edible'
    | 'woody-botanical';
}

export const COLLECTION_META_MAP: Record<CollectionSlug, CollectionMeta> = {
  candles: {
    slug: 'candles',
    title: 'All Candles',
    eyebrow: 'COMPLETE CANDLE COLLECTION',
    description:
      'Every small-batch scented candle poured at the GLORYA Raipur studio — from festive sculpted silhouettes and fluted pillars to botanical ceramic vessels.',
    bannerImage: CANDLES[4]?.image ?? STUDIO_IMAGERY.heroWinter,
    isSpecial: 'all-candles',
  },
  festive: {
    slug: 'festive',
    title: 'Festive Collection',
    eyebrow: 'CELEBRATION & SEASONAL EDITIONS',
    description:
      'Handcrafted festive editions designed to illuminate Diwali gatherings, winter celebrations, and intimate home rituals — featuring Mini Bubble, Ladoo Luxe, and Winter Wonderland.',
    bannerImage: CANDLES[0]?.image ?? STUDIO_IMAGERY.winterEmeraldGlass,
    collectionFilter: 'Festive Collection',
  },
  sculptural: {
    slug: 'sculptural',
    title: 'Sculptural Collection',
    eyebrow: 'ARCHITECTURAL WAX FORMS',
    description:
      'Statement sculptural candles crafted with fluted silhouettes and dramatic vertical presence — poured to elevate dining tables, consoles, and serene interiors.',
    bannerImage: CANDLES[2]?.image ?? STUDIO_IMAGERY.flutedBeige,
    collectionFilter: 'Sculptural Collection',
  },
  'premium-gifts': {
    slug: 'premium-gifts',
    title: 'Premium Gift Collection',
    eyebrow: 'CURATED KEEPSAKE BOXES',
    description:
      'Ribbon-finished keepsake presentation sets featuring delicate hand-poured floral forms and refined fragrance profiles tailored for weddings, housewarmings, and milestone gifting.',
    bannerImage: CANDLES[3]?.image ?? STUDIO_IMAGERY.winterSculpted,
    collectionFilter: 'Premium Gift Collection',
  },
  'gift-sets': {
    slug: 'gift-sets',
    title: 'Gift Sets',
    eyebrow: 'THE ART OF GIFTING',
    description:
      'Ready-to-gift boxed sets and sculptural keepsakes handcrafted for Diwali hampers, bridal favours, and thoughtful occasions across India.',
    bannerImage: CANDLES[3]?.image ?? STUDIO_IMAGERY.winterSculpted,
    isSpecial: 'gift-sets',
  },
  'bath-body': {
    slug: 'bath-body',
    title: 'Bath & Body',
    eyebrow: 'ATELIER PREVIEW · COMING SOON',
    description:
      'Botanical bath salts, hand-milled soaps, and body oils currently in small-batch formulation at our Raipur studio.',
    bannerImage: STUDIO_IMAGERY.atelierPouring,
    isSpecial: 'bath-body',
  },
  botanical: {
    slug: 'botanical',
    title: 'Botanical',
    eyebrow: 'VERDANT & HERBAL NOTES',
    description:
      'Crisp green fig leaf, crushed eucalyptus, garden rosemary, and serene herbal accords poured in clean-burning soy and coconut wax.',
    bannerImage: STUDIO_IMAGERY.winterEmeraldGlass,
    collectionFilter: 'Botanical',
  },
  'woody-amber': {
    slug: 'woody-amber',
    title: 'Woody & Amber',
    eyebrow: 'WARM RESINOUS DEPTH',
    description:
      'Smoked Mysore sandalwood, Atlas cedar, roasted oud, and warm amber compositions tailored for meditative evenings and architectural spaces.',
    bannerImage: STUDIO_IMAGERY.obsidianNoir,
    collectionFilter: 'Woody & Amber',
  },
  'floral-citrus': {
    slug: 'floral-citrus',
    title: 'Floral & Citrus',
    eyebrow: 'LUMINOUS BLOOMS & ZEST',
    description:
      'Velvet rose petals, coastal neroli, jasmine sambac, and bright bergamot blends that refresh interiors with understated radiance.',
    bannerImage: STUDIO_IMAGERY.flutedBeige,
    collectionFilter: 'Floral & Citrus',
  },
  'gifts-under-499': {
    slug: 'gifts-under-499',
    title: 'Curated Gift Sets Under ₹499',
    eyebrow: 'CHRISTMAS & WINTER GIFTING · 30% OFF',
    description:
      'Thoughtful, gift-ready sculptural candles, festive bubble cubes, wooden spice bowls, and keepsake boxes crafted for effortless seasonal gifting under ₹499.',
    bannerImage:
      CANDLES.find((c) => c.id === 'glorya-11')?.image ?? STUDIO_IMAGERY.winterSculpted,
    isSpecial: 'gifts-under-499',
  },
  'iced-cafe': {
    slug: 'iced-cafe',
    title: 'Artisanal Iced Café Series',
    eyebrow: 'SCULPTURAL GEL & CREAM WAX TUMBLERS',
    description:
      'Hand-layered clear glass tumblers blending creamy marbled wax with translucent mineral gel ice cubes in roasted espresso, wild blueberry milk, and ceremonial Uji matcha.',
    bannerImage:
      CANDLES.find((c) => c.id === 'glorya-08')?.image ?? STUDIO_IMAGERY.flutedBeige,
    isSpecial: 'iced-cafe',
  },
  'not-edible': {
    slug: 'not-edible',
    title: 'Not Edible, Though',
    eyebrow: 'ICED LATTE & ARTISANAL MITHAI SERIES',
    description:
      'Playfully realistic artisanal candles inspired by Indian mithai platters, iced coffee lattes, wild blueberry milk, and ceremonial matcha — hand-poured strictly for scent and glow.',
    bannerImage:
      CANDLES.find((c) => c.id === 'glorya-08')?.image ?? STUDIO_IMAGERY.flutedBeige,
    isSpecial: 'not-edible',
  },
  'woody-botanical': {
    slug: 'woody-botanical',
    title: 'Woody & Botanical',
    eyebrow: 'FOREST WOODS, SPICES & VERDANT HERBS',
    description:
      'Grounding compositions of Mysore sandalwood, Atlas cedar, roasted spices, evergreen pine, and crushed botanical leaves poured in clean-burning wax.',
    bannerImage:
      CANDLES.find((c) => c.id === 'glorya-11')?.image ?? STUDIO_IMAGERY.obsidianNoir,
    isSpecial: 'woody-botanical',
  },
};

export const CORE_COLLECTIONS: CollectionSlug[] = [
  'festive',
  'sculptural',
  'premium-gifts',
  'botanical',
  'woody-amber',
  'floral-citrus',
];

export const COLLECTION_NAME_TO_SLUG: Record<CandleCollection, CollectionSlug> = {
  'Festive Collection': 'festive',
  'Festive Gift Collection': 'festive',
  'Sculptural Collection': 'sculptural',
  'Premium Gift Collection': 'premium-gifts',
  Winter: 'festive',
  Botanical: 'botanical',
  'Woody & Amber': 'woody-amber',
  'Floral & Citrus': 'floral-citrus',
};

export const DEFAULT_FEATURED_PRODUCT_IDS: string[] = [
  'glorya-01', // Mini Bubble Candle Set of 4
  'glorya-02', // Ladoo Luxe Candle Set
  'glorya-03', // Sculpted Fluted Pillar Candle
  'glorya-05', // Winter Wonderland Candle
];

export const DEFAULT_SITE_CONTENT: SiteContentConfig = {
  featuredProductIds: DEFAULT_FEATURED_PRODUCT_IDS,
  featuredCollectionSlug: 'premium-gifts',
  ourStoryHeroSubtitle:
    'Born from a devotion to quiet daily rituals and sculptural wax craft, GLORYA brings together tactile silhouettes, clean-burning soy blends, and refined botanical fragrance.',
  ourStoryIntro:
    'GLORYA began with a simple belief: the objects that live in your home should invite stillness. Every candle is poured by hand in small batches at our Raipur studio — shaped with patient attention to proportion, scent throw, and the gentle light of an unhurried flame.',
  aboutUsSummary:
    'GLORYA is a handcrafted Indian candle and home fragrance house dedicated to small-batch soy and botanical wax creations, sculptural pillars, ceramic vessels, and curated gift sets delivered Pan-India.',
  contactEmail: 'gloryacandle@gmail.com',
  contactPhone: '+91 78288 92842',
  contactAddress: 'New Rajendra Nagar, Raipur, Chhattisgarh 492001, India',
  contactHours: 'Monday – Saturday · 10:00 AM – 7:00 PM IST',
  onlinePaymentEnabled: true,
  codPaymentEnabled: true,
};

export const PRODUCT_OVERRIDES_KEY = 'glorya_product_overrides_v1';
export const CUSTOM_PRODUCTS_KEY = 'glorya_custom_products_v1';
export const DELETED_PRODUCTS_KEY = 'glorya_deleted_products_v1';
export const SITE_CONTENT_KEY = 'glorya_site_content_v1';
export const INQUIRIES_STORAGE_KEY = 'glorya_contact_inquiries_v1';
export const NEWSLETTER_STORAGE_KEY = 'glorya_newsletter_subscribers_v1';

export type ManagedCandle = Candle & {
  available: boolean;
  originalPrice?: number;
  fragranceFamily: string;
  normalizedProductType: string;
};

export function deriveFragranceFamily(candle: Candle): string {
  const combined = `${candle.fragrance ?? ''} ${candle.scentSummary} ${candle.collection}`.toLowerCase();
  if (combined.includes('lavender') || combined.includes('rose')) {
    return 'Lavender & Rose';
  }
  if (combined.includes('pine') || combined.includes('vanilla') || combined.includes('winter')) {
    return 'Winter Pine & Vanilla';
  }
  if (candle.collection === 'Woody & Amber') return 'Woody & Amber';
  if (candle.collection === 'Botanical') return 'Botanical & Herbal';
  if (candle.collection === 'Floral & Citrus') return 'Floral & Citrus';
  return 'Signature Botanical';
}

export function deriveProductType(candle: Candle): string {
  if (candle.productType) {
    if (candle.productType.toLowerCase().includes('pillar')) return 'Sculptural Pillar Candle';
    if (candle.productType.toLowerCase().includes('ceramic')) return 'Ceramic Vessel Candle';
    return 'Decorative Scented Candle';
  }
  return 'Artisan Vessel Candle';
}

export function applyProductOverrides(
  baseCandles: Candle[],
  overrides: ProductOverrideMap,
  customProducts: Candle[] = [],
  deletedIds: string[] = []
): ManagedCandle[] {
  const deletedSet = new Set(deletedIds);
  const combined = [...baseCandles, ...customProducts].filter(
    (candle) => !deletedSet.has(candle.id)
  );

  return combined.map((candle) => {
    const ov = overrides[candle.id];
    const merged: Candle = {
      ...candle,
      number: ov?.number?.trim() ? ov.number.trim() : candle.number,
      name: ov?.name?.trim() ? ov.name.trim() : candle.name,
      slug: ov?.slug?.trim() ? ov.slug.trim() : candle.slug,
      productType: ov?.productType !== undefined ? ov.productType : candle.productType,
      price: typeof ov?.price === 'number' && ov.price > 0 ? ov.price : candle.price,
      collection: ov?.collection ?? candle.collection,
      secondaryCollections:
        ov?.secondaryCollections !== undefined
          ? ov.secondaryCollections
          : candle.secondaryCollections,
      tagline: ov?.tagline !== undefined ? ov.tagline : candle.tagline,
      fragrance: ov?.fragrance !== undefined ? ov.fragrance : candle.fragrance,
      scentSummary: ov?.scentSummary !== undefined ? ov.scentSummary : candle.scentSummary,
      shortSummary: ov?.shortSummary !== undefined ? ov.shortSummary : candle.shortSummary,
      scentPyramid: ov?.scentPyramid ?? candle.scentPyramid,
      description:
        ov?.description && ov.description.length > 0 ? ov.description : candle.description,
      highlights: ov?.highlights ?? candle.highlights,
      specs: ov?.specs ?? candle.specs,
      specRows: ov?.specRows ?? candle.specRows,
      careList: ov?.careList ?? candle.careList,
      image: ov?.image && ov.image.trim() ? ov.image.trim() : candle.image,
      galleryImages: ov?.galleryImages ?? candle.galleryImages,
      galleryLabels: ov?.galleryLabels ?? candle.galleryLabels,
      fragranceVariants: ov?.fragranceVariants ?? candle.fragranceVariants,
      variantSwatches: ov?.variantSwatches ?? candle.variantSwatches,
    };
    const resolvedOriginalPrice =
      ov && 'originalPrice' in ov ? ov.originalPrice : candle.originalPrice;
    return {
      ...merged,
      available: ov?.available !== undefined ? ov.available : true,
      originalPrice:
        typeof resolvedOriginalPrice === 'number' && resolvedOriginalPrice > merged.price
          ? resolvedOriginalPrice
          : undefined,
      fragranceFamily: deriveFragranceFamily(merged),
      normalizedProductType: deriveProductType(merged),
    };
  });
}

export function loadCustomProducts(): Candle[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Candle[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomProducts(products: Candle[]): void {
  try {
    window.localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function loadDeletedProductIds(): string[] {
  try {
    const raw = window.localStorage.getItem(DELETED_PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDeletedProductIds(ids: string[]): void {
  try {
    window.localStorage.setItem(DELETED_PRODUCTS_KEY, JSON.stringify(ids));
  } catch {
    // Safe fallback
  }
}

export function getCandlesForCollection(
  candles: ManagedCandle[],
  slug: CollectionSlug
): ManagedCandle[] {
  const meta = COLLECTION_META_MAP[slug];
  if (!meta) return [];
  if (meta.isSpecial === 'all-candles') return candles;
  if (meta.isSpecial === 'gift-sets') {
    return candles.filter(
      (c) =>
        c.collection === 'Premium Gift Collection' ||
        c.collection === 'Festive Collection' ||
        c.collection === 'Festive Gift Collection' ||
        c.collection === 'Sculptural Collection'
    );
  }
  if (meta.isSpecial === 'bath-body') {
    return [];
  }
  if (meta.isSpecial === 'gifts-under-499') {
    return candles.filter((c) => c.price <= 499);
  }
  if (meta.isSpecial === 'iced-cafe') {
    return candles.filter((c) => c.name.toLowerCase().startsWith('ice '));
  }
  if (meta.isSpecial === 'not-edible') {
    return candles.filter(
      (c) =>
        c.name.toLowerCase().startsWith('ice ') ||
        c.id === 'glorya-07' ||
        c.id === 'glorya-02'
    );
  }
  if (meta.isSpecial === 'woody-botanical') {
    return candles.filter(
      (c) =>
        c.collection === 'Woody & Amber' ||
        c.collection === 'Botanical' ||
        c.secondaryCollections?.includes('Woody & Amber') ||
        c.secondaryCollections?.includes('Botanical')
    );
  }
  if (slug === 'festive') {
    return candles.filter(
      (c) =>
        c.collection === 'Festive Collection' ||
        c.collection === 'Festive Gift Collection' ||
        c.secondaryCollections?.includes('Festive Collection') ||
        c.secondaryCollections?.includes('Festive Gift Collection')
    );
  }
  if (meta.collectionFilter) {
    return candles.filter(
      (c) =>
        c.collection === meta.collectionFilter ||
        c.secondaryCollections?.includes(meta.collectionFilter!)
    );
  }
  return [];
}

export function loadProductOverrides(): ProductOverrideMap {
  try {
    const raw = window.localStorage.getItem(PRODUCT_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProductOverrideMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProductOverrides(overrides: ProductOverrideMap): void {
  try {
    window.localStorage.setItem(PRODUCT_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    // Safe fallback
  }
}

export function loadSiteContent(): SiteContentConfig {
  try {
    const raw = window.localStorage.getItem(SITE_CONTENT_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SiteContentConfig>;
    const validIds = Array.isArray(parsed.featuredProductIds)
      ? parsed.featuredProductIds.filter((id) => CANDLES.some((c) => c.id === id))
      : DEFAULT_FEATURED_PRODUCT_IDS;
    const migratedEmail =
      !parsed.contactEmail || parsed.contactEmail === 'concierge@glorya.in'
        ? DEFAULT_SITE_CONTENT.contactEmail
        : parsed.contactEmail;
    const migratedPhone =
      !parsed.contactPhone || parsed.contactPhone === '+91 98765 43210'
        ? DEFAULT_SITE_CONTENT.contactPhone
        : parsed.contactPhone;
    const migratedAddress =
      !parsed.contactAddress ||
      parsed.contactAddress.includes('Kala Ghoda') ||
      parsed.contactAddress.includes('Mumbai 400001')
        ? DEFAULT_SITE_CONTENT.contactAddress
        : parsed.contactAddress;
    const migratedStoryIntro =
      !parsed.ourStoryIntro || parsed.ourStoryIntro.includes('Mumbai studio')
        ? DEFAULT_SITE_CONTENT.ourStoryIntro
        : parsed.ourStoryIntro;
    return {
      ...DEFAULT_SITE_CONTENT,
      ...parsed,
      contactEmail: migratedEmail,
      contactPhone: migratedPhone,
      contactAddress: migratedAddress,
      ourStoryIntro: migratedStoryIntro,
      featuredProductIds:
        validIds.length >= 4 && validIds.length <= 6
          ? validIds
          : DEFAULT_FEATURED_PRODUCT_IDS,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export function saveSiteContent(content: SiteContentConfig): void {
  try {
    window.localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
  } catch {
    // Safe fallback
  }
}

export function loadInquiries(): ContactInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ContactInquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiries(inquiries: ContactInquiry[]): void {
  try {
    window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
  } catch {
    // Safe fallback
  }
}

export function loadSubscribers(): NewsletterSubscriber[] {
  try {
    const raw = window.localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as NewsletterSubscriber[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubscribers(subscribers: NewsletterSubscriber[]): void {
  try {
    window.localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify(subscribers));
  } catch {
    // Safe fallback
  }
}
