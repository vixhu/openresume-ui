import { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import api from "../api";
import Topbar from "../components/Topbar/Topbar";
import ResumePreview from "../components/ResumePreview/ResumePreview";
import RightPanel from "../components/RightPanel/RightPanel";
import "./Dashboard.css";

function formatDate(dateStr) {
  if (!dateStr) return "Present";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

const MOCK_ANALYTICS = {
  weeklyViews: 142,
  uniqueVisitors: 89,
  avgTime: "2m 14s",
  downloads: 11,
};

const MOCK_VERSIONS = [
  { label: "Design lead — v4", date: "Today" },
  { label: "PM track — v3", date: "Mar 28" },
  { label: "Startup focus — v2", date: "Mar 12" },
];

const MOCK_ATS = {
  score: 86,
  label: "Good — a few improvements possible",
  tips: ["Add measurable impact to role #2", "Include a brief summary section"],
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useOutletContext() ?? {};
  const [isLive, setIsLive] = useState(true);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }

    api
      .get("/profiles")
      .then((r) => {
        const data = Array.isArray(r.data) ? r.data[0] : r.data;
        if (!data) return;
        const profile = data.resume || data;
        const u = profile.user || {};
        const firstName = u.firstName || u.firstname || u.first_name || "";
        const lastName = u.lastName || u.lastname || u.last_name || "";

        // Map your API shape → ResumePreview shape
        setResume({
          name: `${firstName} ${lastName}`.trim() || u.email || "Your Name",
          title: profile.experiences?.[0]?.jobRole ?? "",
          location: profile.experiences?.[0]?.location ?? "",
          contact: {
            email: u.email ?? "",
            linkedin: profile.profiles?.linkedin_url ?? "",
            url: "",
          },
          experience: (profile.experiences ?? []).map((exp) => ({
            role: exp.jobRole,
            company: exp.company,
            duration: `${formatDate(exp.fromDate)} – ${formatDate(exp.toDate)}`,
            bullets: exp.description ? [exp.description] : [],
          })),
          education: (profile.educations ?? []).map((edu) => ({
            degree: edu.stream ?? `Degree #${edu.degreeLevel}`,
            institution: `University #${edu.university}`,
            duration: `${formatDate(edu.fromDate)} – ${formatDate(edu.toDate)}`,
          })),
          skills: (profile.skills ?? []).map((s) => s.skillName || s),
        });
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate("/login");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <div className="dashboard-spinner" />
      </div>
    );
  }

  return (
    <>
      <Topbar
        resumeTitle="My resume"
        templateName="Minimal template"
        isLive={isLive}
        onLiveToggle={setIsLive}
      />
      <div className="dashboard-content">
        <ResumePreview resume={resume} />
        <RightPanel
          resume={resume}
          analytics={MOCK_ANALYTICS}
          versions={MOCK_VERSIONS}
          atsScore={MOCK_ATS}
        />
      </div>
    </>
  );
}
