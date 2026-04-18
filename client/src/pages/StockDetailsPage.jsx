import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { WatchlistContext } from "../context/WatchlistContext";
import { PortfolioContext } from "../context/PortfolioContext";
import axios from "axios";
import PriceChart from "../components/PriceChart";

function StockDetailsPage() {
  const { symbol } = useParams();
  const { addToWatchlist } = useContext(WatchlistContext);
  const { addToPortfolio } = useContext(PortfolioContext);

  const [stock, setStock] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchStockData = async () => {
      setLoading(true);
      setError("");

      try {
        const stockResponse = await axios.get(
          `http://localhost:5000/api/stocks/${symbol}`
        );
        setStock(stockResponse.data);
      } catch (err) {
        setError("Failed to load stock data");
        setStock(null);
        setLoading(false);
        return;
      }

      try {
        const historyResponse = await axios.get(
          `http://localhost:5000/api/stocks/${symbol}/history`
        );
        setHistory(historyResponse.data);
      } catch (err) {
        console.log("History failed to load");
        setHistory([]);
      }

      setLoading(false);
    };

    fetchStockData();
  }, [symbol]);

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading stock data...</div>;
  }

  if (error) {
    return <div style={{ padding: "20px" }}>{error}</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Stock Details</h1>

      {stock ? (
        <>
          <h2>{stock.symbol}</h2>

          <p><strong>Current Price:</strong> ${stock.price}</p>
          <p><strong>Daily Change:</strong> {stock.change}</p>
          <p><strong>Day High:</strong> ${stock.high}</p>
          <p><strong>Day Low:</strong> ${stock.low}</p>
          <p><strong>Previous Close:</strong> ${stock.previousClose}</p>

          <button
            onClick={() => addToWatchlist(stock)}
            style={{ padding: "10px", marginTop: "10px", marginRight: "10px" }}
          >
            Add to Watchlist
          </button>

          <div style={{ marginTop: "20px", marginBottom: "20px" }}>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              style={{ padding: "10px", width: "80px", marginRight: "10px" }}
            />
            <button
              onClick={() => addToPortfolio(stock, quantity)}
              style={{ padding: "10px" }}
            >
              Add to Portfolio
            </button>
          </div>

          {history.length > 0 ? (
            <PriceChart data={history} />
          ) : (
            <p>Chart data not available right now.</p>
          )}
        </>
      ) : (
        <p>No data found</p>
      )}
    </div>
  );
}

export default StockDetailsPage;