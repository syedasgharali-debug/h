import { useState } from 'react';
import { Check } from 'lucide-react';
import { CANDLE_COLLECTIONS, CandleCollection } from '../data/candles';

interface FooterProps {
  onSelectCollection: (collection: CandleCollection | 'All') => void;
  onNavigateFlagship: () => void;
  onNavigateCraft: () => void;
  onNavigateAccount: () => void;
}

export function Footer({
  onSelectCollection,
  onNavigateFlagship,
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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Maison Wordmark */}
          <div className="md:col-span-4">
            <p className="font-serif font-light text-2xl sm:text-3xl tracking-[0.28em] text-[#FFFFFF]">
              GLORYA
            </p>
            <p className="mt-2 font-serif italic text-base text-[#D8C3A5]">
              Little Details, Beautiful Moments
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#D8C3A5] max-w-xs">
              Handcrafted Indian luxury candles poured in 100% pure soy and coconut wax. Studio 14, Kala Ghoda, Mumbai.
            </p>
          </div>

          {/* Collections */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#D8C3A5]">
              COLLECTIONS
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCollection('All')}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  Shop All (20)
                </button>
              </li>
              {CANDLE_COLLECTIONS.map((col) => (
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
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#D8C3A5]">
              CLIENT CARE
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onNavigateFlagship}
                  className="text-[#FFFFFF] hover:text-[#D8C3A5] transition-colors cursor-pointer"
                >
                  Winter Wonderland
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
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#D8C3A5]">
              ATELIER DISPATCH
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#D8C3A5]">
              Receive quiet notes on seasonal Indian editions and studio releases.
            </p>

            {subscribed ? (
              <div className="mt-3 p-3 bg-[#064E3B] border border-[#D8C3A5] flex items-center gap-2 text-xs text-[#FFFFFF]">
                <Check className="w-4 h-4 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                <span>You are subscribed to GLORYA Atelier Notes.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex flex-col sm:flex-row gap-2">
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
                  className="flex-1 min-h-[42px] px-3 text-xs bg-[#FFFFFF] border border-[#D8C3A5] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[42px] px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-[11px] font-medium tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#D8C3A5] hover:border-[#D8C3A5] hover:text-[#171717] transition-colors"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#D8C3A5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#D8C3A5]">
          <p>© {new Date().getFullYear()} GLORYA Atelier India. All rights reserved.</p>
          <p>PhonePe UPI · Cash on Delivery · Pan-India Courier · GST Invoicing</p>
        </div>
      </div>
    </footer>
  );
}
