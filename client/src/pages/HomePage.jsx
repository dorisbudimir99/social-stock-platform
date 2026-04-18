import SearchBar from "../components/SearchBar";
import StockCard from "../components/StockCard";

function HomePage() {
  const cardStyle = {
    border: "1px solid #ddd",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
    backgroundColor: "#fff",
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to StockSocial</h1>
      <p>Track stocks and collaborate with others</p>

      <SearchBar />

      <div style={{ marginTop: "40px" }}>
        <h2>Popular Stocks</h2>

        <StockCard symbol="AAPL" name="Apple" price={260} />
        <StockCard symbol="TSLA" name="Tesla" price={349} />
        <StockCard symbol="NVDA" name="Nvidia" price={900} />
        <StockCard symbol="AMZN" name="Amazon" price={185} />
        <StockCard symbol="MSFT" name="Microsoft" price={425} />
        <StockCard symbol="GOOGL" name="Google" price={155} />
      </div>

      {/* Latest News */}
      <div style={{ marginTop: "40px" }}>
        <h2>Latest News</h2>

        <div style={cardStyle}>
          <h4>Market Trends Upward</h4>
          <p>Stocks are rising as tech companies show strong performance.</p>
          <a href="https://www.cnbc.com/markets/" target="_blank" rel="noreferrer">
            Read more
          </a>
        </div>

        <div style={cardStyle}>
          <h4>AI Stocks Continue Growth</h4>
          <p>Nvidia and AI companies continue to dominate the market.</p>
          <a href="https://www.bloomberg.com/markets" target="_blank" rel="noreferrer">
            Read more
          </a>
        </div>

        <div style={cardStyle}>
          <h4>Breaking News</h4>
          <p>Federal interest rate decisions expected later this week.</p>
          <a href="https://www.reuters.com/markets/" target="_blank" rel="noreferrer">
            Read more
          </a>
        </div>
      </div>
    </div>
  );
}

export default HomePage;