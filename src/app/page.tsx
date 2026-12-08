import Contact from './components/Contact/Contact'
import Fastener from './components/Fastener/Fastener'
import Footer from './components/Footer/Footer'
import Hero from './components/Hero/Hero'
import Profile from './components/Profile/Profile'
import Sheen from './components/Sheen/Sheen'
import StationRail from './components/StationRail/StationRail'
import Systems from './components/Systems/Systems'

export default function Home() {
  return (
    <div className="sm:p-3 lg:p-4">
      <div className="chassis overflow-clip sm:rounded-2xl">
        <Sheen />
        <Fastener className="top-3 left-3 hidden sm:block" />
        <Fastener className="top-3 right-3 hidden sm:block" />
        <div className="mx-auto grid max-w-[1440px] px-5 sm:px-10 lg:grid-cols-[10rem_1fr] lg:gap-x-12 lg:px-14">
          <aside className="lg:pt-12">
            <StationRail />
          </aside>
          <main>
            <Hero />
            <div className="groove" />
            <Profile />
            <div className="groove" />
            <Systems />
            <div className="groove" />
            <Contact />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  )
}
