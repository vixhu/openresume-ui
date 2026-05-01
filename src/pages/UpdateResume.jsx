import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useResume } from "../hooks/useResume";
import SummarySection from "../components/resume/SummarySection";
import ProfileSection from "../components/resume/ProfileSection";
import SkillsSection from "../components/resume/SkillsSection";
import ExperienceSection from "../components/resume/ExperienceSection";
import ProjectsSection from "../components/resume/ProjectsSection";
import EducationSection from "../components/resume/EducationSection";
import AchievementsSection from "../components/resume/AchievementsSection";
import CertificationsSection from "../components/resume/CertificationsSection";
import "./UpdateResume.css";

function SkeletonCard() {
  return (
    <div className="update-card">
      <div className="skeleton-block" style={{ width: "120px", height: "18px" }} />
      <div className="skeleton-block" style={{ width: "100%", height: "42px", marginTop: "12px" }} />
      <div className="skeleton-block" style={{ width: "60%", height: "14px", marginTop: "8px" }} />
    </div>
  );
}

export default function UpdateResume() {
  const { data: resume, isLoading, error } = useResume();
  const [globalAdding, setGlobalAdding] = useState(false);

  if (isLoading) {
    return (
      <div className="update-resume-page">
        <div className="update-resume-content">
          <div className="update-header">
            <div>
              <div className="skeleton-block" style={{ width: "180px", height: "24px" }} />
              <div className="skeleton-block" style={{ width: "260px", height: "14px", marginTop: "8px" }} />
            </div>
          </div>
          <div className="update-grid">
            {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
          </div>
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="update-spinner-wrap">
        <div className="update-error-state">
          <Sparkles size={36} strokeWidth={1.2} />
          <h2>Could not load resume</h2>
          <p>{error?.message || "Please try again later."}</p>
          <Link to="/dashboard" className="btn-primary" style={{ marginTop: 12 }}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const fullName = `${resume.user.firstName} ${resume.user.lastName}`.trim();

  return (
    <div className="update-resume-page">
      <div className="update-resume-content">
        <div className="update-header">
          <div>
            <Link to="/dashboard" className="update-back-link">
              <ArrowLeft size={14} strokeWidth={1.8} />
              Back to preview
            </Link>
            <h1 className="update-title">{fullName ? `Editing ${fullName}'s Resume` : "Update Resume"}</h1>
            <p className="update-subtitle">
              Make changes to each section independently. Changes are saved per-section.
            </p>
          </div>
        </div>

        <div className="update-grid">
          <SummarySection summary={resume.summary} userId={resume.user?.id} />
          <ProfileSection
            profiles={resume.profiles}
            userId={resume.user?.id}
          />
          <SkillsSection skills={resume.skills} userId={resume.user?.id} />
          <ExperienceSection
            experiences={resume.experiences}
            userId={resume.user?.id}
            isAddingAny={globalAdding}
            setIsAddingAny={setGlobalAdding}
          />
          <ProjectsSection
            projects={resume.projects}
            userId={resume.user?.id}
            isAddingAny={globalAdding}
            setIsAddingAny={setGlobalAdding}
          />
          <EducationSection
            educations={resume.educations}
            userId={resume.user?.id}
            isAddingAny={globalAdding}
            setIsAddingAny={setGlobalAdding}
          />
          <AchievementsSection
            achievements={resume.achievements}
            userId={resume.user?.id}
            isAddingAny={globalAdding}
            setIsAddingAny={setGlobalAdding}
          />
          <CertificationsSection
            certifications={resume.certifications}
            userId={resume.user?.id}
            isAddingAny={globalAdding}
            setIsAddingAny={setGlobalAdding}
          />
        </div>

      </div>
    </div>
  );
}
