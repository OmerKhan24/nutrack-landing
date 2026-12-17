import { useEffect, useState } from 'react'
import { apiFetch } from './api'
import { DEFAULT_PRICING, type Pricing } from './config'

export function usePricing() {
  const [pricing, setPricing] = useState<Pricing>(DEFAULT_PRICING)
  useEffect(() => {
    apiFetch('/settings/pricing').then((d: Pricing) => d && Object.keys(d).length && setPricing(d)).catch(() => {})
  }, [])
  return { pricing }
}
