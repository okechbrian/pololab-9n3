'use client';

import { useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Cpu,
  Droplets,
  GraduationCap,
  Loader2,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { VEHICLES, getVehicleById } from '@/data/vehicles';
import {
  generateUgandaLicense,
  getLivePaymentGatewayConfig,
  validateUgandaPhone,
  type PaymentRail,
} from '@/lib/ugandaPayments';
import { usePoloStore } from '@/store/usePoloStore';
import type { PricingModalTab } from '@/types/polo';
import { SpannerLabEmblem } from './SpannerLabMark';

export default function PricingToolsModal() {
  const pricingModalOpen = usePoloStore((s) => s.pricingModalOpen);
  const pricingModalTab = usePoloStore((s) => s.pricingModalTab);
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const ugandaLicense = usePoloStore((s) => s.ugandaLicense);
  const openPricingModal = usePoloStore((s) => s.openPricingModal);
  const closePricingModal = usePoloStore((s) => s.closePricingModal);
  const activateUgandaLicense = usePoloStore((s) => s.activateUgandaLicense);
  const clearUgandaLicense = usePoloStore((s) => s.clearUgandaLicense);

  const [selectedPlan, setSelectedPlan] = useState<'all-access' | 'single'>(
    'all-access',
  );
  const [singleVehicleId, setSingleVehicleId] = useState(activeVehicleId);
  const [rail, setRail] = useState<PaymentRail>('mtn-momo');
  const [phoneInput, setPhoneInput] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<
    'idle' | 'pushing' | 'awaiting-pin'
  >('idle');

  if (!pricingModalOpen) return null;

  const gateway = getLivePaymentGatewayConfig();
  const amountUgx = selectedPlan === 'all-access' ? 35000 : 20000;
  const chosenVehicle = getVehicleById(singleVehicleId);

  const handleStartMobileMoney = () => {
    const check = validateUgandaPhone(phoneInput);
    if (!check.valid) {
      setCheckoutError(check.error ?? 'Invalid Ugandan mobile number.');
      return;
    }
    setCheckoutError(null);
    const activeRail = check.detectedRail ?? rail;
    setRail(activeRail);

    if (gateway.isLive && gateway.pesapalUrl) {
      window.open(
        `${gateway.pesapalUrl}?amount=${amountUgx}&currency=UGX&phone=${encodeURIComponent(check.normalized)}&plan=${selectedPlan}`,
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }

    setCheckoutStep('pushing');
    window.setTimeout(() => {
      setCheckoutStep('awaiting-pin');
    }, 900);
  };

  const handleConfirmPinSandbox = () => {
    const check = validateUgandaPhone(phoneInput);
    const finalPhone = check.valid ? check.normalized : '+256 772 000 000';
    const license = generateUgandaLicense({
      plan: selectedPlan,
      vehicleId: selectedPlan === 'single' ? singleVehicleId : undefined,
      provider: check.detectedRail ?? rail,
      phone: finalPhone,
      amountUgx,
    });
    activateUgandaLicense(license);
    setCheckoutStep('idle');
  };

  const tabs: { id: PricingModalTab; label: string; icon: typeof Sparkles }[] =
    [
      { id: 'learners', label: 'One-Time Passes', icon: Sparkles },
      { id: 'schools', label: 'TVET & Schools', icon: GraduationCap },
      { id: 'tools', label: 'OBD, Fluids & Garages', icon: Wrench },
    ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SpannerLab Uganda Automotive Academy Pricing and Tools"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={closePricingModal}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <SpannerLabEmblem size={34} className="shrink-0" />
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                SpannerLab Uganda Automotive Academy
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Zero subscriptions · One-time lifetime unlocks via MTN MoMo,
                Airtel Money &amp; Card
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closePricingModal}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-3 gap-1 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = pricingModalTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => openPricingModal(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="studio-scroll flex-1 overflow-y-auto p-5">
          {pricingModalTab === 'learners' && (
            <div className="space-y-4">
              {/* Active License Banner */}
              {ugandaLicense && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <div className="text-xs font-bold text-emerald-800 dark:text-emerald-200">
                        Lifetime Pass Active ·{' '}
                        {ugandaLicense.plan === 'all-access'
                          ? 'All-Access Uganda Fleet (6/6 Cars)'
                          : `Single-Vehicle (${getVehicleById(ugandaLicense.vehicleId ?? activeVehicleId).model})`}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                        License: <strong>{ugandaLicense.code}</strong> ·{' '}
                        {ugandaLicense.provider === 'mtn-momo'
                          ? 'MTN MoMo'
                          : 'Airtel Money'}{' '}
                        ({ugandaLicense.phone}) · UGX{' '}
                        {ugandaLicense.amountUgx.toLocaleString()} ·{' '}
                        {ugandaLicense.activatedAt}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearUgandaLicense}
                    className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    Reset Pass
                  </button>
                </div>
              )}

              {/* 3 Tiers */}
              <div className="grid gap-3 md:grid-cols-3">
                {/* Free Starter */}
                <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                  <div>
                    <div className="text-xs font-bold text-[var(--ink-muted)] uppercase">
                      Free Starter
                    </div>
                    <div className="mt-1 font-mono text-2xl font-extrabold text-[var(--ink-primary)]">
                      UGX 0
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      No account needed · Instant 3D browser access
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        First 3 core chapters free forever
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Interactive 3D cutaway &amp; 2D schematics
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Luganda / Swahili garage glossary
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Single-Vehicle Pass */}
                <div
                  onClick={() => setSelectedPlan('single')}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border-2 p-4 transition ${
                    selectedPlan === 'single'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--accent-primary)] uppercase">
                        Single-Vehicle Pass
                      </span>
                      {selectedPlan === 'single' && (
                        <span className="rounded bg-[var(--accent-primary)] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                          SELECTED
                        </span>
                      )}
                    </div>
                    <div className="mt-1 font-mono text-2xl font-extrabold text-[var(--ink-primary)]">
                      UGX 20,000
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      One-time · Lifetime access for 1 vehicle track
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        All 3D RHD systems for your chosen car
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Full OBD-II / VCDS / Techstream fault codes
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        UVTAB/DIT quizzes &amp; printable certificates
                      </li>
                    </ul>
                  </div>
                </div>

                {/* All-Access Academy Pass */}
                <div
                  onClick={() => setSelectedPlan('all-access')}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border-2 bg-[#f7f3ea] p-4 text-[#24211d] shadow-md transition dark:bg-[#1e1a12] dark:text-amber-50 ${
                    selectedPlan === 'all-access'
                      ? 'border-[#b83b28] dark:border-amber-400'
                      : 'border-[#b83b28]/40 dark:border-amber-400/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold uppercase">
                        All-Access Academy
                      </span>
                      <span className="rounded bg-[#b83b28] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        40% OFF
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-extrabold text-[#16222e] dark:text-amber-200">
                        UGX 35,000
                      </span>
                      <span className="font-mono text-xs text-[#736b5e] line-through dark:text-amber-200/60">
                        60,000
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5a5347] dark:text-amber-100/75">
                      One-time lifetime unlock · No monthly fees
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        All 6 Uganda RHD Vehicles (20 Live 3D Systems)
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        All 60 UVTAB/DIT Diagnostic Quizzes &amp; Badges
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        Instant Mobile Money receipt &amp; lifetime key
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Interactive MTN MoMo & Airtel Money Checkout Panel */}
              <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink-primary)]">
                    <Smartphone className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>
                      Uganda Mobile Money Checkout — UGX{' '}
                      {amountUgx.toLocaleString()}
                    </span>
                  </div>
                  <span className="rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    {gateway.providerName}
                  </span>
                </div>

                {selectedPlan === 'single' && (
                  <div className="mt-3">
                    <label className="block text-[11px] font-semibold text-[var(--ink-secondary)]">
                      Choose Vehicle Track (UGX 20,000)
                    </label>
                    <select
                      value={singleVehicleId}
                      onChange={(e) => setSingleVehicleId(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                    >
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.year} {v.make} {v.model} ({v.code})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Network Selector */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRail('mtn-momo')}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                      rail === 'mtn-momo'
                        ? 'border-amber-500 bg-amber-400/20 text-amber-900 dark:text-amber-200'
                        : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>MTN MoMo (*165#)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRail('airtel-money')}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                      rail === 'airtel-money'
                        ? 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                        : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span>Airtel Money (*185#)</span>
                  </button>
                </div>

                {/* Phone Input & Action */}
                {checkoutStep === 'idle' && (
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => {
                        setPhoneInput(e.target.value);
                        setCheckoutError(null);
                      }}
                      placeholder={
                        rail === 'mtn-momo'
                          ? 'MTN Number e.g. 0772 123 456'
                          : 'Airtel Number e.g. 0701 123 456'
                      }
                      className="flex-1 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleStartMobileMoney}
                      className="rounded-xl bg-[#174e67] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
                    >
                      Pay UGX {amountUgx.toLocaleString()} via{' '}
                      {rail === 'mtn-momo' ? 'MoMo' : 'Airtel'}
                    </button>
                  </div>
                )}

                {checkoutStep === 'pushing' && (
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-3 text-xs text-[var(--ink-primary)]">
                    <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-primary)]" />
                    <span>
                      Sending {rail === 'mtn-momo' ? 'MTN MoMo' : 'Airtel Money'}{' '}
                      USSD Push prompt for UGX {amountUgx.toLocaleString()}...
                    </span>
                  </div>
                )}

                {checkoutStep === 'awaiting-pin' && (
                  <div className="mt-3 space-y-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs">
                    <div className="font-bold text-[var(--ink-primary)]">
                      USSD Push Sent ({rail === 'mtn-momo' ? '*165#' : '*185#'})
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                      Approve{' '}
                      <strong>
                        SpannerLab UG — UGX {amountUgx.toLocaleString()}
                      </strong>{' '}
                      (
                      {selectedPlan === 'all-access'
                        ? 'All-Access 6/6 Fleet'
                        : chosenVehicle.model}
                      ) on your handset. In Sandbox mode, click below to
                      simulate PIN confirmation and issue your license key:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleConfirmPinSandbox}
                        className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                      >
                        Confirm PIN &amp; Unlock Pass
                      </button>
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('idle')}
                        className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {checkoutError && (
                  <p className="mt-2 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                    {checkoutError}
                  </p>
                )}
              </div>
            </div>
          )}

          {pricingModalTab === 'schools' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)] uppercase">
                      <Building2 className="h-4 w-4" />
                      TVET Institutes, Driving Schools &amp; Garages
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[var(--ink-primary)]">
                      Institutional Classroom &amp; Workshop License
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Built for formal NCAM automotive colleges (Nakawa VTC,
                      Ntinda VTI, Lugogo VTI, Lake Katwe TI), UVTAB/DIT
                      modular assessment centers, and Kisekka/Katwe workshop
                      apprentice training.
                    </p>
                  </div>
                  <div className="shrink-0 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-2 text-right">
                    <div className="font-mono text-sm font-extrabold text-[var(--ink-primary)]">
                      UGX 500k – 1.5M
                    </div>
                    <div className="text-[10px] text-[var(--ink-muted)]">
                      per year · 25–100 seats
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Projector-ready Light Blueprint & Expandable 2D Schematics',
                    '60 UVTAB & DIT Worker’s PAS Diagnostic Scenarios + Certificates',
                    'Complete 6/6 Uganda RHD Fleet (VW, Fielder, Aqua, Prado, Subaru, Mazda)',
                    'English · Luganda · Swahili Garage Glossary for apprentices',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 text-xs text-[var(--ink-primary)]"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {pricingModalTab === 'tools' && (
            <div className="space-y-3">
              <p className="text-xs text-[var(--ink-muted)]">
                Adapting Spark to Wheels’ hardware-kit layer for Uganda:
                verified diagnostic tools, genuine fluid specifications, and
                vetted local specialist workshops.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                    <Cpu className="h-4 w-4" />
                    OBD-II Scanners
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Curated ELM327 Bluetooth, ThinkDiag, and Autel scanners
                    tested for Toyota Techstream &amp; VW VCDS fault reading in
                    Kampala.
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    Est. UGX 45,000 – 380,000
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                    <Droplets className="h-4 w-4" />
                    Genuine Fluids &amp; Parts
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Exact spec sheets (VW G 004 000 M2 green PS fluid, JWS 3309
                    ATF, 6LL Cupra solid bushes, Toyota WS, CVT-FE &amp; Mazda
                    ATF FZ) linked to vetted genuine dealers.
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Anti-Counterfeit Verified Specs
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                    <MapPin className="h-4 w-4" />
                    Vetted UG Garages
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Specialist directory for Hybrid HV battery conditioning,
                    CVT/09G servicing, Subaru boxers, and VW diagnostics in
                    Kampala, Entebbe, Jinja &amp; Mbarara.
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    Partner Onboarding Open
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
