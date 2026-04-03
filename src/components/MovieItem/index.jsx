// Write your code here
import {Link} from 'react-router'
import './index.css'

const MovieItem = ({movieDetails}) => {
  const {id, title, posterPath} = movieDetails

  return (
    <li className="movie-item-li">
      <Link to={`/movies/${id}`} className="movie-item-link">
        <img
          src={posterPath}
          alt={title}
          className="movie-item-poster"
        />
      </Link>
    </li>
  )
}

export default MovieItem