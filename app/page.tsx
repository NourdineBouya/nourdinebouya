import HeroSection from './components/HeroSection'

import ServiceSlider from './components/ServiceSlider'
import PromoBanner from './components/PromoBanner'
import AboutMeSection from './components/AboutMe'
import PortfolioCard from './components/Services'
import ServiceCards from './components/ServicesCard'


export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutMeSection/>
      <PortfolioCard />
      <ServiceCards/>     
      <PromoBanner />
    </main>
  )
}
 

