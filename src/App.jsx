
import { useState } from "react";
import "./App.css";

const services = [
  {
    id: 1,
    title: "Luxury Weddings",
    image: "wedding.jpg",
    description:
      "Timeless celebrations crafted around your unique love story.",
  },
  {
    id: 2,
    title: "Corporate Events",
    image: "corporate.jpg",
    description:
      "Sophisticated experiences that elevate your brand.",
  },
  {
    id: 3,
    title: "Birthday Celebrations",
    image: "birthday.jpg",
    description:
      "Extraordinary celebrations for life's special milestones.",
  },
  {
    id: 4,
    title: "Destination Events",
    image: "destination.jpg",
    description:
      "Unforgettable experiences in breathtaking destinations.",
  },
  {
    id: 5,
    title: "Private Gatherings",
    image: "private.jpg",
    description:
      "Intimate occasions designed with elegance and intention.",
  },
  {
    id: 6,
    title: "Décor & Styling",
    image: "decor.jpg",
    description:
      "Thoughtfully curated spaces that bring your vision to life.",
  },
];

const gallery = [
  { image: "gallery-1.jpg", title: "Timeless Elegance" },
  { image: "gallery-2.jpg", title: "Beautiful Details" },
  { image: "gallery-3.jpg", title: "Unforgettable Evenings" },
  { image: "gallery-4.jpg", title: "Exceptional Experiences" },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your vision, preferences and expectations.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We curate a personalised concept around your occasion.",
  },
  {
    number: "03",
    title: "Plan",
    description:
      "Every detail, vendor and timeline is carefully coordinated.",
  },
  {
    number: "04",
    title: "Celebrate",
    description:
      "Enjoy your special day while we bring everything together.",
  },
];

const testimonials = [
  {
    quote:
      "Every detail felt personal. The entire celebration was more beautiful than we imagined.",
    name: "Aarav & Meera",
    event: "Wedding Celebration",
  },
  {
    quote:
      "Professional, creative and incredibly organised. A wonderful experience from start to finish.",
    name: "Rohan Shah",
    event: "Corporate Gala",
  },
  {
    quote:
      "They transformed our vision into something truly unforgettable.",
    name: "Ananya Patel",
    event: "Private Celebration",
  },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  event: "",
  date: "",
  guests: "",
  budget: "",
  message: "",
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(null);
  const [activeReview, setActiveReview] = useState(0);

  const today = new Date();

  const minDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted({ ...form });
    setForm(initialForm);
  }

  function nextReview() {
    setActiveReview(
      (previous) => (previous + 1) % testimonials.length
    );
  }

  function previousReview() {
    setActiveReview(
      (previous) =>
        (previous - 1 + testimonials.length) %
        testimonials.length
    );
  }

  return (
    <>
      {/* NAVIGATION */}

      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="logo" onClick={closeMenu}>
            ÉLITE<span>.</span>
            <small>EVENTS & EXPERIENCES</small>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div
            id="navigation"
            className={`nav-links ${menuOpen ? "open" : ""}`}
          >
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
            <a href="#process" onClick={closeMenu}>Our Process</a>

            <a
              href="#contact"
              className="nav-cta"
              onClick={closeMenu}
            >
              Plan Your Event ↗
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="container hero-content">
            <p className="eyebrow">
              EXCEPTIONAL EVENTS. TIMELESS MEMORIES.
            </p>

            <h1>
              Moments made
              <br />
              <em>extraordinary.</em>
            </h1>

            <div className="gold-line"></div>

            <p className="hero-description">
              Bespoke celebrations, exquisite details and
              unforgettable experiences. We transform your
              vision into something truly exceptional.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="button button-gold">
                Plan Your Event ↗
              </a>

              <a href="#portfolio" className="button button-outline">
                Explore Our Work
              </a>
            </div>
          </div>

          <div className="hero-bottom container">
            <span>CURATED WITH INTENTION.</span>
            <a href="#about">DISCOVER MORE ↓</a>
          </div>
        </section>

        {/* BRAND STRIP */}

        <section className="brand-strip">
          <div className="container brand-grid">
            <span>WEDDINGS</span>
            <i>✦</i>
            <span>CORPORATE</span>
            <i>✦</i>
            <span>CELEBRATIONS</span>
            <i>✦</i>
            <span>EXPERIENCES</span>
          </div>
        </section>

        {/* ABOUT */}

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-image">
              <img
                src="/images/about.jpg"
                alt="Elegant event venue and decorations"
                loading="lazy"
              />

              <div className="image-label">
                <span>THE ART OF</span>
                <strong>Celebration.</strong>
              </div>
            </div>

            <div className="about-content">
              <p className="eyebrow">01 — OUR PHILOSOPHY</p>

              <h2>
                Every occasion
                <br />
                deserves <em>magic.</em>
              </h2>

              <div className="gold-line"></div>

              <p>
                At Élite Events, we believe that extraordinary
                experiences are created through thoughtful
                details, genuine passion and impeccable planning.
              </p>

              <p>
                From intimate gatherings to grand celebrations,
                our approach combines creativity with precision
                to create moments that stay with you forever.
              </p>

              <a href="#services" className="text-link">
                Discover our services ↗
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">02 — WHAT WE DO</p>

              <h2>
                Designed for <em>every occasion.</em>
              </h2>

              <p>
                Personalised experiences. Beautifully executed.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.id}>
                  <div className="service-image">
                    <img
                      src={`/images/${service.image}`}
                      alt={service.title}
                      loading="lazy"
                    />

                    <span className="service-number">
                      {String(service.id).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <a
                      href="#contact"
                      onClick={() =>
                        setForm((previous) => ({
                          ...previous,
                          event: service.title,
                        }))
                      }
                    >
                      Enquire Now ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}

        <section className="section portfolio-section" id="portfolio">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">03 — THE EXPERIENCE</p>

              <h2>
                A collection of <em>beautiful moments.</em>
              </h2>

              <p>
                Inspiration for your next extraordinary occasion.
              </p>
            </div>

            <div className="gallery-grid">
              {gallery.map((item) => (
                <figure className="gallery-card" key={item.image}>
                  <img
                    src={`/images/${item.image}`}
                    alt={item.title}
                    loading="lazy"
                  />

                  <figcaption>
                    <span>ÉLITE INSPIRATION</span>
                    <h3>{item.title}</h3>
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="gallery-note">
              Concept portfolio featuring inspirational imagery.
            </p>
          </div>
        </section>

        {/* PROCESS */}

        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">04 — HOW WE WORK</p>

              <h2>
                From vision <em>to reality.</em>
              </h2>

              <p>
                A seamless journey from the first conversation
                to the final celebration.
              </p>
            </div>

            <div className="process-grid">
              {process.map((step) => (
                <article className="process-card" key={step.number}>
                  <span>{step.number}</span>
                  <div className="process-line"></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}

        <section className="section testimonial-section">
          <div className="container testimonial-container">
            <p className="eyebrow">05 — KIND WORDS</p>

            <div className="quote-mark">“</div>

            <div className="testimonial-content" aria-live="polite">
              <h2>{testimonials[activeReview].quote}</h2>

              <h3>{testimonials[activeReview].name}</h3>

              <p>{testimonials[activeReview].event}</p>
            </div>

            <div className="testimonial-controls">
              <button
                onClick={previousReview}
                aria-label="Previous testimonial"
              >
                ←
              </button>

              <span>
                {activeReview + 1} / {testimonials.length}
              </span>

              <button
                onClick={nextReview}
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>

            <p className="testimonial-note">
              Illustrative testimonials for this concept website.
            </p>
          </div>
        </section>

        {/* CONTACT */}

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-content">
              <p className="eyebrow">06 — LET'S CREATE TOGETHER</p>

              <h2>
                Your vision.
                <br />
                Our <em>expertise.</em>
              </h2>

              <div className="gold-line"></div>

              <p>
                Tell us about your dream event. Together,
                we can create an experience that is uniquely yours.
              </p>

              <div className="contact-detail">
                <span>LOCATION</span>
                <h3>Vadodara, Gujarat, India</h3>
              </div>

              <div className="contact-detail">
                <span>CONSULTATIONS</span>
                <h3>By Appointment</h3>
              </div>

              <div className="contact-detail">
                <span>AVAILABLE FOR</span>
                <h3>Local & Destination Events</h3>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Let's plan something beautiful.</h3>

              <p className="form-intro">
                Share a few details about your occasion.
              </p>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91"
                  pattern="[+0-9 ()-]{7,20}"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="event">Event Type</label>

                <select
                  id="event"
                  name="event"
                  value={form.event}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select event type</option>

                  {services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}

                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="date">Preferred Date</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={minDate}
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="guests">Estimated Guests</label>
                  <input
                    id="guests"
                    name="guests"
                    type="number"
                    min="1"
                    value={form.guests}
                    onChange={handleChange}
                    placeholder="100"
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="budget">Estimated Budget</label>

                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select budget range</option>
                  <option>Below ₹50,000</option>
                  <option>₹50,000 – ₹1 Lakh</option>
                  <option>₹1 Lakh – ₹5 Lakhs</option>
                  <option>₹5 Lakhs – ₹10 Lakhs</option>
                  <option>Above ₹10 Lakhs</option>
                  <option>Flexible / To be discussed</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">Tell Us About Your Vision</label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your ideas, preferences and special requirements..."
                />
              </div>

              <button type="submit" className="button submit-button">
                Preview Enquiry ↗
              </button>

              <p className="demo-notice">
                Demo form — information is not sent to any server.
              </p>

              {submitted && (
                <div className="success-message" role="status">
                  <strong>Enquiry preview created!</strong>

                  <p>
                    Thank you, {submitted.name}. Your enquiry for
                    {` ${submitted.event}`} on {submitted.date},
                    with {submitted.guests} guests, is ready.
                    No actual enquiry has been submitted.
                  </p>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo">
              ÉLITE<span>.</span>
              <small>EVENTS & EXPERIENCES</small>
            </a>

            <p>
              Exceptional events.
              <br />
              Extraordinary memories.
            </p>
          </div>

          <div>
            <h3>Explore</h3>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#process">Our Process</a>
          </div>

          <div>
            <h3>Our Expertise</h3>
            <a href="#services">Luxury Weddings</a>
            <a href="#services">Corporate Events</a>
            <a href="#services">Private Celebrations</a>
            <a href="#services">Destination Events</a>
          </div>

          <div>
            <h3>Let's Connect</h3>
            <p>Vadodara, Gujarat, India</p>
            <p>Concept Event Management Studio</p>
            <a href="#contact" className="footer-cta">
              Plan Your Event ↗
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>
            © {new Date().getFullYear()} Élite Events.
            Concept website.
          </p>

          <p>
            Designed & Developed by <strong>SASMIT STUDIO.</strong>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
