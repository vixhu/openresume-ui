import "./RightPanel.css";

export default function RightPanel({ resume, analytics, versions, atsScore }) {
  const slug = resume?.name?.toLowerCase().replace(/\s+/g, "") ?? "yourname";
  const publicUrl = `beta.openresume.pro/${slug}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${publicUrl}`);
  };

  return (
    <aside className="right-panel">
      <div className="panel-card">
        <p className="panel-card-title">Public URL</p>
        <div className="url-row">
          <span className="url-text">{publicUrl}</span>
          <button className="url-copy-btn" onClick={handleCopy}>
            Copy
          </button>
        </div>
      </div>

      <div className="panel-card">
        <p className="panel-card-title">Analytics</p>
        {[
          { label: "Views this week", value: analytics?.weeklyViews ?? "—" },
          { label: "Unique visitors", value: analytics?.uniqueVisitors ?? "—" },
          { label: "Avg. time on page", value: analytics?.avgTime ?? "—" },
          { label: "PDF downloads", value: analytics?.downloads ?? "—" },
        ].map(({ label, value }) => (
          <div key={label} className="stat-row">
            <span className="stat-label">{label}</span>
            <span className="stat-value">{value}</span>
          </div>
        ))}
      </div>

      {atsScore != null && (
        <div className="panel-card">
          <p className="panel-card-title">ATS score</p>
          <div className="ats-score-wrap">
            <span className="ats-score-num">{atsScore.score}</span>
            <div className="ats-bar-track">
              <div
                className="ats-bar-fill"
                style={{ width: `${atsScore.score}%` }}
              />
            </div>
            <span className="ats-score-label">{atsScore.label}</span>
          </div>
          {atsScore.tips?.length > 0 && (
            <div className="ats-tips">
              {atsScore.tips.map((tip, i) => (
                <div key={i} className="ats-tip">
                  <span className="ats-tip-dot" />
                  {tip}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="panel-card">
        <p className="panel-card-title">Versions</p>
        {versions?.length > 0 ? (
          versions.map((v, i) => (
            <div key={i} className="version-row">
              <span
                className={`version-dot${i === 0 ? " version-dot--active" : ""}`}
              />
              <span className="version-name">{v.label}</span>
              <span className="version-date">{v.date}</span>
            </div>
          ))
        ) : (
          <p className="panel-empty">No versions saved yet.</p>
        )}
      </div>
    </aside>
  );
}
