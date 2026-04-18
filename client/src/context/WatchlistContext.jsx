import { createContext, useState } from "react";

export const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = (stock) => {
    const alreadyExists = watchlist.find(
      (item) => item.symbol === stock.symbol
    );

    if (!alreadyExists) {
      setWatchlist((prev) => [...prev, stock]);
    }
  };

  const removeFromWatchlist = (symbol) => {
    setWatchlist((prev) => prev.filter((stock) => stock.symbol !== symbol));
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};