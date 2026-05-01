import { useMemo, useState } from "react";
import { Eye, EyeOff, Sparkles, ChevronDown } from "lucide-react";
import { useResume } from "../hooks/useResume";
import { useToggleItemVisibility } from "../hooks/useMutations";
import "./PortfolioItems.css";

const getItemTitle = (categoryName, item) => {
  if (item.summary) return "Summary Content";
  if (item.projectName) return item.projectName;
  if (item.jobRole)
    return `${item.jobRole}${item.company ? ` at ${item.company}` : ""}`;
  if (item.skillName) return item.skillName;
  if (item.degreeLevelName || item.degreeLevel || item.universityName || item.university) {
    return item.universityName || item.university || item.degreeLevelName || item.degreeLevel || "Education";
  }
  if (item.achievementName) return item.achievementName;
  if (item.courseName) return item.courseName;
  if (categoryName === "Profile") return "Profile Details";
  return item.title || item.name || "Item";
};

const getTableName = (categoryName) => {
  const map = {
    summary: "summaries",
    experience: "experiences",
    projects: "projects",
    profile: "profiles",
    skills: "skills",
    education: "educations",
    achievements: "achievements",
    certifications: "certifications",
  };
  return map[categoryName.toLowerCase()] || categoryName.toLowerCase();
};

export default function PortfolioItems() {
  const { data: resume, isLoading, error } = useResume();

  const { mutate: toggleVisibility } = useToggleItemVisibility();
  const [expandedCategories, setExpandedCategories] = useState({});
  const [visibleItemsOverride, setVisibleItemsOverride] = useState({});

  const categories = useMemo(() => {
    if (!resume) return [];

    const builtCategories = [
      { id: "experience", categoryName: "Experience", subsections: resume.experiences || [] },
      { id: "projects", categoryName: "Projects", subsections: resume.projects || [] },
      { id: "skills", categoryName: "Skills", subsections: resume.skills || [] },
      { id: "education", categoryName: "Education", subsections: resume.educations || [] },
      { id: "achievements", categoryName: "Achievements", subsections: resume.achievements || [] },
      { id: "certifications", categoryName: "Certifications", subsections: resume.certifications || [] },
    ];

    return builtCategories.filter(cat => cat.subsections.length > 0);
  }, [resume]);

  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const toggleItemVisibility = (category, subsection) => {
    const key = `${category.id}-${subsection.id}`;

    const isCurrentlyVisible =
      visibleItemsOverride[key] !== undefined
        ? visibleItemsOverride[key]
        : (subsection.isPublic !== false);

    const newIsVisible = !isCurrentlyVisible;

    setVisibleItemsOverride((prev) => ({
      ...prev,
      [key]: newIsVisible,
    }));

    toggleVisibility({
      section: getTableName(category.categoryName),
      itemId: subsection.id,
      isPublic: newIsVisible,
    });
  };

  if (isLoading) {
    return (
      <div className="portfolio-items-empty-state">
        <div className="rg-spinner" style={{ width: 32, height: 32, marginBottom: 16 }} />
        <h2>Loading portfolio items</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="portfolio-items-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Could not load portfolio items</h2>
        <p>{error?.message || "Please try again later."}</p>
      </div>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="portfolio-items-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Your portfolio is empty</h2>
        <p>Add some items to your resume to start curating your public portfolio.</p>
        <button 
          onClick={() => window.location.href = "/resume/update"}
          className="btn-primary" 
          style={{ marginTop: 20 }}
        >
          Add items to Resume
        </button>
      </div>
    );
  }

  return (
    <div className="portfolio-items-page">
      <div className="portfolio-items-header">
        <div>
          <h1>Portfolio Items</h1>
          <p>Curate what appears on your public portfolio.</p>
        </div>
      </div>

      <section className="portfolio-items-panel">
        <div className="portfolio-items-list">
          {categories.map((category) => {
            const isExpanded = expandedCategories[category.id];
            return (
              <div key={category.id} className="portfolio-items-category">
                <button
                  type="button"
                  className={`portfolio-items-category-header${isExpanded ? " is-expanded" : ""}`}
                  onClick={() => toggleCategory(category.id)}
                >
                  <h3>{category.categoryName}</h3>
                  <ChevronDown size={16} className="category-chevron" />
                </button>

                {isExpanded && (
                  <div className="portfolio-items-subsections">
                    {category.subsections.map((subsection) => {
                      const key = `${category.id}-${subsection.id}`;
                      const isVisible = visibleItemsOverride[key] !== undefined 
                        ? visibleItemsOverride[key] 
                        : (subsection.isPublic !== false);
                      const title = getItemTitle(
                        category.categoryName,
                        subsection,
                      );

                      return (
                        <button
                          type="button"
                          key={subsection.id}
                          className="portfolio-items-row"
                          onClick={() =>
                            toggleItemVisibility(category, subsection)
                          }
                        >
                          <div className="portfolio-items-meta">
                            <h4>{title}</h4>
                            {subsection.description && (
                              <p>{subsection.description}</p>
                            )}
                          </div>
                          <div className="portfolio-items-side">
                            <span
                              className={`portfolio-items-eye-badge ${isVisible ? "is-visible" : ""}`}
                            >
                              {isVisible ? (
                                <Eye size={13} />
                              ) : (
                                <EyeOff size={13} />
                              )}
                              {isVisible ? "Visible" : "Hidden"}
                            </span>
                            <span
                              className={`portfolio-items-switch ${isVisible ? "is-on" : ""}`}
                            >
                              <span className="portfolio-items-switch-thumb" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
