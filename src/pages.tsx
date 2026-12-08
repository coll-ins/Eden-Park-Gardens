import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  Pause,
  Play,
} from 'lucide-react'
import {
  activities,
  experiences,
  images,
  menuCategories,
  menuItems,
  siteConfig,
} from './data/site'
import { EnquiryForm } from './components/EnquiryForm'
import { Gallery } from './components/Gallery'
import {
  EnquiryLink,
  ImageBlock,
  PageHero,
  PageTitle,
  SectionHeading,
} from './components/SiteShell'
import { useEffect, useMemo, useState } from 'react'

function ExperienceRows() {
  return (
    <div className="experience-list">
      {experiences.map((experience, index) => (
        <article className={`experience-row${index % 2 ? ' reverse' : ''}`} key={experience.id}>
          <ImageBlock image={experience.image} />
          <div className="experience-copy">
            <p className="eyebrow">{experience.eyebrow}</p>
            <h3>{experience.title}</h3>
            <p>{experience.body}</p>
            <Link className="text-link" to={experience.link}>
              {experience.action} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}

const heroSlides = [
  { label: 'Garden dining', image: images.garden },
  { label: 'Outdoor events', image: images.event },
  { label: 'Kids fun', image: images.play },
  { label: 'Nyama choma', image: images.food },
]

function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [paused])

  const moveSlide = (offset: number) => {
    setActiveIndex((index) => (index + offset + heroSlides.length) % heroSlides.length)
  }

  return (
    <section
      aria-label="Eden Park Gardens highlights"
      aria-roledescription="carousel"
      className="hero-carousel"
      id="top"
    >
      <div className="hero-carousel-images">
        {heroSlides.map((slide, index) => (
          <img
            aria-hidden={index !== activeIndex}
            alt={index === activeIndex ? slide.image.alt : ''}
            className={index === activeIndex ? 'is-active' : ''}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            key={slide.image.src}
            src={slide.image.src}
          />
        ))}
      </div>
      <div aria-hidden="true" className="hero-carousel-shade" />
      <div className="hero-carousel-content">
        <p className="hero-carousel-eyebrow">Eden Park Gardens · Gikambura</p>
        <h1>Eden Park Gardens</h1>
        <p className="hero-carousel-subtitle">Gardens &amp; Restaurant</p>
        <p className="hero-carousel-tagline">Fun under the sun</p>
        <p className="hero-carousel-lead">
          Garden dining, kids’ activities and outdoor celebrations in Gikambura.
        </p>
        <div aria-label="Follow Eden Park Gardens" className="hero-social-links">
          <a href={siteConfig.socialLinks.facebook} aria-label="Eden Park Gardens on Facebook" rel="noreferrer" target="_blank">
            <span aria-hidden="true" className="social-monogram">f</span>
          </a>
          <a href={siteConfig.socialLinks.instagram} aria-label="Eden Park Gardens on Instagram" rel="noreferrer" target="_blank">
            <span aria-hidden="true" className="social-monogram">ig</span>
          </a>
        </div>
        <div className="hero-actions">
          <Link className="button button-hero-primary" to="/restaurant#menu">
            View menu
          </Link>
          <Link className="button button-hero-secondary" to="/contact#location">
            Plan your visit
          </Link>
        </div>
      </div>
      <button
        aria-label="Previous featured photo"
        className="hero-arrow hero-arrow-previous"
        onClick={() => moveSlide(-1)}
        type="button"
      >
        <ChevronLeft aria-hidden="true" size={30} />
      </button>
      <button
        aria-label="Next featured photo"
        className="hero-arrow hero-arrow-next"
        onClick={() => moveSlide(1)}
        type="button"
      >
        <ChevronRight aria-hidden="true" size={30} />
      </button>
      <div className="hero-carousel-controls">
        <div aria-label="Choose a featured photo" className="hero-slide-dots" role="group">
          {heroSlides.map((slide, index) => (
            <button
              aria-label={`Show ${slide.label} photo`}
              aria-pressed={activeIndex === index}
              className={activeIndex === index ? 'active' : ''}
              key={slide.label}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label={paused ? 'Resume automatic photo rotation' : 'Pause automatic photo rotation'}
          aria-pressed={paused}
          className="hero-playback-toggle"
          onClick={() => setPaused((value) => !value)}
          type="button"
        >
          {paused ? <Play aria-hidden="true" size={15} /> : <Pause aria-hidden="true" size={15} />}
        </button>
      </div>
      <a className="hero-scroll-link" href="#experiences">
        Explore Eden Park <ArrowRight aria-hidden="true" size={15} />
      </a>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <PageTitle title="Gardens, dining and events in Gikambura" description={siteConfig.description} />
      <HomeHeroCarousel />
      <section className="content-section intro-section">
        <div className="page-wrap intro-grid">
          <div>
            <p className="eyebrow">One destination, four ways to spend the day</p>
            <h2>More than a place to dine.</h2>
          </div>
          <div className="intro-copy">
            <p>
              Plan a relaxed family lunch, a day out with the children, an evening with friends or
              a special celebration. Eden Park Gardens brings dining, outdoor fun, events and
              accommodation together.
            </p>
            <Link className="text-link" to="/about">
              Read about Eden Park <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="content-section experience-section" id="experiences">
        <div className="page-wrap">
          <SectionHeading
            eyebrow="The gardens"
            title="Choose your kind of day."
            body="Come for a meal, bring the family, celebrate together or stay overnight."
          />
          <ExperienceRows />
        </div>
      </section>
      <section className="content-section food-feature">
        <div className="page-wrap split-feature">
          <ImageBlock image={images.food} className="split-photo" />
          <div className="split-copy">
            <p className="eyebrow">Restaurant & lounge</p>
            <h2>Kenyan favourites, made for sharing.</h2>
            <p>
              Find nyama choma, mbuzi and beef tumbukiza, kienyeji chicken, fresh fish, burgers,
              pizza and group platters.
            </p>
            <p className="price-note" data-assumed>{siteConfig.priceNotice}</p>
            <Link className="button button-outline" to="/restaurant">
              View restaurant <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="content-section family-feature">
        <div className="page-wrap split-feature reverse">
          <ImageBlock image={images.family} className="split-photo" />
          <div className="split-copy">
            <p className="eyebrow">Kids fun park</p>
            <h2>Outdoor play for little adventurers.</h2>
            <p>
              Bouncing castles, trampolines, swings, slides and more make space for an active family
              visit.
            </p>
            <p className="price-note" data-assumed>
              Indicative access price: KSh 200–300 per child. Confirm availability and price before visiting.
            </p>
            <Link className="button button-outline" to="/kids-fun-park">
              See kids activities <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="content-section event-band">
        <div className="page-wrap event-band-inner">
          <div className="event-band-copy">
            <p className="eyebrow">Events & celebrations</p>
            <h2>Bring your next gathering outdoors.</h2>
            <p>
              The gardens host weddings, birthdays, ruracios, corporate functions and family
              celebrations, with venue and catering options to discuss.
            </p>
            <Link className="button button-light" to="/events">
              View event spaces <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ImageBlock image={images.wedding} className="event-photo" />
        </div>
      </section>
      <section className="content-section gallery-section">
        <div className="page-wrap">
          <SectionHeading eyebrow="A look around" title="The gardens and their experiences." />
          <Gallery limit={6} />
        </div>
      </section>
      <section className="content-section closing-cta">
        <div className="page-wrap closing-inner">
          <p className="eyebrow">Plan a visit</p>
          <h2>Your next day out starts in Gikambura.</h2>
          <div className="button-row">
            <Link className="button button-dark" to="/contact#location">
              Get directions <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button-outline" to="/contact#enquiry">
              Make an enquiry <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function MenuBrowser() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const filtered = useMemo(
    () => menuItems.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesSearch = `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    }),
    [category, search],
  )

  return (
    <div className="menu-browser">
      <div className="menu-tools">
        <div className="category-filters" aria-label="Menu categories">
          {['All', ...menuCategories].map((item) => (
            <button
              aria-pressed={category === item}
              className={category === item ? 'filter-chip active' : 'filter-chip'}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <label className="menu-search">
          <span>Search menu</span>
          <input
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Try nyama choma"
            type="search"
            value={search}
          />
        </label>
      </div>
      {filtered.length ? (
        <div className="menu-list">
          {filtered.map((item) => (
            <article className="menu-item" key={item.name}>
              <div>
                <p className="eyebrow">{item.category}</p>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              {item.price && <span className="menu-price" data-assumed>{item.price}</span>}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">No menu items match that search. Try another dish or category.</p>
      )}
      <p className="price-note" data-assumed>{siteConfig.priceNotice}. Prices shown here are limited to information supplied for this demo.</p>
    </div>
  )
}

export function RestaurantPage() {
  return (
    <>
      <PageTitle title="Restaurant and lounge" description="Kenyan favourites, grills and group dining at Eden Park Gardens in Gikambura." />
      <PageHero
        eyebrow="Restaurant & lounge"
        title="A garden restaurant in Gikambura."
        body="Kenyan favourites, grilled specialities and sharing platters in an outdoor setting for family meals and gatherings."
        image={images.dining}
        action="Ask about dining"
      />
      <section className="content-section split-feature-section">
        <div className="page-wrap split-feature">
          <ImageBlock image={images.grill} className="split-photo" />
          <div className="split-copy">
            <p className="eyebrow">Food for the table</p>
            <h2>Meals for family and friends.</h2>
            <p>
              The menu includes nyama choma, mbuzi and beef tumbukiza, kienyeji chicken, fresh fish,
              burgers, pizza, breakfast and family platters.
            </p>
            <p>Ask the team about takeaway, delivery and weekend lounge entertainment.</p>
          </div>
        </div>
      </section>
      <section className="content-section menu-section" id="menu">
        <div className="page-wrap menu-layout">
          <div className="menu-intro">
            <p className="eyebrow">Menu information</p>
            <h2>Browse the menu.</h2>
            <p>Filter by category or search the dishes listed for this demonstration.</p>
            <p className="price-note" data-assumed>{siteConfig.priceNotice}.</p>
          </div>
          <MenuBrowser />
        </div>
      </section>
      <section className="content-section closing-cta compact-close">
        <div className="page-wrap closing-inner">
          <p className="eyebrow">Group dining</p>
          <h2>Ask about a table for your group.</h2>
          <EnquiryLink>Make a dining enquiry</EnquiryLink>
        </div>
      </section>
    </>
  )
}

export function KidsFunPage() {
  return (
    <>
      <PageTitle title="Kids fun park" description="Outdoor activities for families at Eden Park Gardens in Gikambura." />
      <PageHero
        eyebrow="Kids fun park"
        title="Kids activities in Gikambura."
        body="Bring the children for bouncing castles, trampolines, slides and more. Confirm activity availability before visiting."
        image={images.play}
        action="Ask about a visit"
      />
      <section className="content-section activity-section">
        <div className="page-wrap activity-layout">
          <div className="activity-intro">
            <p className="eyebrow">Activities</p>
            <h2>Room to play outside.</h2>
            <p>
              The activity selection can vary. Please check with Eden Park Gardens before you set
              off.
            </p>
            <p className="activity-price" data-assumed>KSh 200–300 per child</p>
            <p className="price-note" data-assumed>{siteConfig.priceNotice}.</p>
          </div>
          <ul className="activity-list">
            {activities.map((activity, index) => (
              <li key={activity}>
                <span className="activity-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{activity}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="content-section family-photo-section">
        <div className="page-wrap image-text-row">
          <ImageBlock image={images.family} />
          <div>
            <p className="eyebrow">Plan a family visit</p>
            <h2>Check what is available on the day.</h2>
            <p>
              Adult supervision is recommended around children and activities. The demonstration
              does not confirm age suitability, staffing or safety certifications.
            </p>
            <EnquiryLink>Ask about kids activities</EnquiryLink>
          </div>
        </div>
      </section>
      <section className="content-section closing-cta compact-close">
        <div className="page-wrap closing-inner">
          <p className="eyebrow">A day out together</p>
          <h2>Ask before you visit.</h2>
          <EnquiryLink>Make an enquiry</EnquiryLink>
        </div>
      </section>
    </>
  )
}

export function EventsPage() {
  return (
    <>
      <PageTitle title="Events and venue hire" description="Ask about outdoor event spaces, catering and celebrations at Eden Park Gardens." />
      <PageHero
        eyebrow="Events & venue hire"
        title="Outdoor event spaces in Gikambura."
        body="Ask about weddings, ruracios, birthdays, baby showers, graduations, corporate gatherings and school outings."
        image={images.event}
      />
      <section className="content-section event-types-section">
        <div className="page-wrap event-types-layout">
          <ImageBlock image={images.wedding} />
          <div className="event-type-copy">
            <p className="eyebrow">Gather in the gardens</p>
            <h2>Events for different occasions.</h2>
            <ul className="plain-list two-column-list">
              {['Weddings', 'Ruracios', 'Birthdays', 'Baby showers', 'Graduations', 'Corporate events', 'Team building', 'School outings', 'Family gatherings', 'Workshops and photoshoots'].map((type) => (
                <li key={type}>{type}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="content-section service-section">
        <div className="page-wrap service-layout">
          <div>
            <p className="eyebrow">Event arrangements</p>
            <h2>Discuss the details.</h2>
            <p>Ask about venue hire, catering, buffet arrangements, sound and PA, and DJ services where included in an agreed package.</p>
          </div>
          <ImageBlock image={images.lawn} />
        </div>
      </section>
      <section className="content-section form-section">
        <div className="page-wrap form-layout">
          <div className="form-aside">
            <p className="eyebrow">Event enquiries</p>
            <h2>Start planning a gathering.</h2>
            <p>Share the date and the kind of event. The form is a local demonstration only.</p>
            <ImageBlock image={images.familyTable} />
          </div>
          <EnquiryForm kind="event" title="Tell us about your event." />
        </div>
      </section>
    </>
  )
}

export function AccommodationPage() {
  return (
    <>
      <PageTitle title="Cottage accommodation" description="Ask about on-site cottage accommodation at Eden Park Gardens in Gikambura." />
      <PageHero
        eyebrow="Cottage accommodation"
        title="Cottage stays in Gikambura."
        body="On-site cottage accommodation offers a way to relax and spend more time at Eden Park Gardens."
        image={images.cottage}
        action="Ask about a stay"
      />
      <section className="content-section stay-section">
        <div className="page-wrap split-feature">
          <ImageBlock image={images.room} className="split-photo" />
          <div className="split-copy">
            <p className="eyebrow">Accommodation</p>
            <h2>Ask about your dates.</h2>
            <p>
              Room types, rates, facilities, guest capacity and availability have not been confirmed
              for this demonstration.
            </p>
            <p>Photos shown here feature the gardens; accommodation interiors were not available in the linked public galleries.</p>
            <p>Send a simulated stay enquiry with your dates and number of guests.</p>
          </div>
        </div>
      </section>
      <section className="content-section form-section">
        <div className="page-wrap form-layout">
          <div className="form-aside">
            <p className="eyebrow">Stay enquiries</p>
            <h2>Check dates with the team.</h2>
            <ImageBlock image={images.cottage} />
          </div>
          <EnquiryForm kind="stay" title="Ask about accommodation." />
        </div>
      </section>
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageTitle title="About Eden Park Gardens" description="An outdoor destination for food, family activities, events and stays in Gikambura." />
      <PageHero
        eyebrow="About Eden Park Gardens"
        title="A garden destination in Gikambura."
        body="A place to eat, enjoy outdoor activities, celebrate together and ask about cottage accommodation."
        image={images.lawn}
        action="Get directions"
        actionTo="/contact#location"
      />
      <section className="content-section about-section">
        <div className="page-wrap about-grid">
          <div>
            <p className="eyebrow">The destination</p>
            <h2>Four experiences, one place.</h2>
          </div>
          <div className="about-copy">
            <p>
              Eden Park Gardens is a multi-purpose outdoor hospitality destination in
              Gikambura/Rungiri, Kikuyu. Its offer includes a restaurant and lounge, children’s
              activities, event spaces and cottage accommodation.
            </p>
            <p>
              This website is a concept demonstration. Business history, facilities, contacts,
              availability and other details should be confirmed by management before publication.
            </p>
            <Link className="text-link" to="/contact#location">
              Find the gardens <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="content-section about-experiences">
        <div className="page-wrap">
          <SectionHeading title="Explore Eden Park Gardens." />
          <ExperienceRows />
        </div>
      </section>
      <section className="content-section gallery-section">
        <div className="page-wrap">
          <SectionHeading eyebrow="Gallery" title="A glimpse of the experience." />
          <Gallery limit={6} />
        </div>
      </section>
    </>
  )
}

function LocationPanel() {
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed`
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapQuery)}`
  return (
    <section className="content-section location-section" id="location">
      <div className="page-wrap location-layout">
        <div className="location-copy">
          <p className="eyebrow">Getting here</p>
          <h2>Find Eden Park Gardens.</h2>
          <p>{siteConfig.address}</p>
          <p>{siteConfig.landmarks}</p>
          <div className="location-detail"><MapPin size={18} aria-hidden="true" /> {siteConfig.location}</div>
          <a className="button button-dark" href={directionsUrl} rel="noreferrer" target="_blank">
            Open directions <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div className="hours-block">
            <h3><Clock3 size={17} aria-hidden="true" /> Opening hours</h3>
            {siteConfig.hours.map((entry) => (
              <p data-assumed key={entry.days}><span>{entry.days}</span><span>{entry.hours}</span></p>
            ))}
            <small>Weekend hours are supplied information and must be confirmed before publishing.</small>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title="Google Maps search for Eden Park Gardens in Gikambura"
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export function ContactPage() {
  return (
    <>
      <PageTitle title="Contact and location" description="Find Eden Park Gardens on Thogoto–Gikambura Road in Gikambura, Kikuyu." />
      <PageHero
        eyebrow="Contact & location"
        title="Eden Park Gardens in Gikambura."
        body="Find the gardens along Thogoto–Gikambura Road, near Shalom School and a short distance from Shell Petrol Station."
        image={images.garden}
        action="Get directions"
        actionTo="/contact#location"
      />
      <LocationPanel />
      <section className="content-section contact-section">
        <div className="page-wrap contact-layout">
          <div className="contact-details">
            <p className="eyebrow">Get in touch</p>
            <h2>Call or message the team.</h2>
            <p>Phone and WhatsApp details are listed on Eden Park Gardens’ official Facebook page. Email still needs confirmation.</p>
            <p><a href={`tel:${siteConfig.phoneDial}`}>{siteConfig.phone}</a></p>
            <p><a href={`https://wa.me/${siteConfig.whatsappNumber}`} rel="noreferrer" target="_blank">Chat on WhatsApp</a></p>
            <p>{siteConfig.contactEmail}</p>
          </div>
          <EnquiryForm kind="general" title="Send a general enquiry." />
        </div>
      </section>
    </>
  )
}
