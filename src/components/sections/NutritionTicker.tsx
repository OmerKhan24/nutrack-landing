import { Truck, Shield, Heart, Award, MapPin, MessageCircle, RotateCcw, Star } from 'lucide-react'

const items = [
  { icon: Star,          text: '500+ Weekly Deliveries' },
  { icon: Shield,        text: 'Nutritionist Approved' },
  { icon: Heart,         text: 'Zero Preservatives · 100% Fresh' },
  { icon: Award,         text: '98% Client Satisfaction' },
  { icon: MapPin,        text: 'Karachi · Lahore · Islamabad · UAE' },
  { icon: Truck,         text: 'Free First Delivery' },
  { icon: MessageCircle, text: 'Free WhatsApp Consultation' },
  { icon: RotateCcw,     text: 'Cancel Anytime · No Lock-in' },
]

const doubled = [...items, ...items]

export default function NutritionTicker() {
  return (
    <div
      className="relative overflow-hidden py-3.5"
      style={{ background: '#4CAF7D' }}
    >
      {/* Fade edges */}
      <div
        className="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #4CAF7D, transparent)' }}
      />
      <div
        className="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #4CAF7D, transparent)' }}
      />

      <div
        className="flex"
        style={{ width: 'max-content', animation: 'marquee 28s linear infinite' }}
      >
        {doubled.map((item, i) => {
          const Icon = item.icon
          return (
            <div
              key={i}
              className="flex items-center gap-2 px-7 whitespace-nowrap select-none"
            >
              <Icon size={13} color="#1C3A2A" strokeWidth={2} />
              <span
                className="text-xs font-semibold"
                style={{
                  color: '#1C3A2A',
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: '0.06em',
                }}
              >
                {item.text}
              </span>
              <span className="text-[#1C3A2A]/30 ml-5 text-xs">◆</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
