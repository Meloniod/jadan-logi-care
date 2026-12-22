import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe2, Menu, PackageCheck, Route, ShieldCheck, Truck, Warehouse, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { number: '01', icon: Truck, title: 'Road Freight & Transport', copy: 'Flexible road transport solutions designed to move goods reliably between suppliers, facilities and destinations.' },
  { number: '02', icon: Warehouse, title: 'Warehousing & Storage', copy: 'Organised storage and handling that helps keep inventory accessible, protected and moving efficiently.' },
  { number: '03', icon: Route, title: 'Distribution & Delivery', copy: 'Coordinated distribution support that connects the final mile to the bigger supply-chain picture.' },
  { number: '04', icon: PackageCheck, title: 'Logistics Coordination', copy: 'Practical planning, communication and shipment coordination to bring greater visibility to every movement.' },
]

const capabilities = [
  'Business-focused logistics planning',
  'Responsive communication and coordination',
  'Flexible transport and distribution support',
  'A consistent focus on care and accountability',
]

function App() {
  const root = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro.from('.nav-inner', { y: -22, opacity: 0, duration: 0.8 })
        .from('.hero-kicker, .hero-title-line, .hero-copy, .hero-actions', { y: 28, opacity: 0, stagger: 0.13, duration: 0.85 }, '-=0.35')
        .from('.hero-stamp', { scale: 0.82, opacity: 0, duration: 0.8 }, '-=0.55')

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 42,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        })
      })

      gsap.from('.service-card', {
        y: 38,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services-grid', start: 'top 82%', once: true },
      })

      gsap.to('.hero-image', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div ref={root} className="site-shell">
      <div className="announcement"><span className="announcement-dot" /> Logistics built around your business <span className="announcement-divider">/</span> South Africa</div>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="Jadan Holdings Logistics home" onClick={closeMenu}>
            <span className="brand-mark"><span>J</span><i /></span>
            <span className="brand-copy"><strong>JADAN</strong><small>HOLDINGS LOGISTICS</small></span>
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#services" onClick={closeMenu}>Our services</a>
            <a href="#approach" onClick={closeMenu}>Our approach</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-grid" />
          <div className="container hero-content">
            <div className="hero-copy-block">
              <div className="eyebrow hero-kicker"><span /> LOGISTICS. WITHOUT COMPROMISE.</div>
              <h1 className="hero-title">
                <span className="hero-title-line">Moving your</span>
                <span className="hero-title-line">business <em>forward.</em></span>
              </h1>
              <p className="hero-copy">Dependable logistics and transport solutions, delivered with the precision, care and commitment your business deserves.</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#services">Explore our services <ArrowUpRight size={17} /></a>
                <a className="text-link light-link" href="#about">Discover Jadan <ArrowDown size={16} /></a>
              </div>
            </div>
            <div className="hero-stamp"><span className="stamp-ring">JH</span><span className="stamp-caption">COMMITMENT IN<br />EVERY MOVEMENT</span></div>
            <div className="hero-bottom"><span>01 / 03</span><span className="hero-bottom-line" /><span>BUILT TO MOVE BUSINESS</span></div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner">
            <p>THE STANDARD IS SIMPLE</p>
            <div><ShieldCheck /><span>Accountability</span></div>
            <div><Route /><span>Coordination</span></div>
            <div><Globe2 /><span>Forward thinking</span></div>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="container intro-layout">
            <div className="intro-aside" data-reveal>
              <span className="section-index">01 — WHO WE ARE</span>
              <div className="vertical-rule" />
              <span className="aside-note">A considered approach<br />to moving business.</span>
            </div>
            <div className="intro-main" data-reveal>
              <div className="eyebrow dark-eyebrow"><span /> INTRODUCING JADAN HOLDINGS</div>
              <h2>Logistics is more than moving goods. <em>It's moving business forward.</em></h2>
              <div className="intro-bottom">
                <p>At Jadan Holdings Logistics, we believe dependable logistics starts with understanding what matters to your business. Our approach brings together practical coordination, responsive service and a commitment to doing things properly.</p>
                <a className="circle-link" href="#contact" aria-label="Contact Jadan"><ArrowUpRight /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div><span className="section-index light-index">02 — WHAT WE DO</span><h2>Solutions that keep<br /><em>business in motion.</em></h2></div>
              <p>From the first mile to the final destination, our service approach is built around dependable execution and clear communication.</p>
            </div>
            <div className="services-grid">
              {services.map(({ number, icon: Icon, title, copy }) => (
                <article className="service-card" key={number}>
                  <div className="service-card-top"><span>{number}</span><Icon /></div>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                  <a href="#contact" className="service-arrow" aria-label={`Enquire about ${title}`}><ArrowUpRight /></a>
                </article>
              ))}
            </div>
            <div className="services-foot"><span>BUILT AROUND YOUR OPERATION</span><span className="gold-line" /><span>JH / LOGISTICS</span></div>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="container approach-layout">
            <div className="approach-visual" data-reveal>
              <div className="approach-photo" />
              <div className="visual-caption"><span>JADAN HOLDINGS</span><span>PRECISION IN EVERY DETAIL</span></div>
              <div className="visual-number">JH<span>.</span></div>
            </div>
            <div className="approach-copy" data-reveal>
              <span className="section-index">03 — THE JADAN APPROACH</span>
              <h2>Dependability is not a promise. <em>It's a practice.</em></h2>
              <p className="approach-lead">Strong logistics partnerships are built on the details: clear expectations, considered planning and people who take ownership.</p>
              <ul className="capability-list">{capabilities.map((item) => <li key={item}><span><Check size={14} /></span>{item}</li>)}</ul>
              <a className="button button-navy" href="#contact">Work with Jadan <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="statement-section">
          <div className="statement-bg" />
          <div className="container statement-content" data-reveal>
            <span className="eyebrow"><span /> OUR COMMITMENT</span>
            <h2>Every delivery carries<br />a <em>promise.</em></h2>
            <p>We take that responsibility seriously — with a service mindset focused on care, communication and consistency.</p>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy" data-reveal>
              <span className="section-index">04 — START A CONVERSATION</span>
              <h2>Let's move<br /><em>forward together.</em></h2>
              <p>Have a transport, distribution or logistics requirement? Tell us a little about your operation and the support you're looking for.</p>
              <div className="contact-note"><span className="contact-note-line" /> JADAN HOLDINGS LOGISTICS <span>—</span> SOUTH AFRICA</div>
            </div>
            <div className="contact-form-wrap" data-reveal>
              {submitted ? (
                <div className="form-success"><div><Check /></div><h3>Thank you for reaching out.</h3><p>Your details have been captured in this demo. Connect a form service or company inbox before launch to receive live enquiries.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowRight size={15} /></button></div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <label>Your name<input required name="name" placeholder="Full name" /></label>
                  <label>Business email<input required type="email" name="email" placeholder="name@company.com" /></label>
                  <label>How can we help?<select required name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Road freight & transport</option><option>Warehousing & storage</option><option>Distribution & delivery</option><option>Logistics coordination</option><option>Other / not sure yet</option></select><ChevronDown className="select-chevron" size={16} /></label>
                  <label>Tell us about your requirements<textarea name="message" rows={3} placeholder="A few details about your logistics needs..." /></label>
                  <button className="button button-gold submit-button" type="submit">Prepare enquiry <ArrowUpRight size={17} /></button>
                  <p className="form-disclaimer">Demo enquiry form — connect your preferred submission service before publishing.</p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><span>J</span><i /></span><span className="brand-copy"><strong>JADAN</strong><small>HOLDINGS LOGISTICS</small></span></a>
          <p>Moving business forward.<br /><span>With purpose. With precision.</span></p>
          <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={15} /></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Jadan Holdings Logistics. All rights reserved.</span><span>BUILT ON TRUST. DRIVEN BY PURPOSE.</span></div>
      </footer>
    </div>
  )
}

export default App