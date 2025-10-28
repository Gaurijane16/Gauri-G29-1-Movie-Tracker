import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { AppContext } from "../context/GlobalState";

const API_KEY = "your_api_key_here"; // ⬅️ Replace this with your real OMDb API key

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { dispatch, state } = useContext(AppContext);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);
        const data = await response.json();
        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError("Movie not found");
        }
      } catch (err) {
        setError("Failed to fetch movie details");
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  const addToWatchlist = () => {
    dispatch({ type: "ADD_TO_WATCHLIST", payload: movie });
  };

  const markAsWatched = () => {
    dispatch({ type: "ADD_TO_WATCHED", payload: movie });
  };

  return (
    <div className="movie-details">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="details-container">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
          alt={movie.Title}
        />
        <div className="info">
          <h1>{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>

          <div className="buttons">
            <button onClick={addToWatchlist}>+ Add to Watchlist</button>
            <button onClick={markAsWatched}>✔ Mark as Watched</button>
          </div>
        </div>
      </div>
    </div>
  );
}
