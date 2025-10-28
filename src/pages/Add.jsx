import React, { useState, useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import MovieCard from "../components/MovieCard";

const API_KEY = "ff61c330"; // Replace with your OMDB key

export default function Add() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const { addMovieToWatchlist, addMovieToWatched } = useContext(GlobalContext);

  const onChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length === 0) {
      setResults([]);
      setError("");
      return;
    }

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${value}`
      );
      const data = await response.json();

      if (data.Response === "True") {
        setResults(data.Search);
        setError("");
      } else {
        setResults([]);
        setError("No movies found. Try another title.");
      }
    } catch {
      setError("Error fetching movies.");
    }
  };

  // 🧩 Function to handle both watchlist & watched addition and hide movie
  const handleAction = (movie, type) => {
    if (type === "watchlist") addMovieToWatchlist(movie);
    if (type === "watched") addMovieToWatched(movie);

    // Hide that movie from current search results
    setResults((prevResults) =>
      prevResults.filter((m) => m.imdbID !== movie.imdbID)
    );
  };

  return (
    <div className="add-page">
      <h2>🎬 Search Movies</h2>
      <input
        type="text"
        value={query}
        placeholder="Search for a movie..."
        onChange={onChange}
        className="search-input"
      />
      {error && <p className="error">{error}</p>}
      <div className="movie-grid">
        {results.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onAddToWatchlist={() => handleAction(movie, "watchlist")}
            onWatched={() => handleAction(movie, "watched")}
          />
        ))}
      </div>
    </div>
  );
}
