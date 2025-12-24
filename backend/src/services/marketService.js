export const getMarketData = async () => {
  return {
    nifty50: {
      price: 21456.70,
      change: "+120.50 (0.56%)",
      lastUpdated: new Date()
    },
    sensex: {
      price: 71350.40,
      change: "+350.20 (0.49%)",
      lastUpdated: new Date()
    },
    usdInr: {
      price: 83.15,
      change: "-0.05 (0.06%)",
      lastUpdated: new Date()
    },
    gold: {
      price: 62500,
      unit: "10g",
      lastUpdated: new Date()
    },
    silver: {
      price: 74500,
      unit: "1kg",
      lastUpdated: new Date()
    }
  };
};
