import { createContext, useState } from "react";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState([]);

  const addToPortfolio = (stock, quantity) => {
    const existingStock = portfolio.find(
      (item) => item.symbol === stock.symbol
    );

    if (existingStock) {
      setPortfolio((prev) =>
        prev.map((item) =>
          item.symbol === stock.symbol
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        )
      );
    } else {
      setPortfolio((prev) => [
        ...prev,
        {
          ...stock,
          quantity: quantity,
        },
      ]);
    }
  };

  const removeFromPortfolio = (symbol) => {
    setPortfolio((prev) => prev.filter((stock) => stock.symbol !== symbol));
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        addToPortfolio,
        removeFromPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};