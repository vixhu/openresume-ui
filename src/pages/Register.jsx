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
  {
    id: "username",
    section: "Account",
    title: "Pick a username",
    sub: "This is how others will find you on OpenResume.",
  },
  {
    id: "name",
    section: "Profile",
    title: "What's your name?",
    sub: "Your full name appears on your resume.",
  },
  {
    id: "summary",
    section: "Profile",
    title: "Write your summary",
    sub: "A short bio about you — 2 to 4 sentences works great.",
  },
  {
    id: "experience",
    section: "Resume",
    title: "Work experience",
    sub: "Add your roles. You can always edit later.",
  },
  {
    id: "projects",
    section: "Resume",
    title: "Projects",
    sub: "Showcase what you've built.",
  },
  {
    id: "education",
    section: "Resume",
    title: "Education",
    sub: "Your academic background.",
  },
  {
    id: "skills",
    section: "Resume",
    title: "Skills",
    sub: "Type a skill and press Enter or comma.",
  },
  {
    id: "achievements",
    section: "Resume",
    title: "Achievements",
    sub: "Awards, honours, milestones worth highlighting.",
  },
  {
    id: "certifications",
    section: "Resume",
    title: "Certifications",
    sub: "Courses and certificates you've completed.",
  },
  {
    id: "profiles",
    section: "Resume",
    title: "Your profiles",
    sub: "Add links so recruiters can find you online.",
  },
  {
    id: "credentials",
    section: "Account",
    title: "Create your account",
    sub: "Almost there — set your email and password.",
  },
];

const TOTAL = STEPS.length;

function emptyExperience() {
  return {
    company: "",
    jobRole: "",
    description: "",
    fromDate: "",
    toDate: "",
    location: "",
  };
}
function emptyProject() {
  return {
    projectName: "",
    projectURL: "",
    description: "",
    fromDate: "",
    toDate: "",
  };
}
function emptyEducation() {
  return {
    degreeLevel: "", // Will store ID
    stream: "",      // Will store ID
    university: "",  // Will store ID
    universityName: "", // For display
    fromDate: "",
    toDate: "",
    cgpa: "",
  };
}
function emptyAchievement() {
  return { achievementName: "", date: "" };
}
function emptyCertification() {
  return { courseName: "", issuedBy: "", certificateURL: "" };
}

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

function Input({ className = "", ...props }) {
  return <input className={`rg-input ${className}`} {...props} />;
}

function Textarea({ className = "", ...props }) {
  return <textarea className={`rg-input ${className}`} {...props} />;
}

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState("");

  // username check
  const [usernameStatus, setUsernameStatus] = useState("idle"); // idle | checking | ok | taken
  const usernameTimer = useRef(null);
  const [usernameError, setUsernameError] = useState("");

  // password policy check
  const [pwPolicyStatus, setPwPolicyStatus] = useState("idle");
  const [pwPolicyErrors, setPwPolicyErrors] = useState([]);
  const pwTimer = useRef(null);

  // education dropdown options
  const [degreeLevels, setDegreeLevels] = useState([]);
  const [streams, setStreams] = useState([]);

  const [filteredUniversities, setFilteredUniversities] = useState([]); 
  const [activeEduIndex, setActiveEduIndex] = useState(null); // To track which education entry is being searched
  const [activeDegreeIndex, setActiveDegreeIndex] = useState(null);
  const [activeStreamIndex, setActiveStreamIndex] = useState(null);
  const eduSearchTimer = useRef(null);
  // form data
  const [data, setData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    summary: "",
    experiences: [emptyExperience()],
    projects: [emptyProject()],
    educations: [emptyEducation()],
    skills: [],
    skillInput: "",
    achievements: [emptyAchievement()],
    certifications: [emptyCertification()],
    profiles: {
      mobile: "",
      githubURL: "",
      linkedinURL: "",
      twitterURL: "",
      behanceURL: "",
    },
    email: "",
    password: "",
    confirmPassword: "",
  });

  const set = (key, val) => {
    setData((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => {
      const newErrs = { ...prev };
      delete newErrs[key];
      return newErrs;
    });
  };

  // ── username debounce check ─────────────────────────────────────────────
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
        const res = await api.get(
          `/profiles/check-username-availability?username=${currentUsername}`,
        );

        if (currentUsername !== data.username) return;

        setUsernameStatus("ok");
        setUsernameError("");
      } catch (err) {
        if (currentUsername !== data.username) return;
        
        if (err.response?.status === 400 || err.response?.status === 422 || err.response?.status === 409) {
          setUsernameStatus("taken");
          setUsernameError(
            getApiErrorMessage(err, "This username is already taken."),
          );
        } else {
          setUsernameStatus("idle");
          setUsernameError(getApiErrorMessage(err, "Could not verify username."));
        }
      }
    }, 600);

    return () => clearTimeout(usernameTimer.current);
  }, [data.username]);

  // ── education dropdowns ─────────────────────────────────────────────────
  useEffect(() => {
    api.get("/profiles/degree-levels")
      .then((r) => {
        // The endpoint returns {"universities": [...]} or {"degree_levels": [...]}
        const data = r.data.universities || r.data.degree_levels || r.data.degreeLevels || (Array.isArray(r.data) ? r.data : []);
        setDegreeLevels(data);
      })
      .catch(() => {});
  }, []);

  // ── password strength ───────────────────────────────────────────────────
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
    if (!data.password) {
      setPwPolicyStatus("idle");
      setPwPolicyErrors([]);
      return;
    }
    setPwPolicyStatus("checking");
    clearTimeout(pwTimer.current);

    const currentPw = data.password;
    pwTimer.current = setTimeout(async () => {
      try {
        const res = await api.post("/auth/password-policy-check", { password: currentPw });
        if (currentPw !== data.password) return;
        
        if (res.data?.is_valid) {
          setPwPolicyStatus("ok");
          setPwPolicyErrors([]);
        } else {
          setPwPolicyStatus("error");
          const msgs = res.data?.errors;
          setPwPolicyErrors(
            Array.isArray(msgs) && msgs.length > 0
              ? msgs
              : ["Password does not meet policy requirements"]
          );
        }
      } catch (err) {
        if (currentPw !== data.password) return;
        setPwPolicyStatus("error");
        setPwPolicyErrors([
          err.response?.data?.detail || err.response?.data?.message || "Password does not meet policy requirements"
        ]);
      }
    }, 600);
    return () => clearTimeout(pwTimer.current);
  }, [data.password]);

  // ── validation per step ─────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    const id = STEPS[step].id;

    if (id === "username") {
      if (!data.username) e.username = "Username is required";
      else if (data.username.length < 3) e.username = "Minimum 3 characters";
      else if (!/^[a-zA-Z0-9_]+$/.test(data.username))
        e.username = "Letters, numbers, and underscores only";
      // Add these two lines:
      else if (usernameStatus === "taken")
        e.username = usernameError || "Username already taken";
      else if (usernameStatus === "checking")
        e.username = "Still checking availability…";
    }

    if (id === "name") {
      if (!data.firstname.trim()) e.firstname = "First name is required";
      if (!data.lastname.trim()) e.lastname = "Last name is required";
    }

    if (id === "summary") {
      if (!data.summary.trim()) e.summary = "Summary is required";
      else if (data.summary.trim().length < 20)
        e.summary = "Please write at least 20 characters";
    }

    if (id === "experience") {
      // duplicate check
      const expKeys = data.experiences.map(
        (exp) =>
          `${exp.company.trim().toLowerCase()}|${exp.jobRole.trim().toLowerCase()}|${exp.fromDate}`,
      );
      expKeys.forEach((key, i) => {
        if (expKeys.indexOf(key) !== i && key !== "||")
          e[`exp_${i}_duplicate`] = "This experience entry appears to be a duplicate.";
      });
      data.experiences.forEach((exp, i) => {
        if (exp.company.trim() || exp.jobRole.trim() || exp.fromDate || exp.description?.trim()) {
          if (!exp.company.trim()) e[`exp_${i}_company`] = "Company is required";
          if (!exp.jobRole.trim()) e[`exp_${i}_jobRole`] = "Job role is required";
          if (!exp.fromDate) e[`exp_${i}_fromDate`] = "Start date is required";
          if (!exp.description?.trim()) e[`exp_${i}_description`] = "Description is required";
          if (exp.toDate && exp.fromDate && exp.toDate < exp.fromDate)
            e[`exp_${i}_toDate`] = "End date cannot be before start date";
        }
      });
    }

    if (id === "projects") {
      // duplicate check
      const projKeys = data.projects.map(
        (p) =>
          `${p.projectName.trim().toLowerCase()}|${p.fromDate}|${p.description.trim().toLowerCase().slice(0, 30)}`,
      );
      projKeys.forEach((key, i) => {
        if (projKeys.indexOf(key) !== i && key !== "||")
          e[`proj_${i}_duplicate`] = "This project entry appears to be a duplicate.";
      });
      data.projects.forEach((p, i) => {
        if (p.projectName.trim() || p.description.trim() || p.fromDate || p.projectURL?.trim()) {
          if (!p.projectName.trim()) e[`proj_${i}_name`] = "Project name is required";
          if (!p.fromDate) e[`proj_${i}_fromDate`] = "Start date is required";
          if (!p.description.trim()) e[`proj_${i}_description`] = "Description is required";
          if (p.toDate && p.fromDate && p.toDate < p.fromDate)
            e[`proj_${i}_toDate`] = "End date cannot be before start date";
        }
      });
    }

    if (id === "education") {
      // duplicate check
      const eduKeys = data.educations.map(
        (edu) =>
          `${edu.university}|${edu.degreeLevel}|${edu.stream}|${edu.fromDate}`,
      );
      eduKeys.forEach((key, i) => {
        if (eduKeys.indexOf(key) !== i && key !== "|||")
          e[`edu_${i}_duplicate`] = "This education entry appears to be a duplicate.";
      });
      data.educations.forEach((edu, i) => {
        if (edu.university || edu.degreeLevel || edu.stream || edu.fromDate || edu.cgpa?.trim() || edu.universityName?.trim()) {
          if (!edu.university) e[`edu_${i}_university`] = "University selection is required";
          if (!edu.degreeLevel) e[`edu_${i}_degree`] = "Degree level is required";
          if (!edu.stream) e[`edu_${i}_stream`] = "Stream is required";
          if (!edu.fromDate) e[`edu_${i}_fromDate`] = "Start date is required";
          if (edu.toDate && edu.fromDate && edu.toDate < edu.fromDate)
            e[`edu_${i}_toDate`] = "End date cannot be before start date";
        }
      });
    }

    if (id === "skills") {
      // skills are optional — no error if none added
      // duplicate check handled in handleSkillKey; nothing extra needed here
    }

    if (id === "achievements") {
      const filled = data.achievements.filter((a) => a.achievementName.trim() || a.date);
      const names = filled.map((a) => a.achievementName.trim().toLowerCase());
      data.achievements.forEach((ach, i) => {
        if (ach.achievementName.trim() || ach.date) {
          if (!ach.achievementName.trim()) e[`ach_${i}_name`] = "Achievement name is required";
          if (!ach.date) e[`ach_${i}_date`] = "Date is required";
          const lower = ach.achievementName.trim().toLowerCase();
          const firstIdx = data.achievements.findIndex(
            (a) => a.achievementName.trim().toLowerCase() === lower && lower !== "",
          );
          if (firstIdx !== i && lower !== "")
            e[`ach_${i}_duplicate`] = "This achievement is already added.";
        }
      });
    }

    if (id === "certifications") {
      data.certifications.forEach((cert, i) => {
        if (cert.courseName.trim() || cert.issuedBy.trim() || cert.certificateURL?.trim()) {
          if (!cert.courseName.trim()) e[`cert_${i}_name`] = "Course name is required";
          if (!cert.issuedBy.trim()) e[`cert_${i}_issuedBy`] = "Issuer is required";
          const key = `${cert.courseName.trim().toLowerCase()}|${cert.issuedBy.trim().toLowerCase()}`;
          const firstIdx = data.certifications.findIndex(
            (c) =>
              `${c.courseName.trim().toLowerCase()}|${c.issuedBy.trim().toLowerCase()}` ===
              key && key !== "|",
          );
          if (firstIdx !== i && key !== "|")
            e[`cert_${i}_duplicate`] = "This certification is already added.";
        }
      });
    }

    if (id === "credentials") {
      if (!data.email.trim()) e.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        e.email = "Enter a valid email";
      if (!data.password) e.password = "Password is required";
      else if (pwPolicyStatus === "error") e.password = pwPolicyErrors[0];
      else if (data.password.length < 8) e.password = "Minimum 8 characters";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step < TOTAL - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    } else handleSubmit();
  };

  const prev = () => {
    setDirection(-1);
    setStep((s) => s - 1);
    setErrors({});
  };

  // ── submit ──────────────────────────────────────────────────────────────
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
        experiences: data.experiences.filter(
          (exp) => exp.company.trim() || exp.jobRole.trim() || exp.fromDate
        ),
        projects: data.projects.filter(
          (p) => p.projectName.trim() || p.description.trim() || p.fromDate
        ).map(p => ({
          ...p,
          projectURL: p.projectURL?.trim() || null,
        })),
        educations: data.educations
          .filter((edu) => edu.university || edu.degreeLevel || edu.fromDate || edu.stream)
          .map(edu => {
            const { universityName, ...rest } = edu;
            return {
              ...rest,
              university: edu.university ? parseInt(edu.university, 10) : null,
              degreeLevel: edu.degreeLevel ? parseInt(edu.degreeLevel, 10) : null,
              stream: edu.stream ? parseInt(edu.stream, 10) : null,
              cgpa: edu.cgpa?.trim() ? parseFloat(edu.cgpa) : null,
            };
          }),
        skills: data.skills.map((s) => ({ skillName: s })),
        achievements: data.achievements.filter((a) => a.achievementName?.trim()),
        certifications: data.certifications.filter((c) => c.courseName?.trim()).map(c => ({
          ...c,
          certificateURL: c.certificateURL?.trim() || null,
        })),
        profiles: {
          mobile: data.profiles.mobile,
          githubURL: data.profiles.githubURL ? `https://github.com/${data.profiles.githubURL}` : "",
          linkedinURL: data.profiles.linkedinURL ? `https://linkedin.com/in/${data.profiles.linkedinURL}` : "",
          twitterURL: data.profiles.twitterURL ? `https://x.com/${data.profiles.twitterURL}` : "",
          behanceURL: data.profiles.behanceURL ? `https://behance.net/${data.profiles.behanceURL}` : "",
        },
      },
    };

    const cleanArrayDates = (arr) =>
      arr.map((item) => ({
        ...item,
        toDate: item.toDate || null,
      }));

    const cleanedPayload = {
      ...payload,
      resume: {
        ...payload.resume,
        experiences: cleanArrayDates(payload.resume.experiences || []),
        projects: cleanArrayDates(payload.resume.projects || []),
        educations: cleanArrayDates(payload.resume.educations || []),
      },
    };

    try {
      await api.post("/auth/register", cleanedPayload);

      // 3. Success
      setSubmitted(true);
    } catch (err) {
      if (err.response) {
        setApiError(getApiErrorMessage(err, "Registration failed. Please try again."));
        setSubmitting(false);
        return;
      }
      setApiError(getApiErrorMessage(err, "Network error. Please check your connection."));
    } finally {
      setSubmitting(false);
    }
  };

  // ── array helpers ──────────────────────────────────────────────────────
  const updateArr = (key, idx, field, val) => {
    setData((prev) => {
      const newArr = [...prev[key]];
      newArr[idx] = { ...newArr[idx], [field]: val };
      return { ...prev, [key]: newArr };
    });
    setErrors((prev) => {
      const newErrs = { ...prev };
      const pre3 = key.substring(0, 3);
      const pre4 = key.substring(0, 4);
      Object.keys(newErrs).forEach(errKey => {
         if (errKey.startsWith(`${pre3}_${idx}_`) || errKey.startsWith(`${pre4}_${idx}_`)) {
             delete newErrs[errKey];
         }
      });
      return newErrs;
    });
  };

  const updateArrFields = (key, idx, fields) => {
    setData((prev) => {
      const newArr = [...prev[key]];
      newArr[idx] = { ...newArr[idx], ...fields };
      return { ...prev, [key]: newArr };
    });
    setErrors((prev) => {
      const newErrs = { ...prev };
      const pre3 = key.substring(0, 3);
      const pre4 = key.substring(0, 4);
      Object.keys(newErrs).forEach(errKey => {
         if (errKey.startsWith(`${pre3}_${idx}_`) || errKey.startsWith(`${pre4}_${idx}_`)) {
             delete newErrs[errKey];
         }
      });
      return newErrs;
    });
  };
  const addArr = (key, empty) => set(key, [...data[key], empty()]);
  const removeArr = (key, idx) =>
    set(
      key,
      data[key].filter((_, i) => i !== idx),
    );

  // ── skill chip input ────────────────────────────────────────────────────
  const handleSkillKey = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = data.skillInput.trim().replace(/,$/, "").slice(0, 50);
      if (!val) return;
      if (data.skills.map((s) => s.toLowerCase()).includes(val.toLowerCase())) {
        setErrors((prev) => ({
          ...prev,
          skills: `"${val}" is already added.`,
        }));
        return;
      }
      set("skills", [...data.skills, val]);
      set("skillInput", "");
      setErrors((prev) => {
        const n = { ...prev };
        delete n.skills;
        return n;
      });
    }
    if (e.key === "Backspace" && !data.skillInput && data.skills.length) {
      set("skills", data.skills.slice(0, -1));
    }
  };

  // ── render step content ─────────────────────────────────────────────────
  const renderStep = () => {
    const id = STEPS[step].id;

    if (id === "username")
      return (
        <Field
          label="Username"
          required
          // Priority: 1. Manual validation error, 2. Live API error
          error={errors.username || usernameError}
          hint="Only letters, numbers, and underscores."
        >
          <Input
            value={data.username}
            onChange={(e) => {
              const filtered = e.target.value.replace(/[^a-zA-Z0-9_]/g, "");
              set("username", filtered.slice(0, 16));
              setErrors((prev) => {
                const newErrs = { ...prev };
                delete newErrs.username;
                return newErrs;
              });
            }}
            placeholder="e.g. vichu"
            autoFocus
            autoComplete="off"
            maxLength={16}
            className={
              errors.username || usernameError
                ? "error"
                : usernameStatus === "ok"
                  ? "success"
                  : ""
            }
          />
          {usernameStatus === "checking" && (
            <div className="rg-checking">
              <div className="rg-spinner" /> Checking availability…
            </div>
          )}
          {usernameStatus === "ok" && !errors.username && (
            <div className="rg-hint" style={{ color: "#38a169" }}>
              ✓ Username is available
            </div>
          )}
        </Field>
      );

    if (id === "name")
      return (
        <div className="rg-field-row">
          <Field label="First name" required error={errors.firstname}>
            <Input
              value={data.firstname}
              onChange={(e) => {
                const filtered = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
                set("firstname", filtered.slice(0, 50));
                setErrors((prev) => {
                  const newErrs = { ...prev };
                  delete newErrs.firstname;
                  return newErrs;
                });
              }}
              placeholder="Steve"
              autoFocus
              maxLength={50}
              className={errors.firstname ? "error" : ""}
            />
          </Field>
          <Field label="Last name" required error={errors.lastname}>
            <Input
              value={data.lastname}
              onChange={(e) => {
                const filtered = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
                set("lastname", filtered.slice(0, 50));
                setErrors((prev) => {
                  const newErrs = { ...prev };
                  delete newErrs.lastname;
                  return newErrs;
                });
              }}
              placeholder="Jobs"
              maxLength={50}
              className={errors.lastname ? "error" : ""}
            />
          </Field>
        </div>
      );

    if (id === "summary")
      return (
        <Field
          label="Summary / Bio"
          required
          error={errors.summary}
          hint="Keep it to 2–4 sentences highlighting your expertise and goals."
        >
          <Textarea
            value={data.summary}
            onChange={(e) => {
              set("summary", e.target.value.slice(0, 150));
              setErrors((prev) => {
                const newErrs = { ...prev };
                delete newErrs.summary;
                return newErrs;
              });
            }}
            placeholder="Passionate software engineer with 3+ years building scalable web applications…"
            autoFocus
            className={errors.summary ? "error" : ""}
            rows={5}
            maxLength={150}
          />
          <div className="rg-hint" style={{ textAlign: "right" }}>
            {data.summary.length} / 150 chars
          </div>
        </Field>
      );

    if (id === "experience")
      return (
        <>
          <div className="rg-entries">
            {data.experiences.map((exp, i) => (
              <div className="rg-entry" key={i}>
                <div className="rg-entry-header">
                  <span className="rg-entry-title">Experience {i + 1}</span>
                  {data.experiences.length > 1 && (
                    <button
                      className="rg-entry-remove"
                      onClick={() => removeArr("experiences", i)}
                    >
                      ✕ Remove
                    </button>
                  )}
                </div>
                <div className="rg-field-row">
                  <Field label="Company" optional error={errors[`exp_${i}_company`]}>
                    <Input
                      value={exp.company}
                      onChange={(e) =>
                        updateArr(
                          "experiences",
                          i,
                          "company",
                          e.target.value.slice(0, 100),
                        )
                      }
                      placeholder="Google"
                      maxLength={100}
                      className={errors[`exp_${i}_company`] ? "error" : ""}
                    />
                  </Field>
                  <Field label="Job Role" optional error={errors[`exp_${i}_jobRole`]}>
                    <Input
                      value={exp.jobRole}
                      onChange={(e) =>
                        updateArr(
                          "experiences",
                          i,
                          "jobRole",
                          e.target.value.slice(0, 100),
                        )
                      }
                      placeholder="Software Engineer"
                      maxLength={100}
                      className={errors[`exp_${i}_jobRole`] ? "error" : ""}
                    />
                  </Field>
                </div>
                <Field label="Location" optional>
                  <Input
                    value={exp.location}
                    onChange={(e) =>
                      updateArr(
                        "experiences",
                        i,
                        "location",
                        e.target.value.slice(0, 50),
                      )
                    }
                    placeholder="San Francisco , California US"
                    maxLength={50}
                  />
                </Field>
                <div className="rg-field-row">
                  <Field label="From" optional error={errors[`exp_${i}_fromDate`]}>
                    <Input
                      type="date"
                      value={exp.fromDate}
                      onChange={(e) =>
                        updateArr("experiences", i, "fromDate", e.target.value)
                      }
                      className={errors[`exp_${i}_fromDate`] ? "error" : ""}
                    />
                  </Field>
                  <Field label="To" optional error={errors[`exp_${i}_toDate`]}>
                    <Input
                      type="date"
                      value={exp.toDate}
                      min={exp.fromDate || undefined}
                      onChange={(e) =>
                        updateArr(
                          "experiences",
                          i,
                          "toDate",
                          e.target.value || null,
                        )
                      }
                      placeholder="Present"
                      className={errors[`exp_${i}_toDate`] ? "error" : ""}
                    />
                  </Field>
                </div>
                <Field label="Description" optional>
                  <Textarea
                    value={exp.description}
                    onChange={(e) =>
                      updateArr(
                        "experiences",
                        i,
                        "description",
                        e.target.value.slice(0, 500),
                      )
                    }
                    placeholder="Describe your responsibilities and impact…"
                    rows={3}
                    maxLength={500}
                  />
                  <div className="rg-hint" style={{ textAlign: "right" }}>
                    {exp.description.length} / 500
                  </div>
                </Field>
                {errors[`exp_${i}_duplicate`] && (
                  <div className="rg-error">
                    ⚠ {errors[`exp_${i}_duplicate`]}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            className="rg-add-btn"
            onClick={() => addArr("experiences", emptyExperience)}
          >
            <span>+</span> Add another experience
          </button>
        </>
      );

    if (id === "projects")
      return (
        <>
          <div className="rg-entries">
            {data.projects.map((proj, i) => (
              <div className="rg-entry" key={i}>
                <div className="rg-entry-header">
                  <span className="rg-entry-title">Project {i + 1}</span>
                  {data.projects.length > 1 && (
                    <button
                      className="rg-entry-remove"
                      onClick={() => removeArr("projects", i)}
                    >
                      ✕ Remove
                    </button>
                  )}
                </div>
                <Field label="Project Name" optional error={errors[`proj_${i}_name`]}>
                  <Input
                    value={proj.projectName}
                    onChange={(e) =>
                      updateArr(
                        "projects",
                        i,
                        "projectName",
                        e.target.value.slice(0, 100),
                        )
                      }
                      placeholder="Portfolio Website"
                      maxLength={100}
                      className={errors[`proj_${i}_name`] ? "error" : ""}
                    />
                  </Field>
                  <Field label="Project URL" optional>
                    <Input
                      value={proj.projectURL}
                      onChange={(e) =>
                        updateArr(
                          "projects",
                          i,
                          "projectURL",
                          e.target.value.slice(0, 1000),
                        )
                      }
                      placeholder="https://github.com/you/project"
                      maxLength={1000}
                    />
                  </Field>
                  <div className="rg-field-row">
                    <Field label="From" optional error={errors[`proj_${i}_fromDate`]}>
                      <Input
                        type="date"
                        value={proj.fromDate}
                        onChange={(e) =>
                          updateArr("projects", i, "fromDate", e.target.value)
                        }
                        className={errors[`proj_${i}_fromDate`] ? "error" : ""}
                      />
                    </Field>
                    <Field label="To" optional error={errors[`proj_${i}_toDate`]}>
                    <Input
                      type="date"
                      value={proj.toDate}
                      min={proj.fromDate || undefined}
                      onChange={(e) =>
                        updateArr(
                          "projects",
                          i,
                          "toDate",
                          e.target.value || null,
                        )
                      }
                      className={errors[`proj_${i}_toDate`] ? "error" : ""}
                    />
                  </Field>
                </div>
                <Field
                  label="Description"
                  optional
                  error={errors[`proj_${i}_description`]}
                >
                  <Textarea
                    value={proj.description}
                    onChange={(e) =>
                      updateArr(
                        "projects",
                        i,
                        "description",
                        e.target.value.slice(0, 2000),
                      )
                    }
                    placeholder="What did you build and what problems did it solve?"
                    rows={3}
                    maxLength={2000}
                    className={errors[`proj_${i}_description`] ? "error" : ""}
                  />
                  <div className="rg-hint" style={{ textAlign: "right" }}>
                    {proj.description.length} / 2000
                  </div>
                </Field>
                {errors[`proj_${i}_duplicate`] && (
                  <div className="rg-error">
                    ⚠ {errors[`proj_${i}_duplicate`]}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            className="rg-add-btn"
            onClick={() => addArr("projects", emptyProject)}
          >
            <span>+</span> Add another project
          </button>
        </>
      );

    if (id === "education")
      return (
        <>
          <div className="rg-entries">
            {data.educations.map((edu, i) => (
              <div className="rg-entry" key={i}>
                <div className="rg-entry-header">
                  <span className="rg-entry-title">Education {i + 1}</span>
                  {data.educations.length > 1 && (
                    <button
                      className="rg-entry-remove"
                      onClick={() => removeArr("educations", i)}
                    >
                      ✕ Remove
                    </button>
                  )}
                </div>
                <Field
                  label="University / Institution"
                  optional
                  error={errors[`edu_${i}_university`]}
                  style={{ position: "relative", zIndex: 50 }}
                >
                  <div style={{ position: "relative", zIndex: 50 }}>
                    <Input
                      placeholder="Search university / institution..."
                      value={edu.universityName || ""}
                      onClick={() => {
                        setActiveEduIndex(i);
                        setActiveDegreeIndex(null);
                        setActiveStreamIndex(null);
                      }}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateArrFields("educations", i, {
                          universityName: val,
                          university: ""
                        });
                        setActiveEduIndex(i);
                        setActiveDegreeIndex(null);
                        setActiveStreamIndex(null);

                        clearTimeout(eduSearchTimer.current);
                        if (val.length > 1) {
                          eduSearchTimer.current = setTimeout(() => {
                            api.get(`/profiles/university?search=${encodeURIComponent(val)}`)
                              .then((r) => {
                                if (r.data && r.data.universities) {
                                  setFilteredUniversities(r.data.universities);
                                }
                              })
                              .catch(() => {});
                          }, 300);
                        } else {
                          setFilteredUniversities([]);
                        }
                      }}
                    />

                    {/* Dropdown results */}
                    {activeEduIndex === i && filteredUniversities.length > 0 && (
                      <div style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        right: 0,
                        zIndex: 999,
                        border: "1px solid #ccc",
                        borderTop: "none",
                        borderRadius: "0 0 6px 6px",
                        marginTop: "0",
                        maxHeight: "200px",
                        overflowY: "auto",
                        background: "#fff",
                        boxShadow: "0 10px 15px rgba(0,0,0,0.2)"
                      }}>
                        {filteredUniversities.map((u) => {
                          const uId = u.id || u.universityId || u.value;
                          const uLabel = u.name || u.universityName || u.label || uId;
                          return (
                            <div
                              key={uId}
                              style={{ padding: "8px", cursor: "pointer" }}
                              onClick={() => {
                                updateArrFields("educations", i, {
                                  universityName: uLabel,
                                  university: uId
                                });
                                setFilteredUniversities([]);
                                setActiveEduIndex(null);
                              }}
                              onMouseEnter={(e) => e.target.style.background = "#f0f0f0"}
                              onMouseLeave={(e) => e.target.style.background = "#fff"}
                            >
                              {uLabel}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </Field>
                <div className="rg-field-row">
                  <Field
                    label="Degree Level"
                    optional
                    error={errors[`edu_${i}_degree`]}
                    style={{ position: "relative", zIndex: activeDegreeIndex === i ? 50 : 1 }}
                  >
                    <div style={{ position: "relative", zIndex: activeDegreeIndex === i ? 50 : 1 }}>
                      <Input
                        readOnly
                        className={errors[`edu_${i}_degree`] ? "error" : ""}
                        style={{ cursor: "pointer", textOverflow: "ellipsis" }}
                        onClick={() => {
                           setActiveDegreeIndex(activeDegreeIndex === i ? null : i);
                           setActiveStreamIndex(null);
                           setActiveEduIndex(null);
                        }}
                        value={degreeLevels.find(d => d.id === edu.degreeLevel)?.name || degreeLevels.find(d => d.id === edu.degreeLevel)?.degreeName || degreeLevels.find(d => d.id === edu.degreeLevel)?.label || ""}
                        placeholder="Select degree…"
                      />
                      
                      {activeDegreeIndex === i && (
                        <div style={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          right: 0,
                          zIndex: 999,
                          border: "1px solid #ccc",
                          borderTop: "none",
                          borderRadius: "0 0 6px 6px",
                          marginTop: "0",
                          maxHeight: "200px",
                          overflowY: "auto",
                          background: "#fff",
                          boxShadow: "0 10px 15px rgba(0,0,0,0.2)"
                        }}>
                          <div
                            style={{ padding: "8px", cursor: "pointer", color: "#666" }}
                            onClick={() => {
                              updateArr("educations", i, "degreeLevel", "");
                              updateArr("educations", i, "stream", "");
                              setStreams([]);
                              setActiveDegreeIndex(null);
                            }}
                            onMouseEnter={(e) => e.target.style.background = "#f0f0f0"}
                            onMouseLeave={(e) => e.target.style.background = "#fff"}
                          >
                            Select degree...
                          </div>
                          {degreeLevels.map((d) => {
                            const dId = d.id;
                            const dLabel = d.name || d.degreeName || d.label || dId;
                            return (
                              <div
                                key={dId}
                                style={{ padding: "8px", cursor: "pointer" }}
                                onClick={() => {
                                  updateArr("educations", i, "degreeLevel", dId);
                                  updateArr("educations", i, "stream", ""); // Clear stream!
                                  setActiveDegreeIndex(null);
                                  api.get(`/profiles/stream?degree_level=${encodeURIComponent(dId)}`)
                                    .then((r) => {
                                      const streamData = r.data.streams || r.data.universities || (Array.isArray(r.data) ? r.data : []);
                                      setStreams(streamData);
                                    })
                                    .catch(() => {});
                                }}
                                onMouseEnter={(e) => e.target.style.background = "#f0f0f0"}
                                onMouseLeave={(e) => e.target.style.background = "#fff"}
                              >
                                {dLabel}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </Field>
                  <Field
                    label="Stream / Major"
                    optional
                    error={errors[`edu_${i}_stream`]}
                    style={{ position: "relative", zIndex: activeStreamIndex === i ? 50 : 1 }}
                  >
                    <div style={{ position: "relative", zIndex: activeStreamIndex === i ? 50 : 1 }}>
                      <Input
                        readOnly
                        className={errors[`edu_${i}_stream`] ? "error" : ""}
                        style={{ cursor: "pointer", textOverflow: "ellipsis" }}
                        onClick={() => {
                           setActiveStreamIndex(activeStreamIndex === i ? null : i);
                           setActiveDegreeIndex(null);
                           setActiveEduIndex(null);
                        }}
                        value={streams.find(s => s.id === edu.stream)?.name || streams.find(s => s.id === edu.stream)?.streamName || streams.find(s => s.id === edu.stream)?.label || ""}
                        placeholder="Select stream…"
                      />
                      
                      {activeStreamIndex === i && streams.length > 0 && (
                        <div style={{
                          position: "absolute",
                          top: "100%",
                          left: 0,
                          right: 0,
                          zIndex: 999,
                          border: "1px solid #ccc",
                          borderTop: "none",
                          borderRadius: "0 0 6px 6px",
                          marginTop: "0",
                          maxHeight: "200px",
                          overflowY: "auto",
                          background: "#fff",
                          boxShadow: "0 10px 15px rgba(0,0,0,0.2)"
                        }}>
                          <div
                            style={{ padding: "8px", cursor: "pointer", color: "#666" }}
                            onClick={() => {
                              updateArr("educations", i, "stream", "");
                              setActiveStreamIndex(null);
                            }}
                            onMouseEnter={(e) => e.target.style.background = "#f0f0f0"}
                            onMouseLeave={(e) => e.target.style.background = "#fff"}
                          >
                            Select stream...
                          </div>
                          {streams.map((s) => {
                            const sId = s.id;
                            const sLabel = s.name || s.streamName || s.label || sId;
                            return (
                              <div
                                key={sId}
                                style={{ padding: "8px", cursor: "pointer" }}
                                onClick={() => {
                                  updateArr("educations", i, "stream", sId);
                                  setActiveStreamIndex(null);
                                }}
                                onMouseEnter={(e) => e.target.style.background = "#f0f0f0"}
                                onMouseLeave={(e) => e.target.style.background = "#fff"}
                              >
                                {sLabel}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </Field>
                </div>
                <div className="rg-field-row">
                  <Field label="From" optional error={errors[`edu_${i}_fromDate`]}>
                    <Input
                      type="date"
                      value={edu.fromDate}
                      onChange={(e) =>
                        updateArr("educations", i, "fromDate", e.target.value)
                      }
                      className={errors[`edu_${i}_fromDate`] ? "error" : ""}
                    />
                  </Field>
                  <Field label="To" optional error={errors[`edu_${i}_toDate`]}>
                    <Input
                      type="date"
                      value={edu.toDate}
                      min={edu.fromDate || undefined}
                      onChange={(e) =>
                        updateArr(
                          "educations",
                          i,
                          "toDate",
                          e.target.value || null,
                        )
                      }
                      className={errors[`edu_${i}_toDate`] ? "error" : ""}
                    />
                  </Field>
                </div>
                <Field label="CGPA / Percentage" optional>
                  <Input
                    value={edu.cgpa}
                    onChange={(e) =>
                      updateArr("educations", i, "cgpa", e.target.value)
                    }
                    placeholder="8.5 / 10"
                  />
                </Field>
                {errors[`edu_${i}_duplicate`] && (
                  <div className="rg-error">
                    ⚠ {errors[`edu_${i}_duplicate`]}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            className="rg-add-btn"
            onClick={() => addArr("educations", emptyEducation)}
          >
            <span>+</span> Add another education
          </button>
        </>
      );

    if (id === "skills")
      return (
        <Field
          label="Skills"
          error={errors.skills}
          hint="Press Enter or comma to add a skill."
        >
          <div className="rg-chips" style={{ minHeight: 36 }}>
            {data.skills.map((s, i) => (
              <span className="rg-chip" key={i}>
                {s}
                <button
                  className="rg-chip-remove"
                  onClick={() =>
                    set(
                      "skills",
                      data.skills.filter((_, j) => j !== i),
                    )
                  }
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <Input
            value={data.skillInput}
            onChange={(e) => set("skillInput", e.target.value.slice(0, 50))}
            onKeyDown={handleSkillKey}
            placeholder="e.g. React, Python, Figma…"
            autoFocus
            maxLength={50}
            className={errors.skills ? "error" : ""}
          />
        </Field>
      );

    if (id === "achievements")
      return (
        <>
          <div className="rg-entries">
            {data.achievements.map((ach, i) => (
              <div className="rg-entry" key={i}>
                <div className="rg-entry-header">
                  <span className="rg-entry-title">Achievement {i + 1}</span>
                  {data.achievements.length > 1 && (
                    <button
                      className="rg-entry-remove"
                      onClick={() => removeArr("achievements", i)}
                    >
                      ✕ Remove
                    </button>
                  )}
                </div>
                <Field label="Achievement Name" optional error={errors[`ach_${i}_name`]}>
                  <Input
                    value={ach.achievementName}
                    onChange={(e) =>
                      updateArr(
                        "achievements",
                        i,
                        "achievementName",
                        e.target.value.slice(0, 100),
                      )
                    }
                    placeholder="Best Developer Award 2024"
                    maxLength={100}
                  />
                </Field>
                <Field label="Date" optional error={errors[`ach_${i}_date`]}>
                  <Input
                    className={errors[`ach_${i}_date`] ? "error" : ""}
                    type="date"
                    value={ach.date}
                    onChange={(e) =>
                      updateArr("achievements", i, "date", e.target.value)
                    }
                  />
                </Field>
                {errors[`ach_${i}_duplicate`] && (
                  <div className="rg-error">
                    ⚠ {errors[`ach_${i}_duplicate`]}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            className="rg-add-btn"
            onClick={() => addArr("achievements", emptyAchievement)}
          >
            <span>+</span> Add another achievement
          </button>
        </>
      );

    if (id === "certifications")
      return (
        <>
          <div className="rg-entries">
            {data.certifications.map((cert, i) => (
              <div className="rg-entry" key={i}>
                <div className="rg-entry-header">
                  <span className="rg-entry-title">Certification {i + 1}</span>
                  {data.certifications.length > 1 && (
                    <button
                      className="rg-entry-remove"
                      onClick={() => removeArr("certifications", i)}
                    >
                      ✕ Remove
                    </button>
                  )}
                </div>
                <Field label="Course Name" optional error={errors[`cert_${i}_name`]}>
                  <Input
                    value={cert.courseName}
                    onChange={(e) =>
                      updateArr(
                        "certifications",
                        i,
                        "courseName",
                        e.target.value.slice(0, 100),
                      )
                    }
                    placeholder="AWS Cloud Practitioner"
                    maxLength={100}
                  />
                </Field>
                <Field label="Issued By" optional error={errors[`cert_${i}_issuedBy`]}>
                  <Input
                    value={cert.issuedBy}
                    onChange={(e) =>
                      updateArr(
                        "certifications",
                        i,
                        "issuedBy",
                        e.target.value.slice(0, 50),
                      )
                    }
                    placeholder="Amazon Web Services"
                    maxLength={50}
                  />
                </Field>
                <Field label="Certificate URL" optional error={errors[`cert_${i}_certificateURL`]}>
                  <Input
                    value={cert.certificateURL}
                    onChange={(e) =>
                      updateArr(
                        "certifications",
                        i,
                        "certificateURL",
                        e.target.value.slice(0, 200),
                      )
                    }
                    placeholder="https://cert.link/…"
                    maxLength={200}
                  />
                </Field>
                {errors[`cert_${i}_duplicate`] && (
                  <div className="rg-error">
                    ⚠ {errors[`cert_${i}_duplicate`]}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            className="rg-add-btn"
            onClick={() => addArr("certifications", emptyCertification)}
          >
            <span>+</span> Add another certification
          </button>
        </>
      );

    if (id === "profiles")
      return (
        <>
          <Field label="Mobile" optional>
            <Input
              value={data.profiles.mobile}
              onChange={(e) => {
                const digits = e.target.value
                  .replace(/[^0-9]/g, "")
                  .slice(0, 15);
                set("profiles", { ...data.profiles, mobile: digits });
              }}
              placeholder="9876543210"
              type="tel"
              maxLength={15}
              inputMode="numeric"
            />
          </Field>
          <Field label="GitHub Username" optional>
            <div className="rg-input" style={{ display: "flex", alignItems: "center", padding: "0 12px" }}>
              <span style={{ color: "#888" }}>github.com/</span>
              <input
                style={{ border: "none", background: "transparent", outline: "none", flex: 1, padding: "10px 0 10px 4px", fontSize: "14px" }}
                value={data.profiles.githubURL}
                onChange={(e) =>
                  set("profiles", { ...data.profiles, githubURL: e.target.value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16) })
                }
                placeholder="username"
                maxLength={16}
              />
            </div>
          </Field>
          <Field label="LinkedIn Username" optional>
            <div className="rg-input" style={{ display: "flex", alignItems: "center", padding: "0 12px" }}>
              <span style={{ color: "#888" }}>linkedin.com/in/</span>
              <input
                style={{ border: "none", background: "transparent", outline: "none", flex: 1, padding: "10px 0 10px 4px", fontSize: "14px" }}
                value={data.profiles.linkedinURL}
                onChange={(e) =>
                  set("profiles", { ...data.profiles, linkedinURL: e.target.value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16) })
                }
                placeholder="username"
                maxLength={16}
              />
            </div>
          </Field>
          <Field label="Twitter / X Username" optional>
            <div className="rg-input" style={{ display: "flex", alignItems: "center", padding: "0 12px" }}>
              <span style={{ color: "#888" }}>x.com/</span>
              <input
                style={{ border: "none", background: "transparent", outline: "none", flex: 1, padding: "10px 0 10px 4px", fontSize: "14px" }}
                value={data.profiles.twitterURL}
                onChange={(e) =>
                  set("profiles", { ...data.profiles, twitterURL: e.target.value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16) })
                }
                placeholder="username"
                maxLength={16}
              />
            </div>
          </Field>
          <Field label="Behance Username" optional>
            <div className="rg-input" style={{ display: "flex", alignItems: "center", padding: "0 12px" }}>
              <span style={{ color: "#888" }}>behance.net/</span>
              <input
                style={{ border: "none", background: "transparent", outline: "none", flex: 1, padding: "10px 0 10px 4px", fontSize: "14px" }}
                value={data.profiles.behanceURL}
                onChange={(e) =>
                  set("profiles", { ...data.profiles, behanceURL: e.target.value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16) })
                }
                placeholder="username"
                maxLength={16}
              />
            </div>
          </Field>
        </>
      );

    if (id === "credentials")
      return (
        <>
          <Field label="Email address" required error={errors.email}>
            <Input
              type="email"
              value={data.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="steve@apple.com"
              autoFocus
              autoComplete="email"
              className={errors.email ? "error" : ""}
            />
          </Field>
          <Field label="Password" required error={errors.password}>
            <Input
              type="password"
              value={data.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              className={errors.password ? "error" : ""}
            />
            {data.password && (
              <>
                <div className="rg-pw-bars">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`rg-pw-bar ${n <= pwStrength ? pwColor : ""}`}
                    />
                  ))}
                </div>
                <div className="rg-hint">
                  <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "1fr 1fr", 
                    gap: "8px 16px",
                    marginTop: "8px"
                  }}>
                    {[
                      { id: 'len', label: '8+ Characters', match: ['length', 'character', '8'] },
                      { id: 'up', label: 'Uppercase', match: ['uppercase'] },
                      { id: 'low', label: 'Lowercase', match: ['lowercase'] },
                      { id: 'spec', label: 'Digit or Special', match: ['digit', 'number', 'special', 'symbol'] }
                    ].map(p => {
                      const isError = pwPolicyStatus === "error" && pwPolicyErrors.some(err => 
                        p.match.some(m => err.toLowerCase().includes(m))
                      );
                      const isPass = pwPolicyStatus === "ok" || (pwPolicyStatus === "error" && !isError);
                      const color = isPass ? "#10b981" : (pwPolicyStatus === "error" ? "#ef4444" : "var(--gray)");
                      
                      return (
                        <div key={p.id} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '6px', 
                          fontSize: '11px',
                          color: color,
                          fontWeight: isPass ? 500 : 400,
                          transition: 'color 0.2s'
                        }}>
                          <span style={{ fontSize: '10px' }}>{isPass ? "✓" : "●"}</span>
                          {p.label}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </Field>

        </>
      );
  };

  const progress = (step / (TOTAL - 1)) * 100;
  const current = STEPS[step];
  const isLast = step === TOTAL - 1;

  if (submitted) {
    return (
      <>
        <style>{styles}</style>
        <nav className="rg-nav">
          <span className="rg-nav-logo" onClick={() => navigate("/")}>
            <span className="rg-nav-logo-dot" /> OpenResume
          </span>
        </nav>
        <div className="rg-page">
          <div className="rg-card" style={{ maxWidth: 480 }}>
            <div className="rg-success">
              <div className="rg-success-icon">
                <svg viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="rg-step-section">Welcome aboard</div>
              <div className="rg-step-title">Account created!</div>
              <p className="rg-step-sub" style={{ lineHeight: "1.6" }}>
                We've sent a verification email to <br />
                <strong>{data.email}</strong> <br />
                Verify your address to activate your account.
              </p>
              <button
                className="rg-btn-next"
                style={{ margin: "0 auto", padding: "12px 28px", marginTop: "24px" }}
                onClick={() => navigate("/login")}
              >
                Go to login →
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <nav className="rg-nav">
        <span className="rg-nav-logo" onClick={() => navigate("/")}>
          <span className="rg-nav-logo-dot" /> OpenResume
        </span>
        <div className="rg-nav-right">
          <button className="rg-nav-signin" onClick={() => navigate("/login")}>
            Sign in
          </button>
        </div>
      </nav>

      <div className="rg-page">
        {/* Progress */}
        <div className="rg-progress-wrap">
          <div className="rg-progress-header">
            <span className="rg-progress-label">{current.section}</span>
            <span className="rg-progress-count">
              {step + 1} / {TOTAL}
            </span>
          </div>
          <div className="rg-progress-bar">
            <div
              className="rg-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="rg-card">
          {submitting ? (
            <div className="rg-submit-loading">
              <div className="rg-spinner" />
              <div className="rg-step-title" style={{ fontSize: 20 }}>
                Creating your account…
              </div>
              <p className="rg-step-sub" style={{ marginBottom: 0 }}>
                Hang tight, this won't take long.
              </p>
            </div>
          ) : (
            <>
              <div className="rg-step-section">{current.section}</div>
              <div className="rg-step-title">{current.title}</div>
              <p className="rg-step-sub">{current.sub}</p>

              <div
                key={step}
                style={{ animation: "rg-fadein 0.3s ease forwards" }}
              >
                {renderStep()}
              </div>

              {apiError && (
                <div className="rg-error" style={{ marginBottom: "1rem", textAlign: "center", fontSize: "14px" }}>
                  ⚠ {apiError}
                </div>
              )}
              <div className="rg-footer">
                <button
                  className="rg-btn-prev"
                  onClick={prev}
                  disabled={step === 0}
                >
                  ← Back
                </button>
                <button className="rg-btn-next" onClick={next}>
                  {isLast ? "Create account" : "Continue →"}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Step dots */}
        <div className="rg-step-dots">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`rg-dot ${i === step ? "active" : i < step ? "done" : ""}`}
            />
          ))}
        </div>

        {/* Branding */}
        <div className="rg-branding">
          Already have an account?{" "}
          <a onClick={() => navigate("/login")} style={{ cursor: "pointer" }}>
            Sign in
          </a>
          &nbsp;·&nbsp; By registering you agree to our <a href="#">Terms</a>{" "}
          and <a href="#">Privacy Policy</a>.
        </div>
      </div>
    </>
  );
}
