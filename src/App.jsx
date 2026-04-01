import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import HowItWorks from './components/HowItWorks'
import Features   from './components/Features'
import Roadmap    from './components/Roadmap'
import FAQ        from './components/FAQ'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Features />
        <Roadmap />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}