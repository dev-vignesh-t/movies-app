import {Link} from 'react-router'
import './index.css'

const NotFound = () => (
  <div className="not-found-page">
    <div className="not-found-overlay" />
    <div className="not-found-content">
      <h1 className="not-found-heading">Lost Your Way ?</h1>
      <p className="not-found-body">
        we are sorry, the page you requested could not be found Please go back
        to the homepage.
      </p>
      <Link to="/">
        <button type="button" className="not-found-btn">
          Go to Home
        </button>
      </Link>
    </div>
  </div>
)

export default NotFound