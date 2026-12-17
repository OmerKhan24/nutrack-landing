import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const SAMPLE = [
  ['High protein meals that keep you full', '/meal-box-open.webp'],
  ['A simple guide to keto in Pakistan', '/KETO_meal.webp'],
  ['Eating for PCOS: what actually helps', '/PCOS_meal.webp'],
]

/** PLACEHOLDER: list shell. Swap for the real blog feed (GET /blogs) later. */
export default function Blogs() {
  return (
    <section className="page light-page">
      <div className="wrap shell">
        <h1 className="page-h">The journal</h1>
        <p className="lead">Sample posts. The real feed plugs in here.</p>
        <div className="posts">
          {SAMPLE.map(([t, img]) => (
            <Link to="/blogs" className="post" key={t}>
              <img src={img} alt="" width={640} height={420} loading="lazy" />
              <span>{t}<ArrowUpRight size={20} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
