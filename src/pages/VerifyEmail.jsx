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
      setMessage("Missing verification token.");
    }
  }, [navigate, searchParams]);

  return (
    <div className="flex-center" style={{ minHeight: "100vh", padding: "2rem" }}>
      <div
        className="glass-panel"
        style={{ width: "100%", maxWidth: "420px", padding: "2rem", textAlign: "center" }}
      >
        <h1 style={{ fontSize: "1.4rem", marginBottom: "0.75rem" }}>
          {status === "loading" ? "Verifying email" : status === "success" ? "Verified" : "Verification failed"}
        </h1>
        <div className={status === "error" ? "error-box" : "success-box"}>{message}</div>
      </div>
    </div>
  );
}
