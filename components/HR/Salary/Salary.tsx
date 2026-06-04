import React from "react";

export default function Salary() {
  const salaries = [
    { name: "Amit Sharma", month: "May", amount: 50000, status: "Paid" },
    { name: "Priya Singh", month: "May", amount: 60000, status: "Pending" },
    { name: "Rahul Verma", month: "May", amount: 45000, status: "Paid" },
  ];

  const getColor = (status: string) => {
    if (status === "Paid") return "green";
    if (status === "Pending") return "orange";
    return "red";
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: "bold" }}>Salary Management</h1>

      <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={th}>Employee</th>
            <th style={th}>Month</th>
            <th style={th}>Amount</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {salaries.map((s, i) => (
            <tr key={i}>
              <td style={td}>{s.name}</td>
              <td style={td}>{s.month}</td>
              <td style={td}>₹{s.amount}</td>
              <td style={{ ...td, color: getColor(s.status), fontWeight: "bold" }}>
                {s.status}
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