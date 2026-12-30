import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import CaseStudies from '../components/CaseStudies.jsx'
import Faq from '../components/Faq.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'
import logoNav from '../assets/svg/logo-nav.svg'

const img = import.meta.glob('../assets/img/{services,about}/*', { eager: true, import: 'default' })
const s = (name) => img[`../assets/img/services/${name}`]
const texture = img['../assets/img/about/blue-texture.png']
const darkGlow = img['../assets/img/about/diff-glow.svg']
const blueGlow = img['../assets/img/services/val-glow.svg']

/* ---------- content ---------- */
const capabilities = [
  { icon: 'cap-compass.png', title: 'Digital Strategy', text: 'Transform business objectives into actionable technology strategies that create direction, clarity, and opportunities for sustainable growth.' },
  { icon: 'cap-brush.png', title: 'Creative Design', text: 'Create intuitive, engaging, and visually compelling digital experiences that connect businesses with their audiences.' },
  { icon: 'cap-code.png', title: 'Software Engineering', text: 'Develop reliable, secure, and scalable digital products using modern frameworks, technologies, and development practices.' },
  { icon: 'cap-bulb.png', title: 'Business Innovation', text: 'Improve business performance through intelligent automation, digital transformation, and technology-driven operational improvements.' },
]

const services = [
  { tag: 'Strategy', title: 'Digital Transformation', img: 'svc-transform.png', corner: 'a', text: 'Modernize your business with innovative digital strategies and scalable technology solutions that streamline operations, enhance customer experiences, and create new opportunities for sustainable growth.', chips: ['Digital Strategy', 'Process Optimization', 'System Integration', 'Technology Consulting'] },
  { tag: 'Web', title: 'Web Development', img: 'svc-web.png', corner: 'b', text: 'Build responsive, secure, and high-performing websites tailored to your business objectives. We create seamless digital experiences that strengthen your online presence and support meaningful customer engagement.', chips: ['Custom Websites', 'Web Applications', 'E-Commerce', 'CMS Development'] },
  { tag: 'Mobile', title: 'Mobile App Development', img: 'svc-mobile.png', corner: 'c', text: 'Transform innovative ideas into intuitive mobile applications that deliver seamless functionality, engaging experiences, and reliable performance across platforms while supporting your evolving business requirements.', chips: ['iOS Development', 'Android Development', 'Cross-Platform Apps', 'Mobile Solutions'] },
  { tag: 'Design', title: 'UI/UX Design', img: 'svc-uiux.png', corner: 'a', text: 'Create meaningful digital experiences through user-centered research, strategic design, and intuitive interfaces. We combine functionality and visual excellence to make digital products engaging, accessible, and easy to use.', chips: ['User Research', 'Interface Design', 'Prototyping', 'Design Systems'] },
  { tag: 'Software', title: 'Custom Software Development', img: 'svc-software.png', corner: 'b', text: 'Develop secure, scalable, and reliable software solutions tailored to your unique business requirements. We build intelligent digital systems that improve productivity, simplify workflows, and support operational growth.', chips: ['Enterprise Software', 'SaaS Development', 'API Development', 'Custom Platforms'] },
  { tag: 'Automation', title: 'Business Automation', img: 'svc-automation.png', corner: 'c', text: 'Simplify complex operations with intelligent automation solutions that reduce repetitive tasks, improve workflow efficiency, and connect business systems for more productive and scalable operations.', chips: ['Workflow Automation', 'System Integration', 'AI Solutions', 'Process Automation'] },
  { tag: 'Lending', title: 'Lending & Finance Systems', img: 'ind-fintech.png', corner: 'a', text: 'Loan origination, loan management, loan collection and customer apps. Our own product, Aliph, runs the full loan lifecycle.', chips: ['Loan Origination', 'Loan Management', 'Loan Collection', 'Customer Apps'], href: '/aliph', link: 'Explore Aliph' },
]
const corners = { a: ['corner-a.svg', 'corner-mask-a.svg'], b: ['corner-b.svg', 'corner-mask-b.svg'], c: ['corner-c.svg', 'corner-mask-b.svg'] }

const solutions = [
  { tag: 'Product Innovation', title: ['From Ideas to', 'Powerful Digital', 'Products.'], blueFrom: 1, img: 'sol-product.png', imgAlt: 'Desktop, tablet and smartphone showing one consistent product interface', text: 'We transform ambitious ideas into scalable digital products through strategic planning, user-centered design, and advanced development. From early-stage concepts to fully functional platforms, our team focuses on creating reliable solutions that deliver meaningful experiences and support long-term business growth.', chips: ['Product Strategy', 'MVP Development', 'UI/UX Design', 'Product Engineering'], cta: 'Explore Product Solutions' },
  { tag: 'Enterprise Solutions', title: ['Smarter Systems.', 'Stronger Businesses.'], blueFrom: 1, img: 'sol-enterprise.png', imgAlt: 'Enterprise analytics dashboards in a glass office lit in electric blue', text: 'We help businesses modernize their technology infrastructure through custom software, integrated systems, and scalable digital solutions. Our approach focuses on improving operational efficiency, simplifying complex processes, and building reliable technology foundations that support evolving enterprise requirements.', chips: ['Enterprise Software', 'Cloud Solutions', 'API Integration', 'System Modernization'], cta: 'Explore Enterprise Solutions', reverse: true },
  { tag: 'Business Automation', title: ['Less Complexity.', 'More Possibilities.'], blueFrom: 1, img: 'sol-automation.png', imgAlt: 'Robotic arm and interconnected glass system modules glowing electric blue', text: 'We develop intelligent automation solutions that simplify repetitive workflows, connect business systems, and improve operational productivity. By combining modern technologies with practical business strategies, we help organizations reduce manual effort and focus on activities that create meaningful value.', chips: ['AI Integration', 'Workflow Automation', 'Process Optimization', 'Smart Systems'], cta: 'Explore Automation Solutions' },
]

const valueCards = [
  { icon: 'val-speed.png', title: 'Greater Efficiency', text: 'Streamline business operations, simplify complex workflows, and reduce unnecessary manual effort through intelligent digital solutions.', area: 'a' },
  { icon: 'val-connection.png', title: 'Better Experiences', text: 'Create intuitive, engaging, and accessible digital experiences that strengthen customer relationships and improve user satisfaction.', area: 'b' },
  { icon: 'val-growth.png', title: 'Scalable Growth', text: 'Build flexible technology foundations that adapt to evolving business requirements and support future expansion.', area: 'c' },
  { icon: 'val-chip.png', title: ['Improved', 'Performance'], text: 'Enhance digital product functionality, reliability, and responsiveness through modern technologies and optimized development practices.', area: 'd' },
  { icon: 'val-chart.png', title: 'Smarter Decisions', text: 'Connect business systems and meaningful insights to support informed decisions and more effective operational strategies.', area: 'e' },
  { icon: 'val-infinity.png', title: 'Long-Term Value', text: 'Invest in reliable, adaptable digital solutions designed to support business objectives and create lasting impact.', area: 'f' },
]

const industries = [
  { img: 'ind-fintech.png', title: 'FinTech & Banking', alt: 'Hand holding a smartphone with a banking app next to a payment card', text: 'Secure and intuitive digital solutions designed to simplify financial experiences, improve accessibility, and support modern financial services.', aliph: true },
  { img: 'ind-retail.png', title: 'Retail & E-Commerce', alt: 'Shopping bags and a parcel beside a laptop showing an online store', text: 'Scalable digital commerce experiences that improve customer journeys, streamline operations, and support online business growth.' },
  { img: 'ind-health.png', title: 'Healthcare & Wellness', alt: 'Doctor holding a tablet with a health dashboard', text: 'User-friendly digital platforms designed to improve accessibility, simplify workflows, and support better healthcare experiences.' },
  { img: 'ind-education.png', title: 'Education & E-Learning', alt: 'Student with headphones following an online course', text: 'Interactive digital solutions that enhance learning experiences, improve accessibility, and support modern educational environments.' },
  { img: 'ind-realestate.png', title: 'Real Estate & Property', alt: 'Modern glass residential tower and villa at blue hour', text: 'Innovative digital platforms that simplify property discovery, strengthen customer engagement, and support efficient business operations.' },
  { img: 'ind-startups.png', title: 'Startups & Enterprises', alt: 'Team planning a product roadmap on a large display', text: 'Flexible technology solutions that help emerging businesses launch successfully and established organizations adapt, innovate, and scale.' },
]

const process = [
  { icon: 'proc-lens.png', title: ['Discover &', 'Understand'], text: 'We begin by understanding your business objectives, target audience, and unique challenges. Through research and strategic discussions, we identify opportunities and establish a clear direction for your digital solution.', chips: ['Research', 'Discovery', 'Business Analysis'] },
  { icon: 'proc-design.png', title: ['Strategize', '& Design'], text: 'We transform insights into actionable strategies and intuitive digital experiences. Our team focuses on user-centered design, seamless functionality, and creative solutions aligned with your business objectives.', chips: ['Strategy', 'Wireframing', 'Prototyping'] },
  { icon: 'proc-code.png', title: ['Develop &', 'Implement'], text: 'We bring your vision to life using modern technologies, scalable architecture, and development best practices. Our focus is on building secure, reliable, and high-performing digital products.', chips: ['Development', 'Integration', 'Engineering'] },
  { icon: 'proc-rocket.png', title: ['Test, Launch', '& Optimize'], text: 'We carefully test, refine, and optimize every solution before deployment. After launch, we focus on performance improvements and ongoing support to help your digital product evolve.', chips: ['Quality Assurance', 'Deployment', 'Optimization'] },
]

const techFilters = ['All', 'Frontend', 'Backend', 'Mobile', 'Database & Cloud', 'Design & Prototyping']
const techs = [
  ['t-react.svg', 'React.js', 'Frontend', 'react'],
  ['t-next.svg', 'Next.js', 'Frontend'],
  ['t-js.svg', 'JavaScript', 'Frontend'],
  ['t-ts.svg', 'TypeScript', 'Frontend'],
  ['t-tailwind.svg', 'Tailwind CSS', 'Frontend'],
  ['t-node.svg', 'Node.js', 'Backend'],
  ['t-python.svg', 'Python', 'Backend'],
  ['t-php.svg', 'PHP', 'Backend'],
  ['t-laravel.svg', 'Laravel', 'Backend'],
  ['t-flutter.svg', 'Flutter', 'Mobile'],
  ['t-reactnative.svg', 'React Native', 'Mobile'],
  ['t-mongo.svg', 'MongoDB', 'Database & Cloud'],
  ['t-firebase.svg', 'Firebase', 'Database & Cloud'],
  ['t-mysql.svg', 'MySQL', 'Database & Cloud'],
  ['t-aws.svg', 'AWS', 'Database & Cloud'],
  ['t-figma.svg', 'Figma', 'Design & Prototyping'],
  ['t-adobecc.svg', 'Adobe Creative Cloud', 'Design & Prototyping'],
]

const reasons = [
  { icon: 'dif-puzzle.png', title: 'Tailored Solutions', text: 'Every business has unique requirements. We develop customized digital solutions that align with your objectives, address your challenges, and support your evolving needs.' },
  { icon: 'dif-star.png', title: 'Experienced Specialists', text: 'Our multidisciplinary approach brings together creative designers, skilled developers, and technology specialists to deliver thoughtful, reliable, and high-performing digital experiences.' },
  { icon: 'dif-shield.png', title: ['Quality-Driven', 'Development'], text: 'We prioritize functionality, performance, security, and usability throughout every stage of development to create digital products built for lasting value.' },
  { icon: 'dif-rings.png', title: 'Collaborative Partnership', text: 'We believe successful digital projects begin with strong communication, shared understanding, and transparent collaboration throughout the entire development journey.' },
]

// Only the first answer is written in the Figma file; the others are draft copy — replace with final answers.
const faqs = [
  { q: 'What digital services does Finnovator provide?', a: 'Finnovator offers digital transformation, web development, mobile app development, UI/UX design, custom software development, and business automation solutions tailored to different business requirements.' },
  { q: 'Do you develop custom software solutions?', a: 'Yes. We design and build custom software around your workflows — from internal tools and enterprise platforms to SaaS products and API integrations.' },
  { q: 'How much does a digital development project cost?', a: 'Cost depends on scope, features, and timeline. After a short discovery call we share a clear proposal with a fixed estimate or phased budget, so there are no surprises.' },
  { q: 'How long does it take to complete a project?', a: 'A focused website can take a few weeks, while larger platforms and custom software are delivered in planned phases. We agree on a schedule before work begins.' },
  { q: 'Can you improve an existing website or application?', a: 'Absolutely. We audit what you have, then improve design, performance, security, and features — or modernize the platform step by step without disrupting your business.' },
  { q: 'Do you provide support after project delivery?', a: 'Yes. We offer ongoing maintenance, monitoring, updates, and improvements to keep your product secure, fast, and growing with your business.' },
  { q: 'How can I start a project with Finnovator?', a: "Share your idea through the contact form below or give us a call. We'll schedule a free consultation to understand your goals and recommend the best way forward." },
]

/* ---------- small pieces ---------- */
function Tags({ items, dark = false }) {
  return (
    <ul className={`sq-tags ${dark ? 'sq-tags--dark' : ''}`}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

const lines = (t) =>
  Array.isArray(t)
    ? t.map((l, i) => (
        <span key={l}>
          {i > 0 && <br />}
          {l}
        </span>
      ))
    : t

/* ---------- page ---------- */
export default function ServicesPage() {
  const [filter, setFilter] = useState('All')
  const shown = techs.filter((t) => filter === 'All' || t[2] === filter)

  return (
    <>
      <PageHero
        title={['Smart Technology.', 'Powerful Digital Solutions.']}
        text="We transform business challenges into innovative digital solutions through strategic thinking, creative design, and advanced technology. From custom software and web development to intelligent automation, we build scalable experiences that empower businesses to grow and succeed."
        primary={{ label: 'Our Services', href: '#our-services' }}
      />

      {/* 1. What we do */}
      <section className="section section--gray pg caps">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="h-xl">
            <span className="c-blue">Everything Digital.</span>
            <br />
            One Technology Partner.
          </h2>
          <p className="pg-text pg-head__sub">
            We bring strategy, design, development, and technology together to deliver comprehensive digital solutions.
            Our capabilities are designed to simplify complex challenges, improve business performance, and create
            meaningful experiences across every stage of your digital journey.
          </p>
        </div>
        <ul className="caps__grid" data-stagger>
          {capabilities.map((c, i) => (
            <li key={c.title} className="cap-card">
              <div className="cap-card__top">
                <span className="cap-card__icon">
                  <img src={s(c.icon)} alt="" loading="lazy" />
                </span>
                <span className="cap-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="cap-card__title">{c.title}</h3>
              <p className="sq-text">{c.text}</p>
              <i className="cap-card__bar" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Our expertise (service cards) */}
      <section className="section pg svc-list" id="our-services">
        <div className="svc-list__head">
          <div className="pg-head">
            <Eyebrow dark>Our Expertise</Eyebrow>
            <h2 className="h-xl">
              Digital Solutions Built
              <br />
              Around Your Business.
            </h2>
            <p className="pg-text" style={{ maxWidth: '67.2rem' }}>
              Discover a comprehensive range of technology services designed to transform ideas into impactful digital
              experiences. We combine innovation, technical expertise, and business understanding to deliver solutions
              that support efficiency, performance, and long-term growth.
            </p>
          </div>
          <Button href="#contact">Discuss Your Project</Button>
        </div>
        <ul className="svc-list__grid" data-stagger>
          {services.map((v, i) => (
            <li key={v.title} className="svc-item">
              <div className="svc-item__top">
                <span className="svc-item__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc-item__tag">{v.tag}</span>
              </div>
              <h3 className="svc-item__title">{v.title}</h3>
              <p className="sq-text">{v.text}</p>
              <Tags items={v.chips} />
              <div className="svc-item__media">
                <img src={s(v.img)} alt="" loading="lazy" />
              </div>
              {v.href ? (
                <Link to={v.href} className="svc-item__link">
                  {v.link}
                  <img src={s('arrow.svg')} alt="" />
                </Link>
              ) : (
                <a href="#contact" className="svc-item__link">
                  Explore Service
                  <img src={s('arrow.svg')} alt="" />
                </a>
              )}
              <span className="svc-item__corner" aria-hidden="true">
                <img className="svc-item__corner-a" src={s(corners[v.corner][0])} alt="" />
                <img className="svc-item__corner-b" src={s(corners[v.corner][1])} alt="" />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Solutions */}
      <section className="section section--gray pg solutions">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Solutions That Make a Difference</Eyebrow>
          <h2 className="h-xl">
            <span className="c-blue">Built for Today.</span>
            <br />
            Ready for Tomorrow.
          </h2>
          <p className="pg-text pg-head__sub">
            Our solutions combine modern technology, thoughtful design, and strategic execution to help businesses
            overcome challenges, improve performance, and adapt confidently to an evolving digital landscape.
          </p>
        </div>
        <div className="solutions__rows">
          {solutions.map((r) => (
            <article key={r.tag} className={`sol-row ${r.reverse ? 'sol-row--reverse' : ''}`}>
              <div className="sol-row__media pg-media">
                <img src={s(r.img)} alt={r.imgAlt} loading="lazy" />
              </div>
              <div className="sol-row__panel">
                <div className="sol-row__copy">
                  <span className="sol-row__tag">{r.tag}</span>
                  <h3 className="sol-row__title">
                    {r.title.map((l, i) => (
                      <span key={l} className={i >= r.blueFrom ? 'c-blue' : ''}>
                        {l}
                      </span>
                    ))}
                  </h3>
                  <p className="pg-text">{r.text}</p>
                  <Tags items={r.chips} />
                  <Button href="#contact">{r.cta}</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Value we deliver */}
      <section className="section pg value">
        <div className="value__grid">
          <div className="value__center">
            <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
            <span className="value__arc" aria-hidden="true" />
            <div className="shade" aria-hidden="true" />
            <img className="value__logo" src={logoNav} alt="Finnovator" loading="lazy" />
            <div className="value__copy">
              <Eyebrow dark>The Value We Deliver</Eyebrow>
              <h2 className="h-xl">
                Technology That
                <br />
                Moves
                <br />
                Your Business
                <br />
                Forward.
              </h2>
              <p className="pg-text">
                We go beyond delivering digital products. Our solutions are designed to create meaningful business value
                by improving efficiency, enhancing experiences, and building scalable foundations for sustainable growth.
              </p>
            </div>
          </div>
          {valueCards.map((v) => (
            <div key={v.area} className={`sval-card sval-card--${v.area}`}>
              <img className="sval-card__glow" src={blueGlow} alt="" aria-hidden="true" />
              <img className="sval-card__icon" src={s(v.icon)} alt="" loading="lazy" />
              <div className="sval-card__body">
                <h3 className="sval-card__h">{lines(v.title)}</h3>
                <p className="sq-text">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Industries */}
      <section className="section section--gray pg industries">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Industry Solutions</Eyebrow>
          <h2 className="h-xl">
            Different Industries.
            <br />
            <span className="c-blue">One Innovative Approach.</span>
          </h2>
          <p className="pg-text pg-head__sub">
            Every industry faces unique challenges. We develop adaptable digital solutions that address specific
            business requirements, improve operational capabilities, and support meaningful transformation across
            different markets.
          </p>
        </div>
        <ul className="industries__grid" data-stagger>
          {industries.map((d, i) => (
            <li key={d.title} className="ind-card">
              <div className="ind-card__media">
                <img src={s(d.img)} alt={d.alt} loading="lazy" />
                <span className="ind-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="ind-card__title">{d.title}</h3>
              <p className="sq-text">{d.text}</p>
              {d.aliph && (
                <Link to="/aliph" className="ind-card__aliph">
                  We also build our own products. Aliph is our loan system for finance companies. →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Process */}
      <section className="section pg sprocess">
        <div className="svc-list__head">
          <div className="pg-head">
            <Eyebrow dark>How We Work</Eyebrow>
            <h2 className="h-xl">
              A Smarter Process.
              <br />
              Better Digital Outcomes.
            </h2>
            <p className="pg-text" style={{ maxWidth: '67.2rem' }}>
              Our structured approach combines strategic discovery, thoughtful design, advanced development, and
              continuous optimization to transform business ideas into reliable, scalable, and meaningful digital
              solutions.
            </p>
          </div>
          <Button href="/#process">Explore Our Process</Button>
        </div>
        <ol className="sprocess__grid" data-stagger>
          {process.map((p, i) => (
            <li key={p.title[0]} className="proc-card">
              <div className="tex" style={{ backgroundImage: `url(${texture})` }} aria-hidden="true" />
              <img className="proc-card__glow" src={darkGlow} alt="" aria-hidden="true" />
              <div className="proc-card__top">
                <img className="proc-card__icon" src={s(p.icon)} alt="" loading="lazy" />
                <span className="proc-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="proc-card__title">{lines(p.title)}</h3>
              <p className="sq-text">{p.text}</p>
              <Tags items={p.chips} dark />
            </li>
          ))}
        </ol>
      </section>

      {/* 7. Technologies (filterable) */}
      <section className="section section--gray pg stack">
        <div className="pg-head pg-head--center svc-head">
          <Eyebrow>Powered by Technology</Eyebrow>
          <h2 className="h-xl">
            Building with the
            <br />
            <span className="c-blue">Best Technologies.</span>
          </h2>
          <p className="pg-text pg-head__sub">
            We leverage modern frameworks, advanced development tools, and scalable technologies to create reliable
            digital solutions. Our technical expertise helps businesses build high-performing products that adapt to
            evolving requirements and future opportunities.
          </p>
        </div>
        <div className="stack__filters" role="tablist" aria-label="Filter technologies by category">
          {techFilters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={`stack__filter ${filter === f ? 'is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <ul className="stack__grid">
          {shown.map(([file, name, cat, mod]) => (
            <li key={name} className="stack-tile">
              <span className={`tech-tile__icon stack-tile__icon ${mod ? `tech-tile__icon--${mod}` : ''}`}>
                <img src={s(file)} alt="" loading="lazy" />
              </span>
              <span className="stack-tile__name">{name}</span>
              <span className="stack-tile__cat">{cat}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Difference */}
      <section className="section pg sdiff">
        <span className="sdiff__blob sdiff__blob--1" aria-hidden="true" />
        <span className="sdiff__blob sdiff__blob--2" aria-hidden="true" />
        <div className="sdiff__head">
          <div className="pg-head">
            <Eyebrow dark>The Finnovator Difference</Eyebrow>
            <h2 className="h-xl">
              Your Vision.
              <br />
              Our Technology.
              <br />
              <span className="sdiff__grad">Shared Success.</span>
            </h2>
          </div>
          <p className="pg-text sdiff__sub">
            We combine business understanding, creative thinking, and technical expertise to deliver digital solutions
            that make a meaningful difference. Our collaborative approach focuses on quality, scalability, transparency,
            and long-term business value.
          </p>
        </div>
        <ul className="sdiff__cards" data-stagger>
          {reasons.map((r) => (
            <li key={r.icon} className="sdiff-card">
              <img className="sdiff-card__icon" src={s(r.icon)} alt="" loading="lazy" />
              <h3 className="sdiff-card__title">{lines(r.title)}</h3>
              <p className="sq-text">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Selected work */}
      <CaseStudies
        id="selected-work"
        head={
          <div className="svc-list__head cases__head">
            <div className="pg-head">
              <Eyebrow>Our Selected Work</Eyebrow>
              <h2 className="h-xl">
                Ideas Transformed Into
                <br />
                <span className="c-blue">Digital Experiences.</span>
              </h2>
              <p className="pg-text" style={{ maxWidth: '64rem' }}>
                Explore digital experiences that demonstrate the connection between strategic thinking, creative design,
                and modern technology. Discover how thoughtful digital solutions can address business challenges and
                create meaningful value.
              </p>
            </div>
            <Button href="/case-studies">Explore All Projects</Button>
          </div>
        }
      />

      {/* 10. FAQ */}
      <Faq
        eyebrow="Have Questions?"
        items={faqs}
        sub="Find answers to common questions about our technology services, development process, project timelines, and digital solutions."
      />
    </>
  )
}
