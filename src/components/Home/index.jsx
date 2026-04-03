// Write your code here
import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import BeatLoader from 'react-spinners/BeatLoader'

import Header from '../Header'
import Footer from '../Footer'
import ReactSlick from '../ReactSlick'
import endpoints from '../endpoints'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const Home = () => {
  const [bannerMovie, setBannerMovie] = useState(null)
  const [trendingMovies, setTrendingMovies] = useState([])
  const [originalsMovies, setOriginalsMovies] = useState([])
  const [bannerApiStatus, setBannerApiStatus] = useState(
    apiStatusConstants.initial,
  )
  const [trendingApiStatus, setTrendingApiStatus] = useState(
    apiStatusConstants.initial,
  )
  const [originalsApiStatus, setOriginalsApiStatus] = useState(
    apiStatusConstants.initial,
  )

  const getAuthOptions = () => {
    const jwtToken = Cookies.get('jwt_token')
    return {headers: {Authorization: `Bearer ${jwtToken}`}, method: 'GET'}
  }

  const fetchOriginals = async () => {
    setBannerApiStatus(apiStatusConstants.inProgress)
    setOriginalsApiStatus(apiStatusConstants.inProgress)
    const response = await fetch(endpoints.originalsApi, getAuthOptions())
    if (response.ok) {
      const data = await response.json()
      const movies = data.results.map(m => ({
        id: m.id,
        title: m.title,
        overview: m.overview,
        posterPath: m.poster_path,
        backdropPath: m.backdrop_path,
      }))
      const random = movies[Math.floor(Math.random() * movies.length)]
      setBannerMovie(random)
      setOriginalsMovies(movies)
      setBannerApiStatus(apiStatusConstants.success)
      setOriginalsApiStatus(apiStatusConstants.success)
    } else {
      setBannerApiStatus(apiStatusConstants.failure)
      setOriginalsApiStatus(apiStatusConstants.failure)
    }
  }

  const fetchTrending = async () => {
    setTrendingApiStatus(apiStatusConstants.inProgress)
    const response = await fetch(endpoints.trendingMoviesApi, getAuthOptions())
    if (response.ok) {
      const data = await response.json()
      const movies = data.results.map(m => ({
        id: m.id,
        title: m.title,
        posterPath: m.poster_path,
      }))
      setTrendingMovies(movies)
      setTrendingApiStatus(apiStatusConstants.success)
    } else {
      setTrendingApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    fetchOriginals()
    fetchTrending()
  }, [])

  const renderBanner = () => {
    if (bannerApiStatus === apiStatusConstants.inProgress) {
      return (
        <div className="banner-loader-container" data-testid="loader">
          <BeatLoader color="#D81F26" size={15} />
        </div>
      )
    }

    if (bannerApiStatus === apiStatusConstants.failure) {
      return (
        <div className="banner-failure-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
            className="banner-failure-img"
          />
          <p className="banner-failure-text">
            Something went wrong. Please try again
          </p>
          <button
            type="button"
            className="banner-retry-btn"
            onClick={fetchOriginals}
          >
            Try Again
          </button>
        </div>
      )
    }

    if (!bannerMovie) return null

    return (
      <div
        className="home-banner"
        style={{backgroundImage: `url(${bannerMovie.backdropPath})`}}
      >
        <div className="home-banner-gradient" />
        <div className="home-banner-content">
          <h1 className="home-banner-title">{bannerMovie.title}</h1>
          <p className="home-banner-overview">{bannerMovie.overview}</p>
          <button type="button" className="home-play-btn">
            Play
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="home-container">
      <Header />
      {renderBanner()}

      <div className="home-section">
        <h2 className="home-section-heading">Trending Now</h2>
        <ReactSlick
          apiStatus={trendingApiStatus}
          moviesList={trendingMovies}
          retryFn={fetchTrending}
        />
      </div>

      <div className="home-section">
        <h2 className="home-section-heading">Originals</h2>
        <ReactSlick
          apiStatus={originalsApiStatus}
          moviesList={originalsMovies}
          retryFn={fetchOriginals}
        />
      </div>

      <Footer />
    </div>
  )
}

export default Home
