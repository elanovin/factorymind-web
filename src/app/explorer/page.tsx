"use client";

import { useEffect, useState } from "react";
import { API_BASE } from "@/lib/api";

export default function ExplorerPage() {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const res = await fetch(`${API_BASE}/incidents`);
        const data = await res.json();
        setIncidents(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    

    fetchIncidents();
  }, []);

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Incident Explorer</h1>

      <div className="flex gap-4 mb-6">
        <input
          placeholder="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Severities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      {loading && <p>Loading incidents...</p>}

      {!loading && (
      <div className="space-y-3">
        {(() => {
          const filtered = incidents
            .filter((incident) =>
              categoryFilter
                ? incident.category?.toLowerCase().includes(categoryFilter.toLowerCase())
                : true
            )
            .filter((incident) =>
              severityFilter ? incident.severity === severityFilter : true
            );

            if (filtered.length === 0) {
              return <p className="text-gray-500">No incidents found.</p>;
            }
            
            return (
              <>
                <p className="text-sm text-gray-600">{filtered.length} incident(s) found</p>
            
                {filtered.map((incident) => (
                  <div key={incident.id} className="border rounded p-3">
                    <p><strong>Machine:</strong> {incident.machine_id}</p>
                    <p><strong>Category:</strong> {incident.category}</p>
                    <p><strong>Severity:</strong> {incident.severity}</p>
                    <p><strong>Description:</strong> {incident.description}</p>
                    <p><strong>Resolution:</strong> {incident.resolution}</p>
                  </div>
                ))}
              </>
            );
        })()}
      </div>
    )}

    </main>
  );
}