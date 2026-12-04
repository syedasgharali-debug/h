export type CandleCollection =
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
  collection: CandleCollection;
  price: number; // Price in Indian Rupees (INR)
  tagline: string;
  scentSummary: string;
  scentPyramid: ScentPyramid;
  description: string[];
  highlights: string[];
  specs: CandleSpecs;
  careTabs: CareInstructionTab[];
  editionNote?: string;
  isFlagship?: boolean;
  isFeatured?: boolean;
  image?: string;
  galleryImages?: string[];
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
  // WINTER COLLECTION (01 – 05)
  // =========================================================================
  {
    id: 'glorya-01',
    slug: 'winter-wonderland-candle',
    number: '01',
    name: 'Winter Wonderland Candle',
    collection: 'Winter',
    price: 2850,
    tagline: 'Still snow over pine boughs, warmed by hearth cedar and vanilla bean.',
    scentSummary: 'Frosted Pine · White Cedarwood · Madagascar Vanilla Bean · Spiced Clove',
    scentPyramid: {
      top: 'Frosted Pine Needles, Crisp Snow Air',
      heart: 'White Cedarwood, Crushed Spiced Clove',
      base: 'Madagascar Vanilla Bean, Warm Fir Balsam',
    },
    description: [
      'Composed as the quiet centerpiece of winter evenings, GLORYA’s flagship Winter Wonderland Candle captures the crystalline calm of snow-laden alpine forests at twilight.',
      'An opening breath of frosted pine gives way to dry white cedarwood and softly crushed spiced clove, settling into a lingering veil of whole Madagascar vanilla bean. Hand-poured in small numbered runs into a hand-blown matte emerald glass vessel, each piece elevates Indian luxury interiors long after the flame is extinguished.',
    ],
    highlights: [
      'Hand-blown matte emerald glass vessel crafted for lifetime reuse',
      '100% pure soy & coconut wax blend for clean, slow combustion',
      'Layered cold and hot fragrance throw with frosted pine and vanilla bean',
      'Unbleached braided cotton wick engineered for a calm, soot-free flame',
      'Up to 65 hours of aromatic illumination per vessel',
      'Hand-poured, cured, and inspected individually in our Indian atelier',
    ],
    specs: {
      burnTime: '65 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '280g / 9.8 oz',
      vessel: 'Hand-blown Matte Emerald Glass',
      dimensions: '9.5 cm (H) × 8.2 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    editionNote: 'Flagship Winter Edition',
    isFlagship: true,
    isFeatured: true,
    image: STUDIO_IMAGERY.winterEmeraldGlass,
    galleryImages: [
      STUDIO_IMAGERY.winterEmeraldGlass,
      STUDIO_IMAGERY.heroWinter,
      STUDIO_IMAGERY.winterSculpted,
    ],
    vesselDesign: {
      shape: 'emerald-glass',
      vesselHex: '#064E3B',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },
  {
    id: 'glorya-02',
    slug: 'snow-village-ceramic-candle',
    number: '02',
    name: 'Snow Village Ceramic Candle',
    collection: 'Winter',
    price: 2299,
    tagline: 'Sculpted snow-white soy wax artistry inspired by quiet winter hamlets.',
    scentSummary: 'Silver Spruce · White Birch · Soft Cashmere · Frost Musk',
    scentPyramid: {
      top: 'Silver Spruce, Cold Juniper Berry',
      heart: 'White Birch Bark, Winter Orris',
      base: 'Soft Cashmere Wood, Clean Frost Musk',
    },
    description: [
      'Hand-sculpted with a textured snow-white surface and miniature winter evergreens, Snow Village Ceramic celebrates artisanal detail in an understated matte ceramic bowl.',
      'Its delicate blend of silver spruce and white birch brings crisp seasonal tranquility to festive mantels, consoles, and gifting hampers.',
    ],
    highlights: [
      'Hand-sculpted miniature winter village wax detailing',
      'Low architectural matte white ceramic vessel',
      '100% pure soy & coconut wax blend',
      'Unbleached cotton wick for gentle evening glow',
      'Presented in signature rigid GLORYA archival gift box',
    ],
    specs: {
      burnTime: '48 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '210g / 7.4 oz',
      vessel: 'Hand-finished Matte White Ceramic',
      dimensions: '6.0 cm (H) × 9.5 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    editionNote: 'Sculpted Edition',
    isFeatured: true,
    image: STUDIO_IMAGERY.winterSculpted,
    galleryImages: [STUDIO_IMAGERY.winterSculpted, STUDIO_IMAGERY.heroWinter],
    vesselDesign: {
      shape: 'low-bowl',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'winter-evergreen',
    },
  },
  {
    id: 'glorya-03',
    slug: 'alpine-hearth-cedar',
    number: '03',
    name: 'Alpine Hearth Cedar',
    collection: 'Winter',
    price: 2650,
    tagline: 'Dry split timber and warm nutmeg beside a stone fireplace.',
    scentSummary: 'Atlas Cedar · Grated Nutmeg · Smoked Birch · Vetiver Root',
    scentPyramid: {
      top: 'Cold Pine Resin, Grated Nutmeg',
      heart: 'Atlas Cedarwood, Smoked Birch',
      base: 'Haitian Vetiver, Dry Ambergris Accord',
    },
    description: [
      'Built around stacked Atlas cedar and subtle spiced nutmeg, Alpine Hearth Cedar evokes the comforting stillness of snowbound mountain chalets.',
      'Poured into raw warm beige stoneware that harmonizes seamlessly with linen, plaster, and teak interiors.',
    ],
    highlights: [
      'Warm unglazed beige stoneware cylinder',
      'Earthy winter cedarwood and nutmeg composition',
      '60-hour clean soy and coconut burn profile',
      'Hand-wicked with unbleached braided cotton',
    ],
    specs: {
      burnTime: '60 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '260g / 9.1 oz',
      vessel: 'Matte Beige Stoneware',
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
    id: 'glorya-04',
    slug: 'solstice-myrrh-spruce',
    number: '04',
    name: 'Solstice Myrrh & Spruce',
    collection: 'Winter',
    price: 3499,
    tagline: 'Deep balsamic resin balanced by crisp midwinter evergreen.',
    scentSummary: 'Black Spruce · Namibian Myrrh · Star Anise · Warm Labdanum',
    scentPyramid: {
      top: 'Black Spruce Needle, Crushed Star Anise',
      heart: 'Namibian Myrrh Resin, Smoked Incense',
      base: 'Warm Labdanum, Dark Cedar',
    },
    description: [
      'Formulated for the longest nights of the year, Solstice Myrrh & Spruce layers resinous myrrh over fresh black spruce and subtle star anise.',
      'Housed in matte charcoal-black ceramic for dramatic minimalist contrast against snow-white wax.',
    ],
    highlights: [
      'Matte charcoal ceramic vessel with clean bevel rim',
      'Rich resinous evening fragrance throw',
      'Extended 68-hour burn duration',
      'Phthalate-free fine fragrance oils',
    ],
    specs: {
      burnTime: '68 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '295g / 10.4 oz',
      vessel: 'Matte Charcoal Ceramic',
      dimensions: '9.8 cm (H) × 8.4 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'cylinder',
      vesselHex: '#171717',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
    },
  },
  {
    id: 'glorya-05',
    slug: 'glacier-linen-orris',
    number: '05',
    name: 'Glacier Linen & Orris',
    collection: 'Winter',
    price: 1899,
    tagline: 'Fresh winter air over pressed ivory linen and powdery iris root.',
    scentSummary: 'Cold Cotton · Florentine Orris · White Musk · Ambrette Seed',
    scentPyramid: {
      top: 'Crisp Winter Air, Aldehydic Linen',
      heart: 'Florentine Orris Butter, White Violet',
      base: 'Ambrette Seed, Sheer White Musk',
    },
    description: [
      'Pure, luminous, and whisper-quiet, Glacier Linen & Orris brings the clarity of sunlit morning mist into bedrooms and minimalist dressing spaces.',
      'Presented in a crisp matte white ceramic vessel finished with understated typographic poise.',
    ],
    highlights: [
      'Pure matte white architectural ceramic vessel',
      'Clean, airy everyday winter signature scent',
      '55 hours of steady soot-free illumination',
      'Hand-poured in small temperature-controlled batches',
    ],
    specs: {
      burnTime: '55 Hours',
      wax: '100% Pure Soy & Coconut Blend',
      wick: 'Unbleached Braided Cotton',
      netWeight: '240g / 8.5 oz',
      vessel: 'Matte White Porcelain Ceramic',
      dimensions: '8.8 cm (H) × 7.8 cm (D)',
    },
    careTabs: STANDARD_CARE_TABS,
    vesselDesign: {
      shape: 'dome',
      vesselHex: '#FFFFFF',
      backdropHex: '#D8C3A5',
      motif: 'minimal-plaque',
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
