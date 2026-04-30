import { useMemo, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useResume } from "../hooks/useResume";
import { useTemplates } from "../hooks/useResume";
import "./Templates.css";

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

export default function Templates() {
  const { data: resume, isLoading, error } = useResume();
  const { data: templatesData, isLoading: templatesLoading } = useTemplates();
  const currentTemplateId = Number(resume?.templateId) || 1;

  const templates = useMemo(() => {
    if (!templatesData) return FALLBACK_TEMPLATES;

    const templateList = Array.isArray(templatesData) ? templatesData : templatesData.data || [];
    if (templateList.length === 0) return FALLBACK_TEMPLATES;

    return templateList.map((template) => ({
      id: template.id,
      name: template.name || "Template",
      description: template.description || "",
      image: template.preview_image
        ? `${window.location.origin}${template.preview_image}`
        : createTemplatePreview(template.name || "Template", "#4f46e5", "#eef2ff"),
      templatePath: template.template_path,
    }));
  }, [templatesData]);

  const handleSelectTemplate = (templateId) => {
    toast.success(`Template selected. Ready for your API to save it.`);
    // Your API call will go here
  };

  if (isLoading || templatesLoading) {
    return (
      <div className="templates-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Loading templates</h2>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="templates-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Could not load templates</h2>
        <p>{error?.message || "Please try again later."}</p>
      </div>
    );
  }

  return (
    <div className="templates-page">
      <div className="templates-header">
        <div>
          <h1>Templates</h1>
          <p>Select a template for your public portfolio.</p>
        </div>
      </div>

      <section className="templates-panel">
        <div className="templates-grid">
          {templates.map((template) => {
            const isSelected = currentTemplateId === template.id;
            return (
              <button
                type="button"
                key={template.id}
                className={`template-card${isSelected ? " is-selected" : ""}`}
                onClick={() => handleSelectTemplate(template.id)}
              >
                <img src={template.image} alt={`${template.name} template preview`} className="template-image" />
                <div className="template-meta">
                  <div className="template-top">
                    <h3>{template.name}</h3>
                    {isSelected && (
                      <span className="template-selected-badge">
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

      {/* Removed actions section */}
    </div>
  );
}
