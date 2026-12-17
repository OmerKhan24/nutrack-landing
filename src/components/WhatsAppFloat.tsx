import { BRAND, waLink } from '../lib/config'
import { WhatsAppIcon } from './Brand'

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={waLink(`Hi ${BRAND.name}! I'd like to know more.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={26} />
    </a>
  )
}
