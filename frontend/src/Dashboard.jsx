
import { useState } from "react";

import {
  FileText,
  UploadCloud,
  BriefcaseBusiness,
  LayoutDashboard,
  History,
  Settings,
  CheckCircle,
  Sparkles,
  ArrowRight,
  FileCheck,
  X,
  AlertCircle,
  Target,
  TrendingUp,
  Lightbulb
} from "lucide-react";

import "./App.css";

function Dashboard({ user, token, onLogout }) {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [status, setStatus] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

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

            <a className="nav-link active" href="#dashboard">
              <LayoutDashboard size={19} />
              Dashboard
            </a>

            <a className="nav-link" href="#analyzer">
              <FileText size={19} />
              Resume Analyzer
            </a>

            <a className="nav-link" href="#history">
              <History size={19} />
              History
            </a>

            <a className="nav-link" href="#settings">
              <Settings size={19} />
              Settings
            </a>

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
            <p className="breadcrumb">
              Workspace / Dashboard
            </p>

            <h2>Dashboard</h2>
          </div>

          <div className="profile">
            <div className="avatar">J</div>
            <span>Welcome, User</span>
          </div>

        </header>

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

      </main>

    </div>
  );
}

export default Dashboard;
