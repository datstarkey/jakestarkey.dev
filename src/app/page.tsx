import Contact from './components/Contact/Contact'
import Cover from './components/Cover/Cover'
import Footer from './components/Footer/Footer'
import Profile from './components/Profile/Profile'
import Systems from './components/Systems/Systems'

export default function Home() {
  return (
    <>
      <main>
        <Cover />
        <Profile />
        <Systems />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
