import type { ReactNode } from "react";
import type { Movie } from "../interfaces/MovieInterface";

type MovieCardProps = {
  movie: Pick<Movie, "title" | "poster_path">;
  children?: ReactNode;
};

// Felles filmkort med plakat og tittel. Innholdet under tittelen
// (dato, knapper, rating osv.) sendes inn som children.
// Kolonnebredden (col-md-3 osv.) styres av siden som bruker kortet.
// data-bs-theme="dark" gir mørk bakgrunn (#212529), lys tekst og mørke
// skjemaelementer for alt inni kortet.
function MovieCard({ movie, children }: MovieCardProps) {
  return (
    <div className="card h-100 border-secondary-subtle" data-bs-theme="dark">
      {movie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          className="card-img-top"
          alt={movie.title}
        />
      ) : (
        <div className="p-4 text-center border-bottom">
          No image available
        </div>
      )}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-white">{movie.title}</h5>
        {children}
      </div>
    </div>
  );
}

export default MovieCard;
