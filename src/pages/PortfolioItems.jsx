import { useMemo, useState } from "react";
import { Eye, EyeOff, Sparkles, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { usePortfolioItems } from "../hooks/useResume";
import "./PortfolioItems.css";

export default function PortfolioItems() {
  const { data: itemsData, isLoading, error } = usePortfolioItems();
  const [expandedCategories, setExpandedCategories] = useState({});
  const [visibleItems, setVisibleItems] = useState({});

  const categories = useMemo(() => {
    if (!itemsData) return [];

    const items = Array.isArray(itemsData) ? itemsData : itemsData.data || [];
    if (!Array.isArray(items)) return [];

    return items.map((category) => ({
      id: category.id,
      categoryName: category.category_name || category.name || "Category",
      subsections: Array.isArray(category.subsections) ? category.subsections : [],
    }));
  }, [itemsData]);

  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const toggleItemVisibility = (categoryId, subsectionId) => {
    const key = `${categoryId}-${subsectionId}`;
    setVisibleItems((prev) => {
      const newState = { ...prev, [key]: !prev[key] };
      toast.success("Visibility updated");
      // Your API call will go here
      return newState;
    });
  };

  if (isLoading) {
    return (
      <div className="portfolio-items-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Loading portfolio items</h2>
      </div>
    );
  }

  if (error || !categories || categories.length === 0) {
    return (
      <div className="portfolio-items-empty-state">
        <Sparkles size={38} strokeWidth={1.2} />
        <h2>Could not load portfolio items</h2>
        <p>{error?.message || "Please try again later."}</p>
      </div>
    );
  }

  return (
    <div className="portfolio-items-page">
      <div className="portfolio-items-header">
        <div>
          <h1>Portfolio items</h1>
          <p>Control which items are shown on your public portfolio.</p>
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
                      const isVisible = visibleItems[key] !== false;
                      return (
                        <button
                          type="button"
                          key={subsection.id}
                          className="portfolio-items-row"
                          onClick={() => toggleItemVisibility(category.id, subsection.id)}
                        >
                          <div className="portfolio-items-meta">
                            <h4>{subsection.title || subsection.name || "Item"}</h4>
                            {subsection.description && (
                              <p>{subsection.description}</p>
                            )}
                          </div>
                          <div className="portfolio-items-side">
                            <span className={`portfolio-items-eye-badge ${isVisible ? "is-visible" : ""}`}>
                              {isVisible ? <Eye size={13} /> : <EyeOff size={13} />}
                              {isVisible ? "Visible" : "Hidden"}
                            </span>
                            <span className={`portfolio-items-switch ${isVisible ? "is-on" : ""}`}>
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
