import React, { createContext, useReducer, useEffect } from "react";

const initialState = {
  watchlist: JSON.parse(localStorage.getItem("watchlist")) || [],
  watched: JSON.parse(localStorage.getItem("watched")) || []
};

export const GlobalContext = createContext(initialState);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_WATCHLIST":
      // avoid duplicates
      if (state.watchlist.some(m => m.imdbID === action.payload.imdbID)) return state;
      return { ...state, watchlist: [action.payload, ...state.watchlist] };

    case "ADD_TO_WATCHED":
      // remove from watchlist if present and add to watched
      return {
        ...state,
        watchlist: state.watchlist.filter(m => m.imdbID !== action.payload.imdbID),
        watched: [action.payload, ...state.watched]
      };

    case "REMOVE_FROM_WATCHLIST":
      return {
        ...state,
        watchlist: state.watchlist.filter(m => m.imdbID !== action.payload)
      };

    case "REMOVE_FROM_WATCHED":
      return {
        ...state,
        watched: state.watched.filter(m => m.imdbID !== action.payload)
      };

    default:
      return state;
  }
};

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(state.watchlist));
    localStorage.setItem("watched", JSON.stringify(state.watched));
  }, [state.watchlist, state.watched]);

  // action helpers
  const addMovieToWatchlist = (movie) => dispatch({ type: "ADD_TO_WATCHLIST", payload: movie });
  const addMovieToWatched = (movie) => dispatch({ type: "ADD_TO_WATCHED", payload: movie });
  const removeFromWatchlist = (id) => dispatch({ type: "REMOVE_FROM_WATCHLIST", payload: id });
  const removeFromWatched = (id) => dispatch({ type: "REMOVE_FROM_WATCHED", payload: id });

  return (
    <GlobalContext.Provider value={{
      watchlist: state.watchlist,
      watched: state.watched,
      addMovieToWatchlist,
      addMovieToWatched,
      removeFromWatchlist,
      removeFromWatched
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
