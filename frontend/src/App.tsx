import { FormEvent, MouseEvent, TouchEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  ChevronRight,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  X
} from 'lucide-react';

type GalleryCategory = 'all' | 'bridal' | 'engagement' | 'party' | 'details';

type GalleryItem = {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  image: string;
  note: string;
};

type FormState = {
  name: string;
  phone: string;
  eventDate: string;
  location: string;
  service: string;
  message: string;
};

const gallery: GalleryItem[] = [
  {
    id: 'bridal-ceremony',
    category: 'bridal',
    title: 'Ceremony Bridal Glow',
    image: '/images/hero-bride.jpeg',
    note: 'Traditional red bridal styling with defined eyes, polished base and jewelry-ready balance.'
  },
  {
    id: 'bridal-couple',
    category: 'bridal',
    title: 'Classic Wedding Portrait',
    image: '/images/bridal-couple.jpeg',
    note: 'Soft yet camera-ready bridal finish for stage lights and wedding photography.'
  },
  {
    id: 'bridal-red',
    category: 'bridal',
    title: 'Red Bridal Elegance',
    image: '/images/bridal-red.jpeg',
    note: 'A timeless bridal look with warm complexion work and graceful veil styling.'
  },
  {
    id: 'reception',
    category: 'engagement',
    title: 'Reception Statement Look',
    image: '/images/bridal-red-close.jpeg',
    note: 'A polished reception finish with luminous skin and soft sculpting.'
  },
  {
    id: 'blue-look',
    category: 'engagement',
    title: 'Engagement Blue Ensemble',
    image: '/images/event-blue-full.jpeg',
    note: 'Structured eyes, highlighted cheeks and elegant styling for engagement functions.'
  },
  {
    id: 'blue-close',
    category: 'details',
    title: 'Jewellery & Hair Detail',
    image: '/images/event-blue-close.jpeg',
    note: 'Close-up detail work that frames jewellery, hair and camera angles.'
  },
  {
    id: 'green-bridal',
    category: 'bridal',
    title: 'Green Bridal Portrait',
    image: '/images/bridal-green.jpeg',
    note: 'A graceful bridal expression with warm blush, balanced eyes and traditional styling.'
  },
  {
    id: 'saree-soft',
    category: 'party',
    title: 'Soft Saree Glam',
    image: '/images/bridal-saree.jpeg',
    note: 'Refined party makeup with a soft base and understated eye definition.'
  },
  {
    id: 'party-glam',
    category: 'party',
    title: 'Party Ready Finish',
    image: '/images/party-glam.jpeg',
    note: 'A breathable event look designed for long functions and natural movement.'
  },
  {
    id: 'eye-detail',
    category: 'details',
    title: 'Eye & Skin Detail',
    image: '/images/detail-eyes.jpeg',
    note: 'Close-up eye work, blush placement and jewellery-friendly finishing.'
  },
  {
    id: 'hand-detail',
    category: 'details',
    title: 'Bridal Detail Frame',
    image: '/images/detail-hands.jpeg',
    note: 'A detail frame for hand jewellery, nail finish and bridal accessories.'
  },
  {
    id: 'black-party',
    category: 'party',
    title: 'Modern Party Glam',
    image: '/images/event-black.jpeg',
    note: 'Modern occasion makeup with softly defined eyes and glossy neutral lips.'
  }
];

const services = [
  ['Party Makeup', 'Rs 3,500', 'Soft glam and event-ready makeup'],
  ['Engagement Makeup', 'Rs 12,000', 'Camera-ready engagement and ring ceremony look'],
  ['Bridal HD Makeup', 'Rs 15,000', 'HD products with a clean bridal finish'],
  ['Bridal Airbrush Makeup', 'Rs 18,000', 'Premium long-wear airbrush bridal look'],
  ['Reception Bride HD', 'Rs 12,000', 'Reception-ready HD bridal styling'],
  ['Airbrush Makeup', 'Rs 15,000', 'Airbrush base with polished detailing']
];

const categories: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'party', label: 'Party' },
  { id: 'details', label: 'Details' }
];

const initialForm: FormState = {
  name: '',
  phone: '',
  eventDate: '',
  location: '',
  service: 'Bridal HD Makeup',
  message: ''
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [slider, setSlider] = useState(50);
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const stop = () => {
      draggingRef.current = false;
    };
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    return () => {
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchend', stop);
    };
  }, []);

  const filteredGallery = useMemo(
    () => (category === 'all' ? gallery : gallery.filter((item) => item.category === category)),
    [category]
  );

  const updateSlider = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSlider(Math.max(0, Math.min(100, next)));
  };

  const handleSliderMouse = (event: MouseEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSlider(event.clientX);
  };

  const handleSliderTouch = (event: TouchEvent<HTMLDivElement>) => {
    updateSlider(event.touches[0].clientX);
  };


          const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            setStatus('sending');
            setStatusMessage('');

            const saved = JSON.parse(localStorage.getItem('jyotsnaBookingInquiries') || '[]') as Array<FormState & { id: string; createdAt: string }>;
            const inquiry = {
              ...form,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString()
            };
            localStorage.setItem('jyotsnaBookingInquiries', JSON.stringify([inquiry, ...saved].slice(0, 25)));

            setStatus('success');
            setStatusMessage('Inquiry saved in this browser. Contact Jyotsna at 6389305555 or on Instagram to confirm date availability.');
            setForm(initialForm);
          };

  const navLinks = [
    ['About', '#about'],
    ['Gallery', '#gallery'],
    ['Transformations', '#transformations'],
    ['Services', '#services'],
    ['Booking', '#booking']
  ];

  return (
    <div className="site-shell">
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <div className="top-note">
          <Sparkles size={16} />
          Now booking bridal, engagement and party makeup in Lucknow
        </div>
        <nav className="nav">
          <a className="brand" href="#home" aria-label="Jyotsna Sharma Makeovers home">
            <span>Jyotsna Sharma</span>
            <small>Makeovers | Lucknow</small>
          </a>

          <div className="nav-links">
            {navLinks.map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>

          <a href="#booking" className="nav-cta">
            Reserve Date
          </a>

          <button className="menu-button" type="button" onClick={() => setIsMenuOpen(true)} aria-label="Open menu">
            <Menu />
          </button>
          <span className="scroll-progress" style={{ width: `${progress}%` }} />
        </nav>
      </header>

      <div className={`mobile-menu ${isMenuOpen ? 'mobile-menu--open' : ''}`} onClick={() => setIsMenuOpen(false)}>
        <aside onClick={(event) => event.stopPropagation()}>
          <button type="button" className="menu-close" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
            <X />
          </button>
          <span className="eyebrow">Menu</span>
          {navLinks.map(([label, href], index) => (
            <a href={href} key={href} onClick={() => setIsMenuOpen(false)}>
              0{index + 1} / {label}
            </a>
          ))}
          <div className="mobile-contact">
            <p>Lucknow based makeup artist</p>
            <p>@jyotsna2404makeovers_lucknow</p>
          </div>
        </aside>
      </div>

      <main>
        <section id="home" className="hero">
          <img className="hero-bg" src="/images/hero-bride.jpeg" alt="Jyotsna Sharma bridal makeup hero portrait" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="eyebrow">Premium Bridal Artistry</span>
            <h1>
              Jyotsna Sharma <span>Makeovers</span>
            </h1>
            <p>
              Camera-ready bridal, engagement, reception and party makeup crafted for Indian wedding functions in
              Lucknow.
            </p>
            <div className="hero-actions">
              <a href="#gallery" className="button button-primary">
                View Gallery <ChevronRight size={17} />
              </a>
              <a href="#services" className="button button-secondary">
                See Pricing
              </a>
            </div>
          </div>
          <div className="hero-card">
            <span>Signature</span>
            <strong>HD + Airbrush</strong>
            <small>Lashes, lenses and premium products included with selected looks.</small>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="about-media">
            <img src="/images/artist.jpeg" alt="Jyotsna Sharma makeup artist portrait" />
          </div>
          <div className="about-copy">
            <span className="eyebrow">Artist Intro</span>
            <h2>Soft polish, defined eyes and elegant bridal finishing.</h2>
            <p>
              Jyotsna Sharma is a Lucknow-based makeup artist creating polished bridal, engagement, reception and
              party looks. Her portfolio focuses on camera-ready skin, balanced eye definition, refined draping and
              elegant finishes for Indian wedding functions.
            </p>
            <div className="contact-strip">
              <span>
                <MapPin size={17} /> Lucknow
              </span>
              <span>
                <Phone size={17} /> 6389305555
              </span>
              <span>
                <Instagram size={17} /> @jyotsna2404makeovers_lucknow
              </span>
            </div>
          </div>
        </section>

        <section id="gallery" className="section gallery-section">
          <div className="section-heading">
            <span className="eyebrow">Curated Work</span>
            <h2>Gallery of bridal and occasion looks</h2>
            <p>Real portfolio images arranged for fast browsing, comparison and enquiry.</p>
          </div>

          <div className="filters" aria-label="Gallery filters">
            {categories.map((item) => (
              <button
                type="button"
                key={item.id}
                className={category === item.id ? 'active' : ''}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredGallery.map((item) => (
              <button className="gallery-item" key={item.id} type="button" onClick={() => setSelectedItem(item)}>
                <img src={item.image} alt={item.title} />
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>
        </section>

        <section id="transformations" className="section transformations">
          <div className="section-heading">
            <span className="eyebrow">Before & After</span>
            <h2>Transformation proof, made interactive</h2>
            <p>Drag the handle to compare base prep and complete styling.</p>
          </div>

          <div className="transformation-showcase">
            <div className="transformation-copy">
              <span className="eyebrow">Drag Compare</span>
              <h3>From natural skin prep to complete bridal styling</h3>
              <p>
                The slider uses a consistent portrait frame so the base, eye definition, jewellery balance and final
                bridal finish are easier to compare.
              </p>
            </div>

            <div
              ref={sliderRef}
              className="before-after"
              onMouseMove={handleSliderMouse}
              onTouchMove={handleSliderTouch}
            >
              <img className="ba-image" src="/images/before-2.jpeg" alt="Before makeup transformation" />
              <div className="after-layer" style={{ width: `${slider}%` }}>
                <img className="ba-image" src="/images/after-2.jpeg" alt="After makeup transformation" />
              </div>
              <button
                type="button"
                className="slider-handle"
                style={{ left: `${slider}%` }}
                onMouseDown={() => {
                  draggingRef.current = true;
                }}
                onTouchStart={() => {
                  draggingRef.current = true;
                }}
                aria-label="Drag to compare before and after"
              >
                <span />
              </button>
              <div className="ba-labels">
                <span>Before Makeup</span>
                <span>After Bridal Look</span>
              </div>
            </div>
          </div>

          <div className="transformation-pair">
            <article>
              <img src="/images/before-1.jpeg" alt="Before makeup transformation natural face" />
              <span>Before</span>
              <strong>Natural Face</strong>
            </article>
            <article>
              <img src="/images/after-1.jpeg" alt="After makeup transformation complete look" />
              <span>After</span>
              <strong>Complete Look</strong>
            </article>
            <article>
              <img src="/images/after-detail.jpeg" alt="Bridal makeup detail after transformation" />
              <span>Detail</span>
              <strong>Jewellery & Finish</strong>
            </article>
          </div>
        </section>

        <section id="services" className="section services">
          <div className="section-heading">
            <span className="eyebrow">Rate Card</span>
            <h2>Services and pricing</h2>
            <p>Clear makeup packages from the artist's service notes.</p>
          </div>

          <div className="service-grid">
            {services.map(([name, price, description]) => (
              <article className="service-card" key={name}>
                <span>{name}</span>
                <strong>{price}</strong>
                <p>{description}</p>
                <button
                  type="button"
                  onClick={() => {
                    setForm((current) => ({ ...current, service: name }));
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Enquire
                </button>
              </article>
            ))}
          </div>

          <div className="included">
            <Sparkles />
            <p>Eyelashes, lenses, HD products and airbrush makeup options. Venue makeup provider details can be confirmed during booking.</p>
          </div>
        </section>

        <section id="booking" className="section booking">
          <div className="booking-info">
            <span className="eyebrow">Reservations</span>
            <h2>Book your wedding look</h2>
            <p>
              Share the function date, city and preferred service. This frontend-only form saves enquiries locally
              in your browser for review while editing the site.
            </p>
            <div className="booking-lines">
              <span>
                <MapPin /> Lucknow
              </span>
              <span>
                <Instagram /> @jyotsna2404makeovers_lucknow
              </span>
              <span>
                <Phone /> 6389305555
              </span>
              <span>
                <CalendarDays /> Bridal, engagement, party and reception makeup
              </span>
            </div>
          </div>

          <form className="booking-form" onSubmit={submitInquiry}>
            <label>
              Full Name
              <input
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Bride / client name"
              />
            </label>
            <label>
              Phone / WhatsApp
              <input
                required
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                placeholder="+91..."
              />
            </label>
            <label>
              Function Date
              <input
                required
                type="date"
                value={form.eventDate}
                onChange={(event) => setForm({ ...form, eventDate: event.target.value })}
              />
            </label>
            <label>
              Venue / City
              <input
                required
                value={form.location}
                onChange={(event) => setForm({ ...form, location: event.target.value })}
                placeholder="Lucknow, Kanpur, etc."
              />
            </label>
            <label className="wide">
              Preferred Service
              <select value={form.service} onChange={(event) => setForm({ ...form, service: event.target.value })}>
                {services.map(([name]) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
            <label className="wide">
              Function Details
              <textarea
                rows={4}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                placeholder="Share functions, outfit colors, timing, draping needs..."
              />
            </label>
            <button className="submit-button" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Request Availability'} <Send size={16} />
            </button>
            {statusMessage && <p className={`form-status ${status}`}>{statusMessage}</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>Jyotsna Sharma Makeovers</strong>
          <p>Bridal, engagement, reception and party makeup in Lucknow. Call / WhatsApp: 6389305555.</p>
        </div>
        <div className="footer-icons">
          <a href="https://www.instagram.com/jyotsna2404makeovers_lucknow" aria-label="Instagram">
            <Instagram />
          </a>
          <a href="tel:6389305555" aria-label="Call Jyotsna Sharma Makeovers">
            <Phone />
          </a>
          <a href="#booking" aria-label="Email or message inquiry">
            <Mail />
          </a>
        </div>
      </footer>

      {selectedItem && (
        <div className="modal" onClick={() => setSelectedItem(null)}>
          <article onClick={(event) => event.stopPropagation()}>
            <button type="button" className="menu-close" onClick={() => setSelectedItem(null)} aria-label="Close gallery item">
              <X />
            </button>
            <img src={selectedItem.image} alt={selectedItem.title} />
            <span className="eyebrow">{selectedItem.category}</span>
            <h3>{selectedItem.title}</h3>
            <p>{selectedItem.note}</p>
            <button
              type="button"
              className="button button-primary"
              onClick={() => {
                setForm((current) => ({ ...current, message: `Interested in look: ${selectedItem.title}` }));
                setSelectedItem(null);
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Enquire This Look
            </button>
          </article>
        </div>
      )}
    </div>
  );
}

export default App;
