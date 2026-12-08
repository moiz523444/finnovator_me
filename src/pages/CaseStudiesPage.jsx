import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import CaseStudies from '../components/CaseStudies.jsx'
import Faq from '../components/Faq.jsx'
import { Eyebrow } from '../components/ui.jsx'

const img = import.meta.glob('../assets/img/{cases,about}/*', { eager: true, import: 'default' })
const c = (name) => img[`../assets/img/cases/${name}`]
const texture = img['../assets/img/about/blue-texture.png']

/* ---------- content ---------- */
const pillars = [
  { icon: 'pp-strategy.png', mod: 'strategy', title: 'Strategic Thinking', text: 'Understanding business challenges and defining clear digital strategies that establish the foundation for meaningful solutions.' },
  { icon: 'pp-badge.png', mod: 'badge', title: 'Creative Excellence', text: 'Designing intuitive, visually engaging, and user-focused experiences that connect businesses with their audiences.' },
  { icon: 'pp-chip.png', mod: 'chip', title: 'Technical Innovation', text: 'Building reliable, scalable, and high-performing digital products using modern technologies and development practices.' },
]

const filters = ['All Projects', 'Web Development', 'Mobile Apps', 'UI/UX Design', 'E-commerce', 'Software Solution', 'Business Automation']
const projects = [
  { img: 'pf-banking.jpg', cat: 'FinTech', title: 'Digital Banking Platform', text: 'A modern banking experience designed to simplify transactions, financial management, and everyday digital banking activities through an intuitive interface.', tags: ['Mobile App', 'UI/UX Design'], in: ['Mobile Apps', 'UI/UX Design'] },
  { img: 'pf-retail.jpg', cat: 'E-Commerce', title: 'Modern Retail Experience', text: 'A premium digital shopping experience designed to improve product discovery, simplify navigation, and create a seamless online purchasing journey.', tags: ['Web Development', 'E-Commerce'], in: ['Web Development', 'E-commerce'] },
  { img: 'pf-analytics.jpg', cat: 'SaaS Platform', title: 'Business Analytics Dashboard', text: 'An intuitive analytics platform designed to organize complex business information, visualize performance, and support informed decision-making through accessible digital tools.', tags: ['Dashboard Design', 'SaaS Development'], in: ['Software Solution', 'UI/UX Design'] },
  { img: 'pf-health.jpg', cat: 'Healthcare', title: 'Smart Healthcare Platform', text: 'A user-focused healthcare experience designed to simplify appointment management, and support efficient communication between patients and providers.', tags: ['Web Application', 'UI/UX Design'], in: ['Web Development', 'UI/UX Design'] },
  { img: 'pf-property.jpg', cat: 'Real Estate', title: 'Property Discovery Platform', text: 'A modern property experience designed to simplify listing discovery, enhance property presentation, and create a more intuitive journey for potential buyers.', tags: ['Web Design', 'Web Development'], in: ['Web Development', 'UI/UX Design'] },
  { img: 'pf-learning.jpg', cat: 'EdTech', title: 'Digital Learning Experience', text: 'An interactive learning platform designed to improve educational accessibility, organize learning resources, and create engaging digital experiences for modern learners.', tags: ['Mobile App', 'Product Design'], in: ['Mobile Apps', 'UI/UX Design'] },
  { img: 'pf-enterprise.jpg', cat: 'Enterprise Software', title: 'Enterprise Management System', text: 'A scalable management platform designed to simplify business operations, connect internal workflows, and provide greater visibility across organizational activities.', tags: ['Custom Software', 'Dashboard Design'], in: ['Software Solution'] },
  { img: 'pf-workflow.jpg', cat: 'Business Automation', title: 'Intelligent Workflow Platform', text: 'A smart digital solution designed to simplify repetitive processes, connect business systems, and support more efficient operational workflows through intelligent automation.', tags: ['Automation', 'System Integration'], in: ['Business Automation', 'Software Solution'] },
  { img: 'pf-brand.jpg', cat: 'Creative Digital', title: 'Brand & Digital Experience', text: 'A distinctive digital experience combining strategic branding, creative design, and modern web functionality to communicate a compelling and memorable brand identity.', tags: ['Brand Experience', 'Web Design'], in: ['UI/UX Design', 'Web Development'] },
]

const approach = [
  { size: 'wide', img: 'ap-lens.png', title: 'Business Understanding', text: 'We explore business objectives, market requirements, and user challenges to establish a clear direction for every digital project.' },
  { size: 'narrow', img: 'ap-chat.png', title: 'User-Centered Design', text: 'We create intuitive digital experiences that balance usability, visual excellence, and meaningful interactions across different devices.' },
  { size: 'narrow', img: 'ap-chip.png', title: 'Scalable Development', text: 'We build reliable digital products using modern technologies, structured architecture, and development practices that support future growth.' },
  { size: 'wide', img: 'ap-growth.png', title: 'Continuous Improvement', text: 'We refine digital experiences through testing, feedback, and performance optimization to support evolving business requirements.' },
]

const capabilities = [
  { icon: 'cap-web.png', title: 'Web Development', text: 'Responsive and high-performing websites designed to strengthen digital presence, improve usability, and support business growth.' },
  { icon: 'cap-mobile.png', title: 'Mobile App Development', text: 'Intuitive mobile applications that combine seamless functionality, engaging interfaces, and reliable cross-platform performance.' },
  { icon: 'cap-uiux.png', title: 'UI/UX Design', text: 'User-centered digital experiences designed to simplify interactions, improve accessibility, and create meaningful connections.' },
  { icon: 'cap-software.png', title: 'Custom Software', text: 'Scalable software solutions tailored to business requirements, operational challenges, and evolving technology needs.' },
  { icon: 'cap-ecommerce.png', title: 'E-Commerce Solutions', text: 'Modern digital commerce platforms designed to simplify shopping experiences, improve product discovery, and support online growth.' },
  { icon: 'cap-automation.png', title: 'Business Automation', text: 'Intelligent technology solutions that streamline workflows, reduce repetitive tasks, and support operational efficiency.' },
]

/* ---------- page ---------- */
export default function CaseStudiesPage() {
  const [filter, setFilter] = useState(filters[0])
  const shown = projects.filter((p) => filter === filters[0] || p.in.includes(filter))

  return (
    <>
      <PageHero
        title={['Ideas Transformed Into', 'Digital Experiences.']}
        text="Explore how strategic thinking, creative design, and advanced technology come together to create meaningful digital solutions. Discover our approach to transforming complex business challenges into intuitive, scalable, and high-performing digital experiences."
      />

      {/* 1. Designed with purpose */}
      <section className="section section--gray pg pillars">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Designed With Purpose</Eyebrow>
          <h2 className="h-xl">
            Every Project.
            <br />
            <span className="c-blue">A New Possibility.</span>
          </h2>
          <p className="text pillars__sub">
            Every digital project begins with a unique challenge and an opportunity to create something meaningful. We
            combine business understanding, user-centered design, and technical expertise to develop digital experiences
            that solve problems, improve performance, and support sustainable growth.
          </p>
        </div>
        <ul className="pillars__grid" data-stagger>
          {pillars.map((p) => (
            <li key={p.title} className="pillar-card">
              <span className={`pillar-card__icon pillar-card__icon--${p.mod}`}>
                <img src={c(p.icon)} alt="" loading="lazy" />
              </span>
              <div className="pillar-card__copy">
                <h3 className="pillar-card__title">{p.title}</h3>
                <p className="text">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Featured case studies */}
      <CaseStudies
        id="featured"
        className="cases--blue"
        head={
          <div className="pg-head cases__head">
            <Eyebrow dark>Featured Projects</Eyebrow>
            <h2 className="h-xl">
              Our Work.
              <br />
              Your Next Inspiration.
            </h2>
            <p className="text" style={{ maxWidth: '71.5rem' }}>
              Discover selected digital experiences that demonstrate our approach to innovation, creative problem-solving,
              and technology-driven business solutions. Each project reflects the connection between thoughtful design,
              functionality, and meaningful digital experiences.
            </p>
          </div>
        }
      />

      {/* 3. Portfolio grid (filterable) */}
      <section className="section section--gray pg portfolio" id="portfolio">
        <div className="portfolio__head">
          <div className="pg-head">
            <Eyebrow>Our Portfolio</Eyebrow>
            <h2 className="h-xl">
              Explore Our
              <br />
              <span className="c-blue">Digital Experiences.</span>
            </h2>
            <p className="text" style={{ maxWidth: '63rem' }}>
              Explore a diverse collection of digital product concepts, technology solutions, and creative experiences
              across different industries. Discover how strategy, design, and development can come together to address
              unique business challenges.
            </p>
          </div>
          <div className="portfolio__filters" role="tablist" aria-label="Filter projects by service">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`portfolio__filter ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <ul className="portfolio__grid">
          {shown.map((p) => (
            <li key={p.title} className="pf-card">
              <div className="pf-card__media">
                <img src={c(p.img)} alt={`${p.title} shown on a laptop and phone`} loading="lazy" />
              </div>
              <div className="pf-card__body">
                <div className="pf-card__copy">
                  <span className="pf-card__cat">{p.cat}</span>
                  <h3 className="pf-card__title">{p.title}</h3>
                  <p className="text">{p.text}</p>
                  <ul className="pf-card__tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <a href="#contact" className="pf-card__link">
                  View Project
                  <img src={c('pf-arrow.svg')} alt="" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Creative approach (bento) */}
      <section className="section pg approach">
        <div className="pg-head">
          <Eyebrow dark>Our Creative Approach</Eyebrow>
          <h2 className="h-xl">
            More Than Design.
            <br />
            Built With Purpose.
          </h2>
          <p className="text" style={{ maxWidth: '74.1rem' }}>
            Behind every digital experience is a thoughtful process that connects business objectives, user needs,
            creative thinking, and technical execution. Our approach focuses on creating solutions that are visually
            compelling, functionally reliable, and designed for meaningful business value.
          </p>
        </div>
        <div className="approach__grid">
          {[approach.slice(0, 2), approach.slice(2)].map((row, r) => (
            <div key={r} className={`approach__row ${r ? 'approach__row--flip' : ''}`} data-stagger>
              {row.map((a) => (
                <article key={a.title} className={`ap-card ap-card--${a.size}`}>
                  <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
                  <img className="ap-card__img" src={c(a.img)} alt="" loading="lazy" />
                  <div className="ap-card__copy">
                    <h3 className="ap-card__title">{a.title}</h3>
                    <p className="text">{a.text}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 5. Capabilities */}
      <section className="section section--gray pg capgrid">
        <div className="pg-head">
          <Eyebrow>Capabilities Behind Our Work</Eyebrow>
          <h2 className="h-xl">
            Different Challenges.
            <br />
            <span className="c-blue">Powerful Digital Solutions.</span>
          </h2>
          <p className="text" style={{ maxWidth: '71.4rem' }}>
            Our multidisciplinary expertise allows us to approach digital projects from different perspectives. By
            combining strategy, design, and development, we create adaptable solutions that address business
            requirements and support meaningful digital transformation.
          </p>
        </div>
        <ul className="capgrid__grid" data-stagger>
          {capabilities.map((k) => (
            <li key={k.title} className="pillar-card capgrid-card">
              <span className="pillar-card__icon">
                <img src={c(k.icon)} alt="" loading="lazy" />
              </span>
              <div className="pillar-card__copy">
                <h3 className="pillar-card__title">{k.title}</h3>
                <p className="text">{k.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. FAQ (same as home) */}
      <Faq />
    </>
  )
}
