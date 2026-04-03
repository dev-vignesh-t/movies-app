import {useNavigate} from 'react-router'
import Cookies from 'js-cookie'

import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const Account = () => {
  const navigate = useNavigate()
  const username = localStorage.getItem('username') || ''
  const password = localStorage.getItem('password') || ''
  const maskedPassword = '*'.repeat(password.length || 12)

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  return (
    <div className="account-page">
      <Header />
      <div className="account-content">
        <h1 className="account-heading">Account</h1>

        <div className="account-row">
          <p className="account-label">Member ship</p>
          <div className="account-row-values">
            <p className="account-value">{username}@gmail.com</p>
            <p className="account-value">Password : {maskedPassword}</p>
          </div>
        </div>

        <div className="account-row">
          <p className="account-label">Plan details</p>
          <div className="plan-row">
            <p className="account-value">Premium</p>
            <p className="plan-badge">Ultra HD</p>
          </div>
        </div>

        <button
          type="button"
          className="account-logout-btn"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
      <Footer />
    </div>
  )
}

export default Account
