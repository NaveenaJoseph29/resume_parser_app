import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useResumeFile } from "./hooks/useResumeFile.js";
import { useAnalysis } from "./hooks/useAnalysis.js";
import { useHistory } from "./hooks/useHistory.js";
import History from "./components/History.jsx";
import FileDropZone from "./components/FileDropZone.jsx";
import JobDescriptionInput from "./components/JobDescriptionInput.jsx";
import Scorecard from "./components/Scorecard.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
function App() {
  const resume = useResumeFile();
  const { result, isAnalyzing, error, run, showReport } = useAnalysis();
  const history = useHistory(result);
  const [openError, setOpenError] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const canAnalyze = Boolean(resume.text.trim() && jobDescription.trim());
  async function openReport(id) {
    setOpenError("");
    try {
      showReport(await history.loadOne(id));
    } catch (err) {
      setOpenError(err.message || "Could not open that report.");
    }
  }
  function handleSubmit(e) {
    e.preventDefault();
    run(resume.text, jobDescription);
  }
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-6xl px-4 py-10", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "font-display text-2xl", children: "Resume Parser" }),
        /* @__PURE__ */ jsx(ThemeToggle, {})
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "mt-16 font-display text-5xl leading-[1.02] sm:text-7xl", children: "See how your resume matches a job" }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-xl text-muted", children: "Drop your resume (PDF, DOCX or TXT), paste the job description, and get a scorecard showing what matches, what is missing, and where you are strong or weak." })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "grid gap-6 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsx(FileDropZone, { fileName: resume.fileName, error: resume.error, onFile: resume.loadFile }),
      /* @__PURE__ */ jsx(JobDescriptionInput, { value: jobDescription, onChange: setJobDescription }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-center lg:col-span-2", children: /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          disabled: !canAnalyze,
          className: "bg-accent px-8 py-3 font-semibold text-on-accent transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50",
          children: "Analyze match"
        }
      ) })
    ] }),
    resume.isReading && /* @__PURE__ */ jsx("p", { className: "mt-4 text-center text-sm text-muted", children: "Reading your resume..." }),
    result && /* @__PURE__ */ jsx(Scorecard, { result }),
    /* @__PURE__ */ jsxs("section", { className: "mt-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl", children: "Past analyses" }),
      openError && /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm text-muted", children: openError }),
      /* @__PURE__ */ jsx(
        History,
        {
          reports: history.reports,
          isLoading: history.isLoading,
          error: history.error,
          onOpen: openReport
        }
      )
    ] })
  ] });
}
export {
  App as default
};
