import { Link } from "react-router-dom";
import {
  FileEdit,
  Mail,
  Github,
  Linkedin,
  Twitter,
  Globe,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  ScrollText,
  FolderKanban,
  Phone,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { useResume } from "../hooks/useResume";
import { useToggleVisibility } from "../hooks/useMutations";
import { formatResumeDate } from "../resumeData";
import "./Dashboard.css";

function SkeletonBlock({ width = "100%", height = "16px", className = "" }) {
  return (
    <div
      className={`skeleton-block ${className}`}
      style={{ width, height }}
    />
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

  const fullName = `${resume.user.firstName} ${resume.user.lastName}`.trim();
  const title = resume.experiences?.[0]?.jobRole || "";
  const location = resume.experiences?.[0]?.location || "";

  const socialLinks = [
    { icon: Mail, value: resume.user.email, href: `mailto:${resume.user.email}`, label: "Email" },
    { icon: Phone, value: resume.profiles.mobile, href: `tel:${resume.profiles.mobile}`, label: "Phone" },
    { icon: Github, value: resume.profiles.githubURL, href: resume.profiles.githubURL, label: "GitHub" },
    { icon: Linkedin, value: resume.profiles.linkedinURL, href: resume.profiles.linkedinURL, label: "LinkedIn" },
    { icon: Twitter, value: resume.profiles.twitterURL, href: resume.profiles.twitterURL, label: "Twitter" },
    { icon: Globe, value: resume.profiles.behanceURL, href: resume.profiles.behanceURL, label: "Behance" },
  ].filter((link) => link.value);

  return (
    <div className="dash-page">
      {/* Hero header */}
      <div className="dash-hero">
        <div className="dash-hero-inner">
          <div className="dash-hero-profile">
            <div className="dash-hero-top">
              <h1 className="dash-name">{fullName || "Your Name"}</h1>
              {title && <p className="dash-title">{title}</p>}
              {location && (
                <p className="dash-location">
                  <MapPin size={13} strokeWidth={1.6} />
                  {location}
                </p>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="dash-social-row">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href?.startsWith("mailto") || link.href?.startsWith("tel") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="dash-social-chip"
                  >
                    <link.icon size={13} strokeWidth={1.6} />
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="dash-hero-actions">
            <Link to="/dashboard/update" className="dash-edit-btn" id="edit-resume-btn">
              <FileEdit size={15} strokeWidth={1.8} />
              Edit Resume
            </Link>

            <div 
              className={`dash-status-wrap ${toggleVisibility.isPending ? "is-pending" : ""}`} 
              onClick={() => !toggleVisibility.isPending && toggleVisibility.mutate()} 
              style={{ cursor: toggleVisibility.isPending ? "wait" : "pointer", opacity: toggleVisibility.isPending ? 0.7 : 1 }}
            >
              <span className="dash-status-label">Profile Visibility</span>
              <div className={`dash-toggle-pill ${resume.isActive ? "is-live" : "is-offline"}`}>
                <div className="dash-toggle-knob"></div>
                <span className="dash-toggle-text">{resume.isActive ? "Live" : "Offline"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume sections */}
      <div className="dash-sections">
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
        {resume.skills.length > 0 && (
          <section className="dash-section" id="section-skills">
            <div className="dash-section-head">
              <Sparkles size={16} strokeWidth={1.6} />
              <h2>Skills</h2>
            </div>
            <div className="dash-skill-grid">
              {resume.skills.map((skill, i) => (
                <span key={skill.id || i} className="dash-skill-chip">
                  {skill.skillName}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {resume.experiences.length > 0 && (
          <section className="dash-section" id="section-experience">
            <div className="dash-section-head">
              <Briefcase size={16} strokeWidth={1.6} />
              <h2>Experience</h2>
            </div>
            <div className="dash-card-list">
              {resume.experiences.map((exp, i) => (
                <div key={exp.id || i} className="dash-card">
                  <div className="dash-card-top dash-card-top--experience">
                    <div>
                      <h3 className="dash-card-title">{exp.jobRole}</h3>
                      <p className="dash-card-subtitle">{exp.company}</p>
                    </div>
                    <div className="dash-card-meta">
                      <span className="dash-card-date">
                        {formatResumeDate(exp.fromDate)} — {formatResumeDate(exp.toDate)}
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
        {resume.projects.length > 0 && (
          <section className="dash-section" id="section-projects">
            <div className="dash-section-head">
              <FolderKanban size={16} strokeWidth={1.6} />
              <h2>Projects</h2>
            </div>
            <div className="dash-card-list">
              {resume.projects.map((proj, i) => (
                <div key={proj.id || i} className="dash-card">
                  <div className="dash-card-top">
                    <div>
                      <h3 className="dash-card-title">
                        {proj.projectName}
                        {proj.projectURL && (
                          <a
                            href={proj.projectURL}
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
                      {formatResumeDate(proj.fromDate)} — {formatResumeDate(proj.toDate)}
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
        {resume.educations.length > 0 && (
          <section className="dash-section" id="section-education">
            <div className="dash-section-head">
              <GraduationCap size={16} strokeWidth={1.6} />
              <h2>Education</h2>
            </div>
            <div className="dash-card-list">
              {resume.educations.map((edu, i) => {
                const degreeName =
                  typeof edu.degreeLevel === "object"
                    ? edu.degreeLevel?.name || "Degree"
                    : `${edu.degreeLevel || ""}`;
                const streamName =
                  typeof edu.stream === "object"
                    ? edu.stream?.name || "Stream"
                    : `${edu.stream || ""}`;
                const uniName =
                  typeof edu.university === "object"
                    ? edu.university?.name || "University"
                    : `${edu.university || ""}`;
                return (
                  <div key={edu.id || i} className="dash-card">
                    <div className="dash-card-top">
                      <div>
                        <h3 className="dash-card-title">{degreeName} — {streamName}</h3>
                        <p className="dash-card-subtitle">{uniName}</p>
                      </div>
                      <div className="dash-card-meta">
                        <span className="dash-card-date">
                          {formatResumeDate(edu.fromDate)} — {formatResumeDate(edu.toDate)}
                        </span>
                        {edu.cgpa && (
                          <span className="dash-card-cgpa">CGPA: {edu.cgpa}</span>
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
        {resume.achievements.length > 0 && (
          <section className="dash-section" id="section-achievements">
            <div className="dash-section-head">
              <Award size={16} strokeWidth={1.6} />
              <h2>Achievements</h2>
            </div>
            <div className="dash-card-list">
              {resume.achievements.map((ach, i) => (
                <div key={ach.id || i} className="dash-card dash-card--compact">
                  <div className="dash-card-top">
                    <h3 className="dash-card-title">{ach.achievementName}</h3>
                    {ach.date && (
                      <span className="dash-card-date">{formatResumeDate(ach.date)}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {resume.certifications.length > 0 && (
          <section className="dash-section" id="section-certifications">
            <div className="dash-section-head">
              <ScrollText size={16} strokeWidth={1.6} />
              <h2>Certifications</h2>
            </div>
            <div className="dash-card-list">
              {resume.certifications.map((cert, i) => (
                <div key={cert.id || i} className="dash-card dash-card--compact">
                  <div className="dash-card-top">
                    <div>
                      <h3 className="dash-card-title">
                        {cert.courseName}
                        {cert.certificateURL && (
                          <a
                            href={cert.certificateURL}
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
          resume.skills.length === 0 &&
          resume.experiences.length === 0 &&
          resume.projects.length === 0 &&
          resume.educations.length === 0 &&
          resume.achievements.length === 0 &&
          resume.certifications.length === 0 && (
            <div className="dash-empty-state">
              <Sparkles size={40} strokeWidth={1.2} />
              <h2>Your resume is empty</h2>
              <p>Get started by adding your details.</p>
              <Link to="/dashboard/update" className="dash-edit-btn">
                <FileEdit size={15} strokeWidth={1.8} />
                Edit Resume
              </Link>
            </div>
          )}
      </div>
    </div>
  );
}
