import React from "react";

export default function Training() {
  const trainings = [
    { title: "React Basics", trainer: "John Doe", date: "10 June", status: "Completed" },
    { title: "HR Policies", trainer: "Jane Smith", date: "12 June", status: "Ongoing" },
    { title: "Leadership Skills", trainer: "Mike Ross", date: "15 June", status: "Upcoming" },
  ];

  const getColor = (status: string) => {
    if (status === "Completed") return "green";
    if (status === "Ongoing") return "orange";
    return "blue";
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: "bold" }}>Training Management</h1>

      <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={th}>Title</th>
            <th style={th}>Trainer</th>
            <th style={th}>Date</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {trainings.map((t, i) => (
            <tr key={i}>
              <td style={td}>{t.title}</td>
              <td style={td}>{t.trainer}</td>
              <td style={td}>{t.date}</td>
              <td style={{ ...td, color: getColor(t.status), fontWeight: "bold" }}>
                {t.status}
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