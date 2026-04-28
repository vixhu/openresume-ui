import { Clock3, Sparkles } from "lucide-react";
import "./ComingSoon.css";

export default function ComingSoon() {
  return (
    <main className="coming-wrap">
      <div className="coming-orb coming-orb--one" />
      <div className="coming-orb coming-orb--two" />
      <div className="coming-grid" />

      <section className="coming-card">
        <span className="coming-pill">
          <Clock3 size={14} />
          Launching Soon
        </span>

        <h1 className="coming-title">OpenResume is getting a fresh upgrade.</h1>
        <p className="coming-subtitle">
          We are polishing a faster, smarter resume experience. Stay tuned for the new launch.
        </p>

        <div className="coming-live" aria-hidden="true">
          <span className="coming-live-dot" />
          <span>Live updates in progress</span>
        </div>

        <div className="coming-track" aria-hidden="true">
          <div className="coming-track-bar" />
          <div className="coming-track-bar" />
          <div className="coming-track-bar" />
          <div className="coming-track-bar" />
        </div>

        <div className="coming-footer">
          <Sparkles size={14} />
          <span>Built with the OpenResume design system</span>
        </div>
      </section>
    </main>
  );
}
