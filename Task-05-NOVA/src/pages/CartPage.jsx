import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../hooks/useStore.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import './CartPage.css'

function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    removeFromCart,
    updateCartQuantity,
  } = useStore()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const complimentaryShipping = cartSubtotal >= 150 || cartSubtotal === 0
  const shippingFee = complimentaryShipping ? 0 : 15
  const orderTotal = cartSubtotal + shippingFee

  return (
    <div className="container cart-page">
      <div className="cart-header">
        <div className="cart-header-title">
          <span className="eyebrow">NOVA Bag</span>
          <h1 id="cart-heading">Shopping Bag</h1>
        </div>
        <span className="cart-count-label">
          {cartCount} {cartCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <section className="cart-empty" aria-labelledby="empty-cart-heading">
          <div className="cart-empty-icon" aria-hidden="true">
            <ShoppingBag size={26} strokeWidth={1.6} />
          </div>
          <h2 id="empty-cart-heading">Your shopping bag is empty</h2>
          <p>
            No products have been added yet. Explore our curated collections to
            add pieces to your bag.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Continue Shopping</span>
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section aria-labelledby="cart-heading">
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <Link
                    to={`/product/${item.id}`}
                    className="cart-item-media"
                    aria-label={`View ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />
                  </Link>

                  <div className="cart-item-content">
                    <div className="cart-item-top">
                      <div className="cart-item-info">
                        {item.category ? (
                          <span className="cart-item-category">
                            {item.category}
                          </span>
                        ) : null}
                        <Link
                          to={`/product/${item.id}`}
                          className="cart-item-name"
                        >
                          {item.name}
                        </Link>
                        <span className="cart-item-unit">
                          {formatCurrency(item.price)} each
                        </span>
                      </div>

                      <span className="cart-item-price">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className="cart-item-controls">
                      <div
                        className="cart-qty"
                        role="group"
                        aria-label={`Quantity for ${item.name}`}
                      >
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <Minus size={14} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                        <span className="cart-qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        aria-label={`Remove ${item.name} from bag`}
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={15} strokeWidth={1.75} aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <aside className="cart-summary" aria-label="Order summary">
            <h2 className="cart-summary-title">Order Summary</h2>

            <div className="cart-summary-row">
              <span>
                Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})
              </span>
              <strong>{formatCurrency(cartSubtotal)}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Estimated Shipping</span>
              <strong>
                {complimentaryShipping
                  ? 'Complimentary'
                  : formatCurrency(shippingFee)}
              </strong>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <span>{formatCurrency(orderTotal)}</span>
            </div>

            <div className="cart-summary-actions">
              <Link to="/" className="btn btn-secondary">
                <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default CartPage
