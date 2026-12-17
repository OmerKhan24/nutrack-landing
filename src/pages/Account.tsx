import { CalendarCheck, Flame, Package, Wallet } from 'lucide-react'

/** PLACEHOLDER: dashboard shell with sample tiles. Overwrite with the real customer area later. */
export default function Account() {
  const tiles = [
    { I: Package, k: 'Active plan', v: 'Sample plan' },
    { I: CalendarCheck, k: 'Next delivery', v: 'Sample date' },
    { I: Wallet, k: 'Balance', v: 'PKR 0' },
    { I: Flame, k: 'Daily target', v: 'Sample kcal' },
  ]
  return (
    <section className="page light-page">
      <div className="wrap shell">
        <h1 className="page-h">Your account</h1>
        <p className="lead">Sample layout. These tiles are placeholders until the customer area is connected.</p>
        <div className="tiles">{tiles.map(({ I, k, v }) => (<div className="tile" key={k}><I size={24} strokeWidth={1.5} /><i>{k}</i><b>{v}</b></div>))}</div>
      </div>
    </section>
  )
}
