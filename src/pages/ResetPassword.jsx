import React, { useState, useEffect } from "react";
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

  const [policyChecks, setPolicyChecks] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  useEffect(() => {
    if (!resetToken) {
      setError(
        "Invalid or missing reset token. Please request a new password reset.",
      );
    }
  }, [resetToken]);

  const checkPasswordPolicy = (pwd) => {
    setPolicyChecks({
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      number: /\d/.test(pwd),
      special: /[\W_]/.test(pwd),
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "password") {
      checkPasswordPolicy(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!Object.values(policyChecks).every((check) => check)) {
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

  if (isSuccess) {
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "380px",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <CheckCircle
            size={48}
            style={{ color: "#10b981", margin: "0 auto 1rem" }}
          />
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: 600,
              marginBottom: "0.5rem",
            }}
          >
            Password updated!
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
            Redirecting you to login...
          </p>
        </motion.div>
      </div>
    );
  }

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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-panel"
        style={{ width: "100%", maxWidth: "380px", padding: "2.5rem 2rem" }}
      >
        <h1
          style={{
            fontSize: "1.5rem",
            marginBottom: "0.5rem",
            fontWeight: 600,
          }}
        >
          Set new password
        </h1>
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "1.5rem",
            fontSize: "0.875rem",
          }}
        >
          Choose a strong password for your account
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <div>
            <label className="input-label" htmlFor="password">
              New password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              placeholder="Create a password"
              required
            />
            {formData.password && (
              <div
                style={{
                  marginTop: "0.75rem",
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                }}
              >
                <div
                  style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
                >
                  <span
                    style={{
                      color: policyChecks.length ? "#10b981" : "inherit",
                    }}
                  >
                    {policyChecks.length ? "✓" : "○"} 8+ chars
                  </span>
                  <span
                    style={{
                      color: policyChecks.uppercase ? "#10b981" : "inherit",
                    }}
                  >
                    {policyChecks.uppercase ? "✓" : "○"} Uppercase
                  </span>
                  <span
                    style={{
                      color: policyChecks.lowercase ? "#10b981" : "inherit",
                    }}
                  >
                    {policyChecks.lowercase ? "✓" : "○"} Lowercase
                  </span>
                  <span
                    style={{
                      color: policyChecks.number ? "#10b981" : "inherit",
                    }}
                  >
                    {policyChecks.number ? "✓" : "○"} Number
                  </span>
                  <span
                    style={{
                      color: policyChecks.special ? "#10b981" : "inherit",
                    }}
                  >
                    {policyChecks.special ? "✓" : "○"} Special
                  </span>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="input-label" htmlFor="confirmPassword">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="input-field"
              placeholder="Confirm your password"
              required
            />
            {formData.confirmPassword && (
              <div style={{ marginTop: "0.5rem", fontSize: "0.75rem" }}>
                {formData.password === formData.confirmPassword ? (
                  <span style={{ color: "#10b981" }}>✓ Passwords match</span>
                ) : (
                  <span style={{ color: "#ef4444" }}>
                    ✗ Passwords don't match
                  </span>
                )}
              </div>
            )}
            {error ? (
              <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#9b1c1c" }}>
                {error}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", marginTop: "0.5rem" }}
            disabled={isLoading || !resetToken}
          >
            {isLoading ? "Updating..." : "Update password"}
          </button>
        </form>

        <div
          className="text-center"
          style={{
            marginTop: "1.5rem",
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
          }}
        >
          Remember your password?{" "}
          <Link
            to="/login"
            style={{ fontWeight: 500, color: "var(--accent-primary)" }}
          >
            Sign in
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
