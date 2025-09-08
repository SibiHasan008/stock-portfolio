export type PortfolioStock = {
  key: string;
  name: string;
  symbol: string;
  purchasePrice: number;
  qty: number;
  cmp?: number;
  peRatio?: number;
  latestEarnings?: number;
};

export type PortfolioSector = {
  name: string;
  key: string;
  children: PortfolioStock[];
};

export const data: PortfolioSector[]  = [
  {
    "name": "Financial",
    "key": "financial",
    "children": [
      {
        "key": "HDFC",
        "name": "HDFC Bank",
        "symbol": "HDFCBANK",
        "purchasePrice": 1490,
        "qty": 50
      },
      {
        "key": "BAJFIN",
        "name": "Bajaj Finance",
        "symbol": "BAJFINANCE",
        "purchasePrice": 6466,
        "qty": 15
      },
      {
        "key": "ICICI",
        "name": "ICICI Bank",
        "symbol": "532174",
        "purchasePrice": 780,
        "qty": 84
      },
      {
        "key": "BAJHOUS",
        "name": "Bajaj Housing",
        "symbol": "544252",
        "purchasePrice": 130,
        "qty": 504
      },
      {
        "key": "SAVFIN",
        "name": "Savani Financials",
        "symbol": "511577",
        "purchasePrice": 24,
        "qty": 1080
      }
    ]
  },
  {
    "name": "Tech",
    "key": "tech",
    "children": [
      {
        "key": "AFFLE",
        "name": "Affle India",
        "symbol": "AFFLE",
        "purchasePrice": 1151,
        "qty": 50
      },
      {
        "key": "LTIM",
        "name": "LTI Mindtree",
        "symbol": "LTIM",
        "purchasePrice": 4775,
        "qty": 16
      },
      {
        "key": "KPIT",
        "name": "KPIT Tech",
        "symbol": "542651",
        "purchasePrice": 672,
        "qty": 61
      },
      {
        "key": "TATATECH",
        "name": "Tata Tech",
        "symbol": "544028",
        "purchasePrice": 1072,
        "qty": 63
      },
      {
        "key": "BLS",
        "name": "BLS E-Services",
        "symbol": "544107",
        "purchasePrice": 232,
        "qty": 191
      }
    ]
  }
]
