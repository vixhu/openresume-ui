// VerifyEmail.jsx
import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");

    if (token) {
      axios
        .get(`http://localhost:8000/auth/verify-email?token=${token}`)
        .then(() => {
          alert("Email verified successfully!");

          // ✅ redirect to login page
          navigate("/login");
        })
        .catch(() => {
          alert("Invalid or expired token");

          // optional: redirect even on failure
          navigate("/login");
        });
    } else {
      // no token case
      navigate("/login");
    }
  }, []);

  return <div>Verifying your email...</div>;
}
