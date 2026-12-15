import { SiteLayout } from './components/SiteLayout'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Workflow from './components/Workflow'
import Testimonials from './components/Testimonials'
import Services from './components/Services'
import OurProducts from './components/OurProducts'
import FAQs from './components/FAQs'
import ClosingCTA from './components/ClosingCTA'
import SiteFooter from './components/SiteFooter'

export default function App() {
  return (
    <SiteLayout header={<Navbar />} footer={<SiteFooter />}>
      <Hero />
      <Workflow />
      <Testimonials />
      <Services />
      <OurProducts />
      <FAQs />
      <ClosingCTA />
    </SiteLayout>
  )
}
