import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Sparkles, MapPin } from "lucide-react";
import { formatResumeDate } from "../../resumeData";

export default function TemplateInk({ resume }) {
  const [imageError, setImageError] = useState(false);
  const fullName = `${resume.user.firstName} ${resume.user.lastName}`.trim().toLowerCase();
  
  useEffect(() => {
    setImageError(false);
  }, [resume.user?.profile_image_url]);

  const socialLinks = [
    { label: "github", href: resume.profiles?.githubURL },
    { label: "linkedin", href: resume.profiles?.linkedinURL },
    { label: "twitter", href: resume.profiles?.twitterURL },
    { label: "behance", href: resume.profiles?.behanceURL },
    { label: "email", href: resume.user?.email ? `mailto:${resume.user.email}` : null },
  ].filter(link => link.href);

  return (
    <div className="ink-theme">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        .ink-theme {
          --ink-bg: #ffffff;
          --ink-text: #1a1a1a;
          --ink-muted: #888;
          --ink-divider: #e8e8e8;
          --font-body: 'Inter', sans-serif;
          
          background: var(--ink-bg);
          color: var(--ink-text);
          font-family: var(--font-body);
          font-weight: 500;
          line-height: 1.75;
          min-height: 100vh;
          padding: clamp(32px, 8vw, 60px) clamp(20px, 6vw, 40px) clamp(60px, 12vw, 100px);
          font-size: 18px;
        }

        .ink-container {
          max-width: 660px;
          margin: 0 auto;
          width: 100%;
        }

        .ink-avatar {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 20px;
          font-size: 28px;
          color: #1a1a1a;
          letter-spacing: -1px;
        }

        .ink-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ink-h1 {
          font-weight: 800;
          font-size: clamp(1.8rem, 8vw, 2.2rem);
          letter-spacing: -0.05em;
          margin-bottom: 40px;
          color: var(--ink-text);
          text-transform: lowercase;
        }

        .ink-section {
          margin-bottom: 48px;
        }

        .ink-h2 {
          font-weight: 700;
          font-size: 1.2rem;
          letter-spacing: -0.02em;
          margin-bottom: 18px;
          color: var(--ink-text);
          text-transform: lowercase;
        }

        .ink-bio {
          color: var(--ink-muted);
          font-size: 1.1rem;
          font-weight: 500;
          margin-bottom: 24px;
          text-transform: lowercase;
        }

        .ink-timeline {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ink-timeline-item {
          display: grid;
          grid-template-columns: auto 20px 1fr;
          gap: 0 8px;
          align-items: start;
        }

        .ink-year {
          font-size: 1rem;
          font-weight: 600;
          color: var(--ink-muted);
          padding-top: 2px;
          letter-spacing: 0.02em;
          text-transform: lowercase;
        }

        .ink-active-status {
          color: #1db954 !important;
          font-size: 0.85rem;
          text-transform: lowercase;
          display: flex;
          align-items: center;
        }

        .ink-active-status::before {
          content: "";
          display: inline-block;
          width: 6px;
          height: 6px;
          background: #1db954;
          border-radius: 50%;
          margin-right: 6px;
          animation: ink-pulse 1.5s ease-in-out infinite;
        }

        @keyframes ink-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .ink-dash {
          color: var(--ink-muted);
          padding-top: 2px;
          font-weight: 600;
        }

        .ink-text {
          font-size: 1rem;
          font-weight: 500;
          color: var(--ink-text);
          line-height: 1.7;
          text-transform: lowercase;
        }

        .ink-text a {
          color: #0066cc;
          font-weight: 600;
          text-decoration: none;
        }

        .ink-text a:hover {
          text-decoration: underline;
        }

        .ink-skills-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ink-skill-tag {
          font-size: 0.95rem;
          font-weight: 600;
          padding: 5px 13px;
          border: 1px solid var(--ink-divider);
          border-radius: 2px;
          color: var(--ink-text);
          letter-spacing: 0.02em;
          text-transform: lowercase;
        }

        .ink-awards-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ink-award-item {
          font-size: 1rem;
          font-weight: 500;
          color: var(--ink-text);
          display: flex;
          align-items: baseline;
          gap: 8px;
          text-transform: lowercase;
        }

        .ink-award-item::before {
          content: "·";
          color: var(--ink-muted);
          flex-shrink: 0;
        }

        .ink-contact-links {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ink-contact-links a {
          font-size: 1rem;
          font-weight: 600;
          color: #0066cc;
          text-decoration: none;
          display: inline-block;
          text-transform: lowercase;
        }

        .ink-contact-links a:hover {
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .ink-hr {
          border: none;
          border-top: 1px solid var(--ink-divider);
          margin: 40px 0;
        }

        .ink-footer {
          margin-top: 140px;
          padding: 40px 0;
          border-top: 1.5px solid var(--ink-text);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .ink-footer-meta {
          font-size: 10px;
          color: var(--ink-muted);
          text-transform: lowercase;
          letter-spacing: 0.05em;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }


        .ink-cta-btn {
          color: var(--ink-text);
          text-decoration: none;
          font-weight: 700;
          font-size: 11px;
          text-transform: lowercase;
          letter-spacing: -0.01em;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
          padding: 6px 16px;
          background: #f4f4f4;
          border-radius: 4px;
        }

        .ink-cta-btn:hover {
          background: var(--ink-text);
          color: #fff;
          transform: translateY(-2px);
        }

        .ink-cta-btn::before {
          content: "$";
          opacity: 0.5;
          margin-right: 2px;
        }

        /* Animations */
        @keyframes inkFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ink-container > * {
          animation: inkFadeUp 0.5s ease both;
        }

        @media (max-width: 600px) {
          .ink-theme { font-size: 17px; padding: 36px 22px 80px; }
          .ink-h1 { font-size: 2rem; margin-bottom: 28px; }
          .ink-h2 { font-size: 1.1rem; }
        }
      `}</style>

      <div className="ink-container">
        {/* Avatar & Name */}
        <div className="ink-avatar">
          {resume.user.profile_image_url && !imageError ? (
            <img 
              src={resume.user.profile_image_url} 
              alt={fullName} 
              crossOrigin="anonymous"
              onError={() => setImageError(true)}
            />
          ) : (
            fullName[0] || "u"
          )}
        </div>
        <h1 className="ink-h1">{fullName}</h1>

        {/* About */}
        <section className="ink-section">
          <h2 className="ink-h2">about me</h2>
          {resume.summary.summary && <p className="ink-bio">{resume.summary.summary.toLowerCase()}</p>}

          <div className="ink-timeline">
            {resume.experiences.map((exp, i) => (
              <div key={i} className="ink-timeline-item">
                <span className={`ink-year ${!exp.toDate ? 'ink-active-status' : ''}`}>
                  {!exp.toDate ? 'active' : new Date(exp.fromDate).getFullYear()}
                </span>
                <span className="ink-dash">-</span>
                <span className="ink-text">
                  {exp.jobRole.toLowerCase()} at {exp.company.toLowerCase()}
                </span>
              </div>
            ))}
          </div>
        </section>

        <hr className="ink-hr" />

        {/* Education */}
        {resume.educations.length > 0 && (
          <section className="ink-section">
            <h2 className="ink-h2">education</h2>
            <div className="ink-timeline">
              {resume.educations.map((edu, i) => {
                const degreeName = edu.degreeLevelName || (typeof edu.degreeLevel === "string" ? edu.degreeLevel : "Degree");
                const streamName = edu.streamName || (typeof edu.stream === "string" ? edu.stream : "Stream");
                const uniName = edu.universityName || (typeof edu.university === "string" ? edu.university : "University");
                return (
                  <div key={i} className="ink-timeline-item">
                    <span className="ink-year">
                      {edu.toDate ? new Date(edu.toDate).getFullYear() : 'present'}
                    </span>
                    <span className="ink-dash">-</span>
                    <span className="ink-text">
                      {degreeName.toLowerCase()} in {streamName.toLowerCase()} at {uniName.toLowerCase()}
                      {edu.cgpa && <span style={{ color: 'var(--ink-muted)', marginLeft: '8px' }}>· cgpa: {edu.cgpa}</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <hr className="ink-hr" />

        {/* Skills */}
        {resume.skills.length > 0 && (
          <section className="ink-section">
            <h2 className="ink-h2">skills</h2>
            <div className="ink-skills-grid">
              {resume.skills.map((skill, i) => (
                <span key={i} className="ink-skill-tag">{skill.skillName.toLowerCase()}</span>
              ))}
            </div>
          </section>
        )}

        {resume.skills.length > 0 && <hr className="ink-hr" />}

        {/* Projects */}
        {resume.projects.length > 0 && (
          <section className="ink-section">
            <h2 className="ink-h2">projects</h2>
            <div className="ink-timeline">
              {resume.projects.map((proj, i) => (
                <div key={i} className="ink-timeline-item">
                  <span className={`ink-year ${!proj.toDate ? 'ink-active-status' : ''}`}>
                    {!proj.toDate ? 'active' : new Date(proj.fromDate).getFullYear()}
                  </span>
                  <span className="ink-dash">-</span>
                  <span className="ink-text">
                    {proj.projectUrl || proj.projectURL ? (
                      <a href={proj.projectUrl || proj.projectURL} target="_blank" rel="noopener noreferrer">
                        {proj.projectName.toLowerCase()}
                      </a>
                    ) : (
                      proj.projectName.toLowerCase()
                    )}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {resume.projects.length > 0 && <hr className="ink-hr" />}

        {/* Awards */}
        {resume.achievements.length > 0 && (
          <section className="ink-section">
            <h2 className="ink-h2">awards & achievements</h2>
            <div className="ink-awards-list">
              {resume.achievements.map((ach, i) => (
                <div key={i} className="ink-award-item">{ach.achievementName.toLowerCase()}</div>
              ))}
            </div>
          </section>
        )}

        {resume.achievements.length > 0 && <hr className="ink-hr" />}

        {/* Certifications */}
        {resume.certifications.length > 0 && (
          <section className="ink-section">
            <h2 className="ink-h2">certifications</h2>
            <div className="ink-awards-list">
              {resume.certifications.map((cert, i) => (
                <div key={i} className="ink-award-item">
                  {cert.certificateUrl || cert.certificateURL ? (
                    <a href={cert.certificateUrl || cert.certificateURL} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
                      {cert.courseName.toLowerCase()}
                    </a>
                  ) : (
                    cert.courseName.toLowerCase()
                  )}
                  <span style={{ color: 'var(--ink-muted)' }}>· {cert.issuedBy.toLowerCase()}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {resume.certifications.length > 0 && <hr className="ink-hr" />}

        {/* Contact */}
        <section className="ink-section">
          <h2 className="ink-h2">contact</h2>
          <div className="ink-contact-links">
            {socialLinks.map((link, i) => (
              <a key={i} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </section>

        <footer className="ink-footer">
          <div className="ink-footer-meta">
            <span>&copy; {new Date().getFullYear()} {fullName}</span>
            <span>built with openresume</span>
          </div>
          <Link to="/register" className="ink-cta-btn">
            make your own
          </Link>
        </footer>
      </div>
    </div>
  );
}
