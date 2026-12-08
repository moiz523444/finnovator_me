import PageHero from '../components/PageHero.jsx'
import Faq from '../components/Faq.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import phone from '../assets/svg/ic-phone.svg'
import mail from '../assets/svg/ic-mail.svg'
import locationIcon from '../assets/svg/ic-location.svg'
import whatsapp from '../assets/svg/ic-whatsapp.svg'

const img = import.meta.glob('../assets/img/{services,about}/*', { eager: true, import: 'default' })
const s = (name) => img[`../assets/img/services/${name}`]
const texture = img['../assets/img/about/blue-texture.png']
const darkGlow = img['../assets/img/about/diff-glow.svg']
const globe = img['../assets/img/about/globe.png']

const ADDRESS = 'Dubai Silicon Oasis DDP Building A1 Dubai, United Arab Emirates'
const WHATSAPP = 'https://wa.me/971564452061'

/* ---------- content ---------- */
const channels = [
  {
    icon: phone,
    title: 'Call Us',
    text: 'Speak directly with our team about your project, timeline, or any questions you have.',
    value: '+971 56 445 2061',
    cta: 'Call Now',
    href: 'tel:+971564452061',
  },
  {
    icon: whatsapp,
    title: 'WhatsApp',
    text: 'Prefer chatting? Send us a message on WhatsApp and get a quick, friendly response.',
    value: '+971 56 445 2061',
    cta: 'Start a Chat',
    href: WHATSAPP,
    external: true,
  },
  {
    icon: mail,
    title: 'Online',
    text: 'Visit our website to explore our work, services, and the latest from our team.',
    value: 'finnovators.me',
    cta: 'Visit Website',
    href: 'https://finnovators.me',
    external: true,
  },
  {
    icon: locationIcon,
    title: 'Visit Us',
    text: 'Meet us at our office in Dubai Silicon Oasis — we’d love to discuss your ideas in person.',
    value: 'Dubai Silicon Oasis, DDP Building A1',
    cta: 'Get Directions',
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
    external: true,
  },
]

// Draft copy (not in the Figma file) — adjust the promises (e.g. response time) to what the team actually offers.
const steps = [
  { icon: 'proc-lens.png', title: ['Share Your', 'Idea'], text: 'Fill in the form or reach out through any channel. Tell us about your business, goals, and the challenge you want to solve.' },
  { icon: 'proc-design.png', title: ['Discovery', 'Conversation'], text: 'Our team reviews your request and schedules a free consultation to understand your requirements in detail.' },
  { icon: 'proc-code.png', title: ['Tailored', 'Proposal'], text: 'We prepare a clear proposal with the recommended approach, scope, timeline, and investment for your project.' },
  { icon: 'proc-rocket.png', title: ['Project', 'Kick-off'], text: 'Once approved, we assemble your team, align on milestones, and start turning your vision into reality.' },
]

const faqs = [
  { q: 'How quickly will you respond to my message?', a: 'Our team reviews every enquiry and gets back to you as soon as possible — usually within one business day.' },
  { q: 'Is the first consultation free?', a: 'Yes. The initial discovery conversation is free and comes with no obligation. It helps us understand your goals and recommend the right approach.' },
  { q: 'What information should I include in my message?', a: 'A short overview of your business, what you want to build or improve, your ideal timeline, and any budget range helps us prepare a more useful first conversation.' },
  { q: 'Do you work with clients outside the UAE?', a: 'Absolutely. We collaborate with businesses across different markets and work smoothly with remote teams through online meetings and shared project tools.' },
  { q: 'Can we sign an NDA before sharing project details?', a: 'Of course. We are happy to sign a non-disclosure agreement before you share any confidential information about your idea or business.' },
]

const lines = (t) =>
  t.map((l, i) => (
    <span key={l}>
      {i > 0 && <br />}
      {l}
    </span>
  ))

/* ---------- page ---------- */
export default function ContactPage() {
  return (
    <>
      <PageHero
        title={['Let’s Talk About', 'Your Next Big Idea.']}
        text="Whether you have a clear project in mind or are just exploring possibilities, our team is ready to listen. Reach out and let’s discover how strategy, design, and technology can move your business forward."
        primary={{ label: 'Send a Message', href: '#contact' }}
        secondary={{ label: 'WhatsApp Us', href: WHATSAPP }}
      />

      {/* 1. Ways to reach us */}
      <section className="section section--gray pg reach">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Get in Touch</Eyebrow>
          <h2 className="h-xl">
            <span className="c-blue">Many Ways to Connect.</span>
            <br />
            One Team Ready to Help.
          </h2>
          <p className="pg-text pg-head__sub">
            Choose the channel that suits you best. However you reach out, you’ll speak with people who care about
            understanding your business and helping it grow.
          </p>
        </div>
        <ul className="reach__grid" data-stagger>
          {channels.map((c, i) => (
            <li key={c.title} className="cap-card reach-card">
              <div className="cap-card__top">
                <span className="reach-card__icon">
                  <img src={c.icon} alt="" />
                </span>
                <span className="cap-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="cap-card__title">{c.title}</h3>
              <p className="sq-text">{c.text}</p>
              <p className="reach-card__value">{c.value}</p>
              <a
                className="svc-item__link reach-card__link"
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {c.cta}
                <img src={s('arrow.svg')} alt="" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. What happens next */}
      <section className="section pg sprocess">
        <div className="svc-list__head">
          <div className="pg-head">
            <Eyebrow dark>What Happens Next</Eyebrow>
            <h2 className="h-xl">
              From First Message
              <br />
              to Project Kick-off.
            </h2>
            <p className="pg-text" style={{ maxWidth: '67.2rem' }}>
              Starting a project with Finnovator is simple and transparent. Here is what you can expect after you get in
              touch with our team.
            </p>
          </div>
          <Button href="#contact">Start Your Project</Button>
        </div>
        <ol className="sprocess__grid" data-stagger>
          {steps.map((p, i) => (
            <li key={p.title[0]} className="proc-card contact-step">
              <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
              <img className="proc-card__glow" src={darkGlow} alt="" aria-hidden="true" />
              <div className="proc-card__top">
                <img className="proc-card__icon" src={s(p.icon)} alt="" loading="lazy" />
                <span className="proc-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="proc-card__title">{lines(p.title)}</h3>
              <p className="sq-text">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Office */}
      <section className="section pg global">
        <div className="global__glow" aria-hidden="true" />
        <div className="global__copy pg-head">
          <Eyebrow dark>Our Office</Eyebrow>
          <h2 className="pg-h2">
            Based in Dubai.
            <br />
            <span className="grad-text">Working Worldwide.</span>
          </h2>
          <div className="global__text">
            <p className="pg-text">
              Our headquarters is located in Dubai Silicon Oasis, one of the region’s leading technology hubs. From
              here, we partner with businesses locally and around the world.
            </p>
          </div>
          <p className="global__quote">{ADDRESS}</p>
          <div className="office__actions">
            <Button href={channels[3].href} target="_blank" rel="noopener noreferrer">
              Get Directions
            </Button>
            <a className="office__phone" href="tel:+971564452061">
              +971 56 445 2061
            </a>
          </div>
        </div>
        <div className="global__media">
          <img src={globe} alt="Glass globe wrapped in glowing blue network connections" loading="lazy" />
        </div>
      </section>

      {/* 4. FAQ */}
      <Faq
        eyebrow="Before You Reach Out"
        items={faqs}
        sub="Quick answers to common questions about getting in touch, consultations, and starting a project with Finnovator."
      />
    </>
  )
}
