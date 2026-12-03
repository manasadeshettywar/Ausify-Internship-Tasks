import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import CategoryCard from '../components/ui/CategoryCard.jsx'
import ProductCard from '../components/ui/ProductCard.jsx'
import {
  CATEGORIES,
  EDITORIAL_IMAGES,
  NEW_ARRIVALS,
  TRENDING_PRODUCTS,
} from '../data/catalog.js'
import { useStore } from '../hooks/useStore.js'
import './HomePage.css'

function HomePage() {
  const { setStatusMessage } = useStore()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
      return
    }
    const targetId = location.hash.slice(1)
    const target = document.getElementById(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.')
      return
    }

    setEmailError('')
    setSubscribedEmail(trimmed)
    setEmail('')
    setStatusMessage('Email validated (demo preview — no email was sent).')
  }

  return (
    <>
      {/* 2. Hero Section */}
      <section id="hero" className="hero-section" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Seasonal Collection 2026</span>
            <h1 id="hero-heading" className="hero-title">
              Discover Your Everyday Style
            </h1>
            <p className="hero-subtitle">
              Thoughtfully selected products for modern living.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                <span>Shop Now</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a href="#categories" className="btn btn-secondary">
                Explore Categories
              </a>
            </div>

            <div className="hero-highlights">
              <div className="hero-highlight-item">
                <span className="hero-highlight-value">Curated Craft</span>
                <span className="hero-highlight-label">
                  Natural &amp; enduring materials
                </span>
              </div>
              <div className="hero-highlight-item">
                <span className="hero-highlight-value">Express Dispatch</span>
                <span className="hero-highlight-label">
                  Complimentary over $150
                </span>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <img
              src={EDITORIAL_IMAGES.hero}
              alt="Minimalist tailored coat, leather bag, and studio objects arranged in natural daylight"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* 3. Category Section */}
      <section
        id="categories"
        className="home-section"
        aria-labelledby="categories-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-title-group">
              <span className="eyebrow">Departments</span>
              <h2 id="categories-heading">Shop by Category</h2>
            </div>
            <Link to="/shop" className="section-link">
              <span>View All</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="card-grid-4">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trending Products */}
      <section
        id="trending"
        className="home-section"
        aria-labelledby="trending-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-title-group">
              <span className="eyebrow">Most Coveted</span>
              <h2 id="trending-heading">Trending Products</h2>
            </div>
            <Link to="/shop" className="section-link">
              <span>Shop All Trending</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="card-grid-4">
            {TRENDING_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Promotional Banner */}
      <section
        id="promo"
        className="promo-section"
        aria-labelledby="promo-heading"
      >
        <div className="container">
          <div className="promo-banner">
            <div className="promo-content">
              <span className="eyebrow promo-eyebrow">NOVA Signature Edit</span>
              <h2 id="promo-heading" className="promo-title">
                A Little More Style. A Lot More You.
              </h2>
              <p className="promo-copy">
                Elevated daily essentials engineered for quiet versatility —
                from tailored outerwear to sculptural accessories and acoustic
                objects.
              </p>
              <Link to="/shop" className="btn btn-accent">
                <span>Shop Collection</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="promo-media">
              <img
                src={EDITORIAL_IMAGES.promo}
                alt="Curated gold watch, eyewear, knitwear, and studio objects in warm sunlight"
                className="promo-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section
        id="new-arrivals"
        className="home-section"
        aria-labelledby="arrivals-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-title-group">
              <span className="eyebrow">Just Landed</span>
              <h2 id="arrivals-heading">New Arrivals</h2>
            </div>
            <Link to="/shop" className="section-link">
              <span>Explore New In</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="card-grid-4">
            {NEW_ARRIVALS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section
        id="newsletter"
        className="newsletter-section"
        aria-labelledby="newsletter-heading"
      >
        <div className="container newsletter-box">
          <div className="newsletter-copy">
            <span className="eyebrow">Private Dispatch</span>
            <h2 id="newsletter-heading">Stay in the Know with NOVA</h2>
            <p>
              Receive early access to seasonal drops, limited studio editions,
              and private editorial notes.
            </p>
          </div>

          <div className="newsletter-form-wrap">
            <form
              className="newsletter-form"
              onSubmit={handleNewsletterSubmit}
              aria-labelledby="newsletter-heading"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (emailError) setEmailError('')
                }}
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={emailError ? 'true' : undefined}
                aria-describedby={emailError ? 'newsletter-error' : undefined}
                required
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>

            {emailError ? (
              <p
                id="newsletter-error"
                className="newsletter-feedback is-error"
                role="alert"
              >
                {emailError}
              </p>
            ) : subscribedEmail ? (
              <p className="newsletter-feedback" role="status">
                <Check
                  size={15}
                  strokeWidth={2}
                  className="newsletter-check-icon"
                  aria-hidden="true"
                />
                <span>
                  Email validated for {subscribedEmail}. Newsletter signup is
                  simulated in this frontend preview.
                </span>
              </p>
            ) : (
              <p className="newsletter-note">
                Thoughtful dispatches only. Unsubscribe anytime.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
