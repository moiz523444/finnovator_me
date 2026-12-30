// Hero used by the inner pages: same composition as the home hero (bust, ring video, wordmark, Aliph button),
// with a two-line 73px title and its own copy/buttons.
import { Button, CropVideo, Wordmark } from './ui.jsx'
import bust from '../assets/img/hero-bust.webp'
import AliphCta from './AliphCta.jsx'

export default function PageHero({
  title,
  text,
  primary = { label: 'Our Services', href: '/services' },
  secondary = { label: 'Get in Touch', href: '#contact' },
  showAliph = true,
  lead = null,
  className = '',
}) {
  return (
    <section className={`section hero hero--page ${className}`} id="top">
      <Wordmark variant="hero" className="hero__wordmark" />
      <img className="hero__bust" src={bust} alt="" fetchPriority="high" />
      <div className="hero__fade" />

      <div className="hero__content">
        <div className="hero__copy">
          <h1 className="hero__title">
            {lead && <span className="hero__title-lg">{lead}</span>}
            {title.map((line) => (
              <span key={line} className="hero__title-sm">
                {line}
              </span>
            ))}
          </h1>
          <p className="text hero__text">{text}</p>
          <div className="hero__actions">
            <Button href={primary.href}>{primary.label}</Button>
            <Button
              href={secondary.href}
              variant="glass"
              {...(secondary.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {secondary.label}
            </Button>
          </div>
        </div>
        {showAliph && <AliphCta className="hero__aliph" />}
      </div>

      <CropVideo className="hero__ring" src="/videos/light-ring.mp4" crop={[1, 0, 0.7711, 0.12556]} />
    </section>
  )
}
