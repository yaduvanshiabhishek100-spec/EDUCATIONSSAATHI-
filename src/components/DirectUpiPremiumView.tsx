import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  MessageCircle,
  Printer,
  QrCode,
  Receipt,
  Share2,
  ShieldCheck,
  Tag,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { UI_COPY } from '../data/curriculum.ts';
import { apiUrl } from '../lib/api.ts';
import { StudentPaidBatchesSection } from './StudentPaidBatchesSection.tsx';
import type {
  BoardName,
  ClassTheme,
  LanguageMode,
  PaidBatch,
  PaymentRecord,
  StudentAccount,
  SubscriptionPlan,
  UpiConfig,
} from '../types.ts';

interface DirectUpiPremiumViewProps {
  language: LanguageMode;
  classTheme: ClassTheme;
  upiConfig: UpiConfig;
  plans: SubscriptionPlan[];
  batches?: PaidBatch[];
  showPaidBatches?: boolean;
  featuredCoupons: Array<{ code: string; label: string; discountPercent: number }>;
  student: StudentAccount;
  profiles: StudentAccount[];
  onSwitchProfile: (id: string) => void;
  onAddProfile: (name: string, classNum: number, board: BoardName) => void;
  payments: PaymentRecord[];
  onPaymentSubmitted: () => void;
  appPin: string | null;
  onSetAppPin: (pin: string | null) => void;
  onOpenSupport: () => void;
  onBack?: () => void;
}

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', scheme: 'tez://upi/pay', color: 'bg-blue-600 hover:bg-blue-700', playUrl: 'https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.paisa.user' },
  { id: 'phonepe', name: 'PhonePe', scheme: 'phonepe://pay', color: 'bg-violet-700 hover:bg-violet-800', playUrl: 'https://play.google.com/store/apps/details?id=com.phonepe.app' },
  { id: 'paytm', name: 'Paytm', scheme: 'paytmmp://pay', color: 'bg-sky-600 hover:bg-sky-700', playUrl: 'https://play.google.com/store/apps/details?id=net.one97.paytm' },
  { id: 'bhim', name: 'BHIM UPI', scheme: 'upi://pay', color: 'bg-orange-600 hover:bg-orange-700', playUrl: 'https://play.google.com/store/apps/details?id=in.org.npci.upiapp' },
  { id: 'amazon', name: 'Amazon Pay', scheme: 'upi://pay', color: 'bg-amber-600 hover:bg-amber-700', playUrl: 'https://play.google.com/store/apps/details?id=in.amazon.mShop.android.shopping' },
  { id: 'whatsapp', name: 'WhatsApp Pay', scheme: 'upi://pay', color: 'bg-emerald-600 hover:bg-emerald-700', playUrl: 'https://play.google.com/store/apps/details?id=com.whatsapp' },
  { id: 'navi', name: 'Navi UPI', scheme: 'upi://pay', color: 'bg-teal-600 hover:bg-teal-700', playUrl: 'https://play.google.com/store/apps/details?id=com.naviapp' },
  { id: 'cred', name: 'CRED UPI', scheme: 'credpay://pay', color: 'bg-slate-900 hover:bg-slate-800', playUrl: 'https://play.google.com/store/apps/details?id=com.dreamplug.androidapp' },
];

export const DirectUpiPremiumView: React.FC<DirectUpiPremiumViewProps> = ({
  language,
  classTheme,
  upiConfig,
  plans,
  batches = [],
  showPaidBatches = true,
  featuredCoupons,
  student,
  profiles,
  onSwitchProfile,
  onAddProfile,
  payments,
  onPaymentSubmitted,
  appPin,
  onSetAppPin,
  onOpenSupport,
  onBack,
}) => {
  const copy = UI_COPY[language];
  const paidPlans = plans.filter((p) => p.priceInr > 0);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(paidPlans[0]?.id || 'plan-monthly');
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const selectedPlan = plans.find((p) => p.id === selectedPlanId) || paidPlans[0] || plans[0];
  const selectedBatch = selectedBatchId ? batches.find((b) => b.id === selectedBatchId) || null : null;

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountInr: number; finalAmountInr: number; label: string } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const [generatedQrUrl, setGeneratedQrUrl] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [lastAppIntent, setLastAppIntent] = useState<{ name: string; deepLink: string; playUrl: string } | null>(null);

  const [utr, setUtr] = useState('');
  const [upiAppUsed, setUpiAppUsed] = useState('Google Pay');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [receiptPayment, setReceiptPayment] = useState<PaymentRecord | null>(null);

  // Add student profile state
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileClass, setNewProfileClass] = useState(10);
  const [pinInput, setPinInput] = useState('');

  const checkoutTitle = selectedBatch ? `Batch: ${selectedBatch.title}` : selectedPlan?.name || 'Pro';
  const baseCheckoutPrice = selectedBatch ? selectedBatch.priceInr : selectedPlan?.priceInr || 99;
  const payableAmount = appliedCoupon ? appliedCoupon.finalAmountInr : baseCheckoutPrice;
  const upiQuery = `pa=${encodeURIComponent(upiConfig.upiId)}&pn=${encodeURIComponent(upiConfig.merchantName)}&am=${encodeURIComponent(String(payableAmount))}&cu=INR&tn=${encodeURIComponent(`EducationsSaathi-${checkoutTitle}`)}`;
  const genericUpiUri = `upi://pay?${upiQuery}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(genericUpiUri, { width: 260, margin: 2 })
      .then((url) => {
        if (active) setGeneratedQrUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [genericUpiUri]);

  const activeQrSrc = upiConfig.qrImageDataUrl || generatedQrUrl;

  const handleApplyCoupon = async (codeOverride?: string) => {
    const codeToTry = (codeOverride ?? couponInput).trim().toUpperCase();
    if (!codeToTry || (!selectedPlan && !selectedBatch)) return;
    setCouponError(null);
    try {
      const resp = await fetch(apiUrl('/api/payments/validate-coupon'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          selectedBatch
            ? { code: codeToTry, batchId: selectedBatch.id }
            : { code: codeToTry, planId: selectedPlan.id }
        ),
      });
      const data = (await resp.json()) as {
        valid?: boolean;
        code?: string;
        discountInr?: number;
        finalAmountInr?: number;
        label?: string;
        error?: string;
      };
      if (!resp.ok || !data.valid) {
        setCouponError(data.error || 'Coupon could not be applied.');
        setAppliedCoupon(null);
        return;
      }
      setAppliedCoupon({
        code: data.code!,
        discountInr: data.discountInr!,
        finalAmountInr: data.finalAmountInr!,
        label: data.label || data.code!,
      });
      setCouponInput(data.code!);
    } catch {
      setCouponError('Unable to validate coupon right now.');
    }
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2_000_000) {
      setSubmitMessage({ type: 'err', text: 'Screenshot must be under 2 MB.' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setScreenshotDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBatch && (!selectedPlan || selectedPlan.priceInr <= 0)) return;
    setSubmitMessage(null);
    setSubmitting(true);
    try {
      const resp = await fetch(apiUrl('/api/payments/submit'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: student.id,
          studentName: student.name,
          planId: selectedBatch ? undefined : selectedPlan?.id,
          batchId: selectedBatch ? selectedBatch.id : undefined,
          couponCode: appliedCoupon?.code || null,
          utr,
          upiApp: upiAppUsed,
          screenshotDataUrl,
        }),
      });
      const data = (await resp.json()) as { payment?: PaymentRecord; error?: string };
      if (!resp.ok) {
        setSubmitMessage({ type: 'err', text: data.error || 'Payment submission failed.' });
        return;
      }
      setUtr('');
      setScreenshotDataUrl(null);
      setSubmitMessage({
        type: 'ok',
        text: `UTR ${data.payment?.utr} submitted for ${checkoutTitle}! Status is Pending Admin Verification — once approved in Admin Panel, your access unlocks automatically.`,
      });
      onPaymentSubmitted();
    } catch {
      setSubmitMessage({ type: 'err', text: 'Network error while submitting UTR.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadQr = () => {
    if (!activeQrSrc) return;
    const a = document.createElement('a');
    a.href = activeQrSrc;
    a.download = `EducationsSaathi-UPI-QR-Rs${payableAmount}.png`;
    a.click();
  };

  return (
    <div className="space-y-8">
      {onBack && (
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
          {selectedBatch && (
            <button
              type="button"
              onClick={() => setSelectedBatchId(null)}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Switch back to Subscription Plans
            </button>
          )}
        </div>
      )}

      {/* Subscription Status Banner */}
      <div className={`p-6 rounded-3xl bg-gradient-to-r ${classTheme.heroGradient} text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div className="space-y-1">
          <p className="text-xs font-semibold text-white/85">
            Active Profile · {student.name} · Class {student.classNum} ({student.board})
          </p>
          <h2 className="text-xl font-extrabold">
            {student.isPremium
              ? `${student.premiumPlanName || 'Saathi Pro'} is Active`
              : copy.upiTitle}
          </h2>
          <p className="text-xs text-white/90">
            {student.isPremium && student.premiumExpiresAt
              ? `Valid until ${new Date(student.premiumExpiresAt).toLocaleDateString()} · All Notes, PYQs & AI unlocked`
              : 'Pay directly via UPI QR or one-click UPI app redirect. Zero third-party payment gateway fees.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {student.isPremium && (
            <span className="px-4 py-2 rounded-xl bg-white/20 text-white text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Premium Verified</span>
            </span>
          )}
          <button
            type="button"
            onClick={onOpenSupport}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Payment Help (WhatsApp)</span>
          </button>
        </div>
      </div>

      {/* All-Class Paid Batches Showcase & Enrolled Classroom */}
      {showPaidBatches && batches.length > 0 && (
        <StudentPaidBatchesSection
          classTheme={classTheme}
          batches={batches}
          student={student}
          payments={payments}
          selectedBatchId={selectedBatchId}
          onSelectBatchForCheckout={(batch) => {
            setSelectedBatchId(batch.id);
            setAppliedCoupon(null);
            setCouponError(null);
          }}
        />
      )}

      {/* Subscription Plan Selection */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            1. Or Choose All-App Subscription Plan
          </h3>
          {selectedBatch && (
            <button
              type="button"
              onClick={() => {
                setSelectedBatchId(null);
                setAppliedCoupon(null);
              }}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Switch back from Batch Checkout to Plan Checkout
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {plans.map((plan, pIdx) => {
            const isSelected = !selectedBatch && selectedPlan?.id === plan.id;
            const isFree = plan.priceInr === 0;
            const planTints = [
              'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950',
              'border-cyan-300 dark:border-cyan-800 bg-cyan-50/60 dark:bg-cyan-950/25',
              'border-violet-300 dark:border-violet-800 bg-violet-50/60 dark:bg-violet-950/25',
              'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/25',
              'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/25',
            ];
            return (
              <button
                key={plan.id}
                type="button"
                disabled={isFree}
                onClick={() => {
                  setSelectedBatchId(null);
                  setSelectedPlanId(plan.id);
                  setAppliedCoupon(null);
                  setCouponError(null);
                }}
                className={`text-left p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-all ${
                  isFree
                    ? `${planTints[0]} opacity-80 cursor-default`
                    : isSelected
                    ? `${classTheme.accentBorder} ${planTints[(pIdx % 4) + 1]} ring-2 ring-sky-500/25 cursor-pointer`
                    : `${planTints[(pIdx % 4) + 1]} hover:opacity-95 cursor-pointer`
                }`}
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {plan.audience}{plan.badge ? ` · ${plan.badge}` : ''}
                  </p>
                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {plan.name}
                  </h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
                      ₹{plan.priceInr}
                    </span>
                    {plan.originalPriceInr > plan.priceInr && (
                      <span className="text-xs line-through tabular-nums text-slate-400">
                        ₹{plan.originalPriceInr}
                      </span>
                    )}
                    {plan.durationDays > 0 && (
                      <span className="text-xs text-slate-500">/ {plan.durationDays}d</span>
                    )}
                  </div>
                  <ul className="space-y-1.5 pt-2 text-xs text-slate-600 dark:text-slate-400">
                    {plan.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {!isFree && (
                  <span
                    className={`w-full py-2 rounded-xl text-center text-xs font-semibold ${
                      isSelected
                        ? `${classTheme.accentClass} text-white`
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {isSelected ? 'Selected Plan' : 'Select Plan'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Direct UPI QR + One-Click Deep Links + UTR Verification */}
      {(selectedBatch || (selectedPlan && selectedPlan.priceInr > 0)) && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: QR + UPI ID + Deep Links */}
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  2. Scan QR or Tap Your UPI App
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {checkoutTitle} · Payable Amount: <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">₹{payableAmount}</span>
                </p>
              </div>
              <QrCode className={`w-6 h-6 ${classTheme.accentText}`} />
            </div>

            {/* Coupon Bar */}
            <div className="space-y-2">
              <div className="flex gap-2 min-w-0">
                <div className="relative flex-1 min-w-0">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Have a coupon? Try SAATHI20 or FESTIVE50"
                    className="w-full min-w-0 pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono text-slate-900 dark:text-slate-100"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void handleApplyCoupon()}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </div>
              {featuredCoupons.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>Available offers:</span>
                  {featuredCoupons.map((fc) => (
                    <button
                      key={fc.code}
                      type="button"
                      onClick={() => void handleApplyCoupon(fc.code)}
                      className="font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                    >
                      {fc.code} ({fc.discountPercent}% off)
                    </button>
                  ))}
                </div>
              )}
              {appliedCoupon && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Applied {appliedCoupon.code}: Saved ₹{appliedCoupon.discountInr}! Final payable ₹{appliedCoupon.finalAmountInr}.
                </p>
              )}
              {couponError && <p className="text-xs text-rose-600 dark:text-rose-400">{couponError}</p>}
            </div>

            {/* QR Code Display + Copy UPI ID */}
            <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="w-44 h-44 rounded-2xl bg-white p-2 border border-slate-200 flex items-center justify-center shrink-0">
                {activeQrSrc ? (
                  <img
                    src={activeQrSrc}
                    alt="UPI Payment QR Code"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <QrCode className="w-16 h-16 text-slate-400" />
                )}
              </div>

              <div className="space-y-3 flex-1 w-full">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Pay to Merchant</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {upiConfig.merchantName}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Direct UPI ID</p>
                  <div className="mt-1 flex items-center gap-2 min-w-0">
                    <code className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-slate-100 truncate min-w-0 flex-1">
                      {upiConfig.upiId}
                    </code>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(upiConfig.upiId);
                        setCopiedUpi(true);
                        setTimeout(() => setCopiedUpi(false), 1500);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save QR Image</span>
                </button>
              </div>
            </div>

            {/* One-Click UPI App Deep Links */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                One-Click UPI App Redirect (Pre-fills ₹{payableAmount} & UPI ID)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {UPI_APPS.map((app) => {
                  const deepLink = `${app.scheme}?${upiQuery}`;
                  return (
                    <a
                      key={app.id}
                      href={deepLink}
                      onClick={() => {
                        setUpiAppUsed(app.name);
                        setLastAppIntent({ name: app.name, deepLink, playUrl: app.playUrl });
                      }}
                      className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] ${app.color}`}
                    >
                      <span className="truncate">{app.name}</span>
                    </a>
                  );
                })}
              </div>

              {lastAppIntent && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-700 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Triggered <span className="font-semibold">{lastAppIntent.name}</span> deep link for ₹{payableAmount}. On desktop browsers, scan the QR code above or install from Play Store:
                  </span>
                  <a
                    href={lastAppIntent.playUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1 hover:underline"
                  >
                    <span>Play Store</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: UTR Verification Submission */}
          <form
            onSubmit={handleSubmitUtr}
            className="lg:col-span-6 p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                3. Confirm Payment (UTR / Transaction ID)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                After paying ₹{payableAmount} via UPI, enter your 12-digit UTR number below. Admin verifies & activates Premium immediately.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                UPI UTR / Reference Number *
              </label>
              <input
                type="text"
                required
                value={utr}
                onChange={(e) => setUtr(e.target.value)}
                placeholder="e.g., 432910847561"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                UPI App Used
              </label>
              <select
                value={upiAppUsed}
                onChange={(e) => setUpiAppUsed(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
              >
                {UPI_APPS.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name}
                  </option>
                ))}
                <option value="Other UPI QR">Other UPI App</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Payment Screenshot (Optional)
              </label>
              <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer text-xs font-medium text-slate-600 dark:text-slate-300">
                <Upload className="w-4 h-4" />
                <span>{screenshotDataUrl ? 'Screenshot attached (Click to replace)' : 'Upload PNG/JPG Payment Screenshot'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleScreenshotChange}
                  className="hidden"
                />
              </label>
            </div>

            {submitMessage && (
              <div
                className={`p-3.5 rounded-xl text-xs font-medium ${
                  submitMessage.type === 'ok'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                }`}
              >
                {submitMessage.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`w-full min-h-[46px] rounded-xl text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:opacity-50 cursor-pointer ${classTheme.accentBg}`}
            >
              {submitting ? 'Submitting UTR...' : `Submit ₹${payableAmount} Payment for Verification`}
            </button>
          </form>
        </section>
      )}

      {/* Payment History & Receipts */}
      <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          <span>Payment History & Receipts</span>
        </h3>

        {payments.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            No UPI payments submitted yet for {student.name}.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4">Date</th>
                  <th className="py-2.5 pr-4">Plan</th>
                  <th className="py-2.5 pr-4">UTR Reference</th>
                  <th className="py-2.5 pr-4">Amount</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4 tabular-nums text-slate-600 dark:text-slate-400">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-slate-100">
                      {p.planName}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {p.utr}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums font-bold text-slate-900 dark:text-slate-100">
                      ₹{p.amountInr}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`font-semibold ${
                          p.status === 'approved'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : p.status === 'rejected'
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {p.status === 'approved' ? 'Approved' : p.status === 'rejected' ? 'Rejected' : 'Pending Verification'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setReceiptPayment(p)}
                        className="text-sky-600 dark:text-sky-400 font-semibold hover:underline cursor-pointer"
                      >
                        View Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {receiptPayment && (
          <div className="mt-4 p-5 sm:p-6 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Educations Saathi Official Receipt</p>
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 break-words">
                  Receipt #{receiptPayment.id}
                </h4>
              </div>
              <div className="flex items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptPayment(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <p className="text-slate-500">Student</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{receiptPayment.studentName}</p>
              </div>
              <div>
                <p className="text-slate-500">Plan</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{receiptPayment.planName}</p>
              </div>
              <div>
                <p className="text-slate-500">UTR / App</p>
                <p className="font-mono font-semibold text-slate-900 dark:text-slate-100">{receiptPayment.utr} ({receiptPayment.upiApp})</p>
              </div>
              <div>
                <p className="text-slate-500">Amount & Status</p>
                <p className="font-mono font-bold text-slate-900 dark:text-slate-100">₹{receiptPayment.amountInr} · {receiptPayment.status.toUpperCase()}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Multi-Profile, Refer & Earn, and App PIN Lock */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Multi-Student Profiles</span>
          </h3>
          <div className="space-y-2">
            {profiles.map((prof) => (
              <button
                key={prof.id}
                type="button"
                onClick={() => onSwitchProfile(prof.id)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between text-xs cursor-pointer ${
                  prof.id === student.id
                    ? `${classTheme.accentBorder} bg-sky-50/50 dark:bg-sky-950/30 font-bold`
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <span className="text-slate-900 dark:text-slate-100">{prof.name} (Class {prof.classNum})</span>
                {prof.id === student.id && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newProfileName.trim()) return;
              onAddProfile(newProfileName.trim(), newProfileClass, student.board);
              setNewProfileName('');
            }}
            className="flex flex-wrap sm:flex-nowrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800"
          >
            <input
              type="text"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              placeholder="Sibling name"
              className="flex-1 min-w-[120px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <select
              value={newProfileClass}
              onChange={(e) => setNewProfileClass(Number(e.target.value))}
              className="px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((c) => (
                <option key={c} value={c}>Cl {c}</option>
              ))}
            </select>
            <button
              type="submit"
              title="Add student profile"
              className={`px-3 py-2 rounded-xl text-white cursor-pointer shrink-0 ${classTheme.accentBg}`}
            >
              <UserPlus className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 min-w-0">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Share2 className="w-4 h-4 shrink-0" />
            <span>Refer & Earn Free Premium</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Share your referral code with classmates. Both of you receive +100 Saathi Coins and 7 bonus Premium days when they join!
          </p>
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <code className="flex-1 min-w-0 truncate px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
              {student.referralCode}
            </code>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(student.referralCode);
                setCopiedRef(true);
                setTimeout(() => setCopiedRef(false), 1500);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer shrink-0 ${classTheme.accentBg}`}
            >
              {copiedRef ? 'Copied' : 'Copy Code'}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 min-w-0">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>App PIN Lock</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {appPin
              ? '4-digit PIN lock is currently enabled for this device.'
              : 'Optional 4-digit privacy lock before opening study notes & profile.'}
          </p>
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <input
              type="password"
              maxLength={4}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
              placeholder="4-digit PIN"
              className="flex-1 min-w-[110px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (pinInput.length === 4) {
                  onSetAppPin(pinInput);
                  setPinInput('');
                }
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer shrink-0 ${classTheme.accentBg}`}
            >
              Set PIN
            </button>
            {appPin && (
              <button
                type="button"
                onClick={() => onSetAppPin(null)}
                className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
