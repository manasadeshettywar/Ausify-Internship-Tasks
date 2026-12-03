import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, User } from 'lucide-react'
import { useStore } from '../hooks/useStore.js'

function AccountPage() {
  const { cartCount, wishlistCount } = useStore()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="container">
      <section className="nova-placeholder" aria-labelledby="account-heading">
        <span className="eyebrow">NOVA Member Space</span>
        <h1 id="account-heading">Account Preview</h1>
        <p>
          Authentication and order history are not connected in this frontend
          UI/UX prototype. Your saved wishlist and shopping bag remain available
          locally in this browser.
        </p>

        <div className="nova-placeholder-actions">
          <Link to="/wishlist" className="btn btn-secondary">
            <Heart size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Wishlist ({wishlistCount})</span>
          </Link>
          <Link to="/cart" className="btn btn-secondary">
            <ShoppingBag size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Shopping Bag ({cartCount})</span>
          </Link>
          <Link to="/shop" className="btn btn-primary">
            <User size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default AccountPage
