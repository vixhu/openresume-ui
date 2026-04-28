import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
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
  ChevronLeft,
} from "lucide-react";
import { fetchPublicResume } from "../api/resumeApi";
import { formatResumeDate, normalizeResumeData } from "../resumeData";
import TemplateLinkTree from "../components/template/TemplateLinkTree";
import TemplateTypeform from "../components/template/TemplateTypeform";
import "./Dashboard.css";

const AVATAR_STYLES = [
  "adventurer", "avataaars", "big-ears", "big-smile", "croodles",
  "dylan", "fun-emoji", "lorelei", "micah", "miniavs",
  "notionists", "open-peeps", "personas", "pixel-art", "thumbs",
];

function RotatingAvatar() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1200);
    return () => clearInterval(interval);
  }, []);

  const style = AVATAR_STYLES[tick % AVATAR_STYLES.length];
  const seed = `notfound-${tick}`;

  return (
    <div
      style={{
        width: 160, height: 160, borderRadius: 16,
        background: "rgba(0,0,0,0.02)", border: "1.5px solid rgba(0,0,0,0.08)",
        display: "grid", placeItems: "center", padding: 16, marginBottom: 28,
        overflow: "hidden",
      }}
    >
      <img
        key={tick}
        src={`https://api.dicebear.com/9.x/${style}/svg?seed=${seed}`}
        alt="avatar"
        style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 8 }}
      />
    </div>
  );
}

export default function PublicProfile({ forceTemplate }) {
  const { username } = useParams();

  const {
    data: resume,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["public-resume", username],
    queryFn: async () => {
      const raw = await fetchPublicResume(username);
      return normalizeResumeData(raw);
    },
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="dash-page">
        <div className="dash-hero">
          <div className="dash-hero-inner" style={{ justifyContent: "center", textAlign: "center" }}>
            <div>
              <div className="rg-spinner" style={{ margin: "0 auto 20px", width: "40px", height: "40px" }}></div>
              <p style={{ color: "var(--gray)", fontSize: "14px" }}>Loading {username}'s profile...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    const isInactive = error.response?.status === 403;
    return (
      <div className="dash-empty-state" style={{ minHeight: "100vh", background: "var(--white)" }}>
        <RotatingAvatar />
        <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "16px", color: "var(--charcoal)" }}>
          {isInactive ? "[ Profile is currently offline ]" : "[ Profile not found ]"}
        </h2>
        <p style={{ maxWidth: "420px", margin: "0 auto 32px", color: "var(--gray)", lineHeight: "1.6" }}>
          {isInactive
            ? "The user has temporarily deactivated their public profile. Please check back later or contact them directly."
            : `We couldn't find a profile for "${username}". The link might be broken or the user may have changed their username.`}
        </p>
        <Link to="/" className="dash-edit-btn" style={{ padding: "12px 32px" }}>
          <ChevronLeft size={16} />
          Back to OpenResume
        </Link>
      </div>
    );
  }

  const activeTemplate = forceTemplate ?? resume.templateId;

  if (activeTemplate === 1) {
    return <TemplateLinkTree resume={resume} />;
  }

  if (activeTemplate === 2) {
    return <TemplateTypeform resume={resume} />;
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
    <div className="dash-page public-view">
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
        </div>
      </div>

      {/* Resume sections */}
      <div className="dash-sections">
        {/* Summary */}
        {resume.summary.summary && (
          <section className="dash-section" id="section-summary">
            <div className="dash-section-head">
              <Sparkles size={16} strokeWidth={1.6} />
              <h2>Professional Summary</h2>
            </div>
            <p className="dash-summary-text">{resume.summary.summary}</p>
          </section>
        )}

        {/* Skills */}
        {resume.skills.length > 0 && (
          <section className="dash-section" id="section-skills">
            <div className="dash-section-head">
              <Sparkles size={16} strokeWidth={1.6} />
              <h2>Expertise & Skills</h2>
            </div>
            <div className="dash-skill-grid">
              {resume.skills.map((skill, i) => (
                <span key={i} className="dash-skill-chip">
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
              <h2>Work Experience</h2>
            </div>
            <div className="dash-card-list">
              {resume.experiences.map((exp, i) => (
                <div key={i} className="dash-card">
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
              <h2>Key Projects</h2>
            </div>
            <div className="dash-card-list">
              {resume.projects.map((proj, i) => (
                <div key={i} className="dash-card">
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
                  <div key={i} className="dash-card">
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
                <div key={i} className="dash-card dash-card--compact">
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
                <div key={i} className="dash-card dash-card--compact">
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
      </div>

      {/* Modern Responsive Footer */}
      <footer className="public-footer">
        <div className="public-footer-inner">
          <div className="public-footer-brand-wrap">
            <div className="lp-nav-logo" style={{ cursor: "default" }}>
              <span className="lp-nav-logo-dot" />
              OpenResume
            </div>
            <p className="public-footer-tagline">
              The smartest way to build a professional resume for free.
            </p>
          </div>

          <Link to="/register" className="public-footer-cta">
            <Sparkles size={14} />
            Build your own
          </Link>

          <div className="public-footer-bottom-links">
            <span>© {new Date().getFullYear()}</span>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
