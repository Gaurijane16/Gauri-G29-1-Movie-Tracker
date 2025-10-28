import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import MovieCard from "../components/MovieCard";

export default function Watchlist() {
  const { watchlist, removeMovieFromWatchlist, addMovieToWatched } =
    useContext(GlobalContext);

  return (
    <div className="page">
      <h2>🎥 My Watchlist</h2>
      <div className="movie-grid">
        {watchlist.length > 0 ? (
          watchlist.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onWatched={() => addMovieToWatched(movie)}
              onAddToWatchlist={() =>
                removeMovieFromWatchlist(movie.imdbID)
              }
            />
          ))
        ) : (
          <h3>No movies in your Watchlist!</h3>
        )}
      </div>
    </div>
  );
}



