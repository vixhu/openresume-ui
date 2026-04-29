import { useState } from "react";
import { Link2 } from "lucide-react";
import "./Topbar.css";

export default function Topbar({
  resumeTitle,
  templateName,
  isLive,
  onLiveToggle,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      `https://beta.openresume.pro/${resumeTitle?.toLowerCase().replace(/\s+/, "")}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-title">{resumeTitle ?? "My resume"}</span>
        {templateName && <span className="topbar-badge">{templateName}</span>}
      </div>

      <div className="topbar-right">
        <div className="live-control">
          <span className="live-label">Live</span>
          <label className="toggle" aria-label="Toggle resume visibility">
            <input
              type="checkbox"
              checked={isLive}
              onChange={(e) => onLiveToggle(e.target.checked)}
            />
            <span className="toggle-track" />
          </label>
          <span
            className={`live-badge ${isLive ? "live-badge--on" : "live-badge--off"}`}
          >
            {isLive ? "Published" : "Offline"}
          </span>
        </div>

        <button className="copy-link-btn" onClick={handleCopy}>
          <Link2 size={13} strokeWidth={1.8} />
          {copied ? "Copied!" : "Copy link"}
        </button>
      </div>
    </header>
  );
}
