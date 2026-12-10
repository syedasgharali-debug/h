import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  COLLECTION_META_MAP,
  CollectionSlug,
  CORE_COLLECTIONS,
  SiteContentConfig,
} from '../data/storeState';
import { PolicySlug } from '../utils/router';
import {
  GLORYA_SOCIAL_HANDLE,
  GLORYA_SOCIAL_LINKS,
  INSTAGRAM_URL,
  InstagramIcon,
  SocialPlatformIcon,
} from './SocialIcons';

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
  onNavigateAboutUs,
  onNavigateCraftsmanship,
  onNavigateCandleCare,
  onNavigateContact,
  onNavigateTrackOrder,
  onNavigateAccount,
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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand, Contact Info & Social Links */}
          <div className="sm:col-span-2 lg:col-span-4">
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-16 w-auto object-contain brightness-0 invert select-none"
            />
            <p className="mt-3 font-serif italic text-lg text-[#D8C3A5]">
              Little Details, Beautiful Moments.
            </p>
            <div className="mt-3 space-y-1 font-sans text-xs leading-[1.7] text-[#D8C3A5] max-w-xs">
              <p>{siteContent.contactAddress}</p>
              <p>
                <a
                  href={`mailto:${siteContent.contactEmail}`}
                  className="underline underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {siteContent.contactEmail}
                </a>{' '}
                ·{' '}
                <a
                  href={`tel:+${siteContent.contactPhone.replace(/\D/g, '') || '917828892842'}`}
                  className="underline underline-offset-4 hover:text-[#FFFFFF] tabular-nums"
                >
                  {siteContent.contactPhone}
                </a>
              </p>
            </div>

            <div className="mt-5 pt-5 border-t border-[#D8C3A5]">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.06em] text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 shrink-0" />
                <span>Instagram — {GLORYA_SOCIAL_HANDLE}</span>
              </a>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {GLORYA_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GLORYA on ${social.label} (${social.handle})`}
                    className="min-h-[38px] px-3 inline-flex items-center gap-1.5 bg-[#171717] border border-[#FFFFFF] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap hover:bg-[#064E3B] hover:border-[#064E3B] transition-colors"
                  >
                    <SocialPlatformIcon platform={social.id} className="w-3.5 h-3.5 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Shop & Collections */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
              SHOP &amp; COLLECTIONS
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-sans">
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
                  onClick={() => onNavigateCollection('candles')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Candles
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
                  onClick={() => onNavigateCollection('bath-body')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Bath &amp; Body (Preview)
                </button>
              </li>
              {CORE_COLLECTIONS.map((slug) => (
                <li key={slug}>
                  <button
                    type="button"
                    onClick={() => onNavigateCollection(slug)}
                    className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                  >
                    {COLLECTION_META_MAP[slug].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* About GLORYA & Customer Support (Strictly Zero Admin Links) */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
              ABOUT GLORYA
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs font-sans">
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
                  onClick={onNavigateAboutUs}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  About Us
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
                  onClick={onNavigateContact}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support, Policies & Newsletter */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
                  CUSTOMER SUPPORT
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-xs font-sans">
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
                      onClick={onNavigateAccount}
                      className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                    >
                      My Account &amp; Orders
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onNavigateContact}
                      className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                    >
                      Studio Concierge
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
                  POLICIES
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-xs font-sans">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('shipping')}
                      className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                    >
                      Shipping Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('returns')}
                      className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                    >
                      Return &amp; Refund Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('privacy')}
                      className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('terms')}
                      className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer text-left"
                    >
                      Terms &amp; Conditions
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-[#D8C3A5]">
              <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
                ATELIER DISPATCH
              </h3>
              {status?.ok ? (
                <div className="mt-3 p-3.5 bg-[#064E3B] border border-[#D8C3A5] flex items-center gap-2 text-xs text-[#FFFFFF]">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-3 space-y-2">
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
                      placeholder="Your email address"
                      className="flex-1 min-w-0 min-h-[44px] px-3.5 text-xs bg-[#FFFFFF] border border-[#D8C3A5] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] hover:text-[#171717] transition-colors"
                    >
                      SUBSCRIBE
                    </button>
                  </div>
                  {status && !status.ok && (
                    <p role="alert" className="text-[11px] text-[#D8C3A5]">
                      {status.message}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#D8C3A5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-sans text-[#D8C3A5]">
          <p>
            © {new Date().getFullYear()} GLORYA Atelier India · {GLORYA_SOCIAL_HANDLE}. All rights
            reserved.
          </p>
          <p>PhonePe UPI · Cash on Delivery · Pan-India Courier · 18% GST Invoicing</p>
        </div>
      </div>
    </footer>
  );
}
