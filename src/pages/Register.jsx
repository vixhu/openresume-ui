import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --charcoal: #242424;
    --midnight: #111111;
    --white: #ffffff;
    --gray: #898989;
    --light-gray: #f5f5f5;
    --border: rgba(34, 42, 53, 0.12);
    --shadow-card: rgba(19,19,22,0.7) 0px 1px 5px -4px, rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    --r: 8px;
    --r-lg: 12px;
    --sans: "Inter", system-ui, sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--white);
    color: var(--charcoal);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  /* NAV */
  .rg-nav {
    position: sticky; top: 0; z-index: 99;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: rgba(34,42,53,0.06) 0px 1px 0px 0px;
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .rg-nav-logo {
    font-family: var(--sans);
    font-size: 17px; font-weight: 600;
    color: var(--midnight);
    display: flex; align-items: center; gap: 8px;
    letter-spacing: -0.3px; cursor: pointer; text-decoration: none;
  }
  .rg-nav-logo-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--charcoal); }
  .rg-nav-right { display: flex; align-items: center; gap: 10px; }
  .rg-nav-signin {
    color: var(--midnight); font-size: 14px; font-weight: 500;
    text-decoration: none; cursor: pointer; background: none; border: none;
    font-family: var(--sans); padding: 6px 10px; border-radius: var(--r);
    transition: background .15s;
  }
  .rg-nav-signin:hover { background: var(--light-gray); }

  /* PAGE LAYOUT */
  .rg-page {
    min-height: calc(100vh - 60px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 32px clamp(16px, 4vw, 40px) 40px;
    background: var(--white);
  }

  /* PROGRESS BAR */
  .rg-progress-wrap {
    width: 100%;
    max-width: 560px;
    margin-bottom: 32px;
  }
  .rg-progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  .rg-progress-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--gray);
    text-transform: uppercase;
    letter-spacing: 1.5px;
  }
  .rg-progress-count {
    font-size: 12px;
    font-weight: 500;
    color: var(--gray);
  }
  .rg-progress-bar {
    height: 3px;
    background: var(--light-gray);
    border-radius: 2px;
    overflow: hidden;
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px;
  }
  .rg-progress-fill {
    height: 100%;
    background: var(--charcoal);
    border-radius: 2px;
    transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* CARD */
  .rg-card {
    width: 100%;
    max-width: 560px;
    background: #fff;
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-card);
    padding: clamp(28px, 5vw, 44px);
    position: relative;
    overflow: hidden;
  }
  .rg-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--charcoal);
  }

  /* STEP LABEL */
  .rg-step-section {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--gray);
    font-weight: 600;
    margin-bottom: 6px;
  }
  .rg-step-title {
    font-size: clamp(22px, 4vw, 28px);
    font-weight: 600;
    color: var(--charcoal);
    letter-spacing: -0.8px;
    line-height: 1.2;
    margin-bottom: 6px;
  }
  .rg-step-sub {
    font-size: 14px;
    color: var(--gray);
    font-weight: 300;
    margin-bottom: 28px;
    line-height: 1.6;
  }

  /* FIELDS */
  .rg-field {
    margin-bottom: 18px;
    animation: rg-fadein 0.35s ease forwards;
  }
  @keyframes rg-fadein {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .rg-label {
    display: block;
    font-size: 13px;
    font-weight: 500;
    color: var(--midnight);
    margin-bottom: 6px;
    letter-spacing: -0.1px;
  }
  .rg-label-opt {
    font-size: 11px;
    color: var(--gray);
    font-weight: 400;
    margin-left: 5px;
  }
  .rg-input {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid var(--border);
    border-radius: var(--r);
    font-size: 14px;
    font-family: var(--sans);
    color: var(--charcoal);
    background: #fff;
    outline: none;
    transition: border-color .15s, box-shadow .15s;
    -webkit-appearance: none;
  }
  .rg-input:focus {
    border-color: var(--charcoal);
    box-shadow: 0 0 0 3px rgba(36,36,36,0.07);
  }
  .rg-input::placeholder { color: #bbb; }
  .rg-input.error { border-color: #e53e3e; }
  .rg-input.success { border-color: #38a169; }
  textarea.rg-input { resize: vertical; min-height: 90px; line-height: 1.6; }

  .rg-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  @media(max-width:480px){ .rg-field-row { grid-template-columns: 1fr; } }

  .rg-error { font-size: 12px; color: #e53e3e; margin-top: 5px; display: flex; align-items: center; gap: 4px; }
  .rg-hint { font-size: 12px; color: var(--gray); margin-top: 4px; }

  /* CHECKING BADGE */
  .rg-checking {
    font-size: 12px;
    color: var(--gray);
    margin-top: 5px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .rg-spinner {
    width: 12px; height: 12px;
    border: 2px solid rgba(34,42,53,0.15);
    border-top-color: var(--charcoal);
    border-radius: 50%;
    animation: rg-spin 0.6s linear infinite;
    flex-shrink: 0;
  }
  @keyframes rg-spin { to { transform: rotate(360deg); } }

  /* MULTI-ENTRY ITEMS */
  .rg-entries { margin-bottom: 20px; }
  .rg-entry {
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 18px;
    margin-bottom: 12px;
    background: var(--light-gray);
    position: relative;
    animation: rg-fadein 0.3s ease forwards;
  }
  .rg-entry-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
  }
  .rg-entry-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--charcoal);
    letter-spacing: -0.2px;
  }
  .rg-entry-remove {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--gray);
    font-size: 13px;
    font-family: var(--sans);
    padding: 4px 8px;
    border-radius: var(--r);
    transition: background .15s, color .15s;
  }
  .rg-entry-remove:hover { background: #fee2e2; color: #e53e3e; }

  .rg-add-btn {
    width: 100%;
    padding: 10px;
    border: 1.5px dashed var(--border);
    border-radius: var(--r);
    background: none;
    font-size: 13px;
    font-weight: 500;
    color: var(--gray);
    font-family: var(--sans);
    cursor: pointer;
    transition: border-color .15s, color .15s, background .15s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-bottom: 6px;
  }
  .rg-add-btn:hover { border-color: var(--charcoal); color: var(--charcoal); background: var(--light-gray); }

  /* SKILLS / ACHIEVEMENTS CHIPS */
  .rg-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
  .rg-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--charcoal);
    color: #fff;
    font-size: 12px;
    font-weight: 500;
    padding: 5px 10px;
    border-radius: 9999px;
    animation: rg-fadein 0.2s ease forwards;
  }
  .rg-chip-remove {
    background: none;
    border: none;
    color: rgba(255,255,255,0.6);
    cursor: pointer;
    font-size: 14px;
    line-height: 1;
    padding: 0;
    display: flex;
    align-items: center;
    transition: color .15s;
  }
  .rg-chip-remove:hover { color: #fff; }

  /* FOOTER NAV */
  .rg-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 28px;
    padding-top: 20px;
    border-top: 1px solid var(--border);
  }
  .rg-btn-prev {
    background: #fff;
    color: var(--charcoal);
    border: none;
    padding: 10px 18px;
    border-radius: var(--r);
    font-size: 14px;
    font-weight: 600;
    font-family: var(--sans);
    cursor: pointer;
    box-shadow: var(--shadow-card);
    transition: opacity .2s;
    letter-spacing: -0.1px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .rg-btn-prev:hover { opacity: 0.75; }
  .rg-btn-prev:disabled { opacity: 0.3; cursor: default; }

  .rg-btn-next {
    background: var(--charcoal);
    color: #fff;
    border: none;
    padding: 10px 22px;
    border-radius: var(--r);
    font-size: 14px;
    font-weight: 600;
    font-family: var(--sans);
    cursor: pointer;
    box-shadow: rgba(255,255,255,0.15) 0px 2px 0px inset;
    transition: opacity .2s;
    letter-spacing: -0.1px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .rg-btn-next:hover { opacity: 0.8; }
  .rg-btn-next:disabled { opacity: 0.45; cursor: default; }

  /* SUCCESS STATE */
  .rg-success {
    text-align: center;
    padding: 20px 0;
  }
  .rg-success-icon {
    width: 56px; height: 56px;
    background: var(--charcoal);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
  }
  .rg-success-icon svg { width:24px; height:24px; stroke:#fff; fill:none; stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round; }

  /* PASSWORD STRENGTH */
  .rg-pw-bars { display: flex; gap: 4px; margin-top: 6px; }
  .rg-pw-bar { height: 3px; flex: 1; border-radius: 2px; background: var(--light-gray); transition: background .3s; }
  .rg-pw-bar.weak { background: #e53e3e; }
  .rg-pw-bar.medium { background: #d69e2e; }
  .rg-pw-bar.strong { background: #38a169; }

  /* LOADING OVERLAY */
  .rg-submit-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 20px;
    text-align: center;
  }
  .rg-submit-loading .rg-spinner {
    width: 32px; height: 32px;
    border-width: 3px;
  }

  .rg-branding {
    text-align: center;
    margin-top: 24px;
    font-size: 12px;
    color: var(--gray);
  }
  .rg-branding a { color: var(--charcoal); font-weight: 500; text-decoration: none; }
  .rg-branding a:hover { text-decoration: underline; }

  /* STEP DOTS */
  .rg-step-dots {
    display: flex;
    gap: 5px;
    justify-content: center;
    margin-top: 20px;
    flex-wrap: wrap;
  }
  .rg-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--light-gray);
    box-shadow: rgba(34,42,53,0.08) 0px 0px 0px 1px;
    transition: background .3s, transform .3s;
  }
  .rg-dot.active { background: var(--charcoal); transform: scale(1.3); }
  .rg-dot.done { background: var(--gray); }

  @media(max-width:480px){
    .rg-card { padding: 24px 18px; }
    .rg-footer { flex-direction: row; gap: 10px; }
    .rg-btn-prev, .rg-btn-next { flex: 1; justify-content: center; }
  }
`;

// ─── helpers ────────────────────────────────────────────────────────────────
const STEPS = [
  { id: "username", section: "Account", title: "Pick a username", sub: "This is how others will find you on OpenResume." },
  { id: "name", section: "Profile", title: "What's your name?", sub: "Your full name appears on your resume." },
  { id: "summary", section: "Profile", title: "Write your summary", sub: "A short bio about you — 2 to 4 sentences works great." },
  { id: "experience", section: "Resume", title: "Work experience", sub: "Add your roles. You can always edit later." },
  { id: "projects", section: "Resume", title: "Projects", sub: "Showcase what you've built." },
  { id: "education", section: "Resume", title: "Education", sub: "Your academic background." },
  { id: "skills", section: "Resume", title: "Skills", sub: "Type a skill and press Enter or comma." },
  { id: "achievements", section: "Resume", title: "Achievements", sub: "Awards, honours, milestones worth highlighting." },
  { id: "certifications", section: "Resume", title: "Certifications", sub: "Courses and certificates you've completed." },
  { id: "profiles", section: "Resume", title: "Your profiles", sub: "Add links so recruiters can find you online." },
  { id: "credentials", section: "Account", title: "Create your account", sub: "Almost there — set your email and password." },
];

const TOTAL = STEPS.length;

function emptyExperience() { return { company: "", jobRole: "", description: "", fromDate: "", toDate: "", location: "" }; }
function emptyProject() { return { projectName: "", projectURL: "", description: "", fromDate: "", toDate: "" }; }
function emptyEducation() { return { degreeLevel: "", stream: "", university: "", universityName: "", fromDate: "", toDate: "", cgpa: "" }; }
function emptyAchievement() { return { achievementName: "", date: "" }; }
function emptyCertification() { return { courseName: "", issuedBy: "", certificateURL: "" }; }

// ─── sub-components ──────────────────────────────────────────────────────────

function Field({ label, optional, required, error, hint, style, children }) {
  return (
    <div className="rg-field" style={style}>
      {label && (
        <label className="rg-label">
          {label}
          {required && <span style={{ color: "#e53e3e", marginLeft: "4px" }}>*</span>}
          {optional && <span className="rg-label-opt">(optional)</span>}
        </label>
      )}
      {children}
      {error && <div className="rg-error">⚠ {error}</div>}
      {hint && !error && <div className="rg-hint">{hint}</div>}
    </div>
  );
}

function Input({ className = "", ...props }) { return <input className={`rg-input ${className}`} {...props} />; }
function Textarea({ className = "", ...props }) { return <textarea className={`rg-input ${className}`} {...props} />; }

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState("");

  const [usernameStatus, setUsernameStatus] = useState("idle");
  const usernameTimer = useRef(null);
  const [usernameError, setUsernameError] = useState("");

  const [pwPolicyStatus, setPwPolicyStatus] = useState("idle");
  const [pwPolicyErrors, setPwPolicyErrors] = useState([]);
  const pwTimer = useRef(null);

  const [degreeLevels, setDegreeLevels] = useState([]);
  const [streams, setStreams] = useState([]);
  const [filteredUniversities, setFilteredUniversities] = useState([]); 
  const [activeEduIndex, setActiveEduIndex] = useState(null);
  const [activeDegreeIndex, setActiveDegreeIndex] = useState(null);
  const [activeStreamIndex, setActiveStreamIndex] = useState(null);
  const eduSearchTimer = useRef(null);

  const [data, setData] = useState({
    username: "", firstname: "", lastname: "", summary: "",
    experiences: [emptyExperience()], projects: [emptyProject()], educations: [emptyEducation()],
    skills: [], skillInput: "", achievements: [emptyAchievement()], certifications: [emptyCertification()],
    profiles: { mobile: "", githubURL: "", linkedinURL: "", twitterURL: "", behanceURL: "" },
    email: "", password: "", confirmPassword: "",
  });

  const set = (key, val) => {
    setData((prev) => ({ ...prev, [key]: val }));
    setApiError("");
    setErrors((prev) => {
      const newErrs = { ...prev };
      delete newErrs[key];
      return newErrs;
    });
  };

  useEffect(() => {
    if (!data.username || data.username.length < 3) {
      setUsernameStatus("idle");
      setUsernameError("");
      return;
    }
    setUsernameStatus("checking");
    setUsernameError("");
    clearTimeout(usernameTimer.current);
    const currentUsername = data.username;
    usernameTimer.current = setTimeout(async () => {
      try {
        const res = await api.get(`/profiles/check-username-availability?username=${currentUsername}`);
        if (currentUsername !== data.username) return;
        setUsernameStatus("ok");
        setUsernameError("");
      } catch (err) {
        if (currentUsername !== data.username) return;
        if (err.response?.status === 400 || err.response?.status === 422 || err.response?.status === 409) {
          setUsernameStatus("taken");
          setUsernameError(getApiErrorMessage(err, "This username is already taken."));
        } else {
          setUsernameStatus("idle");
          setUsernameError(getApiErrorMessage(err, "Could not verify username."));
        }
      }
    }, 600);
    return () => clearTimeout(usernameTimer.current);
  }, [data.username]);

  useEffect(() => {
    api.get("/profiles/degree-levels").then((r) => {
      const data = r.data.universities || r.data.degree_levels || r.data.degreeLevels || (Array.isArray(r.data) ? r.data : []);
      setDegreeLevels(data);
    }).catch(() => {});
  }, []);

  const pwStrength = (() => {
    if (pwPolicyStatus === "ok") return 4;
    const p = data.password;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const pwLabel = pwPolicyStatus === "ok" ? "" : ["", "Weak", "Fair", "Good", "Strong"][pwStrength];
  const pwColor = pwPolicyStatus === "ok" ? "strong" : ["", "weak", "medium", "medium", "strong"][pwStrength];

  useEffect(() => {
    if (!data.password) { setPwPolicyStatus("idle"); setPwPolicyErrors([]); return; }
    setPwPolicyStatus("checking");
    clearTimeout(pwTimer.current);
    const currentPw = data.password;
    pwTimer.current = setTimeout(async () => {
      try {
        const res = await api.post("/auth/password-policy-check", { password: currentPw });
        if (currentPw !== data.password) return;
        if (res.data?.is_valid) { setPwPolicyStatus("ok"); setPwPolicyErrors([]); }
        else {
          setPwPolicyStatus("error");
          const msgs = res.data?.errors;
          setPwPolicyErrors(Array.isArray(msgs) && msgs.length > 0 ? msgs : ["Password does not meet policy requirements"]);
        }
      } catch (err) {
        if (currentPw !== data.password) return;
        setPwPolicyStatus("error");
        setPwPolicyErrors([err.response?.data?.detail || err.response?.data?.message || "Password does not meet policy requirements"]);
      }
    }, 600);
    return () => clearTimeout(pwTimer.current);
  }, [data.password]);

  const validate = () => {
    const e = {};
    const id = STEPS[step].id;

    if (id === "username") {
      if (!data.username) e.username = "Username is required";
      else if (data.username.length < 3) e.username = "Minimum 3 characters";
      else if (!/^[a-zA-Z0-9_]+$/.test(data.username)) e.username = "Letters, numbers, and underscores only";
      else if (usernameStatus === "taken") e.username = usernameError || "Username already taken";
      else if (usernameStatus === "checking") e.username = "Still checking availability…";
    }
    if (id === "name") {
      if (!data.firstname.trim()) e.firstname = "First name is required";
      if (!data.lastname.trim()) e.lastname = "Last name is required";
    }
    if (id === "summary") {
      if (!data.summary.trim()) e.summary = "Summary is required";
      else if (data.summary.trim().length < 20) e.summary = "Please write at least 20 characters";
    }
    if (id === "experience") {
      data.experiences.forEach((exp, i) => {
        if (exp.company.trim() || exp.jobRole.trim() || exp.fromDate || exp.description?.trim()) {
          if (!exp.company.trim()) e[`exp_${i}_company`] = "Company is required";
          if (!exp.jobRole.trim()) e[`exp_${i}_jobRole`] = "Job role is required";
          if (!exp.fromDate) e[`exp_${i}_fromDate`] = "Start date is required";
          if (!exp.description?.trim()) e[`exp_${i}_description`] = "Description is required";
        }
      });
    }
    if (id === "projects") {
      data.projects.forEach((p, i) => {
        if (p.projectName.trim() || p.description.trim() || p.fromDate) {
          if (!p.projectName.trim()) e[`proj_${i}_name`] = "Project name is required";
          if (!p.fromDate) e[`proj_${i}_fromDate`] = "Start date is required";
          if (!p.description.trim()) e[`proj_${i}_description`] = "Description is required";
        }
      });
    }
    if (id === "education") {
      data.educations.forEach((edu, i) => {
        if (edu.university || edu.degreeLevel || edu.stream || edu.fromDate) {
          if (!edu.university) e[`edu_${i}_university`] = "University selection is required";
          if (!edu.degreeLevel) e[`edu_${i}_degree`] = "Degree level is required";
          if (!edu.stream) e[`edu_${i}_stream`] = "Stream is required";
          if (!edu.fromDate) e[`edu_${i}_fromDate`] = "Start date is required";
        }
      });
    }
    if (id === "achievements") {
      data.achievements.forEach((ach, i) => {
        if (ach.achievementName.trim() || ach.date) {
          if (!ach.achievementName.trim()) e[`ach_${i}_name`] = "Achievement name is required";
          if (!ach.date) e[`ach_${i}_date`] = "Date is required";
        }
      });
    }
    if (id === "certifications") {
      data.certifications.forEach((cert, i) => {
        if (cert.courseName.trim() || cert.issuedBy.trim()) {
          if (!cert.courseName.trim()) e[`cert_${i}_name`] = "Course name is required";
          if (!cert.issuedBy.trim()) e[`cert_${i}_issuedBy`] = "Issuer is required";
        }
      });
    }
    if (id === "credentials") {
      if (!data.email.trim()) e.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Enter a valid email";
      if (!data.password) e.password = "Password is required";
      else if (pwPolicyStatus === "error") e.password = pwPolicyErrors[0];
      else if (data.password.length < 8) e.password = "Minimum 8 characters";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (!validate()) return; if (step < TOTAL - 1) { setDirection(1); setStep((s) => s + 1); } else handleSubmit(); };
  const prev = () => { setDirection(-1); setStep((s) => s - 1); setErrors({}); setApiError(""); };

  const handleSubmit = async () => {
    setSubmitting(true);
    setApiError("");
    const payload = {
      username: data.username,
      email: data.email,
      password: data.password,
      resume: {
        firstname: data.firstname,
        lastname: data.lastname,
        summary: data.summary,
        experiences: data.experiences.filter(exp => exp.company.trim() || exp.jobRole.trim()).map(exp => ({ ...exp, toDate: exp.toDate || null })),
        projects: data.projects.filter(p => p.projectName.trim()).map(p => ({ ...p, toDate: p.toDate || null, projectURL: p.projectURL?.trim() || null })),
        educations: data.educations.filter(edu => edu.university).map(edu => ({
          ...edu,
          university: parseInt(edu.university, 10),
          degreeLevel: parseInt(edu.degreeLevel, 10),
          stream: parseInt(edu.stream, 10),
          cgpa: edu.cgpa?.trim() ? parseFloat(edu.cgpa) : null,
          toDate: edu.toDate || null
        })),
        skills: data.skills.map(s => ({ skillName: s })),
        achievements: data.achievements.filter(a => a.achievementName?.trim()),
        certifications: data.certifications.filter(c => c.courseName?.trim()).map(c => ({ ...c, certificateURL: c.certificateURL?.trim() || null })),
        profiles: {
          mobile: data.profiles.mobile,
          githubURL: data.profiles.githubURL ? `https://github.com/${data.profiles.githubURL}` : "",
          linkedinURL: data.profiles.linkedinURL ? `https://linkedin.com/in/${data.profiles.linkedinURL}` : "",
          twitterURL: data.profiles.twitterURL ? `https://x.com/${data.profiles.twitterURL}` : "",
          behanceURL: data.profiles.behanceURL ? `https://behance.net/${data.profiles.behanceURL}` : "",
        },
      },
    };
    try {
      await api.post("/auth/register", payload);
      setSubmitted(true);
    } catch (err) {
      setApiError(getApiErrorMessage(err, "Registration failed. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const updateArr = (key, idx, field, val) => {
    setApiError("");
    setData((prev) => {
      const newArr = [...prev[key]];
      newArr[idx] = { ...newArr[idx], [field]: val };
      return { ...prev, [key]: newArr };
    });
    setErrors((prev) => {
      const newErrs = { ...prev };
      const pre3 = key.substring(0, 3);
      Object.keys(newErrs).forEach(k => { if (k.startsWith(`${pre3}_${idx}_`)) delete newErrs[k]; });
      return newErrs;
    });
  };

  const updateArrFields = (key, idx, fields) => {
    setApiError("");
    setData((prev) => {
      const newArr = [...prev[key]];
      newArr[idx] = { ...newArr[idx], ...fields };
      return { ...prev, [key]: newArr };
    });
    setErrors((prev) => {
      const newErrs = { ...prev };
      const pre3 = key.substring(0, 3);
      Object.keys(newErrs).forEach(k => { if (k.startsWith(`${pre3}_${idx}_`)) delete newErrs[k]; });
      return newErrs;
    });
  };

  const addArr = (key, empty) => set(key, [...data[key], empty()]);
  const removeArr = (key, idx) => set(key, data[key].filter((_, i) => i !== idx));

  const handleSkillKey = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = data.skillInput.trim().replace(/,$/, "").slice(0, 50);
      if (!val) return;
      if (data.skills.map((s) => s.toLowerCase()).includes(val.toLowerCase())) {
        setErrors((prev) => ({ ...prev, skills: `"${val}" is already added.` }));
        return;
      }
      set("skills", [...data.skills, val]);
      set("skillInput", "");
      setErrors((prev) => { const n = { ...prev }; delete n.skills; return n; });
    }
    if (e.key === "Backspace" && !data.skillInput && data.skills.length) { set("skills", data.skills.slice(0, -1)); }
  };

  const renderStep = () => {
    const id = STEPS[step].id;
    if (id === "username") return (
      <Field label="Username" required error={errors.username || usernameError} hint="Only letters, numbers, and underscores.">
        <Input value={data.username} onChange={(e) => { set("username", e.target.value.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 16)); }} placeholder="e.g. vichu" autoFocus autoComplete="off" maxLength={16} className={errors.username || usernameError ? "error" : usernameStatus === "ok" ? "success" : ""} />
        {usernameStatus === "checking" && <div className="rg-checking"><div className="rg-spinner" /> Checking availability…</div>}
        {usernameStatus === "ok" && !errors.username && <div className="rg-hint" style={{ color: "#38a169" }}>✓ Username is available</div>}
      </Field>
    );
    if (id === "name") return (
      <div className="rg-field-row">
        <Field label="First name" required error={errors.firstname}><Input value={data.firstname} onChange={(e) => set("firstname", e.target.value)} placeholder="Steve" autoFocus /></Field>
        <Field label="Last name" required error={errors.lastname}><Input value={data.lastname} onChange={(e) => set("lastname", e.target.value)} placeholder="Jobs" /></Field>
      </div>
    );
    if (id === "summary") return <Field label="Summary" required error={errors.summary}><Textarea value={data.summary} onChange={(e) => set("summary", e.target.value)} placeholder="Experienced product designer with a passion for..." autoFocus /></Field>;
    if (id === "experience") return (
      <>
        <div className="rg-entries">{data.experiences.map((exp, i) => (
          <div className="rg-entry" key={i}>
            <div className="rg-entry-header"><span className="rg-entry-title">Experience {i + 1}</span>{data.experiences.length > 1 && <button className="rg-entry-remove" onClick={() => removeArr("experiences", i)}>✕ Remove</button>}</div>
            <Field label="Company" required error={errors[`exp_${i}_company`]}><Input value={exp.company} onChange={(e) => updateArr("experiences", i, "company", e.target.value)} placeholder="Apple Inc." /></Field>
            <Field label="Job Role" required error={errors[`exp_${i}_jobRole`]}><Input value={exp.jobRole} onChange={(e) => updateArr("experiences", i, "jobRole", e.target.value)} placeholder="Product Designer" /></Field>
            <div className="rg-field-row">
              <Field label="From" required error={errors[`exp_${i}_fromDate`]}><Input type="date" value={exp.fromDate} onChange={(e) => updateArr("experiences", i, "fromDate", e.target.value)} /></Field>
              <Field label="To" optional><Input type="date" value={exp.toDate} onChange={(e) => updateArr("experiences", i, "toDate", e.target.value)} /></Field>
            </div>
            <Field label="Description" required error={errors[`exp_${i}_description`]}><Textarea value={exp.description} onChange={(e) => updateArr("experiences", i, "description", e.target.value)} placeholder="Describe your achievements..." /></Field>
          </div>
        ))}</div>
        <button className="rg-add-btn" onClick={() => addArr("experiences", emptyExperience)}>+ Add experience</button>
      </>
    );
    if (id === "projects") return (
      <>
        <div className="rg-entries">{data.projects.map((p, i) => (
          <div className="rg-entry" key={i}>
            <div className="rg-entry-header"><span className="rg-entry-title">Project {i + 1}</span>{data.projects.length > 1 && <button className="rg-entry-remove" onClick={() => removeArr("projects", i)}>✕ Remove</button>}</div>
            <Field label="Project Name" required error={errors[`proj_${i}_name`]}><Input value={p.projectName} onChange={(e) => updateArr("projects", i, "projectName", e.target.value)} placeholder="Portfolio Website" /></Field>
            <Field label="Description" required error={errors[`proj_${i}_description`]}><Textarea value={p.description} onChange={(e) => updateArr("projects", i, "description", e.target.value)} placeholder="What did you build?" /></Field>
            <div className="rg-field-row">
              <Field label="From" required error={errors[`proj_${i}_fromDate`]}><Input type="date" value={p.fromDate} onChange={(e) => updateArr("projects", i, "fromDate", e.target.value)} /></Field>
              <Field label="To" optional><Input type="date" value={p.toDate} onChange={(e) => updateArr("projects", i, "toDate", e.target.value)} /></Field>
            </div>
          </div>
        ))}</div>
        <button className="rg-add-btn" onClick={() => addArr("projects", emptyProject)}>+ Add project</button>
      </>
    );
    if (id === "education") return (
      <>
        <div className="rg-entries">{data.educations.map((edu, i) => (
          <div className="rg-entry" key={i}>
            <div className="rg-entry-header"><span className="rg-entry-title">Education {i + 1}</span>{data.educations.length > 1 && <button className="rg-entry-remove" onClick={() => removeArr("educations", i)}>✕ Remove</button>}</div>
            <Field label="University" required error={errors[`edu_${i}_university`]}>
              <div style={{ position: "relative" }}>
                <Input value={edu.universityName} onChange={(e) => {
                  const val = e.target.value;
                  updateArrFields("educations", i, { universityName: val, university: "" });
                  clearTimeout(eduSearchTimer.current);
                  if (val.length < 2) { setFilteredUniversities([]); return; }
                  setActiveEduIndex(i);
                  eduSearchTimer.current = setTimeout(() => {
                    api.get(`/profiles/university-search?query=${val}`).then(r => setFilteredUniversities(r.data.universities || r.data)).catch(() => {});
                  }, 400);
                }} placeholder="Search University..." />
                {activeEduIndex === i && filteredUniversities.length > 0 && (
                  <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 100, background: "#fff", border: "1px solid #ddd", borderRadius: "8px", marginTop: "4px", maxHeight: "200px", overflowY: "auto", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
                    {filteredUniversities.map(u => (
                      <div key={u.id} style={{ padding: "10px", cursor: "pointer", fontSize: "13px" }} onClick={() => { updateArrFields("educations", i, { universityName: u.name, university: u.id.toString() }); setFilteredUniversities([]); setActiveEduIndex(null); }} onMouseEnter={e => e.target.style.background = "#f5f5f5"} onMouseLeave={e => e.target.style.background = "transparent"}>{u.name}</div>
                    ))}
                  </div>
                )}
              </div>
            </Field>
            <div className="rg-field-row">
              <Field label="Degree" required error={errors[`edu_${i}_degree`]}>
                <select className="rg-input" value={edu.degreeLevel} onChange={(e) => {
                  const val = e.target.value;
                  updateArr("educations", i, "degreeLevel", val);
                  api.get(`/profiles/stream?degree_level=${val}`).then(r => setStreams(r.data.streams || r.data)).catch(() => {});
                }}><option value="">Select Degree</option>{degreeLevels.map(d => <option key={d.id} value={d.id}>{d.name || d.degreeName}</option>)}</select>
              </Field>
              <Field label="Stream" required error={errors[`edu_${i}_stream`]}>
                <select className="rg-input" value={edu.stream} onChange={(e) => updateArr("educations", i, "stream", e.target.value)}><option value="">Select Stream</option>{streams.map(s => <option key={s.id} value={s.id}>{s.name || s.streamName}</option>)}</select>
              </Field>
            </div>
            <div className="rg-field-row">
              <Field label="From" required error={errors[`edu_${i}_fromDate`]}><Input type="date" value={edu.fromDate} onChange={(e) => updateArr("educations", i, "fromDate", e.target.value)} /></Field>
              <Field label="To" optional><Input type="date" value={edu.toDate} onChange={(e) => updateArr("educations", i, "toDate", e.target.value)} /></Field>
            </div>
          </div>
        ))}</div>
        <button className="rg-add-btn" onClick={() => addArr("educations", emptyEducation)}>+ Add education</button>
      </>
    );
    if (id === "skills") return (
      <Field label="Skills" error={errors.skills} hint="Press Enter or comma to add a skill.">
        <div className="rg-chips">{data.skills.map((s, i) => (
          <span className="rg-chip" key={i}>{s}<button className="rg-chip-remove" onClick={() => set("skills", data.skills.filter((_, j) => j !== i))}>×</button></span>
        ))}</div>
        <Input value={data.skillInput} onChange={(e) => set("skillInput", e.target.value)} onKeyDown={handleSkillKey} placeholder="e.g. React, Python..." autoFocus />
      </Field>
    );
    if (id === "achievements") return (
      <>
        <div className="rg-entries">{data.achievements.map((ach, i) => (
          <div className="rg-entry" key={i}>
            <div className="rg-entry-header"><span className="rg-entry-title">Achievement {i + 1}</span>{data.achievements.length > 1 && <button className="rg-entry-remove" onClick={() => removeArr("achievements", i)}>✕ Remove</button>}</div>
            <Field label="Name" required error={errors[`ach_${i}_name`]}><Input value={ach.achievementName} onChange={(e) => updateArr("achievements", i, "achievementName", e.target.value)} placeholder="Winner of Hackathon" /></Field>
            <Field label="Date" required error={errors[`ach_${i}_date`]}><Input type="date" value={ach.date} onChange={(e) => updateArr("achievements", i, "date", e.target.value)} /></Field>
          </div>
        ))}</div>
        <button className="rg-add-btn" onClick={() => addArr("achievements", emptyAchievement)}>+ Add achievement</button>
      </>
    );
    if (id === "certifications") return (
      <>
        <div className="rg-entries">{data.certifications.map((cert, i) => (
          <div className="rg-entry" key={i}>
            <div className="rg-entry-header"><span className="rg-entry-title">Certification {i + 1}</span>{data.certifications.length > 1 && <button className="rg-entry-remove" onClick={() => removeArr("certifications", i)}>✕ Remove</button>}</div>
            <Field label="Course" required error={errors[`cert_${i}_name`]}><Input value={cert.courseName} onChange={(e) => updateArr("certifications", i, "courseName", e.target.value)} placeholder="AWS Certified Cloud Practitioner" /></Field>
            <Field label="Issuer" required error={errors[`cert_${i}_issuedBy`]}><Input value={cert.issuedBy} onChange={(e) => updateArr("certifications", i, "issuedBy", e.target.value)} placeholder="Amazon Web Services" /></Field>
          </div>
        ))}</div>
        <button className="rg-add-btn" onClick={() => addArr("certifications", emptyCertification)}>+ Add certification</button>
      </>
    );
    if (id === "profiles") return (
      <div className="rg-field-row" style={{ gridTemplateColumns: "1fr" }}>
        <Field label="Email" required error={errors.email}><Input type="email" value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="steve@apple.com" /></Field>
        <Field label="Mobile" optional><Input value={data.profiles.mobile} onChange={(e) => set("profiles", { ...data.profiles, mobile: e.target.value })} placeholder="9876543210" /></Field>
      </div>
    );
    if (id === "credentials") return (
      <>
        <Field label="Email" required error={errors.email}><Input type="email" value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="steve@apple.com" autoFocus /></Field>
        <Field label="Password" required error={errors.password}>
          <Input type="password" value={data.password} onChange={(e) => set("password", e.target.value)} placeholder="At least 8 characters" />
          {data.password && (
            <div className="rg-pw-bars">
              {[1, 2, 3, 4].map(n => <div key={n} className={`rg-pw-bar ${n <= pwStrength ? pwColor : ""}`} />)}
            </div>
          )}
          <div className="rg-hint">{pwLabel} password</div>
        </Field>
      </>
    );
  };

  if (submitted) return (
    <>
      <style>{styles}</style>
      <nav className="rg-nav"><span className="rg-nav-logo" onClick={() => navigate("/")}><span className="rg-nav-logo-dot" /> OpenResume</span></nav>
      <div className="rg-page">
        <div className="rg-card" style={{ textAlign: "center" }}>
          <div className="rg-success-icon"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
          <div className="rg-step-title">Verify your email</div>
          <p className="rg-step-sub">We've sent a link to {data.email}. Please verify to continue.</p>
          <button className="rg-btn-next" style={{ margin: "0 auto" }} onClick={() => navigate("/login")}>Go to login</button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <style>{styles}</style>
      <nav className="rg-nav">
        <span className="rg-nav-logo" onClick={() => navigate("/")}><span className="rg-nav-logo-dot" /> OpenResume</span>
        <button className="rg-nav-signin" onClick={() => navigate("/login")}>Sign in</button>
      </nav>
      <div className="rg-page">
        <div className="rg-progress-wrap">
          <div className="rg-progress-header"><span className="rg-progress-label">{STEPS[step].section}</span><span className="rg-progress-count">{step + 1} / {TOTAL}</span></div>
          <div className="rg-progress-bar"><div className="rg-progress-fill" style={{ width: `${(step / (TOTAL - 1)) * 100}%` }} /></div>
        </div>
        <div className="rg-card">
          {submitting ? <div className="rg-submit-loading"><div className="rg-spinner" /><div className="rg-step-title">Creating account...</div></div> : (
            <>
              <div className="rg-step-title">{STEPS[step].title}</div>
              <p className="rg-step-sub">{STEPS[step].sub}</p>
              {renderStep()}
              {apiError && <div className="rg-error" style={{ margin: "16px 0", textAlign: "center" }}>⚠ {apiError}</div>}
              <div className="rg-footer">
                <button className="rg-btn-prev" onClick={prev} disabled={step === 0}>Back</button>
                <button className="rg-btn-next" onClick={next}>{step === TOTAL - 1 ? "Create Account" : "Continue"}</button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
