import { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from './components/layout/Navbar'
import Hero from './sections/hero'
import Services from './sections/services'
import Footer from './components/layout/footer'

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <div className='min-h-screen bg-primary'>
      <Navbar />
      <Hero />
      <Services />
      <Footer />
    </div>
  )
}