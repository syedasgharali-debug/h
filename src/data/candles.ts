export type CandleCollection =
  | 'Festive Collection'
  | 'Sculptural Collection'
  | 'Premium Gift Collection'
  | 'Winter'
  | 'Botanical'
  | 'Woody & Amber'
  | 'Floral & Citrus';

export type VesselShape =
  | 'emerald-glass'
  | 'low-bowl'
  | 'cylinder'
  | 'fluted'
  | 'tapered'
  | 'dome'
  | 'footed-bowl'
  | 'arch-vessel';

export interface CareInstructionTab {
  id: 'memory-ring' | 'wick-trimming' | 'safety';
  title: string;
  summary: string;
  steps: string[];
}

export interface ScentPyramid {
  top: string;
  heart: string;
  base: string;
}

export interface CandleSpecs {
  burnTime: string;
  wax: string;
  wick: string;
  netWeight: string;
  vessel: string;
  dimensions: string;
}

export interface Candle {
  id: string;
  slug: string;
  number: string;
  name: string;
  brand?: string;
  productType?: string;
  collection: CandleCollection;
  price: number; // Price in Indian Rupees (INR)
  tagline: string;
  fragrance?: string;
  fragranceVariants?: string[];
  scentSummary: string;
  shortSummary?: string;
  scentPyramid: ScentPyramid;
  description: string[];
  highlights: string[];
  specs: CandleSpecs;
  specRows?: { label: string; value: string }[];
  careTabs: CareInstructionTab[];
  careList?: string[];
  artisanNote?: string;
  editionNote?: string;
  isFlagship?: boolean;
  isFeatured?: boolean;
  image?: string;
  galleryImages?: string[];
  galleryLabels?: string[];
  vesselDesign: {
    shape: VesselShape;
    vesselHex: '#FFFFFF' | '#D8C3A5' | '#064E3B' | '#171717';
    backdropHex: '#D8C3A5';
    motif: 'winter-evergreen' | 'fluted-ribs' | 'minimal-plaque' | 'botanical-stem' | 'arch-relief';
  };
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export const STUDIO_IMAGERY = {
  heroWinter: '/src/assets/images/hero_winter_wonderland_1796394969669.jpg',
  winterEmeraldGlass: '/src/assets/images/product_emerald_fig_1796394971497.jpg',
  winterSculpted: '/src/assets/images/product_winter_wonderland_1796394972086.jpg',
  flutedBeige: '/src/assets/images/product_fluted_beige_1796394973226.jpg',
  obsidianNoir: '/src/assets/images/product_smoked_sandalwood_1796394973678.jpg',
  atelierPouring: '/src/assets/images/craft_atelier_pouring_1796394974608.jpg',
} as const;

export const CANDLE_COLLECTIONS: CandleCollection[] = [
  'Festive Collection',
  'Sculptural Collection',
  'Premium Gift Collection',
  'Winter',
  'Botanical',
  'Woody & Amber',
  'Floral & Citrus',
];

export const STANDARD_CARE_TABS: CareInstructionTab[] = [
  {
    id: 'memory-ring',
    title: 'First Burn Memory Ring',
    summary: 'Establish an even melt pool across the entire vessel surface on the initial lighting.',
    steps: [
      'Allow the candle to burn continuously for 2.5 to 3 hours on its first lighting until liquid wax reaches the vessel edge.',
      'Soy and coconut wax retains a thermal memory; preventing tunneling on the first burn preserves full longevity.',
      'Never burn for longer than 4 consecutive hours to protect delicate botanical fragrance oils from overheating.',
    ],
  },
  {
    id: 'wick-trimming',
    title: 'Wick Trimming (5mm)',
    summary: 'Maintain a crisp, soot-free flame before every lighting ritual.',
    steps: [
      'Before each lighting, trim the unbleached braided cotton wick to exactly 5 mm using clean wick trimmers.',
      'Remove any carbon mushrooming or loose wick debris from the wax surface prior to lighting.',
      'Recenter the wick gently with a snuffer while the wax is still warm if it drifts toward the vessel wall.',
    ],
  },
  {
    id: 'safety',
    title: 'Safety Guidelines',
    summary: 'Mindful placement ensures serene, protected enjoyment.',
    steps: [
      'Always place the vessel on a level, stable, heat-resistant surface away from drafts, fans, curtains, and open vents.',
      'Keep burning candles strictly out of reach of children, pets, and flammable décor.',
      'Never leave a lit candle unattended, and discontinue burning when 10 mm of wax remains at the base of the vessel.',
    ],
  },
];

export const CANDLES: Candle[] = [
  // =========================================================================
  // PRODUCT #1 — FESTIVE COLLECTION (01)
  // =========================================================================
  {
    id: 'glorya-01',
    slug: 'mini-bubble-candle-set-of-4',
    number: '01',
    name: 'Mini Bubble Candle Set of 4',
    brand: 'GLORYA',
    productType: 'Decorative Scented Candles',
    collection: 'Festive Collection',
    price: 1299,
    tagline: 'Four Little Bubbles, Endless Charm.',
    fragrance: 'Lavender',
    scentSummary: 'Soothing French Lavender, Soft Botanical Wax',
    shortSummary:
      'Handcrafted set of four mini bubble cube candles in red, ivory, and emerald green infused with soothing Lavender.',
    scentPyramid: {
      top: 'Soothing French Lavender',
      heart: 'Soft Botanical Wax, Lavender Blossom',
      base: 'Gentle Herbal Finish, Warm Festive Musk',
    },
    description: [
      'Four Little Bubbles, Endless Charm. Add a playful and festive touch to your space with GLORYA’s Mini Bubble Candle Set. This beautiful set of four handcrafted bubble candles features a charming combination of red, ivory and emerald green shades, finished with delicate golden accents and decorative ribbons. Infused with a soothing Lavender fragrance, these little decorative candles bring together beautiful design and a delightful fragrance experience. Perfect for festive decorations, thoughtful gifting, coffee table styling and creating cosy moments. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Set of 4 mini bubble candles',
      'Unique bubble cube design',
      'Beautiful festive colour combination',
      'Soothing Lavender fragrance',
      'Handcrafted decorative details',
      'Perfect for gifting and home décor',
    ],
    specs: {
      burnTime: '4 Pieces',
      wax: 'Soft Botanical Scented Wax',
      wick: 'Cotton Wick',
      netWeight: '130 g',
      vessel: 'Mini Bubble Cube',
      dimensions: '3 cm (H) × 3.5 cm (D)',
    },
    specRows: [
      { label: 'Product Name', value: 'Mini Bubble Candle Set of 4' },
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Scented Candles' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Quantity', value: '4 Candles' },
      { label: 'Height', value: '3 cm' },
      { label: 'Diameter', value: '3.5 cm' },
      { label: 'Total Weight', value: '130 g' },
      { label: 'Approx. Weight per Candle', value: '32.5 g' },
      { label: 'Fragrance', value: 'Lavender' },
      { label: 'Colour', value: 'Red, Ivory & Emerald Green' },
      { label: 'Design', value: 'Mini Bubble Cube' },
      { label: 'Wick', value: 'Cotton Wick' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Place on a heat-resistant surface.',
      'Keep away from children and pets.',
      'Never leave a burning candle unattended.',
      'Keep away from flammable objects.',
    ],
    editionNote: 'Set of 4 Gift Box',
    isFlagship: true,
    isFeatured: true,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.59.19_cdbd1a15.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.59.19_cdbd1a15.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_13.59.18_11604890.jpeg',
    ],
    galleryLabels: ['Gift Box View', 'Styled Set View'],
    vesselDesign: {
      shape: 'emerald-glass',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-02',
    slug: 'ladoo-luxe-candle-set',
    number: '02',
    name: 'Ladoo Luxe Candle Set',
    brand: 'GLORYA',
    productType: 'Decorative Scented Candle',
    collection: 'Festive Collection',
    price: 1199,
    tagline: 'Sweet Looks, Beautiful Moments.',
    fragrance: 'Lavender / Rose',
    fragranceVariants: ['Lavender', 'Rose'],
    scentSummary: 'Soothing Lavender, Velvet Indian Rose',
    shortSummary:
      'Handcrafted set of four ladoo-inspired textured sculptural candles in vibrant orange with delicate silver accents, available in Lavender & Rose.',
    scentPyramid: {
      top: 'Soothing Lavender, Fresh Rose Petal',
      heart: 'Velvet Indian Rose, Soft Floral Wax',
      base: 'Warm Festive Musk, Clean Botanical Finish',
    },
    description: [
      'Sweet Looks, Beautiful Moments. Bring a festive touch to your celebrations with GLORYA’s Ladoo Luxe Candle Set. Inspired by the traditional Indian ladoo, this unique set of four handcrafted decorative candles features a beautiful textured design in a vibrant orange shade, complemented by delicate silver accents. Available in two delightful fragrance options – Lavender and Rose – these charming candles combine traditional inspiration with modern artistic design. Perfect for festive celebrations, Diwali gifting, wedding favours, return gifts and adding a unique decorative touch to your home. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Set of 4 ladoo-inspired candles',
      'Unique textured sculptural design',
      'Beautiful vibrant orange colour',
      'Elegant silver decorative accents',
      'Available in Lavender and Rose fragrances',
      'Handcrafted with attention to detail',
      'Ideal for festive gifting and home décor',
    ],
    specs: {
      burnTime: 'Set of 4',
      wax: 'Handcrafted Scented Wax',
      wick: 'Cotton Wick',
      netWeight: '95 g',
      vessel: 'Ladoo Inspired Sculptural',
      dimensions: '3.5 cm (H) × 3 cm (D)',
    },
    specRows: [
      { label: 'Product Name', value: 'Ladoo Luxe Candle Set' },
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Scented Candle' },
      { label: 'Collection', value: 'Festive Gift Collection' },
      { label: 'Quantity', value: 'Set of 4 (4 pieces)' },
      { label: 'Height', value: '3.5 cm' },
      { label: 'Diameter', value: '3 cm' },
      { label: 'Total Weight', value: '95 g' },
      { label: 'Approx. Weight per Candle', value: '23.75 g' },
      { label: 'Colour', value: 'Orange' },
      { label: 'Fragrance Variants', value: 'Lavender & Rose' },
      { label: 'Design', value: 'Ladoo Inspired' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Place on a heat-resistant surface.',
      'Keep away from children and pets.',
      'Never leave a burning candle unattended.',
      'Keep away from flammable materials.',
    ],
    artisanNote:
      'Each candle is handcrafted, so slight variations in texture and finish may occur.',
    editionNote: 'Festive Gift Collection',
    isFeatured: true,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.45__1__3dab291a.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.45__1__3dab291a.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.45__3__a8b082c9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.45__2__b38b120b.jpeg',
    ],
    galleryLabels: ['GLORYA Gift Box', 'Open Box Detail', 'Lit Festive View'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-03',
    slug: 'sculpted-fluted-pillar-candle',
    number: '03',
    name: 'Sculpted Fluted Pillar Candle',
    brand: 'GLORYA',
    productType: 'Decorative Pillar Candle',
    collection: 'Sculptural Collection',
    price: 1899,
    tagline: 'Elegance That Stands Tall.',
    fragrance: 'Lavender / Rose',
    fragranceVariants: ['Lavender', 'Rose'],
    scentSummary: 'Soothing Lavender, Romantic Velvet Rose',
    shortSummary:
      'Tall 24 cm fluted sculptural pillar candle in a rich deep red/burgundy finish, handcrafted in Lavender & Rose fragrances.',
    scentPyramid: {
      top: 'Soothing Lavender, Fresh Rose Bud',
      heart: 'Romantic Velvet Rose, Soft Botanical Wax',
      base: 'Warm Musk, Subtle Floral Finish',
    },
    description: [
      'Elegance That Stands Tall. Make a statement with GLORYA’s Sculpted Fluted Pillar Candle, where artistic design meets timeless elegance. Featuring a beautifully elongated silhouette with intricate vertical fluted detailing and a distinctive sculptural base, this candle adds a sophisticated touch to any interior. Its rich deep red finish creates a bold yet elegant aesthetic, making it a beautiful statement piece for coffee tables, dining spaces, shelves and special occasions. Available in two delightful fragrance options – soothing Lavender and romantic Rose – it brings together decorative beauty and a lovely fragrance experience. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Unique fluted sculptural design',
      'Elegant elongated pillar shape',
      'Beautiful deep red finish',
      'Available in Lavender and Rose fragrances',
      'Handcrafted decorative detailing',
      'Perfect for modern home décor and gifting',
    ],
    specs: {
      burnTime: '24 cm Pillar',
      wax: 'Artisan Hand-Poured Wax Blend',
      wick: 'Cotton Wick',
      netWeight: '208 g',
      vessel: 'Fluted Sculptural Pillar',
      dimensions: '24 cm (H) × 10 cm (D)',
    },
    specRows: [
      { label: 'Product Name', value: 'Sculpted Fluted Pillar Candle' },
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Pillar Candle' },
      { label: 'Collection', value: 'Sculptural Collection' },
      { label: 'Design', value: 'Fluted Sculptural Design (Sculpted Fluted Base)' },
      { label: 'Colour', value: 'Deep Red / Burgundy' },
      { label: 'Height', value: '24 cm' },
      { label: 'Diameter', value: '10 cm' },
      { label: 'Weight', value: '208 g' },
      { label: 'Fragrance Options', value: 'Lavender & Rose' },
      { label: 'Wax Type', value: 'Artisan Hand-Poured Wax Blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Always place on a stable, heat-resistant surface.',
      'Keep away from curtains and flammable materials.',
      'Trim the wick before each use.',
      'Never leave a burning candle unattended.',
      'Keep away from children and pets.',
    ],
    artisanNote:
      'Each handcrafted piece may have slight variations in finish and detailing.',
    editionNote: 'Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.29__1__dfa8e072.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.29__1__dfa8e072.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.30_a3e5b267.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.29_77fb2230.jpeg',
    ],
    galleryLabels: ['Editorial View', 'Styled Pair View', 'Fluted Base Detail'],
    vesselDesign: {
      shape: 'fluted',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'fluted-ribs',
    },
  },
  {
    id: 'glorya-04',
    slug: 'snowflake-floral-candle-set',
    number: '04',
    name: 'Snowflake Floral Candle Set',
    brand: 'GLORYA',
    productType: 'Decorative Scented Candle',
    collection: 'Premium Gift Collection',
    price: 1399,
    tagline: 'Three Petals of Elegance.',
    fragrance: 'Lavender / Rose',
    fragranceVariants: ['Lavender', 'Rose'],
    scentSummary: 'Soothing Lavender, Delicate Rose Petals',
    shortSummary:
      'Handcrafted set of three white floral snowflake candles accented with delicate gold touches, available in Lavender & Rose.',
    scentPyramid: {
      top: 'Soothing Lavender, Fresh White Petal',
      heart: 'Delicate Rose Petals, Soft Floral Wax',
      base: 'Clean Warm Musk, Gentle Botanical Finish',
    },
    description: [
      'Three Petals of Elegance. Bring timeless beauty and delicate charm into your space with GLORYA’s Snowflake Floral Candle Set. This beautiful set of three handcrafted decorative candles features an intricate snowflake-inspired floral design in an elegant white finish, complemented by delicate golden accents. Available in two beautiful fragrance options, Lavender and Rose, these candles bring together artistic craftsmanship, fragrance and sophisticated styling. Beautifully suited for festive decorations, thoughtful gifting, special occasions and elegant home décor. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Set of 3 handcrafted floral candles',
      'Intricate snowflake-inspired design',
      'Elegant white colour',
      'Beautiful golden decorative accents',
      'Available in Lavender and Rose fragrances',
      'Perfect for gifting and home décor',
    ],
    specs: {
      burnTime: 'Set of 3',
      wax: 'Handcrafted Scented Wax',
      wick: 'Cotton Wick',
      netWeight: '115 g',
      vessel: 'Floral Snowflake Sculptural',
      dimensions: '2.5 cm (H) × 6 cm (D)',
    },
    specRows: [
      { label: 'Product Name', value: 'Snowflake Floral Candle Set' },
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Scented Candle' },
      { label: 'Collection', value: 'Premium Gift Collection' },
      { label: 'Quantity', value: '3 Candles (3 pieces)' },
      { label: 'Height', value: '2.5 cm' },
      { label: 'Diameter', value: '6 cm' },
      { label: 'Total Weight', value: '115 g' },
      { label: 'Approx. Weight per Candle', value: '38.3 g' },
      { label: 'Colour', value: 'White' },
      { label: 'Fragrance Options', value: 'Lavender & Rose' },
      { label: 'Design', value: 'Floral Snowflake' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Place on a heat-resistant surface.',
      'Keep away from children and pets.',
      'Never leave a burning candle unattended.',
      'Keep away from flammable materials.',
    ],
    artisanNote:
      'Each piece is handcrafted with care. Minor variations in detailing may occur.',
    editionNote: 'Set of 3 Gift Box',
    isFeatured: true,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.14_e1fafa37.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.14_e1fafa37.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.15__1__99e063c2.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.22.15_5e13d476.jpeg',
    ],
    galleryLabels: ['GLORYA Gift Box', 'Travertine Styled View', 'Snowflake Detail'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-05',
    slug: 'winter-wonderland-candle',
    number: '05',
    name: 'Winter Wonderland Candle',
    brand: 'GLORYA',
    productType: 'Scented Ceramic Vessel Candle',
    collection: 'Festive Collection',
    price: 1599,
    tagline: 'Bring Home the Magic of Winter!',
    fragrance: 'Vanilla, Lavender & Rose',
    fragranceVariants: ['Vanilla', 'Lavender', 'Rose'],
    scentSummary: 'Crisp Winter Pine, Warm Vanilla & Festive Spice',
    shortSummary:
      'Handcrafted winter village-inspired soy wax candle in an elegant ceramic vessel with snow-white texture, miniature Christmas trees, golden detailing, and a wooden wick.',
    scentPyramid: {
      top: 'Crisp Winter Pine, Snow Air',
      heart: 'Festive Spice, Soft Evergreen',
      base: 'Warm Vanilla, Cozy Cedarwood',
    },
    description: [
      'Bring Home the Magic of Winter! Transform your space into a dreamy winter wonderland with GLORYA’s beautifully handcrafted Winter Wonderland Candle. Inspired by the charm of snowy Christmas villages, this unique candle features a beautiful snow-white textured finish, delicate golden detailing and miniature Christmas trees that create an enchanting winter landscape. Made with soy wax and presented in an elegant ceramic vessel, this candle is more than just a source of fragrance – it’s a little piece of art designed to elevate your home décor. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Handcrafted winter village-inspired design',
      'Premium soy wax',
      'Elegant ceramic vessel',
      'Beautiful golden decorative detailing',
      'Fragrant candle experience',
      'Unique wooden wick',
      'Perfect for festive décor, gifting and special occasions',
    ],
    specs: {
      burnTime: 'Wooden Wick',
      wax: 'Soy Wax',
      wick: 'Wooden Wick',
      netWeight: '67 g',
      vessel: 'Ceramic',
      dimensions: '5 cm (H) × 8 cm (D)',
    },
    specRows: [
      { label: 'Product Name', value: 'Winter Wonderland Candle' },
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Scented Ceramic Vessel Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Dimensions', value: '5 cm (H) × 8 cm (D)' },
      { label: 'Net Wax Weight', value: '67 g' },
      { label: 'Wax', value: 'Soy Wax' },
      { label: 'Vessel', value: 'Ceramic' },
      { label: 'Wick', value: 'Wooden Wick' },
      { label: 'Fragrance Variants', value: 'Vanilla, Lavender & Rose' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the wooden wick before each use.',
      'Place on a stable, heat-resistant surface.',
      'Keep away from children, pets and flammable objects.',
      'Never leave a burning candle unattended.',
    ],
    artisanNote:
      'Each piece is handcrafted with love. Slight variations in detailing make every candle unique.',
    editionNote: 'Winter Village Edition',
    isFeatured: true,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.21.11_c2d1258b.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.21.11_c2d1258b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.21.12_65912cb9.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-05_at_02.21.12__1__e4db5e2b.jpeg',
    ],
    galleryLabels: ['Lit Village View', 'In-Hand Holiday View', 'Sculpted Texture Detail'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },

  // =========================================================================
  // BOTANICAL COLLECTION (06 – 10)
  // =========================================================================
  {
    id: 'glorya-06',
    slug: 'emerald-fig-leaf',
    number: '06',
    name: 'Emerald Fig Leaf',
    collection: 'Botanical',
    price: 2450,
    tagline: 'Sun-warmed Mediterranean orchard leaves and crisp green sap.',
    scentSummary: 'Green Fig Leaf · Crushed Stem · White Cedar · Wild Fig Fruit',
    scentPyramid: {
      top: 'Crushed Fig Leaf, Green Galbanum',
      heart: 'Milky Fig Sap, Wild Black Fig',
      base: 'Sun-bleached Cedar, Vetiver',
    },
    description: [
      'An ode to late afternoon shade beneath sunlit fig groves, Emerald Fig Leaf captures the unmistakable snap of green stems balanced by creamy fig wood.',
      'Poured into our signature matte emerald vessel for serene chromatic presence on travertine or marble.',
    ],
    highlights: [
      'Signature deep emerald ceramic silhouette',
      'Crisp green botanical aroma without cloying sweetness',
      '62 hours of clean botanical diffusion',
      '100% vegan soy and coconut wax formula',
    ],
    specs: {
      burnTime: '62 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '270g / 9.5 oz',
      vessel: 'Matte Emerald Glazed Ceramic',
      dimensions: '9.4 cm (H) × 8.1 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    editionNote: 'Botanical Signature',
    vesselDesign: {
      shape: 'tapered',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },
  {
    id: 'glorya-07',
    slug: 'crushed-cypress-moss',
    number: '07',
    name: 'Crushed Cypress & Moss',
    collection: 'Botanical',
    price: 2350,
    tagline: 'Monsoon-cooled coastal cypress trees and damp forest oakmoss.',
    scentSummary: 'Tuscan Cypress · Wet Oakmoss · Rosemary Sprig · Pine Bark',
    scentPyramid: {
      top: 'Crushed Rosemary, Green Cypress Needle',
      heart: 'Damp Oakmoss, Cedar Leaf',
      base: 'Earthy Patchouli Leaf, Pine Bark',
    },
    description: [
      'Grounded and architectural, Crushed Cypress & Moss distills the mineral calm of evergreen courtyards immediately following a cool afternoon shower.',
      'Fluted emerald ceramic walls highlight light and shadow across bookshelves and entry consoles.',
    ],
    highlights: [
      'Fluted matte emerald architectural vessel',
      'Restorative herbaceous forest fragrance',
      '60-hour steady burn with balanced scent throw',
      'Reusable vessel for dried botanical stems',
    ],
    specs: {
      burnTime: '60 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '265g / 9.3 oz',
      vessel: 'Fluted Matte Emerald Ceramic',
      dimensions: '9.5 cm (H) × 8.0 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'fluted',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'fluted-ribs',
    },
  },
  {
    id: 'glorya-08',
    slug: 'silver-eucalyptus-sage',
    number: '08',
    name: 'Silver Eucalyptus & Sage',
    collection: 'Botanical',
    price: 1799,
    tagline: 'Crisp Nilgiri eucalyptus softened by dry garden clary sage.',
    scentSummary: 'Nilgiri Eucalyptus · Clary Sage · Crushed Mint · White Thyme',
    scentPyramid: {
      top: 'Nilgiri Eucalyptus Leaf, Cool Spearmint',
      heart: 'French Clary Sage, White Thyme',
      base: 'Clean Cedarwood, Mineral Musk',
    },
    description: [
      'Designed for tranquil bathing rituals and focused home studies, Silver Eucalyptus & Sage clears the air with herbal clarity and understated poise.',
      'Housed in crisp matte white ceramic that pairs effortlessly with travertine and brushed stone.',
    ],
    highlights: [
      'Spa-grade herbal essential oil fragrance blend',
      'Minimalist matte white ceramic cylinder',
      '56-hour clean, smoke-free burn profile',
      'Crafted without paraffin, dyes, or synthetic stabilizers',
    ],
    specs: {
      burnTime: '56 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '245g / 8.6 oz',
      vessel: 'Matte White Ceramic',
      dimensions: '8.9 cm (H) × 7.9 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },
  {
    id: 'glorya-09',
    slug: 'velvet-vetiver-fern',
    number: '09',
    name: 'Velvet Vetiver & Fern',
    collection: 'Botanical',
    price: 2799,
    tagline: 'Rooted khus vetiver and shaded woodland fern in charcoal stone.',
    scentSummary: 'Khus Vetiver · Woodland Fern · Angelica Root · White Pepper',
    scentPyramid: {
      top: 'White Peppercorn, Green Fern Frond',
      heart: 'Angelica Root, Dry Violet Leaf',
      base: 'Indian Khus Vetiver, Smoked Oakwood',
    },
    description: [
      'Dry, tailored, and quietly complex, Velvet Vetiver & Fern balances verdant shaded foliage with earthy Indian khus vetiver root and a crisp lift of white pepper.',
      'Presented in matte charcoal ceramic for timeless study and library interiors.',
    ],
    highlights: [
      'Architectural matte charcoal ceramic vessel',
      'Tailored khus-and-fern genderless scent profile',
      '64 hours of slow aromatic burn',
      'Individually numbered studio batch',
    ],
    specs: {
      burnTime: '64 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '275g / 9.7 oz',
      vessel: 'Matte Charcoal Ceramic',
      dimensions: '9.4 cm (H) × 8.2 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'arch-vessel',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'arch-relief',
    },
  },
  {
    id: 'glorya-10',
    slug: 'heirloom-tomato-vine',
    number: '10',
    name: 'Heirloom Tomato Vine',
    collection: 'Botanical',
    price: 1599,
    tagline: 'Sun-drenched conservatory greenery and crushed sweet basil leaf.',
    scentSummary: 'Green Tomato Leaf · Sweet Basil · Blackcurrant Bud · Soil Moss',
    scentPyramid: {
      top: 'Crushed Tomato Vine, Sweet Garden Basil',
      heart: 'Blackcurrant Bud, Green Petitgrain',
      base: 'Warm Terracotta Accord, Soft Moss',
    },
    description: [
      'A crisp tribute to glasshouse gardens at midday, Heirloom Tomato Vine lifts kitchens and dining rooms with lively green leaf and crushed sweet basil.',
      'Housed in warm beige ceramic reminiscent of sunlit limestone walls.',
    ],
    highlights: [
      'Bright herbaceous botanical scent for dining spaces',
      'Warm beige matte ceramic vessel',
      '52-hour pure soy and coconut wax burn',
      'Clean braided cotton wick for even melt pool',
    ],
    specs: {
      burnTime: '52 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '230g / 8.1 oz',
      vessel: 'Warm Beige Ceramic',
      dimensions: '8.5 cm (H) × 7.8 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'dome',
      vesselHex: '#D8C3A5',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },

  // =========================================================================
  // WOODY & AMBER COLLECTION (11 – 15)
  // =========================================================================
  {
    id: 'glorya-11',
    slug: 'fluted-sandalwood-cashmere',
    number: '11',
    name: 'Fluted Sandalwood & Cashmere',
    collection: 'Woody & Amber',
    price: 3150,
    tagline: 'Classical fluted beige ceramic infused with creamy Mysore sandalwood.',
    scentSummary: 'Mysore Sandalwood · Warm Cashmere · Dry Linen · White Amber',
    scentPyramid: {
      top: 'Cardamom Mist, Dry Pressed Linen',
      heart: 'Creamy Mysore Sandalwood, Iris Wood',
      base: 'Cashmere Musk, Soft White Amber',
    },
    description: [
      'Sculpted with crisp vertical fluting in warm beige ceramic, this architectural icon pairs tactile stillness with enveloping Mysore sandalwood and soft white amber.',
      'Created to remain on display as a permanent sculptural object long after its 66-hour burn concludes.',
    ],
    highlights: [
      'Precision-fluted warm beige ceramic vessel',
      'Creamy Mysore sandalwood and sheer amber fragrance',
      '66 hours of clean soy & coconut burn time',
      'Repurposes seamlessly as a minimalist studio vessel',
    ],
    specs: {
      burnTime: '66 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '285g / 10.0 oz',
      vessel: 'Fluted Warm Beige Ceramic',
      dimensions: '9.8 cm (H) × 8.3 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    editionNote: 'Architectural Icon',
    isFeatured: true,
    image: STUDIO_IMAGERY.flutedBeige,
    galleryImages: [STUDIO_IMAGERY.flutedBeige],
    vesselDesign: {
      shape: 'fluted',
      vesselHex: '#D8C3A5',
      backdropHex: '#D8C3A5',
      motif: 'fluted-ribs',
    },
  },
  {
    id: 'glorya-12',
    slug: 'smoked-sandalwood-amber',
    number: '12',
    name: 'Smoked Sandalwood & Amber',
    collection: 'Woody & Amber',
    price: 3650,
    tagline: 'Velvet dusk warmth housed in matte obsidian charcoal ceramic.',
    scentSummary: 'Smoked Sandalwood · Golden Amber Resin · Dry Cedar · Guaiac Wood',
    scentPyramid: {
      top: 'Smoked Birch Leaf, Kashmiri Saffron',
      heart: 'Sandalwood Heart, Guaiac Wood',
      base: 'Dark Amber Resin, Tonka Bean',
    },
    description: [
      'Our deepest evening composition blends creamy sandalwood with softly smoked amber resin, Kashmiri saffron, and charred guaiac timber.',
      'Presented in a sleek matte charcoal ceramic cylinder that brings unmistakable poise to beige travertine surfaces.',
    ],
    highlights: [
      'Matte charcoal ceramic vessel with velvety finish',
      'Deep, lingering amber and smoked timber throw',
      '68 hours of slow, even soy & coconut combustion',
      'Hand-poured in limited atelier runs',
    ],
    specs: {
      burnTime: '68 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '290g / 10.2 oz',
      vessel: 'Matte Charcoal Ceramic',
      dimensions: '9.6 cm (H) × 8.2 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    editionNote: 'Evening Signature',
    isFeatured: true,
    image: STUDIO_IMAGERY.obsidianNoir,
    galleryImages: [STUDIO_IMAGERY.obsidianNoir],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-13',
    slug: 'cashmere-oud-reserve',
    number: '13',
    name: 'Cashmere Oud Reserve',
    collection: 'Woody & Amber',
    price: 4999,
    tagline: 'Rare Assam agarwood softened by Kashmiri saffron thread and cashmere musk.',
    scentSummary: 'Assam Agarwood Oud · Kashmiri Saffron · Suede Accord · Benzoin',
    scentPyramid: {
      top: 'Kashmiri Saffron, Crushed Pink Pepper',
      heart: 'Aged Assam Oud, Velvety Suede',
      base: 'Siam Benzoin, Cashmere Musk',
    },
    description: [
      'The pinnacle of our Woody & Amber archive, Cashmere Oud Reserve pairs rare resinous Assam agarwood with luminous Kashmiri saffron and warm benzoin resin.',
      'Hand-poured into a weighted emerald glass centerpiece vessel with 75 hours of burn longevity.',
    ],
    highlights: [
      'Weighted hand-blown matte emerald glass vessel',
      'Highest concentration of aged oud and saffron oils',
      '75 hours of expansive luxury room diffusion',
      'Signature archival edition for collectors and wedding gifting',
    ],
    specs: {
      burnTime: '75 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '330g / 11.6 oz',
      vessel: 'Weighted Matte Emerald Glass',
      dimensions: '10.4 cm (H) × 8.8 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    editionNote: 'Reserve Edition',
    vesselDesign: {
      shape: 'emerald-glass',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-14',
    slug: 'cardamom-birch-hearth',
    number: '14',
    name: 'Cardamom & Birch Hearth',
    collection: 'Woody & Amber',
    price: 2499,
    tagline: 'Crushed Malabar green cardamom pods warmed over pale silver birch.',
    scentSummary: 'Malabar Cardamom · White Birch · Roasted Tonka · Cedar Bark',
    scentPyramid: {
      top: 'Crushed Malabar Cardamom, Bergamot Peel',
      heart: 'Silver Birch Wood, Nutmeg Blossom',
      base: 'Roasted Tonka Bean, Cedar Bark',
    },
    description: [
      'Spiced yet serene, Cardamom & Birch Hearth opens with freshly cracked Malabar green cardamom pods before melting into pale silver birch and toasted tonka.',
      'Crafted in warm matte beige ceramic for quiet afternoon lounges.',
    ],
    highlights: [
      'Balanced aromatic Malabar spice and pale wood harmony',
      'Hand-thrown matte warm beige ceramic vessel',
      '60-hour pure soy and coconut wax burn',
      'Clean braided cotton wick',
    ],
    specs: {
      burnTime: '60 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '260g / 9.2 oz',
      vessel: 'Matte Warm Beige Ceramic',
      dimensions: '9.2 cm (H) × 8.0 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'tapered',
      vesselHex: '#D8C3A5',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-15',
    slug: 'palo-santo-travertine',
    number: '15',
    name: 'Palo Santo Travertine',
    collection: 'Woody & Amber',
    price: 4200,
    tagline: 'Sacred timber and dry temple frankincense in a wide stoneware bowl.',
    scentSummary: 'Palo Santo Wood · Frankincense Tear · Cypress · Dry Amber',
    scentPyramid: {
      top: 'Crisp Cypress, Citron Zest',
      heart: 'Peruvian Palo Santo, Omani Frankincense',
      base: 'Dry Mineral Amber, Sandalwood',
    },
    description: [
      'Poured into a wide architectural footed stoneware bowl, Palo Santo Travertine fills open-plan living spaces with meditative woodsmoke and pure frankincense.',
      'Its generous melt pool delivers an effortless, calming presence across large dining rooms.',
    ],
    highlights: [
      'Wide footed architectural ceramic centerpiece bowl',
      'Sustainably sourced palo santo and frankincense profile',
      '72 hours of calm, steady fragrance diffusion',
      'Repurpose as a sculptural stone catchall tray',
    ],
    specs: {
      burnTime: '72 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '320g / 11.3 oz',
      vessel: 'Footed Matte White Ceramic Bowl',
      dimensions: '6.8 cm (H) × 12.0 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'footed-bowl',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },

  // =========================================================================
  // FLORAL & CITRUS COLLECTION (16 – 20)
  // =========================================================================
  {
    id: 'glorya-16',
    slug: 'white-tea-bergamot',
    number: '16',
    name: 'White Tea & Bergamot',
    collection: 'Floral & Citrus',
    price: 1699,
    tagline: 'Luminous Calabrian bergamot steeped with Darjeeling silver needle tea.',
    scentSummary: 'Calabrian Bergamot · Darjeeling White Tea · White Jasmine · Musk',
    scentPyramid: {
      top: 'Calabrian Bergamot Rind, Mandarin Leaf',
      heart: 'Darjeeling Silver Needle Tea, Sheer Jasmine',
      base: 'Blonde Woods, Soft Skin Musk',
    },
    description: [
      'Radiant and poised, White Tea & Bergamot brings morning clarity to sun-drenched spaces with bright citrus rind and delicate steeped Darjeeling tea leaves.',
      'Presented in a crisp snow-white matte ceramic cylinder.',
    ],
    highlights: [
      'Bright, refined daytime citrus and white tea blend',
      'Pure matte white architectural vessel',
      '55-hour clean soy and coconut burn',
      'Ideal housewarming gift for quiet modern homes',
    ],
    specs: {
      burnTime: '55 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '240g / 8.5 oz',
      vessel: 'Matte White Ceramic',
      dimensions: '8.8 cm (H) × 7.8 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-17',
    slug: 'wild-neroli-blossom',
    number: '17',
    name: 'Wild Neroli Blossom',
    collection: 'Floral & Citrus',
    price: 2150,
    tagline: 'Sunlit bitter orange blossom and crisp petitgrain in warm ceramic.',
    scentSummary: 'Tunisian Neroli · Bitter Orange Peel · Petitgrain · White Honey',
    scentPyramid: {
      top: 'Bitter Orange Peel, Green Petitgrain',
      heart: 'Tunisian Neroli Blossom, Orange Flower Water',
      base: 'Sheer White Honey, Pale Cedar',
    },
    description: [
      'Wild Neroli Blossom captures coastal citrus groves in full bloom—crisp, green-stemmed, and delicately floral without ever feeling heavy.',
      'Poured into warm sand-beige ceramic that echoes sun-baked sandstone architecture.',
    ],
    highlights: [
      'Luminous Tunisian neroli and bitter orange accord',
      'Tactile warm beige matte ceramic vessel',
      '58-hour pure plant-based wax formula',
      'Hand-finished and batch-inspected',
    ],
    specs: {
      burnTime: '58 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '255g / 9.0 oz',
      vessel: 'Warm Beige Matte Ceramic',
      dimensions: '9.0 cm (H) × 8.0 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'arch-vessel',
      vesselHex: '#D8C3A5',
      backdropHex: '#D8C3A5',
      motif: 'arch-relief',
    },
  },
  {
    id: 'glorya-18',
    slug: 'amalfi-citron-verbena',
    number: '18',
    name: 'Amalfi Citron & Verbena',
    collection: 'Floral & Citrus',
    price: 1299,
    tagline: 'Zesty crushed lemon verbena leaves and sun-ripened coastal citron.',
    scentSummary: 'Amalfi Citron · Lemon Verbena · White Grapefruit · Vetiver',
    scentPyramid: {
      top: 'Amalfi Citron Zest, White Grapefruit',
      heart: 'Crushed Lemon Verbena, Neroli Leaf',
      base: 'Clean Vetiver, Blonde Driftwood',
    },
    description: [
      'Crisp, invigorating, and effortlessly modern, Amalfi Citron & Verbena awakens kitchens and sunlit lounges with freshly pressed lemon verbena and bright citron peel.',
      'Housed in an understated low matte emerald ceramic vessel.',
    ],
    highlights: [
      'Invigorating natural citrus and verbena essential oils',
      'Compact matte emerald ceramic silhouette',
      '48 hours of clean, bright fragrance throw',
      '100% soy and coconut wax blend',
    ],
    specs: {
      burnTime: '48 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '215g / 7.6 oz',
      vessel: 'Matte Emerald Ceramic',
      dimensions: '8.0 cm (H) × 7.6 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-19',
    slug: 'velvet-iris-peony',
    number: '19',
    name: 'Velvet Iris & Peony',
    collection: 'Floral & Citrus',
    price: 2599,
    tagline: 'Architectural floral minimalism with pale iris butter and white peony.',
    scentSummary: 'Pale Iris · White Peony Petal · Pink Pepper · Cashmere Wood',
    scentPyramid: {
      top: 'Pink Peppercorn, Dewy Pear Skin',
      heart: 'White Peony Petal, Florentine Iris',
      base: 'Cashmere Wood, White Suede',
    },
    description: [
      'A thoroughly modern floral free of excess sweetness, Velvet Iris & Peony pairs cool powdery iris butter with translucent white peony and soft suede.',
      'Presented in fluted snow-white porcelain ceramic.',
    ],
    highlights: [
      'Fluted matte snow-white architectural vessel',
      'Refined cool floral and white suede signature',
      '62 hours of clean, subtle room diffusion',
      'Hand-poured in small numbered runs',
    ],
    specs: {
      burnTime: '62 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '270g / 9.5 oz',
      vessel: 'Fluted Matte White Ceramic',
      dimensions: '9.5 cm (H) × 8.1 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'fluted',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'fluted-ribs',
    },
  },
  {
    id: 'glorya-20',
    slug: 'night-jasmine-yuzu',
    number: '20',
    name: 'Night Jasmine & Yuzu',
    collection: 'Floral & Citrus',
    price: 2950,
    tagline: 'Crisp yuzu peel lifted over Madurai jasmine sambac at dusk.',
    scentSummary: 'Japanese Yuzu · Madurai Jasmine Sambac · Black Tea · Sandalwood',
    scentPyramid: {
      top: 'Japanese Yuzu Zest, Green Mandarin',
      heart: 'Night-Blooming Madurai Jasmine, Black Tea',
      base: 'Smooth Sandalwood, Sheer Musk',
    },
    description: [
      'Balancing sparkling yuzu citrus against intoxicating Madurai jasmine sambac and smoked black tea leaf, Night Jasmine & Yuzu bridges twilight and nightfall with effortless sophistication.',
      'Crafted in matte charcoal fluted ceramic.',
    ],
    highlights: [
      'Fluted matte charcoal ceramic silhouette',
      'Luminous yuzu citrus paired with evening Madurai jasmine',
      '64 hours of aromatic soy & coconut burn time',
      'Unbleached braided cotton wick',
    ],
    specs: {
      burnTime: '64 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '280g / 9.8 oz',
      vessel: 'Fluted Matte Charcoal Ceramic',
      dimensions: '9.6 cm (H) × 8.2 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'fluted',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'fluted-ribs',
    },
  },
];

export const FLAGSHIP_CANDLE: Candle = CANDLES[0];
