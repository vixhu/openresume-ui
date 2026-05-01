import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Github, Linkedin, Twitter, Phone, Globe, ExternalLink, MapPin, Briefcase, GraduationCap, Award, ScrollText, Sparkles } from "lucide-react";
import { formatResumeDate } from "../../resumeData";

export default function TemplateLinkTree({ resume }) {
  const [imageError, setImageError] = useState(false);
  const fullName = `${resume.user.firstName} ${resume.user.lastName}`.trim();

  useEffect(() => {
    setImageError(false);
  }, [resume.user?.profile_image_url]);
  
  const socialLinks = [
    { icon: Mail, label: "Email", href: resume.user?.email ? `mailto:${resume.user.email}` : null },
    { icon: Github, label: "GitHub", href: resume.profiles?.githubURL },
    { icon: Linkedin, label: "LinkedIn", href: resume.profiles?.linkedinURL },
    { icon: Twitter, label: "Twitter", href: resume.profiles?.twitterURL },
    { icon: Globe, label: "Behance", href: resume.profiles?.behanceURL },
    { icon: Phone, label: "Phone", href: resume.profiles?.mobile ? `tel:${resume.profiles.mobile}` : null },
  ].filter(link => link.href);

  return (
    <div className="linktree-theme">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
        
        .linktree-theme {
          font-family: 'JetBrains Mono', monospace;
          background-color: #f5f5f2;
          color: #1c1c1c;
          min-height: 100vh;
          background-image: radial-gradient(#d1d1d1 1px, transparent 1px);
          background-size: 20px 20px;
          display: flex;
          justify-content: center;
          padding: 60px 20px;
        }
        
        .linktree-container {
          width: 100%;
          max-width: 500px;
          text-align: center;
        }
        
        .lt-profile {
          margin-bottom: 40px;
          position: relative;
        }
        
        .lt-img {
          width: 120px;
          height: 120px;
          border-radius: 10px;
          object-fit: cover;
          border: 4px solid #fff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transform: rotate(-3deg);
          margin-bottom: 20px;
          background-color: #eee;
        }
        
        .lt-tape {
          position: absolute;
          width: 80px;
          height: 30px;
          background: rgba(255, 255, 255, 0.6);
          top: -10px;
          left: 50%;
          transform: translateX(-50%) rotate(2deg);
          z-index: 1;
        }
        
        .lt-name {
          font-size: 24px;
          margin: 10px 0;
          letter-spacing: -1px;
          font-weight: 700;
        }
        
        .lt-username {
          font-size: 14px;
          color: #085e4a;
          margin-bottom: 10px;
          display: block;
        }
        
        .lt-bio {
          font-size: 14px;
          margin-bottom: 30px;
          opacity: 0.8;
        }
        
        .lt-social-row {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }
        
        .lt-social-link {
          text-decoration: none;
          color: #1c1c1c;
          font-weight: 700;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid #085e4a;
          transition: all 0.2s ease;
        }
        
        .lt-social-link:hover {
          transform: translateY(-2px);
          color: #085e4a;
        }
        
        .lt-section-title {
          text-align: left;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          margin: 30px 0 15px;
          padding-bottom: 5px;
          border-bottom: 1px dashed #1c1c1c;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .lt-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .lt-item {
          background: #ffffff;
          border: 2px solid #1c1c1c;
          padding: 12px 18px;
          text-decoration: none;
          color: #1c1c1c;
          display: block;
          transition: all 0.2s ease;
          position: relative;
          box-shadow: 3px 3px 0px #1c1c1c;
          text-align: left;
        }
        
        .lt-item:hover {
          transform: translate(-1px, -1px);
          box-shadow: 5px 5px 0px #1c1c1c;
        }
        
        .lt-item-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .lt-item-title {
          font-weight: 700;
          font-size: 14px;
        }
        
        .lt-item-meta {
          font-size: 10px;
          opacity: 0.6;
          margin-top: 2px;
        }
        
        .lt-item-desc {
          font-size: 11px;
          opacity: 0.8;
          margin-top: 4px;
          line-height: 1.4;
          white-space: pre-line;
        }
        
        .lt-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-start;
        }
        
        .lt-skill-tag {
          background: #ffffff;
          border: 1.5px solid #1c1c1c;
          padding: 4px 10px;
          font-size: 11px;
          font-weight: 700;
          box-shadow: 2px 2px 0px #1c1c1c;
        }
        
        .lt-footer {
          margin-top: 80px;
          font-size: 11px;
          opacity: 0.8;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }

        .lt-cta-btn {
          background: #085e4a;
          color: #ffffff;
          border: 1.5px solid #1c1c1c;
          padding: 6px 12px;
          text-decoration: none;
          font-weight: 700;
          font-size: 10px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          box-shadow: 2px 2px 0px #1c1c1c;
          transition: all 0.2s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .lt-cta-btn:hover {
          transform: translate(-1px, -1px);
          box-shadow: 3px 3px 0px #1c1c1c;
          background: #0a735a;
        }
      `}</style>

      <div className="linktree-container">
        <div className="lt-profile">
          <div className="lt-tape"></div>
          {resume.user.profile_image_url && !imageError ? (
            <img 
              src={resume.user.profile_image_url} 
              alt={fullName} 
              className="lt-img"
              crossOrigin="anonymous"
              onError={() => setImageError(true)}
            />
          ) : (
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${(resume.user.gender === 'M' ? 'male' : resume.user.gender === 'F' ? 'female' : 'neutral')}-${resume.user.username}`} 
              alt="Profile" 
              className="lt-img" 
            />
          )}
          <h1 className="lt-name">{fullName}</h1>
          <span className="lt-username">@{resume.user.username}</span>
          <p className="lt-bio">{resume.summary.summary}</p>
          
          <div className="lt-social-row">
            {socialLinks.map(link => (
              <a key={link.label} href={link.href} className="lt-social-link" target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="lt-grid">
          {/* Experience */}
          {resume.experiences.length > 0 && (
            <>
              <div className="lt-section-title">Experience <span>▼</span></div>
              {resume.experiences.map((exp, i) => (
                <div key={i} className="lt-item">
                  <div className="lt-item-title">{exp.jobRole} @ {exp.company}</div>
                  <div className="lt-item-meta">
                    {formatResumeDate(exp.fromDate)} — {formatResumeDate(exp.toDate)}
                  </div>
                  <div className="lt-item-meta">{exp.location}</div>
                  <div className="lt-item-desc">{exp.description}</div>
                </div>
              ))}
            </>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <>
              <div className="lt-section-title">Projects <span>▼</span></div>
              {resume.projects.map((proj, i) => (
                <a key={i} href={proj.projectUrl || proj.projectURL || "#"} className="lt-item" target="_blank" rel="noopener noreferrer">
                  <div className="lt-item-head">
                    <span className="lt-item-title">{proj.projectName}</span>
                    <ExternalLink size={12} />
                  </div>
                  <div className="lt-item-meta">
                    {formatResumeDate(proj.fromDate)} — {formatResumeDate(proj.toDate)}
                  </div>
                  <div className="lt-item-desc">{proj.description}</div>
                </a>
              ))}
            </>
          )}

          {/* Education */}
          {resume.educations.length > 0 && (
            <>
              <div className="lt-section-title">Education <span>▼</span></div>
              {resume.educations.map((edu, i) => {
                const degreeName = edu.degreeLevelName || (typeof edu.degreeLevel === "string" && edu.degreeLevel ? edu.degreeLevel : "Degree");
                const streamName = edu.streamName || (typeof edu.stream === "string" && edu.stream ? edu.stream : "Stream");
                const uniName = edu.universityName || (typeof edu.university === "string" && edu.university ? edu.university : "University");
                return (
                <div key={i} className="lt-item">
                  <div className="lt-item-title">{uniName}</div>
                  <div className="lt-item-desc">{degreeName} — {streamName}</div>
                  <div className="lt-item-meta">
                    {formatResumeDate(edu.fromDate)} — {formatResumeDate(edu.toDate)}
                  </div>
                  {edu.cgpa && <div className="lt-item-meta">CGPA: {edu.cgpa}</div>}
                </div>
              )})}
            </>
          )}

          {/* Skills */}
          {resume.skills.length > 0 && (
            <>
              <div className="lt-section-title">Technical Skills <span>▼</span></div>
              <div className="lt-skills">
                {resume.skills.map((skill, i) => (
                  <div key={i} className="lt-skill-tag">{skill.skillName}</div>
                ))}
              </div>
            </>
          )}

          {/* Achievements */}
          {resume.achievements.length > 0 && (
            <>
              <div className="lt-section-title">Achievements <span>▼</span></div>
              {resume.achievements.map((ach, i) => (
                <div key={i} className="lt-item">
                  <div className="lt-item-title">{ach.achievementName}</div>
                  <div className="lt-item-meta">{formatResumeDate(ach.date)}</div>
                </div>
              ))}
            </>
          )}

          {/* Certifications */}
          {resume.certifications.length > 0 && (
            <>
              <div className="lt-section-title">Certifications <span>▼</span></div>
              {resume.certifications.map((cert, i) => (
                <a key={i} href={cert.certificateUrl || cert.certificateURL || "#"} className="lt-item" target="_blank" rel="noopener noreferrer">
                  <div className="lt-item-head">
                    <span className="lt-item-title">{cert.courseName}</span>
                    <ExternalLink size={12} />
                  </div>
                  <div className="lt-item-meta">Issued by {cert.issuedBy}</div>
                </a>
              ))}
            </>
          )}
        </div>

        <footer className="lt-footer">
          <div style={{ opacity: 0.5 }}>
            <div>&copy; {new Date().getFullYear()} {fullName}</div>
            <div style={{ marginTop: '4px' }}>Built with OpenResume</div>
          </div>
          <Link to="/register" className="lt-cta-btn" style={{ marginTop: '10px' }}>
            <Sparkles size={14} />
            Make your resume
          </Link>
        </footer>
      </div>
    </div>
  );
}
