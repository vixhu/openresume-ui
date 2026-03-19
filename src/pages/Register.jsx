import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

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

  .reg-root {
    min-height: 100vh;
    background: var(--bg);
    font-family: var(--sans);
    display: flex;
    flex-direction: column;
    -webkit-font-smoothing: antialiased;
    position: relative;
    overflow: hidden;
  }
  .reg-root::before {
    content: "";
    position: fixed;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(212,88,10,0.07) 0%, transparent 70%);
    top: -200px; right: -150px;
    pointer-events: none; z-index: 0;
  }

  .reg-nav {
    position: relative; z-index: 10;
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid var(--border);
    background: rgba(245,240,232,0.85);
    backdrop-filter: blur(12px);
  }
  .reg-nav-logo {
    font-family: var(--serif); font-size: 21px; color: var(--ink);
    display: flex; align-items: center; gap: 7px; letter-spacing: -0.3px;
    cursor: pointer; background: none; border: none;
  }
  .reg-nav-dot { width:7px; height:7px; border-radius:50%; background:var(--accent); }
  .reg-back-link {
    font-size: 13.5px; color: var(--muted); background: none; border: none;
    cursor: pointer; font-family: var(--sans); display: flex; align-items: center; gap: 6px;
    transition: color .2s;
  }
  .reg-back-link:hover { color: var(--ink); }

  .reg-main {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: clamp(32px,6vw,80px) 24px;
    position: relative; z-index: 1;
  }

  .reg-card {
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
  .reg-card::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    border-radius: 20px 20px 0 0;
  }

  .reg-progress {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }
  .reg-step-dot {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600;
    border: 1.5px solid var(--border2);
    color: var(--muted);
    background: var(--bg3);
    transition: all .3s;
    flex-shrink: 0;
  }
  .reg-step-dot.active { background: var(--accent); border-color: var(--accent); color: #fff; box-shadow: 0 0 0 4px rgba(212,88,10,0.15); }
  .reg-step-dot.done { background: var(--ink); border-color: var(--ink); color: #fff; }
  .reg-step-line { flex: 1; height: 1.5px; background: var(--border); transition: background .4s; }
  .reg-step-line.done { background: var(--ink); }
  .reg-step-line.active { background: linear-gradient(90deg, var(--ink), var(--border)); }

  .reg-step-labels {
    display: flex;
    justify-content: space-between;
    margin-bottom: 28px;
    padding: 0 0;
  }
  .reg-step-label-wrap { display: flex; flex-direction: column; align-items: center; min-width: 60px; }
  .reg-step-label { font-size: 10px; color: var(--muted2); text-transform: uppercase; letter-spacing: 1px; transition: color .3s; }
  .reg-step-label.active { color: var(--accent); font-weight: 600; }
  .reg-step-label.done { color: var(--ink2); }

  .reg-heading { font-family: var(--serif); font-size: clamp(24px,4vw,32px); color: var(--ink); letter-spacing: -0.5px; line-height: 1.15; margin-bottom: 6px; }
  .reg-subheading { font-size: 14px; color: var(--muted); font-weight: 300; line-height: 1.6; margin-bottom: 28px; }

  .reg-field { margin-bottom: 20px; }
  .reg-label { display: block; font-size: 12.5px; font-weight: 500; color: var(--ink2); margin-bottom: 7px; letter-spacing: 0.1px; }
  .reg-input-wrap { position: relative; }
  .reg-input {
    width: 100%; padding: 12px 44px 12px 14px;
    background: var(--bg);
    border: 1.5px solid var(--border2);
    border-radius: 10px;
    font-family: var(--sans); font-size: 15px; color: var(--ink);
    outline: none;
    transition: border-color .2s, box-shadow .2s, background .2s;
    -webkit-appearance: none;
  }
  .reg-input::placeholder { color: var(--muted2); }
  .reg-input:focus { border-color: var(--accent); background: #fff; box-shadow: 0 0 0 3px rgba(212,88,10,0.12); }
  .reg-input.has-error { border-color: #c0392b; }
  .reg-input.has-error:focus { box-shadow: 0 0 0 3px rgba(192,57,43,0.12); }
  .reg-input.is-valid { border-color: #2a7d4f; }
  .reg-input-icon { position: absolute; right: 13px; top: 50%; transform: translateY(-50%); color: var(--muted2); pointer-events: none; font-size: 15px; }
  .reg-error-msg { font-size: 12px; color: #c0392b; margin-top: 5px; }
  .reg-hint { font-size: 12px; color: var(--muted2); margin-top: 5px; }

  .reg-eye-btn { position: absolute; right: 13px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: var(--muted2); font-size: 15px; padding: 0; transition: color .2s; }
  .reg-eye-btn:hover { color: var(--ink); }

  .reg-strength-bar { display: flex; gap: 4px; margin-top: 10px; }
  .reg-strength-seg { flex: 1; height: 3px; border-radius: 2px; background: var(--border2); transition: background .3s; }
  .reg-strength-seg.s-weak { background: #c0392b; }
  .reg-strength-seg.s-fair { background: #e67e22; }
  .reg-strength-seg.s-good { background: #2a7d4f; }
  .reg-strength-label { font-size: 11px; color: var(--muted2); margin-top: 5px; }

  .reg-terms { display: flex; align-items: flex-start; gap: 10px; margin-top: 4px; margin-bottom: 20px; }
  .reg-checkbox { width: 16px; height: 16px; border-radius: 4px; cursor: pointer; flex-shrink: 0; accent-color: var(--accent); margin-top: 2px; }
  .reg-terms-text { font-size: 12.5px; color: var(--muted); line-height: 1.5; }
  .reg-terms-text a { color: var(--accent); text-decoration: none; }
  .reg-terms-text a:hover { text-decoration: underline; }

  .reg-cta {
    width: 100%;
    background: var(--ink); color: #f7f4ee;
    border: none; border-radius: var(--r);
    padding: 14px;
    font-family: var(--sans); font-size: 15px; font-weight: 500;
    cursor: pointer;
    transition: background .2s, transform .15s, box-shadow .2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    margin-top: 4px;
  }
  .reg-cta:hover:not(:disabled) { background: var(--ink2); transform: translateY(-1px); box-shadow: 0 8px 24px rgba(26,22,20,0.18); }
  .reg-cta:disabled { opacity: .5; cursor: not-allowed; }
  .reg-cta-accent { background: var(--accent) !important; }
  .reg-cta-accent:hover:not(:disabled) { background: var(--accent2) !important; }
  .reg-cta-ghost { background: var(--bg3) !important; color: var(--ink2) !important; }
  .reg-cta-ghost:hover:not(:disabled) { background: var(--border2) !important; box-shadow: none !important; }

  .reg-divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
  .reg-divider-line { flex: 1; height: 1px; background: var(--border); }
  .reg-divider-text { font-size: 12px; color: var(--muted2); }

  .reg-google-btn { width: 100%; background: var(--bg3); border: 1.5px solid var(--border2); border-radius: var(--r); padding: 12px; font-family: var(--sans); font-size: 14px; color: var(--ink2); font-weight: 500; cursor: pointer; transition: all .2s; display: flex; align-items: center; justify-content: center; gap: 10px; }
  .reg-google-btn:hover { background: var(--bg2); transform: translateY(-1px); }

  .reg-signin-row { text-align: center; margin-top: 20px; font-size: 13.5px; color: var(--muted); }
  .reg-signin-row button { color: var(--accent); text-decoration: none; font-weight: 500; cursor: pointer; background: none; border: none; font-family: var(--sans); font-size: 13.5px; }
  .reg-signin-row button:hover { text-decoration: underline; }

  .reg-step-content { animation: reg-slideIn .32s cubic-bezier(.25,.46,.45,.94) both; }
  @keyframes reg-slideIn { from { opacity:0; transform:translateX(16px); } to { opacity:1; transform:translateX(0); } }

  .reg-success { text-align: center; padding: 20px 0; animation: reg-slideIn .35s ease both; }
  .reg-success-icon { width: 64px; height: 64px; border-radius: 50%; background: rgba(42,125,79,0.1); border: 2px solid rgba(42,125,79,0.25); display: flex; align-items: center; justify-content: center; font-size: 28px; margin: 0 auto 20px; }
  .reg-success h2 { font-family: var(--serif); font-size: 28px; color: var(--ink); margin-bottom: 8px; }
  .reg-success p { font-size: 14px; color: var(--muted); font-weight: 300; line-height: 1.7; }

  .reg-footer { position: relative; z-index: 1; text-align: center; padding: 20px; font-size: 12px; color: var(--muted2); border-top: 1px solid var(--border); }
  .reg-footer a { color: var(--muted); text-decoration: none; }
  .reg-footer a:hover { color: var(--ink); }
`;

function getPasswordStrength(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  const validate = (field, value) => {
    if (field === "username") {
      if (!value.trim()) return "Username is required";
      if (value.trim().length < 3) return "Must be at least 3 characters";
      if (!/^[a-zA-Z0-9_]+$/.test(value))
        return "Only letters, numbers, and underscores";
    }
    if (field === "email") {
      if (!value.trim()) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Enter a valid email address";
    }
    if (field === "password") {
      if (!value) return "Password is required";
      if (value.length < 8) return "Must be at least 8 characters";
    }
    return "";
  };

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (touched[field])
      setErrors((e) => ({ ...e, [field]: validate(field, value) }));
  };

  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validate(field, form[field]) }));
  };

  const canProceed = () => {
    if (step === 1) return !validate("username", form.username);
    if (step === 2) return !validate("email", form.email);
    if (step === 3) return !validate("password", form.password) && agreed;
    return false;
  };

  const handleNext = () => {
    const fieldMap = { 1: "username", 2: "email", 3: "password" };
    const field = fieldMap[step];
    const err = validate(field, form[field]);
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: err }));
    if (err) return;
    if (step < 3) setStep((s) => s + 1);
    else setDone(true); // Replace with your API call
  };

  const strengthScore = getPasswordStrength(form.password);
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColorMap = ["", "s-weak", "s-fair", "s-good", "s-good"];

  const stepNames = ["Username", "Email", "Password"];

  return (
    <div className="reg-root">
      <nav className="reg-nav">
        <button className="reg-nav-logo" onClick={() => navigate("/")}>
          <span className="reg-nav-dot" /> OpenResume
        </button>
        <button className="reg-back-link" onClick={() => navigate("/")}>
          ← Back to home
        </button>
      </nav>

      <main className="reg-main">
        <div className="reg-card">
          {done ? (
            <div className="reg-success">
              <div className="reg-success-icon">✓</div>
              <h2>You're all set!</h2>
              <p>
                Welcome to OpenResume, <strong>{form.username}</strong>.<br />
                Let's build your first resume.
              </p>
              <button
                className="reg-cta reg-cta-accent"
                style={{ marginTop: 28 }}
                onClick={() => navigate("/dashboard")}
              >
                Go to dashboard →
              </button>
            </div>
          ) : (
            <>
              {/* PROGRESS BAR */}
              <div className="reg-progress">
                {stepNames.map((name, i) => (
                  <div
                    key={name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      flex: i < stepNames.length - 1 ? 1 : "none",
                    }}
                  >
                    <div
                      className={`reg-step-dot ${step > i + 1 ? "done" : step === i + 1 ? "active" : ""}`}
                    >
                      {step > i + 1 ? "✓" : i + 1}
                    </div>
                    {i < stepNames.length - 1 && (
                      <div
                        className={`reg-step-line ${step > i + 2 ? "done" : step === i + 2 ? "active" : ""}`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* STEP LABELS */}
              <div className="reg-step-labels">
                {stepNames.map((name, i) => (
                  <span
                    key={name}
                    className={`reg-step-label ${step > i + 1 ? "done" : step === i + 1 ? "active" : ""}`}
                  >
                    {name}
                  </span>
                ))}
              </div>

              {/* ── STEP 1: USERNAME ── */}
              {step === 1 && (
                <div className="reg-step-content" key="s1">
                  <h2 className="reg-heading">What should we call you?</h2>
                  <p className="reg-subheading">
                    Pick a username — you can always change it later.
                  </p>
                  <div className="reg-field">
                    <label className="reg-label">Username</label>
                    <div className="reg-input-wrap">
                      <input
                        autoFocus
                        type="text"
                        className={`reg-input ${
                          errors.username && touched.username
                            ? "has-error"
                            : form.username &&
                                !errors.username &&
                                touched.username
                              ? "is-valid"
                              : ""
                        }`}
                        placeholder="e.g. jordan_lee"
                        value={form.username}
                        onChange={(e) =>
                          handleChange("username", e.target.value)
                        }
                        onBlur={() => handleBlur("username")}
                        onKeyDown={(e) => e.key === "Enter" && handleNext()}
                      />
                      <span className="reg-input-icon">@</span>
                    </div>
                    {errors.username && touched.username ? (
                      <p className="reg-error-msg">⚠ {errors.username}</p>
                    ) : (
                      <p className="reg-hint">
                        Letters, numbers, and underscores only.
                      </p>
                    )}
                  </div>

                  <div className="reg-divider">
                    <div className="reg-divider-line" />
                    <span className="reg-divider-text">or continue with</span>
                    <div className="reg-divider-line" />
                  </div>

                  <button className="reg-google-btn">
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

                  <button
                    className="reg-cta"
                    style={{ marginTop: 16 }}
                    onClick={handleNext}
                    disabled={!canProceed()}
                  >
                    Continue →
                  </button>
                  <p className="reg-signin-row">
                    Already have an account?{" "}
                    <button onClick={() => navigate("/login")}>Sign in</button>
                  </p>
                </div>
              )}

              {/* ── STEP 2: EMAIL ── */}
              {step === 2 && (
                <div className="reg-step-content" key="s2">
                  <h2 className="reg-heading">What's your email?</h2>
                  <p className="reg-subheading">
                    We'll use this to keep your account safe and send updates.
                  </p>
                  <div className="reg-field">
                    <label className="reg-label">Email address</label>
                    <div className="reg-input-wrap">
                      <input
                        autoFocus
                        type="email"
                        className={`reg-input ${
                          errors.email && touched.email
                            ? "has-error"
                            : form.email && !errors.email && touched.email
                              ? "is-valid"
                              : ""
                        }`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        onKeyDown={(e) => e.key === "Enter" && handleNext()}
                      />
                      <span className="reg-input-icon">✉</span>
                    </div>
                    {errors.email && touched.email ? (
                      <p className="reg-error-msg">⚠ {errors.email}</p>
                    ) : (
                      <p className="reg-hint">
                        We'll never share your email with anyone.
                      </p>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                    <button
                      className="reg-cta reg-cta-ghost"
                      style={{
                        flex: "0 0 auto",
                        width: "auto",
                        padding: "14px 20px",
                      }}
                      onClick={() => setStep(1)}
                    >
                      ←
                    </button>
                    <button
                      className="reg-cta"
                      style={{ flex: 1 }}
                      onClick={handleNext}
                      disabled={!canProceed()}
                    >
                      Continue →
                    </button>
                  </div>
                  <p className="reg-signin-row">
                    Already have an account?{" "}
                    <button onClick={() => navigate("/login")}>Sign in</button>
                  </p>
                </div>
              )}

              {/* ── STEP 3: PASSWORD ── */}
              {step === 3 && (
                <div className="reg-step-content" key="s3">
                  <h2 className="reg-heading">Create a password</h2>
                  <p className="reg-subheading">
                    Use at least 8 characters with a mix of letters and numbers.
                  </p>
                  <div className="reg-field">
                    <label className="reg-label">Password</label>
                    <div className="reg-input-wrap">
                      <input
                        autoFocus
                        type={showPw ? "text" : "password"}
                        className={`reg-input ${
                          errors.password && touched.password
                            ? "has-error"
                            : form.password &&
                                !errors.password &&
                                touched.password
                              ? "is-valid"
                              : ""
                        }`}
                        placeholder="Min. 8 characters"
                        value={form.password}
                        onChange={(e) =>
                          handleChange("password", e.target.value)
                        }
                        onBlur={() => handleBlur("password")}
                        onKeyDown={(e) => e.key === "Enter" && handleNext()}
                        style={{ paddingRight: 44 }}
                      />
                      <button
                        className="reg-eye-btn"
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                      >
                        {showPw ? "🙈" : "👁"}
                      </button>
                    </div>
                    {errors.password && touched.password && (
                      <p className="reg-error-msg">⚠ {errors.password}</p>
                    )}
                    {form.password && (
                      <>
                        <div className="reg-strength-bar">
                          {[1, 2, 3, 4].map((n) => (
                            <div
                              key={n}
                              className={`reg-strength-seg ${strengthScore >= n ? strengthColorMap[strengthScore] : ""}`}
                            />
                          ))}
                        </div>
                        {strengthScore > 0 && (
                          <p className="reg-strength-label">
                            Strength: {strengthLabels[strengthScore]}
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  <div className="reg-terms">
                    <input
                      type="checkbox"
                      id="reg-agree"
                      className="reg-checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                    />
                    <label htmlFor="reg-agree" className="reg-terms-text">
                      I agree to the <a href="#">Terms of Service</a> and{" "}
                      <a href="#">Privacy Policy</a>
                    </label>
                  </div>

                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      className="reg-cta reg-cta-ghost"
                      style={{
                        flex: "0 0 auto",
                        width: "auto",
                        padding: "14px 20px",
                      }}
                      onClick={() => setStep(2)}
                    >
                      ←
                    </button>
                    <button
                      className="reg-cta reg-cta-accent"
                      style={{ flex: 1 }}
                      onClick={handleNext}
                      disabled={!canProceed()}
                    >
                      Create account ✓
                    </button>
                  </div>
                  <p className="reg-signin-row">
                    Already have an account?{" "}
                    <button onClick={() => navigate("/login")}>Sign in</button>
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <footer className="reg-footer">
        © 2025 OpenResume · <a href="#">Privacy</a> · <a href="#">Terms</a> ·{" "}
        <a href="#">Help</a>
      </footer>
    </div>
  );
}
