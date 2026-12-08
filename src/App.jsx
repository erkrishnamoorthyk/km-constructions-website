import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import BuildingDoctors from './components/BuildingDoctors'
import WhyChooseUs from './components/WhyChooseUs'
import Team from './components/Team'
import Instagram from './components/Instagram'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Services /><Projects /><BuildingDoctors />
        <WhyChooseUs /><Team /><Instagram /><Contact />
      </main>
      <Footer />
    </>
  )
}
