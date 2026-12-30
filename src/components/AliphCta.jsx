// "Aliph" call-to-action shown in the hero (in place of the review badges); opens /aliph.
// Styled like the white badge strip it replaces, in the site's blue.
import { Link } from 'react-router-dom'

/** the Aliph mark: a blue tile with an "A" monogram; light = white tile for blue backgrounds */
export function AliphMark({ className = '', light = false }) {
  return (
    <span className={`aliph-mark ${light ? 'aliph-mark--light' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <path d="M20 7 31 33h-6.2l-2.1-5.4h-5.4L15.2 33H9L20 7Zm0 9.6-1.9 5.6h3.8L20 16.6Z" />
      </svg>
    </span>
  )
}

export default function AliphCta({ className = '' }) {
  return (
    <Link to="/aliph" className={`aliph-cta ${className}`} aria-label="Aliph, our loan system: open the Aliph page">
      <AliphMark className="aliph-cta__mark" />
      <span className="aliph-cta__copy">
        <span className="aliph-cta__top">
          <b>New</b>
          Our own product
        </span>
        <span className="aliph-cta__title">
          Aliph <span>Loan Management System</span>
        </span>
        <span className="aliph-cta__sub">Origination · Management · Collection · Mobile App</span>
      </span>
      <span className="aliph-cta__go" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M5 12h13m-5-6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  )
}
