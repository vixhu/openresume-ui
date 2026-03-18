import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import {
  LogOut,
  Plus,
  Link as LinkIcon,
  Edit3,
  Trash2,
  Smartphone,
  Share2,
} from "lucide-react";
import api from "../api";
import { motion } from "framer-motion";

export default function Dashboard() {
  const navigate = useNavigate();
  const [links, setLinks] = useState([
    { id: 1, name: "My Portfolio", url: "https://myportfolio.com" },
    { id: 2, name: "Twitter", url: "https://twitter.com/myhandle" },
    { id: 3, name: "GitHub", url: "https://github.com/myhandle" },
  ]);
  const [newLink, setNewLink] = useState({ name: "", url: "" });

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  const addLink = (e) => {
    e.preventDefault();
    if (!newLink.name || !newLink.url) return;
    setLinks([
      { id: Date.now(), name: newLink.name, url: newLink.url },
      ...links,
    ]);
    setNewLink({ name: "", url: "" });
  };

  const removeLink = (id) => {
    setLinks(links.filter((link) => link.id !== id));
  };

  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      {/* Top Navbar */}
      <nav
        style={{
          padding: "1rem 2rem",
          borderBottom: "1px solid var(--glass-border)",
          background: "var(--bg-secondary)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "var(--gradient-glow)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LinkIcon size={20} color="white" />
          </div>
          <h1
            style={{ fontSize: "1.25rem", fontWeight: "bold" }}
            className="text-gradient"
          >
            Linked Dashboard
          </h1>
        </div>
        <button
          className="btn-secondary"
          onClick={handleLogout}
          style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
        >
          <LogOut size={16} /> Logout
        </button>
      </nav>

      {/* Main Content Dashboard Layout */}
      <div
        style={{
          flex: 1,
          display: "flex",
          padding: "2rem",
          gap: "2rem",
          maxWidth: "1400px",
          margin: "0 auto",
          width: "100%",
          flexWrap: "wrap",
        }}
      >
        {/* Left Side: Link Editor */}
        <div
          style={{
            flex: "1 1 500px",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel"
            style={{ padding: "2rem" }}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <Plus size={24} color="var(--accent-primary)" /> Add New Link
            </h2>
            <form
              onSubmit={addLink}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                type="text"
                className="input-field"
                placeholder="Title (e.g. My Website)"
                value={newLink.name}
                onChange={(e) =>
                  setNewLink({ ...newLink, name: e.target.value })
                }
              />
              <input
                type="url"
                className="input-field"
                placeholder="URL (e.g. https://example.com)"
                value={newLink.url}
                onChange={(e) =>
                  setNewLink({ ...newLink, url: e.target.value })
                }
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ alignSelf: "flex-start" }}
              >
                Add Link <Plus size={16} />
              </button>
            </form>
          </motion.div>

          {/* Links List Manager */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel"
            style={{ padding: "2rem", flex: 1 }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                marginBottom: "1.5rem",
                color: "var(--text-secondary)",
              }}
            >
              Your Links
            </h3>
            <AnimatePresence>
              {links.map((link) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  layout
                  style={{
                    background: "var(--bg-tertiary)",
                    padding: "1rem 1.5rem",
                    borderRadius: "16px",
                    marginBottom: "1rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      {link.name}{" "}
                      <Edit3
                        size={14}
                        style={{
                          cursor: "pointer",
                          color: "var(--text-secondary)",
                        }}
                      />
                    </p>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {link.url}
                    </a>
                  </div>
                  <button
                    onClick={() => removeLink(link.id)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#ef4444",
                      padding: "0.5rem",
                    }}
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
            {links.length === 0 && (
              <p
                style={{
                  color: "var(--text-secondary)",
                  textAlign: "center",
                  marginTop: "2rem",
                }}
              >
                You don't have any links yet.
              </p>
            )}
          </motion.div>
        </div>

        {/* Right Side: Phone Preview (Glassmorphism Mockup) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            flex: "1 1 400px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: "320px",
              height: "640px",
              background: "var(--bg-primary)",
              borderRadius: "40px",
              border: "10px solid var(--bg-secondary)",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
              position: "relative",
              overflow: "hidden",
              padding: "2rem 1rem",
            }}
          >
            {/* Phone Notch */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "120px",
                height: "24px",
                background: "var(--bg-secondary)",
                borderBottomLeftRadius: "12px",
                borderBottomRightRadius: "12px",
                zIndex: 10,
              }}
            />

            {/* Simulated Public Profile */}
            <div
              style={{
                height: "100%",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: "1rem",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "var(--gradient-glow)",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "2rem", fontWeight: "bold" }}>JD</span>
              </div>
              <h4
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  marginBottom: "0.25rem",
                }}
              >
                @johndoe
              </h4>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  marginBottom: "2rem",
                }}
              >
                Welcome to my world 🚀
              </p>

              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                {links.map((link) => (
                  <div
                    key={link.id}
                    style={{
                      background: "var(--bg-tertiary)",
                      padding: "1rem",
                      borderRadius: "12px",
                      textAlign: "center",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      border: "1px solid var(--glass-border)",
                    }}
                  >
                    {link.name}
                  </div>
                ))}
              </div>
            </div>

            {/* Share Floating Action Button mock */}
            <div
              style={{
                position: "absolute",
                bottom: "2rem",
                right: "1.5rem",
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              }}
            >
              <Share2 size={20} color="black" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
