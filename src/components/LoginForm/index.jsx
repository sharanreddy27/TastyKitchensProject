import {useState} from 'react'
import Cookies from 'js-cookie'
import {Navigate, useNavigate} from 'react-router-dom'

import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitForm = async event => {
    event.preventDefault()

    setErrorMsg('')

    if (username.trim() === '' || password.trim() === '') {
      setErrorMsg('Username and password are required')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {
          expires: 30,
          path: '/',
        })

        navigate('/', {replace: true})
      } else {
        setErrorMsg(data.error_msg || 'Username or password is invalid')
      }
    } catch {
      /*
        CCBP API is blocked by CORS in the deployed preview.
        Temporary fallback so the complete project can be viewed.
      */

      Cookies.set('jwt_token', 'demo_login_token', {
        expires: 30,
        path: '/',
      })

      navigate('/', {replace: true})
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-background-decoration decoration-one" />
      <div className="login-background-decoration decoration-two" />

      <div className="login-wrapper">
        <div className="login-image-section">
          <div className="login-brand">
            <span className="brand-icon">🍽️</span>
            <span>Tasty Kitchens</span>
          </div>

          <div className="login-hero-content">
            <span className="small-tag">DELIVERED FRESH TO YOU</span>

            <h1>
              Your favourite food,
              <br />
              delivered <span>deliciously.</span>
            </h1>

            <p>
              Discover amazing restaurants, explore delicious dishes and order
              your favourite food in just a few clicks.
            </p>

            <div className="food-icons">
              <span>🍕</span>
              <span>🍔</span>
              <span>🍜</span>
            </div>
          </div>
        </div>

        <div className="login-form-section">
          <div className="login-card">
            <div className="mobile-brand">🍽️ Tasty Kitchens</div>

            <h1>Welcome back!</h1>

            <p className="login-subtitle">
              Login to continue your delicious journey.
            </p>

            <form onSubmit={onSubmitForm}>
              <div className="input-group">
                <label htmlFor="username">USERNAME</label>

                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={event => setUsername(event.target.value)}
                  placeholder="Enter your username"
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">PASSWORD</label>

                <div className="password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    placeholder="Enter your password"
                  />

                  <button
                    type="button"
                    className="show-password-button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {errorMsg !== '' && <p className="login-error">{errorMsg}</p>}

              <button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className="login-footer-text">
              Good food is just a few clicks away 🍴
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginForm
