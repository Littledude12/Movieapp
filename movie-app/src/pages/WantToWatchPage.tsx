import {
  getWantToWatch,
  removeWantToWatch,
} from "../services/WantToWatchService";
import useSavedMovies from "../hooks/useSavedMovies";
import useTimedMessage from "../hooks/useTimedMessage";

function WantToWatchPage() {
  const {
    movies: list,
    isLoading,
    loadError,
    removeMovie,
  } = useSavedMovies(getWantToWatch, removeWantToWatch);
  const [message, setMessage] = useTimedMessage();

  const handleRemove = async (externalMovieId: number) => {
    const removed = await removeMovie(externalMovieId);
    setMessage(removed ? "Movie removed." : "Error removing movie.");
  };

  return (
    <div className="container mt-4">
      <h1 className="text-white mb-4">Your watchlist</h1>

      {message && <div className="alert alert-info mt-3 text-center">{message}</div>}


      {isLoading ? (
        <p>Loading...</p>
      ) : loadError ? (
        <div className="alert alert-info mt-3 text-center">Error loading watchlist.</div>
      ) : list.length === 0 ? (
        <p className="text-white mb-4">No movies added yet.</p>
      ) : (
        <div className="row">
          {list.map((movie) => (
            <div key={movie.id} className="col-md-3 mb-4">
              <div className="card h-100">
                {movie.poster_path && (
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    className="card-img-top"
                    alt={movie.title}
                  />
                )}

                <div className="card-body d-flex flex-column">
                  <h6 className="card-title">{movie.title}</h6>

                  <button
                    className="btn btn-danger btn-sm mt-auto"
                    onClick={() => handleRemove(movie.id)}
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

export default WantToWatchPage;