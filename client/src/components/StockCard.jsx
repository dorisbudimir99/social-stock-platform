import { useNavigate } from "react-router-dom";

function StockCard({ symbol, name, price }) {
  const navigate = useNavigate();

  const logos = {
    AAPL: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    TSLA: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    NVDA: "https://logo.clearbit.com/nvidia.com",
    AMZN: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    MSFT: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    GOOGL: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  };

  return (
    <div
      onClick={() => navigate(`/stock/${symbol}`)}
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
        cursor: "pointer",
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h3>{symbol}</h3>
        <p>{name}</p>
        <p style={{ fontWeight: "bold" }}>${price}</p>
      </div>

      <img
        src={logos[symbol]}
        alt={symbol}
        style={{
          width: "50px",
          height: "50px",
          objectFit: "contain"
        }}
      />
    </div>
  );
}

export default StockCard;