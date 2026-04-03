// Write your code here
import {useState} from 'react'
import {Link, useLocation, useNavigate} from 'react-router'
import Cookies from 'js-cookie'
import {HiOutlineSearch} from 'react-icons/hi'
import {GiHamburgerMenu} from 'react-icons/gi'
import {AiOutlineClose} from 'react-icons/ai'

import MoviesSearch from '../MoviesSearch'
import './index.css'

const Header = ({
  searchInput = '',
  changeSearchInput,
  getMoviesWithInitialValue,
}) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isSearchPage = location.pathname === '/search'

  const onClickSearch = () => {
    navigate('/search')
  }

  const onClickMobileSearch = () => {
    setShowMobileMenu(false)
    navigate('/search')
  }

  return (
    <nav className="header-nav">
      {/* Logo */}
      <Link to="/" className="header-logo-link">
        <img
          src="https://res.cloudinary.com/dyuv473hl/image/upload/v1775220572/Group_7399_yejf1s.png"
          alt="website logo"
          className="header-logo"
        />
      </Link>

      {/* Desktop nav links */}
      <ul className="header-desktop-nav">
        <li>
          <Link
            to="/"
            className={`nav-link${
              location.pathname === '/' ? ' active-nav-link' : ''
            }`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/popular"
            className={`nav-link${
              location.pathname === '/popular' ? ' active-nav-link' : ''
            }`}
          >
            Popular
          </Link>
        </li>
      </ul>

      {/* Desktop right section */}
      <div className="header-right">
        {isSearchPage ? (
          <MoviesSearch
            searchInput={searchInput}
            changeSearchInput={changeSearchInput}
            getMoviesWithInitialValue={getMoviesWithInitialValue}
          />
        ) : (
          <button
            data-testid="searchButton"
            type="button"
            className="header-icon-btn"
            onClick={onClickSearch}
          >
            <HiOutlineSearch className="header-search-icon" />
          </button>
        )}

        <Link to="/account">
          <img
            src="https://res.cloudinary.com/dyuv473hl/image/upload/v1775220572/Avatar_bmqara.png"
            alt="profile"
            className="header-avatar"
          />
        </Link>

        {/* Hamburger - mobile only */}
        <button
          type="button"
          className="header-hamburger-btn"
          onClick={() => setShowMobileMenu(true)}
        >
          <GiHamburgerMenu className="hamburger-icon" />
        </button>
      </div>

      {/* Mobile menu overlay */}
      {showMobileMenu && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-top">
            <img
              src="https://res.cloudinary.com/dyuv473hl/image/upload/v1775220572/Group_7399_yejf1s.png"
              alt="website logo"
              className="mobile-menu-logo"
            />
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setShowMobileMenu(false)}
            >
              <AiOutlineClose />
            </button>
          </div>

          <ul className="mobile-nav-list">
            <li>
              <Link
                to="/"
                className={`mobile-nav-link${
                  location.pathname === '/' ? ' active-nav-link' : ''
                }`}
                onClick={() => setShowMobileMenu(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/popular"
                className={`mobile-nav-link${
                  location.pathname === '/popular' ? ' active-nav-link' : ''
                }`}
                onClick={() => setShowMobileMenu(false)}
              >
                Popular
              </Link>
            </li>
            <li>
              <Link
                to="/account"
                className={`mobile-nav-link${
                  location.pathname === '/account' ? ' active-nav-link' : ''
                }`}
                onClick={() => setShowMobileMenu(false)}
              >
                Account
              </Link>
            </li>
          </ul>

          <div className="mobile-menu-icons">
            <button
              type="button"
              className="header-icon-btn"
              onClick={onClickMobileSearch}
            >
              <HiOutlineSearch className="header-search-icon" />
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Header
