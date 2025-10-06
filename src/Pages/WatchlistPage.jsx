import React from "react";
import { useWatchlist } from "../Context/WatchlistContext";
import MovieList from "../Components/MovieList";

function WatchlistPage() {
  const { Watchlist } = useWatchlist();

  if (Watchlist.length === 0) return <p className="p-4 ext-xl font-bold ">Your watchlist is empty.</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Watchlist</h2>
      <MovieList movies={Watchlist} />
    </div>
  );
}

export default WatchlistPage;
