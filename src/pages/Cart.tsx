import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'

/** PLACEHOLDER: styled shell only. Replace the body with the real cart when the backend is wired. */
export default function Cart() {
  return (
    <section className="page light-page">
      <div className="wrap shell">
        <h1 className="page-h">Your cart</h1>
        <div className="empty">
          <span className="empty-ico"><ShoppingBag size={34} strokeWidth={1.4} /></span>
          <h2>Your cart is empty</h2>
          <p className="muted">Plans are added when you build your plan. Cart items will appear here.</p>
          <Link to="/signup" className="btn btn-dark btn-lg">Build my plan <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  )
}
