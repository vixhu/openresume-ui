import { useNavigate } from "react-router-dom";
import "./ResumePreview.css";

export default function ResumePreview({ resume }) {
  const navigate = useNavigate();

  if (!resume) return <div className="preview-empty">No resume data yet.</div>;

  const {
    name,
    title,
    location,
    contact,
    summary,
    experience,
    education,
    skills,
    projects,
    achievements,
    certifications,
  } = resume;

  return (
    <div className="preview-wrap">
      {/* Toolbar */}
      <div className="preview-toolbar">
        <span className="preview-label">Live preview</span>
        <div className="preview-actions">
          <button className="preview-btn" onClick={() => navigate("/curate")}>
            Change template
          </button>
          <button
            className="preview-btn preview-btn--primary"
            onClick={() => window.print()}
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Resume */}
      <div className="resume-sheet">
        {/* Header */}
        <div className="resume-header">
          <div>
            <h1 className="resume-name">{name}</h1>
            <p className="resume-subtitle">
              {title}
              {location ? ` · ${location}` : ""}
            </p>
          </div>

          {contact && (
            <div className="resume-contact">
              {contact.email && <span>{contact.email}</span>}
              {contact.linkedin && <span>{contact.linkedin}</span>}
              {contact.url && <span>{contact.url}</span>}
            </div>
          )}
        </div>

        {/* Summary */}
        {summary ? (
          <section className="resume-section">
            <h2 className="section-title">Summary</h2>
            <ul className="entry-bullets">
              <li>{summary}</li>
            </ul>
          </section>
        ) : null}

        {/* Experience */}
        {experience?.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Experience</h2>
            {experience.map((exp, i) => (
              <div key={i} className="entry">
                <div className="entry-row">
                  <div>
                    <p className="entry-role">{exp.role}</p>
                    <p className="entry-company">{exp.company}</p>
                  </div>
                  <span className="entry-date">{exp.duration}</span>
                </div>

                {exp.bullets?.length > 0 && (
                  <ul className="entry-bullets">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects?.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Projects</h2>
            {projects.map((proj, i) => (
              <div key={i} className="entry">
                <div className="entry-row">
                  <div>
                    <p className="entry-role">{proj.projectName}</p>
                    {proj.projectUrl && (
                      <p className="entry-company">{proj.projectUrl}</p>
                    )}
                  </div>
                  {proj.duration && (
                    <span className="entry-date">{proj.duration}</span>
                  )}
                </div>

                {proj.description && (
                  <ul className="entry-bullets">
                    <li>{proj.description}</li>
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education?.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Education</h2>
            {education.map((edu, i) => (
              <div key={i} className="entry">
                <div className="entry-row">
                  <div>
                    <p className="entry-role">{edu.degree}</p>
                    <p className="entry-company">{edu.institution}</p>
                  </div>
                  <span className="entry-date">{edu.duration}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {skills?.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Skills</h2>
            <div className="skills-grid">
              {skills.map((skill, i) => (
                <span key={i} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {achievements?.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Achievements</h2>
            <ul className="entry-bullets">
              {achievements.map((ach, i) => (
                <li key={i}>
                  {typeof ach === "string" ? ach : ach.title || ach.description}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Certifications */}
        {certifications?.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title">Certifications</h2>
            {certifications.map((cert, i) => (
              <div key={i} className="entry">
                <p className="entry-role">{cert.title}</p>
                <p className="entry-company">
                  {cert.issuer}
                  {cert.url ? ` · ${cert.url}` : ""}
                </p>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
