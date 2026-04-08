import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --charcoal: #242424;
    --midnight: #111111;
    --white: #ffffff;
    --gray: #898989;
    --light-gray: #f5f5f5;
    --border: rgba(34, 42, 53, 0.12);
    --border2: rgba(34, 42, 53, 0.2);
    --shadow-card: rgba(19,19,22,0.7) 0px 1px 5px -4px, rgba(34,42,53,0.08) 0px 0px 0px 1px, rgba(34,42,53,0.05) 0px 4px 8px 0px;
    --r: 8px;
    --r-lg: 12px;
    --sans: "Inter", system-ui, sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--white);
    color: var(--charcoal);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  .pr-nav {
    position: sticky; top: 0; z-index: 99;
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(12px);
    box-shadow: rgba(34,42,53,0.06) 0px 1px 0px 0px;
    padding: 0 clamp(16px,4vw,48px);
    height: 60px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .pr-nav-logo {
    font-family: var(--sans);
    font-size: 17px; font-weight: 600;
    color: var(--midnight);
    display: flex; align-items: center; gap: 8px;
    letter-spacing: -0.3px; cursor: pointer;
    background: none; border: none;
  }
  .pr-nav-logo-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--charcoal); }
  .pr-nav-right { display: flex; align-items: center; gap: 8px; }
  .pr-nav-btn {
    font-size: 13px; font-weight: 500; font-family: var(--sans);
    color: var(--midnight); background: none; border: none;
    padding: 6px 12px; border-radius: var(--r); cursor: pointer;
    transition: background .15s;
  }
  .pr-nav-btn:hover { background: var(--light-gray); }
  .pr-nav-btn.danger { color: #e53e3e; }
  .pr-nav-btn.danger:hover { background: #fff5f5; }

  .pr-page {
    min-height: calc(100vh - 60px);
    padding: 32px clamp(16px, 4vw, 48px) 60px;
    background: var(--white);
    max-width: 900px;
    margin: 0 auto;
  }

  .pr-center {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    min-height: calc(100vh - 60px);
    gap: 14px;
    text-align: center;
  }
  .pr-spinner {
    width: 28px; height: 28px;
    border: 2.5px solid rgba(34,42,53,0.12);
    border-top-color: var(--charcoal);
    border-radius: 50%;
    animation: pr-spin .7s linear infinite;
  }
  @keyframes pr-spin { to { transform: rotate(360deg); } }
  .pr-error-msg { font-size: 14px; color: #e53e3e; }
  .pr-error-sub { font-size: 13px; color: var(--gray); }

  .pr-header {
    box-shadow: var(--shadow-card);
    border-radius: var(--r-lg);
    background: var(--white);
    padding: 28px 32px;
    display: flex;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 20px;
    position: relative;
    overflow: hidden;
  }
  .pr-header::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--charcoal);
  }
  .pr-avatar {
    width: 60px; height: 60px;
    border-radius: 50%;
    background: var(--light-gray);
    border: 1.5px solid var(--border2);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; font-weight: 600;
    color: var(--charcoal);
    flex-shrink: 0;
    letter-spacing: -1px;
  }
  .pr-header-info { flex: 1; min-width: 0; }
  .pr-name { font-size: 24px; font-weight: 600; color: var(--midnight); letter-spacing: -0.6px; margin-bottom: 3px; }
  .pr-email { font-size: 14px; color: var(--gray); margin-bottom: 10px; }
  .pr-summary {
    font-size: 14px; color: var(--charcoal); line-height: 1.65;
    border-left: 2.5px solid var(--border2);
    padding-left: 12px;
    font-style: italic;
    white-space: pre-line;
  }

  .pr-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 20px;
  }
  @media(max-width:640px) { .pr-grid { grid-template-columns: 1fr; } }
  .pr-full { grid-column: 1 / -1; }

  .pr-card {
    box-shadow: var(--shadow-card);
    border-radius: var(--r-lg);
    background: var(--white);
    padding: 24px 26px;
    position: relative;
    overflow: hidden;
  }
  .pr-section-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-weight: 600;
    color: var(--gray);
    margin-bottom: 16px;
  }

  .pr-entry {
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
  }
  .pr-entry:first-child { padding-top: 0; }
  .pr-entry:last-child { border-bottom: none; padding-bottom: 0; }
  .pr-entry-title { font-size: 14px; font-weight: 600; color: var(--midnight); margin-bottom: 2px; letter-spacing: -0.2px; }
  .pr-entry-sub { font-size: 13px; color: var(--gray); margin-bottom: 3px; }
  .pr-entry-date {
    font-size: 11px; color: var(--gray);
    font-weight: 500; letter-spacing: 0.3px;
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .pr-entry-desc { font-size: 13px; color: var(--charcoal); line-height: 1.6; }
  .pr-entry-link {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12px; color: var(--charcoal); font-weight: 500;
    text-decoration: none; margin-top: 5px;
    border: 1px solid var(--border2);
    padding: 3px 9px; border-radius: 99px;
    transition: background .15s;
  }
  .pr-entry-link:hover { background: var(--light-gray); }

  .pr-profile-row {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 0;
    border-bottom: 1px solid var(--border);
  }
  .pr-profile-row:first-child { padding-top: 0; }
  .pr-profile-row:last-child { border-bottom: none; padding-bottom: 0; }
  .pr-profile-icon {
    width: 30px; height: 30px;
    border-radius: var(--r);
    background: var(--light-gray);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .pr-profile-icon svg { width: 14px; height: 14px; stroke: var(--gray); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .pr-profile-lbl { font-size: 12px; color: var(--gray); min-width: 62px; font-weight: 500; }
  .pr-profile-val {
    font-size: 13px; color: var(--charcoal); font-weight: 500;
    text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    flex: 1; min-width: 0;
    transition: color .15s;
  }
  a.pr-profile-val:hover { color: var(--midnight); text-decoration: underline; }

  .pr-chips { display: flex; flex-wrap: wrap; gap: 7px; }
  .pr-chip {
    background: var(--charcoal); color: #fff;
    font-size: 12px; font-weight: 500;
    padding: 4px 12px; border-radius: 9999px;
  }

  .pr-empty { font-size: 13px; color: var(--gray); font-style: italic; }

  .pr-cgpa {
    display: inline-block;
    background: var(--light-gray); border: 1px solid var(--border2);
    border-radius: var(--r); padding: 2px 9px;
    font-size: 12px; font-weight: 600; color: var(--midnight);
    margin-top: 4px;
  }

  @media(max-width:480px) {
    .pr-header { flex-direction: column; gap: 14px; }
    .pr-card { padding: 20px 18px; }
  }
`;

function initials(first = "", last = "") {
  return `${first[0] || ""}${last[0] || ""}`.toUpperCase();
}

function formatDate(dateStr) {
  if (!dateStr) return "Present";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function prettyUrl(url = "") {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

const icons = {
  github: (
    <svg viewBox="0 0 24 24">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.686-3h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219z" />
      <path d="M6.586 13.579c.912 0 2.397-.316 2.397-2.149 0-1.838-1.2-2.133-2.397-2.133H4v4.282h2.586zM4 15.437v5.027H6.86c1.612 0 3.014-.537 3.014-2.592 0-2.056-1.594-2.435-3.014-2.435H4z" />
      <path d="M6.46 7.5C8.17 7.5 12 7.674 12 12.093c0 2.325-1.384 3.48-2.71 3.96C11.064 16.6 12.5 17.807 12.5 20.42c0 3.965-3.3 5.08-5.79 5.08H1V7.5h5.46z" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
};

export default function ProfilePage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [degreeLevels, setDegreeLevels] = useState({});
  const [streams, setStreams] = useState({});
  const [universities, setUniversities] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }
    api
      .get("/profiles") // Removed trailing slash for route consistency
      .then((r) => {
        const data = Array.isArray(r.data) ? r.data[0] : r.data;
        if (!data) {
          setError("No profile found. Please create one.");
          return;
        }
        setProfile(data);
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate("/login");
        else setError("Failed to load profile. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  useEffect(() => {
    api
      .get("/profiles/degree-levels") // Removed trailing slash
      .then((r) => {
        const list =
          r.data.degree_levels ||
          r.data.degreeLevels ||
          (Array.isArray(r.data) ? r.data : []);
        const map = {};
        list.forEach((d) => {
          map[d.id] = d.name || d.degreeName || d.label || d.id;
        });
        setDegreeLevels(map);
      })
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  if (loading)
    return (
      <>
        <style>{styles}</style>
        <nav className="pr-nav">
          <button className="pr-nav-logo" onClick={() => navigate("/")}>
            <span className="pr-nav-logo-dot" /> OpenResume
          </button>
        </nav>
        <div className="pr-center">
          <div className="pr-spinner" />
          <p style={{ fontSize: 14, color: "var(--gray)" }}>Loading your profile…</p>
        </div>
      </>
    );

  if (error)
    return (
      <>
        <style>{styles}</style>
        <nav className="pr-nav">
          <button className="pr-nav-logo" onClick={() => navigate("/")}>
            <span className="pr-nav-logo-dot" /> OpenResume
          </button>
        </nav>
        <div className="pr-center">
          <p className="pr-error-msg">⚠ {error}</p>
          <p className="pr-error-sub">It looks like your session might have expired or there was a connection issue.</p>
          <button
            onClick={() => {
              localStorage.removeItem("access_token");
              navigate("/login");
            }}
            style={{
              marginTop: 12,
              padding: "10px 24px",
              borderRadius: "var(--r)",
              background: "var(--charcoal)",
              color: "#fff",
              border: "none",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--sans)",
            }}
          >
            Log out & try again
          </button>
        </div>
      </>
    );

  // Handle potential nesting (the API might return data directly or wrapped in a resume object)
  const data = profile.resume || profile;

  const {
    user = profile.user || {},
    summary,
    experiences = [],
    projects = [],
    educations = [],
    skills = [],
    achievements = [],
    certifications = [],
    profiles = profile.profiles || {},
  } = data;

  const firstName = user.firstName || user.firstname || user.first_name || "";
  const lastName = user.lastName || user.lastname || user.last_name || "";

  const hasProfiles =
    profiles &&
    (profiles.mobile ||
      profiles.github_url ||
      profiles.linkedin_url ||
      profiles.twitter_url ||
      profiles.behance_url);
  const hasSkills = skills.length > 0;
  const hasAchievements = achievements.filter((a) => a.achievementName).length > 0;
  const hasCertifications = certifications && certifications.filter((c) => c.courseName).length > 0;

  return (
    <>
      <style>{styles}</style>

      <nav className="pr-nav">
        <button className="pr-nav-logo" onClick={() => navigate("/")}>
          <span className="pr-nav-logo-dot" /> OpenResume
        </button>
        <div className="pr-nav-right">
          <button className="pr-nav-btn" onClick={() => navigate("/edit-profile")}>
            Edit profile
          </button>
          <button className="pr-nav-btn danger" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </nav>

      <div className="pr-page">
        <div className="pr-header">
          <div className="pr-avatar">{initials(firstName, lastName)}</div>
          <div className="pr-header-info">
            <div className="pr-name">{firstName} {lastName}</div>
            <div className="pr-email">{user?.email}</div>
            {summary?.summary && (
              <div className="pr-summary">{summary.summary.trim()}</div>
            )}
          </div>
        </div>

        <div className="pr-grid">

          {/* Experience */}
          {experiences.length > 0 && (
            <div className="pr-card pr-full">
              <div className="pr-section-label">Work experience</div>
              {experiences.map((exp, i) => (
                <div className="pr-entry" key={i}>
                  <div className="pr-entry-title">{exp.jobRole}</div>
                  <div className="pr-entry-sub">
                    {exp.company}{exp.location ? ` · ${exp.location}` : ""}
                  </div>
                  <div className="pr-entry-date">
                    {formatDate(exp.fromDate)} – {formatDate(exp.toDate)}
                  </div>
                  {exp.description && (
                    <div className="pr-entry-desc">{exp.description}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="pr-card pr-full">
              <div className="pr-section-label">Projects</div>
              {projects.map((proj, i) => (
                <div className="pr-entry" key={i}>
                  <div className="pr-entry-title">{proj.projectName}</div>
                  <div className="pr-entry-date">
                    {formatDate(proj.fromDate)} – {formatDate(proj.toDate)}
                  </div>
                  {proj.description && (
                    <div className="pr-entry-desc">{proj.description}</div>
                  )}
                  {(proj.projectUrl || proj.projectURL) && (
                    <a
                      className="pr-entry-link"
                      href={proj.projectUrl || proj.projectURL}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {icons.link} {prettyUrl(proj.projectUrl || proj.projectURL)}
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {educations.length > 0 && (
            <div className="pr-card">
              <div className="pr-section-label">Education</div>
              {educations.map((edu, i) => (
                <div className="pr-entry" key={i}>
                  <div className="pr-entry-title">
                    {universities[edu.university] || `University #${edu.university}`}
                  </div>
                  <div className="pr-entry-sub">
                    {degreeLevels[edu.degreeLevel] || `Degree #${edu.degreeLevel}`}
                    {edu.stream ? ` · ${streams[edu.stream] || `Stream #${edu.stream}`}` : ""}
                  </div>
                  <div className="pr-entry-date">
                    {formatDate(edu.fromDate)} – {formatDate(edu.toDate)}
                  </div>
                  {edu.cgpa && <span className="pr-cgpa">CGPA {edu.cgpa}</span>}
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          <div className="pr-card">
            <div className="pr-section-label">Skills</div>
            {hasSkills ? (
              <div className="pr-chips">
                {skills.map((s, i) => (
                  <span className="pr-chip" key={i}>
                    {s.skillName || s}
                  </span>
                ))}
              </div>
            ) : (
              <p className="pr-empty">No skills added yet.</p>
            )}
          </div>

          {/* Achievements */}
          {hasAchievements && (
            <div className="pr-card">
              <div className="pr-section-label">Achievements</div>
              {achievements
                .filter((a) => a.achievementName)
                .map((ach, i) => (
                  <div className="pr-entry" key={i}>
                    <div className="pr-entry-title">{ach.achievementName}</div>
                    {ach.date && (
                      <div className="pr-entry-date">{formatDate(ach.date)}</div>
                    )}
                  </div>
                ))}
            </div>
          )}

          {/* Certifications */}
          {hasCertifications && (
            <div className="pr-card">
              <div className="pr-section-label">Certifications</div>
              {certifications
                .filter((c) => c.courseName)
                .map((cert, i) => (
                  <div className="pr-entry" key={i}>
                    <div className="pr-entry-title">{cert.courseName}</div>
                    {cert.issuedBy && (
                      <div className="pr-entry-sub">{cert.issuedBy}</div>
                    )}
                    {cert.certificateURL && (
                      <a
                        className="pr-entry-link"
                        href={cert.certificateURL}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {icons.link} View certificate
                      </a>
                    )}
                  </div>
                ))}
            </div>
          )}

          {/* Profiles & Links */}
          {hasProfiles && (
            <div className="pr-card pr-full">
              <div className="pr-section-label">Profiles &amp; links</div>
              {profiles.mobile && (
                <div className="pr-profile-row">
                  <div className="pr-profile-icon">{icons.mobile}</div>
                  <span className="pr-profile-lbl">Mobile</span>
                  <span className="pr-profile-val">+{profiles.mobile}</span>
                </div>
              )}
              {profiles.github_url && (
                <div className="pr-profile-row">
                  <div className="pr-profile-icon">{icons.github}</div>
                  <span className="pr-profile-lbl">GitHub</span>
                  <a className="pr-profile-val" href={profiles.github_url} target="_blank" rel="noreferrer">
                    {prettyUrl(profiles.github_url)}
                  </a>
                </div>
              )}
              {profiles.linkedin_url && (
                <div className="pr-profile-row">
                  <div className="pr-profile-icon">{icons.linkedin}</div>
                  <span className="pr-profile-lbl">LinkedIn</span>
                  <a className="pr-profile-val" href={profiles.linkedin_url} target="_blank" rel="noreferrer">
                    {prettyUrl(profiles.linkedin_url)}
                  </a>
                </div>
              )}
              {profiles.twitter_url && (
                <div className="pr-profile-row">
                  <div className="pr-profile-icon">{icons.twitter}</div>
                  <span className="pr-profile-lbl">Twitter</span>
                  <a className="pr-profile-val" href={profiles.twitter_url} target="_blank" rel="noreferrer">
                    {prettyUrl(profiles.twitter_url)}
                  </a>
                </div>
              )}
              {profiles.behance_url && (
                <div className="pr-profile-row">
                  <div className="pr-profile-icon">{icons.behance}</div>
                  <span className="pr-profile-lbl">Behance</span>
                  <a className="pr-profile-val" href={profiles.behance_url} target="_blank" rel="noreferrer">
                    {prettyUrl(profiles.behance_url)}
                  </a>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
}