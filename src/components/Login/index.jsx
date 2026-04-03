// Write your code here
import {useState} from 'react'
import Cookies from 'js-cookie'
import {Navigate, useNavigate} from 'react-router'

import endpoints from '../endpoints'
import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)
  const navigate = useNavigate()

  if (Cookies.get('jwt_token')) {
    return <Navigate to="/" replace />
  }

  const onSubmitForm = async e => {
    e.preventDefault()
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(endpoints.loginApi, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      localStorage.setItem('username', username)
      localStorage.setItem('password', password)
      navigate('/', {replace: true})
    } else {
      setShowError(true)
      setErrorMsg(data.error_msg)
    }
  }

  return (
    <div className="login-page">
      <img
        src="https://res.cloudinary.com/dyuv473hl/image/upload/v1775220581/netfilx_1_mmjso5.png"
        alt="login background"
        className="login-bg-img"
      />
      <div className="login-bg-overlay" />

      <img
        src="https://res.cloudinary.com/dyuv473hl/image/upload/v1775220572/Group_7399_yejf1s.png"
        alt="login website logo"
        className="login-logo"
      />

      <div className="login-form-container">
        <h1 className="login-heading">Login</h1>
        <form onSubmit={onSubmitForm} className="login-form">
          <label htmlFor="username" className="form-label">
            USERNAME
          </label>
          <input
            type="text"
            id="username"
            className="form-input"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Username"
          />

          <label htmlFor="password" className="form-label">
            PASSWORD
          </label>
          <input
            type="password"
            id="password"
            className="form-input"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
          />

          {showError && <p className="login-error-msg">*{errorMsg}</p>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
