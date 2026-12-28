
function MovieCard({
  id,
  title,
  genre,
  year,
  rating,
  poster,
  onAdd,
  isAdded
}) {
  const movie = { id, title, genre, year, rating, poster };

  return (
    <div className="movie-card">
      <img
        src={poster}
        alt={`${title} poster`}
        className="movie-poster"
      />

      <div className="movie-info">
        <h3>{title}</h3>
        <p>{year} · {genre}</p>
        <p> {rating}</p>

        <button
          onClick={() => onAdd(movie)}
          disabled={isAdded}
        >
          {isAdded ? "Added ✓" : "+ Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
