import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'

import Header from '../Header'
import CartEmpty from '../CartEmpty'

import './index.css'

const Cart = () => {
  const [cartItems, setCartItems] = useState([])
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const loadCart = () => {
    setCartItems(JSON.parse(localStorage.getItem('cartData')) || [])
  }

  useEffect(() => {
    loadCart()

    window.addEventListener('cartUpdated', loadCart)

    return () => {
      window.removeEventListener('cartUpdated', loadCart)
    }
  }, [])

  const updateCartData = updatedCart => {
    setCartItems(updatedCart)
    localStorage.setItem('cartData', JSON.stringify(updatedCart))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const onIncrement = id => {
    updateCartData(
      cartItems.map(item =>
        item.id === id ? {...item, count: item.count + 1} : item,
      ),
    )
  }

  const onDecrement = id => {
    updateCartData(
      cartItems
        .map(item => (item.id === id ? {...item, count: item.count - 1} : item))
        .filter(item => item.count > 0),
    )
  }

  const onClickPlaceOrder = () => {
    localStorage.removeItem('cartData')
    setCartItems([])
    setPaymentSuccess(true)
  }

  const totalPrice = cartItems.reduce(
    (total, item) => total + Number(item.cost) * Number(item.count),
    0,
  )

  if (paymentSuccess) {
    return (
      <>
        <Header />

        <main className="payment-success">
          <div className="success-icon">✓</div>

          <h1>Payment Successful! 🎉</h1>

          <p>
            Your order has been placed successfully. Get ready for something
            delicious!
          </p>

          <Link to="/">
            <button type="button">Explore More Food →</button>
          </Link>
        </main>
      </>
    )
  }

  if (cartItems.length === 0) {
    return (
      <>
        <Header />
        <CartEmpty />
      </>
    )
  }

  return (
    <>
      <Header />

      <main className="cart-container">
        <div className="cart-heading">
          <span className="orange-label">YOUR ORDER</span>
          <h1>Shopping Cart 🛒</h1>
          <p>{cartItems.length} delicious item(s) waiting for you.</p>
        </div>

        <div className="cart-layout">
          <ul className="cart-items-list">
            {cartItems.map(item => (
              <li key={item.id} data-testid="cartItem" className="cart-item">
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">
                  <h1>{item.name}</h1>

                  <p className="cart-item-price">₹{item.cost}</p>

                  <div className="cart-quantity-container">
                    <button
                      type="button"
                      data-testid="decrement-quantity"
                      onClick={() => onDecrement(item.id)}
                    >
                      −
                    </button>

                    <p data-testid="item-quantity">{item.count}</p>

                    <button
                      type="button"
                      data-testid="increment-quantity"
                      onClick={() => onIncrement(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <strong className="item-total">
                  ₹{Number(item.cost) * Number(item.count)}
                </strong>
              </li>
            ))}
          </ul>

          <aside className="cart-total-container">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="summary-row total-row">
              <strong>Order Total</strong>
              <strong data-testid="total-price">₹{totalPrice}</strong>
            </div>

            <button type="button" onClick={onClickPlaceOrder}>
              Place Order →
            </button>
          </aside>
        </div>
      </main>
    </>
  )
}

export default Cart
