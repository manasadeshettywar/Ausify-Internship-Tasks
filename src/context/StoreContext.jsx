import { useCallback, useEffect, useMemo, useState } from 'react'
import { ALL_PRODUCTS } from '../data/catalog.js'
import { StoreContext } from './storeContextValue.js'

const CART_STORAGE_KEY = 'nova_cart_v1'
const WISHLIST_STORAGE_KEY = 'nova_wishlist_v1'

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [cartItems, setCartItems] = useState(() =>
    readStorage(CART_STORAGE_KEY, []),
  )
  const [wishlistIds, setWishlistIds] = useState(() =>
    readStorage(WISHLIST_STORAGE_KEY, []),
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds])

  useEffect(() => {
    if (!statusMessage) return undefined
    const timer = window.setTimeout(() => setStatusMessage(''), 2600)
    return () => window.clearTimeout(timer)
  }, [statusMessage])

  const addToCart = useCallback((product, quantity = 1) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1)
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + safeQuantity }
            : item,
        )
      }
      return [...prev, { ...product, quantity: safeQuantity }]
    })
    setStatusMessage(
      safeQuantity > 1
        ? `${safeQuantity} × ${product.name} added to bag.`
        : `${product.name} added to bag.`,
    )
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => {
      const target = prev.find((item) => item.id === productId)
      if (target) {
        setStatusMessage(`${target.name} removed from bag.`)
      }
      return prev.filter((item) => item.id !== productId)
    })
  }, [])

  const updateCartQuantity = useCallback((productId, nextQuantity) => {
    setCartItems((prev) => {
      if (nextQuantity <= 0) {
        const target = prev.find((item) => item.id === productId)
        if (target) {
          setStatusMessage(`${target.name} removed from bag.`)
        }
        return prev.filter((item) => item.id !== productId)
      }
      return prev.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item,
      )
    })
  }, [])

  const toggleWishlist = useCallback((product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id)
      setStatusMessage(
        exists
          ? `${product.name} removed from wishlist.`
          : `${product.name} saved to wishlist.`,
      )
      return exists
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    setWishlistIds((prev) => {
      if (!prev.includes(productId)) return prev
      const target = ALL_PRODUCTS.find((item) => item.id === productId)
      if (target) {
        setStatusMessage(`${target.name} removed from wishlist.`)
      }
      return prev.filter((id) => id !== productId)
    })
  }, [])

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  )

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  )

  const wishlistItems = useMemo(
    () => ALL_PRODUCTS.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds],
  )

  const wishlistCount = wishlistItems.length

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartSubtotal,
      wishlistIds,
      wishlistItems,
      wishlistCount,
      searchQuery,
      setSearchQuery,
      statusMessage,
      setStatusMessage,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      removeFromWishlist,
    }),
    [
      cartItems,
      cartCount,
      cartSubtotal,
      wishlistIds,
      wishlistItems,
      wishlistCount,
      searchQuery,
      statusMessage,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      removeFromWishlist,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
