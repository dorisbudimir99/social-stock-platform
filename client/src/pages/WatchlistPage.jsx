import { useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";

function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useContext(WatchlistContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Watchlist</h1>

      {watchlist.length === 0 ? (
        <p>No stocks added yet</p>
      ) : (
        watchlist.map((stock, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              backgroundColor: "#fff",
            }}
          >
            <h3>{stock.symbol}</h3>
            <p>Price: ${stock.price}</p>
            <p>Change: {stock.change}</p>

            <button
              onClick={() => removeFromWatchlist(stock.symbol)}
              style={{
                padding: "8px 12px",
                marginTop: "10px",
                backgroundColor: "#111",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default WatchlistPage;