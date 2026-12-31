// Home: "Meet Aliph" band after "What We Do", with the Aliph app video; links to /aliph.
import { Button } from './ui.jsx'
import AliphVideo from './AliphVideo.jsx'
import { AliphMark } from './AliphCta.jsx'

const parts = ['Origination', 'Management', 'Collection', 'Mobile app']

export default function AliphIntro() {
  return (
    <section className="section al-intro" id="aliph">
      <div className="al-intro__card">
        <div className="al-intro__copy">
          <span className="eyebrow eyebrow--dark">
            <i aria-hidden="true" />
            Our Own Product
          </span>
          <h2 className="h-xl al-intro__title">
            <AliphMark light className="al-intro__mark" />
            Meet Aliph.
          </h2>
          <p className="text al-intro__text">
            One system for the whole loan lifecycle: origination, management and collection, plus a mobile app for your
            customers.
          </p>
          <ul className="chips">
            {parts.map((p) => (
              <li key={p} className="chip-pill chip-pill--dark">
                <i aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="hero__actions">
            <Button href="/aliph">Explore Aliph</Button>
            <Button href="/aliph#contact" variant="glass">
              Request a demo
            </Button>
          </div>
        </div>
        <div className="al-intro__media" data-cursor="Aliph">
          <AliphVideo src="/videos/aliph-system.mp4" className="al-video--system" label="Aliph system video" />
        </div>
      </div>
    </section>
  )
}
