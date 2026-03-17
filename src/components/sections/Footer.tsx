import { Instagram, MessageCircle, MapPin } from 'lucide-react'

const links = {
  plans:    ['Keto Plan', 'PCOS Plan', 'Protein Plan', 'Custom Plan'],
  company:  ['About Us', 'How It Works', 'Testimonials', 'Blog'],
  contact:  ['WhatsApp Us', 'Instagram', 'Facebook', 'Email'],
}

const cities = ['Karachi', 'Lahore', 'Islamabad', 'Dubai / UAE']

const WA_LINK = 'https://wa.me/923001234567?text=Hi%20NuTrack!'

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative pt-16 pb-8 px-6"
      style={{ background: 'var(--green-deep)', borderTop: '1px solid rgba(76,175,125,0.2)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.svg" alt="NuTrack" className="w-8 h-8" />
              <span
                className="italic text-xl text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                NuTrack
              </span>
            </div>
            <p
              className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Eat Smart, Live Better. Personalized nutrition delivered fresh to your door — every single day.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/nutrackpk"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#4CAF7D]"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                aria-label="Instagram"
              >
                <Instagram size={16} color="white" />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#4CAF7D]"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} color="white" />
              </a>
            </div>
          </div>

          {/* Plans */}
          <div>
            <h4
              className="text-white font-semibold mb-5 text-sm tracking-wider uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Our Plans
            </h4>
            <ul className="space-y-3">
              {links.plans.map(l => (
                <li key={l}>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/50 hover:text-[#4CAF7D] text-sm transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="text-white font-semibold mb-5 text-sm tracking-wider uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Company
            </h4>
            <ul className="space-y-3">
              {links.company.map(l => (
                <li key={l}>
                  <button
                    className="text-white/50 hover:text-[#4CAF7D] text-sm transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities + Contact */}
          <div>
            <h4
              className="text-white font-semibold mb-5 text-sm tracking-wider uppercase"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              We Deliver To
            </h4>
            <ul className="space-y-3 mb-8">
              {cities.map(c => (
                <li
                  key={c}
                  className="flex items-center gap-2 text-white/50 text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="text-[#4CAF7D] text-xs">📍</span>
                  {c}
                </li>
              ))}
            </ul>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: '#4CAF7D',
                color: '#1C3A2A',
              }}
            >
              Order via WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            © 2025 NuTrack PK. All rights reserved.
          </p>
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Eat Smart · Live Better · Feel Amazing
          </p>
        </div>
      </div>
    </footer>
  )
}
