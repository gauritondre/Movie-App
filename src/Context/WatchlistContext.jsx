import { useState, useEffect, createContext, useContext } from "react";

const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [Watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(Watchlist));
  }, [Watchlist]);

  const addToWatchList = (movie) => {
    if (!Watchlist.some((m) => m.id === movie.id)) {
      setWatchlist([...Watchlist, movie]);
    }
  };

  const removeFromWatchlist = (movieId) => {
    setWatchlist(Watchlist.filter((m) => m.id !== movieId));
  };

  return (
    <WatchListContext.Provider value={{ Watchlist, addToWatchList, removeFromWatchlist }}>
      {children}
    </WatchListContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useWatchlist = () => useContext(WatchListContext);
