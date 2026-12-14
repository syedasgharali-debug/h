import { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { STANDARD_CARE_TABS, STUDIO_IMAGERY } from '../data/candles';
import { ManagedCandle, SiteContentConfig } from '../data/storeState';
import { PolicySlug } from '../utils/router';
import {
  GLORYA_SOCIAL_HANDLE,
  INSTAGRAM_URL,
  InstagramIcon,
  WHATSAPP_CONCIERGE_URL,
} from './SocialIcons';
import aboutAtelierImg from '../assets/images/about_glorya_atelier_1796464711594.jpg';

/* ============================================================================
 * 1. DEDICATED OUR STORY PAGE (/our-story)
 * Emotional & creative identity of GLORYA (distinct from About Us)
 * ========================================================================== */
export function OurStoryPage({
  siteContent,
  candles,
  onNavigateHome,
  onNavigateShop,
  onNavigateAboutUs,
  onNavigateCraftsmanship,
}: {
  siteContent: SiteContentConfig;
  candles: ManagedCandle[];
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateAboutUs: () => void;
  onNavigateCraftsmanship: () => void;
}) {
  const storyGallery = [
    { src: aboutAtelierImg, caption: 'Small-batch hand pouring at our New Rajendra Nagar, Raipur studio' },
    { src: candles[2]?.image ?? STUDIO_IMAGERY.flutedBeige, caption: 'Sculpted fluted wax forms inspired by classical architecture' },
    { src: candles[3]?.image ?? STUDIO_IMAGERY.winterSculpted, caption: 'Delicate floral motifs finished for keepsake gifting' },
  ];

  return (
    <div className="bg-[#D8C3A5] min-h-[75vh]">
      {/* Editorial Hero: The Story of GLORYA */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B]">Our Story</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#171717] bg-[#D8C3A5]">
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 bg-[#FFFFFF] flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#171717]">
              <div>
                <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#064E3B] uppercase">
                  OUR STORY · THE GLORYA JOURNEY
                </p>
                <h1 className="mt-3 font-serif font-semibold text-4xl sm:text-5xl lg:text-[56px] tracking-tight leading-[1.06] text-[#171717]">
                  The Story of GLORYA
                </h1>
                <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#064E3B]">
                  Little Details, Beautiful Moments.
                </p>
                <p className="mt-5 font-sans text-sm sm:text-[15px] leading-[1.85] text-[#171717] max-w-[52ch]">
                  {siteContent.ourStoryHeroSubtitle}
                </p>
              </div>

              <div className="pt-5 border-t border-[#D8C3A5] flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onNavigateShop}
                  className="min-h-[46px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
                >
                  <span>Explore the Collections</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={onNavigateAboutUs}
                  className="min-h-[46px] px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
                >
                  About Us Overview
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-[#D8C3A5] overflow-hidden">
              <img
                src={aboutAtelierImg}
                alt="Hand-pouring pure soy wax into sculptural vessels at the GLORYA studio"
                className="lg:absolute lg:inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Chapters */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-10">
        {/* Brand Introduction */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-10 lg:p-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
            CHAPTER 01 · BEGINNING
          </p>
          <h2 className="mt-2 font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
            Why GLORYA Was Created
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base leading-[1.9] text-[#171717] max-w-[74ch]">
            {siteContent.ourStoryIntro}
          </p>
          <p className="mt-4 font-sans text-sm sm:text-base leading-[1.9] text-[#171717] max-w-[74ch]">
            Modern spaces move quickly. GLORYA was created to slow the room down — replacing
            disposable, mass-produced home fragrance with sculptural keepsakes that look intentional
            even before the wick is lit, and transform the atmosphere once evening arrives.
          </p>
        </div>

        {/* 3 Emotional & Creative Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#171717]">
          <div className="p-6 sm:p-8 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-3">
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              CHAPTER 02 · INSPIRATION
            </p>
            <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Indian Festivity Meets Architectural Calm
            </h3>
            <p className="font-sans text-sm leading-[1.8] text-[#171717]">
              Our silhouettes draw equally from joyful Indian celebrations — warm festive ladoos,
              winter evergreens, delicate floral blossoms — and the timeless restraint of fluted
              stone, matte ceramic, and raw linen.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-3">
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              CHAPTER 03 · ATMOSPHERE
            </p>
            <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              The Language of Scent &amp; Stillness
            </h3>
            <p className="font-sans text-sm leading-[1.8] text-[#171717]">
              Fragrance shapes memory quietly. Whether soothing lavender and velvet rose, crisp
              winter pine and warm vanilla, or meditative sandalwood and fig leaf, each blend is
              composed to comfort without overwhelming a room.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-3">
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              CHAPTER 04 · HANDCRAFTED APPROACH
            </p>
            <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              Small Batches, Honest Materials
            </h3>
            <p className="font-sans text-sm leading-[1.8] text-[#171717]">
              Every candle is hand-poured in small studio runs using clean-burning soy and botanical
              waxes, cotton or wooden wicks, and meticulous hand finishing so no two batches feel
              impersonal or factory-rushed.
            </p>
          </div>
        </div>

        {/* Visual Storytelling Gallery */}
        <div>
          <div className="pb-4 border-b border-[#171717]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              VISUAL JOURNAL
            </p>
            <h2 className="mt-1 font-serif font-semibold text-3xl text-[#171717]">
              Inside the GLORYA Aesthetic
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {storyGallery.map((frame) => (
              <figure key={frame.caption} className="bg-[#FFFFFF] border border-[#171717] flex flex-col">
                <div className="aspect-[4/3] bg-[#D8C3A5] border-b border-[#171717] overflow-hidden">
                  <img
                    src={frame.src}
                    alt={frame.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 font-sans text-xs font-medium text-[#171717]">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Closing Invitation */}
        <div className="bg-[#064E3B] text-[#FFFFFF] border border-[#171717] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#D8C3A5] uppercase">
              INVITATION
            </p>
            <h2 className="mt-2 font-serif font-semibold text-3xl sm:text-4xl text-[#FFFFFF]">
              Bring Quiet Light Into Your Space
            </h2>
            <p className="mt-2 font-sans text-sm text-[#D8C3A5] max-w-[54ch]">
              Explore our complete collection of {candles.length} handcrafted creations or learn how
              each piece is poured and cared for.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNavigateShop}
              className="min-h-[48px] px-7 bg-[#FFFFFF] border border-[#FFFFFF] text-[#171717] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] transition-colors"
            >
              Shop All Candles
            </button>
            <button
              type="button"
              onClick={onNavigateCraftsmanship}
              className="min-h-[48px] px-6 bg-[#064E3B] border border-[#D8C3A5] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#FFFFFF] transition-colors"
            >
              Explore Craftsmanship
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 2. DEDICATED ABOUT US PAGE (/about-us)
 * Structured, factual brand & product overview (distinct from Our Story)
 * ========================================================================== */
export function AboutUsPage({
  siteContent,
  totalProducts,
  onNavigateHome,
  onNavigateShop,
  onNavigateOurStory,
  onNavigateContact,
}: {
  siteContent: SiteContentConfig;
  totalProducts: number;
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateOurStory: () => void;
  onNavigateContact: () => void;
}) {
  return (
    <div className="bg-[#D8C3A5] min-h-[75vh]">
      <section className="bg-[#FFFFFF] border-b border-[#171717]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B]">About Us</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
              ABOUT GLORYA · BRAND OVERVIEW
            </p>
            <h1 className="mt-2 font-serif font-semibold text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.08] text-[#171717]">
              Who We Are &amp; What We Craft
            </h1>
            <p className="mt-4 font-sans text-sm sm:text-base leading-[1.85] text-[#171717]">
              {siteContent.aboutUsSummary}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-10">
        {/* Who We Are & What GLORYA Offers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-9 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              WHO WE ARE
            </p>
            <h2 className="font-serif font-semibold text-3xl text-[#171717]">
              An Independent Indian Fragrance Studio
            </h2>
            <p className="font-sans text-sm leading-[1.85] text-[#171717]">
              Operating from New Rajendra Nagar in Raipur, GLORYA designs, pours, and packages
              handcrafted candles for discerning homes, festive celebrations, and curated gifting
              across India. Rather than outsourcing to mass factories, we maintain tight creative
              control over moulds, wax temperature, wick pairing, and presentation.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-9 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              WHAT GLORYA OFFERS
            </p>
            <h2 className="font-serif font-semibold text-3xl text-[#171717]">
              {totalProducts} Signature Creations Across 6 Collections
            </h2>
            <ul className="space-y-2 text-sm text-[#171717] pt-1">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span><strong>Festive &amp; Premium Gift Sets:</strong> Mini Bubble Set of 4, Ladoo Luxe Set, Snowflake Floral Set, and Winter Wonderland Ceramic Vessel.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span><strong>Sculptural Pillars:</strong> Tall 24 cm fluted burgundy pillars handcrafted for centerpiece styling.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span><strong>Botanical, Woody &amp; Floral Vessels:</strong> Everyday aromatic soy candles in reusable stoneware and glass.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Philosophy, Product Focus, Quality, Customer Experience */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#171717]">
          <div className="p-6 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-2.5">
            <Sparkles className="w-5 h-5 text-[#064E3B]" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="font-serif font-semibold text-2xl text-[#171717]">Brand Philosophy</h3>
            <p className="text-xs leading-[1.75] text-[#171717]">
              Restrained luxury without visual clutter — tactile materials, honest specifications,
              and thoughtful forms designed to elevate everyday spaces.
            </p>
          </div>
          <div className="p-6 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-2.5">
            <Flame className="w-5 h-5 text-[#064E3B]" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="font-serif font-semibold text-2xl text-[#171717]">Product Focus</h3>
            <p className="text-xs leading-[1.75] text-[#171717]">
              Clean-burning soy and botanical wax blends paired with lead-free cotton or wooden
              wicks and balanced fragrance oils (Lavender, Rose, Vanilla, Pine, Sandalwood).
            </p>
          </div>
          <div className="p-6 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-2.5">
            <ShieldCheck className="w-5 h-5 text-[#064E3B]" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="font-serif font-semibold text-2xl text-[#171717]">Commitment to Quality</h3>
            <p className="text-xs leading-[1.75] text-[#171717]">
              Every batch is hand-checked for surface finish, wick centering, and transit-safe
              cushioning before dispatch from our Raipur studio.
            </p>
          </div>
          <div className="p-6 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-2.5">
            <Truck className="w-5 h-5 text-[#064E3B]" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="font-serif font-semibold text-2xl text-[#171717]">Customer Experience</h3>
            <p className="text-xs leading-[1.75] text-[#171717]">
              Transparent INR pricing inclusive of 18% GST, PhonePe UPI &amp; COD options,
              complimentary shipping above ₹3,000, and responsive WhatsApp studio support.
            </p>
          </div>
        </div>

        {/* Why Choose GLORYA + CTAs */}
        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              WHY CHOOSE GLORYA
            </p>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#171717]">
              Artisan Craftsmanship with Seamless Pan-India Delivery
            </h2>
            <p className="text-sm leading-relaxed text-[#171717]">
              Follow studio pourings on Instagram ({GLORYA_SOCIAL_HANDLE}), read the emotional
              journey behind our maison in Our Story, or browse all {totalProducts} handcrafted
              pieces in the Shop.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNavigateShop}
              className="min-h-[48px] px-7 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              <span>Shop All Candles</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.08em] inline-flex items-center gap-2 hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
            >
              <InstagramIcon className="w-4 h-4 shrink-0" />
              <span>Follow {GLORYA_SOCIAL_HANDLE}</span>
            </a>
            <button
              type="button"
              onClick={onNavigateOurStory}
              className="min-h-[48px] px-5 bg-[#D8C3A5] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
            >
              Read Our Story
            </button>
            <button
              type="button"
              onClick={onNavigateContact}
              className="min-h-[48px] px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
            >
              Contact Studio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. DEDICATED CRAFTSMANSHIP PAGE (/craftsmanship)
 * ========================================================================== */
export function CraftsmanshipPage({
  onNavigateHome,
  onNavigateShop,
  onNavigateCareGuide,
}: {
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateCareGuide: () => void;
}) {
  return (
    <div className="bg-[#D8C3A5] min-h-[75vh]">
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-10">
        <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
          <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#064E3B]">Craftsmanship</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#171717] bg-[#FFFFFF]">
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#171717]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                RAIPUR ATELIER STANDARDS
              </p>
              <h1 className="mt-3 font-serif font-semibold text-4xl sm:text-5xl tracking-tight leading-[1.08] text-[#171717]">
                Small-Batch Wax Artistry &amp; Botanical Precision
              </h1>
              <p className="mt-4 font-sans text-sm sm:text-[15px] leading-[1.85] text-[#171717]">
                Every GLORYA vessel is poured by hand in Raipur using clean-burning soy and
                botanical wax blends, paired with lead-free braided cotton or crackling wooden wicks
                for a steady, soot-minimized flame.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onNavigateCareGuide}
                className="min-h-[46px] px-6 bg-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] transition-colors"
              >
                Read Candle Care Guide
              </button>
              <button
                type="button"
                onClick={onNavigateShop}
                className="min-h-[46px] px-6 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
              >
                Shop Collection
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#D8C3A5] overflow-hidden">
            <img
              src={STUDIO_IMAGERY.atelierPouring}
              alt="Hand-pouring natural soy wax in the GLORYA studio"
              className="lg:absolute lg:inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#171717]">
          {[
            {
              step: '01 · WAX FORMULATION',
              title: 'Pure Soy & Botanical Blends',
              copy: 'We pour low-smoke vegetable and soy wax blends chosen for their smooth matte finish, clean burn pool, and refined scent retention.',
            },
            {
              step: '02 · WICK CALIBRATION',
              title: 'Cotton & Wooden Wicks',
              copy: 'Each vessel diameter and sculptural mould is matched to a specific unbleached cotton or wooden wick to maintain an even, tranquil flame.',
            },
            {
              step: '03 · CURE & FINISHING',
              title: 'Patient Cure & Hand Inspection',
              copy: 'Candles cure gently before final trimming, ribbon tying, and archival cushioning so fragrance oils bind evenly through the wax.',
            },
          ].map((pillar) => (
            <div
              key={pillar.step}
              className="p-6 sm:p-8 bg-[#FFFFFF] border-r border-b border-[#171717] space-y-2.5"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B]">
                {pillar.step}
              </p>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
                {pillar.title}
              </h2>
              <p className="font-sans text-sm leading-[1.8] text-[#171717]">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. DEDICATED CANDLE CARE GUIDE PAGE (/candle-care)
 * ========================================================================== */
export function CandleCarePage({
  onNavigateHome,
  onNavigateShop,
  onNavigateCraftsmanship,
}: {
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateCraftsmanship: () => void;
}) {
  const [activeTabId, setActiveTabId] = useState(STANDARD_CARE_TABS[0].id);
  const activeTab =
    STANDARD_CARE_TABS.find((t) => t.id === activeTabId) ?? STANDARD_CARE_TABS[0];

  return (
    <div className="bg-[#D8C3A5] min-h-[75vh]">
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-8">
        <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
          <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={onNavigateCraftsmanship} className="hover:text-[#064E3B] cursor-pointer">
            Craftsmanship
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#064E3B]">Candle Care Guide</span>
        </nav>

        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-10">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
            BURN RITUAL &amp; SAFETY
          </p>
          <h1 className="mt-2 font-serif font-semibold text-4xl sm:text-5xl text-[#171717]">
            Candle Care Guide
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#171717] max-w-[62ch]">
            Proper wick trimming and an even first burn protect fragrance oils, extend burn hours,
            and keep sculpted pillars and ceramic vessels clean.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Care guide topics">
            {STANDARD_CARE_TABS.map((tab) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-[44px] px-4 border text-xs font-semibold tracking-[0.08em] uppercase cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                  }`}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>

          <div className="mt-6 p-6 bg-[#D8C3A5] border border-[#171717]">
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#171717]">
              {activeTab.title}
            </h2>
            <p className="mt-2 text-sm text-[#171717]">{activeTab.summary}</p>
            <ol className="mt-5 space-y-3">
              {activeTab.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#171717]">
                  <span className="font-semibold text-[#064E3B] tabular-nums shrink-0">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* All 3 Care Cards Visible for Quick Scanning */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#171717]">
          {STANDARD_CARE_TABS.map((tab, idx) => (
            <div key={tab.id} className="p-6 sm:p-8 bg-[#FFFFFF] border-r border-b border-[#171717]">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] tabular-nums">
                GUIDE 0{idx + 1}
              </p>
              <h3 className="mt-2 font-serif font-semibold text-2xl text-[#171717]">{tab.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]">{tab.summary}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onNavigateShop}
            className="min-h-[48px] px-8 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
          >
            Browse All Candles
          </button>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. TRANSPARENT POLICY PAGES (/policies/privacy|terms|shipping|returns)
 * Documents verified store policies and flags clauses pending business legal approval
 * ========================================================================== */
export function PolicyPage({
  slug,
  siteContent,
  onNavigateHome,
  onNavigateContact,
}: {
  slug: PolicySlug;
  siteContent: SiteContentConfig;
  onNavigateHome: () => void;
  onNavigateContact: () => void;
}) {
  const policyContent: Record<
    PolicySlug,
    {
      eyebrow: string;
      title: string;
      statusNote: string;
      sections: { heading: string; body: string }[];
    }
  > = {
    shipping: {
      eyebrow: 'ORDER FULFILLMENT & COURIER',
      title: 'Shipping Policy',
      statusNote:
        'Reflects current GLORYA India storefront shipping rules. International shipping timelines are not currently enabled.',
      sections: [
        {
          heading: 'Pan-India Shipping Rates',
          body: 'Complimentary insured courier delivery is applied automatically on orders of ₹3,000 and above. Orders below ₹3,000 carry a flat ₹199 Pan-India shipping fee.',
        },
        {
          heading: 'Small-Batch Dispatch Window',
          body: 'In-stock candles are packed in protective archival cushioning and typically dispatched from Raipur within 2–3 business days. Metro deliveries generally arrive within 3–5 business days after dispatch.',
        },
        {
          heading: 'Order Tracking & GST Invoicing',
          body: 'Every confirmed order receives a unique GLORYA Order ID and printable 18% GST tax invoice accessible via Track My Order or My Account.',
        },
      ],
    },
    returns: {
      eyebrow: 'CLIENT CARE & REPLACEMENTS',
      title: 'Return & Refund Policy',
      statusNote:
        'Summary of GLORYA transit-damage guidelines. Final legal refund SLA wording should be confirmed by GLORYA management prior to full commercial launch.',
      sections: [
        {
          heading: 'Transit Damage Replacement (48 Hours)',
          body: 'Because handcrafted candles and ceramic vessels are delicate, please inspect your parcel upon arrival. If a piece arrives damaged in transit, share unboxing photographs via WhatsApp or Contact Us within 48 hours of delivery for a complimentary replacement.',
        },
        {
          heading: 'Unused Condition',
          body: 'For hygiene and safety reasons, lit, burned, or altered candles cannot be returned or exchanged.',
        },
        {
          heading: 'Refund Processing',
          body: 'Approved refunds for prepaid orders are initiated back to the original payment source once inspection is completed. Final settlement timelines depend on the customer’s bank or payment gateway.',
        },
      ],
    },
    privacy: {
      eyebrow: 'DATA HANDLING DISCLOSURE',
      title: 'Privacy Policy',
      statusNote:
        'Draft transparency disclosure describing current browser-based storefront storage. Replace with legal counsel-approved Privacy Policy before connecting live production payment/database backends.',
      sections: [
        {
          heading: 'Information Collected',
          body: 'When you place an order, create an account, subscribe to our newsletter, or submit a contact inquiry, we collect only the details you provide — such as name, email address, Indian mobile number, and delivery address.',
        },
        {
          heading: 'Current Storefront Storage',
          body: 'In the current storefront build, shopping bag items, account profiles, order tracking records, and contact submissions are stored locally in your browser storage to preserve your session. No third-party ad trackers are embedded.',
        },
        {
          heading: 'Data Requests',
          body: `To request updates or deletion of your inquiry or order records, write to ${siteContent.contactEmail} or reach our studio through the Contact Us page.`,
        },
      ],
    },
    terms: {
      eyebrow: 'STOREFRONT TERMS',
      title: 'Terms & Conditions',
      statusNote:
        'Draft operational terms aligned with current storefront functionality. Legal review and GSTIN/registered entity details should be finalized by GLORYA prior to full commercial launch.',
      sections: [
        {
          heading: 'Handcrafted Variation',
          body: 'All GLORYA candles are poured by hand in small batches. Subtle variations in wax texture, natural hue, or botanical finishing are hallmarks of artisanal work rather than defects.',
        },
        {
          heading: 'Pricing & Taxation',
          body: 'All listed prices are in Indian Rupees (INR) and inclusive of 18% GST (CGST 9% + SGST 9%) as itemized on your order invoice.',
        },
        {
          heading: 'Candle Safety Responsibility',
          body: 'Customers are responsible for following the Candle Care Guide — burning on heat-safe surfaces, trimming wicks to 5 mm, and never leaving a burning flame unattended.',
        },
      ],
    },
  };

  const active = policyContent[slug];

  return (
    <div className="bg-[#D8C3A5] min-h-[70vh]">
      <section className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 space-y-6">
        <nav aria-label="Breadcrumb" className="text-[11px] font-sans font-semibold tracking-[0.12em] uppercase text-[#171717] flex items-center gap-2">
          <button type="button" onClick={onNavigateHome} className="hover:text-[#064E3B] cursor-pointer">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#064E3B]">{active.title}</span>
        </nav>

        <div className="bg-[#FFFFFF] border border-[#171717] p-6 sm:p-10 space-y-6">
          <div className="pb-5 border-b border-[#171717]">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              {active.eyebrow}
            </p>
            <h1 className="mt-2 font-serif font-semibold text-4xl sm:text-5xl text-[#171717]">
              {active.title}
            </h1>
            <p className="mt-3 p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-medium text-[#171717]">
              {active.statusNote}
            </p>
          </div>

          <div className="space-y-6">
            {active.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-serif font-semibold text-2xl text-[#171717]">
                  {sec.heading}
                </h2>
                <p className="mt-2 font-sans text-sm leading-[1.85] text-[#171717]">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#171717] flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNavigateContact}
              className="min-h-[44px] px-5 bg-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] transition-colors"
            >
              Contact Studio Support
            </button>
            <a
              href={WHATSAPP_CONCIERGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.1em] uppercase inline-flex items-center hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
            >
              WhatsApp Concierge
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 6. REFINED 404 PAGE NOT FOUND
 * ========================================================================== */
export function NotFoundPage({
  attemptedPath,
  onNavigateHome,
  onNavigateShop,
  onNavigateContact,
}: {
  attemptedPath: string;
  onNavigateHome: () => void;
  onNavigateShop: () => void;
  onNavigateContact: () => void;
}) {
  return (
    <div className="bg-[#D8C3A5] min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full bg-[#FFFFFF] border border-[#171717] p-8 sm:p-12 text-center space-y-5">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#064E3B] uppercase">
          ERROR 404 · PAGE NOT FOUND
        </p>
        <h1 className="font-serif font-semibold text-4xl sm:text-5xl text-[#171717]">
          This Atelier Page Could Not Be Found
        </h1>
        <p className="font-sans text-sm leading-relaxed text-[#171717]">
          The route <span className="font-semibold">{attemptedPath}</span> does not exist or may
          have moved. Explore our complete candle catalogue or return to the GLORYA homepage.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <button
            type="button"
            onClick={onNavigateShop}
            className="min-h-[46px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
          >
            Shop All Candles
          </button>
          <button
            type="button"
            onClick={onNavigateHome}
            className="min-h-[46px] px-6 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
          >
            Return Home
          </button>
          <button
            type="button"
            onClick={onNavigateContact}
            className="min-h-[46px] px-5 bg-[#D8C3A5] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF] transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
