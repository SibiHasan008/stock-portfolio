"use client";

import { Table } from "antd";
import { data } from "./data/portfolio"; 
import { columns } from "./data/columns";


export default function Home() {
  return (
    <div className="font-sans">
      WELCOME
      <div className="relative w-64 h-64 sm:w-96 sm:h-96">
        <Table dataSource={data} columns={columns} />
        </div>
    </div>
  );
}
