import { useMemo, useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useResume, useTemplates } from "../hooks/useResume";
import { useUpdateTemplate } from "../hooks/useMutations";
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
    name: "Grids",
    description: "Compact grid-based portfolio layout.",
    image: "/template_images/grids.svg",
  },
  {
    id: 2,
    name: "Minimal",
    description: "Sleek and simple link-focused design.",
    image: "/template_images/minimal.svg",
  },
  {
    id: 3,
    name: "Ink",
    description: "Type-heavy, minimalist indie aesthetic.",
    image: "/template_images/ink.svg",
  },
];

export default function Templates() {
  const { data: resume, isLoading, error } = useResume();
  const { data: templatesData, isLoading: templatesLoading } = useTemplates();
  const { mutate: updateTemplate, isPending: isUpdating } = useUpdateTemplate();
  const currentTemplateId = Number(resume?.templateId) || 1;

  const templates = useMemo(() => {
    const rawTemplates = (() => {
      if (!templatesData) return FALLBACK_TEMPLATES;
      // Handle the { "data": [...] } wrapper from the API
      const list = Array.isArray(templatesData) ? templatesData : (templatesData.data || []);
      return list.length === 0 ? FALLBACK_TEMPLATES : list;
    })();

    return rawTemplates.map((template) => {
      const name = template.name || "Template";
      let image = template.preview_image || "";
      
      // If image path starts with /public, strip it as it's served from root in React
      if (image.startsWith("/public/")) {
        image = image.replace("/public/", "/");
      }

      return {
        id: template.id,
        name,
        description: template.description || (name === "Grids" ? "Compact grid-based portfolio layout." : "Sleek and simple link-focused design."),
        image: image || createTemplatePreview(name, "#4f46e5", "#eef2ff"),
        templatePath: template.template_path,
      };
    });
  }, [templatesData]);

  const handleSelectTemplate = (templateId) => {
    if (templateId === currentTemplateId) return;
    updateTemplate(templateId);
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
                className={`template-card${isSelected ? " is-selected" : ""}${isUpdating ? " is-loading" : ""}`}
                onClick={() => handleSelectTemplate(template.id)}
                disabled={isUpdating}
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
