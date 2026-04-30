import { useMemo, useState } from "react";
import { Check, Eye, EyeOff, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useResume } from "../hooks/useResume";
import { useTemplates } from "../hooks/useResume";
import "./Portfolio.css";

const DETAIL_OPTIONS = [
  {
    key: "summary",
    label: "Summary",
    description: "About section and intro text",
  },
  {
    key: "skills",
    label: "Skills",
    description: "Skills and technologies list",
  },
  {
    key: "experience",
    label: "Experience",
    description: "Work experience timeline",
  },
  {
    key: "projects",
    label: "Projects",
    description: "Featured projects and links",
  },
  {
    key: "education",
    label: "Education",
    description: "Education and qualifications",
  },
  {
    key: "achievements",
    label: "Achievements",
    description: "Awards and highlights",
  },
  {
    key: "certifications",
    label: "Certifications",
    description: "Courses and certificates",
  },
];

const DEFAULT_VISIBILITY = DETAIL_OPTIONS.reduce((acc, option) => {
  acc[option.key] = true;
  return acc;
}, {});

function createTemplatePreview(label, accent, panelBg) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="380" viewBox="0 0 640 380">
      <rect width="640" height="380" fill="#f8fafc"/>
      <rect x="26" y="26" width="588" height="328" rx="18" fill="white" stroke="#e2e8f0"/>
      <rect x="52" y="56" width="220" height="18" rx="9" fill="${accent}" opacity="0.32"/>
      <rect x="52" y="86" width="156" height="10" rx="5" fill="#cbd5e1"/>
      <rect x="52" y="116" width="536" height="46" rx="10" fill="${panelBg}"/>
      <rect x="52" y="176" width="258" height="22" rx="11" fill="${accent}" opacity="0.20"/>
      <rect x="52" y="214" width="536" height="14" rx="7" fill="#e2e8f0"/>
      <rect x="52" y="236" width="472" height="14" rx="7" fill="#e2e8f0"/>
      <rect x="52" y="258" width="396" height="14" rx="7" fill="#e2e8f0"/>
      <text x="52" y="316" fill="#0f172a" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700">${label}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const FALLBACK_TEMPLATES = [
  {
    id: 1,
    name: "Link Tree",
    description: "Compact social-first portfolio with quick links.",
    image: createTemplatePreview("Link Tree Template", "#4f46e5", "#eef2ff"),
  },
  {
    id: 2,
    name: "Typeform",
    description: "Conversational layout focused on storytelling.",
    image: createTemplatePreview("Typeform Template", "#0ea5e9", "#ecfeff"),
  },
];

export default function Portfolio() {
  const { data: resume, isLoading, error } = useResume();
  const { data: templatesData, isLoading: templatesLoading } = useTemplates();
  const [selectedTemplateId, setSelectedTemplateId] = useState(null);
  const [visibleSections, setVisibleSections] = useState(DEFAULT_VISIBILITY);
  const currentTemplateId =
    selectedTemplateId ?? (Number(resume?.templateId) || 1);

  const templates = useMemo(() => {
    if (!templatesData) return FALLBACK_TEMPLATES;

    const templateList = Array.isArray(templatesData)
      ? templatesData
      : templatesData.data || [];
    if (templateList.length === 0) return FALLBACK_TEMPLATES;

    return templateList.map((template) => ({
      id: template.id,
      name: template.name || "Template",
      description: template.description || "",
      image: template.preview_image
        ? `${window.location.origin}${template.preview_image}`
        : createTemplatePreview(
            template.name || "Template",
            "#4f46e5",
            "#eef2ff",
          ),
      templatePath: template.template_path,
    }));
  }, [templatesData]);

  const visibleCount = useMemo(
    () => Object.values(visibleSections).filter(Boolean).length,
    [visibleSections],
  );

  const handleToggleSection = (key) => {
    setVisibleSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReset = () => {
    setSelectedTemplateId(null);
    setVisibleSections(DEFAULT_VISIBILITY);
  };

  const handleSave = () => {
    toast.success(
      "Portfolio UI is ready. Connect this action to your save API.",
    );
  };

  if (isLoading || templatesLoading) {
    return (
      <div className="portfolio-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Loading portfolio settings</h2>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="portfolio-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Could not load portfolio settings</h2>
        <p>{error?.message || "Please try again later."}</p>
      </div>
    );
  }

  return (
    <div className="portfolio-page">
      <div className="portfolio-header">
        <div>
          <h1>Portfolio</h1>
          <p>
            Select a template and control which sections are shown publicly.
          </p>
        </div>
        <span className="portfolio-visible-count">
          {visibleCount}/{DETAIL_OPTIONS.length} sections visible
        </span>
      </div>

      <section className="portfolio-panel">
        <div className="portfolio-panel-head">
          <h2>Templates</h2>
          <p>Pick how your public portfolio should look.</p>
        </div>
        <div className="portfolio-template-grid">
          {templates.map((template) => {
            const isSelected = currentTemplateId === template.id;
            return (
              <button
                type="button"
                key={template.id}
                className={`portfolio-template-card${isSelected ? " is-selected" : ""}`}
                onClick={() => setSelectedTemplateId(template.id)}
              >
                <img
                  src={template.image}
                  alt={`${template.name} template preview`}
                  className="portfolio-template-image"
                />
                <div className="portfolio-template-meta">
                  <div className="portfolio-template-top">
                    <h3>{template.name}</h3>
                    {isSelected && (
                      <span className="portfolio-selected-badge">
                        <Check size={12} strokeWidth={2.2} />
                        Selected
                      </span>
                    )}
                  </div>
                  <p>{template.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="portfolio-panel">
        <div className="portfolio-panel-head">
          <h2>Detail visibility</h2>
          <p>Choose what visitors can see on your portfolio.</p>
        </div>
        <div className="portfolio-toggle-list">
          {DETAIL_OPTIONS.map((option) => {
            const isVisible = visibleSections[option.key];
            return (
              <button
                type="button"
                key={option.key}
                className="portfolio-toggle-row"
                onClick={() => handleToggleSection(option.key)}
              >
                <div className="portfolio-toggle-meta">
                  <h3>{option.label}</h3>
                  <p>{option.description}</p>
                </div>
                <div className="portfolio-toggle-side">
                  <span
                    className={`portfolio-eye-badge ${isVisible ? "is-visible" : ""}`}
                  >
                    {isVisible ? <Eye size={13} /> : <EyeOff size={13} />}
                    {isVisible ? "Visible" : "Hidden"}
                  </span>
                  <span
                    className={`portfolio-switch ${isVisible ? "is-on" : ""}`}
                  >
                    <span className="portfolio-switch-thumb" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="portfolio-actions">
        <button type="button" className="btn-ghost" onClick={handleReset}>
          Reset
        </button>
        <button type="button" className="btn-primary" onClick={handleSave}>
          Save portfolio settings
        </button>
      </div>
    </div>
  );
}
