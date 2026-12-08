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
    <div className="p-1.5 sm:p-3 lg:p-4">
      <div className="chassis overflow-clip rounded-xl sm:rounded-2xl">
        <Sheen />
        <Fastener className="top-2.5 left-2.5 sm:top-3 sm:left-3" />
        <Fastener className="top-2.5 right-2.5 sm:top-3 sm:right-3" />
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
