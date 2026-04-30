import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    const token = searchParams.get("token");

    if (token) {
      api
        .post(`/auth/verify-email`, null, {
          params: { token: token }
        })
        .then(() => {
          setStatus("success");
          setMessage("Email verified successfully. Redirecting to login...");
          setTimeout(() => navigate("/login"), 1800);
        })
        .catch((err) => {
          setStatus("error");
          setMessage(getApiErrorMessage(err, "Invalid or expired token"));
        });
    } else {
      setStatus("error");
      setMessage("This link appears to be invalid. Please check your email for the correct verification link.");
    }
  }, [navigate, searchParams]);

  return (
    <>
      <style>{styles}</style>
      <div className="rg-nav">
        <div className="rg-nav-logo" onClick={() => navigate("/")}>
          <div className="rg-nav-logo-dot" />
          OpenResume
        </div>
      </div>

      <div className="rg-page">
        <div className="rg-card" style={{ maxWidth: 440 }}>
          <div className="rg-success">
            <div className={`ve-icon-circle ${status}`}>
              {status === "loading" && <div className="ve-spinner" />}
              {status === "success" && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
              {status === "error" && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              )}
            </div>

            <div className="rg-step-section">
              {status === "loading" ? "Verification" : "Account Status"}
            </div>
            <div className="rg-step-title" style={{ fontSize: 24, marginBottom: 12 }}>
              {status === "loading" && "Verifying email..."}
              {status === "success" && "Email verified!"}
              {status === "error" && "Verification failed"}
            </div>

            <p className="rg-step-sub" style={{ marginBottom: 32 }}>
              {message}
            </p>

            {status !== "loading" && (
              <button 
                className="rg-btn-next" 
                style={{ margin: "0 auto", padding: "12px 28px" }}
                onClick={() => navigate("/login")}
              >
                {status === "success" ? "Continue to Login" : "Back to Login"}
              </button>
            )}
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

  body {
    font-family: var(--sans);
    background: var(--white);
    color: var(--charcoal);
  }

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
    max-width: 560px;
    background: #fff;
    border-radius: var(--r-lg);
    box-shadow: var(--shadow-card);
    padding: 44px;
    position: relative;
    overflow: hidden;
    text-align: center;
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

  .ve-icon-circle {
    width: 56px;
    height: 56px;
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }
  .ve-icon-circle.loading { background: var(--light-gray); color: var(--gray); }
  .ve-icon-circle.success { background: #ecfdf5; color: #10b981; }
  .ve-icon-circle.error { background: #fef2f2; color: #ef4444; }

  .rg-btn-next {
    background: var(--charcoal);
    color: var(--white);
    border: none;
    border-radius: var(--r);
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 500;
    font-family: var(--sans);
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; gap: 8px;
  }
  .rg-btn-next:hover { background: var(--midnight); transform: translateY(-1px); }

  @keyframes ve-spin {
    to { transform: rotate(360deg); }
  }
  .ve-spinner {
    width: 20px;
    height: 20px;
    border: 2px solid rgba(0,0,0,0.1);
    border-top-color: var(--charcoal);
    border-radius: 50%;
    animation: ve-spin 0.8s linear infinite;
  }
`;
