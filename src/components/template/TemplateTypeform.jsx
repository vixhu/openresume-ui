import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { formatResumeDate } from "../../resumeData";

export default function TemplateTypeform({ resume }) {
  const [imageError, setImageError] = useState(false);
  const fullName = `${resume.user.firstName} ${resume.user.lastName}`.trim();

  useEffect(() => {
    setImageError(false);
  }, [resume.user?.profile_image_url]);

  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  });

  const socialLinks = [
    {
      label: "Email",
      value: resume.user.email,
      href: `mailto:${resume.user.email}`,
    },
    {
      label: "LinkedIn",
      value: resume.profiles?.linkedinURL
        ? `/in/${resume.profiles.linkedinURL.split("/").filter(Boolean).pop()}`
        : null,
      href: resume.profiles?.linkedinURL,
    },
    {
      label: "GitHub",
      value: resume.profiles?.githubURL
        ? `@${resume.profiles.githubURL.split("/").filter(Boolean).pop()}`
        : null,
      href: resume.profiles?.githubURL,
    },
    {
      label: "X/Twitter",
      value: resume.profiles?.twitterURL
        ? `@${resume.profiles.twitterURL.split("/").filter(Boolean).pop()}`
        : null,
      href: resume.profiles?.twitterURL,
    },
    {
      label: "Behance",
      value: resume.profiles?.behanceURL
        ? `@${resume.profiles.behanceURL.split("/").filter(Boolean).pop()}`
        : null,
      href: resume.profiles?.behanceURL,
    },
    {
      label: "Mobile",
      value: resume.profiles?.mobile,
      href: `tel:${resume.profiles?.mobile}`,
    },
  ].filter((l) => l.href && l.value && !l.href.includes("undefined"));

  return (
    <div className="tf-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Geist+Mono:wght@400;500;700&display=swap');

        .tf-wrapper {
          --tf-bg: #ffffff;
          --tf-text: #121212;
          --tf-muted: #7e7e7e;
          --tf-border: #e8e8e8;
          --tf-border-soft: #e3e1e1;
          --tf-surface: #fafafa;
          background-color: var(--tf-bg);
          color: var(--tf-text);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
        }

        /* ── Header bar ── */
        .tf-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 16px;
          border-bottom: 0.5px dashed var(--tf-border);
        }
        .tf-header-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Geist Mono', monospace;
          font-size: 12px;
          color: var(--tf-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          line-height: 16px;
        }

        /* ── Container ── */
        .tf-main {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* ── Section blocks (dashed left/right/bottom borders) ── */
        .tf-block {
          width: 100%;
          max-width: 640px;
          border-left: 0.5px dashed var(--tf-border);
          border-right: 0.5px dashed var(--tf-border);
          border-bottom: 0.5px dashed var(--tf-border);
        }

        @media (max-width: 640px) {
          .tf-block {
            border-left: none;
            border-right: none;
          }
          .tf-header {
            padding: 16px;
          }
          .tf-intro {
            padding: 40px 16px;
          }
          .tf-name {
            font-size: 24px;
          }
          .tf-role {
            font-size: 18px;
          }
          .tf-entry-block, .tf-skills-block, .tf-about-block, .tf-lang-block, .tf-contact-block {
            padding: 24px 16px;
          }
        }

        /* ── Intro ── */
        .tf-intro {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          padding: 32px 16px;
        }
        .tf-avatar {
          width: 70px;
          height: 70px;
          border-radius: 10px;
          object-fit: cover;
          object-position: center top;
          flex-shrink: 0;
          filter: grayscale(1) contrast(1.05);
        }
        .tf-name {
          font-size: 28px;
          font-weight: 600;
          letter-spacing: -0.05em;
          line-height: 1.2em;
          color: var(--tf-text);
          margin: 0;
          text-align: center;
        }
        .tf-role {
          font-size: 20px;
          font-weight: 400;
          letter-spacing: -0.02em;
          color: var(--tf-muted);
          margin: 0;
          text-align: center;
          line-height: 1.2em;
        }

        /* ── Section title row ── */
        .tf-section-title {
          font-family: 'Geist Mono', monospace;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          color: var(--tf-text);
          line-height: 1.6em;
          margin-bottom: 16px;
          display: block;
        }

        /* ── About ── */
        .tf-about-block {
          display: flex;
          flex-direction: column;
          padding: 32px 16px;
        }
        .tf-about-text {
          font-size: 16px;
          font-weight: 400;
          line-height: 24px;
          letter-spacing: -0.01em;
          color: var(--tf-muted);
          margin: 0;
        }

        /* ── Experience / Education / Certifications ── */
        .tf-entry-block {
          display: flex;
          flex-direction: column;
          gap: 32px;
          padding: 32px 16px;
        }
        .tf-entry-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .tf-entry-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .tf-position-name {
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.02em;
          line-height: 24px;
          color: var(--tf-text);
          margin: 0;
        }
        .tf-meta-row {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }
        .tf-meta-text {
          font-family: 'Geist Mono', monospace;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: -0.02em;
          line-height: 24px;
          color: var(--tf-muted);
          text-transform: uppercase;
        }
        .tf-entry-desc {
          font-size: 16px;
          font-weight: 400;
          letter-spacing: -0.01em;
          line-height: 24px;
          color: var(--tf-muted);
          margin: 0;
          white-space: pre-line;
        }
        .tf-cgpa {
          font-family: 'Geist Mono', monospace;
          font-size: 12px;
          color: var(--tf-muted);
          margin-top: 12px;
          text-transform: uppercase;
        }
        .tf-entry-desc ul {
          margin: 0;
          padding-left: 1.25em;
        }
        .tf-entry-desc li {
          margin-bottom: 4px;
        }

        /* ── Cert link row ── */
        .tf-cert-link {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          text-decoration: none;
          color: inherit;
          cursor: pointer;
        }
        .tf-cert-arrow {
          flex-shrink: 0;
          color: var(--tf-muted);
          display: flex;
          align-items: center;
          transition: transform 0.2s ease;
        }
        .tf-cert-link:hover .tf-cert-arrow {
          transform: translate(2px, -2px);
        }

        /* ── Skills ── */
        .tf-skills-block {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding: 32px 16px;
        }
        .tf-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .tf-pill {
          border: 1px solid var(--tf-border-soft);
          background: var(--tf-surface);
          border-radius: 4px;
          padding: 6px 12px;
          font-size: 16px;
          font-weight: 400;
          letter-spacing: -0.01em;
          line-height: 24px;
          color: var(--tf-muted);
        }

        /* ── Languages / Achievements ── */
        .tf-lang-block {
          display: flex;
          flex-direction: column;
          padding: 32px 16px;
        }
        .tf-lang-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
        }
        .tf-lang-name {
          font-size: 16px;
          font-weight: 400;
          letter-spacing: -0.01em;
          line-height: 24px;
          color: var(--tf-text);
          margin: 0;
        }
        .tf-lang-level {
          font-size: 16px;
          font-weight: 400;
          letter-spacing: -0.01em;
          line-height: 24px;
          color: var(--tf-muted);
          margin: 0;
        }

        /* ── Contact ── */
        .tf-contact-block {
          display: flex;
          flex-direction: column;
          padding: 32px 16px;
        }
        .tf-contact-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
        }
        .tf-contact-label {
          font-size: 16px;
          font-weight: 400;
          letter-spacing: -0.01em;
          line-height: 24px;
          color: var(--tf-text);
        }
        .tf-contact-link {
          font-size: 16px;
          font-weight: 400;
          letter-spacing: -0.01em;
          line-height: 24px;
          color: var(--tf-muted);
          text-decoration: none;
          transition: color 0.15s ease;
        }
        .tf-contact-link:hover {
          color: var(--tf-text);
        }

        /* ── Remix CTA ── */
        .tf-cta-wrap {
          width: 100%;
          padding: 64px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          text-align: center;
        }
        .tf-footer-meta {
          font-family: 'Geist Mono', monospace;
          font-size: 12px;
          color: var(--tf-muted);
          line-height: 1.6;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .tf-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: var(--tf-text);
          color: #fff;
          text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 500;
          line-height: 1;
          padding: 8px 16px;
          border-radius: 6px;
          transition: opacity 0.15s ease;
        }
        .tf-cta-btn:hover {
          opacity: 0.9;
        }
        .tf-cta-star {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      {/* ── Header ── */}
      <header className="tf-header">
        <div className="tf-header-item">
          {resume.experiences?.[0]?.location || "Remote"}
        </div>
        <div className="tf-header-item">
          {currentTime}
        </div>
      </header>

      <main className="tf-main">
        {/* ── Intro ── */}
        <div className="tf-block">
          <div className="tf-intro">
            {resume.user?.profile_image_url && !imageError ? (
              <img
                src={resume.user.profile_image_url}
                alt={fullName}
                className="tf-avatar"
                crossOrigin="anonymous"
                onError={() => setImageError(true)}
              />
            ) : (
              <img
                src={`https://api.dicebear.com/9.x/croodles/svg?seed=${(resume.user.gender === 'M' ? 'male' : resume.user.gender === 'F' ? 'female' : 'neutral')}-${resume.user.username}`}
                alt="Profile Image"
                className="tf-avatar"
              />
            )}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: "100%" }}>
              <h1 className="tf-name">{fullName}</h1>
              <h2 className="tf-role">
                {resume.experiences?.[0]?.jobRole}
                {resume.experiences?.[0]?.company ? ` at ${resume.experiences[0].company}` : ""}
              </h2>
            </div>
          </div>
        </div>

        {/* ── About ── */}
        {resume.summary?.summary && (
          <div className="tf-block">
            <div className="tf-about-block">
              <span className="tf-section-title">About</span>
              <p className="tf-about-text">{resume.summary.summary}</p>
            </div>
          </div>
        )}

        {/* ── Experience ── */}
        {resume.experiences?.length > 0 && (
          <div className="tf-block">
            <div className="tf-entry-block">
              <span className="tf-section-title">Experience</span>
              {resume.experiences.map((exp, i) => (
                <div key={i} className="tf-entry-row">
                  <div className="tf-entry-content">
                    <p className="tf-position-name">{exp.jobRole}</p>
                    <div className="tf-meta-row">
                      <span className="tf-meta-text">{exp.company}</span>
                    </div>
                    <div className="tf-meta-row">
                      <span className="tf-meta-text">
                        {formatResumeDate(exp.fromDate)} — {formatResumeDate(exp.toDate)}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="tf-entry-desc" style={{ marginTop: 12 }}>{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Projects ── */}
        {resume.projects?.length > 0 && (
          <div className="tf-block">
            <div className="tf-entry-block">
              <span className="tf-section-title">Projects</span>
              {resume.projects.map((proj, i) => (
                <div key={i} className="tf-entry-row">
                  <div className="tf-entry-content">
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <p className="tf-position-name" style={{ flex: 1 }}>{proj.projectName}</p>
                      {(proj.projectUrl || proj.projectURL) && (
                        <a href={proj.projectUrl || proj.projectURL} target="_blank" rel="noopener noreferrer" className="tf-cert-arrow">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="rotate(45)">
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                          </svg>
                        </a>
                      )}
                    </div>
                    <div className="tf-meta-row">
                      <span className="tf-meta-text">
                        {formatResumeDate(proj.fromDate)} — {formatResumeDate(proj.toDate)}
                      </span>
                    </div>
                    {proj.description && (
                      <p className="tf-entry-desc" style={{ marginTop: 12 }}>{proj.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Education ── */}
        {resume.educations?.length > 0 && (
          <div className="tf-block">
            <div className="tf-entry-block">
              <span className="tf-section-title">Education</span>
              {resume.educations.map((edu, i) => {
                const degreeName = edu.degreeLevelName || (typeof edu.degreeLevel === "string" && edu.degreeLevel ? edu.degreeLevel : "Degree");
                const streamName = edu.streamName || (typeof edu.stream === "string" && edu.stream ? edu.stream : "Stream");
                const uniName = edu.universityName || (typeof edu.university === "string" && edu.university ? edu.university : "University");
                return (
                  <div key={i} className="tf-entry-row">
                    <div className="tf-entry-content">
                      <p className="tf-position-name">
                        {degreeName && streamName ? `${degreeName} — ${streamName}` : degreeName || streamName}
                      </p>
                      <div className="tf-meta-row">
                        <span className="tf-meta-text">{uniName}</span>
                      </div>
                      <div className="tf-meta-row">
                        <span className="tf-meta-text">
                          {formatResumeDate(edu.fromDate)} — {formatResumeDate(edu.toDate)}
                        </span>
                      </div>
                      {edu.cgpa && (
                        <p className="tf-cgpa">CGPA: {edu.cgpa}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── Achievements ── */}
        {resume.achievements?.length > 0 && (
          <div className="tf-block">
            <div className="tf-lang-block">
              <span className="tf-section-title">Achievements</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {resume.achievements.map((ach, i) => (
                  <div key={i} className="tf-lang-row" style={{ borderBottom: i < resume.achievements.length - 1 ? "0.5px dashed var(--tf-border)" : "none" }}>
                    <p className="tf-lang-name">{ach.achievementName}</p>
                    <p className="tf-lang-level">{formatResumeDate(ach.date)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Certifications ── */}
        {resume.certifications?.length > 0 && (
          <div className="tf-block">
            <div className="tf-entry-block">
              <span className="tf-section-title">Certifications</span>
              {resume.certifications.map((cert, i) => (
                <a
                  key={i}
                  href={cert.certificateUrl || cert.certificateURL || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tf-cert-link"
                >
                  <div className="tf-entry-content">
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <p className="tf-position-name" style={{ flex: 1 }}>{cert.courseName}</p>
                      <span className="tf-cert-arrow">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="rotate(45)">
                          <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                      </span>
                    </div>
                    <div className="tf-meta-row">
                      <span className="tf-meta-text">{cert.issuedBy}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* ── Skills / Stack ── */}
        {resume.skills?.length > 0 && (
          <div className="tf-block">
            <div className="tf-skills-block">
              <span className="tf-section-title">Skills</span>
              <div className="tf-pills">
                {resume.skills.map((skill, i) => (
                  <span key={i} className="tf-pill">{skill.skillName}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Languages ── */}
        {resume.languages?.length > 0 && (
          <div className="tf-block">
            <div className="tf-lang-block">
              <span className="tf-section-title">Languages</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {resume.languages.map((lang, i) => (
                  <div key={i} className="tf-lang-row" style={{ borderBottom: i < resume.languages.length - 1 ? "0.5px dashed var(--tf-border)" : "none" }}>
                    <p className="tf-lang-name">{lang.name}</p>
                    <p className="tf-lang-level">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Contact ── */}
        <div className="tf-block">
          <div className="tf-contact-block">
            <span className="tf-section-title">Contact</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {socialLinks.map((link, i) => (
                <div key={i} className="tf-contact-row" style={{ borderBottom: i < socialLinks.length - 1 ? "0.5px dashed var(--tf-border)" : "none" }}>
                  <span className="tf-contact-label">{link.label}</span>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="tf-contact-link">
                    {link.value}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Remix CTA ── */}
        <div className="tf-block" style={{ borderBottom: 'none' }}>
          <div className="tf-cta-wrap">
            <div className="tf-footer-meta">
              <div>© {new Date().getFullYear()} {fullName}</div>
              <div>Built with OpenResume</div>
            </div>

            <Link to="/register" className="tf-cta-btn">
              <span className="tf-cta-star">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 3-1.912 5.813L4.275 10.725l5.813 1.912L12 18.45l1.912-5.813 5.813-1.912-5.813-1.912z" fill="currentColor" stroke="none" />
                  <circle cx="18" cy="18" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </span>
              MAKE YOUR RESUME
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}