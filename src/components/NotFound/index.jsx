import {Link} from 'react-router-dom'

import './index.css'

const NotFound = () => (
  <main className="not-found-container">
    <div className="not-found-number">404</div>

    <div className="not-found-food">🍕</div>

    <h1>Oops! Page not found.</h1>

    <p>The page you are looking for seems to have disappeared from the menu.</p>

    <Link to="/">
      <button type="button">Back to Home →</button>
    </Link>
  </main>
)

export default NotFound
