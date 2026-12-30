import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { Button, Eyebrow } from '../components/ui.jsx'

const img = import.meta.glob('../assets/img/about/*', { eager: true, import: 'default' })
const a = (name) => img[`../assets/img/about/${name}`]

/* ---------- content ---------- */
const expertise = [
  'Digital Innovation',
  'Creative Strategy',
  'Software Engineering',
  'Business Transformation',
  'Product Development',
  'Technology Consulting',
]

const purpose = [
  {
    title: 'Mission',
    icon: 'mission-target.png',
    text: 'To empower businesses with innovative, reliable, and scalable digital solutions that simplify operations, enhance experiences, and accelerate growth. We strive to deliver meaningful technology through strategic thinking, creative excellence, and a strong commitment to client success.',
    tag: 'Innovate. Empower. Transform.',
  },
  {
    title: 'Vision',
    icon: 'vision-eye.png',
    text: 'To become a trusted global technology partner recognized for driving digital innovation and creating lasting business impact. We envision a future where intelligent technology, exceptional design, and transformative ideas empower businesses to achieve their full potential.',
    tag: 'Imagine. Inspire. Lead.',
  },
]

const stats = [
  { n: 200, suffix: '+', label: 'Projects Delivered', area: 'a' },
  { n: 100, suffix: '%', label: 'Client Satisfaction', area: 'b' },
  { n: 80, suffix: '+', label: 'Happy Clients', area: 'c' },
  { n: 10, suffix: '+', label: 'Years of Experience', area: 'd' },
]

const values = [
  { icon: 'val-bulb.png', title: 'Innovation First', text: 'We embrace new ideas, emerging technologies, and creative approaches to solve complex challenges and create digital solutions that move businesses forward.' },
  { icon: 'val-diamond.png', title: 'Commitment to Quality', text: 'We prioritize excellence in every detail, ensuring our digital products meet high standards of functionality, performance, reliability, and user experience.' },
  { icon: 'val-target.png', title: 'Client-Centric Approach', text: 'We place our clients at the center of every decision, understanding their goals and delivering tailored solutions that create meaningful business value.' },
  { icon: 'val-shield.png', title: 'Trust & Transparency', text: 'We build lasting relationships through honest communication, clear processes, and accountability, ensuring confidence and clarity throughout every stage of collaboration.' },
  { icon: 'val-arrow.png', title: 'Continuous Growth', text: 'We believe in continuous learning, improvement, and adaptation, helping our team and clients stay prepared for an evolving digital landscape.' },
  { icon: 'val-rings.png', title: 'Collaborative Excellence', text: 'We combine diverse perspectives, technical expertise, and creative thinking to deliver exceptional solutions through teamwork, shared knowledge, and meaningful collaboration.' },
]

const difference = [
  { icon: 'diff-layers.png', title: ['Expertise', 'That Matters'], text: 'Our multidisciplinary team combines industry knowledge, technical expertise, and creative thinking to develop innovative digital solutions that address your business challenges and support long-term growth.' },
  { icon: 'diff-puzzle.png', title: ['Solutions Built', 'Around You'], text: 'Every business is unique, and so are our solutions. We tailor our strategies, designs, and technologies to your specific requirements, ensuring meaningful results aligned with your objectives.' },
  { icon: 'diff-cube.png', title: ['Future-Ready', 'Technology'], text: 'We leverage modern frameworks, emerging technologies, and scalable architectures to create reliable digital products that adapt to changing business needs and evolving market demands.' },
  { icon: 'diff-rings.png', title: ['Partnership', 'Beyond Delivery'], text: 'We believe successful projects begin with strong relationships. Through transparent communication, collaborative processes, and ongoing guidance, we support your business throughout its digital transformation journey.' },
]

const team = [
  { title: 'Leadership & Strategy', text: 'Driving business direction, strategic innovation, and meaningful partnerships.' },
  { title: 'Design & Creative', text: 'Creating intuitive experiences, compelling visuals, and impactful digital products.' },
  { title: 'Engineering & Development', text: 'Building scalable, secure, and high-performing software and digital solutions.' },
  { title: 'Growth & Operations', text: 'Connecting business opportunities, operational excellence, and sustainable growth.' },
]

const tech = [
  ['tech-react.svg', 'React.js', 'react'],
  ['tech-next.svg', 'Next.js'],
  ['tech-js.svg', 'JavaScript'],
  ['tech-ts.svg', 'TypeScript'],
  ['tech-node.svg', 'Node.js'],
  ['tech-python.svg', 'Python'],
  ['tech-mongo.svg', 'MongoDB'],
  ['tech-firebase.svg', 'Firebase'],
  ['tech-aws.svg', 'AWS'],
  ['tech-figma.svg', 'Figma'],
  ['tech-tailwind.svg', 'Tailwind CSS'],
  ['tech-flutter.svg', 'Flutter'],
]

const markets = ['United Arab Emirates', 'United Kingdom', 'United States']

const partners = [
  ['p-meridio.png', 'Meridio', 20.742],
  ['p-column.png', 'Column', 20.742],
  ['p-globalreader.png', 'GlobalReader', 20.356],
  ['p-shield.png', 'Shield Republic', 20.655],
  ['p-stakester.png', 'Stakester', 20.742],
  ['p-anaioc.png', 'Anaioc', 20.742],
  ['p-freshprep.png', 'Freshprep', 20.742],
  ['p-nymcard.png', 'NymCard', 20.742],
  ['p-artefy.png', 'Artefy', 20.742],
  ['p-stitch.png', 'Stitch', 20.742],
]

/* ---------- page ---------- */
export default function About() {
  return (
    <>
      <PageHero
        title={['Driven by Innovation,', 'Built for the Future.']}
        text="We are a forward-thinking technology company dedicated to transforming business challenges into innovative digital solutions. By combining strategic thinking, creative design, and advanced technology, we empower businesses to evolve, scale, and succeed."
      />

      {/* 1. Our identity */}
      <section className="section section--gray pg identity" id="identity">
        <div className="pg-head identity__head">
          <Eyebrow>Our Identity</Eyebrow>
          <h2 className="pg-h2">
            More Than Technology.
            <br />
            We&apos;re Your <span className="c-blue">Digital Partner.</span>
          </h2>
        </div>
        <div className="identity__media pg-media">
          <img src={a('identity.png')} alt="Two Finnovator specialists working at an illuminated display" loading="lazy" />
        </div>
        <div className="identity__copy">
          <div className="identity__text">
            <p className="pg-lead">
              At Finnovator, we believe technology is more than just a tool — it&apos;s a powerful foundation for business
              transformation.{' '}
              <span className="c-muted">
                We bring together creative thinkers, skilled developers, and technology specialists to build meaningful
                digital experiences that solve real-world challenges.
              </span>
            </p>
            <p className="pg-text">
              From ambitious startups to established enterprises, we work closely with businesses to understand their
              vision, identify opportunities, and deliver scalable solutions. Our expertise spans software development,
              web and mobile applications, UI/UX design, business automation, and digital transformation.
            </p>
            <p className="pg-text">
              With innovation at the heart of everything we do, we focus on building lasting partnerships and delivering
              technology that creates meaningful business value.
            </p>
          </div>
          <div className="identity__foot">
            <ul className="chips" data-stagger>
              {expertise.map((c) => (
                <li key={c} className="chip-pill">
                  {c}
                </li>
              ))}
            </ul>
            <Button href="/services">Discover Our Expertise</Button>
          </div>
        </div>
      </section>

      {/* 2. Journey */}
      <section className="section pg journey">
        <div className="journey__glow" aria-hidden="true" />
        <div className="journey__noise" aria-hidden="true" style={{ backgroundImage: `url(${a('journey-noise.png')})` }} />
        <div className="pg-head journey__head">
          <Eyebrow dark>The Finnovator Journey</Eyebrow>
          <h2 className="pg-h2">
            Built on Ideas.
            <br />
            Powered by <span className="grad-text">Possibilities.</span>
          </h2>
        </div>
        <div className="journey__grid">
          <figure className="journey__figure pg-media">
            <img src={a('journey-sculpture.png')} alt="Abstract sculpture of twisted chrome and clear glass lit by electric blue light" loading="lazy" />
            <figcaption>
              Transforming Ideas
              <br />
              Into Digital
              <br />
              Possibilities.
            </figcaption>
          </figure>
          <div className="journey__card">
            <img className="journey__card-glow" src={a('journey-glow.svg')} alt="" aria-hidden="true" />
            <p className="pg-lead">
              Finnovator is driven by a simple belief: businesses deserve technology that simplifies complexity and
              creates new possibilities. Our purpose is to bridge the gap between ambitious ideas and practical digital
              solutions through creativity, expertise, and innovation.
            </p>
            <div className="journey__card-foot">
              <p className="pg-text">
                We continuously explore emerging technologies, refine our approach, and develop solutions that address
                the evolving needs of modern businesses. Every challenge is an opportunity to think differently, create
                meaningful experiences, and deliver greater value.
              </p>
              <p className="pg-text">
                Our journey is focused on helping businesses move forward with confidence, turning today&apos;s
                challenges into tomorrow&apos;s opportunities.
              </p>
              <p className="pg-text journey__aliph">
                We also build our own products.{' '}
                <Link to="/aliph">Aliph is our loan system for finance companies. →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Purpose: mission & vision */}
      <section className="section section--gray pg purpose">
        <div className="pg-head pg-head--center">
          <Eyebrow>Our Purpose</Eyebrow>
          <h2 className="pg-h2">
            <span className="c-blue">A Clear Purpose.</span>
            <br />A Future Without Limits.
          </h2>
          <p className="pg-text pg-head__sub" style={{ maxWidth: '67.2rem' }}>
            Our mission and vision guide every decision, every innovation, and every solution we create. We are
            committed to building a smarter digital future where technology empowers businesses and unlocks new
            possibilities.
          </p>
        </div>
        <div className="purpose__cards" data-stagger>
          {purpose.map((p, i) => (
            <article key={p.title} className={`purpose-card ${i % 2 ? 'is-flipped' : ''}`}>
              <div className="tex" style={{ backgroundImage: `url(${a('blue-texture.png')})` }} aria-hidden="true" />
<div className="shade" aria-hidden="true" />
              <div className="purpose-card__top">
                <h3 className="purpose-card__title">
                  <span>Our</span>
                  <strong>{p.title}</strong>
                </h3>
                <img className="purpose-card__icon" src={a(p.icon)} alt="" loading="lazy" />
              </div>
              <p className="pg-text purpose-card__text">{p.text}</p>
              <div className="purpose-card__foot">
                <span>{p.tag}</span>
                <span className="purpose-card__num">{String(i + 1).padStart(2, '0')}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Impact */}
      <section className="section pg impact">
        <div className="impact__grid">
          <div className="impact__center">
            <div className="tex" style={{ backgroundImage: `url(${a('blue-texture.png')})` }} aria-hidden="true" />
<div className="shade" aria-hidden="true" />
            <span className="impact__logo" role="img" aria-label="Finnovator">
              <img src={a('f-mark.svg')} alt="" />
              <span aria-hidden="true">innovator</span>
            </span>
            <div className="impact__copy">
              <span className="impact__kicker">Our Impact</span>
              <h2 className="impact__title">
                Creating Impact.
                <br />
                Delivering Real Results.
              </h2>
              <p className="pg-text">
                Every project represents our commitment to innovation, quality, and meaningful business outcomes. Our
                impact reflects the trust, collaboration, and dedication behind every digital solution we deliver.
              </p>
            </div>
          </div>
          {stats.map((s) => (
            <div key={s.label} className={`impact-stat impact-stat--${s.area}`}>
              <div className="tex" style={{ backgroundImage: `url(${a('blue-texture.png')})` }} aria-hidden="true" />
<div className="shade" aria-hidden="true" />
              <strong data-count={s.n} data-suffix={s.suffix}>
                {s.n}
                {s.suffix}
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Values */}
      <section className="section section--gray pg values">
        <div className="pg-head pg-head--center">
          <Eyebrow>What Drives Us</Eyebrow>
          <h2 className="pg-h2">
            <span className="c-blue">The Principles Behind</span>
            <br />
            Everything We Build.
          </h2>
          <p className="pg-text pg-head__sub" style={{ maxWidth: '67.2rem' }}>
            Our values define who we are, how we work, and the experiences we create. They guide our commitment to
            innovation, excellence, collaboration, and building meaningful relationships with every business we serve.
          </p>
        </div>
        <ul className="values__grid" data-stagger>
          {values.map((v, i) => (
            <li key={v.title} className="value-card">
              <div className="value-card__top">
                <img src={a(v.icon)} alt="" loading="lazy" />
                <span className="pg-num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="value-card__title">{v.title}</h3>
              <p className="pg-text">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Difference */}
      <section className="section pg difference">
        <div className="difference__head">
          <div className="pg-head">
            <Eyebrow dark>The Finnovator Difference</Eyebrow>
            <h2 className="pg-h2">
              Different by Approach.
              <br />
              Better by Design.
            </h2>
            <p className="pg-text" style={{ maxWidth: '67.2rem' }}>
              We go beyond traditional technology services by combining business understanding, creative expertise, and
              technical innovation. Our approach focuses on delivering practical, scalable, and future-ready solutions
              that create lasting value for your business.
            </p>
          </div>
          <Button href="/services">Explore Our Services</Button>
        </div>
        <ul className="difference__cards" data-stagger>
          {difference.map((d, i) => (
            <li key={d.title[0]} className={`diff-card ${i % 2 ? 'is-flipped' : ''}`}>
              <div className="tex" style={{ backgroundImage: `url(${a('blue-texture.png')})` }} aria-hidden="true" />
<div className="shade" aria-hidden="true" />
              <img className="diff-card__glow" src={a('diff-glow.svg')} alt="" aria-hidden="true" />
              <img className="diff-card__icon" src={a(d.icon)} alt="" loading="lazy" />
              <div className="diff-card__body">
                <h3 className="diff-card__title">
                  {d.title[0]}
                  <br />
                  {d.title[1]}
                </h3>
                <p className="pg-text">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Team */}
      <section className="section section--gray pg team">
        <div className="team__head">
          <div className="pg-head">
            <Eyebrow>The People Behind Finnovator</Eyebrow>
            <h2 className="pg-h2">
              Creative Minds.
              <br />
              Exceptional <span className="c-blue">Expertise.</span>
            </h2>
          </div>
          <p className="pg-text team__sub">
            Behind every successful digital solution is a team of passionate individuals who believe in the power of
            innovation. Our designers, developers, strategists, and technology specialists work together to transform
            complex challenges into meaningful digital experiences.
          </p>
        </div>
        <ul className="team__cards" data-stagger>
          {team.map((t, i) => (
            <li key={t.title} className="team-card">
              <div className={`team-card__portrait ${i % 2 ? 'is-flipped' : ''}`}>
                <div className="tex" style={{ backgroundImage: `url(${a('blue-texture.png')})` }} aria-hidden="true" />
<div className="shade" aria-hidden="true" />
                <span className="team-card__avatar">
                  <img src={a('ic-user.svg')} alt="" />
                </span>
                <span className="team-card__ph">Portrait Placeholder</span>
              </div>
              <div className="team-card__body">
                <h3 className="team-card__title">{t.title}</h3>
                <p className="pg-text">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Technology */}
      <section className="section section--gray pg tech">
        <div className="pg-head pg-head--center">
          <Eyebrow>Powered by Technology</Eyebrow>
          <h2 className="pg-h2">
            <span className="c-blue">Modern Technology.</span>
            <br />
            Limitless Possibilities.
          </h2>
          <p className="pg-text pg-head__sub" style={{ maxWidth: '73.6rem' }}>
            We combine modern development frameworks, advanced digital tools, and innovative technologies to build
            secure, scalable, and high-performing solutions. Our technology expertise enables businesses to adapt faster,
            operate smarter, and stay ahead in an evolving digital world.
          </p>
        </div>
        <ul className="tech__grid" data-stagger>
          {tech.map(([file, name, mod]) => (
            <li key={name} className="tech-tile">
              <span className={`tech-tile__icon ${mod ? `tech-tile__icon--${mod}` : ''}`}>
                <img src={a(file)} alt="" loading="lazy" />
              </span>
              <span className="tech-tile__name">{name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Global */}
      <section className="section pg global">
        <div className="global__glow" aria-hidden="true" />
        <div className="global__copy pg-head">
          <Eyebrow dark>Connecting Businesses Worldwide</Eyebrow>
          <h2 className="pg-h2">
            Global Thinking.
            <br />
            <span className="grad-text">Meaningful Connections.</span>
          </h2>
          <div className="global__text">
            <p className="pg-text">
              Innovation knows no boundaries. At Finnovator, we embrace a global mindset, combining diverse
              perspectives, modern technologies, and industry insights to deliver digital solutions for businesses
              across different markets.
            </p>
            <p className="pg-text">
              Our flexible and collaborative approach allows us to understand unique business environments, adapt to
              evolving requirements, and create solutions that deliver meaningful value regardless of geographical
              boundaries.
            </p>
          </div>
          <p className="global__quote">Local Understanding. Global Innovation.</p>
          <div className="global__markets">
            <span className="pg-label">Markets we serve</span>
            <ul className="chips" data-stagger>
              {markets.map((m) => (
                <li key={m} className="chip-pill chip-pill--dark">
                  <i aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="global__media">
          <img src={a('globe.png')} alt="Glass globe wrapped in glowing blue network connections" loading="lazy" />
        </div>
      </section>

      {/* 10. Partners */}
      <section className="section section--gray pg trust">
        <div className="pg-head pg-head--center">
          <Eyebrow>Built on Trust</Eyebrow>
          <h2 className="pg-h2">
            <span className="c-blue">Stronger Together.</span>
            <br />
            Growing Through
            <br />
            Partnerships.
          </h2>
          <p className="pg-text pg-head__sub" style={{ maxWidth: '73.6rem' }}>
            We believe meaningful partnerships are the foundation of lasting success. By working closely with
            businesses, industry professionals, and technology partners, we create innovative solutions that strengthen
            relationships, unlock opportunities, and support shared growth.
          </p>
        </div>
        <ul className="trust__grid" data-stagger>
          {partners.map(([file, name, w]) => (
            <li key={name}>
              <img src={a(file)} alt={name} loading="lazy" style={{ width: `${w}rem` }} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
