import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react'
import { ALL_PRODUCTS } from '../data/catalog.js'
import { useStore } from '../hooks/useStore.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import './ProductDetailPage.css'

function ProductDetailContent({ product }) {
  const { addToCart, wishlistIds, toggleWishlist } = useStore()

  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(
    () => product.colors?.[0] ?? '',
  )
  const [selectedSize, setSelectedSize] = useState(
    () => product.sizes?.[0] ?? '',
  )
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!justAdded) return undefined
    const timer = window.setTimeout(() => setJustAdded(false), 1200)
    return () => window.clearTimeout(timer)
  }, [justAdded])

  const isWishlisted = wishlistIds.includes(product.id)

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setJustAdded(true)
  }

  return (
    <div className="container pdp-page">
      <div className="pdp-topbar">
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/shop?category=${product.category.toLowerCase()}`}>
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="pdp-breadcrumbs-current">{product.name}</span>
        </nav>

        <Link to="/" className="pdp-back-link">
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
      </div>

      <article className="pdp-grid" aria-labelledby="pdp-title">
        <div className="pdp-media">
          <img src={product.image} alt={product.name} className="pdp-image" />
          {product.discountLabel ? (
            <span className={`pdp-badge${product.isNew ? ' is-accent' : ''}`}>
              {product.discountLabel}
            </span>
          ) : null}
        </div>

        <div className="pdp-info">
          <div className="pdp-heading-group">
            <span className="eyebrow">{product.category}</span>
            <h1 id="pdp-title" className="pdp-title">
              {product.name}
            </h1>
          </div>

          <div className="pdp-pricing">
            <span className="pdp-price">{formatCurrency(product.price)}</span>
            {product.originalPrice ? (
              <del className="pdp-original-price">
                <span className="sr-only">Original price </span>
                {formatCurrency(product.originalPrice)}
              </del>
            ) : null}
            {product.discountLabel ? (
              <span className="pdp-discount-tag">{product.discountLabel}</span>
            ) : null}
          </div>

          <p className="pdp-description">{product.description}</p>

          {product.colors?.length ? (
            <div className="pdp-option-group">
              <span className="pdp-option-label">
                Color: <strong>{selectedColor}</strong>
              </span>
              <div
                className="pdp-option-list"
                role="group"
                aria-label="Available colors"
              >
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className="pdp-option-btn"
                    aria-pressed={selectedColor === color}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {product.sizes?.length ? (
            <div className="pdp-option-group">
              <span className="pdp-option-label">
                Size: <strong>{selectedSize}</strong>
              </span>
              <div
                className="pdp-option-list"
                role="group"
                aria-label="Available sizes"
              >
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="pdp-option-btn"
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="pdp-purchase-row">
            <div className="pdp-qty" role="group" aria-label="Quantity selector">
              <button
                type="button"
                className="pdp-qty-btn"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                <Minus size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <span className="pdp-qty-value" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="pdp-qty-btn"
                aria-label="Increase quantity"
                onClick={() => setQuantity((prev) => prev + 1)}
              >
                <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              className={`btn btn-primary pdp-add-btn${justAdded ? ' is-added' : ''}`}
              onClick={handleAddToCart}
            >
              {justAdded ? (
                <>
                  <Check size={17} strokeWidth={2} aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={17} strokeWidth={1.75} aria-hidden="true" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="pdp-wishlist-btn"
              aria-pressed={isWishlisted}
              aria-label={
                isWishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Save ${product.name} to wishlist`
              }
              onClick={() => toggleWishlist(product)}
            >
              <Heart
                size={18}
                strokeWidth={1.75}
                fill={isWishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          {product.highlights?.length ? (
            <div className="pdp-details-box">
              <span className="pdp-option-label">Craft &amp; Materials</span>
              <ul className="pdp-highlights">
                {product.highlights.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="pdp-assurance">
                Complimentary express delivery on orders over $150. 30-day
                studio returns and exchanges.
              </p>
            </div>
          ) : null}
        </div>
      </article>
    </div>
  )
}

function ProductDetailPage() {
  const { id } = useParams()
  const product = ALL_PRODUCTS.find((item) => item.id === id)

  if (!product) {
    return (
      <div className="container">
        <section className="nova-placeholder" aria-labelledby="missing-heading">
          <span className="eyebrow">Unavailable</span>
          <h1 id="missing-heading">Product Not Found</h1>
          <p>
            The requested piece could not be located in the current NOVA
            collection.
          </p>
          <div className="nova-placeholder-actions">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to Homepage</span>
            </Link>
          </div>
        </section>
      </div>
    )
  }

  return <ProductDetailContent key={product.id} product={product} />
}

export default ProductDetailPage
