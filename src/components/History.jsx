import { tone } from "../lib/tone.js";

// The list of past analyses, newest first. Each row shows the headline score and when it was run.
// Clicking a row calls onOpen with its id, and the page shows that full report.
export default function History({ reports, isLoading, error, onOpen }) {
  if (error) {
    return <p className="text-sm text-muted">{error}</p>;
  }
  if (isLoading && reports.length === 0) {
    return <p className="text-sm text-muted">Loading your history...</p>;
  }
  if (reports.length === 0) {
    return <p className="text-sm text-muted">No analyses saved yet. Your results will appear here.</p>;
  }

  return (
    <ul className="mt-6 divide-y divide-line border-y border-line">
      {reports.map((report) => {
        const t = tone(report.overall);
        return (
          <li key={report.id}>
            <button
              type="button"
              onClick={() => onOpen(report.id)}
              className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:bg-accent/5"
            >
              <span>
                <span className="block text-sm text-faint">
                  {new Date(report.createdAt).toLocaleString()}
                </span>
                <span className="block text-muted">{report.words} words analysed</span>
              </span>
              <span className={`font-display text-4xl leading-none ${t.text}`}>
                {report.overall}
                <span className="text-base text-muted">/100</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
