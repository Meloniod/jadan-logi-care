import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, ClipboardCheck, Clock3, Menu, Plane, ShieldCheck, Users, X, Flag, CalendarDays, Compass } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { number: '01', icon: Users, title: 'Dedicated fleet retainers', copy: 'Daily or 24-hour vehicle retainers for corporate teams, event crews, engineers and VIP movements.' },
  { number: '02', icon: Clock3, title: 'Crew and team rotations', copy: 'Planned and on-call transfers between hotels, accommodation hubs, venues and operational sites.' },
  { number: '03', icon: Plane, title: 'Airport transfers', copy: 'Scheduled or on-demand connections to O.R. Tambo International and Lanseria International airports.' },
  { number: '04', icon: ClipboardCheck, title: 'White-label fulfilment', copy: 'Discreet trade-partner execution with client branding, welcome boards and a single accountable contact.' },
]

const assurances = [
  'Vetted, licensed commercial transport operators',
  'Formal service-level agreements with delivery partners',
  'Operating licences, PrDP drivers and passenger liability cover',
  'Direct Co-Director oversight and standby backup coordination',
]

function App() {
  const root = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro.from('.nav-inner', { y: -22, opacity: 0, duration: 0.8 })
        .from('.hero-kicker, .hero-title-line, .hero-copy, .hero-actions', { y: 28, opacity: 0, stagger: 0.13, duration: 0.85 }, '-=0.35')
        .from('.hero-stamp', { scale: 0.82, opacity: 0, duration: 0.8 }, '-=0.55')

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, { y: 42, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } })
      })
      gsap.from('.service-card', { y: 38, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.services-grid', start: 'top 82%', once: true } })
      gsap.to('.hero-image', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const name = String(values.get('name') ?? '').trim()
    const email = String(values.get('email') ?? '').trim()
    const service = String(values.get('service') ?? '').trim()
    const message = String(values.get('message') ?? '').trim()
    const subject = `Jadan website enquiry — ${service || 'Transport requirement'}`
    const body = [
      'New enquiry from the Jadan Holdings Logistics website',
      '',
      `Name: ${name}`,
      `Business email: ${email}`,
      `Programme requirement: ${service}`,
      '',
      'Dates, passenger numbers and itinerary:',
      message || 'Not provided',
    ].join('\\n')
    window.location.href = `mailto:jadanholdings@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div ref={root} className="site-shell">
      <div className="announcement"><span className="announcement-dot" /> B2B GROUND TRANSPORT & FLEET FULFILMENT <span className="announcement-divider">/</span> FOURWAYS, SOUTH AFRICA</div>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="Jadan Holdings Logistics home" onClick={closeMenu}>
            <span className="brand-mark"><span>J</span><i /></span>
            <span className="brand-copy"><strong>JADAN</strong><small>HOLDINGS LOGISTICS</small></span>
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
            <a href="#about" onClick={closeMenu}>Our model</a>
            <a href="#services" onClick={closeMenu}>Capabilities</a>
            <a href="#fleet" onClick={closeMenu}>Fleet</a>
            <a href="#events" onClick={closeMenu}>Events & leisure</a>
            <a href="#programme" onClick={closeMenu}>Kyalami 2027</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Request a quote <ArrowUpRight size={15} /></a>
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
              <div className="eyebrow hero-kicker"><span /> YOUR LOCAL FLEET FULFILMENT PARTNER</div>
              <h1 className="hero-title"><span className="hero-title-line">Ground transport,</span><span className="hero-title-line"> <em>beautifully</em> coordinated.</span></h1>
              <p className="hero-copy">Dedicated B2B passenger transport for corporate programmes, destination management companies and event operations — delivered through a carefully managed partner fleet.</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#contact">Discuss your programme <ArrowUpRight size={17} /></a>
                <a className="text-link light-link" href="#about">How we work <ArrowDown size={16} /></a>
              </div>
            </div>
            <div className="hero-stamp"><span className="stamp-ring">JH</span><span className="stamp-caption">ONE PARTNER.<br />CLEAR ACCOUNTABILITY.</span></div>
            <div className="hero-bottom"><span>FOURWAYS / GAUTENG</span><span className="hero-bottom-line" /><span>BUILT AROUND YOUR PROGRAMME</span></div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner">
            <p>THE JADAN STANDARD</p>
            <div><ShieldCheck /><span>Vetted operators</span></div>
            <div><ClipboardCheck /><span>Formal SLAs</span></div>
            <div><Users /><span>Co-Director oversight</span></div>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="container intro-layout">
            <div className="intro-aside" data-reveal>
              <span className="section-index">01 — OUR OPERATING MODEL</span>
              <div className="vertical-rule" />
              <span className="aside-note">A flexible fleet.<br />One accountable partner.</span>
            </div>
            <div className="intro-main" data-reveal>
              <div className="eyebrow dark-eyebrow"><span /> HOW JADAN WORKS</div>
              <h2>We don't own the fleet. We <em>own the coordination.</em></h2>
              <div className="intro-bottom">
                <p>Jadan Holdings operates a partner-fleet model tailored to each client programme. We work exclusively with vetted, licensed commercial operators under formal service-level agreements, with direct Co-Director oversight. That means clients have one accountable point of contact, planned backup on our end and a transport solution shaped around their actual requirements.</p>
                <a className="circle-link" href="#contact" aria-label="Contact Jadan"><ArrowUpRight /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div><span className="section-index light-index">02 — B2B TRANSPORT CAPABILITIES</span><h2>People in the right place.<br /><em>At the right time.</em></h2></div>
              <p>Local trade fulfilment for DMCs, corporate travel partners, event organisers and teams that need dependable ground transport capacity.</p>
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
            <div className="services-foot"><span>LOCAL TRADE FULFILMENT</span><span className="gold-line" /><span>JH / GROUND TRANSPORT</span></div>
          </div>
        </section>

        <section className="approach-section section-pad" id="fleet">
          <div className="container approach-layout">
            <div className="approach-visual" data-reveal>
              <div className="approach-photo" />
              <div className="visual-caption"><span>EXECUTIVE MULTI-PURPOSE VEHICLES</span><span>ILLUSTRATIVE IMAGE · ACTUAL UNIT CONFIRMED ON REQUEST</span></div>
              <div className="visual-number">JH<span>.</span></div>
            </div>
            <div className="approach-copy" data-reveal>
              <span className="section-index">03 — PARTNER FLEET</span>
              <h2>Executive comfort. <em>Programme-ready capacity.</em></h2>
              <p className="approach-lead">Our indicative fleet centres on late-model Hyundai Staria Executive / Luxury MPVs. Mercedes-Benz V-Class and Volkswagen Kombi / Caravelle equivalents may be arranged on request, subject to availability and programme requirements.</p>
              <div className="fleet-specs">
                <div><strong>Up to 8</strong><span>Passengers point-to-point</span></div>
                <div><strong>5–6</strong><span>Passengers with full luggage or golf bags</span></div>
              </div>
              <ul className="capability-list">{assurances.map((item) => <li key={item}><span><Check size={14} /></span>{item}</li>)}</ul>
              <p className="fleet-note">Vehicle photographs and unit-specific compliance documents are supplied for the assigned vehicles once programme requirements are confirmed.</p>
              <a className="button button-navy" href="#contact">Plan your fleet requirement <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="statement-section">
          <div className="statement-bg" />
          <div className="container statement-content" data-reveal>
            <span className="eyebrow"><span /> OUR ACCOUNTABILITY</span>
            <h2>Many moving parts.<br /><em>One point of contact.</em></h2>
            <p>Partner operators deliver the service under agreement. Jadan coordinates the programme, oversees delivery and remains accountable to the client.</p>
          </div>
        </section>

        <section className="programme-section section-pad" id="programme">
          <div className="container">
            <div className="programme-heading" data-reveal>
              <div><span className="section-index">04 — EVENT TRANSPORT / JANUARY 2027</span><h2>Kyalami race-week<br /><em>fleet support.</em></h2></div>
              <p>Indicative B2B trade options for the 4–12 January 2027 event window, with early standby from Sunday, 3 January. Tailored to DMCs and international event programmes.</p>
            </div>
            <div className="programme-meta">
              <span><strong>9 days</strong> / core event window</span><span><strong>60 km</strong> / included operating radius</span><span><strong>2–3 MPVs</strong> / indicative availability</span>
            </div>
            <div className="rate-grid" data-reveal>
              <article className="rate-card"><span className="rate-label">OPTION 01</span><h3>Two-vehicle core</h3><div className="rate-price">R148,000</div><p>2 Hyundai Staria MPVs for 9 days</p><small>Indicative B2B trade rate · excl. VAT</small></article>
              <article className="rate-card rate-featured"><span className="rate-label">OPTION 02</span><h3>Peak-day capacity</h3><div className="rate-price">R178,000</div><p>2 MPVs for 9 days, plus a 3rd MPV from 8–10 January</p><small>Indicative B2B trade rate · excl. VAT</small></article>
              <article className="rate-card"><span className="rate-label">OPTION 03</span><h3>Three-vehicle fleet</h3><div className="rate-price">R218,000</div><p>3 Hyundai Staria MPVs for 9 days</p><small>Indicative B2B trade rate · excl. VAT</small></article>
            </div>
            <div className="programme-footnote"><p><strong>Operating area:</strong> 60 km radius covering Midrand, Fourways, Sandton, Kyalami, Lanseria and O.R. Tambo International Airport.</p><p><strong>Excess mileage:</strong> R10.50/km beyond the included 60 km radius. All options are indicative, subject to final itinerary, operating hours, vehicle allocation and written confirmation.</p></div>
            <div className="programme-cta"><span>Need a different vehicle mix, shift pattern or programme duration?</span><a className="text-link" href="#contact">Request a tailored trade quote <ArrowUpRight size={15} /></a></div>
          </div>
        </section>

        <section className="events-section section-pad" id="events">
          <div className="container">
            <div className="events-heading" data-reveal>
              <div><span className="section-index">05 — EVENTS, LEISURE & TRAVEL</span><h2>Make the occasion.<br /><em>We'll move the people.</em></h2></div>
              <p>From a single-day outing to a multi-stop itinerary, Jadan can coordinate passenger transport for private groups, event organisers and travel partners across Gauteng and beyond by arrangement.</p>
            </div>
            <div className="events-grid">
              <article className="event-card" data-reveal>
                <div className="event-icon"><Flag /></div><span className="event-number">01 / GOLF & SPORT</span>
                <h3>Golf days & sporting events</h3>
                <p>Transport for golf days, corporate tournaments and sporting occasions, with space planning for passengers, clubs and event luggage.</p>
                <a href="#contact">Plan event transport <ArrowUpRight size={15} /></a>
              </article>
              <article className="event-card" data-reveal>
                <div className="event-icon"><CalendarDays /></div><span className="event-number">02 / LEISURE & OCCASIONS</span>
                <h3>Leisure days & group outings</h3>
                <p>Coordinated transfers for celebrations, dining experiences, private functions, day trips and special group occasions.</p>
                <a href="#contact">Arrange group movement <ArrowUpRight size={15} /></a>
              </article>
              <article className="event-card" data-reveal>
                <div className="event-icon"><Compass /></div><span className="event-number">03 / TRAVEL PARTNERS</span>
                <h3>Tailored travel packages</h3>
                <p>Flexible transport itineraries for local getaways, multi-stop journeys and destination experiences, developed with your travel or DMC partner.</p>
                <a href="#contact">Discuss an itinerary <ArrowUpRight size={15} /></a>
              </article>
            </div>
            <p className="events-note">Jadan provides and coordinates the ground transport component. Activities, accommodation, venue bookings, guides and other package inclusions are arranged separately or through the relevant travel partner, as agreed in writing. All services are subject to itinerary, vehicle availability and confirmation.</p>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy" data-reveal>
              <span className="section-index">06 — START A CONVERSATION</span>
              <h2>Let's plan your<br /><em>next movement.</em></h2>
              <p>Share your dates, passenger volumes, vehicle requirements and itinerary. We'll work with you to shape a fleet solution for your programme.</p>
              <div className="contact-details">
                <a href="tel:+27826775337"><span>DIRECT CONTACT</span>+27 82 677 5337</a>
                <a href="mailto:jadanholdings@outlook.com"><span>EMAIL</span>jadanholdings@outlook.com</a>
                <div><span>CO-DIRECTOR</span>Kaya Jajula</div>
              </div>
            </div>
            <div className="contact-form-wrap" data-reveal>
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>Your name<input required name="name" placeholder="Full name" /></label>
                <label>Business email<input required type="email" name="email" placeholder="name@company.com" /></label>
                <label>Programme requirement<select required name="service" defaultValue=""><option value="" disabled>Select a requirement</option><option>Dedicated fleet retainer</option><option>Event and crew rotations</option><option>Airport transfers</option><option>White-label transport fulfilment</option><option>Golf day or sporting event</option><option>Leisure event or group outing</option><option>Travel package / multi-stop itinerary</option><option>Other / tailored programme</option></select><ChevronDown className="select-chevron" size={16} /></label>
                <label>Dates, passenger numbers and itinerary<textarea name="message" rows={3} placeholder="Tell us about your programme..." /></label>
                <button className="button button-gold submit-button" type="submit">Continue to email <ArrowUpRight size={17} /></button>
                <p className="form-disclaimer">Your email app will open with the enquiry addressed to jadanholdings@outlook.com. Review the message and press Send to submit it.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-mark"><span>J</span><i /></span><span className="brand-copy"><strong>JADAN</strong><small>HOLDINGS LOGISTICS</small></span></a>
          <p>Ground transport, coordinated.<br /><span>One partner. Clear accountability.</span></p>
          <a href="mailto:jadanholdings@outlook.com" className="back-top">CONTACT JADAN <ArrowUpRight size={15} /></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Jadan Holdings (Pty) Ltd. All rights reserved.</span><span>FOURWAYS, GAUTENG · SOUTH AFRICA</span></div>
      </footer>
    </div>
  )
}

export default App
