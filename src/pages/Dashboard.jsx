import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileEdit,
  Briefcase,
  GraduationCap,
  Award,
  ScrollText,
  FolderKanban,
  ExternalLink,
  Sparkles,
  MapPin,
  Copy,
  Check,
} from "lucide-react";
import { useResume } from "../hooks/useResume";
import { useToggleVisibility } from "../hooks/useMutations";
import { formatResumeDate } from "../resumeData";
import TemplateLinkTree from "../components/template/TemplateLinkTree";
import TemplateTypeform from "../components/template/TemplateTypeform";
import TemplateInk from "../components/template/TemplateInk";
import "./Dashboard.css";

function SkeletonBlock({ width = "100%", height = "16px", className = "" }) {
  return (
    <div className={`skeleton-block ${className}`} style={{ width, height }} />
  );
}

function DashboardSkeleton() {
  return (
    <div className="dash-page">
      <div className="dash-hero">
        <div className="dash-hero-inner">
          <SkeletonBlock width="200px" height="32px" />
          <SkeletonBlock width="140px" height="16px" />
          <SkeletonBlock width="320px" height="14px" />
        </div>
      </div>
      <div className="dash-sections">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="dash-section">
            <SkeletonBlock width="120px" height="18px" />
            <SkeletonBlock width="100%" height="60px" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: resume, isLoading, error } = useResume();
  const toggleVisibility = useToggleVisibility();
  const [copied, setCopied] = useState(false);

  if (isLoading) return <DashboardSkeleton />;

  if (error || !resume) {
    return (
      <div className="dash-empty-state">
        <Sparkles size={40} strokeWidth={1.2} />
        <h2>Could not load your resume</h2>
        <p>{error?.message || "Please try again later."}</p>
      </div>
    );
  }

  const activeTemplate = Number(resume.templateId) || 1;
  const showLiveTemplate = activeTemplate === 1 || activeTemplate === 2 || activeTemplate === 3;

  const publicResume = {
    ...resume,
    skills: resume.skills.filter(i => i.isPublic),
    experiences: resume.experiences.filter(i => i.isPublic),
    projects: resume.projects.filter(i => i.isPublic),
    educations: resume.educations.filter(i => i.isPublic),
    achievements: resume.achievements.filter(i => i.isPublic),
    certifications: resume.certifications.filter(i => i.isPublic),
  };

  const liveTemplate =
    activeTemplate === 1 ? (
      <TemplateLinkTree resume={publicResume} />
    ) : activeTemplate === 2 ? (
      <TemplateTypeform resume={publicResume} />
    ) : activeTemplate === 3 ? (
      <TemplateInk resume={publicResume} />
    ) : null;

  const profileName =
    `${resume.user.firstName} ${resume.user.lastName}`.trim() ||
    resume.user.username ||
    "Your Name";
  const publicSlug = resume.user.username || "yourusername";
  const publicUrl = `beta.openresume.pro/${publicSlug}`;

  const handleCopyPublicUrl = async () => {
    if (!publicUrl) return;
    await navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="dash-page">
      {/* Hero header */}
      <div className="dash-hero">
        <div className="dash-hero-inner">
          <div className="dash-hero-profile">
            <h1 className="dash-name">{profileName}</h1>
            {/* <p className="dash-hero-subtitle">Your live profile and template preview</p> */}
            <div className="dash-public-url-card">
              <span className="dash-public-url-label">Public URL</span>
              <div className="dash-public-url-row">
                <span className="dash-public-url-text">{publicUrl}</span>
                <button
                  type="button"
                  className="dash-public-copy-btn"
                  onClick={handleCopyPublicUrl}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>

          <div className="dash-hero-actions">
            <div
              className={`dash-status-wrap ${toggleVisibility.isPending ? "is-pending" : ""}`}
              onClick={() =>
                !toggleVisibility.isPending && toggleVisibility.mutate()
              }
              style={{
                cursor: toggleVisibility.isPending ? "wait" : "pointer",
                opacity: toggleVisibility.isPending ? 0.7 : 1,
              }}
            >
              <span className="dash-status-label">Profile Visibility</span>
              <div
                className={`dash-toggle-pill ${resume.isActive ? "is-live" : "is-offline"}`}
              >
                <div className="dash-toggle-knob"></div>
                <span className="dash-toggle-text">
                  {resume.isActive ? "Live" : "Offline"}
                </span>
              </div>
            </div>

            <Link
              to="/resume/update"
              className="dash-edit-btn"
              id="edit-resume-btn"
            >
              <FileEdit size={15} strokeWidth={1.8} />
              Edit Resume
            </Link>
          </div>
        </div>
      </div>

      {/* Resume sections */}
      <div className="dash-sections">
        {showLiveTemplate ? (
          <section className="dash-section" id="section-live-template">
            <div className="dash-section-head">
              <Sparkles size={16} strokeWidth={1.6} />
              <h2>Live Preview</h2>
            </div>
            <div className="dash-live-template-scroll">{liveTemplate}</div>
          </section>
        ) : (
          <>
            {/* Summary */}
            {resume.summary.summary && (
              <section className="dash-section" id="section-summary">
                <div className="dash-section-head">
                  <Sparkles size={16} strokeWidth={1.6} />
                  <h2>Summary</h2>
                </div>
                <p className="dash-summary-text">{resume.summary.summary}</p>
              </section>
            )}

            {/* Skills */}
            {publicResume.skills.length > 0 && (
              <section className="dash-section" id="section-skills">
                <div className="dash-section-head">
                  <Sparkles size={16} strokeWidth={1.6} />
                  <h2>Skills</h2>
                </div>
                <div className="dash-skill-grid">
                  {publicResume.skills.map((skill, i) => (
                    <span key={skill.id || i} className="dash-skill-chip">
                      {skill.skillName}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Experience */}
            {publicResume.experiences.length > 0 && (
              <section className="dash-section" id="section-experience">
                <div className="dash-section-head">
                  <Briefcase size={16} strokeWidth={1.6} />
                  <h2>Experience</h2>
                </div>
                <div className="dash-card-list">
                  {publicResume.experiences.map((exp, i) => (
                    <div key={exp.id || i} className="dash-card">
                      <div className="dash-card-top dash-card-top--experience">
                        <div>
                          <h3 className="dash-card-title">{exp.jobRole}</h3>
                          <p className="dash-card-subtitle">{exp.company}</p>
                        </div>
                        <div className="dash-card-meta">
                          <span className="dash-card-date">
                            {formatResumeDate(exp.fromDate)} —{" "}
                            {formatResumeDate(exp.toDate)}
                          </span>
                          {exp.location && (
                            <span className="dash-card-location">
                              <MapPin size={11} strokeWidth={1.5} />
                              {exp.location}
                            </span>
                          )}
                        </div>
                      </div>
                      {exp.description && (
                        <p className="dash-card-desc">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {publicResume.projects.length > 0 && (
              <section className="dash-section" id="section-projects">
                <div className="dash-section-head">
                  <FolderKanban size={16} strokeWidth={1.6} />
                  <h2>Projects</h2>
                </div>
                <div className="dash-card-list">
                  {publicResume.projects.map((proj, i) => (
                    <div key={proj.id || i} className="dash-card">
                      <div className="dash-card-top">
                        <div>
                          <h3 className="dash-card-title">
                            {proj.projectName}
                            {(proj.projectUrl || proj.projectURL) && (
                              <a
                                href={proj.projectUrl || proj.projectURL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dash-card-link"
                              >
                                <ExternalLink size={12} strokeWidth={1.6} />
                              </a>
                            )}
                          </h3>
                        </div>
                        <span className="dash-card-date">
                          {formatResumeDate(proj.fromDate)} —{" "}
                          {formatResumeDate(proj.toDate)}
                        </span>
                      </div>
                      {proj.description && (
                        <p className="dash-card-desc">{proj.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {publicResume.educations.length > 0 && (
              <section className="dash-section" id="section-education">
                <div className="dash-section-head">
                  <GraduationCap size={16} strokeWidth={1.6} />
                  <h2>Education</h2>
                </div>
                <div className="dash-card-list">
                  {publicResume.educations.map((edu, i) => {
                    const degreeName =
                      typeof edu.degreeLevel === "object"
                        ? edu.degreeLevel?.name || "Degree"
                        : (typeof edu.degreeLevel === "string" ? edu.degreeLevel : (edu.degreeLevelName || "Degree"));
                    const streamName =
                      typeof edu.stream === "object"
                        ? edu.stream?.name || "Stream"
                        : (typeof edu.stream === "string" ? edu.stream : (edu.streamName || "Stream"));
                    const uniName =
                      typeof edu.university === "object"
                        ? edu.university?.name || "University"
                        : (typeof edu.university === "string" ? edu.university : (edu.universityName || "University"));
                    return (
                      <div key={edu.id || i} className="dash-card">
                        <div className="dash-card-top">
                          <div>
                            <h3 className="dash-card-title">
                              {degreeName} — {streamName}
                            </h3>
                            <p className="dash-card-subtitle">{uniName}</p>
                          </div>
                          <div className="dash-card-meta">
                            <span className="dash-card-date">
                              {formatResumeDate(edu.fromDate)} —{" "}
                              {formatResumeDate(edu.toDate)}
                            </span>
                            {edu.cgpa && (
                              <span className="dash-card-cgpa">
                                CGPA: {edu.cgpa}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Achievements */}
            {publicResume.achievements.length > 0 && (
              <section className="dash-section" id="section-achievements">
                <div className="dash-section-head">
                  <Award size={16} strokeWidth={1.6} />
                  <h2>Achievements</h2>
                </div>
                <div className="dash-card-list">
                  {publicResume.achievements.map((ach, i) => (
                    <div
                      key={ach.id || i}
                      className="dash-card dash-card--compact"
                    >
                      <div className="dash-card-top">
                        <h3 className="dash-card-title">
                          {ach.achievementName}
                        </h3>
                        {ach.date && (
                          <span className="dash-card-date">
                            {formatResumeDate(ach.date)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {publicResume.certifications.length > 0 && (
              <section className="dash-section" id="section-certifications">
                <div className="dash-section-head">
                  <ScrollText size={16} strokeWidth={1.6} />
                  <h2>Certifications</h2>
                </div>
                <div className="dash-card-list">
                  {publicResume.certifications.map((cert, i) => (
                    <div
                      key={cert.id || i}
                      className="dash-card dash-card--compact"
                    >
                      <div className="dash-card-top">
                        <div>
                          <h3 className="dash-card-title">
                            {cert.courseName}
                            {(cert.certificateUrl || cert.certificateURL) && (
                              <a
                                href={cert.certificateUrl || cert.certificateURL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dash-card-link"
                              >
                                <ExternalLink size={12} strokeWidth={1.6} />
                              </a>
                            )}
                          </h3>
                          <p className="dash-card-subtitle">{cert.issuedBy}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Empty state when resume has no content */}
            {!resume.summary.summary &&
              publicResume.skills.length === 0 &&
              publicResume.experiences.length === 0 &&
              publicResume.projects.length === 0 &&
              publicResume.educations.length === 0 &&
              publicResume.achievements.length === 0 &&
              publicResume.certifications.length === 0 && (
                <div className="dash-empty-state">
                  <Sparkles size={40} strokeWidth={1.2} />
                  <h2>Your resume is empty</h2>
                  <p>Get started by adding your details.</p>
                  <Link to="/resume/update" className="dash-edit-btn">
                    <FileEdit size={15} strokeWidth={1.8} />
                    Edit Resume
                  </Link>
                </div>
              )}
          </>
        )}
      </div>
    </div>
  );
}
