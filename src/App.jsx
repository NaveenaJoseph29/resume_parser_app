import { useState } from "react";
import { useResumeFile } from "./hooks/useResumeFile.js";
import { useAnalysis } from "./hooks/useAnalysis.js";
import { useHistory } from "./hooks/useHistory.js";
import History from "./components/History.jsx";
import FileDropZone from "./components/FileDropZone.jsx";
import JobDescriptionInput from "./components/JobDescriptionInput.jsx";
import Scorecard from "./components/Scorecard.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

// The page: the header, the two inputs, the button, and the scorecard once there is one.
export default function App() {
  const resume = useResumeFile();
  const { result, isAnalyzing, error, run, showReport } = useAnalysis();
  const history = useHistory(result);
  const [openError, setOpenError] = useState("");
  // Which tab is showing: the analyse form, or the list of past reports.
  const [tab, setTab] = useState("analyze");
  const [jobDescription, setJobDescription] = useState("");

  const canAnalyze = Boolean(resume.text.trim() && jobDescription.trim());

  // Fetches one saved report and shows it in the scorecard, the same way as a new analysis.
  async function openReport(id) {
    setOpenError("");
    try {
      showReport(await history.loadOne(id));
      setTab("analyze"); // Show the opened report in the scorecard, on the analyse tab.
    } catch (err) {
      setOpenError(err.message || "Could not open that report.");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    run(resume.text, jobDescription);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-12">
        <div className="flex items-center justify-between"><span className="font-display text-2xl">Resume Parser</span><ThemeToggle /></div>
        
        <h1 className="mt-16 font-display text-5xl leading-[1.02] sm:text-7xl">See how your resume matches a job</h1>
        <p className="mt-5 max-w-xl text-muted">
          Drop your resume (PDF, DOCX or TXT), paste the job description, and get a scorecard
          showing what matches, what is missing, and where you are strong or weak.
        </p>
      </header>

      <nav className="mb-8 flex gap-6 border-b border-line">
        {[
          ["analyze", "Analyse"],
          ["history", "History"],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`-mb-px border-b-2 pb-3 text-lg transition ${
              tab === key ? "border-accent text-accent" : "border-transparent text-muted hover:text-accent"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "analyze" && (
      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-2">
        <FileDropZone fileName={resume.fileName} error={resume.error} onFile={resume.loadFile} />
        <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />

        <div className="flex justify-center lg:col-span-2">
          <button
            type="submit"
            disabled={!canAnalyze}
            className="bg-accent px-8 py-3 font-semibold text-on-accent transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Analyze match
          </button>
        </div>
      </form>
      )}

      {tab === "analyze" && resume.isReading && (
        <p className="mt-4 text-center text-sm text-muted">Reading your resume...</p>
      )}

      {tab === "analyze" && result && <Scorecard result={result} />}

      {tab === "history" && (
      <section className="mt-16">
        <h2 className="font-display text-4xl">Past analyses</h2>
        {openError && <p className="mt-4 text-sm text-muted">{openError}</p>}
        <History
          reports={history.reports}
          isLoading={history.isLoading}
          error={history.error}
          onOpen={openReport}
        />
      </section>
      )}
    </main>
  );
}
