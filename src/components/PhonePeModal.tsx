import { useState } from 'react';
import { Check, CreditCard, QrCode, ShieldCheck, Smartphone, X } from 'lucide-react';
import { formatINR } from '../data/candles';

interface PhonePeModalProps {
  isOpen: boolean;
  amount: number;
  customerName: string;
  onCancel: () => void;
  onSuccess: (transactionId: string) => void;
}

type GatewayTab = 'upi' | 'qr' | 'card';

export function PhonePeModal({
  isOpen,
  amount,
  customerName,
  onCancel,
  onSuccess,
}: PhonePeModalProps) {
  const [tab, setTab] = useState<GatewayTab>('upi');
  const [upiId, setUpiId] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [processing, setProcessing] = useState(false);
  const [verifiedTxn, setVerifiedTxn] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (tab === 'upi' && (!upiId.trim() || !upiId.includes('@'))) {
      setError('Enter a valid UPI ID (for example, name@ybl or name@ibl).');
      return;
    }
    if (tab === 'card' && cardLast4.replace(/\D/g, '').length < 12) {
      setError('Enter a valid card number to simulate PhonePe card authorization.');
      return;
    }

    setProcessing(true);
    const txnId = `TXN_PP_${Math.floor(1000000000 + Math.random() * 8999999999)}`;

    window.setTimeout(() => {
      setProcessing(false);
      setVerifiedTxn(txnId);
      window.setTimeout(() => {
        setVerifiedTxn(null);
        setUpiId('');
        setCardLast4('');
        onSuccess(txnId);
      }, 900);
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#171717]/50 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="PhonePe Payment Gateway"
    >
      <div className="w-full max-w-md bg-[#FFFFFF] text-[#171717] border border-[#171717]">
        {/* Gateway Header */}
        <div className="px-5 py-4 bg-[#064E3B] text-[#FFFFFF] border-b border-[#171717] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 shrink-0" strokeWidth={1.25} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em]">PHONEPE PAYMENT GATEWAY</p>
              <p className="text-[11px] text-[#D8C3A5]">GLORYA Atelier · Verified Merchant</p>
            </div>
          </div>
          {!processing && !verifiedTxn && (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Cancel PhonePe payment"
              className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#FFFFFF] hover:text-[#D8C3A5] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.25} />
            </button>
          )}
        </div>

        {/* Amount Summary Strip */}
        <div className="px-5 py-4 bg-[#D8C3A5] border-b border-[#171717] flex items-center justify-between">
          <div>
            <p className="text-[11px] tracking-[0.08em] text-[#171717]">PAYABLE AMOUNT</p>
            <p className="text-xs text-[#171717]">{customerName}</p>
          </div>
          <p className="font-serif text-3xl font-normal text-[#171717] tabular-nums">
            {formatINR(amount)}
          </p>
        </div>

        {verifiedTxn ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 mx-auto bg-[#064E3B] text-[#FFFFFF] flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="font-serif text-3xl font-light text-[#171717]">
              Payment Verified
            </h3>
            <p className="text-xs text-[#064E3B] font-semibold tracking-[0.08em] tabular-nums">
              {verifiedTxn}
            </p>
            <p className="text-xs text-[#171717]">
              Finalizing your GLORYA order and generating your GST invoice...
            </p>
          </div>
        ) : (
          <form onSubmit={handleConfirmPayment} className="p-5 space-y-5">
            {/* Mode Tabs */}
            <div className="grid grid-cols-3 border border-[#171717] divide-x divide-[#171717]">
              {(
                [
                  { id: 'upi', label: 'UPI ID', icon: Smartphone },
                  { id: 'qr', label: 'Scan QR', icon: QrCode },
                  { id: 'card', label: 'Card', icon: CreditCard },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTab(id);
                      setError('');
                    }}
                    className={`min-h-[44px] flex items-center justify-center gap-1.5 text-xs font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#064E3B] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#D8C3A5]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" strokeWidth={1.25} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {error && (
              <div role="alert" className="p-3 bg-[#D8C3A5] border border-[#171717] text-xs text-[#171717]">
                {error}
              </div>
            )}

            {tab === 'upi' && (
              <div className="space-y-3">
                <label htmlFor="phonepe-upi" className="block text-xs font-medium text-[#171717]">
                  Enter PhonePe / BHIM UPI ID
                </label>
                <input
                  id="phonepe-upi"
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@ybl"
                  className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
                <div className="flex flex-wrap gap-2">
                  {['@ybl', '@ibl', '@axl'].map((suffix) => (
                    <button
                      key={suffix}
                      type="button"
                      onClick={() => {
                        const base = upiId.split('@')[0] || 'gloryaguest';
                        setUpiId(`${base}${suffix}`);
                      }}
                      className="min-h-[36px] px-3 text-xs border border-[#171717] bg-[#D8C3A5] text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer"
                    >
                      {suffix}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'qr' && (
              <div className="p-5 bg-[#D8C3A5] border border-[#171717] flex flex-col items-center text-center">
                {/* Crisp Architectural QR Code SVG strictly in #171717 and #FFFFFF */}
                <svg
                  viewBox="0 0 120 120"
                  className="w-36 h-36 bg-[#FFFFFF] p-2.5 border border-[#171717]"
                  role="img"
                  aria-label="PhonePe UPI QR Code for GLORYA"
                >
                  <rect x="6" y="6" width="32" height="32" fill="none" stroke="#171717" strokeWidth="6" />
                  <rect x="16" y="16" width="12" height="12" fill="#064E3B" />
                  <rect x="82" y="6" width="32" height="32" fill="none" stroke="#171717" strokeWidth="6" />
                  <rect x="92" y="16" width="12" height="12" fill="#171717" />
                  <rect x="6" y="82" width="32" height="32" fill="none" stroke="#171717" strokeWidth="6" />
                  <rect x="16" y="92" width="12" height="12" fill="#171717" />
                  <rect x="48" y="10" width="8" height="8" fill="#171717" />
                  <rect x="62" y="10" width="8" height="16" fill="#171717" />
                  <rect x="48" y="28" width="16" height="8" fill="#064E3B" />
                  <rect x="10" y="50" width="16" height="8" fill="#171717" />
                  <rect x="34" y="48" width="12" height="16" fill="#171717" />
                  <rect x="54" y="50" width="18" height="18" fill="#064E3B" />
                  <rect x="82" y="50" width="10" height="12" fill="#171717" />
                  <rect x="100" y="48" width="12" height="18" fill="#171717" />
                  <rect x="48" y="76" width="12" height="12" fill="#171717" />
                  <rect x="68" y="76" width="16" height="8" fill="#171717" />
                  <rect x="92" y="74" width="18" height="14" fill="#064E3B" />
                  <rect x="48" y="96" width="22" height="12" fill="#171717" />
                  <rect x="78" y="96" width="12" height="14" fill="#171717" />
                  <rect x="98" y="96" width="12" height="14" fill="#171717" />
                </svg>
                <p className="mt-3 text-xs font-medium text-[#171717]">
                  Scan with PhonePe, GPay, or any UPI app
                </p>
                <p className="mt-1 text-[11px] text-[#064E3B] font-semibold">
                  VPA: glorya.atelier@ybl
                </p>
              </div>
            )}

            {tab === 'card' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="phonepe-card" className="block text-xs font-medium text-[#171717] mb-1.5">
                    Debit / Credit Card Number
                  </label>
                  <input
                    id="phonepe-card"
                    type="text"
                    inputMode="numeric"
                    maxLength={19}
                    value={cardLast4}
                    onChange={(e) => setCardLast4(e.target.value)}
                    placeholder="4532 8910 2234 5678"
                    className="w-full min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    aria-label="Card expiry date"
                    className="min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                  />
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="CVV"
                    aria-label="Card CVV"
                    className="min-h-[44px] px-3.5 text-sm bg-[#FFFFFF] border border-[#171717] text-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={processing}
              className="w-full min-h-[48px] px-6 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors disabled:opacity-70 tabular-nums"
            >
              {processing ? 'AUTHORIZING WITH PHONEPE...' : `PAY ${formatINR(amount)} VIA PHONEPE`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
