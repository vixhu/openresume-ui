import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Shield, Send } from "lucide-react";
import api from "../api";
import { motion } from "framer-motion";
import { getApiErrorMessage } from "../utils/apiError";

export default function ForgotPassword() {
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

  // --- Success screen ---
  if (step === "success") {
    return (
      <div
        className="flex-center"
        style={{
          minHeight: "100vh",
          padding: "2rem",
          background: "var(--bg-secondary)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "450px",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "var(--gradient-glow)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.5rem",
            }}
          >
            <Shield size={32} color="white" />
          </motion.div>
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
            className="text-gradient"
          >
            Verification Complete
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
            You can now reset your password
          </p>
          <Link
            to={`/reset-password?token=${resetToken}`}
            className="btn-primary"
            style={{
              width: "100%",
              display: "inline-flex",
              textDecoration: "none",
            }}
          >
            Continue to Reset Password
          </Link>
        </motion.div>
      </div>
    );
  }

  // --- OTP verification screen ---
  if (step === "otp") {
    return (
      <div
        className="flex-center"
        style={{
          minHeight: "100vh",
          padding: "2rem",
          background: "var(--bg-secondary)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-panel"
          style={{ width: "100%", maxWidth: "450px", padding: "2.5rem" }}
        >
          <div className="text-center" style={{ marginBottom: "1.5rem" }}>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "var(--gradient-glow)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.5rem",
              }}
            >
              <Shield size={32} color="white" />
            </motion.div>
            <h1
              style={{
                fontSize: "2rem",
                marginBottom: "0.5rem",
                fontWeight: 700,
              }}
              className="text-gradient"
            >
              Verify Your Email
            </h1>
            <p
              style={{
                color: "var(--text-secondary)",
                marginBottom: "0.25rem",
              }}
            >
              We've sent a 6-digit code to
            </p>
            <p style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              {email}
            </p>
          </div>

          <form
            onSubmit={handleVerifyOTP}
            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            <div>
              <label className="input-label" htmlFor="otpCode">
                Verification Code
              </label>
              <input
                id="otpCode"
                type="text"
                value={otpCode}
                onChange={(e) =>
                  setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className="input-field"
                style={{
                  textAlign: "center",
                  fontSize: "1.5rem",
                  letterSpacing: "0.5rem",
                  fontWeight: 600,
                }}
                placeholder="000000"
                maxLength={6}
                required
              />
              {error ? (
                <div
                  style={{
                    marginTop: "0.5rem",
                    fontSize: "0.8rem",
                    color: "#9b1c1c",
                  }}
                >
                  {error}
                </div>
              ) : null}
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: "100%", marginTop: "0.5rem" }}
              disabled={isLoading || otpCode.length !== 6}
            >
              {isLoading ? "Verifying..." : "Verify Code"}
            </button>
          </form>

          <div
            className="text-center"
            style={{
              marginTop: "1.5rem",
              fontSize: "0.9rem",
              color: "var(--text-secondary)",
            }}
          >
            Didn't receive the code?{" "}
            <button
              onClick={handleResendOTP}
              disabled={isLoading}
              style={{
                background: "none",
                border: "none",
                color: "var(--accent-primary)",
                cursor: "pointer",
                textDecoration: "underline",
                fontFamily: "var(--font-family)",
                fontSize: "0.9rem",
              }}
            >
              Resend
            </button>
          </div>

          <div className="text-center" style={{ marginTop: "1rem" }}>
            <button
              onClick={() => setStep("email")}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                cursor: "pointer",
                fontFamily: "var(--font-family)",
                fontSize: "0.875rem",
                display: "flex",
                alignItems: "center",
                gap: "0.25rem",
                margin: "0 auto",
              }}
            >
              <ArrowLeft size={14} />
              Back to email
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // --- Email input screen ---
  return (
    <div
      className="flex-center"
      style={{
        minHeight: "100vh",
        padding: "2rem",
        background: "var(--bg-secondary)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel"
        style={{ width: "100%", maxWidth: "450px", padding: "2.5rem" }}
      >
        <div className="text-center" style={{ marginBottom: "1.5rem" }}>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "var(--gradient-glow)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.5rem",
            }}
          >
            <Mail size={32} color="white" />
          </motion.div>
          <h1
            style={{
              fontSize: "2rem",
              marginBottom: "0.5rem",
              fontWeight: 700,
            }}
            className="text-gradient"
          >
            Forgot Password?
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            No worries, we'll send you reset instructions
          </p>
        </div>

        <form
          onSubmit={handleSubmitEmail}
          style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
        >
          <div>
            <label className="input-label" htmlFor="email">
              Email
            </label>
            <div style={{ position: "relative" }}>
              <Mail
                size={18}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "1rem",
                  transform: "translateY(-50%)",
                  color: "var(--text-secondary)",
                }}
              />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                style={{ paddingLeft: "3rem" }}
                placeholder="steve@apple.com"
                required
              />
            </div>
            {error ? (
              <div
                style={{
                  marginTop: "0.5rem",
                  fontSize: "0.8rem",
                  color: "#9b1c1c",
                }}
              >
                {error}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", marginTop: "0.5rem" }}
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Reset Code"} <Send size={18} />
          </button>
        </form>

        <div
          className="text-center"
          style={{
            marginTop: "2rem",
            fontSize: "0.9rem",
            color: "var(--text-secondary)",
          }}
        >
          <Link
            to="/login"
            style={{
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.25rem",
            }}
          >
            <ArrowLeft size={16} />
            Back to login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
