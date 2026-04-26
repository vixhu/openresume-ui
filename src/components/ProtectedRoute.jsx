import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");
  const hasValidToken = token && token !== "undefined" && token !== "null";

  if (!hasValidToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
