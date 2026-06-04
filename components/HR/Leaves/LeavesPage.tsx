import React from "react";

export default function LeavesPage() {
  const leaves = [
    { name: "Amit Sharma", type: "Sick Leave", days: 2, status: "Pending" },
    { name: "Priya Singh", type: "Casual Leave", days: 1, status: "Approved" },
    { name: "Rahul Verma", type: "Annual Leave", days: 5, status: "Rejected" },
  ];

  const getColor = (status: string) => {
    if (status === "Approved") return "green";
    if (status === "Rejected") return "red";
    return "orange";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>
        HR Leave Management
      </h1>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={th}>Name</th>
            <th style={th}>Type</th>
            <th style={th}>Days</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((l, i) => (
            <tr key={i}>
              <td style={td}>{l.name}</td>
              <td style={td}>{l.type}</td>
              <td style={td}>{l.days}</td>
              <td style={{ ...td, color: getColor(l.status), fontWeight: "bold" }}>
                {l.status}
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