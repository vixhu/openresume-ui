import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Shield } from "lucide-react";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState("email"); // 'email' | 'otp' | 'success'
  const [otpCode, setOtpCode] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [tempToken, setTempToken] = useState("");

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/forgot-password", { email });
      if (response.data?.token) {
        setTempToken(response.data.token);
        setStep("otp");
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to send reset email"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/reset/verify-otp", {
        token: tempToken,
        otp: otpCode,
      });
      if (response.data?.resetToken) {
        setResetToken(response.data.resetToken);
        setStep("success");
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Invalid verification code"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/reset/resend-email-otp", {
        email,
      });
      if (response.data?.token) {
        setTempToken(response.data.token);
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to resend code"));
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (step === "success") {
      return (
        <div className="rg-success">
          <div className="ve-icon-circle success" style={{ width: 64, height: 64, marginBottom: 24 }}>
            <Shield size={32} />
          </div>
          <div className="rg-step-section">Verification</div>
          <h1 className="rg-step-title" style={{ fontSize: 24, marginBottom: 12 }}>
            Verification Complete
          </h1>
          <p className="rg-step-sub" style={{ marginBottom: 32 }}>
            You can now proceed to set a new password for your account.
          </p>
          <button 
            className="rg-btn-next" 
            style={{ width: "100%", justifyContent: "center" }}
            onClick={() => navigate(`/reset-password?token=${resetToken}`)}
          >
            Continue to Reset Password →
          </button>
        </div>
      );
    }

    if (step === "otp") {
      return (
        <>
          <div className="rg-step-section">Security</div>
          <h1 className="rg-step-title" style={{ fontSize: 24, marginBottom: 12 }}>
            Verify Your Email
          </h1>
          <p className="rg-step-sub" style={{ marginBottom: 24 }}>
            We've sent a 6-digit code to <br/>
            <strong style={{ color: "var(--charcoal)" }}>{email}</strong>
          </p>

          <form onSubmit={handleVerifyOTP} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="rg-field">
              <label className="rg-label">Verification Code</label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="rg-input"
                style={{ textAlign: "center", fontSize: "24px", letterSpacing: "8px", fontWeight: 600, height: "56px" }}
                placeholder="000000"
                maxLength={6}
                required
              />
              {error && <div style={{ color: "#ef4444", fontSize: "12px", marginTop: "8px" }}>⚠ {error}</div>}
            </div>

            <button 
              type="submit" 
              className="rg-btn-next" 
              style={{ width: "100%", justifyContent: "center" }}
              disabled={isLoading || otpCode.length !== 6}
            >
              {isLoading ? "Verifying..." : "Verify Code →"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px", fontSize: "14px", color: "var(--gray)" }}>
            Didn't receive the code?{" "}
            <button 
              onClick={handleResendOTP} 
              disabled={isLoading}
              style={{ background: "none", border: "none", fontWeight: 600, color: "var(--charcoal)", cursor: "pointer", textDecoration: "underline" }}
            >
              Resend
            </button>
          </div>

          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button 
              onClick={() => setStep("email")}
              style={{ background: "none", border: "none", fontSize: "13px", color: "var(--gray)", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", margin: "0 auto" }}
            >
              ← Back to email
            </button>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="rg-step-section">Recovery</div>
        <h1 className="rg-step-title" style={{ fontSize: 24, marginBottom: 12 }}>
          Forgot Password?
        </h1>
        <p className="rg-step-sub" style={{ marginBottom: 32 }}>
          No worries, enter your email and we'll send you a verification code to reset your password.
        </p>

        <form onSubmit={handleSubmitEmail} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="rg-field">
            <label className="rg-label">Email address</label>
            <div className="rg-input-wrap">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rg-input"
                placeholder="steve@apple.com"
                required
              />
            </div>
            {error && <div style={{ color: "#ef4444", fontSize: "12px", marginTop: "8px" }}>⚠ {error}</div>}
          </div>

          <button 
            type="submit" 
            className="rg-btn-next" 
            style={{ width: "100%", justifyContent: "center" }}
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Reset Code →"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "32px", fontSize: "14px", color: "var(--gray)" }}>
          <a onClick={() => navigate("/login")} style={{ fontWeight: 600, color: "var(--charcoal)", cursor: "pointer" }}>
            ← Back to login
          </a>
        </div>
      </>
    );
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
          {renderContent()}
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

  .ve-icon-circle {
    width: 56px;
    height: 56px;
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }
  .ve-icon-circle.success { background: #ecfdf5; color: #10b981; }
  
  .rg-success { text-align: center; }
`;

