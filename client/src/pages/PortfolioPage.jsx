import { useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";

function PortfolioPage() {
  const { portfolio, removeFromPortfolio } = useContext(PortfolioContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Portfolio</h1>

      {portfolio.length === 0 ? (
        <p>No stocks in portfolio yet</p>
      ) : (
        portfolio.map((stock, index) => (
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
            <p>Quantity: {stock.quantity}</p>
            <p>Total Value: ${(Number(stock.price) * stock.quantity).toFixed(2)}</p>

            <button
              onClick={() => removeFromPortfolio(stock.symbol)}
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

export default PortfolioPage;