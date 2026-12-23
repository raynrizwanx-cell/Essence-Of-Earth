import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'

const titles = {
  '/': ['Essence of Earth', 'Handcrafted natural soaps and body-care products by Essence of Earth.'],
  '/shop': ['Shop', 'Browse handcrafted soaps, candles, lip balm and body butter.'],
  '/about': ['About Us', 'Learn about the story and handmade process behind Essence of Earth.'],
  '/contact': ['Contact', 'Contact Essence of Earth in Udupi, Karnataka.'],
}

export default function App() {
  const location = useLocation()
  const path = location.pathname

  useEffect(() => {
    const [title, description] = titles[path] || titles['/']
    document.title = `${title} | Essence of Earth`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [path])

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      })
    }, { threshold: 0.12 })

    const reveal = () => {
      document.querySelectorAll('.section, .page-heading, .shop-heading, .hero-section, .story-section, .category-card, .product-card, .three-column > *, .process-grid > *, .contact-grid > *, .footer-grid > *')
        .forEach((element, index) => {
          element.classList.add('reveal')
          element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`)
          revealObserver.observe(element)
        })
    }

    reveal()
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--scroll-progress', `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    return () => {
      revealObserver.disconnect()
      window.removeEventListener('scroll', updateProgress)
    }
  }, [path])

  useEffect(() => {
    const dot = document.querySelector('.cursor-dot')
    const ring = document.querySelector('.cursor-ring')
    if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return

    let ringX = 0
    let ringY = 0
    let mouseX = 0
    let mouseY = 0
    const move = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
    }
    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      requestAnimationFrame(animate)
    }
    const enter = () => document.body.classList.add('cursor-active')
    const leave = () => document.body.classList.remove('cursor-active')
    window.addEventListener('pointermove', move)
    document.querySelectorAll('a, button, input').forEach((element) => {
      element.addEventListener('mouseenter', enter)
      element.addEventListener('mouseleave', leave)
    })
    animate()
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  )
}
