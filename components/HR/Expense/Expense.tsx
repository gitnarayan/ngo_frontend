import React from "react";

export default function Expense() {
  const expenses = [
    { title: "Office Rent", category: "Infrastructure", amount: 20000, status: "Approved" },
    { title: "Travel Allowance", category: "Operations", amount: 5000, status: "Pending" },
    { title: "Laptop Purchase", category: "Assets", amount: 55000, status: "Rejected" },
  ];

  const getColor = (status: string) => {
    if (status === "Approved") return "green";
    if (status === "Pending") return "orange";
    return "red";
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: "bold" }}>Expense Management</h1>

      <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={th}>Title</th>
            <th style={th}>Category</th>
            <th style={th}>Amount</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((e, i) => (
            <tr key={i}>
              <td style={td}>{e.title}</td>
              <td style={td}>{e.category}</td>
              <td style={td}>₹{e.amount}</td>
              <td style={{ ...td, color: getColor(e.status), fontWeight: "bold" }}>
                {e.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left",
};

const td: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "10px",
};