import { useState } from 'react';
import { Check } from 'lucide-react';
import { CANDLE_COLLECTIONS, CandleCollection, CANDLES } from '../data/candles';
import {
  GLORYA_SOCIAL_HANDLE,
  GLORYA_SOCIAL_LINKS,
  SocialPlatformIcon,
} from './SocialIcons';

interface FooterProps {
  onSelectCollection: (collection: CandleCollection | 'All') => void;
  onNavigateFlagship: () => void;
  onNavigateAbout: () => void;
  onNavigateCraft: () => void;
  onNavigateAccount: () => void;
}

export function Footer({
  onSelectCollection,
  onNavigateFlagship,
  onNavigateAbout,
  onNavigateCraft,
  onNavigateAccount,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="no-print bg-[#171717] text-[#FFFFFF] border-t border-[#171717]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Maison Brand Logo & Social Media Links */}
          <div className="md:col-span-4">
            <img
              src="/assets/aistudio/GLORYA_Candle_Elegant_Logo_79792ceb.png"
              alt="GLORYA Candle"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-16 w-auto object-contain brightness-0 invert select-none"
            />
            <p className="mt-3 font-serif italic text-lg text-[#D8C3A5]">
              Little Details, Beautiful Moments.
            </p>
            <p className="mt-3 font-sans font-light text-xs leading-[1.75] text-[#D8C3A5] max-w-xs">
              Handcrafted Indian luxury candles poured in clean-burning soy and botanical waxes. Studio 14, Kala Ghoda, Mumbai.
            </p>

            {/* Social Media Links (@glorya.candles) */}
            <div className="mt-6 pt-5 border-t border-[#D8C3A5]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
                  SOCIAL
                </span>
                <a
                  href={GLORYA_SOCIAL_LINKS[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-base tracking-wide text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors"
                >
                  {GLORYA_SOCIAL_HANDLE}
                </a>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {GLORYA_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GLORYA on ${social.label} (${social.handle})`}
                    className="min-h-[38px] px-3 inline-flex items-center gap-1.5 bg-[#171717] border border-[#FFFFFF] text-[#FFFFFF] text-[11px] font-medium tracking-[0.06em] whitespace-nowrap hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C3A5]"
                  >
                    <SocialPlatformIcon platform={social.id} className="w-3.5 h-3.5 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Collections */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
              COLLECTIONS
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-sans">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('All')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  Shop All (20)
                </button>
              </li>
              {CANDLE_COLLECTIONS.filter((col) =>
                CANDLES.some((c) => c.collection === col)
              ).map((col) => (
                <li key={col}>
                  <button
                    type="button"
                    onClick={() => onSelectCollection(col)}
                    className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                  >
                    {col}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Services (Strictly Zero Admin Links) */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
              CLIENT CARE
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-sans">
              <li>
                <button
                  type="button"
                  onClick={onNavigateAbout}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  About GLORYA
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateFlagship}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  Mini Bubble Set of 4
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateCraft}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  Craft & Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateAccount}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  My Orders & Tracking
                </button>
              </li>
            </ul>
          </div>

          {/* Private Dispatch Signup */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#D8C3A5] uppercase">
              ATELIER DISPATCH
            </h3>
            <p className="mt-3.5 font-sans font-light text-xs leading-[1.75] text-[#D8C3A5]">
              Receive quiet notes on seasonal Indian editions and studio releases.
            </p>

            {subscribed ? (
              <div className="mt-4 p-3 bg-[#064E3B] border border-[#D8C3A5] flex items-center gap-2 text-xs text-[#FFFFFF]">
                <Check className="w-4 h-4 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                <span>You are subscribed to GLORYA Atelier Notes.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-dispatch-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-dispatch-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 min-h-[44px] px-3.5 text-xs bg-[#FFFFFF] border border-[#D8C3A5] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-5 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-medium tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] hover:text-[#171717] transition-colors"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#D8C3A5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] font-sans text-[#D8C3A5]">
          <p>© {new Date().getFullYear()} GLORYA Atelier India · {GLORYA_SOCIAL_HANDLE}. All rights reserved.</p>
          <p>PhonePe UPI · Cash on Delivery · Pan-India Courier · GST Invoicing</p>
        </div>
      </div>
    </footer>
  );
}
