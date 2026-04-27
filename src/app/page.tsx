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
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-900 md:px-10">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-8 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <Link href="/" className="text-sky-700">Ask Assistant</Link>
            <Link href="/explorer" className="text-slate-500 transition hover:text-slate-800">Incident Explorer</Link>
            <Link href="/add" className="text-slate-500 transition hover:text-slate-800">Add Incident</Link>
            <Link href="/import" className="text-slate-500 transition hover:text-slate-800">Import Incidents</Link>
          </div>
        </nav>

        <section className="relative mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 p-8 text-slate-100 shadow-[0_20px_70px_rgba(2,6,23,0.45)] md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-emerald-300/10 blur-3xl" />
          <span className="mb-6 inline-flex items-center rounded-full border border-emerald-300/35 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-200">
            AI-powered
          </span>
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-emerald-300/95">
            Factory Operations Intelligence
          </p>
          <h1 className="mb-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            FactoryMind Assistant
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            Get fast, structured diagnosis for machine issues with root cause analysis, recommended fixes, confidence scoring, and related incidents.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Describe Equipment Problem</h2>
          <textarea
            className="min-h-48 w-full rounded-2xl border border-slate-300 bg-slate-50 p-5 text-base leading-relaxed text-slate-900 outline-none transition duration-200 hover:border-slate-400 hover:bg-white focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
            placeholder="Example: Conveyor motor overheats after 40 minutes of runtime and vibration increases near bearing housing."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={handleAsk}
              className="rounded-xl bg-sky-700 px-6 py-3 text-base font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-sky-800 hover:shadow-md"
            >
              {loading ? "Analyzing..." : "Ask Assistant"}
            </button>
            {loading && <p className="text-sm text-slate-500">Analyzing problem...</p>}
          </div>
        </section>

        {result && (
          <section className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="mb-4 text-xl font-semibold text-slate-900">AI Diagnosis</h2>
              <div className="space-y-4">
                <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-red-700">Root Cause</p>
                  <p className="mb-2 text-lg">⚠️</p>
                  <p className="text-slate-800">{result.answer.root_cause}</p>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-sky-700">Suggested Fix</p>
                  <p className="mb-2 text-lg">🔧</p>
                  <p className="text-slate-800">{result.answer.suggested_fix}</p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">Confidence</p>
                  <p className="mb-2 text-lg">✅</p>
                  <p className="text-lg font-semibold text-emerald-900">{result.answer.confidence}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-semibold text-slate-900">Feedback</h3>
              <p className="mb-4 text-sm text-slate-600">Was this recommendation helpful for your maintenance team?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => sendFeedback(true)}
                  disabled={feedbackGiven !== null}
                  className={`rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 ${
                    feedbackGiven === true ? "bg-slate-900" : "bg-sky-700 hover:-translate-y-0.5 hover:bg-sky-800 hover:shadow-md"
                  } ${feedbackGiven !== null ? "opacity-80" : ""}`}
                >
                  Helpful
                </button>

                <button
                  onClick={() => sendFeedback(false)}
                  disabled={feedbackGiven !== null}
                  className={`rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 ${
                    feedbackGiven === false ? "bg-slate-900" : "bg-slate-500 hover:-translate-y-0.5 hover:bg-slate-600 hover:shadow-md"
                  } ${feedbackGiven !== null ? "opacity-80" : ""}`}
                >
                  Not Helpful
                </button>
              </div>
              {feedbackMessage && (
                <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-700">
                  {feedbackMessage}
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
              <h2 className="mb-4 text-xl font-semibold text-slate-900">Similar Incidents</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {result.similar_incidents.map((incident: any) => (
                  <div
                    key={incident.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-800">Machine: {incident.machine_id}</p>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-800">
                          {incident.category}
                        </span>
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                          {incident.severity}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Description</p>
                        <p className="text-sm leading-relaxed text-slate-700">{incident.description}</p>
                      </div>
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Resolution</p>
                        <p className="text-sm leading-relaxed text-slate-700">{incident.resolution}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}