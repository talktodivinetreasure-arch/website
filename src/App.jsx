import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  CalendarCheck,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const heroImages = [
  'https://images.unsplash.com/photo-1660232370139-d38f527522fe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHxsYW5kc2NhcGluZ3xlbnwwfHx8Z3JlZW58MTc4NDc0MzI3MHww&ixlib=rb-4.1.0&q=85',
  'https://images.unsplash.com/photo-1458245201577-fc8a130b8829?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxsYXduJTIwY2FyZXxlbnwwfHx8Z3JlZW58MTc4NDc0MzI3MHww&ixlib=rb-4.1.0&q=85',
  'https://images.pexels.com/photos/14965464/pexels-photo-14965464.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
]

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Get Quote', href: '/quote' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

const services = [
  {
    slug: 'snow-removal',
    icon: '❄️',
    title: 'Snow Removal',
    price: '75',
    image: 'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?q=80&w=2070',
    description:
      'Professional snow removal and ice management to keep your property safe all winter.',
    details:
      'Reliable driveway, walkway, entryway, and commercial-lot clearing with salting options available during winter weather.',
  },
  {
    slug: 'lawn-care',
    icon: '🌱',
    title: 'Lawn Care',
    price: '45',
    image:
      'https://images.unsplash.com/photo-1458245201577-fc8a130b8829?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxsYXduJTIwY2FyZXxlbnwwfHx8Z3JlZW58MTc4NDc0MzI3MHww&ixlib=rb-4.1.0&q=85',
    description:
      'Professional lawn maintenance to keep your grass healthy and beautiful year-round.',
    details:
      'Routine mowing, edging, trimming, seasonal cleanups, and yard-care plans for residential and commercial properties.',
  },
  {
    slug: 'landscaping',
    icon: '🌿',
    title: 'Landscaping',
    price: '150',
    image:
      'https://images.unsplash.com/photo-1634893448897-437a9593128e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxsYW5kc2NhcGluZ3xlbnwwfHx8Z3JlZW58MTc4NDc0MzI3MHww&ixlib=rb-4.1.0&q=85',
    description:
      'Fresh, practical landscaping that improves curb appeal and makes outdoor spaces easier to maintain.',
    details:
      'Mulch, bed refreshes, shrub trimming, planting, edging, and landscape touch-ups designed around your property.',
  },
  {
    slug: 'pressure-washing',
    icon: '💦',
    title: 'Pressure Washing',
    price: '120',
    image: 'https://images.unsplash.com/photo-1491284055098-5f53b35308db',
    description:
      'Exterior surface cleaning for siding, patios, decks, driveways, walkways, and outdoor fixtures.',
    details:
      'Careful pressure washing that removes grime and buildup while respecting the surface and surrounding landscaping.',
  },
  {
    slug: 'window-cleaning',
    icon: '✨',
    title: 'Window Cleaning',
    price: '99',
    image:
      'https://images.unsplash.com/photo-1482449609509-eae2a7ea42b7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwzfHx3aW5kb3clMjBjbGVhbmluZ3xlbnwwfHx8fDE3ODQ3NDMyNzB8MA&ixlib=rb-4.1.0&q=85',
    description:
      'Interior and exterior window cleaning for a clearer, brighter property.',
    details:
      'Detailed glass, sill, and frame cleaning for homes, storefronts, and managed properties.',
  },
  {
    slug: 'gutter-services',
    icon: '🏠',
    title: 'Gutter Services',
    price: '89',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    description:
      'Gutter cleaning and maintenance that helps protect roofing, siding, and foundations.',
    details:
      'Debris removal, downspout clearing, and practical checks to keep water moving away from the property.',
  },
]

const gallery = [
  {
    title: 'Clean Lawn Edges',
    image:
      'https://images.unsplash.com/photo-1458245201577-fc8a130b8829?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxsYXduJTIwY2FyZXxlbnwwfHx8Z3JlZW58MTc4NDc0MzI3MHww&ixlib=rb-4.1.0&q=85',
  },
  {
    title: 'Fresh Landscaping',
    image:
      'https://images.unsplash.com/photo-1634893448897-437a9593128e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxsYW5kc2NhcGluZ3xlbnwwfHx8Z3JlZW58MTc4NDc0MzI3MHww&ixlib=rb-4.1.0&q=85',
  },
  {
    title: 'Winter Property Care',
    image: 'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?q=80&w=2070',
  },
  {
    title: 'Exterior Cleaning',
    image: 'https://images.unsplash.com/photo-1491284055098-5f53b35308db',
  },
]

function App() {
  const [route, setRoute] = useState(window.location.pathname)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHero, setActiveHero] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % heroImages.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const syncRoute = () => setRoute(window.location.pathname)
    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  const currentService = useMemo(() => {
    const serviceSlug = route.replace('/services/', '')
    return services.find((service) => service.slug === serviceSlug)
  }, [route])

  const navigate = (href) => (event) => {
    if (href.startsWith('/')) {
      event.preventDefault()
      window.history.pushState({}, '', href)
      setRoute(href)
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  let page = <HomePage activeHero={activeHero} navigate={navigate} />

  if (route === '/services') {
    page = <ServicesPage navigate={navigate} />
  } else if (currentService) {
    page = <ServiceDetail service={currentService} navigate={navigate} />
  } else if (route === '/quote') {
    page = <QuotePage />
  } else if (route === '/gallery') {
    page = <GalleryPage />
  } else if (route === '/contact') {
    page = <ContactPage />
  }

  return (
    <>
      <Header
        menuOpen={menuOpen}
        navigate={navigate}
        onToggleMenu={() => setMenuOpen((open) => !open)}
      />
      <main>{page}</main>
      <Footer navigate={navigate} />
    </>
  )
}

function Header({ menuOpen, navigate, onToggleMenu }) {
  return (
    <header className="site-header">
      <div className="topbar container">
        <div className="contact-links">
          <a href="tel:+12639993103">
            <Phone size={16} />
            +1 (263) 999-3103
          </a>
          <a href="mailto:talktodivinetreasure@gmail.com">
            <Mail size={16} />
            talktodivinetreasure@gmail.com
          </a>
        </div>
        <div className="social-links">
          <span>Follow Us:</span>
          <a href="/" onClick={navigate('/')} aria-label="Facebook">
            <SocialGlyph label="f" />
          </a>
          <a href="/" onClick={navigate('/')} aria-label="Instagram">
            <SocialGlyph label="ig" />
          </a>
          <a href="/" onClick={navigate('/')} aria-label="Twitter">
            <SocialGlyph label="x" />
          </a>
        </div>
      </div>
      <nav className="navbar container">
        <a className="brand" href="/" onClick={navigate('/')}>
          <span className="brand-mark">🏡</span>
          <span>
            <strong>DT Property</strong>
            <small>Maintenance Excellence</small>
          </span>
        </a>
        <div className="desktop-nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={navigate(item.href)}>
              {item.label}
            </a>
          ))}
          <a className="button button-gold button-small" href="/quote" onClick={navigate('/quote')}>
            Free Quote
          </a>
          <button className="button button-ghost button-small" type="button" disabled>
            Loading...
          </button>
        </div>
        <button className="menu-button" type="button" onClick={onToggleMenu} aria-label="Toggle menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-nav container">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={navigate(item.href)}>
              {item.label}
            </a>
          ))}
          <a className="button button-gold" href="/quote" onClick={navigate('/quote')}>
            Free Quote
          </a>
        </div>
      )}
    </header>
  )
}

function HomePage({ activeHero, navigate }) {
  return (
    <div>
      <section className="hero-section">
        <div className="hero-media" aria-hidden="true">
          {heroImages.map((image, index) => (
            <img
              key={image}
              className={index === activeHero ? 'is-active' : ''}
              src={image}
              alt=""
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content container">
          <span className="badge badge-green">Serving New Brunswick</span>
          <h1>
            Premium Property
            <span>Maintenance Services</span>
          </h1>
          <p>
            Professional lawn care, landscaping, and property maintenance for residential
            and commercial clients in Moncton, Riverview, and Dieppe.
          </p>
          <div className="hero-actions">
            <a className="button button-gold button-large" href="/quote" onClick={navigate('/quote')}>
              Get Free Quote
            </a>
            <a
              className="button button-outline-light button-large"
              href="/services"
              onClick={navigate('/services')}
            >
              View Services
            </a>
            <a className="button button-green button-large" href="tel:+12639993103">
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>
        <ChevronRight className="scroll-cue" size={34} aria-hidden="true" />
      </section>
      <TrustStrip />
      <ServicesSection navigate={navigate} limit={6} />
      <WhyChooseUs />
      <ServiceAreas />
      <GalleryPreview navigate={navigate} />
      <QuoteBand navigate={navigate} />
    </div>
  )
}

function TrustStrip() {
  const items = [
    {
      icon: <Award size={48} />,
      title: 'Satisfaction Guarantee',
      text: '100% quality assured',
    },
    {
      icon: <Clock size={48} />,
      title: 'Fast Response',
      text: 'Same-day quotes available',
    },
    {
      icon: <Users size={48} />,
      title: 'Residential & Commercial',
      text: 'All property types',
    },
  ]

  return (
    <section className="trust-strip">
      <div className="container trust-grid">
        {items.map((item) => (
          <div className="trust-item" key={item.title}>
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function ServicesSection({ navigate, limit }) {
  const visibleServices = limit ? services.slice(0, limit) : services

  return (
    <section className="section section-muted">
      <SectionIntro
        badge="Our Services"
        title="What We Offer"
        text="Comprehensive property maintenance solutions tailored to your needs"
      />
      <div className="container services-grid">
        {visibleServices.map((service) => (
          <ServiceCard key={service.slug} service={service} navigate={navigate} />
        ))}
      </div>
    </section>
  )
}

function ServiceCard({ service, navigate }) {
  return (
    <a className="service-card" href={`/services/${service.slug}`} onClick={navigate(`/services/${service.slug}`)}>
      <span className="service-image">
        <img src={service.image} alt={service.title} />
      </span>
      <span className="service-body">
        <span className="service-topline">
          <span className="service-icon">{service.icon}</span>
          <span className="price-badge">From ${service.price}</span>
        </span>
        <strong>{service.title}</strong>
        <span>{service.description}</span>
      </span>
      <span className="service-action">
        Learn More
        <ChevronRight size={18} />
      </span>
    </a>
  )
}

function WhyChooseUs() {
  const reasons = [
    {
      icon: <ShieldCheck size={30} />,
      title: 'Licensed & Insured',
      text: 'Professional property work handled with care and accountability.',
    },
    {
      icon: <CalendarCheck size={30} />,
      title: 'Flexible Scheduling',
      text: 'One-time visits, seasonal care, and recurring maintenance plans.',
    },
    {
      icon: <Sparkles size={30} />,
      title: 'Detail-Focused Work',
      text: 'Clean edges, tidy finishes, and practical maintenance that lasts.',
    },
    {
      icon: <Star size={30} />,
      title: 'Premium Service',
      text: 'Clear communication, dependable timing, and polished results.',
    },
  ]

  return (
    <section className="section">
      <div className="container split-layout">
        <div>
          <span className="badge badge-green">Why Choose Us</span>
          <h2>Maintenance excellence for every season</h2>
          <p>
            DT Property Maintenance supports homeowners, landlords, and businesses with
            reliable outdoor care across New Brunswick.
          </p>
          <a className="button button-green" href="tel:+12639993103">
            <Phone size={18} />
            +1 (263) 999-3103
          </a>
        </div>
        <div className="reason-grid">
          {reasons.map((reason) => (
            <article className="reason-card" key={reason.title}>
              {reason.icon}
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceAreas() {
  return (
    <section className="area-band">
      <div className="container area-content">
        <div>
          <span className="badge badge-gold">Service Area</span>
          <h2>Serving Moncton, Riverview, Dieppe, and nearby communities</h2>
        </div>
        <div className="area-list" aria-label="Service locations">
          {['Moncton', 'Riverview', 'Dieppe', 'New Brunswick'].map((area) => (
            <span key={area}>
              <MapPin size={18} />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryPreview({ navigate }) {
  return (
    <section className="section">
      <SectionIntro
        badge="Gallery"
        title="Recent Property Work"
        text="A polished, well-kept property starts with consistent maintenance."
      />
      <GalleryGrid />
      <div className="center-action">
        <a className="button button-green" href="/gallery" onClick={navigate('/gallery')}>
          View Gallery
          <ChevronRight size={18} />
        </a>
      </div>
    </section>
  )
}

function GalleryGrid() {
  return (
    <div className="container gallery-grid">
      {gallery.map((item) => (
        <figure className="gallery-item" key={item.title}>
          <img src={item.image} alt={item.title} />
          <figcaption>{item.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function QuoteBand({ navigate }) {
  return (
    <section className="quote-band">
      <div className="container">
        <span className="badge badge-gold">Free Quote</span>
        <h2>Ready to upgrade your property maintenance?</h2>
        <p>Tell us what you need and get a clear, fast estimate from DT Property Maintenance.</p>
        <div className="hero-actions">
          <a className="button button-gold button-large" href="/quote" onClick={navigate('/quote')}>
            Get Free Quote
          </a>
          <a className="button button-outline-light button-large" href="/contact" onClick={navigate('/contact')}>
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}

function ServicesPage({ navigate }) {
  return (
    <>
      <PageHero
        title="Our Services"
        text="Complete property maintenance for residential and commercial clients."
      />
      <ServicesSection navigate={navigate} />
      <QuoteBand navigate={navigate} />
    </>
  )
}

function ServiceDetail({ service, navigate }) {
  return (
    <>
      <PageHero title={service.title} text={service.description} image={service.image} />
      <section className="section">
        <div className="container service-detail">
          <img src={service.image} alt={service.title} />
          <div>
            <span className="price-badge">From ${service.price}</span>
            <h2>{service.icon} {service.title}</h2>
            <p>{service.details}</p>
            <ul>
              <li>Residential and commercial service options</li>
              <li>Transparent estimates before work begins</li>
              <li>Seasonal and one-time maintenance available</li>
              <li>Serving Moncton, Riverview, Dieppe, and surrounding areas</li>
            </ul>
            <div className="detail-actions">
              <a className="button button-gold" href="/quote" onClick={navigate('/quote')}>
                Get Quote
              </a>
              <a className="button button-green" href="tel:+12639993103">
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function QuotePage() {
  return (
    <>
      <PageHero
        title="Get a Free Quote"
        text="Share your property details and DT Property Maintenance will follow up with a clear estimate."
      />
      <section className="section section-muted">
        <div className="container form-layout">
          <QuoteForm />
          <ContactPanel />
        </div>
      </section>
    </>
  )
}

function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        text="Outdoor maintenance, landscaping, exterior cleaning, and seasonal property care."
      />
      <section className="section">
        <GalleryGrid />
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact DT Property Maintenance"
        text="Call, email, or send a message to schedule property maintenance in New Brunswick."
      />
      <section className="section section-muted">
        <div className="container form-layout">
          <ContactPanel />
          <QuoteForm compact />
        </div>
      </section>
    </>
  )
}

function PageHero({ title, text, image }) {
  return (
    <section className="page-hero">
      {image && <img src={image} alt="" />}
      <div className="page-hero-overlay" />
      <div className="container page-hero-content">
        <span className="badge badge-green">DT Property Maintenance</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

function QuoteForm({ compact = false }) {
  return (
    <form className="quote-form">
      <div className="form-heading">
        <span className="badge badge-green">{compact ? 'Message Us' : 'Request Service'}</span>
        <h2>{compact ? 'Send a Message' : 'Tell Us About Your Property'}</h2>
      </div>
      <div className="form-grid">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" placeholder="+1 (___) ___-____" />
        </label>
      </div>
      <label>
        Email
        <input type="email" name="email" placeholder="you@example.com" />
      </label>
      <label>
        Service
        <select name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.slug}>{service.title}</option>
          ))}
        </select>
      </label>
      <label>
        Project Details
        <textarea name="details" rows="5" placeholder="Tell us what you need done" />
      </label>
      <button className="button button-gold" type="submit">
        Submit Request
      </button>
    </form>
  )
}

function ContactPanel() {
  return (
    <aside className="contact-panel">
      <span className="badge badge-gold">Contact Info</span>
      <h2>Fast, friendly property maintenance support</h2>
      <p>Professional property maintenance services throughout New Brunswick.</p>
      <div className="contact-stack">
        <a href="tel:+12639993103">
          <Phone size={22} />
          <span>
            <strong>Phone</strong>
            +1 (263) 999-3103
          </span>
        </a>
        <a href="mailto:talktodivinetreasure@gmail.com">
          <Mail size={22} />
          <span>
            <strong>Email</strong>
            talktodivinetreasure@gmail.com
          </span>
        </a>
        <div>
          <Clock size={22} />
          <span>
            <strong>Business Hours</strong>
            Mon-Sat: 7:00 AM - 7:00 PM
            <small>Sunday: By Appointment</small>
          </span>
        </div>
      </div>
    </aside>
  )
}

function SectionIntro({ badge, title, text }) {
  return (
    <div className="section-intro container">
      <span className="badge badge-green">{badge}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand footer-brand" href="/" onClick={navigate('/')}>
            <span className="brand-mark">🏡</span>
            <span>
              <strong>DT Property</strong>
              <small>Maintenance Excellence</small>
            </span>
          </a>
          <p>Professional property maintenance services throughout New Brunswick.</p>
          <div className="footer-socials">
            <a href="/" onClick={navigate('/')} aria-label="Facebook">
              <SocialGlyph label="f" />
            </a>
            <a href="/" onClick={navigate('/')} aria-label="Instagram">
              <SocialGlyph label="ig" />
            </a>
            <a href="/" onClick={navigate('/')} aria-label="Twitter">
              <SocialGlyph label="x" />
            </a>
          </div>
        </div>
        <FooterList title="Quick Links" items={navItems} navigate={navigate} />
        <FooterList
          title="Our Services"
          items={services.map((service) => ({
            label: service.title,
            href: `/services/${service.slug}`,
          }))}
          navigate={navigate}
        />
        <div>
          <h3>Contact Info</h3>
          <ul className="footer-contact">
            <li>
              <Phone size={18} />
              <a href="tel:+12639993103">+1 (263) 999-3103</a>
            </li>
            <li>
              <Mail size={18} />
              <a href="mailto:talktodivinetreasure@gmail.com">talktodivinetreasure@gmail.com</a>
            </li>
            <li>
              <span>Business Hours:</span>
              <small>Mon-Sat: 7:00 AM - 7:00 PM</small>
              <small>Sunday: By Appointment</small>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 DT Property Maintenance. All rights reserved.</p>
        <div>
          <a href="/privacy" onClick={navigate('/privacy')}>Privacy Policy</a>
          <a href="/terms" onClick={navigate('/terms')}>Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items, navigate }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} onClick={navigate(item.href)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialGlyph({ label }) {
  return (
    <span className="social-glyph" aria-hidden="true">
      {label}
    </span>
  )
}

export default App
