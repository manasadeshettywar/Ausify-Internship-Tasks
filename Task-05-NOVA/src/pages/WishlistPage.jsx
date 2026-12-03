import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../hooks/useStore.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import './WishlistPage.css'

function WishlistPage() {
  const { wishlistItems, wishlistCount, removeFromWishlist, addToCart } =
    useStore()
  const [recentlyAddedId, setRecentlyAddedId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!recentlyAddedId) return undefined
    const timer = window.setTimeout(() => setRecentlyAddedId(null), 1200)
    return () => window.clearTimeout(timer)
  }, [recentlyAddedId])

  const handleMoveToBag = (product) => {
    addToCart(product)
    setRecentlyAddedId(product.id)
  }

  return (
    <div className="container wishlist-page">
      <div className="wishlist-header">
        <div className="wishlist-header-title">
          <span className="eyebrow">NOVA Saved Edit</span>
          <h1 id="wishlist-heading">Wishlist</h1>
        </div>
        <span className="wishlist-count-label">
          {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {wishlistItems.length === 0 ? (
        <section
          className="wishlist-empty"
          aria-labelledby="empty-wishlist-heading"
        >
          <div className="wishlist-empty-icon" aria-hidden="true">
            <Heart size={26} strokeWidth={1.6} />
          </div>
          <h2 id="empty-wishlist-heading">Your wishlist is empty</h2>
          <p>
            No saved pieces yet. Tap the heart icon on any product to bookmark
            your favorites here.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Explore Collection</span>
          </Link>
        </section>
      ) : (
        <section aria-labelledby="wishlist-heading">
          <ul className="wishlist-grid">
            {wishlistItems.map((item) => {
              const isJustAdded = recentlyAddedId === item.id
              return (
                <li key={item.id} className="wishlist-card">
                  <div className="wishlist-card-media">
                    <Link
                      to={`/product/${item.id}`}
                      className="wishlist-card-link"
                      aria-label={`View ${item.name}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="wishlist-card-image"
                      />
                    </Link>
                  </div>

                  <div className="wishlist-card-body">
                    <span className="wishlist-card-category">
                      {item.category}
                    </span>
                    <Link
                      to={`/product/${item.id}`}
                      className="wishlist-card-name"
                    >
                      {item.name}
                    </Link>
                    <div className="wishlist-card-pricing">
                      <span className="wishlist-card-price">
                        {formatCurrency(item.price)}
                      </span>
                      {item.originalPrice ? (
                        <del className="wishlist-card-original">
                          <span className="sr-only">Original price </span>
                          {formatCurrency(item.originalPrice)}
                        </del>
                      ) : null}
                    </div>
                  </div>

                  <div className="wishlist-card-actions">
                    <button
                      type="button"
                      className={`wishlist-add-btn${isJustAdded ? ' is-added' : ''}`}
                      onClick={() => handleMoveToBag(item)}
                    >
                      {isJustAdded ? (
                        <>
                          <Check size={16} strokeWidth={2} aria-hidden="true" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="wishlist-remove-btn"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <Trash2 size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>Remove from Wishlist</span>
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}

export default WishlistPage
