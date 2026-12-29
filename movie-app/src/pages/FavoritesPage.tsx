import {
  getFavorites,
  removeFavorite,
} from "../services/favoriteService";
import useSavedMovies from "../hooks/useSavedMovies";
import useTimedMessage from "../hooks/useTimedMessage";

function FavoritesPage() {
  const {
    movies: favorites,
    isLoading,
    loadError,
    removeMovie,
  } = useSavedMovies(getFavorites, removeFavorite);
  const [message, setMessage] = useTimedMessage();

  const handleRemoveFavorite = async (externalMovieId: number) => {
    const removed = await removeMovie(externalMovieId);
    setMessage(removed ? "Favorite removed." : "Could not remove favorite.");
  };

  return (
    <div className="container mt-4">
      <h1 className="text-white mb-4">Your favorites</h1>

      {message && <div className="alert alert-info mt-3 text-center">{message}</div>}

      {isLoading ? (
        <p>Loading...</p>
      ) : loadError ? (
        <div className="alert alert-info mt-3 text-center">Could not load favorites.</div>
      ) : favorites.length === 0 ? (
        <p className="text-white mb-4">No favorites yet.</p>
      ) : (
        <div className="row">
          {favorites.map((movie) => (
            <div key={movie.id} className="col-md-3 mb-4">
              <div className="card h-100">
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  className="card-img-top"
                  alt={movie.title}
                />

                <div className="card-body d-flex flex-column">
                  <h6 className="card-title">{movie.title}</h6>

                  <button
                    className="btn btn-danger btn-sm mt-auto"
                    onClick={() => handleRemoveFavorite(movie.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;