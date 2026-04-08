import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&display=swap');

  :root {
        --bg: #ffffff;
        --bg2: #fff;
        --bg3: #dfdfdffd;
        --ink: #000;
        --ink2: #3d3530;
        --muted: black;
        --muted2: #b0a89e;
        --accent: #1877F2;
        --accent2: #549bf8;
        --accent3: white;
        --green: #2a7d4f;
        --border: rgba(26, 22, 20, 0.09);
        --border2: rgba(26, 22, 20, 0.16);
        --serif: "Instrument Serif", Georgia, serif;
        --sans: "Geist", system-ui, sans-serif;
        --r: 14px;
      }

  /* ROOT */
  .login-root {
    min-height: 100vh;
    background: var(--bg);
    font-family: var(--sans);
    display: flex;
    flex-direction: column;
    -webkit-font-smoothing: antialiased;
    position: relative;
    overflow: hidden;
  }
  .login-root::before {
    content: "";
    position: fixed;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,88,10,0.07) 0%, transparent 70%);
    top: -200px; right: -150px;
    pointer-events: none; z-index: 0;
  }
  .login-root::after {
    content: "";
    position: fixed;
    width: 480px; height: 480px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,88,10,0.04) 0%, transparent 70%);
    bottom: -120px; left: -80px;
    pointer-events: none; z-index: 0;
  }

  /* NAV */
  .login-nav {
    position: relative; z-index: 10;
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid var(--border);
    background: rgba(245,240,232,0.85);
    backdrop-filter: blur(12px);
  }
  .login-nav-logo {
    font-family: var(--serif); font-size: 21px; color: var(--ink);
    display: flex; align-items: center; gap: 7px; letter-spacing: -0.3px;
    cursor: pointer; background: none; border: none;
  }
  .login-nav-dot { width:7px; height:7px; border-radius:50%; background:var(--accent); }
  .login-back-link {
    font-size: 13.5px; color: var(--muted); background: none; border: none;
    cursor: pointer; font-family: var(--sans); display: flex; align-items: center; gap: 6px;
    transition: color .2s; text-decoration: none;
  }
  .login-back-link:hover { color: var(--ink); }

  /* MAIN */
  .login-main {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: clamp(32px,6vw,80px) 24px;
    position: relative; z-index: 1;
  }

  /* CARD */
  .login-card {
    width: 100%;
    max-width: 440px;
    background: var(--bg2);
    border: 1.5px solid var(--border);
    border-radius: 20px;
    padding: clamp(32px,5vw,52px);
    box-shadow: 0 24px 64px rgba(26,22,20,0.09), 0 0 0 1px rgba(26,22,20,0.04);
    position: relative;
    overflow: hidden;
  }
  .login-card::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    border-radius: 20px 20px 0 0;
  }

  /* HEADER */
  .login-logo-mark {
    width: 44px; height: 44px; border-radius: 12px;
    background: var(--bg3); border: 1.5px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
    font-family: var(--serif); font-size: 20px; color: var(--accent);
    letter-spacing: -0.5px;
  }
  .login-heading {
    font-family: var(--serif);
    font-size: clamp(24px,4vw,32px);
    color: var(--ink);
    letter-spacing: -0.5px;
    line-height: 1.15;
    margin-bottom: 6px;
  }
  .login-subheading {
    font-size: 14px; color: var(--muted); font-weight: 300;
    line-height: 1.6; margin-bottom: 28px;
  }

  /* ERROR BOX */
  .login-error {
    background: rgba(192,57,43,0.07);
    border: 1.5px solid rgba(192,57,43,0.2);
    border-radius: 10px;
    padding: 11px 14px;
    font-size: 13px; color: #c0392b;
    margin-bottom: 20px;
    display: flex; align-items: flex-start; gap: 8px;
    animation: login-shake .35s ease;
  }
  @keyframes login-shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-5px)}
    40%{transform:translateX(5px)}
    60%{transform:translateX(-3px)}
    80%{transform:translateX(3px)}
  }

  /* FIELDS */
  .login-field { margin-bottom: 18px; }
  .login-field-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 7px;
  }
  .login-label {
    display: block; font-size: 12.5px; font-weight: 500;
    color: var(--ink2); letter-spacing: 0.1px;
  }
  .login-forgot {
    font-size: 12.5px; color: var(--accent);
    text-decoration: none; font-weight: 500;
    transition: color .2s;
  }
  .login-forgot:hover { color: var(--accent2); text-decoration: underline; }

  .login-input-wrap { position: relative; }
  .login-input {
    width: 100%;
    padding: 12px 44px 12px 14px;
    background: var(--bg);
    border: 1.5px solid var(--border2);
    border-radius: 10px;
    font-family: var(--sans); font-size: 15px; color: var(--ink);
    outline: none;
    transition: border-color .2s, box-shadow .2s, background .2s;
    -webkit-appearance: none;
  }
  .login-input::placeholder { color: var(--muted2); }
  .login-input:focus {
    border-color: var(--accent);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(212,88,10,0.12);
  }
  .login-input.has-error { border-color: #c0392b; }
  .login-input.has-error:focus { box-shadow: 0 0 0 3px rgba(192,57,43,0.12); }
  .login-input-icon {
    position: absolute; right: 13px; top: 50%; transform: translateY(-50%);
    color: var(--muted2); pointer-events: none; font-size: 15px;
    transition: color .2s;
  }
  .login-input:focus ~ .login-input-icon { color: var(--accent); }

  /* EYE BUTTON */
  .login-eye-btn {
    position: absolute; right: 13px; top: 50%; transform: translateY(-50%);
    background: none; border: none; cursor: pointer;
    color: var(--muted2); font-size: 15px; padding: 0;
    transition: color .2s;
  }
  .login-eye-btn:hover { color: var(--ink); }

  /* REMEMBER ME */
  .login-remember {
    display: flex; align-items: center; gap: 9px;
    margin-bottom: 22px; margin-top: -4px;
  }
  .login-checkbox {
    width: 16px; height: 16px; border-radius: 4px;
    cursor: pointer; accent-color: var(--accent);
  }
  .login-remember-label {
    font-size: 13px; color: var(--muted); cursor: pointer;
    user-select: none;
  }

  /* CTA */
  .login-cta {
    width: 100%;
    background: var(--ink); color: #f7f4ee;
    border: none; border-radius: var(--r);
    padding: 14px;
    font-family: var(--sans); font-size: 15px; font-weight: 500;
    cursor: pointer;
    transition: background .2s, transform .15s, box-shadow .2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    position: relative; overflow: hidden;
  }
  .login-cta:hover:not(:disabled) {
    background: var(--ink2);
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(26,22,20,0.18);
  }
  .login-cta:disabled { opacity: .55; cursor: not-allowed; }

  /* SPINNER */
  .login-spinner {
    width: 16px; height: 16px;
    border: 2px solid rgba(247,244,238,0.3);
    border-top-color: #f7f4ee;
    border-radius: 50%;
    animation: login-spin .7s linear infinite;
    flex-shrink: 0;
  }
  @keyframes login-spin { to { transform: rotate(360deg); } }

  /* DIVIDER */
  .login-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0;
  }
  .login-divider-line { flex: 1; height: 1px; background: var(--border); }
  .login-divider-text { font-size: 12px; color: var(--muted2); }

  /* GOOGLE BTN */
  .login-google-btn {
    width: 100%;
    background: var(--bg3);
    border: 1.5px solid var(--border2);
    border-radius: var(--r);
    padding: 12px;
    font-family: var(--sans); font-size: 14px; color: var(--ink2); font-weight: 500;
    cursor: pointer; transition: all .2s;
    display: flex; align-items: center; justify-content: center; gap: 10px;
  }
  .login-google-btn:hover {
    background: var(--bg2);
    border-color: var(--border2);
    transform: translateY(-1px);
  }

  /* SIGNUP ROW */
  .login-signup-row {
    text-align: center;
    margin-top: 22px;
    font-size: 13.5px; color: var(--muted);
  }
  .login-signup-row a {
    color: var(--accent); font-weight: 500;
    text-decoration: none;
  }
  .login-signup-row a:hover { text-decoration: underline; }

  /* FOOTER */
  .login-footer {
    position: relative; z-index: 1;
    text-align: center;
    padding: 20px;
    font-size: 12px; color: var(--muted2);
    border-top: 1px solid var(--border);
  }
  .login-footer a { color: var(--muted); text-decoration: none; }
  .login-footer a:hover { color: var(--ink); }

  /* ENTER ANIMATION */
  .login-card-inner {
    animation: login-enter .38s cubic-bezier(.25,.46,.45,.94) both;
  }
  @keyframes login-enter {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  const validate = (field, value) => {
    if (field === "email") {
      if (!value.trim()) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Enter a valid email address";
    }
    if (field === "password") {
      if (!value) return "Password is required";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
    if (touched[name])
      setFieldErrors((fe) => ({ ...fe, [name]: validate(name, value) }));
    if (error) setError("");
  };

  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setFieldErrors((fe) => ({
      ...fe,
      [field]: validate(field, formData[field]),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Touch all fields to show any inline errors
    const emailErr = validate("email", formData.email);
    const pwErr = validate("password", formData.password);
    setTouched({ email: true, password: true });
    setFieldErrors({ email: emailErr, password: pwErr });
    if (emailErr || pwErr) return;

    setIsLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/login", formData);
      localStorage.setItem("access_token", response.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Invalid email or password. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-root">
      {/* NAV */}
      <nav className="login-nav">
        <button className="login-nav-logo" onClick={() => navigate("/")}>
          <span className="login-nav-dot" /> OpenResume
        </button>
        <button className="login-back-link" onClick={() => navigate("/")}>
          ← Back to home
        </button>
      </nav>

      {/* MAIN */}
      <main className="login-main">
        <div className="login-card">
          <div className="login-card-inner">
            {/* HEADING */}
            <h1 className="login-heading">Welcome back</h1>
            <p className="login-subheading">
              Sign in to continue building your resume.
            </p>

            {/* ERROR */}
            {error && (
              <div className="login-error" key={error}>
                <span>⚠</span>
                <span>{error}</span>
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} noValidate>
              {/* EMAIL */}
              <div className="login-field">
                <label className="login-label" htmlFor="email">
                  Email address
                </label>
                <div className="login-input-wrap">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="steve@apple.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur("email")}
                    className={`login-input${fieldErrors.email && touched.email ? " has-error" : ""}`}
                  />
                  <span className="login-input-icon">✉</span>
                </div>
                {fieldErrors.email && touched.email && (
                  <p style={{ fontSize: 12, color: "#c0392b", marginTop: 5 }}>
                    ⚠ {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div className="login-field">
                <div className="login-field-header">
                  <label className="login-label" htmlFor="password">
                    Password
                  </label>
                  <Link to="/forgot-password" className="login-forgot">
                    Forgot password?
                  </Link>
                </div>
                <div className="login-input-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPw ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={() => handleBlur("password")}
                    style={{ paddingRight: 44 }}
                    className={`login-input${fieldErrors.password && touched.password ? " has-error" : ""}`}
                  />
                  <button
                    type="button"
                    className="login-eye-btn"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? "🙈" : "👁"}
                  </button>
                </div>
                {fieldErrors.password && touched.password && (
                  <p style={{ fontSize: 12, color: "#c0392b", marginTop: 5 }}>
                    ⚠ {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* REMEMBER ME */}
              <div className="login-remember">
                <input
                  type="checkbox"
                  id="login-remember"
                  className="login-checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <label
                  htmlFor="login-remember"
                  className="login-remember-label"
                >
                  Keep me signed in
                </label>
              </div>

              {/* SUBMIT */}
              <button type="submit" className="login-cta" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="login-spinner" />
                    Signing in…
                  </>
                ) : (
                  "Sign in →"
                )}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="login-divider">
              <div className="login-divider-line" />
              <span className="login-divider-text">or continue with</span>
              <div className="login-divider-line" />
            </div>

            {/* GOOGLE */}
            <button className="login-google-btn" type="button">
              <svg width="18" height="18" viewBox="0 0 48 48">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              Continue with Google
            </button>

            {/* SIGN UP LINK */}
            <p className="login-signup-row">
              Don't have an account? <Link to="/register">Sign up free</Link>
            </p>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="login-footer">
        © 2025 OpenResume · <a href="#">Privacy</a> · <a href="#">Terms</a> ·{" "}
        <a href="#">Help</a>
      </footer>
    </div>
  );
}
