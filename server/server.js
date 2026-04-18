const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const API_KEY = process.env.ALPHA_VANTAGE_API_KEY;

// test route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// stock details route
app.get("/api/stocks/:symbol", async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get("https://www.alphavantage.co/query", {
      params: {
        function: "GLOBAL_QUOTE",
        symbol: symbol,
        apikey: API_KEY,
      },
    });

    const quote = response.data["Global Quote"];

    if (!quote || Object.keys(quote).length === 0) {
      return res.status(404).json({ error: "Stock not found" });
    }

    const stockData = {
      symbol: quote["01. symbol"],
      price: quote["05. price"],
      change: quote["10. change percent"],
      high: quote["03. high"],
      low: quote["04. low"],
      previousClose: quote["08. previous close"],
    };

    res.json(stockData);
  } catch (error) {
    console.error("Error fetching stock data:", error.message);
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});

// stock history route
app.get("/api/stocks/:symbol/history", async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get("https://www.alphavantage.co/query", {
      params: {
        function: "TIME_SERIES_DAILY",
        symbol: symbol,
        apikey: API_KEY,
      },
    });

    const timeSeries = response.data["Time Series (Daily)"];

    if (!timeSeries) {
      return res.status(404).json({ error: "Historical data not found" });
    }

    const history = Object.keys(timeSeries)
      .slice(0, 7)
      .map((date) => ({
        date: date.slice(5),
        close: Number(timeSeries[date]["4. close"]),
      }))
      .reverse();

    res.json(history);
  } catch (error) {
    console.error("Error fetching historical data:", error.message);
    res.status(500).json({ error: "Failed to fetch historical data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});