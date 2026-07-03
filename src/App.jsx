import { useState } from "react";
import { fetchMovies } from "./api";
import MovieCard from "./MovieCard";
import "./index.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!search.trim()) return;

    setLoading(true);
    const results = await fetchMovies(search);
    setMovies(results);
    setLoading(false);
  };

  return (
    <div className="app">
      <h1 className="title">🎬 Movie Explorer</h1>

      <div className="searchBox">
        <input
          type="text"
          placeholder="Search movies (e.g. Batman, Avengers...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p className="info">Loading movies...</p>}

      {!loading && movies.length === 0 && (
        <p className="info">No movies found. Try searching something 🎥</p>
      )}

      <div className="movies">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;