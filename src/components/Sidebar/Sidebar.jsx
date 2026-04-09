import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Wand2,
  FileEdit,
  History,
  Settings,
  LogOut,
} from "lucide-react";
import "./Sidebar.css";

const NAV = [
  {
    section: "Workspace",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, to: "/dashboard" },
      { label: "Curate resume", icon: Wand2, to: "/dashboard/curate" },
      { label: "Update resume", icon: FileEdit, to: "/dashboard/update" },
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
  const initials =
    user?.name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "…";

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">O</div>
        <span className="logo-name">OpenResume</span>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(({ section, items }) => (
          <div key={section} className="nav-group">
            <span className="nav-section-label">{section}</span>
            {items.map(({ label, icon: Icon, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/dashboard"}
                className={({ isActive }) =>
                  `nav-item${isActive ? " nav-item--active" : ""}`
                }
              >
                <Icon size={15} strokeWidth={1.6} />
                {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-row">
          <div className="user-avatar">{initials}</div>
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
    </aside>
  );
}
