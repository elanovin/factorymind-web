"use client";

import Link from "next/link";
import { useState } from "react";
import { API_BASE } from "@/lib/api";

export default function Home() {
  const [feedbackGiven, setFeedbackGiven] = useState<null | boolean>(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleAsk = async () => {
    if (!query.trim()) return;
    setFeedbackGiven(null);
    setFeedbackMessage("");

    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  const sendFeedback = async (isHelpful: boolean) => {
    if (!result) return;
    setFeedbackGiven(isHelpful);
    try {
      const res = await fetch(`${API_BASE}/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          answer: result.answer.suggested_fix,
          is_helpful: isHelpful,
        }),
      });
  
      if (res.ok) {
        setFeedbackMessage("Feedback saved! ");
      } else {
        setFeedbackMessage("Feedback failed! ");
      }
    } catch (err) {
      console.error(err);
      setFeedbackMessage("Connection error ");
    }
  };

  

  return (
    <main className="p-10 max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-8">

        <nav className="mb-8 border-b pb-4">
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="text-blue-600">Ask Assistant</Link>
            <Link href="/explorer" className="text-gray-500">Incident Explorer</Link>
            <Link href="/add" className="text-gray-500">Add Incident</Link>
            <Link href="/import" className="text-gray-500">Import Incidents</Link>
          </div>
        </nav>

        <h1 className="text-3xl font-bold mb-4">FactoryMind AI</h1>

        <textarea
          className="w-full border p-3 rounded mb-4"
          placeholder="Describe the machine problem..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          onClick={handleAsk}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Analyzing..." : "Ask Assistant"}
        </button>

        {loading && <p className="mt-4 text-gray-500">Analyzing problem...</p>}

        {result && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2 border-b pb-2">
              AI Diagnosis
            </h2>

            <div className="space-y-2">
              <p><strong>Root Cause:</strong> {result.answer.root_cause}</p>
              <p><strong>Fix:</strong> {result.answer.suggested_fix}</p>
              <p><strong>Confidence:</strong> {result.answer.confidence}</p>
            </div>
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Was this helpful?</h3>
              <div className="flex gap-3">


              <button
                onClick={() => sendFeedback(true)}
                disabled={feedbackGiven !== null}
                style={{
                  backgroundColor: feedbackGiven === true ? "black" : "#0ea5e9",
                  color: "white",
                  padding: "10px 16px",
                  borderRadius: "6px",
                  border: "none",
                  opacity: feedbackGiven !== null ? 0.8 : 1,
                }}
              >
                Helpful
              </button>

              <button
                onClick={() => sendFeedback(false)}
                disabled={feedbackGiven !== null}
                style={{
                  backgroundColor: feedbackGiven === false ? "black" : "gray",
                  color: "white",
                  padding: "10px 16px",
                  borderRadius: "6px",
                  border: "none",
                  opacity: feedbackGiven !== null ? 0.8 : 1,
                }}
              >
                Not Helpful
              </button>
              </div>
              {feedbackMessage && <p className="mt-2">{feedbackMessage}</p>}
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2 border-b pb-2">
                Similar Incidents
              </h2>

              <div className="space-y-3">
                {result.similar_incidents.map((incident: any) => (
                  <div
                    key={incident.id}
                    className="border rounded-lg p-4 bg-gray-50 shadow-sm"
                  >
                    <p><strong>Machine:</strong> {incident.machine_id}</p>
                    <p><strong>Category:</strong> {incident.category}</p>
                    <p><strong>Severity:</strong> {incident.severity}</p>
                    <p><strong>Description:</strong> {incident.description}</p>
                    <p><strong>Resolution:</strong> {incident.resolution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}