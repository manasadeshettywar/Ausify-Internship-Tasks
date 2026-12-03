import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Heart, ShoppingBag } from 'lucide-react'
import { useStore } from '../../hooks/useStore.js'
import { formatCurrency } from '../../utils/formatCurrency.js'
import './ProductCard.css'

function ProductCard({ product }) {
  const { wishlistIds, toggleWishlist, addToCart } = useStore()
  const [justAdded, setJustAdded] = useState(false)

  const isWishlisted = wishlistIds.includes(product.id)

  useEffect(() => {
    if (!justAdded) return undefined
    const timer = window.setTimeout(() => setJustAdded(false), 1200)
    return () => window.clearTimeout(timer)
  }, [justAdded])

  const handleAddToCart = () => {
    addToCart(product)
    setJustAdded(true)
  }

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link
          to={`/product/${product.id}`}
          className="product-card-image-link"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-card-image"
            loading="lazy"
          />
        </Link>

        {product.discountLabel ? (
          <span
            className={`product-card-badge${product.isNew ? ' is-accent' : ''}`}
          >
            {product.discountLabel}
          </span>
        ) : null}

        <button
          type="button"
          className="product-wishlist-btn"
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          onClick={() => toggleWishlist(product)}
        >
          <Heart
            size={18}
            strokeWidth={1.75}
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.name}
        </Link>
        <div className="product-card-pricing">
          <span className="product-card-price">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice ? (
            <del className="product-card-original">
              <span className="sr-only">Original price </span>
              {formatCurrency(product.originalPrice)}
            </del>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        className={`product-card-action${justAdded ? ' is-added' : ''}`}
        onClick={handleAddToCart}
      >
        {justAdded ? (
          <>
            <Check size={16} strokeWidth={2} aria-hidden="true" />
            <span>Added to Bag</span>
          </>
        ) : (
          <>
            <ShoppingBag size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Add to Cart</span>
          </>
        )}
      </button>
    </article>
  )
}

export default ProductCard
