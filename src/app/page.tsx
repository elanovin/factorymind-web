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
  const [feedbackStatus, setFeedbackStatus] = useState<"success" | "error" | null>(null);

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
    setFeedbackMessage("");
    setFeedbackStatus(null);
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
        setFeedbackMessage("Thanks, this helps improve the system.");
        setFeedbackStatus("success");
      } else {
        setFeedbackMessage("Feedback failed!");
        setFeedbackStatus("error");
      }
    } catch (err) {
      console.error(err);
      setFeedbackMessage("Connection error");
      setFeedbackStatus("error");
    }
  };

  const getSeverityStyles = (severity: string) => {
    const value = (severity || "").toLowerCase();
    if (value.includes("critical") || value.includes("high")) {
      return "bg-red-100 text-red-800 ring-red-200";
    }
    if (value.includes("medium") || value.includes("moderate")) {
      return "bg-amber-100 text-amber-800 ring-amber-200";
    }
    return "bg-emerald-100 text-emerald-800 ring-emerald-200";
  };

  const getSeverityBorder = (severity: string) => {
    const value = (severity || "").toLowerCase();
    if (value.includes("critical") || value.includes("high")) {
      return "border-l-red-500";
    }
    if (value.includes("medium") || value.includes("moderate")) {
      return "border-l-amber-500";
    }
    return "border-l-emerald-500";
  };

  const getConfidencePercent = (value: string) => {
    const match = value?.match(/(\d{1,3})/);
    const num = match ? Number.parseInt(match[1], 10) : 78;
    return Math.max(0, Math.min(100, num));
  };

  

  return (
    <main className="min-h-screen bg-slate-100/80 text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 px-5 py-6 text-slate-200 shadow-[0_10px_30px_rgba(2,6,23,0.28)] lg:w-72 lg:border-b-0 lg:border-r lg:px-6">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-lg font-bold text-white">
              F
            </div>
            <div>
              <p className="text-base font-semibold text-white">FactoryMind</p>
              <p className="text-xs text-slate-400">Industrial AI Platform</p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2 lg:block lg:space-y-1">
            <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-sky-600/20 px-4 py-2 text-sm font-semibold text-sky-200 ring-1 ring-sky-400/40 transition hover:bg-sky-600/30 lg:flex">
              <span>🤖</span>
              Ask Assistant
            </Link>
            <Link href="/explorer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:flex">
              <span>🧭</span>
              Incident Explorer
            </Link>
            <Link href="/add" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:flex">
              <span>➕</span>
              Add Incident
            </Link>
            <Link href="/import" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:flex">
              <span>📥</span>
              Import Incidents
            </Link>
            <Link href="/analytics" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:flex">
              <span>📊</span>
              Analytics
            </Link>
            <Link href="/settings" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:flex">
              <span>⚙️</span>
              Settings
            </Link>
          </nav>
        </aside>

        <section className="flex-1 px-4 py-5 md:px-7 md:py-7">
          <header className="mb-6 rounded-3xl border border-slate-200 bg-white px-5 py-5 shadow-md md:px-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                  Troubleshooting Assistant
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  Operational diagnosis workspace for maintenance and reliability teams.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">Live API</span>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200">Vector Search</span>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-200">OpenAI Enabled</span>
              </div>
            </div>
          </header>

          <section className="grid gap-6 xl:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md xl:col-span-2">
              <h2 className="mb-2 text-lg font-bold text-slate-900">Describe the Production Issue</h2>
              <p className="mb-5 text-sm text-slate-500">Provide symptoms, timing, machine behavior, and observed alarms.</p>
              <textarea
                className="min-h-56 w-full rounded-2xl border border-slate-300 bg-slate-50 p-5 text-base leading-relaxed text-slate-900 outline-none transition duration-200 hover:border-slate-400 hover:bg-white focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                placeholder="Example: CNC spindle temperature rises rapidly during night shift, triggering intermittent thermal shutdown after 25 minutes under heavy load."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  onClick={handleAsk}
                  className="rounded-xl bg-sky-700 px-7 py-3 text-base font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-sky-800 hover:shadow-md"
                >
                  {loading ? "Analyzing..." : "Ask Assistant"}
                </button>
                {loading && <p className="text-sm text-slate-500">Running diagnostic analysis...</p>}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md">
              <h3 className="mb-4 text-lg font-bold text-slate-900">System Status</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="text-slate-600">API Connectivity</span>
                  <span className="font-semibold text-emerald-700">Healthy</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="text-slate-600">Vector Index</span>
                  <span className="font-semibold text-emerald-700">Online</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="text-slate-600">AI Inference</span>
                  <span className="font-semibold text-emerald-700">Ready</span>
                </div>
              </div>
              <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">How it works</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  The assistant combines similar incidents from vector search with AI reasoning to generate practical troubleshooting recommendations.
                </p>
              </div>
            </div>
          </section>

          {result && (
            <section className="mt-6 space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md">
                <h2 className="mb-5 text-xl font-bold text-slate-900">Operational Decision Panel</h2>
                <div className="grid gap-5 md:grid-cols-3">
                  <div className="rounded-2xl border border-red-200 bg-red-100 p-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-wide text-red-800">Root Cause</p>
                    <p className="mb-2 text-xl">⚠️</p>
                    <p className="text-sm leading-relaxed text-slate-800">{result.answer.root_cause}</p>
                  </div>
                  <div className="rounded-2xl border border-sky-100 bg-sky-50 p-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-wide text-sky-800">Recommended Fix</p>
                    <p className="mb-2 text-xl">🛠</p>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-700">Actionable Step</p>
                    <p className="text-sm leading-relaxed text-slate-800">{result.answer.suggested_fix}</p>
                  </div>
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-wide text-emerald-800">Confidence</p>
                    <p className="mb-2 text-xl">✓</p>
                    <p className="text-2xl font-bold text-emerald-900">{result.answer.confidence}</p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${getConfidencePercent(result.answer.confidence)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs font-medium text-emerald-700">
                      {getConfidencePercent(result.answer.confidence)}% model confidence
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md lg:col-span-2">
                  <h2 className="mb-5 text-xl font-bold text-slate-900">Similar Incidents</h2>
                  <div className="space-y-4">
                    {result.similar_incidents.map((incident: any) => (
                      <article
                        key={incident.id}
                        className={`rounded-2xl border border-slate-200 border-l-4 bg-slate-50 p-5 shadow-sm transition duration-200 hover:border-slate-300 hover:bg-white hover:shadow-md ${getSeverityBorder(incident.severity)}`}
                      >
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                            {incident.machine_id}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-800">
                              {incident.category}
                            </span>
                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${getSeverityStyles(incident.severity)}`}>
                              {incident.severity}
                            </span>
                          </div>
                        </div>
                          <div className="grid gap-5 md:grid-cols-2">
                          <div>
                            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Description</p>
                            <p className="text-sm leading-relaxed text-slate-600">{incident.description}</p>
                          </div>
                          <div>
                            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Resolution</p>
                            <p className="text-sm leading-relaxed text-slate-600">{incident.resolution}</p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md">
                  <h3 className="mb-2 text-lg font-bold text-slate-900">Feedback</h3>
                  <p className="mb-4 text-sm text-slate-500">Was this recommendation helpful for your maintenance team?</p>
                  <div className="space-y-3">
                    <button
                      onClick={() => sendFeedback(true)}
                      disabled={feedbackGiven !== null}
                      className={`w-full rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 ${
                        feedbackGiven === true ? "bg-slate-900 ring-2 ring-slate-300" : "bg-sky-700 hover:-translate-y-0.5 hover:bg-sky-800 hover:shadow-md hover:ring-2 hover:ring-sky-200"
                      } ${feedbackGiven !== null ? "opacity-80" : ""}`}
                    >
                      Helpful
                    </button>
                    <button
                      onClick={() => sendFeedback(false)}
                      disabled={feedbackGiven !== null}
                      className={`w-full rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 ${
                        feedbackGiven === false ? "bg-slate-900 ring-2 ring-slate-300" : "bg-slate-500 hover:-translate-y-0.5 hover:bg-slate-600 hover:shadow-md hover:ring-2 hover:ring-slate-200"
                      } ${feedbackGiven !== null ? "opacity-80" : ""}`}
                    >
                      Not Helpful
                    </button>
                  </div>
                  {feedbackMessage && feedbackStatus && (
                    <p className={`mt-4 rounded-xl px-3 py-2 text-sm ${
                      feedbackStatus === "success"
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border border-rose-200 bg-rose-50 text-rose-700"
                    }`}>
                      {feedbackMessage}
                    </p>
                  )}
                </div>
              </div>
            </section>
          )}
        </section>
      </div>
    </main>
  );
}