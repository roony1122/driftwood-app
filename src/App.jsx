import React, { useEffect, useState } from "react";
import { fetchProjects } from "./api/client";
import { formatCurrency } from "./utils/formatCurrency";

export default function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);

  return (
    <div className="dashboard">
      <h1>Driftwood</h1>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            {p.name} — {formatCurrency(p.budget)}
          </li>
        ))}
      </ul>
    </div>
  );
}
