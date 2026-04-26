import { Outlet, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../api";
import Sidebar from "../Sidebar/Sidebar";
import "./DashboardLayout.css";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const hasValidToken = token && token !== "undefined" && token !== "null";
    if (!hasValidToken) {
      navigate("/login");
      return;
    }

    api
      .get("/profiles/")
      .then((r) => {
        const data = Array.isArray(r.data) ? r.data[0] : r.data;
        if (!data) return;
        const profile = data.resume || data;
        const u = profile.user || {};
        const firstName = u.firstName || u.firstname || u.first_name || "";
        const lastName = u.lastName || u.lastname || u.last_name || "";
        setUser({
          name: `${firstName} ${lastName}`.trim() || u.email || "You",
          email: u.email || "",
          plan: "Pro plan",
        });
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar user={user} onLogout={handleLogout} />
      <div className="dashboard-body">
        <Outlet context={{ user, handleLogout }} />
      </div>
    </div>
  );
}
