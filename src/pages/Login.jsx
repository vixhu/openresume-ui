import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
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
  .login-nav {
    position: sticky; top: 0; z-index: 99;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: rgba(34,42,53,0.06) 0px 1px 0px 0px;
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .login-nav-logo {
    font-family: var(--sans);
    font-size: 17px; font-weight: 600;
    color: var(--midnight);
    display: flex; align-items: center; gap: 8px;
    letter-spacing: -0.3px; cursor: pointer;
    background: none; border: none; text-decoration: none;
  }
  .login-nav-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--charcoal); }
  .login-nav-right { display: flex; align-items: center; gap: 10px; }
  .login-nav-link {
    color: var(--midnight); font-size: 14px; font-weight: 500;
    text-decoration: none; cursor: pointer; background: none; border: none;
    font-family: var(--sans); padding: 6px 10px; border-radius: var(--r);
    transition: background .15s;
  }
  .login-nav-link:hover { background: var(--light-gray); }

  /* PAGE */
  .login-page {
    min-height: calc(100vh - 60px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 32px clamp(16px, 4vw, 40px) 40px;
    background: var(--white);
  }

  /* CARD */
  .login-card {
    width: 100%;
    max-width: 440px;
    background: #fff;
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-card);
    padding: clamp(28px, 5vw, 44px);
    position: relative;
    overflow: hidden;
    animation: login-enter .35s ease forwards;
  }
  .login-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--charcoal);
  }
  @keyframes login-enter {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* HEADING */
  .login-section-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--gray);
    font-weight: 600;
    margin-bottom: 6px;
  }
  .login-heading {
    font-size: clamp(22px, 4vw, 28px);
    font-weight: 600;
    color: var(--charcoal);
    letter-spacing: -0.8px;
    line-height: 1.2;
    margin-bottom: 6px;
  }
  .login-subheading {
    font-size: 14px;
    color: var(--gray);
    font-weight: 300;
    margin-bottom: 28px;
    line-height: 1.6;
  }

  /* ERROR BOX */
  .login-error {
    background: rgba(229, 62, 62, 0.06);
    border: 1px solid rgba(229, 62, 62, 0.25);
    border-radius: var(--r);
    padding: 10px 14px;
    font-size: 13px; color: #e53e3e;
    margin-bottom: 18px;
    display: flex; align-items: flex-start; gap: 7px;
    animation: login-shake .35s ease;
  }
  @keyframes login-shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-4px)}
    40%{transform:translateX(4px)}
    60%{transform:translateX(-2px)}
    80%{transform:translateX(2px)}
  }

  /* FIELDS */
  .login-field { margin-bottom: 18px; animation: login-fadein 0.35s ease forwards; }
  @keyframes login-fadein {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .login-field-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 6px;
  }
  .login-label {
    display: block; font-size: 13px; font-weight: 500;
    color: var(--midnight); letter-spacing: -0.1px;
  }
  .login-forgot {
    font-size: 12px; color: var(--gray);
    text-decoration: none; font-weight: 500;
    transition: color .15s;
  }
  .login-forgot:hover { color: var(--charcoal); text-decoration: underline; }

  .login-input-wrap { position: relative; }
  .login-input {
    width: 100%;
    padding: 10px 40px 10px 14px;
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
  .login-input:focus {
    border-color: var(--charcoal);
    box-shadow: 0 0 0 3px rgba(36,36,36,0.07);
  }
  .login-input::placeholder { color: #bbb; }
  .login-input.has-error { border-color: #e53e3e; }
  .login-input.has-error:focus { box-shadow: 0 0 0 3px rgba(229,62,62,0.08); }

  .login-input-icon {
    position: absolute; right: 13px; top: 50%; transform: translateY(-50%);
    color: #bbb; pointer-events: none; font-size: 14px;
    transition: color .15s;
  }
  .login-input:focus ~ .login-input-icon { color: var(--gray); }

  .login-eye-btn {
    position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
    background: none; border: none; cursor: pointer;
    color: #bbb; font-size: 14px; padding: 0;
    line-height: 1;
    transition: color .15s;
  }
  .login-eye-btn:hover { color: var(--charcoal); }

  .login-field-error {
    font-size: 12px; color: #e53e3e; margin-top: 5px;
    display: flex; align-items: center; gap: 4px;
  }

  /* REMEMBER */
  .login-remember {
    display: flex; align-items: center; gap: 8px;
    margin-bottom: 20px; margin-top: -4px;
  }
  .login-checkbox {
    width: 15px; height: 15px; border-radius: 3px;
    cursor: pointer; accent-color: var(--charcoal);
  }
  .login-remember-label {
    font-size: 13px; color: var(--gray); cursor: pointer; user-select: none;
  }

  /* CTA */
  .login-cta {
    width: 100%;
    background: var(--charcoal); color: #fff;
    border: none; border-radius: var(--r);
    padding: 11px 22px;
    font-family: var(--sans); font-size: 14px; font-weight: 600;
    cursor: pointer;
    box-shadow: rgba(255,255,255,0.15) 0px 2px 0px inset;
    transition: opacity .2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    letter-spacing: -0.1px;
  }
  .login-cta:hover:not(:disabled) { opacity: 0.8; }
  .login-cta:disabled { opacity: 0.45; cursor: not-allowed; }

  /* SPINNER */
  .login-spinner {
    width: 14px; height: 14px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: login-spin .6s linear infinite;
    flex-shrink: 0;
  }
  @keyframes login-spin { to { transform: rotate(360deg); } }

  /* DIVIDER */
  .login-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0;
  }
  .login-divider-line { flex: 1; height: 1px; background: var(--border); }
  .login-divider-text { font-size: 12px; color: var(--gray); }

  /* GOOGLE BTN */
  .login-google-btn {
    width: 100%;
    background: var(--light-gray);
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 10px;
    font-family: var(--sans); font-size: 13px; color: var(--midnight); font-weight: 500;
    cursor: pointer; transition: background .15s, border-color .15s;
    display: flex; align-items: center; justify-content: center; gap: 9px;
  }
  .login-google-btn:hover {
    background: #ececec;
    border-color: rgba(34,42,53,0.2);
  }

  /* SIGNUP ROW */
  .login-signup-row {
    text-align: center;
    margin-top: 20px;
    font-size: 13px; color: var(--gray);
  }
  .login-signup-row a {
    color: var(--charcoal); font-weight: 600;
    text-decoration: none;
  }
  .login-signup-row a:hover { text-decoration: underline; }

  /* FOOTER */
  .login-footer {
    text-align: center;
    margin-top: 20px;
    font-size: 12px; color: var(--gray);
  }
  .login-footer a { color: var(--charcoal); font-weight: 500; text-decoration: none; }
  .login-footer a:hover { text-decoration: underline; }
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
    const emailErr = validate("email", formData.email);
    const pwErr = validate("password", formData.password);
    setTouched({ email: true, password: true });
    setFieldErrors({ email: emailErr, password: pwErr });
    if (emailErr || pwErr) return;

    setIsLoading(true);
    setError("");
    try {
      const extractAccessToken = (payload) =>
        payload?.access_token ||
        payload?.accessToken ||
        payload?.token ||
        payload?.data?.access_token ||
        payload?.data?.accessToken ||
        "";

      const response = await api.post("/auth/login", formData);
      console.log("[Login Response Data]:", response.data);

      const token =
        response.data?.access_token ||
        response.data?.accessToken ||
        response.data?.token ||
        response.data?.id_token ||
        "";

      if (!token) {
        console.error(
          "Login failed: Token not found in response data",
          response.data,
        );
        throw new Error(
          "Login token missing in response. Check console for details.",
        );
      }

      localStorage.setItem("access_token", token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      navigate("/dashboard");
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Invalid email or password. Please try again."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="login-nav">
        <span className="login-nav-logo" onClick={() => navigate("/")}>
          <span className="login-nav-dot" /> OpenResume
        </span>
        <div className="login-nav-right">
          <button
            className="login-nav-link"
            onClick={() => navigate("/register")}
          >
            Sign up
          </button>
        </div>
      </nav>

      {/* PAGE */}
      <div className="login-page">
        <div className="login-card">
          {/* HEADING */}
          <div className="login-section-label">Account</div>
          <h1 className="login-heading">Welcome back</h1>
          <p className="login-subheading">
            Sign in to continue building your resume.
          </p>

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
                <div className="login-field-error">⚠ {fieldErrors.email}</div>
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
                  className={`login-input${(fieldErrors.password && touched.password) || error ? " has-error" : ""}`}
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
                <div className="login-field-error">
                  ⚠ {fieldErrors.password}
                </div>
              )}
              {error && <div className="login-field-error">⚠ {error}</div>}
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
              <label htmlFor="login-remember" className="login-remember-label">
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
            <svg width="16" height="16" viewBox="0 0 48 48">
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

        {/* FOOTER */}
        <div className="login-footer" style={{ marginTop: 20 }}>
          © 2025 OpenResume · <a href="#">Privacy</a> · <a href="#">Terms</a> ·{" "}
          <a href="#">Help</a>
        </div>
      </div>
    </>
  );
}
