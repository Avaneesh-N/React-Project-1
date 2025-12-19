import './App.css';
import Navbar from './AAComponent/Navbar';
import Home from './AAComponent/home';
import About from './AAComponent/about';
import SearchView from './AAComponent/SearchView';
import MovieView from './AAComponent/MovieView';
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

function App() {

  const [searchInput, setSearchInput] = useState("");

  const [searchText, setSearchText] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);

  useEffect(() => {
    if (searchText) {
      fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=9b431a71e6ec1e3a1dd50c53866ebe52&language=en-US&query=${searchText}&page=1&include_adult=false`
      )
        .then(res => res.json())
        .then(data => setSearchResults(data.results))
        .catch(err => console.error(err));
    }
  }, [searchText]);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=9b431a71e6ec1e3a1dd50c53866ebe52&language=en-US&page=1`
    )
      .then(res => res.json())
      .then(data => setTopRatedMovies(data.results))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <Navbar
        className="navigation"
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        setSearchText={setSearchText}
      />

      <Routes>
        <Route path="/" element={<Home movies={topRatedMovies} />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/search"
          element={
            <SearchView
              keyword={searchText}
              searchResults={searchResults}
            />
          }
        />
        <Route path="/movies/:id" element={<MovieView />} />
      </Routes>
    </div>
  );
}

export default App;
