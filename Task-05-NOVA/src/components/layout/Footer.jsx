import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { useStore } from '../../hooks/useStore.js'
import './Footer.css'

function Footer() {
  const { setStatusMessage } = useStore()

  const handlePlaceholderLink = (e, label) => {
    e.preventDefault()
    setStatusMessage(`${label} is a static placeholder in this local preview.`)
  }

  return (
    <footer className="nova-footer">
      <div className="container">
        <div className="nova-footer-grid">
          <div className="nova-footer-brand-col">
            <Link to="/" className="nova-footer-logo">
              NOVA
            </Link>
            <p className="nova-footer-about">
              Curated minimalist essentials designed for modern everyday living.
              Focused on enduring silhouettes, tactile materials, and quiet
              utility.
            </p>
            <div className="nova-footer-social" aria-label="Social media">
              <a
                href="#instagram"
                className="nova-social-link"
                aria-label="NOVA on Instagram"
                onClick={(e) => handlePlaceholderLink(e, 'Instagram')}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#twitter"
                className="nova-social-link"
                aria-label="NOVA on X"
                onClick={(e) => handlePlaceholderLink(e, 'X / Twitter')}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l16 16" />
                  <path d="M20 4L4 20" />
                </svg>
              </a>
              <a
                href="#youtube"
                className="nova-social-link"
                aria-label="NOVA on YouTube"
                onClick={(e) => handlePlaceholderLink(e, 'YouTube')}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6z" />
                </svg>
              </a>
              <a
                href="mailto:care@novastudio.example"
                className="nova-social-link"
                aria-label="Email NOVA Studio"
              >
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="nova-footer-col">
            <h2 className="nova-footer-heading">About NOVA</h2>
            <ul className="nova-footer-links">
              <li>
                <Link to="/#hero" className="nova-footer-link">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/#promo" className="nova-footer-link">
                  Design Philosophy
                </Link>
              </li>
              <li>
                <Link to="/#categories" className="nova-footer-link">
                  Materials &amp; Craft
                </Link>
              </li>
              <li>
                <Link to="/#newsletter" className="nova-footer-link">
                  Journal &amp; Updates
                </Link>
              </li>
            </ul>
          </div>

          <div className="nova-footer-col">
            <h2 className="nova-footer-heading">Customer Support</h2>
            <ul className="nova-footer-links">
              <li>
                <Link to="/#newsletter" className="nova-footer-link">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/shop" className="nova-footer-link">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="nova-footer-link">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/account" className="nova-footer-link">
                  Member Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="nova-footer-col">
            <h2 className="nova-footer-heading">Shopping Information</h2>
            <ul className="nova-footer-links">
              <li>
                <Link to="/#trending" className="nova-footer-link">
                  Trending Edit
                </Link>
              </li>
              <li>
                <Link to="/#new-arrivals" className="nova-footer-link">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop" className="nova-footer-link">
                  All Collections
                </Link>
              </li>
              <li>
                <Link to="/cart" className="nova-footer-link">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="nova-footer-bottom">
          <p>&copy; 2026 NOVA Studio. All rights reserved.</p>
          <div className="nova-footer-legal">
            <a
              href="#privacy"
              className="nova-footer-link"
              onClick={(e) => handlePlaceholderLink(e, 'Privacy Policy')}
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="nova-footer-link"
              onClick={(e) => handlePlaceholderLink(e, 'Terms of Service')}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
