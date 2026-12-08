import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Leaf, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { motion } from 'motion/react'
import { navigation, siteConfig } from '../data/site'

const COPYRIGHT_YEAR = new Date().getFullYear()

function PageEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      {siteConfig.demoEnabled && <div className="demo-strip">{siteConfig.demoNotice}</div>}
      <div className="nav-shell page-wrap">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Link className="wordmark" to="/" aria-label="Eden Park Gardens home">
          <Leaf aria-hidden="true" size={30} strokeWidth={1.6} />
          <span className="wordmark-copy">
            <span>{siteConfig.name}</span>
            <small>Fun under the sun</small>
          </span>
        </Link>
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation" id="primary-navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link className="button button-dark nav-cta" to="/contact#enquiry" onClick={() => setMenuOpen(false)}>
            Make an enquiry <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="wordmark footer-wordmark" to="/">
              <Leaf aria-hidden="true" size={22} strokeWidth={1.6} />
              <span className="wordmark-copy">
                <span>{siteConfig.name}</span>
                <small>Fun under the sun</small>
              </span>
            </Link>
            <p>{siteConfig.description}</p>
            <p className="footer-address">{siteConfig.address}</p>
            <div className="footer-social-links" aria-label="Eden Park Gardens social media">
              <a href={siteConfig.socialLinks.facebook} aria-label="Eden Park Gardens on Facebook" rel="noreferrer" target="_blank">
                <span aria-hidden="true" className="social-monogram">f</span>
              </a>
              <a href={siteConfig.socialLinks.instagram} aria-label="Eden Park Gardens on Instagram" rel="noreferrer" target="_blank">
                <span aria-hidden="true" className="social-monogram">ig</span>
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h2>Visit</h2>
            <Link to="/contact#location">Getting here</Link>
            <Link to="/restaurant">Restaurant</Link>
            <Link to="/kids-fun-park">Kids fun</Link>
            <Link to="/accommodation">Accommodation</Link>
          </div>
          <div className="footer-column">
            <h2>Plan something</h2>
            <Link to="/events">Events</Link>
            <Link to="/about">About Eden Park</Link>
            <Link to="/contact#enquiry">Make an enquiry</Link>
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <a href={`tel:${siteConfig.phoneDial}`}>{siteConfig.phone}</a>
            <p>{siteConfig.contactEmail}</p>
            <p className="footer-small">{siteConfig.landmarks}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {COPYRIGHT_YEAR} Eden Park Gardens</span>
          <span className="image-credits">
            Eden Park Gardens photos used with permission:
            {' '}<a href="https://www.instagram.com/edenpark_gikambura/p/De9Xbw1GwvR/" rel="noreferrer" target="_blank">event garden</a>,
            {' '}<a href="https://www.instagram.com/edenpark_gikambura/p/Df2Mu0OFZlx/" rel="noreferrer" target="_blank">nyama choma</a>,
            {' '}<a href="https://www.instagram.com/edenpark_gikambura/reel/DXn8CwniAX3/" rel="noreferrer" target="_blank">kids play</a>, and
            {' '}<a href="https://www.instagram.com/edenpark_gikambura/reel/DXcJ-ojAmQf/" rel="noreferrer" target="_blank">garden setup</a>.
          </span>
          {siteConfig.demoEnabled && <span>Concept demonstration · no enquiries are sent</span>}
        </div>
      </div>
    </footer>
  )
}

export function SiteLayout() {
  return (
    <>
      <PageEffects />
      <SiteHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <FloatingActions />
      <SiteFooter />
    </>
  )
}

function FloatingActions() {
  const message = encodeURIComponent('Hello, I would like to plan a visit to Eden Park Gardens.')
  return (
    <div aria-label="Quick contact" className="floating-actions">
      <a
        aria-label={`Call Eden Park Gardens at ${siteConfig.phone}`}
        className="floating-action call-action"
        href={`tel:${siteConfig.phoneDial}`}
      >
        <Phone aria-hidden="true" size={23} />
      </a>
      <a
        aria-label="Chat with Eden Park Gardens on WhatsApp"
        className="floating-action whatsapp-action"
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={25} />
      </a>
    </div>
  )
}

export function PageTitle({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.name}`
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) meta.content = description
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = document.title
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (ogDescription) ogDescription.content = description
  }, [title, description])

  return null
}

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  action = 'Make an enquiry',
  actionTo = '/contact#enquiry',
  imageSide = 'right',
}: {
  eyebrow: string
  title: string
  body: string
  image: { src: string; alt: string }
  action?: string
  actionTo?: string
  imageSide?: 'left' | 'right'
}) {
  return (
    <section className={`page-hero page-wrap image-${imageSide}`} id="top">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="hero-copy"
        data-enter
        initial={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-lead">{body}</p>
        <div className="hero-fact">
          <span className="location-dot" aria-hidden="true" />
          {siteConfig.location}
        </div>
        <Link className="button button-dark" to={actionTo}>
          {action} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </motion.div>
      <motion.div
        animate={{ opacity: 1, scale: 1 }}
        className="hero-image image-frame"
        initial={{ opacity: 0, scale: 0.99 }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={image.src} alt={image.alt} fetchPriority="high" />
      </motion.div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  body?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-heading align-${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {body && <p className="section-lead">{body}</p>}
    </div>
  )
}

export function ImageBlock({
  image,
  className = '',
  loading = 'lazy',
}: {
  image: { src: string; alt: string }
  className?: string
  loading?: 'eager' | 'lazy'
}) {
  return (
    <div className={`image-frame ${className}`}>
      <img src={image.src} alt={image.alt} loading={loading} />
    </div>
  )
}

export function EnquiryLink({ children = 'Make an enquiry' }: { children?: string }) {
  return (
    <Link className="text-link" to="/contact#enquiry">
      {children} <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  )
}
