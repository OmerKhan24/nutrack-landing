import { useLocation } from 'react-router-dom'

const COPY: Record<string, [string, string]> = {
  '/privacy': ['Privacy policy', 'Replace this text with your privacy policy.'],
  '/terms': ['Terms of service', 'Replace this text with your terms of service.'],
  '/refund': ['Refund policy', 'Replace this text with your refund policy.'],
}

/** PLACEHOLDER legal page template. */
export default function Legal() {
  const { pathname } = useLocation()
  const [title, body] = COPY[pathname] ?? COPY['/privacy']
  return (
    <section className="page light-page">
      <div className="wrap shell narrow">
        <h1 className="page-h">{title}</h1>
        <p className="lead">{body}</p>
      </div>
    </section>
  )
}
