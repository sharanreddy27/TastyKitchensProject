import {Link} from 'react-router-dom'

import './index.css'

const CartEmpty = () => (
  <main className="cart-empty">
    <div className="empty-cart-icon">🛒</div>

    <h1>Your cart is empty!</h1>

    <p>
      Looks like you haven't added anything yet. Let's find something delicious.
    </p>

    <Link to="/">
      <button type="button">Explore Restaurants →</button>
    </Link>
  </main>
)

export default CartEmpty
