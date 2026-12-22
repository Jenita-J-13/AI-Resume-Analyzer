
import { useState } from "react";

import {
  FileText,
  UploadCloud,
  BriefcaseBusiness,
  LayoutDashboard,
  History,
  CheckCircle,
  Sparkles,
  ArrowRight,
  FileCheck,
  X,
  AlertCircle,
  Target,
  TrendingUp,
  Lightbulb,
  CalendarDays,
  Eye,
  RefreshCw,
  Trash2
} from "lucide-react";

import "./App.css";

function Dashboard({ user, token, onLogout }) {
  const [activeView, setActiveView] = useState("dashboard");
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [status, setStatus] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [deletingAnalysisId, setDeletingAnalysisId] = useState(null);

  const loadHistory = async (showLoading = true) => {
    if (showLoading) {
      setIsHistoryLoading(true);
      setHistoryError("");
    }

    try {
      const response = await fetch("http://localhost:5000/api/resume/history", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to retrieve analysis history.");
      }

      setHistory(Array.isArray(data.history) ? data.history : []);
    } catch (error) {
      setHistoryError(error.message || "Unable to retrieve analysis history.");
    } finally {
      if (showLoading) {
        setIsHistoryLoading(false);
      }
    }
  };

  const openHistory = () => {
    setActiveView("history");
    setSelectedAnalysis(null);
    loadHistory();
  };

  const showDashboard = (section = "dashboard") => {
    setActiveView(section === "analyzer" ? "analyzer" : "dashboard");
    window.requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  const handleDeleteAnalysis = async (item) => {
    if (!window.confirm(`Delete the analysis for "${item.fileName || "this resume"}"?`)) {
      return;
    }

    setDeletingAnalysisId(item._id);

    try {
      const response = await fetch(
        `http://localhost:5000/api/resume/history/${encodeURIComponent(item._id)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete this analysis.");
      }

      setHistory((currentHistory) =>
        currentHistory.filter((entry) => entry._id !== item._id)
      );
      setSelectedAnalysis((current) =>
        current?._id === item._id ? null : current
      );
      setHistoryError("");
    } catch (error) {
      setHistoryError(error.message || "Unable to delete this analysis.");
    } finally {
      setDeletingAnalysisId(null);
    }
  };

  // Handle resume selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
      setStatus("Please upload a PDF or DOCX file.");
      setResume(null);
      setAnalysis(null);
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setStatus("File size must be less than 5 MB.");
      setResume(null);
      setAnalysis(null);
      event.target.value = "";
      return;
    }

    setResume(file);
    setAnalysis(null);
    setStatus("");
  };

  // Analyze resume using backend
  const handleAnalyze = async () => {
    if (!resume) {
      setStatus("Please upload your resume.");
      return;
    }

    if (!jobDescription.trim()) {
      setStatus("Please enter a job description.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysis(null);
    setStatus("Analyzing your resume. Please wait...");

    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await fetch(
        "http://localhost:5000/api/resume/upload",
          {
           method: "POST",
           headers: {
           Authorization: `Bearer ${token}`
           },
          body: formData
          }
        );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume analysis failed.");
      }

      if (!data.analysis) {
        throw new Error("Analysis results were not received from the server.");
      }

      setAnalysis(data.analysis);
      setStatus(data.message || "Resume analysis completed successfully!");
      loadHistory(false);

      console.log("Analysis result:", data.analysis);

    } catch (error) {
      console.error("Analysis error:", error);

      setStatus(
        error.message || "Unable to connect to the backend."
      );

    } finally {
      setIsAnalyzing(false);
    }
  };

  // Remove selected resume
  const removeResume = () => {
    setResume(null);
    setAnalysis(null);
    setStatus("");

    const fileInput = document.getElementById("resume-upload");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  // Start a new analysis
  const resetAnalysis = () => {
    setResume(null);
    setJobDescription("");
    setAnalysis(null);
    setStatus("");

    const fileInput = document.getElementById("resume-upload");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div>
          <div className="brand">
            <div className="brand-icon">
              <FileCheck size={25} />
            </div>

            <h2>ResumeAI</h2>
          </div>

          <nav className="navigation">

            <p className="nav-heading">MENU</p>

            <button
              className={`nav-link ${activeView === "dashboard" ? "active" : ""}`}
              onClick={() => showDashboard("dashboard")}
              type="button"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <button
              className={`nav-link ${activeView === "analyzer" ? "active" : ""}`}
              onClick={() => showDashboard("analyzer")}
              type="button"
            >
              <FileText size={19} />
              Resume Analyzer
            </button>

            <button
              className={`nav-link ${activeView === "history" ? "active" : ""}`}
              onClick={openHistory}
              type="button"
            >
              <History size={19} />
              History
            </button>

          </nav>
        </div>

        <div className="sidebar-bottom">
          <Sparkles size={20} />
          <p>Your career journey starts here.</p>
        </div>

        <div className="user-profile">
          <div>
           <strong>{user.name}</strong>
            <p>{user.email}</p>
           </div>

           <button
              className="logout-button"
               onClick={onLogout}
            >
               Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">

          <div>
            <p className="breadcrumb">Workspace / {activeView === "history" ? "History" : "Dashboard"}</p>

            <h2>{activeView === "history" ? "Analysis History" : "Dashboard"}</h2>
          </div>

          <div className="profile">
            <div className="avatar">J</div>
            <span>Welcome, User</span>
          </div>

        </header>

        {activeView === "history" ? (
          <section className="history-section" id="history">
            <div className="section-heading">
              <div>
                <h2>Your saved analyses</h2>
                <p>Review previous resume matches and recommendations.</p>
              </div>
              <button
                className="remove-button"
                onClick={() => loadHistory()}
                disabled={isHistoryLoading}
                type="button"
              >
                <RefreshCw size={15} />
                Refresh
              </button>
            </div>

            {isHistoryLoading && (
              <p className="status-message" role="status">Loading your analysis history...</p>
            )}

            {historyError && (
              <div className="history-error" role="alert">
                <p>{historyError}</p>
                <button
                  className="remove-button"
                  onClick={() => loadHistory()}
                  disabled={isHistoryLoading}
                  type="button"
                >
                  Try again
                </button>
              </div>
            )}

            {!isHistoryLoading && !historyError && history.length === 0 && (
              <div className="history-empty">
                <History size={30} />
                <h3>No saved analyses yet</h3>
                <p>Analyze a resume to see it here.</p>
                <button
                  className="analyze-button"
                  onClick={() => showDashboard("analyzer")}
                  type="button"
                >
                  Analyze a resume <ArrowRight size={17} />
                </button>
              </div>
            )}

            {!isHistoryLoading && history.length > 0 && (
              <div className="history-list">
                {history.map((item) => (
                  <article className="history-card" key={item._id}>
                    <div className="history-card-header">
                      <div className="history-card-title">
                        <FileCheck size={20} />
                        <div>
                          <h3>{item.fileName || "Resume"}</h3>
                          <p>
                            <CalendarDays size={14} />
                            {item.createdAt
                              ? new Date(item.createdAt).toLocaleString()
                              : "Date unavailable"}
                          </p>
                        </div>
                      </div>
                      <strong className="history-score">{item.matchScore ?? 0}%</strong>
                    </div>
                    <div className="history-skills">
                      <p><strong>Matched:</strong> {(item.matchedSkills || []).join(", ") || "None"}</p>
                      <p><strong>Missing:</strong> {(item.missingSkills || []).join(", ") || "None"}</p>
                    </div>
                    <div className="history-actions">
                      <button
                        className="history-view-button"
                        onClick={() => setSelectedAnalysis(item)}
                        type="button"
                      >
                        <Eye size={15} />
                        View details
                      </button>
                      <button
                        className="remove-button"
                        onClick={() => handleDeleteAnalysis(item)}
                        disabled={deletingAnalysisId === item._id}
                        type="button"
                      >
                        <Trash2 size={15} />
                        {deletingAnalysisId === item._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {selectedAnalysis && (
              <section className="history-detail" aria-labelledby="history-detail-title">
                <div className="section-heading">
                  <div>
                    <h2 id="history-detail-title">{selectedAnalysis.fileName || "Resume analysis"}</h2>
                    <p>
                      {selectedAnalysis.createdAt
                        ? new Date(selectedAnalysis.createdAt).toLocaleString()
                        : "Date unavailable"}
                    </p>
                  </div>
                  <button
                    className="remove-button"
                    onClick={() => setSelectedAnalysis(null)}
                    type="button"
                  >
                    <X size={15} />
                    Close details
                  </button>
                </div>

                <div className="score-card">
                  <Target size={26} />
                  <h3>Skill Match Score</h3>
                  <div className="score-number">{selectedAnalysis.matchScore ?? 0}%</div>
                  <p>
                    {(selectedAnalysis.matchedSkills || []).length} out of{" "}
                    {(selectedAnalysis.requiredSkills || []).length} required skills matched
                  </p>
                </div>

                <div className="keyword-sections">
                  <div className="keyword-card">
                    <h3><CheckCircle size={18} /> Matched Skills</h3>
                    <div className="keyword-list">
                      {(selectedAnalysis.matchedSkills || []).map((skill) => (
                        <span className="matched-keyword" key={skill}>{skill}</span>
                      ))}
                    </div>
                    {(selectedAnalysis.matchedSkills || []).length === 0 && <p>No matching skills found.</p>}
                  </div>
                  <div className="keyword-card">
                    <h3><AlertCircle size={18} /> Missing Skills</h3>
                    <div className="keyword-list">
                      {(selectedAnalysis.missingSkills || []).map((skill) => (
                        <span className="missing-keyword" key={skill}>{skill}</span>
                      ))}
                    </div>
                    {(selectedAnalysis.missingSkills || []).length === 0 && <p>No missing skills found.</p>}
                  </div>
                </div>

                <div className="keyword-card">
                  <h3><BriefcaseBusiness size={18} /> Required Skills</h3>
                  <div className="keyword-list">
                    {(selectedAnalysis.requiredSkills || []).map((skill) => (
                      <span className="required-skill" key={skill}>{skill}</span>
                    ))}
                  </div>
                  {(selectedAnalysis.requiredSkills || []).length === 0 && <p>No recognized skills found.</p>}
                </div>

                {selectedAnalysis.suggestions?.length > 0 && (
                  <div className="suggestions-card history-detail-block">
                    <h3><Lightbulb size={18} /> Improvement Suggestions</h3>
                    <ul>
                      {selectedAnalysis.suggestions.map((suggestion, index) => (
                        <li key={`${index}-${suggestion}`}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedAnalysis.recommendations?.length > 0 && (
                  <div className="recommendations-section history-detail-block">
                    <div className="recommendations-heading">
                      <div className="recommendations-icon"><Lightbulb size={20} /></div>
                      <div>
                        <h3>Resume Improvement Recommendations</h3>
                        <p>Saved recommendations for this analysis.</p>
                      </div>
                    </div>
                    <div className="recommendations-list">
                      {selectedAnalysis.recommendations.map((item, index) => (
                        <div className="recommendation-item" key={`${index}-${item.category}`}>
                          <div className="recommendation-top">
                            <h4>{item.category}</h4>
                            <span className={`priority priority-${(item.priority || "low").toLowerCase()}`}>
                              {item.priority || "Low"} Priority
                            </span>
                          </div>
                          <p>{item.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </section>
        ) : (
          <>
        {/* Welcome Section */}
        <section className="welcome-section" id="dashboard">

          <div>
            <p className="welcome-label">
              AI POWERED CAREER ASSISTANT
            </p>

            <h1>Analyze Your Resume</h1>

            <p>
              Discover how well your resume matches your dream job.
              Get insights and improve your chances of getting shortlisted.
            </p>
          </div>

          <div className="welcome-icon">
            <Sparkles size={55} />
          </div>

        </section>

        {/* Resume Analyzer */}
        <section className="analyzer-section" id="analyzer">

          <div className="section-heading">

            <div>
              <h2>Resume Analysis</h2>

              <p>
                Upload your resume and provide the job description.
              </p>
            </div>

          </div>

          <div className="analyzer-grid">

            {/* Resume Upload Panel */}
            <div className="panel">

              <div className="panel-title">
                <FileText size={21} />
                <h3>Upload Your Resume</h3>
              </div>

              <label className="upload-area">

                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileChange}
                  hidden
                />

                {resume ? (

                  <div className="file-selected">

                    <FileCheck size={42} />

                    <strong>{resume.name}</strong>

                    <span>
                      {(resume.size / 1024).toFixed(1)} KB
                    </span>

                  </div>

                ) : (

                  <>
                    <UploadCloud size={45} />

                    <h3>Drag your resume here</h3>

                    <p>or click to browse files</p>

                    <span>
                      Supported formats: PDF, DOCX (Max 5 MB)
                    </span>
                  </>

                )}

              </label>

              {resume && (

                <button
                  className="remove-button"
                  onClick={removeResume}
                  type="button"
                >
                  <X size={15} />
                  Remove file
                </button>

              )}

            </div>

            {/* Job Description Panel */}
            <div className="panel">

              <div className="panel-title">
                <BriefcaseBusiness size={21} />
                <h3>Job Description</h3>
              </div>

              <textarea
                className="job-input"
                placeholder={`Paste the job description here...

Example:
We are looking for a Software Developer with knowledge of Java, Python, React, SQL and problem-solving skills...`}
                value={jobDescription}
                onChange={(event) => {
                  setJobDescription(event.target.value);
                  setAnalysis(null);
                }}
              />

              <p className="character-count">
                {jobDescription.length} characters
              </p>

            </div>

          </div>

          {/* Analyze Button */}
          <div className="analyze-container">

            <button
              className="analyze-button"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              type="button"
            >

              <Sparkles size={19} />

              {isAnalyzing
                ? "Analyzing..."
                : "Analyze My Resume"}

              <ArrowRight size={19} />

            </button>

            {status && (

              <p className="status-message">
                {isAnalyzing ? (
                  <Sparkles size={15} />
                ) : (
                  <AlertCircle size={15} />
                )}

                {status}
              </p>

            )}

          </div>

        </section>

        {/* Advanced Analysis Results */}
        {analysis && (

          <section className="analysis-results" id="results">

            <div className="section-heading">

              <div>
                <h2>Advanced Resume Analysis</h2>

                <p>
                  Here's how your resume matches the job requirements.
                </p>
              </div>

              <button
                className="remove-button"
                onClick={resetAnalysis}
                type="button"
              >
                <X size={15} />
                New Analysis
              </button>

            </div>

            {/* Match Score */}
            <div className="score-card">

              <Target size={30} />

              <h3>Skill Match Score</h3>

              <div className="score-number">
                {analysis.skillMatchScore ?? analysis.matchScore ?? 0}%
              </div>

              <p>
                {analysis.matchedSkills?.length ?? 0} out of{" "}
                {analysis.requiredSkills?.length ?? 0} required skills matched
              </p>

            </div>

            {/* Skill Categories */}
            <div className="keyword-sections">

              {/* Required Skills */}
              <div className="keyword-card">

                <h3>
                  <BriefcaseBusiness size={19} />
                  Required Skills
                </h3>

                <div className="keyword-list">

                  {(analysis.requiredSkills || []).map(
                    (skill, index) => (

                      <span
                        key={index}
                        className="required-skill"
                      >
                        {skill}
                      </span>

                    )
                  )}

                </div>

                {(!analysis.requiredSkills ||
                  analysis.requiredSkills.length === 0) && (
                  <p>No recognized skills found in the job description.</p>
                )}

              </div>

              {/* Matched Skills */}
              <div className="keyword-card">

                <h3>
                  <CheckCircle size={19} />
                  Matched Skills
                </h3>

                <div className="keyword-list">

                  {(analysis.matchedSkills || []).map(
                    (skill, index) => (

                      <span
                        key={index}
                        className="matched-keyword"
                      >
                        {skill}
                      </span>

                    )
                  )}

                </div>

                {(!analysis.matchedSkills ||
                  analysis.matchedSkills.length === 0) && (
                  <p>No matching skills found.</p>
                )}

              </div>

              {/* Missing Skills */}
              <div className="keyword-card">

                <h3>
                  <AlertCircle size={19} />
                  Missing Skills
                </h3>

                <div className="keyword-list">

                  {(analysis.missingSkills || []).map(
                    (skill, index) => (

                      <span
                        key={index}
                        className="missing-keyword"
                      >
                        {skill}
                      </span>

                    )
                  )}

                </div>

                {(!analysis.missingSkills ||
                  analysis.missingSkills.length === 0) && (
                  <p>No missing skills found.</p>
                )}

              </div>

              {/* Resume Skills */}
              <div className="keyword-card">

                <h3>
                  <FileCheck size={19} />
                  Skills Found in Resume
                </h3>

                <div className="keyword-list">

                  {(analysis.resumeSkills || []).map(
                    (skill, index) => (

                      <span
                        key={index}
                        className="required-skill"
                      >
                        {skill}
                      </span>

                    )
                  )}

                </div>

                {(!analysis.resumeSkills ||
                  analysis.resumeSkills.length === 0) && (
                  <p>No recognized skills found in your resume.</p>
                )}

              </div>

            </div>

            {/* Improvement Suggestions */}
            <div className="suggestions-card">

              <h3>
                <Lightbulb size={20} />
                Improvement Suggestions
              </h3>

              <ul>

                {(analysis.suggestions || []).map(
                  (suggestion, index) => (

                    <li key={index}>
                      {suggestion}
                    </li>

                  )
                )}

              </ul>

              {(!analysis.suggestions ||
                analysis.suggestions.length === 0) && (
                <p>No additional suggestions available.</p>
              )}

            </div>
            
            
{/* Resume Improvement Recommendations */}
<div className="recommendations-section">

  <div className="recommendations-heading">
    <div className="recommendations-icon">
      <Lightbulb size={22} />
    </div>

    <div>
      <h3>Resume Improvement Recommendations</h3>
      <p>Suggestions to strengthen your resume.</p>
    </div>
  </div>

  {analysis.recommendations &&
   analysis.recommendations.length > 0 ? (

    <div className="recommendations-list">

      {analysis.recommendations.map((item, index) => (

        <div className="recommendation-item" key={index}>

          <div className="recommendation-top">
            <h4>{item.category}</h4>

            <span className={`priority priority-${item.priority.toLowerCase()}`}>
              {item.priority} Priority
            </span>
          </div>

          <p>{item.message}</p>

        </div>

      ))}

    </div>

  ) : (

    <p>No additional recommendations are available.</p>

  )}

</div>

            {/* Analysis Note */}
            <p className="analysis-note">
              <TrendingUp size={15} />

              This score represents recognized skill overlap.
              It is not an official ATS score or a guarantee of job selection.
            </p>

          </section>

        )}

        {/* Features Section */}
        <section className="features-section">

          <h2>What You'll Get</h2>

          <div className="features-grid">

            <div className="feature-card">

              <div className="feature-icon purple">
                <FileCheck size={24} />
              </div>

              <h3>Resume Score</h3>

              <p>
                Understand your resume's compatibility with the job.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon blue">
                <CheckCircle size={24} />
              </div>

              <h3>Skills Analysis</h3>

              <p>
                Identify matching skills and missing qualifications.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon orange">
                <Sparkles size={24} />
              </div>

              <h3>Improvement Tips</h3>

              <p>
                Get suggestions to improve your resume.
              </p>

            </div>

          </div>

        </section>

        {/* Footer */}
        <footer>
          © 2026 ResumeAI. Built to support your career journey.
        </footer>
          </>
        )}

      </main>

    </div>
  );
}

export default Dashboard;
