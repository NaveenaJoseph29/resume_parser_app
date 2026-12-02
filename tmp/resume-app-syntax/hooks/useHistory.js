import { useState, useEffect, useCallback } from "react";
function useHistory(currentResult) {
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
export {
  useHistory
};
