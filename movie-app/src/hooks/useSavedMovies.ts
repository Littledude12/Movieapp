import { useEffect, useState } from "react";
import movieService from "../services/movieService";
import type { MovieDetails } from "../interfaces/MovieDetailInterface";

// Felles for Favorite og WantToWatch: backend lagrer kun TMDB-id-en
type SavedItem = {
  externalMovieId: number;
};

// Henter en lagret filmliste (favoritter, watchlist) fra backend og
// filmdetaljene fra TMDB. fetchSaved og removeSaved må være stabile
// funksjoner, f.eks. importerte service-funksjoner.
function useSavedMovies(
  fetchSaved: () => Promise<SavedItem[]>,
  removeSaved: (externalMovieId: number) => Promise<unknown>
) {
  const [movies, setMovies] = useState<MovieDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    // Hindrer at svar som kommer etter at komponenten er fjernet setter state
    let ignore = false;

    const loadMovies = async () => {
      try {
        const savedItems = await fetchSaved();

        const movieDetails: MovieDetails[] = await Promise.all(
          savedItems.map((item) =>
            movieService.getMovieById(item.externalMovieId)
          )
        );

        if (!ignore) setMovies(movieDetails);
      } catch (error) {
        console.error(error);
        if (!ignore) setLoadError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    loadMovies();

    return () => {
      ignore = true;
    };
  }, [fetchSaved]);

  // Fjerner filmen i backend, og deretter lokalt uten å hente listen på nytt.
  // Hvis kallet feiler blir filmen værende i listen. Returnerer om det gikk.
  const removeMovie = async (externalMovieId: number) => {
    try {
      await removeSaved(externalMovieId);

      setMovies((prev) =>
        prev.filter((movie) => movie.id !== externalMovieId)
      );

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  return { movies, isLoading, loadError, removeMovie };
}

export default useSavedMovies;
