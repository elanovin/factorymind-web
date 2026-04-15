"use client";

import { useState } from "react";
import { API_BASE } from "@/lib/api";

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_BASE}/incidents/import`, {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setMessage(`Imported ${data.imported} incidents ✅`);
      } else {
        const errorText = await res.text();
        setMessage(`Import failed ❌: ${errorText}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("Connection error ❌");
    }
  };

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Import Incidents</h1>
  
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        
        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
  
        <button
          onClick={handleUpload}
          style={{
            backgroundColor: "Blue",
            color: "white",
            padding: "10px",
            borderRadius: "6px",
            width: "150px"
          }}
        >
          Upload File
        </button>
  
        {message && <p>{message}</p>}
  
      </div>
    </main>
  );
}