import type { UgandaLicense } from '@/types/polo';

export type PaymentRail = 'mtn-momo' | 'airtel-money';

export interface PhoneValidationResult {
  valid: boolean;
  normalized: string;
  detectedRail: PaymentRail | null;
  error?: string;
}

/**
 * Validates and normalizes Ugandan mobile money numbers:
 * - MTN Uganda prefixes: 077, 078, 076 (or +25677/78/76)
 * - Airtel Uganda prefixes: 070, 075, 074 (or +25670/75/74)
 */
export function validateUgandaPhone(raw: string): PhoneValidationResult {
  const digits = raw.replace(/\D/g, '');
  let local = '';

  if (digits.startsWith('256') && digits.length === 12) {
    local = `0${digits.slice(3)}`;
  } else if (digits.startsWith('0') && digits.length === 10) {
    local = digits;
  } else if (digits.length === 9 && digits.startsWith('7')) {
    local = `0${digits}`;
  } else {
    return {
      valid: false,
      normalized: raw,
      detectedRail: null,
      error: 'Enter a valid 10-digit Ugandan number (e.g. 0772 123 456 or 0701 123 456).',
    };
  }

  const prefix = local.slice(0, 3);
  let detectedRail: PaymentRail | null = null;
  if (prefix === '077' || prefix === '078' || prefix === '076') {
    detectedRail = 'mtn-momo';
  } else if (prefix === '070' || prefix === '075' || prefix === '074') {
    detectedRail = 'airtel-money';
  } else {
    return {
      valid: false,
      normalized: local,
      detectedRail: null,
      error: 'Prefix not recognized for MTN MoMo (077/078/076) or Airtel Money (070/075/074).',
    };
  }

  const normalized = `+256 ${local.slice(1, 4)} ${local.slice(4, 7)} ${local.slice(7, 10)}`;
  return { valid: true, normalized, detectedRail };
}

export function generateUgandaLicense(params: {
  plan: 'single' | 'all-access';
  vehicleId?: string;
  provider: PaymentRail;
  phone: string;
  amountUgx: number;
}): UgandaLicense {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const tag = params.plan === 'all-access' ? 'ALL' : 'CAR';
  return {
    code: `SL-UG-${tag}-${rand}`,
    plan: params.plan,
    vehicleId: params.vehicleId,
    provider: params.provider,
    phone: params.phone,
    amountUgx: params.amountUgx,
    activatedAt: new Date().toLocaleDateString('en-UG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
  };
}

export function getLivePaymentGatewayConfig() {
  const flwKey = process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY ?? '';
  const pesapalUrl = process.env.NEXT_PUBLIC_PESAPAL_CHECKOUT_URL ?? '';
  return {
    isLive: Boolean(flwKey || pesapalUrl),
    providerName: flwKey
      ? 'Flutterwave Live (MTN MoMo + Airtel Money)'
      : pesapalUrl
        ? 'Pesapal Live (BoU PSO)'
        : 'Interactive Uganda Mobile Money Sandbox',
    pesapalUrl,
  };
}
