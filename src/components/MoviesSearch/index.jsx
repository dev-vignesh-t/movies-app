// Write your code here
import {HiOutlineSearch} from 'react-icons/hi'
import './index.css'

const MoviesSearch = ({searchInput, changeSearchInput, getMoviesWithInitialValue}) => {
  const onKeyDown = e => {
    if (e.key === 'Enter') {
      getMoviesWithInitialValue()
    }
  }

  return (
    <div className="movies-search-container">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        value={searchInput}
        onChange={e => changeSearchInput(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <button
        type="button"
        data-testid="searchButton"
        className="search-icon-btn"
        onClick={getMoviesWithInitialValue}
      >
        <HiOutlineSearch className="search-icon" />
      </button>
    </div>
  )
}

export default MoviesSearch