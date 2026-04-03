// Write your code here
import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import BeatLoader from 'react-spinners/BeatLoader'

import Header from '../Header'
import Footer from '../Footer'
import MovieItem from '../MovieItem'
import endpoints from '../endpoints'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const Popular = () => {
  const [movies, setMovies] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const fetchPopularMovies = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(endpoints.popularMoviesApi, options)
    if (response.ok) {
      const data = await response.json()
      const updatedMovies = data.results.map(m => ({
        id: m.id,
        title: m.title,
        posterPath: m.poster_path,
      }))
      const filtered = updatedMovies.filter(m => m.posterPath !== null)
      setMovies(filtered)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    fetchPopularMovies()
  }, [])

  const renderLoadingView = () => (
    <div className="popular-loader-container" data-testid="loader">
      <BeatLoader color="#D81F26" size={15} />
    </div>
  )

  const renderFailureView = () => (
    <div className="popular-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="popular-failure-img"
      />
      <p className="popular-failure-text">
        Something went wrong. Please try again
      </p>
      <button
        type="button"
        className="popular-retry-btn"
        onClick={fetchPopularMovies}
      >
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <ul className="popular-movies-list">
      {movies.map(movie => (
        <MovieItem key={movie.id} movieDetails={movie} />
      ))}
    </ul>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.failure:
        return renderFailureView()
      case apiStatusConstants.success:
        return renderSuccessView()
      default:
        return null
    }
  }

  return (
    <div className="popular-container">
      <Header />
      {renderContent()}
      <Footer />
    </div>
  )
}

export default Popular