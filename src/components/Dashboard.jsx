import React from "react";
import { Table } from "antd";

const data = [
  { key: 1, name: "Alice", score: 80, summary: "Strong in React." },
  { key: 2, name: "Bob", score: 65, summary: "Good Node skills." },
];

function Dashboard() {
  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Score", dataIndex: "score", key: "score" },
    { title: "Summary", dataIndex: "summary", key: "summary" },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Table dataSource={data} columns={columns} />
    </div>
  );
}

export default Dashboard;
