import { useMemo, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { ALL_PRODUCTS } from '../../data/catalog.js'
import { useStore } from '../../hooks/useStore.js'
import { formatCurrency } from '../../utils/formatCurrency.js'
import { searchProducts } from '../../utils/searchProducts.js'
import './Header.css'

function Header() {
  const {
    cartCount,
    wishlistCount,
    searchQuery,
    setSearchQuery,
    setStatusMessage,
  } = useStore()

  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  const trimmedQuery = searchQuery.trim()

  const searchResults = useMemo(
    () => searchProducts(ALL_PRODUCTS, searchQuery),
    [searchQuery],
  )

  const closeDrawers = () => {
    setIsMobileMenuOpen(false)
    setIsSearchOpen(false)
  }

  const handleSectionNav = (sectionId) => {
    closeDrawers()
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate(`/#${sectionId}`)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!trimmedQuery) {
      setStatusMessage(`Showing all ${ALL_PRODUCTS.length} products.`)
      return
    }
    setStatusMessage(
      searchResults.length > 0
        ? `Found ${searchResults.length} ${
            searchResults.length === 1 ? 'product' : 'products'
          } for "${trimmedQuery}".`
        : `No products found for "${trimmedQuery}".`,
    )
    if (location.pathname === '/shop') {
      const params = new URLSearchParams(location.search)
      params.set('q', trimmedQuery)
      navigate(`/shop?${params.toString()}`)
    } else {
      navigate(`/shop?q=${encodeURIComponent(trimmedQuery)}`)
    }
    setIsSearchOpen(false)
  }

  return (
    <header className="nova-header">
      <div className="container nova-header-inner">
        <div className="nova-header-left">
          <button
            type="button"
            className="nova-menu-toggle"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setIsSearchOpen(false)
              setIsMobileMenuOpen((prev) => !prev)
            }}
          >
            {isMobileMenuOpen ? (
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <Link to="/" className="nova-brand" onClick={closeDrawers}>
            NOVA
          </Link>
        </div>

        <nav className="nova-nav" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nova-nav-link${isActive ? ' is-active' : ''}`
            }
            onClick={closeDrawers}
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `nova-nav-link${isActive ? ' is-active' : ''}`
            }
            onClick={closeDrawers}
          >
            Shop
          </NavLink>
          <a
            href="#categories"
            className="nova-nav-link"
            onClick={(e) => {
              e.preventDefault()
              handleSectionNav('categories')
            }}
          >
            Categories
          </a>
          <a
            href="#new-arrivals"
            className="nova-nav-link"
            onClick={(e) => {
              e.preventDefault()
              handleSectionNav('new-arrivals')
            }}
          >
            New Arrivals
          </a>
        </nav>

        <div className="nova-header-actions">
          <button
            type="button"
            className="nova-icon-btn"
            aria-label="Toggle search"
            aria-expanded={isSearchOpen}
            aria-controls="header-search-panel"
            onClick={() => {
              setIsMobileMenuOpen(false)
              setIsSearchOpen((prev) => !prev)
            }}
          >
            <Search size={19} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <Link
            to="/account"
            className="nova-icon-btn"
            aria-label="Account"
            onClick={closeDrawers}
          >
            <User size={19} strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <Link
            to="/wishlist"
            className="nova-icon-btn"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            onClick={closeDrawers}
          >
            <Heart
              size={19}
              strokeWidth={1.75}
              fill={wishlistCount > 0 ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            {wishlistCount > 0 ? (
              <span className="nova-count-badge is-accent">
                {wishlistCount}
              </span>
            ) : null}
          </Link>

          <Link
            to="/cart"
            className="nova-icon-btn"
            aria-label={`Shopping bag (${cartCount} items)`}
            onClick={closeDrawers}
          >
            <ShoppingBag size={19} strokeWidth={1.75} aria-hidden="true" />
            <span className="nova-count-badge">{cartCount}</span>
          </Link>
        </div>
      </div>

      {isSearchOpen ? (
        <div id="header-search-panel" className="nova-search-panel">
          <div className="container">
            <search>
              <form
                className="nova-search-form"
                onSubmit={handleSearchSubmit}
                role="search"
              >
                <label htmlFor="nova-search-input" className="sr-only">
                  Search NOVA products
                </label>
                <Search size={18} strokeWidth={1.75} aria-hidden="true" />
                <input
                  id="nova-search-input"
                  name="q"
                  type="text"
                  inputMode="search"
                  className="nova-search-input"
                  placeholder="Search by product name or category (e.g. wool, footwear, watch)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setIsSearchOpen(false)
                  }}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  autoFocus
                />
                {searchQuery ? (
                  <button
                    type="button"
                    className="nova-search-clear-btn"
                    onClick={() => setSearchQuery('')}
                  >
                    Clear
                  </button>
                ) : null}
                <button
                  type="button"
                  className="nova-icon-btn"
                  aria-label="Close search panel"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <X size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </form>
            </search>

            <div className="nova-search-status-row">
              <span className="nova-search-status" role="status">
                {trimmedQuery
                  ? `${searchResults.length} ${
                      searchResults.length === 1 ? 'result' : 'results'
                    } for "${trimmedQuery}"`
                  : `Showing all ${searchResults.length} products`}
              </span>
              {trimmedQuery && searchResults.length > 0 ? (
                <Link
                  to={`/shop?q=${encodeURIComponent(trimmedQuery)}`}
                  className="nova-search-view-all"
                  onClick={() => setIsSearchOpen(false)}
                >
                  View in Shop
                </Link>
              ) : null}
            </div>

            {searchResults.length > 0 ? (
              <div className="nova-search-results">
                {searchResults.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="nova-search-hit"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <img src={item.image} alt={item.name} />
                    <div className="nova-search-hit-meta">
                      <span className="nova-search-hit-name">{item.name}</span>
                      <span className="nova-search-hit-price">
                        {item.category} · {formatCurrency(item.price)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="nova-search-empty" role="status">
                No products found for "{trimmedQuery}". Try Fashion, Footwear,
                Accessories, Electronics, or another product name.
              </p>
            )}
          </div>
        </div>
      ) : null}

      {isMobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          className="nova-mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container">
            <ul className="nova-mobile-nav-list">
              <li>
                <NavLink
                  to="/"
                  end
                  className="nova-mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/shop"
                  className="nova-mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Shop
                </NavLink>
              </li>
              <li>
                <a
                  href="#categories"
                  className="nova-mobile-nav-link"
                  onClick={(e) => {
                    e.preventDefault()
                    handleSectionNav('categories')
                  }}
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="#new-arrivals"
                  className="nova-mobile-nav-link"
                  onClick={(e) => {
                    e.preventDefault()
                    handleSectionNav('new-arrivals')
                  }}
                >
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>
        </nav>
      ) : null}
    </header>
  )
}

export default Header
