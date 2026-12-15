export type CandleCollection =
  | 'Festive Collection'
  | 'Festive Gift Collection'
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
  secondaryCollections?: CandleCollection[];
  price: number; // Price in Indian Rupees (INR)
  originalPrice?: number; // Compare-at price in Indian Rupees (INR)
  tagline: string;
  fragrance?: string;
  fragranceVariants?: string[];
  variantSwatches?: { name: string; colorHex: string; image?: string }[];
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
  'Festive Gift Collection',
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
    price: 299,
    originalPrice: 429,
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
    price: 599,
    originalPrice: 856,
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
    price: 299,
    originalPrice: 429,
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
    price: 399,
    originalPrice: 570,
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
  // PRODUCT #6 — SCULPTURAL COLLECTION (06)
  // =========================================================================
  {
    id: 'glorya-06',
    slug: 'the-lotus-sanctuary-bowl-candle',
    number: '06',
    name: 'The Lotus Sanctuary Bowl Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Gel & Botanical Bowl Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    tagline: 'Tranquil Water Gardens at Dawn.',
    fragrance: 'Water Lily, Pink Lotus & White Tea',
    scentSummary: 'Water Lily, Pink Lotus & White Tea',
    shortSummary:
      'Hand-sculpted lotus blossoms and gold-veined lily pads suspended in shimmering azure gel wax inside a brushed gold-toned vessel.',
    scentPyramid: {
      top: 'Dewy Water Lily, Crisp Bergamot, Morning Rain',
      heart: 'Pink Lotus Blossom, White Tea Leaf, Jasmine Sambac',
      base: 'Driftwood, Soft White Musk, Sheer Amber',
    },
    description: [
      'Inspired by tranquil water gardens at dawn, The Lotus Sanctuary Bowl Candle is an intricate sculptural centerpiece crafted entirely by hand. Nestled within a wide, brushed gold-finish metal bowl, translucent deep-teal gel wax shimmers like still water beneath hand-molded pink lotus blossoms, gilded emerald lily pads, luminous pearl accents, and a miniature wooden rowboat drifting across delicate surface ripples. Designed with dual braided cotton wicks for a balanced, luminous burn, the candlelight illuminates the translucent pond from within—casting a serene, reflective glow across dining tables, coffee tables, and entryway consoles. Once the wax has finished burning, the brushed metal vessel can be gently cleaned and repurposed as a decorative catchall or centerpiece bowl. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Hand-sculpted pink lotus blossoms & gilded emerald lily pads',
      'Translucent deep-teal gel wax with miniature wooden rowboat & pearl accents',
      'Dual braided cotton wicks for a balanced, luminous burn',
      'Reusable brushed gold-finished spun metal centerpiece bowl',
      '45–55 hours estimated burn time',
      '100% handcrafted statement décor and luxury gift piece',
    ],
    specs: {
      burnTime: '45–55 hours',
      wax: 'Translucent Mineral Gel Wax & Hand-Sculpted Soy-Paraffin Botanicals',
      wick: '2 Lead-Free Braided Cotton Wicks',
      netWeight: '450 g (15.8 oz)',
      vessel: 'Brushed Gold-Finished Spun Metal Bowl (Reusable)',
      dimensions: '6.5 cm (H) × 16 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Gel & Botanical Bowl Candle' },
      { label: 'Collection', value: 'Sculptural Collection' },
      { label: 'Diameter', value: '16 cm (6.3 in)' },
      { label: 'Height', value: '6.5 cm (2.6 in)' },
      { label: 'Net Wax Weight', value: '450 g (15.8 oz)' },
      { label: 'Total Product Weight', value: '~720 g (25.4 oz)' },
      { label: 'Estimated Burn Time', value: '45–55 hours' },
      { label: 'Wicks', value: '2 Lead-Free Braided Cotton Wicks' },
      {
        label: 'Wax Composition',
        value: 'Translucent Mineral Gel Wax & Hand-Sculpted Soy-Paraffin Botanicals',
      },
      { label: 'Vessel Material', value: 'Brushed Gold-Finished Spun Metal Bowl (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim both wicks to 5 mm (¼ in) before every lighting to ensure a clean, steady flame.',
      'Allow the candle to burn for 2–3 hours per session so the melt pool reaches evenly across the surface, and never burn for more than 4 hours at a time.',
      'Always place on a level, heat-resistant surface away from drafts, children, and pets.',
      'Never leave a burning candle unattended.',
    ],
    artisanNote:
      'Each piece is sculpted entirely by hand; slight variations in botanical placement make every bowl unique.',
    editionNote: 'Sculptural Centerpiece',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_uga0snuga0snuga0__2__aed7a052.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_uga0snuga0snuga0__2__aed7a052.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_uga0snuga0snuga0__1__05fd2a57.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_uga0snuga0snuga0_5fce4a88.jpeg',
    ],
    galleryLabels: ['Studio Plinth View', 'Overhead Botanical Detail', 'Lit Editorial View'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },
  // =========================================================================
  // PRODUCT #7 — FESTIVE GIFT COLLECTION (07)
  // =========================================================================
  {
    id: 'glorya-07',
    slug: 'the-royal-mithai-platter-candle',
    number: '07',
    name: 'The Royal Mithai Platter Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Festive Platter Candle',
    collection: 'Festive Gift Collection',
    price: 499,
    originalPrice: 713,
    tagline: 'Artisanal Festive Confections in Radiant Candlelight.',
    fragrance: 'Saffron, Cardamom, Damask Rose & Mysore Sandalwood',
    scentSummary: 'Saffron, Cardamom, Damask Rose & Mysore Sandalwood',
    shortSummary:
      'Five hand-sculpted festive delicacies gilded with silver leaf and scattered with rose petals in a scalloped brushed-gold platter.',
    scentPyramid: {
      top: 'Crushed Green Cardamom, Saffron Threads, Sweet Mandarin',
      heart: 'Damask Rose Petals, Roasted Pistachio, Warm Milk Accord',
      base: 'Mysore Sandalwood, Golden Amber, Madagascar Vanilla Bean',
    },
    description: [
      'A tribute to timeless South Asian hospitality and festive celebration, The Royal Mithai Platter Candle transforms classic artisanal confections into a radiant sculptural centerpiece. Poured onto a smooth ivory wax bed inside a scalloped, brushed gold-finish metal tray, five meticulously hand-molded delicacies—a beaded saffron motichoor ladoo, a ribbed caramel peda, an ivory diamond kaju katli, a braided terracotta gujiya, and a twisted golden jalebi ring—are finished with delicate silver leaf flakes and scattered magenta rose petals. Fitted with five individual braided cotton wicks, the platter can be lit all at once for an opulent, celebratory glow across dining tables and living room consoles, or burned gradually during intimate evening gatherings. Once finished, the scalloped gold vessel can be gently cleaned and reused as a decorative serving or jewelry tray. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Five hand-molded mithai pieces: motichoor ladoo, caramel peda, kaju katli, gujiya & jalebi ring',
      'Gilded with delicate silver leaf flakes and scattered magenta rose petals',
      'Five individual lead-free braided cotton wicks (1 per sculpted piece)',
      'Reusable scalloped brushed gold-finished metal centerpiece tray',
      '40–50 hours combined burn time',
      '100% handcrafted luxury Diwali, wedding & festive gift centerpiece',
    ],
    specs: {
      burnTime: '40–50 hours (combined across all 5 wicks)',
      wax: 'Hand-Poured Soy-Paraffin Artisanal Wax Blend with Silver Leaf & Botanical Petals',
      wick: '5 Lead-Free Braided Cotton Wicks (1 per sculpted piece)',
      netWeight: '480 g (16.9 oz)',
      vessel: 'Scalloped Brushed Gold-Finished Metal Tray (Reusable)',
      dimensions: '5.5 cm (H) × 18 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Festive Platter Candle' },
      { label: 'Collection', value: 'Festive Gift Collection' },
      { label: 'Diameter', value: '18 cm (7.1 in)' },
      { label: 'Height', value: '5.5 cm (2.2 in)' },
      { label: 'Net Wax Weight', value: '480 g (16.9 oz)' },
      { label: 'Total Product Weight', value: '~760 g (26.8 oz)' },
      { label: 'Estimated Burn Time', value: '40–50 hours (combined across all 5 wicks)' },
      { label: 'Wicks', value: '5 Lead-Free Braided Cotton Wicks (1 per sculpted piece)' },
      {
        label: 'Wax Composition',
        value: 'Hand-Poured Soy-Paraffin Artisanal Wax Blend with Silver Leaf & Botanical Petals',
      },
      { label: 'Vessel Material', value: 'Scalloped Brushed Gold-Finished Metal Tray (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim all five wicks to 5 mm (¼ in) before every lighting to ensure clean, even flames.',
      'Place the tray on a level, heat-resistant coaster or surface, as the metal platter warms gently while lit.',
      'Never burn for more than 3 hours per session, and keep away from drafts, children, and pets.',
      'Never leave a burning candle unattended.',
    ],
    artisanNote:
      'Each piece is sculpted entirely by hand; slight variations in silver leaf and petal placement make every platter unique.',
    editionNote: 'Festive Gift Centerpiece',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_s5ra7ks5ra7ks5ra_67b236b5.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_s5ra7ks5ra7ks5ra_67b236b5.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_s5ra7ks5ra7ks5ra__2__ce4b52c1.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_s5ra7ks5ra7ks5ra__1__89769478.jpeg',
    ],
    galleryLabels: ['Pedestal Studio View', 'Overhead Mithai Detail', 'Lit Editorial View'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #8 — SCULPTURAL COLLECTION (08)
  // =========================================================================
  {
    id: 'glorya-08',
    slug: 'ice-coffee-latte-candle',
    number: '08',
    name: 'Ice Coffee Latte Candle',
    brand: 'GLORYA',
    productType: 'Layered Gel & Cream Wax Tumbler Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    tagline: 'Dark Roasted Espresso Cascading Over Chilled Milk.',
    fragrance: 'Arabica Espresso, Hazelnut, Milk Crema & Smoked Vanilla',
    scentSummary: 'Arabica Espresso, Hazelnut, Milk Crema & Smoked Vanilla',
    shortSummary:
      'Rich espresso-toned gel wax cascading over creamy ivory milk swirls and translucent ice cubes.',
    scentPyramid: {
      top: 'Freshly Ground Arabica Espresso, Roasted Hazelnut',
      heart: 'Velvety Milk Crema, Caramelized Brown Sugar, Cocoa Nib',
      base: 'Cedarwood, Warm Benzoin, Smoked Vanilla',
    },
    description: [
      'Crafted for lovers of warm, café-inspired interiors, the Ice Coffee Latte Candle replicates the dramatic cascade of dark roasted espresso pouring through chilled milk over ice. Deep amber-brown translucent gel wax and sculpted ice cubes rest atop a creamy white base, glowing like liquid caramel when the single cotton wick is lit. Its rich, comforting scent profile balances freshly ground Arabica beans with velvety crema and subtle woody warmth—ideal for living spaces, reading corners, and evening wind-downs. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Deep amber-brown espresso gel wax cascading over creamy ivory milk swirls',
      'Faceted translucent mineral gel ice cubes that glow like liquid caramel when lit',
      'Rich café scent profile of roasted Arabica beans, milk crema & smoked vanilla',
      'Reusable heavy-base clear soda-lime glass tumbler',
      'Lead-free braided cotton wick with 28–35 hours estimated burn time',
      '100% hand-poured in small batches',
    ],
    specs: {
      burnTime: '28–35 hours',
      wax: 'Hand-Poured Soy-Paraffin Cream Wax Base with Translucent Mineral Gel Wax Ice Cubes',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '150 g (5.3 oz)',
      vessel: 'Heavy-Base Clear Soda-Lime Glass Tumbler (Reusable)',
      dimensions: '8.5 cm (H) × 7.2 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Layered Gel & Cream Wax Tumbler Candle' },
      { label: 'Collection', value: 'Sculptural Collection' },
      { label: 'Scent Profile', value: 'Woody & Amber · Gourmand' },
      { label: 'Net Wax Weight', value: '150 g (5.3 oz)' },
      { label: 'Total Product Weight', value: '~330 g – 360 g (11.6 – 12.7 oz)' },
      { label: 'Diameter', value: '7.2 cm (2.8 in)' },
      { label: 'Height', value: '8.5 cm (3.3 in)' },
      { label: 'Estimated Burn Time', value: '28–35 hours' },
      { label: 'Wick', value: '1 Lead-Free Braided Cotton Wick' },
      {
        label: 'Wax Composition',
        value:
          'Hand-Poured Soy-Paraffin Cream Wax Base with Translucent Mineral Gel Wax Ice Cubes',
      },
      { label: 'Vessel Material', value: 'Heavy-Base Clear Soda-Lime Glass Tumbler (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before every lighting to prevent smoke and ensure an even melt pool.',
      'Allow the top wax layer to melt edge-to-edge on the first burn (2–3 hours) so the gel cubes and cream wax blend evenly.',
      'Always place on a level, heat-resistant surface away from drafts, children, and pets, and discontinue use when 1 cm of wax remains at the bottom.',
    ],
    artisanNote:
      'Each tumbler is hand-layered; natural variations in marbling and gel ice cube placement make every candle unique.',
    editionNote: 'Sculptural Tumbler',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__3__6b215c83.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__3__6b215c83.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__2__ac7e65a9.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__1__84cb3846.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Gel Ice Cube Detail', 'Lit Editorial View'],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #9 — SCULPTURAL COLLECTION (09)
  // =========================================================================
  {
    id: 'glorya-09',
    slug: 'ice-blueberry-milk-candle',
    number: '09',
    name: 'Ice Blueberry Milk Candle',
    brand: 'GLORYA',
    productType: 'Layered Gel & Cream Wax Tumbler Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    tagline: 'Chilled Wild Blueberries Swirled Into Cold Sweet Milk.',
    fragrance: 'Chilled Wild Blueberry, Sweet Cream & Whipped Vanilla Bean',
    scentSummary: 'Chilled Wild Blueberry, Sweet Cream & Whipped Vanilla Bean',
    shortSummary:
      'Translucent cobalt-blue gel ice cubes suspended in creamy vanilla-blueberry marbled wax inside a heavy-base clear glass tumbler.',
    scentPyramid: {
      top: 'Chilled Wild Blueberry, Crushed Ice Accord, Crisp Pear',
      heart: 'Sweet Cream, Violet Leaf, Blueberry Compote',
      base: 'Whipped Vanilla Bean, Soft White Musk, Tonka',
    },
    description: [
      'Inspired by chilled summer café pours, the Ice Blueberry Milk Candle pairs a velvety, cream-colored wax base with translucent cobalt-blue gel wax ice cubes that catch the light from every angle. As the single braided cotton wick burns, the contrasting layers gently meld together, releasing a nostalgic, crisp-yet-creamy aroma reminiscent of crushed wild blueberries swirled into cold sweet milk. Housed in a sleek, heavy-bottomed clear glass tumbler with GLORYA’s minimalist apothecary label, it brings a playful yet refined sculptural accent to bedside tables, desks, and sunlit shelves. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Translucent cobalt-blue gel wax ice cubes over creamy vanilla-blueberry marbled wax',
      'Nostalgic café scent profile of wild blueberry, sweet cream & whipped vanilla bean',
      'Reusable heavy-base clear soda-lime glass tumbler with minimalist GLORYA label',
      'Lead-free braided cotton wick with 28–35 hours estimated burn time',
      '100% hand-poured in small batches',
    ],
    specs: {
      burnTime: '28–35 hours',
      wax: 'Hand-Poured Soy-Paraffin Cream Wax Base with Translucent Mineral Gel Wax Ice Cubes',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '150 g (5.3 oz)',
      vessel: 'Heavy-Base Clear Soda-Lime Glass Tumbler (Reusable)',
      dimensions: '8.5 cm (H) × 7.2 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Layered Gel & Cream Wax Tumbler Candle' },
      { label: 'Collection', value: 'Sculptural Collection' },
      { label: 'Scent Profile', value: 'Fruity · Gourmand' },
      { label: 'Net Wax Weight', value: '150 g (5.3 oz)' },
      { label: 'Total Product Weight', value: '~330 g – 360 g (11.6 – 12.7 oz)' },
      { label: 'Diameter', value: '7.2 cm (2.8 in)' },
      { label: 'Height', value: '8.5 cm (3.3 in)' },
      { label: 'Estimated Burn Time', value: '28–35 hours' },
      { label: 'Wick', value: '1 Lead-Free Braided Cotton Wick' },
      {
        label: 'Wax Composition',
        value:
          'Hand-Poured Soy-Paraffin Cream Wax Base with Translucent Mineral Gel Wax Ice Cubes',
      },
      { label: 'Vessel Material', value: 'Heavy-Base Clear Soda-Lime Glass Tumbler (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before every lighting to prevent smoke and ensure an even melt pool.',
      'Allow the top wax layer to melt edge-to-edge on the first burn (2–3 hours) so the gel cubes and cream wax blend evenly.',
      'Always place on a level, heat-resistant surface away from drafts, children, and pets, and discontinue use when 1 cm of wax remains at the bottom.',
    ],
    artisanNote:
      'Each tumbler is hand-layered; natural variations in marbling and gel ice cube placement make every candle unique.',
    editionNote: 'Sculptural Tumbler',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__4__d33136dd.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__4__d33136dd.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__5__70e721ad.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__6__f1ab1085.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Cobalt Ice Detail', 'Lit Editorial View'],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #10 — SCULPTURAL COLLECTION (10)
  // =========================================================================
  {
    id: 'glorya-10',
    slug: 'ice-matcha-latte-candle',
    number: '10',
    name: 'Ice Matcha Latte Candle',
    brand: 'GLORYA',
    productType: 'Layered Gel & Cream Wax Tumbler Candle',
    collection: 'Sculptural Collection',
    price: 699,
    originalPrice: 999,
    tagline: 'Slow Morning Rituals in Ceremonial Matcha & Cream.',
    fragrance: 'Ceremonial Uji Matcha, Steamed Oat Milk & Madagascar Vanilla',
    scentSummary: 'Ceremonial Uji Matcha, Steamed Oat Milk & Madagascar Vanilla',
    shortSummary:
      'Ceremonial-green wax swirled with creamy milk ribbons and faceted gel ice cubes in a minimalist glass tumbler.',
    scentPyramid: {
      top: 'Ceremonial Uji Matcha, Crisp Bamboo Leaf, Bergamot Mist',
      heart: 'Steamed Oat Milk, Green Tea Blossom, White Jasmine',
      base: 'Madagascar Vanilla, Soft Sandalwood, Warm Amber',
    },
    description: [
      'A serene tribute to slow morning rituals, the Ice Matcha Latte Candle captures the unmistakable marbling of freshly whisked ceremonial matcha poured over chilled milk and ice. Hand-layered with deep botanical green wax, creamy ivory swirls, and faceted translucent gel cubes, each tumbler features a unique organic pattern. When lit, the flame illuminates the translucent ice accents from within while filling the room with an earthy, calming blend of steamed green tea, sweet cream, and warm vanilla. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Hand-layered ceremonial botanical green wax swirled with creamy ivory milk ribbons',
      'Faceted translucent mineral gel ice cubes illuminated from within when lit',
      'Calming scent profile of Uji matcha, steamed oat milk & Madagascar vanilla',
      'Reusable heavy-base clear soda-lime glass tumbler with minimalist GLORYA label',
      'Lead-free braided cotton wick with 28–35 hours estimated burn time',
      '100% hand-poured in small batches for unique marbling in every tumbler',
    ],
    specs: {
      burnTime: '28–35 hours',
      wax: 'Hand-Poured Soy-Paraffin Cream Wax Base with Translucent Mineral Gel Wax Ice Cubes',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '150 g (5.3 oz)',
      vessel: 'Heavy-Base Clear Soda-Lime Glass Tumbler (Reusable)',
      dimensions: '8.5 cm (H) × 7.2 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Layered Gel & Cream Wax Tumbler Candle' },
      { label: 'Collection', value: 'Sculptural Collection' },
      { label: 'Scent Profile', value: 'Botanical · Gourmand' },
      { label: 'Net Wax Weight', value: '150 g (5.3 oz)' },
      { label: 'Total Product Weight', value: '~330 g – 360 g (11.6 – 12.7 oz)' },
      { label: 'Diameter', value: '7.2 cm (2.8 in)' },
      { label: 'Height', value: '8.5 cm (3.3 in)' },
      { label: 'Estimated Burn Time', value: '28–35 hours' },
      { label: 'Wick', value: '1 Lead-Free Braided Cotton Wick' },
      {
        label: 'Wax Composition',
        value:
          'Hand-Poured Soy-Paraffin Cream Wax Base with Translucent Mineral Gel Wax Ice Cubes',
      },
      { label: 'Vessel Material', value: 'Heavy-Base Clear Soda-Lime Glass Tumbler (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before every lighting to prevent smoke and ensure an even melt pool.',
      'Allow the top wax layer to melt edge-to-edge on the first burn (2–3 hours) so the gel cubes and cream wax blend evenly.',
      'Always place on a level, heat-resistant surface away from drafts, children, and pets, and discontinue use when 1 cm of wax remains at the bottom.',
    ],
    artisanNote:
      'Each tumbler is hand-layered; natural variations in marbling and gel ice cube placement make every candle unique.',
    editionNote: 'Sculptural Tumbler',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__7__5ac7c8a1.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__7__5ac7c8a1.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__9__387319f2.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_e8jniwe8jniwe8jn__8__207f0fd0.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Matcha Ice Detail', 'Lit Editorial View'],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #11 — FESTIVE COLLECTION (11)
  // =========================================================================
  {
    id: 'glorya-11',
    slug: 'golden-pine-christmas-tree-candle',
    number: '11',
    name: 'Golden Pine Christmas Tree Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Festive Pillar Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Woody & Amber'],
    price: 399,
    originalPrice: 570,
    tagline: 'Hand-Sculpted Evergreen Charm with a Crimson Ribbon.',
    fragrance: 'Siberian Pine, Warm Honey Beeswax & Spiced Cedar',
    fragranceVariants: ['Winter Pine', 'Vanilla Spice', 'Lavender'],
    scentSummary: 'Siberian Pine, Warm Honey & Spiced Cedar',
    shortSummary:
      'Layered golden sculptural Christmas tree candle tied with a crimson satin bow and miniature brass jingle bell.',
    scentPyramid: {
      top: 'Crisp Siberian Pine, Frosted Fir Needle',
      heart: 'Golden Honey Accord, Clove Bud',
      base: 'Warm Atlas Cedar, Soft Amber',
    },
    description: [
      'A radiant centerpiece for holiday mantels and festive dining tables, the Golden Pine Christmas Tree Candle is hand-molded with finely grooved evergreen tiers and dressed with a crimson ribbon bow and miniature gold jingle bell. Poured in a clean-burning soy-botanical wax blend, it casts a cozy glow across Christmas Eve and New Year celebrations. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Intricately tiered sculptural Christmas tree silhouette',
      'Finished with crimson ribbon bow & brass jingle bell',
      'Hand-poured soy-botanical wax blend',
      'Lead-free braided cotton wick',
      'Gift-ready eco-luxe kraft packaging',
    ],
    specs: {
      burnTime: '22–28 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '165 g',
      vessel: 'Freestanding Sculptural Pillar',
      dimensions: '11.5 cm (H) × 8.5 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Festive Pillar Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '165 g' },
      { label: 'Dimensions', value: '11.5 cm (H) × 8.5 cm (D)' },
      { label: 'Estimated Burn Time', value: '22–28 hours' },
      { label: 'Wick', value: '1 Lead-Free Braided Cotton Wick' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the decorative ribbon and bell before lighting.',
      'Place on a level, heat-resistant coaster or dish to catch melting wax.',
      'Trim wick to 5 mm before every lighting and never leave unattended.',
    ],
    artisanNote:
      'Each piece is hand-molded and tied by hand; subtle golden shade variations make every tree unique.',
    editionNote: 'Christmas Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__1__ef429235.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__1__ef429235.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__2__88d3402b.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__3__a82b6d58.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Festive View', 'Detail Close-Up'],
    vesselDesign: {
      shape: 'tapered',
      vesselHex: '#D8C3A5',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },
  // =========================================================================
  // PRODUCT #12 — FESTIVE & BOTANICAL COLLECTION (12)
  // =========================================================================
  {
    id: 'glorya-12',
    slug: 'rustic-coconut-shell-holiday-candle',
    number: '12',
    name: 'Rustic Coconut Shell Holiday Candle',
    brand: 'GLORYA',
    productType: 'Natural Coconut Shell Vessel Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Botanical', 'Premium Gift Collection'],
    price: 449,
    originalPrice: 641,
    tagline: 'Earthy Natural Shell Meets Warm Holiday Evergreen.',
    fragrance: 'Toasted Coconut, Winter Cypress & Red Currant',
    fragranceVariants: ['Coconut & Cypress', 'Vanilla Bean', 'Cedar & Berry'],
    scentSummary: 'Toasted Coconut, Winter Cypress & Red Currant',
    shortSummary:
      'Clean-burning ivory soy wax hand-poured into an authentic natural coconut shell tied with jute twine, evergreen pine, and winter berries.',
    scentPyramid: {
      top: 'Crisp Winter Cypress, Tart Red Currant',
      heart: 'Creamy Coconut Milk, Pine Needle',
      base: 'Warm Sandalwood, Madagascar Vanilla',
    },
    description: [
      'Hand-poured into a naturally harvested, sanded coconut shell bowl, this earthy festive candle pairs raw organic texture with holiday warmth. Wrapped in braided jute twine with a sprig of evergreen cypress and crimson winter berries, the reusable coconut vessel becomes a charming botanical trinket bowl once the wax has finished burning. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      '100% natural, reusable handcrafted coconut shell vessel',
      'Adorned with braided jute twine, cypress sprig & winter berries',
      'Clean-burning pure soy wax',
      'Lead-free braided cotton wick',
      'Ideal eco-conscious Christmas & housewarming gift',
    ],
    specs: {
      burnTime: '30–36 hours',
      wax: '100% Natural Soy Wax',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '180 g',
      vessel: 'Natural Coconut Shell Bowl (Reusable)',
      dimensions: '7.5 cm (H) × 10 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Natural Coconut Shell Vessel Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '180 g' },
      { label: 'Dimensions', value: '7.5 cm (H) × 10 cm (D)' },
      { label: 'Estimated Burn Time', value: '30–36 hours' },
      { label: 'Vessel Material', value: 'Natural Coconut Shell (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Place on a level, heat-resistant coaster before lighting.',
      'Trim cotton wick to 5 mm before every burn.',
      'Discontinue burning when 1 cm of wax remains at the bottom of the shell.',
    ],
    artisanNote:
      'Every coconut shell is naturally unique in grain, curvature, and dimension.',
    editionNote: 'Eco-Luxe Vessel',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd_1690c1fd.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd_1690c1fd.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd__1__61e6aa70.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd__2__4b6a278f.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Table View', 'Botanical Detail'],
    vesselDesign: {
      shape: 'dome',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },
  // =========================================================================
  // PRODUCT #13 — FESTIVE GIFT COLLECTION (13)
  // =========================================================================
  {
    id: 'glorya-13',
    slug: 'merry-christmas-carved-wood-bowl-candle',
    number: '13',
    name: 'Merry Christmas Carved Wood Bowl Candle',
    brand: 'GLORYA',
    productType: 'Dual-Wick Carved Wood Dough Bowl Candle',
    collection: 'Festive Gift Collection',
    secondaryCollections: ['Festive Collection', 'Premium Gift Collection'],
    price: 899,
    originalPrice: 1284,
    tagline: 'A Hand-Carved Holiday Centerpiece Made to Celebrate.',
    fragrance: 'Balsam Fir, Spiced Vanilla Sugar & Red Berry',
    fragranceVariants: ['Christmas Pine & Vanilla', 'Cinnamon Spiced Apple'],
    scentSummary: 'Balsam Fir, Spiced Vanilla & Winter Berry',
    shortSummary:
      'Hand-carved wooden dough bowl candle featuring dual cotton wicks, sculpted snowman, stocking, red bow, piped evergreen wreath, and Merry Christmas wax lettering.',
    scentPyramid: {
      top: 'Fresh Balsam Fir, Crisp Winter Air',
      heart: 'Red Holly Berry, Warm Cinnamon Bark',
      base: 'Spiced Vanilla Sugar, Roasted Cedarwood',
    },
    description: [
      'Crafted as a showstopping holiday centerpiece, the Merry Christmas Carved Wood Bowl Candle brings joyful artisanal artistry to coffee tables and festive banquets. Poured inside a reusable hand-carved wooden tray, it features piped emerald wreath foliage, miniature sculpted snowman, red bow, holiday stocking, and dual braided cotton wicks framing "MERRY CHRISTMAS" wax tiles. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Reusable hand-carved natural hardwood dough bowl',
      'Hand-piped evergreen wax wreath with snowman, stocking & bow accents',
      'Dual lead-free braided cotton wicks for an even, radiant glow',
      '40–50 hours combined festive burn time',
      'Statement luxury Christmas gift centerpiece',
    ],
    specs: {
      burnTime: '40–50 hours',
      wax: 'Hand-Poured Soy & Sculptural Botanical Wax Blend',
      wick: '2 Lead-Free Braided Cotton Wicks',
      netWeight: '380 g',
      vessel: 'Hand-Carved Hardwood Dough Bowl (Reusable)',
      dimensions: '5.5 cm (H) × 19 cm (L) × 11.5 cm (W)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Dual-Wick Carved Wood Dough Bowl Candle' },
      { label: 'Collection', value: 'Festive Gift Collection' },
      { label: 'Net Wax Weight', value: '380 g' },
      { label: 'Dimensions', value: '5.5 cm (H) × 19 cm (L) × 11.5 cm (W)' },
      { label: 'Estimated Burn Time', value: '40–50 hours' },
      { label: 'Wicks', value: '2 Lead-Free Braided Cotton Wicks' },
      { label: 'Vessel Material', value: 'Hand-Carved Hardwood Bowl (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim both cotton wicks to 5 mm before every lighting.',
      'Burn on a level, heat-resistant surface for 2–3 hours per session.',
      'Never burn past the last 1 cm of wax in the wooden vessel.',
    ],
    artisanNote:
      'Every wooden bowl has natural grain variations and hand-piped festive artistry.',
    editionNote: 'Limited Holiday Centerpiece',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__1__d7caac5c.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__1__d7caac5c.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__2__100fb525.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__3__05eb4db5.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Centerpiece View', 'Wreath Detail'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },
  // =========================================================================
  // PRODUCT #14 — FESTIVE & SCULPTURAL COLLECTION (14)
  // =========================================================================
  {
    id: 'glorya-14',
    slug: 'ivory-sculpted-santa-claus-candle',
    number: '14',
    name: 'Ivory Sculpted Santa Claus Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Festive Figurine Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 349,
    originalPrice: 499,
    tagline: 'Minimalist Ivory Craft for Classic Holiday Cheer.',
    fragrance: 'Warm Sugar Cookie, Madagascar Vanilla & Nutmeg',
    fragranceVariants: ['Vanilla Cookie', 'Spiced Cinnamon', 'Lavender'],
    scentSummary: 'Warm Vanilla Bean, Sweet Nutmeg & Soft Cream',
    shortSummary:
      'Intricately molded creamy ivory Santa Claus sculptural candle carrying his holiday sack — crafted for elevated minimalist festive styling.',
    scentPyramid: {
      top: 'Sweet Cream, Grated Nutmeg',
      heart: 'Madagascar Vanilla Bean, Warm Sugar Cookie',
      base: 'Soft Tonka, Cozy White Musk',
    },
    description: [
      'Reimagining classic holiday nostalgia in a refined ivory sculptural form, the Ivory Sculpted Santa Claus Candle captures every beard curl, mitten, and belt buckle in smooth matte soy wax. Designed to complement neutral modern interiors and Secret Santa gift boxes alike. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Crisp 3D sculptural Santa Claus figurine detailing',
      'Minimalist creamy ivory matte wax finish',
      'Clean-burning soy-botanical wax blend',
      'Perfect Secret Santa & stocking-stuffer gift',
    ],
    specs: {
      burnTime: '18–22 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '145 g',
      vessel: 'Freestanding Sculptural Figurine',
      dimensions: '10.5 cm (H) × 6.5 cm (W)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Festive Figurine Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '145 g' },
      { label: 'Dimensions', value: '10.5 cm (H) × 6.5 cm (W)' },
      { label: 'Estimated Burn Time', value: '18–22 hours' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Always burn on a small heat-resistant plate or tray.',
      'Trim cotton wick to 5 mm prior to lighting.',
      'Keep away from drafts, children, and pets.',
    ],
    artisanNote: 'Hand-cast in small batches for fine surface definition.',
    editionNote: 'Christmas Figurine Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4_b4a6a56c.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4_b4a6a56c.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4__1__8b6e3ff2.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4__2__82ebb4ba.jpeg',
    ],
    galleryLabels: ['Travertine Plinth View', 'Lit Table View', 'Sculpted Detail'],
    vesselDesign: {
      shape: 'dome',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #15 — WOODY & AMBER COLLECTION (15)
  // =========================================================================
  {
    id: 'glorya-15',
    slug: 'spiced-orange-cinnamon-wood-bowl-candle',
    number: '15',
    name: 'Spiced Orange & Cinnamon Wood Bowl Candle',
    brand: 'GLORYA',
    productType: 'Botanical Spiced Wood Vessel Candle',
    collection: 'Woody & Amber',
    secondaryCollections: ['Festive Collection', 'Botanical'],
    price: 699,
    originalPrice: 999,
    tagline: 'Mulled Citrus, Whole Spices & Hand-Turned Walnut Wood.',
    fragrance: 'Dried Blood Orange, Ceylon Cinnamon, Star Anise & Clove',
    fragranceVariants: ['Spiced Orange & Cinnamon', 'Warm Amber & Clove'],
    scentSummary: 'Dried Orange, Ceylon Cinnamon, Star Anise & Clove',
    shortSummary:
      'Turned dark walnut wood bowl filled with creamy soy wax and garnished with real dried orange slice, cinnamon sticks, star anise, and cloves.',
    scentPyramid: {
      top: 'Sun-Dried Blood Orange, Zesty Mandarin Peel',
      heart: 'Ceylon Cinnamon Bark, Star Anise, Whole Clove Bud',
      base: 'Smoked Sandalwood, Golden Amber, Vanilla Pod',
    },
    description: [
      'Evoking the comforting aroma of mulled winter citrus and warm Indian spices, the Spiced Orange & Cinnamon Wood Bowl Candle is poured into a richly grained hand-turned wooden vessel. Garnished on the surface with a dehydrated orange wheel, whole Ceylon cinnamon sticks, star anise pods, cloves, and peppercorns, it doubles as an aromatic coffee table sculpture. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Hand-turned dark walnut wood reusable vessel',
      'Real botanicals: dried orange slice, cinnamon sticks, star anise & cloves',
      'Rich, warm mulled spice and citrus scent throw',
      'Clean-burning pure soy wax with braided cotton wick',
      '35–42 hours estimated burn time',
    ],
    specs: {
      burnTime: '35–42 hours',
      wax: '100% Natural Soy Wax with Real Dried Botanicals',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '240 g',
      vessel: 'Hand-Turned Dark Wood Bowl (Reusable)',
      dimensions: '6.5 cm (H) × 11.5 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Botanical Spiced Wood Vessel Candle' },
      { label: 'Collection', value: 'Woody & Amber' },
      { label: 'Net Wax Weight', value: '240 g' },
      { label: 'Dimensions', value: '6.5 cm (H) × 11.5 cm (D)' },
      { label: 'Estimated Burn Time', value: '35–42 hours' },
      { label: 'Vessel Material', value: 'Hand-Turned Wood Bowl (Reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove large botanical garnishes near the wick before lighting.',
      'Trim cotton wick to 5 mm prior to each burn.',
      'Burn on a heat-resistant surface and discontinue when 1 cm of wax remains.',
    ],
    artisanNote:
      'Each hand-turned bowl features unique wood grain and individually arranged botanicals.',
    editionNote: 'Winter Spice Reserve',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8_7cc5faa3.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8_7cc5faa3.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8__1__9fb08e90.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8__2__aeccc0d5.jpeg',
    ],
    galleryLabels: ['Overhead Botanical View', 'Lit Table View', 'Wood Grain Detail'],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },
  // =========================================================================
  // PRODUCT #16 — FESTIVE & SCULPTURAL COLLECTION (16)
  // =========================================================================
  {
    id: 'glorya-16',
    slug: 'nordic-ivory-reindeer-candle',
    number: '16',
    name: 'Nordic Ivory Reindeer Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Festive Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 349,
    originalPrice: 499,
    tagline: 'Scandinavian Simplicity for Cozy Winter Tables.',
    fragrance: 'White Birch, Crisp Peppermint & Cashmere Musk',
    fragranceVariants: ['Winter Birch & Musk', 'Vanilla Bean', 'French Lavender'],
    scentSummary: 'White Birch, Soft Vanilla & Cashmere Musk',
    shortSummary:
      'Minimalist sculpted ivory reindeer soy candle adorned with a crimson satin ribbon bow and brass jingle bell.',
    scentPyramid: {
      top: 'Crisp Winter Air, White Birch Leaf',
      heart: 'Creamy Cashmere, Soft Vanilla Blossom',
      base: 'Cedarwood, Sheer White Musk',
    },
    description: [
      'Inspired by Nordic winter craft, the Nordic Ivory Reindeer Candle pairs clean modern curves with festive warmth. Hand-poured in velvety ivory soy-blend wax and finished with a crimson satin bow and miniature gold jingle bell around its neck, it styles effortlessly on bookshelves, holiday place settings, and gift hampers. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Clean Nordic sculptural reindeer silhouette',
      'Hand-tied crimson satin ribbon & gold jingle bell',
      'Velvety matte ivory soy-botanical wax',
      'Charming Secret Santa & festive table accent',
    ],
    specs: {
      burnTime: '16–20 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '130 g',
      vessel: 'Freestanding Sculptural Form',
      dimensions: '10 cm (H) × 8.5 cm (L)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Festive Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '130 g' },
      { label: 'Dimensions', value: '10 cm (H) × 8.5 cm (L)' },
      { label: 'Estimated Burn Time', value: '16–20 hours' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the decorative ribbon and bell before lighting.',
      'Place on a heat-resistant dish or stone coaster.',
      'Trim cotton wick to 5 mm before each lighting.',
    ],
    artisanNote: 'Hand-poured and finished individually in our Raipur studio.',
    editionNote: 'Nordic Holiday Edit',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b_2619d5bc.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b_2619d5bc.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b__1__78873986.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b__2__da200db3.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Table View', 'Ribbon Detail'],
    vesselDesign: {
      shape: 'arch-vessel',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #17 — FESTIVE & PREMIUM GIFT COLLECTION (17)
  // =========================================================================
  {
    id: 'glorya-17',
    slug: 'cozy-knit-christmas-stocking-candle',
    number: '17',
    name: 'Cozy Knit Christmas Stocking Candle',
    brand: 'GLORYA',
    productType: 'Textured Sculptural Festive Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Premium Gift Collection', 'Floral & Citrus'],
    price: 399,
    originalPrice: 570,
    tagline: 'Chunky Knit Texture Cast in Fragrant Soy Wax.',
    fragrance: 'Velvet Rose, Frosted Cranberry & Sweet Vanilla',
    fragranceVariants: ['Cranberry & Rose', 'Warm Vanilla', 'Lavender'],
    scentSummary: 'Frosted Cranberry, Velvet Rose & Sweet Vanilla',
    shortSummary:
      'Playful cable-knit textured blush-pink Christmas stocking candle featuring a forest-green folded cuff and embossed pine tree motif.',
    scentPyramid: {
      top: 'Frosted Cranberry, Crisp Pink Pepper',
      heart: 'Velvet Rose Petal, Whipped Cream',
      base: 'Warm Vanilla Sugar, Soft Sandalwood',
    },
    description: [
      'Capturing the cozy tactile detail of hand-knitted winter wool, the Cozy Knit Christmas Stocking Candle features realistic stitch embossing across a pastel blush-pink boot, crowned with a sage-emerald knitted cuff and embossed miniature tree. A joyful, contemporary holiday gift piece that looks delightful lit or unlit. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Ultra-detailed chunky cable-knit wax texture',
      'Two-tone blush pink body with forest-green cuff & tree relief',
      'Clean-burning soy-botanical wax blend',
      'Gift-ready festive packaging',
    ],
    specs: {
      burnTime: '20–25 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '155 g',
      vessel: 'Freestanding Knit Sculptural Form',
      dimensions: '9.5 cm (H) × 8.5 cm (W)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Textured Sculptural Festive Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '155 g' },
      { label: 'Dimensions', value: '9.5 cm (H) × 8.5 cm (W)' },
      { label: 'Estimated Burn Time', value: '20–25 hours' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Place on a level, heat-resistant ceramic dish before lighting.',
      'Trim cotton wick to 5 mm prior to each burn.',
      'Never leave a burning candle unattended.',
    ],
    artisanNote:
      'Hand-poured in two contrasting tinted wax layers for crisp color separation.',
    editionNote: 'Cozy Winter Edit',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn_c1d85491.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn_c1d85491.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn__1__5732f563.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn__2__05a955a8.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Table View', 'Knit Texture Detail'],
    vesselDesign: {
      shape: 'dome',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },
  // =========================================================================
  // PRODUCT #18 — FESTIVE & FLORAL COLLECTION (18)
  // =========================================================================
  {
    id: 'glorya-18',
    slug: 'crimson-holly-bubble-cube-candle',
    number: '18',
    name: 'Crimson Holly Bubble Cube Candle',
    brand: 'GLORYA',
    productType: 'Decorative Sculptural Bubble Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Floral & Citrus', 'Sculptural Collection'],
    price: 299,
    originalPrice: 429,
    tagline: 'Two-Tone Festive Bubble Art Crowned with Holly & Bell.',
    fragrance: 'Spiced Berry, Damask Rose & Warm Vanilla',
    fragranceVariants: ['Spiced Berry & Rose', 'Lavender', 'Vanilla'],
    scentSummary: 'Spiced Winter Berry, Damask Rose & Vanilla',
    shortSummary:
      'Full-size sculptural bubble cube candle layered in crimson red and warm ivory, topped with sculpted holly leaves, red berries, and a miniature gold jingle bell.',
    scentPyramid: {
      top: 'Ripe Red Currant, Winter Holly Berry',
      heart: 'Damask Rose, Warm Cinnamon Sugar',
      base: 'Madagascar Vanilla, Clean White Musk',
    },
    description: [
      'A festive reimagining of our signature geometric bubble cube, the Crimson Holly Bubble Cube Candle pairs a rich crimson base with two creamy ivory tiers, topped with sculpted evergreen holly leaves, bright red berries, and a dainty brass jingle bell. Ideal for coffee tables, holiday hampers, and Secret Santa gifting. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Two-tone crimson red and creamy ivory geometric bubble cube',
      'Topped with hand-sculpted holly leaves, berries & brass jingle bell',
      'Clean-burning fragrant soy-blend wax',
      'Gift-ready under ₹299 holiday favorite',
    ],
    specs: {
      burnTime: '16–22 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '150 g',
      vessel: 'Full-Size Sculptural Bubble Cube',
      dimensions: '6 cm (H) × 6 cm (W) × 6 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Sculptural Bubble Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '150 g' },
      { label: 'Dimensions', value: '6 cm × 6 cm × 6 cm' },
      { label: 'Estimated Burn Time', value: '16–22 hours' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the miniature metal jingle bell before lighting.',
      'Burn on a small heat-resistant plate or candle dish.',
      'Trim cotton wick to 5 mm prior to each use.',
    ],
    artisanNote: 'Hand-layered in two pours with hand-placed wax holly accents.',
    editionNote: 'Holiday Bubble Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf_9c228157.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf_9c228157.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__1__47c4d6e8.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__2__b585eb24.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Living Room View', 'Holly Accent Detail'],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  // =========================================================================
  // PRODUCT #19 — FESTIVE & BOTANICAL COLLECTION (19)
  // =========================================================================
  {
    id: 'glorya-19',
    slug: 'emerald-poinsettia-bubble-cube-candle',
    number: '19',
    name: 'Emerald Poinsettia Bubble Cube Candle',
    brand: 'GLORYA',
    productType: 'Decorative Sculptural Bubble Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Botanical', 'Sculptural Collection'],
    price: 299,
    originalPrice: 429,
    tagline: 'Deep Forest Emerald & Ivory Topped with Crimson Poinsettia.',
    fragrance: 'Evergreen Pine, Crushed Eucalyptus & White Tea',
    fragranceVariants: ['Pine & Eucalyptus', 'Lavender', 'Rose'],
    scentSummary: 'Evergreen Pine, Crushed Eucalyptus & White Tea',
    shortSummary:
      'Full-size sculptural bubble cube candle layered in deep forest emerald and ivory, crowned with a crimson wax poinsettia blossom and gold jingle bell.',
    scentPyramid: {
      top: 'Crushed Eucalyptus Leaf, Crisp Pine Needle',
      heart: 'White Tea Blossom, Winter Moss',
      base: 'Atlas Cedarwood, Sheer Musk',
    },
    description: [
      'Grounded by a deep forest-emerald base and topped with an intricate crimson wax poinsettia and golden bell, the Emerald Poinsettia Bubble Cube Candle brings crisp botanical elegance to winter coffee tables and festive gift sets. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Two-tone forest emerald and ivory sculptural bubble cube',
      'Crowned with hand-sculpted crimson poinsettia & brass jingle bell',
      'Refreshing pine, eucalyptus & white tea fragrance',
      'Ideal Secret Santa & holiday decor gift',
    ],
    specs: {
      burnTime: '16–22 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '150 g',
      vessel: 'Full-Size Sculptural Bubble Cube',
      dimensions: '6 cm (H) × 6 cm (W) × 6 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Sculptural Bubble Candle' },
      { label: 'Collection', value: 'Festive Collection' },
      { label: 'Net Wax Weight', value: '150 g' },
      { label: 'Dimensions', value: '6 cm × 6 cm × 6 cm' },
      { label: 'Estimated Burn Time', value: '16–22 hours' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the miniature metal jingle bell before lighting.',
      'Burn on a level heat-resistant ceramic dish.',
      'Trim cotton wick to 5 mm before each use.',
    ],
    artisanNote: 'Each poinsettia bloom is hand-cast and mounted individually.',
    editionNote: 'Holiday Bubble Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__3__7119de46.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__3__7119de46.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__5__5cfe8f86.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Living Room View'],
    vesselDesign: {
      shape: 'emerald-glass',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },
  // =========================================================================
  // PRODUCT #20 — PREMIUM GIFT & FESTIVE COLLECTION (20)
  // =========================================================================
  {
    id: 'glorya-20',
    slug: 'ivory-frosted-berry-bubble-cube-candle',
    number: '20',
    name: 'Ivory Frosted Berry Bubble Cube Candle',
    brand: 'GLORYA',
    productType: 'Decorative Sculptural Bubble Candle',
    collection: 'Premium Gift Collection',
    secondaryCollections: ['Festive Collection', 'Floral & Citrus'],
    price: 299,
    originalPrice: 429,
    tagline: 'Creamy Ivory Minimalism with a Festive Pop of Holly.',
    fragrance: 'French Vanilla, White Jasmine & Soft Amber',
    fragranceVariants: ['French Vanilla & Jasmine', 'Lavender', 'Rose'],
    scentSummary: 'French Vanilla, White Jasmine & Soft Amber',
    shortSummary:
      'All-ivory sculptural bubble cube candle accented with sculpted crimson holly leaves, emerald berries, and a delicate gold jingle bell.',
    scentPyramid: {
      top: 'Soft Bergamot Mist, Dewy White Jasmine',
      heart: 'Creamy French Vanilla, Sweet Almond Blossom',
      base: 'Warm Sheer Amber, Cashmere Wood',
    },
    description: [
      'Designed for lovers of understated neutral interiors, the Ivory Frosted Berry Bubble Cube Candle features a luminous all-ivory geometric bubble silhouette punctuated by crimson wax holly leaves, emerald berries, and a tiny golden bell. Effortless to style solo on a travertine tray or grouped in festive gift hampers. GLORYA – Little Details, Beautiful Moments.',
    ],
    highlights: [
      'Pure creamy ivory geometric sculptural bubble cube',
      'Accented with crimson wax holly leaves, emerald berries & gold bell',
      'Soothing French vanilla & white jasmine fragrance',
      'Gift-ready keepsake under ₹299',
    ],
    specs: {
      burnTime: '16–22 hours',
      wax: 'Hand-Poured Soy & Botanical Wax Blend',
      wick: '1 Lead-Free Braided Cotton Wick',
      netWeight: '150 g',
      vessel: 'Full-Size Sculptural Bubble Cube',
      dimensions: '6 cm (H) × 6 cm (W) × 6 cm (D)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Decorative Sculptural Bubble Candle' },
      { label: 'Collection', value: 'Premium Gift Collection' },
      { label: 'Net Wax Weight', value: '150 g' },
      { label: 'Dimensions', value: '6 cm × 6 cm × 6 cm' },
      { label: 'Estimated Burn Time', value: '16–22 hours' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the miniature metal jingle bell before lighting.',
      'Place on a level, heat-resistant dish before lighting.',
      'Trim cotton wick to 5 mm prior to every lighting.',
    ],
    artisanNote: 'Hand-poured in small batches in Raipur for a satin-smooth finish.',
    editionNote: 'Holiday Bubble Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__6__0e1f1649.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__6__0e1f1649.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__7__a78da0db.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__8__4a58d093.jpeg',
    ],
    galleryLabels: ['Travertine Studio View', 'Lit Living Room View', 'Overhead Holly Detail'],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
];

export const FLAGSHIP_CANDLE: Candle = CANDLES[0];
