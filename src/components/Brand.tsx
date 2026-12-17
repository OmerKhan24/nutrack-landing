import { FaWhatsapp, FaInstagram, FaRegEnvelope } from 'react-icons/fa6'
import { BRAND } from '../lib/config'

/** The real NuTrack mark (circle). Files: public/logo-mark.png */
export function LogoMark({ size = 34 }: { size?: number }) {
  return <img src="/logo-mark.png" width={size} height={size} alt="" aria-hidden style={{ width: size, height: size }} />
}

/** The real NuTrack logo. `onDark` swaps to the white-lettered version for forest-green surfaces. */
export function Wordmark({ onDark = false, height = 40 }: { onDark?: boolean; height?: number }) {
  return (
    <img
      className="logo"
      src={onDark ? '/logo-light.png' : '/logo-dark.png'}
      alt={`${BRAND.name} ${BRAND.suffix}`}
      height={height}
      width={Math.round(height * 3.25)}
      style={{ height, width: 'auto' }}
    />
  )
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) { return <FaWhatsapp size={size} aria-hidden /> }
export function InstagramIcon({ size = 20 }: { size?: number }) { return <FaInstagram size={size} aria-hidden /> }
export function MailIcon({ size = 20 }: { size?: number }) { return <FaRegEnvelope size={size} aria-hidden /> }
