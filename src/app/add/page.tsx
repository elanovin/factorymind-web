"use client";

import { useState } from "react";
import { API_BASE } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function AddIncidentPage() {
  const [machineId, setMachineId] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("Medium");
  const [description, setDescription] = useState("");
  const [resolution, setResolution] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      const res = await fetch(`${API_BASE}/incidents`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          machine_id: machineId,
          category,
          severity,
          description,
          resolution,
        }),
      });

      if (res.ok) {
        router.push("/explorer");
        setMachineId("");
        setCategory("");
        setSeverity("Medium");
        setDescription("");
        setResolution("");
      } else {
        setMessage("Error adding incident ❌");
      }
    } catch (err) {
      console.error(err);
      setMessage("Connection error ❌");
    }
  };

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Add Incident</h1>

      <div className="space-y-3 pb-20">
        <input
          className="w-full border p-2 rounded"
          placeholder="Machine ID"
          value={machineId}
          onChange={(e) => setMachineId(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <select
          className="w-full border p-2 rounded"
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Resolution"
          value={resolution}
          onChange={(e) => setResolution(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "10px 16px",
            borderRadius: "6px",
          }}
        >
          Submit Incident
        </button>

        {message && <p>{message}</p>}
      </div>
    </main>
  );
}