import {useState, useEffect} from 'react'
import {useParams} from 'react-router'
import Cookies from 'js-cookie'
import ClipLoader from 'react-spinners/ClipLoader'

import Header from '../Header'
import Footer from '../Footer'
import MovieDetails from '../MovieDetails'
import SimilarMovies from '../SimilarMovies'
import endpoints from '../endpoints'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const MovieItemDetails = () => {
  const {id} = useParams()
  const [movieData, setMovieData] = useState(null)
  const [similarMoviesList, setSimilarMoviesList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const fetchMovieDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const response = await fetch(`${endpoints.getMovieItemDetailsApi}/${id}`, {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    })
    if (response.ok) {
      const data = await response.json()
      const d = data.movie_details
      setMovieData({
        id: d.id,
        title: d.title,
        overview: d.overview,
        backdropPath: d.backdrop_path,
        adult: d.adult,
        runtime: d.runtime,
        budget: d.budget,
        releaseDate: d.release_date,
        ratingCount: d.vote_count,
        ratingAverage: d.vote_average,
        genres: d.genres || [],
        spokenLanguages: d.spoken_languages || [],
      })
      const similar = (d.similar_movies || [])
        .filter(m => m.poster_path !== null && m.poster_path !== undefined)
        .map(m => ({
          id: m.id,
          title: m.title,
          posterPath: m.poster_path,
        }))
      setSimilarMoviesList(similar)
      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    fetchMovieDetails()
  }, [id])

  const renderLoadingView = () => (
    <div className="movie-item-loader" data-testid="loader">
      <ClipLoader color="#D81F26" size={50} />
    </div>
  )

  const renderFailureView = () => (
    <div className="movie-item-failure">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="movie-item-failure-img"
      />
      <p className="movie-item-failure-text">
        Something went wrong. Please try again
      </p>
      <button
        type="button"
        className="movie-item-retry-btn"
        onClick={fetchMovieDetails}
      >
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <>
      <MovieDetails movieData={movieData} />
      <div className="similar-movies-section">
        <h2 className="similar-movies-heading">More like this</h2>
        <ul className="similar-movies-list">
          {similarMoviesList.map(movie => (
            <SimilarMovies key={movie.id} movieDetails={movie} />
          ))}
        </ul>
      </div>
    </>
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
    <div className="movie-item-details-container">
      <Header />
      {renderContent()}
      <Footer />
    </div>
  )
}

export default MovieItemDetails
