import { useState } from 'react';
import {
  GLORYA_SOCIAL_HANDLE,
  GLORYA_SOCIAL_LINKS,
  INSTAGRAM_URL,
  InstagramIcon,
  SocialPlatformIcon,
} from './SocialIcons';
import aboutAtelierImg from '../assets/images/about_glorya_atelier_1796464711594.jpg';

const CRAFT_PILLARS = [
  {
    number: '01',
    title: '100% Hand-Poured',
    description:
      'Small-batch artisan craftsmanship with unique detailing in every piece.',
  },
  {
    number: '02',
    title: 'Clean-Burning Wax',
    description:
      'Thoughtfully formulated soy and botanical blends with cotton & wooden wicks.',
  },
  {
    number: '03',
    title: 'Curated Gifting',
    description:
      'Designed for festive celebrations, weddings, and elevated home décor.',
  },
] as const;

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about-glorya"
      aria-labelledby="about-glorya-heading"
      className="scroll-mt-16 bg-[#D8C3A5] border-t border-[#171717] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header Strip */}
        <div className="pb-5 sm:pb-6 border-b border-[#171717] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
              ABOUT US — THE ART OF SLOW LIGHT
            </p>
            <h2 className="mt-1.5 font-serif font-semibold text-3xl sm:text-4xl tracking-tight leading-[1.1] text-[#171717]">
              The GLORYA Maison
            </h2>
          </div>
          <p className="font-serif italic text-base sm:text-lg text-[#171717]">
            Studio 14, Kala Ghoda · Mumbai
          </p>
        </div>

        {/* Asymmetric 2-Column Editorial Grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#171717] bg-[#FFFFFF]">
          {/* Left Column: High-Resolution Studio Photography */}
          <div className="lg:col-span-5 bg-[#D8C3A5] border-b lg:border-b-0 lg:border-r border-[#171717] flex flex-col">
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[540px] overflow-hidden bg-[#D8C3A5]">
              {!imgError ? (
                <img
                  src={aboutAtelierImg}
                  alt="Artisan pouring pure soy wax into a matte sculptural ceramic vessel at the GLORYA studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-[#D8C3A5] text-[#171717]">
                  <span className="font-serif text-3xl tracking-[0.22em]">GLORYA</span>
                  <span className="mt-2 font-serif italic text-lg">
                    Little Details, Beautiful Moments.
                  </span>
                </div>
              )}
            </div>
            <div className="px-5 py-3 bg-[#FFFFFF] border-t border-[#171717] flex items-center justify-between text-[11px] tracking-[0.1em] text-[#171717]">
              <span className="font-semibold text-[#064E3B] uppercase">SMALL-BATCH POURING</span>
              <span className="tabular-nums">HANDCRAFTED IN INDIA</span>
            </div>
          </div>

          {/* Right Column: Narrative, 3 Craft Pillars & Studio Social Block */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#FFFFFF]">
            <div className="p-6 sm:p-10 lg:p-12">
              <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#064E3B] uppercase">
                OUR STORY • HANDCRAFTED IN INDIA
              </p>

              <h3
                id="about-glorya-heading"
                className="mt-3 font-serif font-semibold italic text-4xl sm:text-5xl lg:text-[52px] tracking-tight leading-[1.08] text-[#171717]"
              >
                Little Details, Beautiful Moments.
              </h3>

              <p className="mt-6 font-sans font-light text-sm sm:text-[15px] leading-[1.85] text-[#171717] max-w-[60ch]">
                Born from a passion for quiet rituals and sculptural artistry, GLORYA creates
                small-batch, hand-poured scented candles that turn everyday spaces into
                sanctuaries. From festive ladoo-inspired silhouettes and delicate floral
                snowflakes to ceramic winter landscapes, every piece is thoughtfully crafted
                using clean-burning waxes, refined botanical fragrances, and artisan finishing
                touches.
              </p>

              {/* 3 Crisp Craft Pillars (1px bordered grid) */}
              <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#171717]">
                {CRAFT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 border-r border-b border-[#171717] bg-[#D8C3A5] flex flex-col justify-between gap-3"
                  >
                    <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] tabular-nums">
                      {pillar.number}
                    </span>
                    <div>
                      <h4 className="font-serif font-medium text-2xl leading-tight tracking-tight text-[#171717]">
                        {pillar.title}
                      </h4>
                      <p className="mt-2 font-sans text-xs leading-[1.7] text-[#171717]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle Atelier Contact & Social Links Block */}
            <div className="px-6 sm:px-10 lg:px-12 py-6 bg-[#FFFFFF] border-t border-[#171717] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.16em] text-[#064E3B] uppercase">
                    FOLLOW THE ATELIER
                  </p>
                  <p className="mt-0.5 font-serif text-xl tracking-wide text-[#171717]">
                    {GLORYA_SOCIAL_HANDLE}
                  </p>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 bg-[#FFFFFF] border border-[#171717] text-[#171717] font-sans text-xs font-medium tracking-[0.06em] whitespace-nowrap hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span>Follow {GLORYA_SOCIAL_HANDLE} on Instagram</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#171717] flex flex-wrap items-center gap-2">
                {GLORYA_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — ${social.handle}`}
                    className="min-h-[38px] px-3.5 inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-medium tracking-[0.06em] whitespace-nowrap hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
                  >
                    <SocialPlatformIcon platform={social.id} className="w-3.5 h-3.5 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
