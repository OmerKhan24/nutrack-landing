import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="page light-page">
      <div className="wrap shell">
        <h1 className="page-h">That page is off the menu</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <Link to="/" className="btn btn-dark btn-lg">Back to home <ArrowRight size={18} /></Link>
      </div>
    </section>
  )
}
