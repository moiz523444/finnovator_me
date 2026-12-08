// Hero used by the inner pages: same composition as the home hero (bust, ring video, wordmark, badges),
// with a two-line 73px title and its own copy/buttons.
import { Button, CropVideo, Wordmark } from './ui.jsx'
import bust from '../assets/img/hero-bust.webp'
import clutch from '../assets/img/badge-clutch.webp'
import google from '../assets/img/badge-google.webp'
import goodfirms from '../assets/img/badge-goodfirms.webp'
import designrush from '../assets/img/badge-designrush.webp'

const badges = [
  { src: clutch, alt: 'Clutch 4.9/5.0 rating', w: 13.2 },
  { src: google, alt: 'Google Reviews', w: 13.2 },
  { src: goodfirms, alt: 'GoodFirms', w: 9.4 },
  { src: designrush, alt: 'Reviewed on DesignRush', w: 15.3 },
]

export default function PageHero({
  title,
  text,
  primary = { label: 'Our Services', href: '/services' },
  secondary = { label: 'Get in Touch', href: '#contact' },
}) {
  return (
    <section className="section hero hero--page" id="top">
      <Wordmark variant="hero" className="hero__wordmark" />
      <img className="hero__bust" src={bust} alt="" fetchPriority="high" />
      <div className="hero__fade" />

      <div className="hero__content">
        <div className="hero__copy">
          <h1 className="hero__title">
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
        <div className="hero__badges">
          {badges.map((b) => (
            <img key={b.alt} src={b.src} alt={b.alt} style={{ width: `${b.w}rem` }} />
          ))}
        </div>
      </div>

      <CropVideo className="hero__ring" src="/videos/light-ring.mp4" crop={[1, 0, 0.7711, 0.12556]} />
    </section>
  )
}
