import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import movieService from "../services/movieService";
import type { Movie } from "../interfaces/MovieInterface";
import MovieCard from "../components/MovieCard";

function HomePage() {
  const { isLoggedIn, username } = useAuth();
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const data = await movieService.getPopularMovies();
        setPopularMovies(data.results || []);
      } catch (error) {
        console.error("Could not fetch popular movies", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPopularMovies();
  }, []);

  return (
    <div>
      <div
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "top center",
          color: "white",
          padding: "100px 0",
          minHeight: "420px",
        }}
      >
        <div className="container">
          <h1 className="mb-3">
            {isLoggedIn ? `Welcome back, ${username}` : "Welcome to MovieApp"}
          </h1>

          <p className="lead mb-4">
            Search for movies, save your favorites, build your watchlist, and
            rate the films you have seen.
          </p>

          <div className="d-flex flex-wrap gap-2">
            <Link to="/search" className="btn btn-light">
              Search Movies
            </Link>

            {isLoggedIn && (
              <>
                <Link to="/favorites" className="btn btn-outline-light">
                  My Favorites
                </Link>
                <Link to="/wanttowatch" className="btn btn-outline-light">
                  My Watchlist
                </Link>
                <Link to="/ratings" className="btn btn-outline-light">
                  My Ratings
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <div className="p-4 bg-dark text-white rounded shadow-sm">
          <h3 className="mb-4">Popular Movies</h3>

          {isLoading ? (
            <div className="d-flex justify-content-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="row">
              {popularMovies.slice(0, 8).map((movie) => (
                <div className="col-md-3 mb-4" key={movie.id}>
                  <MovieCard movie={movie}>
                    <p className="card-text text-muted">
                      {movie.release_date || "No release date"}
                    </p>

                    <Link
                      to={`/movies/${movie.id}`}
                      className="btn btn-outline-light mt-auto"
                    >
                      View Details
                    </Link>
                  </MovieCard>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;