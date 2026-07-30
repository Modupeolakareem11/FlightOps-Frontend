import { useEffect, useState } from "react";

export default function RecentAlerts() {
  const [alerts, setAlerts] = useState([
    { id: 1, level: "Warning", message: "Low fuel on Flight A123", time: "2026-07-22 11:00" },
    { id: 2, level: "Critical", message: "Engine anomaly detected on Flight B456", time: "2026-07-22 10:45" },
  ]);

  // Placeholder for where a real API fetch would occur
  useEffect(() => {
    // Example side-effect: update page title when viewing dashboard
    document.title = "Dashboard - Recent Alerts";
  }, []);

  return (
    <section style={{ border: "1px solid #ddd", padding: "16px", borderRadius: 8, background: "#fff" }}>
      <h2 style={{ margin: "0 0 12px 0" }}>Recent Alerts</h2>
      {alerts.length === 0 ? (
        <div>No recent alerts.</div>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {alerts.map((a) => (
            <li key={a.id} style={{ padding: "8px 0", borderBottom: "1px solid #f0f0f0" }}>
              <div style={{ fontWeight: 600 }}>{a.message}</div>
              <div style={{ fontSize: 12, color: "#666" }}>{a.level} • {a.time}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
