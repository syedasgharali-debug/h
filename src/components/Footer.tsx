import { useState } from 'react';
import { Check } from 'lucide-react';
import { CollectionSlug, SiteContentConfig } from '../data/storeState';
import { PolicySlug } from '../utils/router';
import {
  GLORYA_SOCIAL_HANDLE,
  INSTAGRAM_URL,
  InstagramIcon,
} from './SocialIcons';
import { FestiveSectionDivider } from './FestiveMotifs';

interface FooterProps {
  totalProducts: number;
  siteContent: SiteContentConfig;
  onNavigateShop: () => void;
  onNavigateCollection: (slug: CollectionSlug) => void;
  onNavigateOurStory: () => void;
  onNavigateAboutUs: () => void;
  onNavigateCraftsmanship: () => void;
  onNavigateCandleCare: () => void;
  onNavigateContact: () => void;
  onNavigateTrackOrder: () => void;
  onNavigateAccount: () => void;
  onNavigateAdmin?: () => void;
  onNavigatePolicy: (slug: PolicySlug) => void;
  onSubscribeNewsletter: (
    email: string,
    source: 'footer'
  ) => { ok: boolean; message: string };
}

export function Footer({
  totalProducts,
  siteContent,
  onNavigateShop,
  onNavigateCollection,
  onNavigateOurStory,
  onNavigateCraftsmanship,
  onNavigateCandleCare,
  onNavigateContact,
  onNavigateTrackOrder,
  onNavigateAdmin,
  onNavigatePolicy,
  onSubscribeNewsletter,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    const res = onSubscribeNewsletter(trimmed, 'footer');
    setStatus(res);
    if (res.ok) setEmail('');
  };

  return (
    <footer className="no-print bg-[#171717] text-[#FFFFFF] border-t border-[#171717]">
      {/* Christmas & New Year 2026 Festive Greeting Strip */}
      <div className="bg-[#064E3B] border-b border-[#D8C3A5]/35">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <FestiveSectionDivider tone="champagne" className="hidden sm:inline-flex" />
            <p className="font-serif italic text-base sm:text-lg text-[#FFFFFF]">
              Wishing you a luminous Christmas &amp; a joyful New Year 2026.
            </p>
          </div>
          <p className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
            Flat 30% OFF Holiday Sale · Live Sitewide
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        {/* Clean 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {/* Column 1: Shop */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#D8C3A5] uppercase">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-sans">
              <li>
                <button
                  type="button"
                  onClick={onNavigateShop}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Shop All ({totalProducts})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCollection('festive')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Festive Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCollection('sculptural')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Sculptural Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCollection('gift-sets')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Gift Sets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateShop}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Search
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: About Us */}
          <div>
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#D8C3A5] uppercase">
              About Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-sans">
              <li>
                <button
                  type="button"
                  onClick={onNavigateOurStory}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateCraftsmanship}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Craftsmanship
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateCandleCare}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Candle Care Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateTrackOrder}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Track My Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter & Studio Contact */}
          <div>
            <h3 className="font-serif font-semibold text-2xl leading-snug text-[#FFFFFF]">
              Get all GLORYA updates
            </h3>
            <p className="mt-1.5 font-sans text-xs text-[#D8C3A5] leading-relaxed">
              Seasonal drops, holiday gifting edits, and small-batch candle releases from our Raipur studio.
            </p>

            {status?.ok ? (
              <div className="mt-4 p-3.5 bg-[#064E3B] border border-[#D8C3A5] flex items-center gap-2 text-xs text-[#FFFFFF]">
                <Check className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4 space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="footer-dispatch-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-dispatch-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status) setStatus(null);
                    }}
                    placeholder="Enter your email"
                    className="flex-1 min-w-0 min-h-[44px] px-3.5 text-xs bg-[#FFFFFF] border border-[#D8C3A5] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] hover:text-[#171717] transition-colors"
                  >
                    Sign up
                  </button>
                </div>
                {status && !status.ok && (
                  <p role="alert" className="text-[11px] text-[#D8C3A5]">
                    {status.message}
                  </p>
                )}
              </form>
            )}

            <div className="mt-5 pt-4 border-t border-[#D8C3A5]/40 space-y-1.5 text-xs font-sans text-[#D8C3A5]">
              <p>{siteContent.contactAddress}</p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={`mailto:${siteContent.contactEmail}`}
                  className="hover:text-[#FFFFFF] underline underline-offset-4"
                >
                  {siteContent.contactEmail}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:+${siteContent.contactPhone.replace(/\D/g, '') || '917828892842'}`}
                  className="hover:text-[#FFFFFF] underline underline-offset-4 tabular-nums"
                >
                  {siteContent.contactPhone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FFFFFF] hover:text-[#D8C3A5]"
                >
                  <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{GLORYA_SOCIAL_HANDLE}</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policies Bar */}
        <div className="mt-12 pt-5 border-t border-[#D8C3A5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans text-[#D8C3A5]">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-[36px] w-auto object-contain brightness-0 invert select-none"
            />
            <p>© 2026 GLORYA Candles</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {(
              [
                ['shipping', 'Shipping Policy'],
                ['returns', 'Returns & Refunds'],
                ['privacy', 'Privacy'],
                ['terms', 'Terms'],
              ] as [PolicySlug, string][]
            ).map(([slug, label]) => (
              <button
                key={slug}
                type="button"
                onClick={() => onNavigatePolicy(slug)}
                className="text-[#D8C3A5] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
            {onNavigateAdmin && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="text-[#D8C3A5]/70 hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                Admin
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
