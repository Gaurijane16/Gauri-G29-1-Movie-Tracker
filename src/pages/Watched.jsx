import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import MovieCard from "../components/MovieCard";

export default function Watched() {
  const { watched, removeFromWatched } = useContext(GlobalContext);

  return (
    <div className="watched-page">
      <h2>✅ Watched Movies</h2>

      {watched.length === 0 ? (
        <p style={{ color: "#bbb" }}>No watched movies yet.</p>
      ) : (
        <div className="movie-grid">
          {watched.map(movie => (
            <div key={movie.imdbID}>
              {/* You can still use MovieCard but pass an onRemove prop */}
              <MovieCard
                movie={movie}
                onRemove={() => removeFromWatched(movie.imdbID)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

