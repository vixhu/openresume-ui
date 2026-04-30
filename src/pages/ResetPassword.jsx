import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import api from "../api";
import { motion } from "framer-motion";
import { getApiErrorMessage } from "../utils/apiError";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [pwPolicyStatus, setPwPolicyStatus] = useState("idle");
  const [pwPolicyErrors, setPwPolicyErrors] = useState([]);
  const pwTimer = useRef(null);

  useEffect(() => {
    if (!resetToken) {
      setError(
        "Invalid or missing reset token. Please request a new password reset.",
      );
    }
  }, [resetToken]);

  useEffect(() => {
    if (!formData.password) {
      setPwPolicyStatus("idle");
      setPwPolicyErrors([]);
      return;
    }
    setPwPolicyStatus("checking");
    clearTimeout(pwTimer.current);

    pwTimer.current = setTimeout(async () => {
      try {
        const res = await api.post("/auth/password-policy-check", { password: formData.password });
        if (res.data?.is_valid) {
          setPwPolicyStatus("ok");
          setPwPolicyErrors([]);
        } else {
          setPwPolicyStatus("error");
          setPwPolicyErrors(res.data?.errors || ["Password does not meet requirements"]);
        }
      } catch (err) {
        setPwPolicyStatus("error");
        setPwPolicyErrors(["Could not verify password policy"]);
      }
    }, 600);
    return () => clearTimeout(pwTimer.current);
  }, [formData.password]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (pwPolicyStatus !== "ok") {
      setError("Password does not meet all requirements");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      await api.post("/auth/reset/reset-password", {
        resetToken,
        newPassword: formData.password,
      });
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Failed to reset password. Token may have expired."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <nav className="rg-nav">
        <span className="rg-nav-logo" onClick={() => navigate("/")}>
          <span className="rg-nav-logo-dot" /> OpenResume
        </span>
      </nav>

      <div className="rg-page">
        <div className="rg-card" style={{ maxWidth: 440 }}>
          <div className="rg-step-section">Security</div>
          <h1 className="rg-step-title" style={{ fontSize: 24, marginBottom: 12 }}>
            Set new password
          </h1>
          <p className="rg-step-sub" style={{ marginBottom: 32 }}>
            Choose a strong password to protect your account.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="rg-field">
              <label className="rg-label">New password</label>
              <div className="rg-input-wrap">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="rg-input"
                  placeholder="Create a password"
                  required
                />
              </div>
              
              {formData.password && (
                <div style={{ marginTop: "12px" }}>
                  <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "1fr 1fr", 
                    gap: "8px 16px",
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
                          fontSize: '12px',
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
              )}
            </div>

            <div className="rg-field">
              <label className="rg-label">Confirm password</label>
              <div className="rg-input-wrap">
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="rg-input"
                  placeholder="Confirm your password"
                  required
                />
              </div>
              {formData.confirmPassword && (
                <div style={{ marginTop: "6px", fontSize: "12px" }}>
                  {formData.password === formData.confirmPassword ? (
                    <span style={{ color: "#10b981", display: "flex", alignItems: "center", gap: "4px" }}>✓ Passwords match</span>
                  ) : (
                    <span style={{ color: "#ef4444", display: "flex", alignItems: "center", gap: "4px" }}>✗ Passwords don't match</span>
                  )}
                </div>
              )}
            </div>

            {error && (
              <div style={{ padding: "10px", background: "#fef2f2", color: "#ef4444", borderRadius: "8px", fontSize: "13px", textAlign: "center" }}>
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              className="rg-btn-next"
              style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}
              disabled={isLoading || !resetToken}
            >
              {isLoading ? "Updating..." : "Update password →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "32px", fontSize: "14px", color: "var(--gray)" }}>
            Remember your password?{" "}
            <a onClick={() => navigate("/login")} style={{ fontWeight: 600, color: "var(--charcoal)", cursor: "pointer" }}>
              Sign in
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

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

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: var(--sans); background: var(--white); color: var(--charcoal); }

  .rg-nav {
    position: sticky; top: 0; z-index: 99;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: rgba(34,42,53,0.06) 0px 1px 0px 0px;
    padding: 0 48px;
    height: 60px;
    display: flex; align-items: center;
  }
  .rg-nav-logo {
    font-size: 17px; font-weight: 600;
    color: var(--midnight);
    display: flex; align-items: center; gap: 8px;
    letter-spacing: -0.3px; cursor: pointer;
  }
  .rg-nav-logo-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--charcoal); }

  .rg-page {
    min-height: calc(100vh - 60px);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 40px 20px;
    background: var(--white);
  }

  .rg-card {
    width: 100%;
    max-width: 440px;
    background: #fff;
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-card);
    padding: 44px;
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

  .rg-step-section {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--gray);
    font-weight: 600;
    margin-bottom: 6px;
  }
  .rg-step-title {
    font-size: 28px;
    font-weight: 600;
    color: var(--charcoal);
    letter-spacing: -0.8px;
    line-height: 1.2;
  }
  .rg-step-sub {
    font-size: 14px;
    color: var(--gray);
    font-weight: 300;
    line-height: 1.6;
  }

  .rg-label {
    display: block; font-size: 13px; font-weight: 500;
    color: var(--midnight); margin-bottom: 6px;
  }
  .rg-input {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid var(--border);
    border-radius: var(--r);
    font-size: 14px;
    font-family: var(--sans);
    outline: none;
    transition: all .15s;
  }
  .rg-input:focus { border-color: var(--charcoal); box-shadow: 0 0 0 3px rgba(36,36,36,0.07); }

  .rg-btn-next {
    background: var(--charcoal);
    color: var(--white);
    border: none;
    border-radius: var(--r);
    padding: 11px 22px;
    font-size: 14px;
    font-weight: 600;
    font-family: var(--sans);
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; gap: 8px;
  }
  .rg-btn-next:hover:not(:disabled) { background: var(--midnight); transform: translateY(-1px); }
  .rg-btn-next:disabled { opacity: 0.5; cursor: not-allowed; }
`;

