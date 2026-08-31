import Cookies from 'js-cookie'
import {Link, useLocation, useNavigate} from 'react-router-dom'

import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  return (
    <nav className="header">
      <div className="header-content">
        <Link to="/" className="logo-container">
          <span className="header-logo-icon">🍽️</span>

          <span className="header-logo-text">
            Tasty <span>Kitchens</span>
          </span>
        </Link>

        <ul className="nav-list">
          <li>
            <Link
              to="/"
              className={location.pathname === '/' ? 'active-nav' : ''}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/cart"
              className={location.pathname === '/cart' ? 'active-nav' : ''}
            >
              🛒 Cart
            </Link>
          </li>

          <li>
            <button
              type="button"
              className="logout-button"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Header
