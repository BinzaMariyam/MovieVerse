
function GenreFilter({ selectedGenre, onGenreChange }) {
  const genres = [
    "All",
    "Action",
    "Comedy",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "Fantasy"
  ];

  return (
    <div className="genre-filter">
      {genres.map((genre) => (
        <button
          key={genre}
          className={selectedGenre === genre ? "active" : ""}
          onClick={() => onGenreChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
