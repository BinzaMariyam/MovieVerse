
import { useState, useEffect } from "react";
import axios from "axios";

import MovieCard from "./components/MovieCard";
import Watchlist from "./components/WatchList";
import GenreFilter from "./components/GenreFilter";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState("All");

  useEffect(() => {
    axios.get("/movies.json")
      .then((response) => {
        setMovies(response.data);
      })
      .catch((error) => {
        console.error("Error fetching movies:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  function addToWatchlist(movie) {
    setWatchlist((prev) => {
      if (prev.some((item) => item.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  }

  function removeFromWatchlist(id) {
    setWatchlist((prev) =>
      prev.filter((movie) => movie.id !== id)
    );
  }

  const filteredMovies =
    selectedGenre === "All"
      ? movies
      : movies.filter(
          (movie) =>
            movie.genre.toLowerCase() ===
            selectedGenre.toLowerCase()
        );

  if (loading) {
    return <h2>Loading movies...</h2>;
  }

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">YOUR PERSONAL CINEMA</p>
        <h1>Movie<span>Verse</span></h1>
        <p>Discover movies. Find your next favourite.</p>
      </header>

      <main>
        <section className="movies-section">
          <h2>Explore Movies</h2>

          <GenreFilter
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
          />

          <p className="movie-count">
            Showing {filteredMovies.length} movies
          </p>

          <div className="movie-grid">
            {filteredMovies.length === 0 ? (
              <p>No movies found in this genre.</p>
            ) : (
              filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  {...movie}
                  onAdd={addToWatchlist}
                  isAdded={watchlist.some(
                    (item) => item.id === movie.id
                  )}
                />
              ))
            )}
          </div>
        </section>

        <section className="watchlist-section">
          <Watchlist
            watchlist={watchlist}
            onRemove={removeFromWatchlist}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
