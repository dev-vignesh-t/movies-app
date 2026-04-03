import {format} from 'date-fns'
import './index.css'

const MovieDetails = ({movieData}) => {
  const {
    title,
    overview,
    backdropPath,
    adult,
    runtime,
    releaseDate,
    budget,
    ratingCount,
    ratingAverage,
    genres,
    spokenLanguages,
  } = movieData

  const formatRuntime = mins => {
    if (!mins) return ''
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return m > 0 ? `${h}h ${m}m` : `${h}h`
  }

  const formatDate = dateStr => {
    if (!dateStr) return ''
    try {
      return format(new Date(dateStr), 'do MMMM yyyy')
    } catch {
      return dateStr
    }
  }

  const censorRating = adult ? 'A' : 'U/A'
  const year = releaseDate ? new Date(releaseDate).getFullYear() : ''

  return (
    <>
      {/* Banner */}
      <div
        className="movie-details-banner"
        style={{backgroundImage: `url(${backdropPath})`}}
      >
        <div className="movie-details-gradient" />
        <div className="movie-details-banner-content">
          <h1 className="movie-details-title">{title}</h1>
          <div className="movie-details-meta">
            <p className="movie-runtime">{formatRuntime(runtime)}</p>
            <p className="censor-badge">{censorRating}</p>
            <p className="movie-year">{year}</p>
          </div>
          <p className="movie-overview-text">{overview}</p>
          <button type="button" className="movie-play-btn">
            Play
          </button>
        </div>
      </div>

      {/* Info grid */}
      <div className="movie-info-grid">
        <div className="info-col">
          <h4 className="info-col-label">Genres</h4>
          <ul className="info-col-list">
            {genres &&
              genres.map(g => (
                <li key={g.id}>
                  <p className="info-col-value">{g.name}</p>
                </li>
              ))}
          </ul>
        </div>
        <div className="info-col">
          <h4 className="info-col-label">Audio Available</h4>
          <ul className="info-col-list">
            {spokenLanguages &&
              spokenLanguages.map(l => (
                <li key={l.id}>
                  <p className="info-col-value">{l.english_name}</p>
                </li>
              ))}
          </ul>
        </div>
        <div className="info-col">
          <h4 className="info-col-label">Rating Count</h4>
          <p className="info-col-value">{ratingCount}</p>
          <h4 className="info-col-label info-col-label-mt">Rating Average</h4>
          <p className="info-col-value">{ratingAverage}</p>
        </div>
        <div className="info-col">
          <h4 className="info-col-label">Budget</h4>
          <p className="info-col-value">{budget}</p>
          <h4 className="info-col-label info-col-label-mt">Release Date</h4>
          <p className="info-col-value">{formatDate(releaseDate)}</p>
        </div>
      </div>
    </>
  )
}

export default MovieDetails