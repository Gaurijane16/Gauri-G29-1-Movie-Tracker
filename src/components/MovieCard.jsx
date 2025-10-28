import React from "react";

export default function MovieCard({ movie, onAddToWatchlist, onWatched, onRemove }) {
  return (
    <div className="movie-card">
      <img
        src={movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
        alt={movie.Title}
        style={{ width: "200px", borderRadius: "8px" }}
      />
      <div style={{ padding: "10px" }}>
        <h3 style={{ margin: "8px 0" }}>{movie.Title}</h3>
        <p style={{ color: "#aaa" }}>{movie.Year}</p>

        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "10px" }}>
          {onAddToWatchlist && (
            <button onClick={onAddToWatchlist} className="btn add">+ Watchlist</button>
          )}
          {onWatched && (
            <button onClick={onWatched} className="btn watched">Watched</button>
          )}
          {onRemove && (
            <button onClick={onRemove} className="btn remove">Remove</button>
          )}
        </div>
      </div>
    </div>
  );
}





