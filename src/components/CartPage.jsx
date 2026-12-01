// src/components/CartPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CartItem from './CartItem.jsx'
import CheckoutForm from './CheckoutForm.jsx'

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handlePlaceOrder(details) {
    setError('')
    try {
      // TODO 4: Write orders to Firestore, clear cart, navigate to /orders
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return (
      <section className="cart-page">
        <h2>Your Cart</h2>
        <p className="muted">Your cart is empty.</p>
        <Link to="/" className="btn">Browse Vendors</Link>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {cart.map((line) => (
          <CartItem
            key={line.item.id}
            line={line}
            onChangeQty={changeQty}
            onRemove={removeFromCart}
          />
        ))}
      </div>
      <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      {error && <p className="field-error" role="alert">{error}</p>}
      <CheckoutForm
        defaultName={user?.displayName ?? ''}
        onPlaceOrder={handlePlaceOrder}
      />
    </section>
  )
}

export default CartPage