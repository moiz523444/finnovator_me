// /aliph — built from the same pieces as the other inner pages (PageHero, solution rows, pillar cards),
// so it follows the site's blue / white / gray theme.
import PageHero from '../components/PageHero.jsx'
import AliphVideo from '../components/AliphVideo.jsx'
import { AliphMark } from '../components/AliphCta.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'

const img = import.meta.glob('../assets/img/about/*', { eager: true, import: 'default' })
const texture = img['../assets/img/about/blue-texture.png']

/* ---------- media ----------
 * PRODUCT_VIDEO: the 3:2 Aliph product video (public/videos/...). Until then the square app video is shown.
 * SCREENS.*: a screenshot of each portal (a /public path, e.g. '/img/aliph/admin.png').
 * While a screenshot is null, a simple preview of that portal is drawn instead.
 */
const PRODUCT_VIDEO = '/videos/aliph-system.mp4'
const SCREENS = {
  admin: '/images/aliph/admin.jpg',
  origination: '/images/aliph/origination.jpg',
  management: '/images/aliph/management.jpg',
  collection: '/images/aliph/collection.jpg',
}

/* ---------- content ---------- */
const lifecycle = ['System Administration', 'Loan Origination', 'Loan Management', 'Loan Collection', 'Mobile App']

const portals = [
  {
    id: 'admin',
    tag: 'System Administration',
    title: ['One Dashboard', 'For Every Rule.'],
    text: 'Set up workflows, credit policies, schemes and rules. Manage users and access, AML & CF and incentives from one dashboard.',
    chips: ['Workflows', 'Credit Policies', 'Schemes', 'Rules', 'Users & Access', 'AML & CF', 'Incentives'],
    nav: ['Workflows', 'Credit policies', 'Schemes', 'Rules', 'Users & access', 'AML & CF', 'Incentives'],
    tiles: ['Workflows', 'Schemes', 'Users'],
  },
  {
    id: 'origination',
    tag: 'Loan Origination',
    title: ['New Applications.', 'One Portal.'],
    text: 'A separate portal for new loan applications.',
    chips: [],
    nav: ['Applications', 'Customers', 'Documents', 'Approvals'],
    tiles: ['New', 'In review', 'Approved'],
    reverse: true,
  },
  {
    id: 'management',
    tag: 'Loan Management',
    title: ['Every Running Loan.', 'In View.'],
    text: 'A separate portal for running loans.',
    chips: [],
    nav: ['Loans', 'Installments', 'Payments', 'Customers'],
    tiles: ['Active', 'Due', 'Paid'],
  },
  {
    id: 'collection',
    tag: 'Loan Collection',
    title: ['Collections.', 'Case By Case.'],
    text: 'Follow pending, completed and escalated cases. Work by bucket, with legal and assets in the same portal.',
    chips: ['Pending', 'Completed', 'Escalated', 'Buckets', 'Legal', 'Assets'],
    nav: ['Cases', 'Buckets', 'Legal', 'Assets'],
    tiles: ['Pending', 'Completed', 'Escalated'],
    status: ['Pending', 'Completed', 'Escalated'],
    reverse: true,
  },
]

const finance = [
  { icon: 'person', title: 'Personal Finance', text: 'Finance for individuals, from application to the last installment.' },
  { icon: 'people', title: 'Customer Finance', text: 'Finance for your customers, run through the same portals.' },
  { icon: 'cycle', title: 'Tawarruq', text: 'Tawarruq finance, handled inside the same loan lifecycle.' },
  { icon: 'cart', title: 'Murabaha', text: 'Murabaha finance, handled inside the same loan lifecycle.' },
]

const ICONS = {
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6 6 0 0 1 3 5.5',
  cycle: 'M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7',
  cart: 'M3 4h2.5l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 8H6.3M10 20h.01M17 20h.01',
}

function Tags({ items, dark = false }) {
  if (!items.length) return null
  return (
    <ul className={`sq-tags ${dark ? 'sq-tags--dark' : ''}`}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

/** a portal screenshot in a window frame, or a simple drawn preview until the screenshot exists */
function PortalScreen({ p }) {
  const src = SCREENS[p.id]
  if (src) return <img className="al-row__shot" src={src} alt={`Aliph ${p.tag}`} loading="lazy" />
  return (
    <div className="al-screen">
      <div className="al-screen__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {src ? (
        <img className="al-screen__img" src={src} alt={`Aliph ${p.tag}`} loading="lazy" />
      ) : (
        <div className="al-mock" role="img" aria-label={`Aliph ${p.tag} (preview)`}>
          <aside className="al-mock__side">
            <span className="al-mock__brand">
              <AliphMark light /> Aliph
            </span>
            {p.nav.map((n, i) => (
              <span key={n} className={`al-mock__nav ${i === 0 ? 'is-active' : ''}`}>
                {n}
              </span>
            ))}
          </aside>
          <div className="al-mock__main">
            <strong className="al-mock__title">{p.tag}</strong>
            <div className="al-mock__tiles">
              {p.tiles.map((t, i) => (
                <div key={t} className={`al-mock__tile ${i === 0 ? 'is-blue' : ''}`}>
                  <span>{t}</span>
                  <b style={{ width: `${45 + i * 15}%` }} />
                </div>
              ))}
            </div>
            <div className="al-mock__table">
              {[0, 1, 2, 3].map((r) => (
                <div key={r} className="al-mock__row">
                  <i />
                  <b style={{ width: `${30 + ((r * 13) % 25)}%` }} />
                  {p.status ? <em>{p.status[r % 3]}</em> : <em className="is-empty" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------- page ---------- */
export default function AliphPage() {
  return (
    <>
      <PageHero
        lead="Aliph."
        title={['One System For The', 'Whole Loan Lifecycle.']}
        className="hero--aliph"
        text="Separate portals for origination, management and collection, run from one system administration."
        primary={{ label: 'Request a demo', href: '#contact' }}
        secondary={{ label: 'Explore the portals', href: '#portals' }}
        showAliph={false}
      />

      {/* 1. Meet Aliph: product video */}
      <section className="section section--gray pg al-meet">
        <div className="al-meet__row">
          <div className="al-meet__panel">
            <div className="pg-head">
              <Eyebrow>Our Own Product</Eyebrow>
              <h2 className="h-xl">
                Meet <span className="c-blue">Aliph.</span>
              </h2>
              <p className="pg-text" style={{ maxWidth: '56rem' }}>
                One system for the whole loan lifecycle: origination, management and collection, plus a mobile app for
                your customers.
              </p>
            </div>
            <ol className="al-meet__list">
              {lifecycle.map((l, i) => (
                <li key={l}>
                  <span className="pg-num">{String(i + 1).padStart(2, '0')}</span>
                  {l}
                </li>
              ))}
            </ol>
            <Button href="#contact">Request a demo</Button>
          </div>
          <div className={`al-meet__media ${PRODUCT_VIDEO ? 'al-meet__media--wide' : ''}`}>
            <AliphVideo src={PRODUCT_VIDEO || undefined} className={PRODUCT_VIDEO ? 'al-video--system' : ''} label="Aliph product video" />
          </div>
        </div>
      </section>

      {/* 2–5. Portals */}
      <section className="section section--gray pg solutions" id="portals">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Inside Aliph</Eyebrow>
          <h2 className="h-xl">
            <span className="c-blue">A Portal For Every Team.</span>
            <br />
            One System Behind Them.
          </h2>
          <p className="pg-text pg-head__sub">
            Origination, management and collection each have their own portal, all run from one system administration.
          </p>
        </div>
        <div className="solutions__rows">
          {portals.map((p) => (
            <article key={p.id} id={p.id} className={`sol-row al-row ${p.reverse ? 'sol-row--reverse' : ''}`}>
              <div className={`sol-row__media al-row__media ${SCREENS[p.id] ? 'al-row__media--shot' : ''}`}>
                {!SCREENS[p.id] && <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />}
                <PortalScreen p={p} />
              </div>
              <div className="sol-row__panel">
                <div className="sol-row__copy">
                  <span className="sol-row__tag">{p.tag}</span>
                  <h3 className="sol-row__title">
                    <span>{p.title[0]}</span>
                    <span className="c-blue">{p.title[1]}</span>
                  </h3>
                  <p className="pg-text">{p.text}</p>
                  <Tags items={p.chips} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Mobile app */}
      <section className="section pg al-app" id="mobile-app">
        <div className="al-app__copy">
          <div className="pg-head">
            <Eyebrow dark>Mobile App</Eyebrow>
            <h2 className="h-xl">
              Your Customers.
              <br />
              In Their Hand.
            </h2>
            <p className="pg-text" style={{ maxWidth: '58rem' }}>
              Customers sign up, apply, track their application and see the next installment.
            </p>
          </div>
          <Tags dark items={['Sign Up', 'Apply', 'Track Application', 'Next Installment']} />
        </div>
        <div className="al-app__media">
          <AliphVideo />
        </div>
      </section>

      {/* 7. Finance types */}
      <section className="section section--gray pg pillars al-fin">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Finance Types</Eyebrow>
          <h2 className="h-xl">
            Finance Types.
            <br />
            <span className="c-blue">Tawarruq &amp; Murabaha.</span>
          </h2>
          <p className="pg-text pg-head__sub">Personal finance and customer finance, with Tawarruq and Murabaha.</p>
        </div>
        <ul className="pillars__grid al-fin__grid" data-stagger>
          {finance.map((f) => (
            <li key={f.title} className="pillar-card al-fin__card">
              <span className="al-fin__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d={ICONS[f.icon]} />
                </svg>
              </span>
              <div className="pillar-card__copy">
                <h3 className="pillar-card__title">{f.title}</h3>
                <p className="text">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. End of page */}
      <section className="section pg al-end">
        <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
        <div className="pg-head pg-head--center">
          <Eyebrow dark>Request a Demo</Eyebrow>
          <h2 className="h-xl">See Aliph With Your Own Process.</h2>
        </div>
        <Button href="#contact">Request a demo</Button>
      </section>
    </>
  )
}
