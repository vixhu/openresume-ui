import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Image,
  Wand2,
  FileEdit,
  History,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import "./Sidebar.css";

const NAV = [
  {
    section: "Workspace",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
      {
        label: "Portfolio",
        icon: Image,
        to: "/dashboard/portfolio",
        submenu: [
          { label: "Templates", to: "/dashboard/portfolio/templates" },
          { label: "Portfolio Items", to: "/dashboard/portfolio/items" },
        ],
      },
      { label: "Curate resume", icon: Wand2, to: "/dashboard/curate" },
      { label: "Update resume", icon: FileEdit, to: "/resume/update" },
    ],
  },
  {
    section: "History",
    items: [{ label: "Versions", icon: History, to: "/dashboard/versions" }],
  },
  {
    section: "Account",
    items: [{ label: "Settings", icon: Settings, to: "/dashboard/settings" }],
  },
];

export default function Sidebar({ user, onLogout }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [imageError, setImageError] = useState(false);
  const initials =
    user?.name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "…";

  useEffect(() => {
    setImageError(false);
  }, [user?.profile_image_url]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <aside className={`sidebar${menuOpen ? " sidebar--open" : ""}`}>
      <div className="sidebar-topbar">
        <div className="sidebar-logo">
          <div className="logo-mark">O</div>
          <span className="logo-name">OpenResume</span>
        </div>
        <button
          className="sidebar-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X size={18} strokeWidth={2} />
          ) : (
            <Menu size={18} strokeWidth={2} />
          )}
        </button>
      </div>

      <div className="sidebar-menu-panel">
        <nav className="sidebar-nav">
          {NAV.map(({ section, items }) => (
            <div key={section} className="nav-group">
              <span className="nav-section-label">{section}</span>
              {items.map(({ label, icon: Icon, to, submenu }) => (
                <div key={to}>
                  {submenu ? (
                    <>
                      <button
                        type="button"
                        className={`nav-item nav-item--expandable${expandedMenu === to ? " is-expanded" : ""}`}
                        onClick={() =>
                          setExpandedMenu(expandedMenu === to ? null : to)
                        }
                      >
                        <Icon size={15} strokeWidth={1.6} />
                        {label}
                        <ChevronDown size={14} className="nav-item-chevron" />
                      </button>
                      {expandedMenu === to && (
                        <div className="nav-submenu">
                          {submenu.map(({ label: subLabel, to: subTo }) => (
                            <NavLink
                              key={subTo}
                              to={subTo}
                              className={({ isActive }) =>
                                `nav-subitem${isActive ? " nav-subitem--active" : ""}`
                              }
                            >
                              {subLabel}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    to === "/dashboard" ? (
                      <a
                        href={to}
                        className={`nav-item${
                          location.pathname === "/dashboard"
                            ? " nav-item--active"
                            : ""
                        }`}
                      >
                        <Icon size={15} strokeWidth={1.6} />
                        {label}
                      </a>
                    ) : (
                      <NavLink
                        to={to}
                        className={({ isActive }) =>
                          `nav-item${isActive ? " nav-item--active" : ""}`
                        }
                      >
                        <Icon size={15} strokeWidth={1.6} />
                        {label}
                      </NavLink>
                    )
                  )}
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-row">
            <div className="user-avatar">
              {user?.profile_image_url && !imageError ? (
                <img 
                  src={user.profile_image_url} 
                  alt={user.name} 
                  crossOrigin="anonymous"
                  onError={() => setImageError(true)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                initials
              )}
            </div>
            <div className="user-meta">
              <span className="user-name">{user?.name ?? "Loading…"}</span>
              <span className="user-plan">{user?.plan ?? "Pro plan"}</span>
            </div>
          </div>
          {onLogout && (
            <button className="sidebar-logout" onClick={onLogout}>
              <LogOut size={13} strokeWidth={1.8} />
              Sign out
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
