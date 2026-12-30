import Hero from '../components/Hero.jsx'
import Services from '../components/Services.jsx'
import AliphIntro from '../components/AliphIntro.jsx'
import Audience from '../components/Audience.jsx'
import WhyWeExist from '../components/WhyWeExist.jsx'
import Partners from '../components/Partners.jsx'
import Roadmap from '../components/Roadmap.jsx'
import CaseStudies from '../components/CaseStudies.jsx'
import Insights from '../components/Insights.jsx'
import Faq from '../components/Faq.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AliphIntro />
      <Audience />
      <WhyWeExist />
      <Partners />
      <Roadmap />
      <CaseStudies />
      <Insights />
      <Faq />
    </>
  )
}
