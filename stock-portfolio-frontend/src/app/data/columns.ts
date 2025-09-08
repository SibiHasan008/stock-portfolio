import { ColumnsType } from "antd/es/table";
import { PortfolioSector, PortfolioStock } from "./portfolio";

export const columns: ColumnsType<PortfolioSector | PortfolioStock> = [
  { title: "Name", dataIndex: "name", key: "sector", minWidth: 250 },
  { title: "Symbol", dataIndex: "symbol", key: "symbol", minWidth: 150 },
  {
    title: "Purchase Price",
    dataIndex: "purchasePrice",
    key: "purchasePrice",
    minWidth: 150,
  },
  { title: "Quantity", dataIndex: "qty", key: "qty", minWidth: 150 },
  {
    title: "Investment",
    key: "investment",
    render: (_, record: any) =>
      record.purchasePrice && record.qty
        ? record.purchasePrice * record.qty
        : "-",
    minWidth: 150,
  },
  { title: "CMP (Live)", dataIndex: "cmp", key: "cmp" },
  {
    title: "Present Value",
    key: "presentValue",
    render: (_, record: any) =>
      record.cmp && record.qty ? (record.cmp * record.qty).toFixed(2) : "-",
    minWidth: 150,
  },
  //   {
  //     title: "Gain/Loss",
  //     key: "gainLoss",
  //     render: (_, record: any) => {
  //       if (record.cmp) {
  //         const investment = record.purchasePrice * record.qty;
  //         const presentValue = record.cmp * record.qty;
  //         const gainLoss = presentValue - investment;
  //         return (
  //           <span style={{ color: gainLoss >= 0 ? "green" : "red" }}>
  //             {gainLoss.toFixed(2)}
  //           </span>
  //         );
  //       }
  //       return "-";
  //     },
  //   },
  //   { title: "P/E Ratio", dataIndex: "peRatio", key: "peRatio" },
  //   {
  //     title: "Latest Earnings",
  //     dataIndex: "latestEarnings",
  //     key: "latestEarnings",
  //   },
];
