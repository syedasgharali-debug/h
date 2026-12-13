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
    slug: 'spiced-citrus-wood-bowl-gift-candle',
    number: '11',
    name: 'Spiced Citrus & Wood Bowl Gift Candle',
    brand: 'GLORYA',
    productType: 'Botanical Wood Bowl Gift Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Woody & Amber', 'Floral & Citrus'],
    price: 499,
    originalPrice: 713,
    tagline: 'Warm Natural Woodcraft Crowned with Whole Spiced Botanicals.',
    fragrance: 'Sun-Dried Sweet Orange Peel, Ceylon Cinnamon, Star Anise & Smoked Cedarwood',
    scentSummary: 'Sun-Dried Sweet Orange Peel · Ceylon Cinnamon · Star Anise · Smoked Cedarwood',
    shortSummary:
      'Hand-poured ivory soy wax in a dark-stained mango wood bowl, crowned with dried orange, Ceylon cinnamon, star anise, and cloves inside a ready-to-gift kraft box.',
    scentPyramid: {
      top: 'Sun-Dried Sweet Orange Peel, Crushed Black Pepper',
      heart: 'Ceylon Cinnamon Bark, Star Anise, Whole Clove Bud',
      base: 'Warm Smoked Cedarwood, Golden Amber, Creamy Vanilla',
    },
    description: [
      'Crafted for warm, unhurried evenings and thoughtful gifting, the Spiced Citrus & Wood Bowl Gift Candle blends rich natural woodcraft with whole aromatic botanicals. Hand-poured into a smoothly turned, dark-stained hardwood bowl, the creamy ivory wax is topped by hand with a caramelized dried blood-orange slice, a rolled Ceylon cinnamon stick, whole star anise pods, cloves, and crushed black peppercorns.',
      'Presented nestled in cream crinkle paper inside an eco-luxe kraft mailer box, it arrives ready to gift straight out of the parcel. When lit, the single braided cotton wick warms the botanicals gently, filling your living room, study, or dining table with a cozy, spiced citrus aroma—and once the wax is finished, the solid wooden bowl can be wiped clean and reused as a trinket or dry-fruit dish.',
    ],
    highlights: [
      'Smoothly turned, dark-stained solid mango wood bowl (reusable as a trinket or dry-fruit dish)',
      'Hand-topped with caramelized dried blood-orange slice, Ceylon cinnamon stick, whole star anise pods, cloves & crushed black peppercorns',
      'Presented nestled in cream crinkle paper inside an eco-luxe kraft gift box, ready to gift straight out of the parcel',
      'Cozy spiced citrus fragrance with Ceylon cinnamon, star anise, smoked cedarwood, golden amber & creamy vanilla',
      'Lead-free braided cotton wick with 25–30 hours estimated burn time',
      '100% hand-poured in small batches',
    ],
    specs: {
      burnTime: '25–30 hours',
      wax: 'Hand-poured natural soy-paraffin wax blend topped with whole dried botanicals',
      wick: '1 lead-free braided cotton wick',
      netWeight: '160 g (5.6 oz)',
      vessel: 'Reusable dark-stained solid wood bowl inside a kraft gift box with crinkle paper fill',
      dimensions: '11.5 cm (D) × 5.0 cm (H)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Botanical Wood Bowl Gift Candle' },
      { label: 'Collection', value: 'Festive Collection · Woody & Amber · Floral & Citrus' },
      { label: 'Bowl Diameter', value: '11.5 cm (4.5 in)' },
      { label: 'Bowl Height', value: '5.0 cm (2.0 in)' },
      { label: 'Net Wax Weight', value: '160 g (5.6 oz)' },
      { label: 'Total Product Weight', value: '~380 g (13.4 oz) with Wood Bowl & Gift Box' },
      { label: 'Estimated Burn Time', value: '25–30 hours' },
      { label: 'Wick', value: '1 lead-free braided cotton wick' },
      {
        label: 'Wax Composition',
        value: 'Hand-poured natural soy-paraffin wax blend topped with whole dried botanicals',
      },
      {
        label: 'Vessel & Packaging',
        value: 'Reusable dark-stained solid wood bowl inside a kraft gift box with crinkle paper fill',
      },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before each lighting to maintain a clean, steady flame.',
      'Keep whole botanical spices clear of the direct flame while burning, and allow the melt pool to reach near the inner wood rim (2–3 hours) on the first burn.',
      'Always place on a level, heat-resistant surface away from drafts, children, and pets, and extinguish once 1 cm of wax remains at the bottom of the wooden bowl.',
    ],
    artisanNote:
      'Each wooden bowl is turned from natural hardwood and topped by hand with whole dried botanicals, making every piece subtly unique.',
    editionNote: 'Ready-to-Gift Kraft Box',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8__2__aeccc0d5.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8__2__aeccc0d5.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8__1__9fb08e90.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_qef85iqef85iqef8_7cc5faa3.jpeg',
    ],
    galleryLabels: [
      'Gift Box Studio Hero View',
      'Lit Interior Ambiance View',
      'Macro Botanical Detail View',
    ],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'botanical-stem',
    },
  },

  // =========================================================================
  // PRODUCT #12 — FESTIVE COLLECTION · SCULPTURAL COLLECTION (12)
  // =========================================================================
  {
    id: 'glorya-12',
    slug: 'crimson-holly-bell-bubble-cube-candle',
    number: '12',
    name: 'Crimson Holly & Bell Bubble Cube Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Bubble Cube Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Woody & Amber'],
    price: 399,
    originalPrice: 570,
    tagline: 'Two-Tone Ivory & Crimson Sculptural Bubble Cube with Holly & Gold Bell.',
    fragrance: 'Frosted Cranberry, Spiced Mulled Wine, Ceylon Cinnamon & Warm Amber',
    scentSummary: 'Frosted Cranberry · Spiced Mulled Wine · Ceylon Cinnamon · Warm Amber',
    shortSummary:
      'Two-tone creamy ivory and crimson-red bubble cube candle finished with hand-sculpted green holly leaves, red berries, and a miniature gold jingle bell.',
    scentPyramid: {
      top: 'Frosted Cranberry, Blood Orange Zest, Pink Peppercorn',
      heart: 'Spiced Mulled Wine, Ceylon Cinnamon, Red Currant',
      base: 'Warm Amber, Madagascar Vanilla Bean, Cedarwood',
    },
    description: [
      'A striking statement piece for winter tablescapes and festive gifting, the Crimson Holly & Bell Bubble Cube Candle pairs two upper tiers of silky ivory wax with a rich crimson-red base. Each 27-sphere sculptural cube is hand-poured and adorned on top with finely veined olive-green holly leaves, crimson wax berries, and a delicate metallic gold bell beside the cotton wick.',
      'When lit, the warm glow softly illuminates the translucent ivory spheres from within while releasing a celebratory aroma of spiced winter berries, warm cinnamon bark, and velvety vanilla.',
    ],
    highlights: [
      'Two-tone 27-sphere sculptural bubble cube with silky ivory upper tiers and rich crimson-red base',
      'Hand-adorned with finely veined olive-green holly leaves, crimson wax berries & miniature metallic gold jingle bell',
      'Celebratory winter scent profile of frosted cranberry, spiced mulled wine, Ceylon cinnamon & Madagascar vanilla',
      'Lead-free braided cotton wick with 25–30 hours estimated burn time',
      'Hand-poured natural soy-paraffin sculptural wax blend ideal for winter tablescapes and festive gifting',
    ],
    specs: {
      burnTime: '25–30 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick (remove miniature bell charm before lighting)',
      netWeight: '160 g (5.6 oz)',
      vessel: 'Freestanding 27-Sphere Sculptural Bubble Cube',
      dimensions: '6.0 cm × 6.0 cm × 6.0 cm (2.4 in × 2.4 in × 2.4 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Bubble Cube Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection' },
      { label: 'Scent Profile', value: 'Fruity · Woody & Amber' },
      { label: 'Dimensions', value: '6.0 cm × 6.0 cm × 6.0 cm (2.4 in × 2.4 in × 2.4 in)' },
      { label: 'Net Wax Weight', value: '160 g (5.6 oz)' },
      { label: 'Estimated Burn Time', value: '25–30 hours' },
      {
        label: 'Wick',
        value: '1 lead-free braided cotton wick (remove miniature bell charm before lighting)',
      },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the miniature gold bell charm and trim the cotton wick to 5 mm (¼ in) before lighting.',
      'Always burn on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and never leave a burning candle unattended.',
    ],
    artisanNote:
      'Each sculptural bubble cube and holly-berry accent is hand-poured and hand-finished, making every piece subtly unique.',
    editionNote: 'Festive Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf_9c228157.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf_9c228157.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__1__47c4d6e8.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__2__b585eb24.jpeg',
    ],
    galleryLabels: [
      'Studio Plinth Hero View',
      'Lit Interior Ambiance View',
      'Macro Festive Detail View',
    ],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },

  // =========================================================================
  // PRODUCT #13 — FESTIVE COLLECTION · SCULPTURAL COLLECTION (13)
  // =========================================================================
  {
    id: 'glorya-13',
    slug: 'evergreen-pine-crimson-holly-bubble-cube-candle',
    number: '13',
    name: 'Evergreen Pine & Crimson Holly Bubble Cube Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Bubble Cube Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Botanical', 'Woody & Amber'],
    price: 399,
    originalPrice: 570,
    tagline: 'Two-Tone Ivory & Forest-Green Bubble Cube with Crimson Holly & Gold Bell.',
    fragrance: 'Siberian Fir Needle, Blue Spruce, Crushed Juniper & Atlas Cedarwood',
    scentSummary: 'Siberian Fir Needle · Blue Spruce · Crushed Juniper · Atlas Cedarwood',
    shortSummary:
      'Two-tone ivory and deep forest-green bubble cube candle crowned with sculpted crimson holly leaves, emerald berries, and a gold jingle bell.',
    scentPyramid: {
      top: 'Siberian Fir Needle, Crisp Eucalyptus, Crushed Juniper',
      heart: 'Blue Spruce, Winter Rosemary, Clove Leaf',
      base: 'Atlas Cedarwood, Balsam Resin, Earthy Oakmoss',
    },
    description: [
      'Inspired by snow-dusted evergreen forests, the Evergreen Pine & Crimson Holly Bubble Cube Candle contrasts creamy ivory wax spheres against a deep botanical forest-green base. Hand-finished with crimson-red holly leaves, green berries, and a miniature gold bell charm, its crisp two-tone silhouette brings timeless winter elegance to mantels, bookshelves, and dinner settings.',
      'As the wick burns, it fills the room with the crisp, grounding scent of freshly cut balsam fir needles, crushed juniper berries, and warm resinous woods.',
    ],
    highlights: [
      'Two-tone sculptural bubble cube pairing creamy ivory upper spheres with a deep botanical forest-green base',
      'Hand-finished with sculpted crimson-red holly leaves, emerald berries & miniature gold jingle bell',
      'Crisp, grounding evergreen fragrance of Siberian fir needle, blue spruce, juniper & Atlas cedarwood',
      'Lead-free braided cotton wick with 25–30 hours estimated burn time',
      'Hand-poured natural soy-paraffin sculptural wax blend crafted for winter styling and festive gifting',
    ],
    specs: {
      burnTime: '25–30 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick (remove miniature bell charm before lighting)',
      netWeight: '160 g (5.6 oz)',
      vessel: 'Freestanding Sculptural Bubble Cube',
      dimensions: '6.0 cm × 6.0 cm × 6.0 cm (2.4 in × 2.4 in × 2.4 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Bubble Cube Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection' },
      { label: 'Scent Profile', value: 'Botanical · Woody & Amber' },
      { label: 'Dimensions', value: '6.0 cm × 6.0 cm × 6.0 cm (2.4 in × 2.4 in × 2.4 in)' },
      { label: 'Net Wax Weight', value: '160 g (5.6 oz)' },
      { label: 'Estimated Burn Time', value: '25–30 hours' },
      {
        label: 'Wick',
        value: '1 lead-free braided cotton wick (remove miniature bell charm before lighting)',
      },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the miniature gold bell charm and trim the cotton wick to 5 mm (¼ in) before lighting.',
      'Always burn on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and never leave a burning candle unattended.',
    ],
    artisanNote:
      'Each sculptural bubble cube and holly-berry accent is hand-poured and hand-finished, making every piece subtly unique.',
    editionNote: 'Festive Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__3__7119de46.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__3__7119de46.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__5__5cfe8f86.jpeg',
    ],
    galleryLabels: ['Studio Plinth Hero View', 'Lit Interior Ambiance View'],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },

  // =========================================================================
  // PRODUCT #14 — FESTIVE COLLECTION · SCULPTURAL COLLECTION (14)
  // =========================================================================
  {
    id: 'glorya-14',
    slug: 'winter-ivory-crimson-holly-bubble-cube-candle',
    number: '14',
    name: 'Winter Ivory & Crimson Holly Bubble Cube Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Bubble Cube Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Floral & Citrus', 'Woody & Amber'],
    price: 399,
    originalPrice: 570,
    tagline: 'Monochrome Creamy Ivory Bubble Cube with Crimson Holly & Gold Bell.',
    fragrance: 'Sweet Mandarin Blossom, White Jasmine, Whipped Vanilla & Mysore Sandalwood',
    scentSummary: 'Sweet Mandarin Blossom · White Jasmine · Whipped Vanilla · Mysore Sandalwood',
    shortSummary:
      'Monochrome creamy ivory bubble cube candle accented with vibrant crimson holly leaves, forest-green berries, and a miniature gold bell.',
    scentPyramid: {
      top: 'Sweet Mandarin Blossom, Frosted Pear, Bergamot Mist',
      heart: 'White Jasmine, Creamy Coconut Milk, Heliotrope',
      base: 'Whipped Vanilla, Soft White Musk, Mysore Sandalwood',
    },
    description: [
      'Minimalist yet unmistakably festive, the Winter Ivory & Crimson Holly Bubble Cube Candle showcases a pure, all-ivory 3×3×3 sphere silhouette punctuated by a vibrant pop of hand-sculpted crimson holly leaves, green berries, and a tiny gold jingle bell. Designed to complement neutral, modern, and classic interiors alike, it works effortlessly as a standalone accent or thoughtful stocking stuffer.',
      'Lit or unlit, it imparts a soft, comforting fragrance of whipped vanilla cream, white cashmere, and delicate winter blossoms.',
    ],
    highlights: [
      'Pure monochrome all-ivory 3×3×3 sculptural bubble cube silhouette',
      'Hand-finished with vibrant crimson holly leaves, forest-green berries & miniature gold jingle bell',
      'Comforting fragrance of whipped vanilla, white jasmine, sweet mandarin blossom & Mysore sandalwood',
      'Lead-free braided cotton wick with 25–30 hours estimated burn time',
      'Hand-poured natural soy-paraffin sculptural wax blend suited for neutral, modern, and festive interiors',
    ],
    specs: {
      burnTime: '25–30 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick (remove miniature bell charm before lighting)',
      netWeight: '160 g (5.6 oz)',
      vessel: 'Freestanding 3×3×3 Sculptural Bubble Cube',
      dimensions: '6.0 cm × 6.0 cm × 6.0 cm (2.4 in × 2.4 in × 2.4 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Bubble Cube Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection' },
      { label: 'Scent Profile', value: 'Floral & Citrus · Woody & Amber' },
      { label: 'Dimensions', value: '6.0 cm × 6.0 cm × 6.0 cm (2.4 in × 2.4 in × 2.4 in)' },
      { label: 'Net Wax Weight', value: '160 g (5.6 oz)' },
      { label: 'Estimated Burn Time', value: '25–30 hours' },
      {
        label: 'Wick',
        value: '1 lead-free braided cotton wick (remove miniature bell charm before lighting)',
      },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Remove the miniature gold bell charm and trim the cotton wick to 5 mm (¼ in) before lighting.',
      'Always burn on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and never leave a burning candle unattended.',
    ],
    artisanNote:
      'Each sculptural bubble cube and holly-berry accent is hand-poured and hand-finished, making every piece subtly unique.',
    editionNote: 'Festive Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__6__0e1f1649.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__6__0e1f1649.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__7__a78da0db.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_q7wf00q7wf00q7wf__8__4a58d093.jpeg',
    ],
    galleryLabels: [
      'Studio Plinth Hero View',
      'Lit Interior Ambiance View',
      'Macro Festive Detail View',
    ],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },

  // =========================================================================
  // PRODUCT #15 — FESTIVE COLLECTION · SCULPTURAL COLLECTION · GIFT SETS (15)
  // =========================================================================
  {
    id: 'glorya-15',
    slug: 'merry-christmas-wooden-dough-bowl-candle',
    number: '15',
    name: 'Merry Christmas Wooden Dough Bowl Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Wooden Dough Bowl Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 999,
    originalPrice: 1429,
    tagline: 'Heirloom Holiday Dough Bowl with Hand-Piped Pine Wreath & Twin Flames.',
    fragrance: 'Siberian Fir Needle, Ceylon Cinnamon, Crushed Cranberry & Smoked Cedarwood',
    scentSummary: 'Siberian Fir Needle · Ceylon Cinnamon · Crushed Cranberry · Smoked Cedarwood',
    shortSummary:
      'Hand-carved wooden dough bowl candle filled with creamy ivory wax, bordered by a piped pine wreath, miniature snowman, red bow, Christmas stocking, and raised "MERRY CHRISTMAS" tiles.',
    scentPyramid: {
      top: 'Siberian Fir Needle, Crisp Winter Air, Sweet Orange Peel',
      heart: 'Ceylon Cinnamon Bark, Clove Bud, Crushed Cranberry',
      base: 'Smoked Cedarwood, Warm Amber, Madagascar Vanilla Bean',
    },
    description: [
      'Designed as an heirloom centerpiece for holiday tablescapes and festive gifting, the Merry Christmas Wooden Dough Bowl Candle pairs rustic solid woodcraft with intricate hand-piped wax artistry. Poured into a smoothly carved, rounded-corner wooden dough bowl, the creamy ivory wax center spells out "MERRY CHRISTMAS" in raised letter tiles flanked by dual cotton wicks.',
      'Framing the center is a lush, hand-piped evergreen pine and holly wreath accented with pearl and gold beads, a crimson ribbon bow, a cheerful top-hatted snowman, a festive stocking, and winter holly berries. When lit, the twin flames cast a warm, inviting glow across the sculpted wreath while releasing a rich holiday aroma of freshly cut pine, warm cinnamon spice, and vanilla woods—and once finished, the solid wooden bowl can be cleaned and reused as a decorative catchall or centerpiece tray.',
    ],
    highlights: [
      'Hand-carved solid wooden dough bowl (reusable as a decorative catchall or centerpiece tray)',
      'Hand-piped evergreen pine and holly wreath with pearl & gold beads, crimson bow, top-hatted snowman & Christmas stocking',
      'Raised "MERRY CHRISTMAS" letter tiles set in creamy ivory wax flanked by dual braided cotton wicks',
      'Rich holiday scent of Siberian fir needle, Ceylon cinnamon, crushed cranberry, smoked cedarwood & Madagascar vanilla',
      '500 g (17.6 oz) net wax weight with 30 hours estimated burn time',
      'Heirloom holiday centerpiece ideal for tablescapes and festive gifting',
    ],
    specs: {
      burnTime: '30 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '2 lead-free braided cotton wicks',
      netWeight: '500 g (17.6 oz)',
      vessel: 'Hand-carved solid wooden dough bowl (reusable)',
      dimensions: '20.3 cm × 10.2 cm (8 in × 4 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Wooden Dough Bowl Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection · Gift Sets' },
      { label: 'Dimensions', value: '20.3 cm × 10.2 cm (8 in × 4 in)' },
      { label: 'Net Wax Weight', value: '500 g (17.6 oz)' },
      { label: 'Estimated Burn Time', value: '30 hours' },
      { label: 'Wicks', value: '2 lead-free braided cotton wicks' },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Vessel Material', value: 'Hand-carved solid wooden dough bowl (reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim both cotton wicks to 5 mm (¼ in) before each lighting to ensure clean, steady flames.',
      'Place the wooden bowl on a level, heat-resistant tray or coaster, and burn for 2–3 hours per session so the wax melts evenly across the center.',
      'Keep away from drafts, children, and pets, and extinguish once 1 cm of wax remains at the bottom of the wooden vessel.',
    ],
    artisanNote:
      'Each wooden dough bowl is carved from solid wood and finished by hand with piped botanical detailing, making every holiday centerpiece one of a kind.',
    editionNote: 'Holiday Centerpiece Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__1__d7caac5c.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__1__d7caac5c.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__2__100fb525.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_ohg1yaohg1yaohg1__3__05eb4db5.jpeg',
    ],
    galleryLabels: [
      'Studio Hero View',
      'Lit Interior Ambiance',
      'Macro Craftsmanship Detail View',
    ],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },

  // =========================================================================
  // PRODUCT #16 — FESTIVE COLLECTION · SCULPTURAL COLLECTION · GIFT SETS (16)
  // =========================================================================
  {
    id: 'glorya-16',
    slug: 'ribbed-honey-ivory-evergreen-tree-candle',
    number: '16',
    name: 'Ribbed Honey-Ivory Evergreen Tree Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Evergreen Tree Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 350,
    originalPrice: 500,
    tagline: 'Tiered Ribbed Honey-Cream & Ivory Evergreen Tree with Crimson Bow & Gold Bell.',
    fragrance: 'Siberian Fir Needle, Wildflower Honey, Ceylon Cinnamon & Atlas Cedarwood',
    scentSummary: 'Siberian Fir Needle · Wildflower Honey · Ceylon Cinnamon · Atlas Cedarwood',
    shortSummary:
      'Hand-poured tiered evergreen tree candle in warm honey-cream and ivory ribbed wax, crowned with a crimson grosgrain ribbon bow and miniature gold jingle bell.',
    scentPyramid: {
      top: 'Siberian Fir Needle, Crisp Winter Air, Sweet Mandarin Zest',
      heart: 'Wildflower Honey, Ceylon Cinnamon Bark, Juniper Berry',
      base: 'Atlas Cedarwood, Warm Golden Amber, Madagascar Vanilla',
    },
    description: [
      'A refined sculptural accent for holiday tablescapes, mantels, and festive gifting, the Ribbed Honey-Ivory Evergreen Tree Candle features tiered, finely ribbed boughs transitioning softly from creamy ivory at the peak to warm golden-honey wax at the base. Finished by hand near the crown with a crisp crimson ribbon bow and a delicate metallic gold jingle bell, it brings understated seasonal warmth to any corner of the home.',
      'When lit, the flame casts a gentle, translucent glow through the fluted wax tiers while filling the room with an inviting winter blend of fresh balsam fir, warm honeyed amber, and subtle cedarwood.',
    ],
    highlights: [
      'Tiered, finely ribbed evergreen tree silhouette transitioning from creamy ivory peak to warm golden-honey base',
      'Hand-finished near the crown with a crisp crimson grosgrain ribbon bow & miniature metallic gold jingle bell',
      'Inviting winter fragrance of Siberian fir needle, wildflower honey, Ceylon cinnamon, Atlas cedarwood & golden amber',
      '~145 g (5.1 oz) net wax weight with ~22–28 hours estimated burn time',
      'Hand-poured natural soy-paraffin sculptural wax blend ideal for holiday tablescapes, mantels, and festive gifting',
    ],
    specs: {
      burnTime: '~22–28 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick (remove ribbon bow and bell charm before lighting)',
      netWeight: '~145 g (5.1 oz)',
      vessel: 'Freestanding Sculptural Ribbed Evergreen Tree',
      dimensions: 'Base Diameter ~7.5 cm (3.0 in) × Height ~10.5 cm (4.1 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Evergreen Tree Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection · Gift Sets' },
      { label: 'Base Diameter', value: '~7.5 cm (3.0 in)' },
      { label: 'Height', value: '~10.5 cm (4.1 in)' },
      { label: 'Net Wax Weight', value: '~145 g (5.1 oz)' },
      { label: 'Estimated Burn Time', value: '~22–28 hours' },
      {
        label: 'Wick',
        value: '1 lead-free braided cotton wick (remove ribbon bow and bell charm before lighting)',
      },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Untie and remove the crimson ribbon bow and gold bell charm, and trim the cotton wick to 5 mm (¼ in) before lighting.',
      'Always place on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and extinguish when 1 cm of wax remains at the base.',
    ],
    artisanNote:
      'Each ribbed evergreen tree candle is hand-poured in small batches and finished with a hand-tied crimson grosgrain bow and miniature gold jingle bell.',
    editionNote: 'Festive Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__1__ef429235.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__1__ef429235.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__2__88d3402b.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_fhfef3fhfef3fhfe__3__a82b6d58.jpeg',
    ],
    galleryLabels: [
      'Studio Hero View',
      'Lit Interior Ambiance',
      'Macro Craftsmanship Detail View',
    ],
    vesselDesign: {
      shape: 'fluted',
      vesselHex: '#D8C3A5',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },

  // =========================================================================
  // PRODUCT #17 — FESTIVE COLLECTION · SCULPTURAL COLLECTION · GIFT SETS (17)
  // =========================================================================
  {
    id: 'glorya-17',
    slug: 'ivory-reindeer-jingle-bell-candle',
    number: '17',
    name: 'Ivory Reindeer & Jingle Bell Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Reindeer Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 100,
    originalPrice: 143,
    tagline: 'Minimalist Matte Ivory Standing Reindeer with Crimson Bow & Gold Jingle Bell.',
    fragrance: 'Frosted Mandarin, Vanilla Cream, Winter Jasmine & Warm Cedarwood',
    scentSummary: 'Frosted Mandarin · Vanilla Cream · Winter Jasmine · Warm Cedarwood',
    shortSummary:
      'Minimalist matte ivory-white standing reindeer wax candle tied with a crimson grosgrain ribbon bow and a miniature gold jingle bell.',
    scentPyramid: {
      top: 'Frosted Mandarin, Crisp Winter Air, White Pear',
      heart: 'Vanilla Cream, Ceylon Cinnamon Hint, Winter Jasmine',
      base: 'Soft White Musk, Warm Cedarwood, Sheer Amber',
    },
    description: [
      'A charming seasonal keepsake designed for holiday table settings, mantel styling, and Secret Santa gifting, the Ivory Reindeer & Jingle Bell Candle features a clean, modern standing reindeer silhouette poured in smooth matte ivory-white wax. Finished by hand around the neck with a crisp crimson grosgrain ribbon bow and a tiny metallic gold jingle bell, it adds a refined winter accent whether styled solo or grouped along a festive centerpiece.',
      'When lit, the single cotton wick perched between its stylized antlers casts a soft, welcoming glow while releasing a gentle seasonal fragrance of sweet winter vanilla, frosted mandarin, and warm cedarwood.',
    ],
    highlights: [
      'Clean, modern standing reindeer silhouette hand-poured in smooth matte ivory-white wax',
      'Hand-finished with a crisp crimson grosgrain ribbon bow & miniature metallic gold jingle bell',
      'Gentle seasonal fragrance of frosted mandarin, vanilla cream, winter jasmine & warm cedarwood',
      '~65 g (2.3 oz) net wax weight with ~10–14 hours estimated burn time',
      'Ideal keepsake accent for holiday table settings, mantel styling, and Secret Santa gifting',
    ],
    specs: {
      burnTime: '~10–14 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick (remove ribbon bow and bell charm before lighting)',
      netWeight: '~65 g (2.3 oz)',
      vessel: 'Freestanding Sculptural Standing Reindeer',
      dimensions: '~7.5 cm (L) × 3.2 cm (W) × 9.0 cm (H) (3.0 in × 1.3 in × 3.5 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Reindeer Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection · Gift Sets' },
      {
        label: 'Dimensions',
        value: '~7.5 cm (L) × 3.2 cm (W) × 9.0 cm (H) (3.0 in × 1.3 in × 3.5 in)',
      },
      { label: 'Net Wax Weight', value: '~65 g (2.3 oz)' },
      { label: 'Estimated Burn Time', value: '~10–14 hours' },
      {
        label: 'Wick',
        value: '1 lead-free braided cotton wick (remove ribbon bow and bell charm before lighting)',
      },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Untie and remove the crimson ribbon bow and gold jingle bell charm, and trim the cotton wick to 5 mm (¼ in) before lighting.',
      'Place on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and extinguish when 1 cm of wax remains at the base.',
    ],
    artisanNote:
      'Each standing reindeer candle is hand-poured in smooth matte ivory wax and finished by hand with a crimson grosgrain bow and miniature gold jingle bell.',
    editionNote: 'Festive Keepsake Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b_2619d5bc.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b_2619d5bc.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b__1__78873986.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_tw1bjutw1bjutw1b__2__da200db3.jpeg',
    ],
    galleryLabels: [
      'Studio Hero View',
      'Lit Interior Ambiance',
      'Macro Craftsmanship Detail View',
    ],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },

  // =========================================================================
  // PRODUCT #18 — FESTIVE COLLECTION · SCULPTURAL COLLECTION · GIFT SETS (18)
  // =========================================================================
  {
    id: 'glorya-18',
    slug: 'cozy-knit-holiday-stocking-candle',
    number: '18',
    name: 'Cozy Knit Holiday Stocking Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Holiday Stocking Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 350,
    originalPrice: 500,
    tagline: 'Cable-Knit Blush-Pink Stocking with Raised Pine Tree & Sage-Green Knit Cuff.',
    fragrance: 'Sugared Winter Berries, Cashmere Woods, Whipped Vanilla & Crisp Pine',
    scentSummary: 'Sugared Winter Berries · Cashmere Woods · Whipped Vanilla · Crisp Pine',
    shortSummary:
      'Hand-poured cable-knit Christmas stocking candle in pastel blush-pink wax with a raised knit pine tree emblem and a thick sage-green ribbed knit cuff.',
    scentPyramid: {
      top: 'Sugared Winter Berries, Sweet Mandarin, Crisp Pine Needle',
      heart: 'Cashmere Woods, Cinnamon Sugar, White Jasmine',
      base: 'Whipped Vanilla Bean, Soft White Musk, Cedarwood',
    },
    description: [
      'Inspired by cozy winter evenings and hand-knitted holiday heirlooms, the Cozy Knit Holiday Stocking Candle showcases finely detailed yarn-stitch textures sculpted directly into creamy wax. Its pastel blush-pink body features a raised knit evergreen tree motif along the side, topped with a thick sage-green ribbed knit cuff and a single cotton wick nestled inside.',
      'Whether displayed on a mantel, bookshelf, or holiday dinner table—or gifted as a charming Secret Santa keepsake—it brings warm texture and festive charm to any space. When lit, it releases a comforting winter fragrance of sugared winter berries, warm vanilla cashmere, and fresh pine needles.',
    ],
    highlights: [
      'Finely sculpted cable-knit yarn-stitch texture in pastel blush-pink wax with raised knit pine tree emblem',
      'Topped with a thick sage-green ribbed knit cuff and a single lead-free braided cotton wick',
      'Comforting winter fragrance of sugared winter berries, cashmere woods, whipped vanilla & crisp pine needles',
      '~135 g (4.8 oz) net wax weight with ~20–25 hours estimated burn time',
      'Charming sculptural holiday accent for mantels, dinner tables, and Secret Santa gifting',
    ],
    specs: {
      burnTime: '~20–25 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick',
      netWeight: '~135 g (4.8 oz)',
      vessel: 'Freestanding Sculptural Knit Holiday Stocking',
      dimensions: '~8.5 cm (L) × 4.8 cm (W) × 9.5 cm (H) (3.3 in × 1.9 in × 3.7 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Holiday Stocking Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection · Gift Sets' },
      {
        label: 'Dimensions',
        value: '~8.5 cm (L) × 4.8 cm (W) × 9.5 cm (H) (3.3 in × 1.9 in × 3.7 in)',
      },
      { label: 'Net Wax Weight', value: '~135 g (4.8 oz)' },
      { label: 'Estimated Burn Time', value: '~20–25 hours' },
      { label: 'Wick', value: '1 lead-free braided cotton wick' },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before each lighting for a clean, steady flame.',
      'Always place on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and extinguish when 1 cm of wax remains at the base.',
    ],
    artisanNote:
      'Each cable-knit holiday stocking candle is hand-poured in two contrasting botanical tones to highlight every yarn stitch and knit cuff rib.',
    editionNote: 'Festive Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn_c1d85491.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn_c1d85491.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn__1__5732f563.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_zcjnhwzcjnhwzcjn__2__05a955a8.jpeg',
    ],
    galleryLabels: [
      'Studio Hero View',
      'Lit Interior Ambiance',
      'Macro Craftsmanship Detail View',
    ],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },

  // =========================================================================
  // PRODUCT #19 — FESTIVE COLLECTION · SCULPTURAL COLLECTION · GIFT SETS (19)
  // =========================================================================
  {
    id: 'glorya-19',
    slug: 'sculpted-ivory-santa-claus-candle',
    number: '19',
    name: 'Sculpted Ivory Santa Claus Candle',
    brand: 'GLORYA',
    productType: 'Sculptural Santa Claus Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Sculptural Collection', 'Premium Gift Collection'],
    price: 450,
    originalPrice: 643,
    tagline: 'Velvety Ivory Santa Figurine with Curly Beard, Pom-Pom Hat & Gift Sack.',
    fragrance: 'Sweet Mandarin Zest, Ceylon Cinnamon Bark, Madagascar Vanilla & Cedarwood',
    scentSummary: 'Sweet Mandarin Zest · Ceylon Cinnamon · Madagascar Vanilla · Atlas Cedarwood',
    shortSummary:
      'Hand-poured creamy ivory-white Santa Claus figurine candle featuring finely sculpted beard waves, pom-pom hat, belted coat, mittens, and gift sack.',
    scentPyramid: {
      top: 'Sweet Mandarin Zest, Frosted Cranberry, Crisp Winter Air',
      heart: 'Ceylon Cinnamon Bark, Clove Bud, Nutmeg Blossom',
      base: 'Madagascar Vanilla Bean, Warm Golden Amber, Atlas Cedarwood',
    },
    description: [
      'A charming centerpiece for holiday tablescapes, mantels, and festive gifting, the Sculpted Ivory Santa Claus Candle brings classic winter nostalgia into a refined monochrome ivory palette. Hand-poured in smooth, velvety ivory-white wax, every detail—from his flowing curly beard and cheerful mustache to his pom-pom hat, mittens, buckled belt, and slung gift sack—is cleanly molded for a crisp sculptural finish.',
      'Whether displayed unlit alongside evergreen accents or glowing softly during evening gatherings, its single braided cotton wick fills the room with a warm holiday blend of spiced orange peel, cinnamon bark, and creamy vanilla woods.',
    ],
    highlights: [
      'Refined monochrome ivory Santa Claus figurine with sculpted beard waves, pom-pom hat, mittens, buckled belt & gift sack',
      'Hand-poured in smooth, velvety ivory-white sculptural wax blend for a crisp heirloom finish',
      'Warm holiday fragrance of sweet mandarin zest, Ceylon cinnamon bark, clove bud, Madagascar vanilla & Atlas cedarwood',
      '~165 g (5.8 oz) net wax weight with ~24–30 hours estimated burn time',
      'Lead-free braided cotton wick ideal for holiday tablescapes, mantels, and festive gifting',
    ],
    specs: {
      burnTime: '~24–30 hours',
      wax: 'Hand-poured natural soy-paraffin sculptural wax blend',
      wick: '1 lead-free braided cotton wick',
      netWeight: '~165 g (5.8 oz)',
      vessel: 'Freestanding Sculptural Santa Claus Figurine',
      dimensions: '~7.5 cm (L) × 6.0 cm (W) × 11.5 cm (H) (3.0 in × 2.4 in × 4.5 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Sculptural Santa Claus Candle' },
      { label: 'Collection', value: 'Festive Collection · Sculptural Collection · Gift Sets' },
      {
        label: 'Dimensions',
        value: '~7.5 cm (L) × 6.0 cm (W) × 11.5 cm (H) (3.0 in × 2.4 in × 4.5 in)',
      },
      { label: 'Net Wax Weight', value: '~165 g (5.8 oz)' },
      { label: 'Estimated Burn Time', value: '~24–30 hours' },
      { label: 'Wick', value: '1 lead-free braided cotton wick' },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin sculptural wax blend' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before each lighting for a clean, steady flame.',
      'Always place on a heat-resistant dish or coaster with a raised rim to catch sculptural wax drips.',
      'Keep away from drafts, children, and pets, and extinguish when 1 cm of wax remains at the base.',
    ],
    artisanNote:
      'Each monochrome ivory Santa Claus figurine is hand-poured in small batches to preserve crisp beard waves and festive sculptural detail.',
    editionNote: 'Festive Sculptural Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4_b4a6a56c.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4_b4a6a56c.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4__1__8b6e3ff2.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_pwz4e1pwz4e1pwz4__2__82ebb4ba.jpeg',
    ],
    galleryLabels: [
      'Studio Hero View',
      'Lit Interior Ambiance',
      'Macro Craftsmanship Detail View',
    ],
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },

  // =========================================================================
  // PRODUCT #20 — FESTIVE COLLECTION · BOTANICAL · WOODY & AMBER · GIFT SETS (20)
  // =========================================================================
  {
    id: 'glorya-20',
    slug: 'festive-evergreen-coconut-shell-candle',
    number: '20',
    name: 'Festive Evergreen Coconut Shell Candle',
    brand: 'GLORYA',
    productType: 'Natural Coconut Shell Candle',
    collection: 'Festive Collection',
    secondaryCollections: ['Botanical', 'Woody & Amber', 'Premium Gift Collection'],
    price: 550,
    originalPrice: 786,
    tagline: 'Reclaimed Coconut Shell Candle with Jute Bow, Cedar Sprigs & Winter Berries.',
    fragrance: 'Crisp Cypress Needle, Toasted Coconut Milk, Mysore Sandalwood & Amber',
    scentSummary: 'Crisp Cypress Needle · Toasted Coconut Milk · Mysore Sandalwood · Golden Amber',
    shortSummary:
      'Hand-poured creamy ivory soy wax inside a natural fibrous coconut shell bowl, tied with a rustic jute twine bow, fresh cedar sprigs, and red winter berries.',
    scentPyramid: {
      top: 'Crisp Cypress Needle, Frosted Berry, Sweet Orange Peel',
      heart: 'Toasted Coconut Milk, Cedar Leaf, Clove Bud',
      base: 'Mysore Sandalwood, Warm Golden Amber, Madagascar Vanilla',
    },
    description: [
      'Bringing organic coastal texture into a cozy winter celebration, the Festive Evergreen Coconut Shell Candle is hand-poured into an authentic, sustainably reclaimed coconut shell vessel. Wrapped around its textured exterior with a multi-strand natural jute twine bow, delicate cedar greenery, and vibrant red winter berries, it doubles as an effortless holiday table centerpiece and thoughtful seasonal gift.',
      'When lit, the single braided cotton wick creates a deep, even melt pool that warms the room with a crisp woodland aroma of fresh cypress boughs, toasted coconut cream, and warm sandalwood—and once the wax is finished, the sturdy coconut bowl can be wiped clean and reused as a keepsake dish.',
    ],
    highlights: [
      'Sustainably reclaimed natural fibrous coconut shell bowl (reusable as a keepsake dish)',
      'Hand-tied with multi-strand rustic jute twine bow, delicate cedar sprigs & vibrant red winter berries',
      'Crisp woodland fragrance of cypress needle, toasted coconut milk, Mysore sandalwood, golden amber & Madagascar vanilla',
      '~180 g (6.3 oz) net wax weight with ~28–35 hours estimated burn time',
      'Lead-free braided cotton wick poured with natural soy-paraffin wax blend for a deep, even melt pool',
    ],
    specs: {
      burnTime: '~28–35 hours',
      wax: 'Hand-poured natural soy-paraffin wax blend',
      wick: '1 lead-free braided cotton wick',
      netWeight: '~180 g (6.3 oz)',
      vessel: 'Reclaimed natural coconut shell (reusable)',
      dimensions: 'Shell Diameter ~10.0–11.0 cm (3.9–4.3 in) × Height ~8.0–9.0 cm (3.1–3.5 in)',
    },
    specRows: [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Product Type', value: 'Natural Coconut Shell Candle' },
      { label: 'Collection', value: 'Festive Collection · Botanical · Woody & Amber · Gift Sets' },
      { label: 'Shell Diameter', value: '~10.0–11.0 cm (3.9–4.3 in)' },
      { label: 'Shell Height', value: '~8.0–9.0 cm (3.1–3.5 in)' },
      { label: 'Net Wax Weight', value: '~180 g (6.3 oz)' },
      { label: 'Estimated Burn Time', value: '~28–35 hours' },
      { label: 'Wick', value: '1 lead-free braided cotton wick' },
      { label: 'Wax Composition', value: 'Hand-poured natural soy-paraffin wax blend' },
      { label: 'Vessel Material', value: 'Reclaimed natural coconut shell (reusable)' },
      { label: 'Handmade', value: 'Yes' },
    ],
    careTabs: STANDARD_CARE_TABS,
    careList: [
      'Trim the cotton wick to 5 mm (¼ in) before each lighting for a clean, steady flame.',
      'Allow the melt pool to reach near the inner coconut shell wall (2–3 hours) on the first burn to prevent tunneling.',
      'Place on a level, heat-resistant coaster or tray away from drafts, children, and pets, and extinguish once 1 cm of wax remains at the bottom of the shell.',
    ],
    artisanNote:
      'Every reclaimed coconut shell has its own organic fibrous grain and natural contour, finished by hand with rustic jute twine and botanical holiday accents.',
    editionNote: 'Botanical Holiday Edition',
    isFeatured: true,
    image: '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd_1690c1fd.jpeg',
    galleryImages: [
      '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd_1690c1fd.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd__1__61e6aa70.jpeg',
      '/assets/aistudio/Gemini_Generated_Image_nehd5pnehd5pnehd__2__4b6a278f.jpeg',
    ],
    galleryLabels: [
      'Studio Hero View',
      'Lit Interior Ambiance',
      'Macro Botanical Detail View',
    ],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },
];

export const FLAGSHIP_CANDLE: Candle = CANDLES[0];
