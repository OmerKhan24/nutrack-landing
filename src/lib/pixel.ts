// Safe analytics helper. Mirrors nutrack-landing/src/lib/pixel.ts behaviour (no-op when fbq is absent).
// Port the full version (PIXEL_ID fallback + TikTok) when wiring to production.
export function trackPixel(event: string, params?: Record<string, unknown>): void {
  try {
    const w = window as unknown as { fbq?: (...a: unknown[]) => void; ttq?: { track: (e: string, p?: unknown) => void } }
    const standard = new Set(['CompleteRegistration', 'InitiateCheckout', 'Lead', 'ViewContent', 'Contact'])
    if (typeof w.fbq === 'function') w.fbq(standard.has(event) ? 'track' : 'trackCustom', event, params ?? {})
    w.ttq?.track?.(event, params ?? {})
  } catch { /* analytics must never break the app */ }
}
