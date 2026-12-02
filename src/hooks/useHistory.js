import { useState, useEffect, useCallback } from "react";

// Loads the list of past analyses from our server, and one full report by id when it is opened.
// Pass the current result in: the list is fetched again each time it changes, so a new analysis
// shows up in the history straight away.
export function useHistory(currentResult) {
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError("");
      try {
        const res = await fetch("/api/reports");
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || `The server returned an error (${res.status}).`);
        }
        if (!cancelled) setReports(data.reports);
      } catch (err) {
        if (!cancelled) setError(err.message || "Could not load your history.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    // Ignore a response that arrives after a newer request has started.
    return () => {
      cancelled = true;
    };
  }, [currentResult]);

  const loadOne = useCallback(async (id) => {
    const res = await fetch(`/api/reports/${encodeURIComponent(id)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `The server returned an error (${res.status}).`);
    }
    return data.report;
  }, []);

  return { reports, isLoading, error, loadOne };
}
