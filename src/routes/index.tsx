import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Quote,
  Star,
  Trees,
  UtensilsCrossed,
  Waves,
  X,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const experiences = [
  {
    number: '01',
    icon: UtensilsCrossed,
    title: 'Open-fire kitchen',
    text: 'Slow-grilled nyama, generous platters and bright garden sides, made for sharing.',
    className: 'experience-food',
  },
  {
    number: '02',
    icon: Waves,
    title: 'Poolside hours',
    text: 'Separate adult and children’s pools, with a lifeguard on duty during opening hours.',
    className: 'experience-pool',
  },
  {
    number: '03',
    icon: Trees,
    title: 'Room to play',
    text: 'A spacious Lunar Park, lawns and shaded corners for long, easy family afternoons.',
    className: 'experience-play',
  },
]

const reviews = [
  {
    name: 'Winnie Qareh',
    rating: 4,
    tag: 'Food',
    quote:
      'I enjoyed their mutton so much. There’s a spacious, fun section for kids and both indoor and outdoor spaces.',
  },
  {
    name: 'Langat Peter',
    rating: 4,
    tag: 'Family',
    quote:
      'Great facilities and very kid-friendly at Lunar Park. I would return on a cool, slow day and enjoy the poolside ambience.',
  },
  {
    name: 'Joan Kamunge',
    rating: 5,
    tag: 'Pool',
    quote:
      'The food was good and the lifeguard was always around. There is ample parking and beautiful space for photos.',
  },
  {
    name: 'Charles Kariuki',
    rating: 4,
    tag: 'Value',
    quote:
      'Perfect for relaxing with family and children. The pools are clean, the playground is well equipped, and it is pocket-friendly.',
  },
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [activeReview, setActiveReview] = useState(0)
  const [availabilityChecked, setAvailabilityChecked] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const changeReview = (direction: number) => {
    setActiveReview(
      (current) => (current + direction + reviews.length) % reviews.length,
    )
  }

  return (
    <main>
      <div className="announcement">
        <span>Open daily from 8:00 AM</span>
        <span className="announcement-dot" />
        <span>Thika Road, Nairobi</span>
      </div>

      <header className="site-header">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Rio Breeze home">
          <span className="brand-mark">RB</span>
          <span className="brand-copy">
            <strong>Rio Breeze</strong>
            <small>Restaurant · Pool · Play</small>
          </span>
        </button>

        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          <button onClick={() => scrollTo('experience')}>Experience</button>
          <button onClick={() => scrollTo('menu')}>Eat & drink</button>
          <button onClick={() => scrollTo('reviews')}>Guest notes</button>
          <button onClick={() => scrollTo('visit')}>Visit</button>
        </nav>

        <button className="header-cta" onClick={() => setBookingOpen(true)}>
          Plan your day <ArrowRight size={17} />
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy reveal reveal-one">
          <p className="eyebrow"><span /> Nairobi’s family escape</p>
          <h1>Good food.<br />Bare feet.<br /><em>Easy days.</em></h1>
          <p className="hero-intro">
            A generous garden restaurant where smoky nyama, poolside afternoons and happy kids all share one table.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => setBookingOpen(true)}>
              Check availability <CalendarDays size={18} />
            </button>
            <button className="text-button" onClick={() => scrollTo('experience')}>
              Explore the grounds <ArrowDown size={17} />
            </button>
          </div>
        </div>

        <div className="hero-art reveal reveal-two" aria-label="Illustration of a family poolside restaurant">
          <div className="sun-disc" />
          <div className="palm palm-one"><i /><i /><i /><i /><i /><b /></div>
          <div className="palm palm-two"><i /><i /><i /><i /><b /></div>
          <div className="hero-building">
            <div className="awning" />
            <div className="building-window" />
            <div className="building-door" />
          </div>
          <div className="pool-shape"><div className="pool-line line-one" /><div className="pool-line line-two" /></div>
          <div className="umbrella"><span /><b /></div>
          <div className="lounger" />
          <div className="hero-badge">
            <strong>4.0</strong>
            <div><span className="stars">★★★★</span><span className="star-muted">★</span><small>476 Google reviews</small></div>
          </div>
        </div>

        <div className="quick-facts reveal reveal-three">
          <div><Clock3 /><span><small>Today</small>8 AM – 10 PM</span></div>
          <div><MapPin /><span><small>Find us</small>Thika Road</span></div>
          <div><span className="fact-number">80+</span><span><small>Easy arrival</small>Parking spaces</span></div>
        </div>
      </section>

      <section className="marquee" aria-label="Highlights">
        <div>NYAMA CHOMA <span>✦</span> FAMILY DAYS <span>✦</span> POOLSIDE LUNCH <span>✦</span> LUNAR PARK <span>✦</span> GARDEN EVENTS <span>✦</span> NYAMA CHOMA</div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <p className="eyebrow"><span /> One place, everyone happy</p>
          <h2>Come hungry.<br /><em>Stay all day.</em></h2>
          <p>Build your day your way—start at the table, drift to the pool, then let the little ones run wild.</p>
        </div>
        <div className="experience-grid">
          {experiences.map((experience) => {
            const Icon = experience.icon
            return (
              <article className={`experience-card ${experience.className}`} key={experience.title}>
                <span className="card-number">{experience.number}</span>
                <div className="experience-icon"><Icon strokeWidth={1.4} /></div>
                <div>
                  <h3>{experience.title}</h3>
                  <p>{experience.text}</p>
                </div>
                <button onClick={() => scrollTo(experience.number === '01' ? 'menu' : 'visit')} aria-label={`Learn more about ${experience.title}`}>
                  <ArrowRight />
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-visual">
          <div className="plate">
            <span className="meat meat-one" /><span className="meat meat-two" /><span className="meat meat-three" />
            <span className="greens green-one" /><span className="greens green-two" /><span className="greens green-three" />
            <span className="tomato tomato-one" /><span className="tomato tomato-two" />
          </div>
          <div className="menu-stamp">FIRE<br />& FEAST</div>
          <p>Grilled slowly.<br />Shared generously.</p>
        </div>
        <div className="menu-copy">
          <p className="eyebrow light"><span /> From our kitchen</p>
          <h2>The grill is<br /><em>always on.</em></h2>
          <p className="menu-description">Our kitchen leans into the food that brings people together: charred edges, big platters and familiar Kenyan flavour.</p>
          <div className="menu-list">
            <div><span>Mutton choma</span><i /><strong>House favourite</strong></div>
            <div><span>Family mixed grill</span><i /><strong>Made to share</strong></div>
            <div><span>Garden sides</span><i /><strong>Fresh daily</strong></div>
            <div><span>Kids’ favourites</span><i /><strong>Little portions</strong></div>
          </div>
          <button className="outline-button" onClick={() => setBookingOpen(true)}>Reserve a table <ArrowRight /></button>
        </div>
      </section>

      <section className="reviews-section" id="reviews">
        <div className="reviews-summary">
          <p className="eyebrow"><span /> From the guest book</p>
          <div className="rating-lockup"><strong>4.0</strong><div><span>★★★★<i>★</i></span><small>Based on 476 Google reviews</small></div></div>
          <p>Real notes from family lunches, easy pool days and celebrations across the years.</p>
        </div>
        <article className="review-card" key={activeReview}>
          <Quote className="quote-icon" />
          <div className="review-stars">{Array.from({ length: 5 }).map((_, index) => <Star key={index} fill={index < reviews[activeReview].rating ? 'currentColor' : 'none'} />)}</div>
          <blockquote>“{reviews[activeReview].quote}”</blockquote>
          <footer><div className="avatar">{reviews[activeReview].name.split(' ').map((name) => name[0]).join('')}</div><div><strong>{reviews[activeReview].name}</strong><small>Google review · {reviews[activeReview].tag}</small></div></footer>
          <div className="review-controls">
            <button onClick={() => changeReview(-1)} aria-label="Previous review"><ChevronLeft /></button>
            <span>{String(activeReview + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}</span>
            <button onClick={() => changeReview(1)} aria-label="Next review"><ChevronRight /></button>
          </div>
        </article>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-map" aria-label="Stylized location map">
          <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" />
          <div className="map-water" />
          <span className="map-label label-one">THIKA ROAD</span><span className="map-label label-two">NAIROBI</span>
          <div className="map-pin"><MapPin fill="currentColor" /><span>Rio Breeze</span></div>
        </div>
        <div className="visit-copy">
          <p className="eyebrow"><span /> Make a day of it</p>
          <h2>Your table is<br /><em>waiting.</em></h2>
          <div className="visit-details">
            <div><Clock3 /><span><small>Opening hours</small>Daily · 8:00 AM – 10:00 PM</span></div>
            <div><MapPin /><span><small>Location</small>Off Thika Road, Nairobi</span></div>
            <div><Phone /><span><small>Reservations</small>0721 148 483</span></div>
          </div>
          <button className="primary-button" onClick={() => setBookingOpen(true)}>Plan your visit <CalendarDays /></button>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><span className="brand-mark">RB</span><div><strong>Rio Breeze</strong><small>Good days live here.</small></div></div>
        <p>Restaurant · Swimming · Lunar Park · Events</p>
        <div className="social-links"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Visit Rio Breeze on Instagram"><Instagram /></a><a href="tel:+254721148483" aria-label="Call Rio Breeze"><Phone /></a></div>
        <small className="copyright">© {new Date().getFullYear()} Rio Breeze. All rights reserved.</small>
      </footer>

      {bookingOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setBookingOpen(false)}>
          <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Close"><X /></button>
            {!availabilityChecked ? (
              <>
                <p className="eyebrow"><span /> Plan an easy day</p>
                <h2 id="booking-title">Check availability</h2>
                <p>Choose a date and group size. We’ll show you the best fit for your day.</p>
                <form onSubmit={(event) => { event.preventDefault(); setAvailabilityChecked(true) }}>
                  <label>Date<input type="date" defaultValue="2026-07-12" required /></label>
                  <div className="form-row">
                    <label>Arrival<select defaultValue="12:30"><option>10:00</option><option>12:30</option><option>15:00</option><option>18:00</option></select></label>
                    <label>Guests<select defaultValue="4"><option value="2">2 guests</option><option value="4">4 guests</option><option value="6">6 guests</option><option value="8">8+ guests</option></select></label>
                  </div>
                  <label>Plan<select defaultValue="restaurant"><option value="restaurant">Restaurant table</option><option value="day">Pool & family day</option><option value="event">Private event</option></select></label>
                  <button className="primary-button" type="submit">Check my date <ArrowRight /></button>
                </form>
              </>
            ) : (
              <div className="availability-result">
                <div className="success-icon"><Check /></div>
                <p className="eyebrow"><span /> Good news</p>
                <h2 id="booking-title">Your day looks open.</h2>
                <p>Tables and pool-day spaces are currently available. Call the reservations desk to confirm your preferred spot.</p>
                <a className="primary-button" href="tel:+254721148483"><Phone /> Call 0721 148 483</a>
                <button className="text-button" onClick={() => setAvailabilityChecked(false)}>Check another date</button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  )
}
