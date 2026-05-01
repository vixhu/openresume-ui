import { useState, useEffect } from "react";
import { 
  User, 
  Mail, 
  Lock, 
  Loader2, 
  ShieldCheck, 
  Check, 
  X,
  UserCircle, 
  Key, 
  AtSign,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";
import { useSettings } from "../hooks/useSettings";
import { 
  useUpdateUsername, 
  useUpdateEmail, 
  useUpdatePassword, 
  useUpdateFirstname, 
  useUpdateLastname 
} from "../hooks/useMutations";
import "./Settings.css";

export default function Settings() {
  const { data: settings, isLoading } = useSettings();
  const [activeTab, setActiveTab] = useState("general");

  // State for forms
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [editingField, setEditingField] = useState(null); // 'profile', 'username', 'email', 'password'

  const updateUsernameMut = useUpdateUsername();
  const updateEmailMut = useUpdateEmail();
  const updatePasswordMut = useUpdatePassword();
  const updateFirstnameMut = useUpdateFirstname();
  const updateLastnameMut = useUpdateLastname();

  useEffect(() => {
    if (settings) {
      setUsername(settings.username || "");
      setEmail(settings.email || "");
      setFirstname(settings.firstname || "");
      setLastname(settings.lastname || "");
    }
  }, [settings]);

  if (isLoading) {
    return (
      <div className="settings-page">
        <div className="settings-container">
          <div className="settings-hero">
            <div className="skeleton-block" style={{ width: "240px", height: "40px", marginBottom: "12px" }} />
            <div className="skeleton-block" style={{ width: "180px", height: "20px" }} />
          </div>
        </div>
      </div>
    );
  }

  const handleUpdateUsername = (e) => {
    e?.preventDefault();
    if (username === settings?.username) {
      setEditingField(null);
      return;
    }
    updateUsernameMut.mutate(username, { 
      onSuccess: () => setEditingField(null) 
    });
  };

  const handleUpdateEmail = (e) => {
    e?.preventDefault();
    if (email === settings?.email) {
      setEditingField(null);
      return;
    }
    updateEmailMut.mutate(email, { 
      onSuccess: () => setEditingField(null) 
    });
  };

  const handleUpdateName = async (e) => {
    e?.preventDefault();
    const hasFirstNameChanged = firstname !== settings?.firstname;
    const hasLastNameChanged = lastname !== settings?.lastname;

    if (!hasFirstNameChanged && !hasLastNameChanged) {
      setEditingField(null);
      return;
    }

    try {
      if (hasFirstNameChanged) await updateFirstnameMut.mutateAsync(firstname);
      if (hasLastNameChanged) await updateLastnameMut.mutateAsync(lastname);
      setEditingField(null);
    } catch (err) {
      // Error handled by mutation's onError (toast)
    }
  };

  const handleUpdatePassword = (e) => {
    e?.preventDefault();
    if (!password) {
      setEditingField(null);
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    updatePasswordMut.mutate(password, {
      onSuccess: () => {
        setEditingField(null);
        setPassword("");
        setConfirmPassword("");
      }
    });
  };

  const initials = `${firstname[0] || ""}${lastname[0] || ""}`.toUpperCase() || "??";

  return (
    <div className="settings-page fade-in">
      <div className="settings-container">
        
        <header className="settings-hero">
          <h1 className="settings-title">Account Settings</h1>
          <p className="settings-subtitle">Manage your professional identity and account security.</p>
        </header>

        <nav className="settings-tabs">
          <button 
            className={`settings-tab ${activeTab === "general" ? "is-active" : ""}`}
            onClick={() => {
              setActiveTab("general");
              setEditingField(null);
            }}
          >
            General
          </button>
          <button 
            className={`settings-tab ${activeTab === "security" ? "is-active" : ""}`}
            onClick={() => {
              setActiveTab("security");
              setEditingField(null);
            }}
          >
            Security
          </button>
        </nav>

        {activeTab === "general" && (
          <div className="settings-grid">
            <aside className="settings-section-meta">
              <h2 className="settings-section-title">Profile Information</h2>
              <p className="settings-section-desc">
                Update your identity. These details appear on your public profile and help others find you.
              </p>
            </aside>

            <main className="settings-section-content">
              <div className="settings-card">
                
                {/* Profile Photo */}
                <div className="settings-entry">
                  <div className="settings-entry-main">
                    <div className="settings-entry-info">
                      <div className="user-avatar" style={{ width: "56px", height: "56px", fontSize: "18px" }}>{initials}</div>
                      <div>
                        <span className="settings-entry-label">Profile Photo</span>
                        <p className="settings-entry-value">Personalize your profile</p>
                      </div>
                    </div>
                    <button className="btn-ghost" disabled>Change</button>
                  </div>
                </div>

                {/* Name */}
                <div className={`settings-entry ${editingField === 'profile' ? 'is-editing' : ''}`}>
                  <div className="settings-entry-main">
                    <div className="settings-entry-info">
                      <span className="settings-entry-label">Full Name</span>
                      {editingField !== 'profile' ? (
                        <p className="settings-entry-value">{firstname} {lastname}</p>
                      ) : (
                        <div className="settings-inline-inputs">
                          <input 
                            className="settings-inline-input" 
                            value={firstname} 
                            onChange={e => setFirstname(e.target.value)} 
                            placeholder="First name"
                            autoFocus
                          />
                          <input 
                            className="settings-inline-input" 
                            value={lastname} 
                            onChange={e => setLastname(e.target.value)} 
                            placeholder="Last name"
                          />
                        </div>
                      )}
                    </div>
                    
                    <div className="settings-entry-actions">
                      {editingField === 'profile' ? (
                        <>
                          <button 
                            className="btn-action-icon btn-save" 
                            onClick={handleUpdateName}
                            disabled={updateFirstnameMut.isPending || updateLastnameMut.isPending}
                          >
                            {(updateFirstnameMut.isPending || updateLastnameMut.isPending) ? (
                              <Loader2 className="spin" size={16} />
                            ) : (
                              <Check size={18} />
                            )}
                          </button>
                          <button 
                            className="btn-action-icon btn-cancel" 
                            onClick={() => {
                              setEditingField(null);
                              setFirstname(settings?.firstname || "");
                              setLastname(settings?.lastname || "");
                            }}
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <button className="btn-ghost" onClick={() => setEditingField('profile')}>Edit</button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Username */}
                <div className={`settings-entry ${editingField === 'username' ? 'is-editing' : ''}`}>
                  <div className="settings-entry-main">
                    <div className="settings-entry-info">
                      <span className="settings-entry-label">Username</span>
                      {editingField !== 'username' ? (
                        <p className="settings-entry-value">@{username}</p>
                      ) : (
                        <div className="settings-inline-inputs">
                          <div className="settings-input-prefix">
                            <span>@</span>
                            <input 
                              className="settings-inline-input" 
                              value={username} 
                              onChange={e => setUsername(e.target.value)} 
                              autoFocus
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="settings-entry-actions">
                      {editingField === 'username' ? (
                        <>
                          <button 
                            className="btn-action-icon btn-save" 
                            onClick={handleUpdateUsername}
                            disabled={updateUsernameMut.isPending}
                          >
                            {updateUsernameMut.isPending ? <Loader2 className="spin" size={16} /> : <Check size={18} />}
                          </button>
                          <button 
                            className="btn-action-icon btn-cancel" 
                            onClick={() => {
                              setEditingField(null);
                              setUsername(settings?.username || "");
                            }}
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <button className="btn-ghost" onClick={() => setEditingField('username')}>Change</button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className={`settings-entry ${editingField === 'email' ? 'is-editing' : ''}`}>
                  <div className="settings-entry-main">
                    <div className="settings-entry-info">
                      <span className="settings-entry-label">Email Address</span>
                      {editingField !== 'email' ? (
                        <p className="settings-entry-value">{email}</p>
                      ) : (
                        <div className="settings-inline-inputs">
                          <input 
                            type="email"
                            className="settings-inline-input" 
                            value={email} 
                            onChange={e => setEmail(e.target.value)} 
                            autoFocus
                            style={{ width: "240px" }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="settings-entry-actions">
                      {editingField === 'email' ? (
                        <>
                          <button 
                            className="btn-action-icon btn-save" 
                            onClick={handleUpdateEmail}
                            disabled={updateEmailMut.isPending}
                          >
                            {updateEmailMut.isPending ? <Loader2 className="spin" size={16} /> : <Check size={18} />}
                          </button>
                          <button 
                            className="btn-action-icon btn-cancel" 
                            onClick={() => {
                              setEditingField(null);
                              setEmail(settings?.email || "");
                            }}
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <button className="btn-ghost" onClick={() => setEditingField('email')}>Update</button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </main>
          </div>
        )}

        {activeTab === "security" && (
          <div className="settings-grid">
            <aside className="settings-section-meta">
              <h2 className="settings-section-title">Security</h2>
              <p className="settings-section-desc">
                Manage your authentication and password. We recommend using a strong, unique password.
              </p>
            </aside>

            <main className="settings-section-content">
              <div className="settings-card">
                <div className={`settings-entry ${editingField === 'password' ? 'is-editing' : ''}`}>
                  <div className="settings-entry-main">
                    <div className="settings-entry-info">
                      <span className="settings-entry-label">Password</span>
                      {editingField !== 'password' ? (
                        <p className="settings-entry-value">••••••••••••</p>
                      ) : (
                        <div className="settings-password-form">
                          <input 
                            type="password"
                            className="settings-inline-input" 
                            value={password} 
                            onChange={e => setPassword(e.target.value)} 
                            placeholder="New Password"
                            autoFocus
                          />
                          <input 
                            type="password"
                            className="settings-inline-input" 
                            value={confirmPassword} 
                            onChange={e => setConfirmPassword(e.target.value)} 
                            placeholder="Confirm New Password"
                          />
                        </div>
                      )}
                    </div>

                    <div className="settings-entry-actions">
                      {editingField === 'password' ? (
                        <>
                          <button 
                            className="btn-action-icon btn-save" 
                            onClick={handleUpdatePassword}
                            disabled={updatePasswordMut.isPending}
                          >
                            {updatePasswordMut.isPending ? <Loader2 className="spin" size={16} /> : <Check size={18} />}
                          </button>
                          <button 
                            className="btn-action-icon btn-cancel" 
                            onClick={() => {
                              setEditingField(null);
                              setPassword("");
                              setConfirmPassword("");
                            }}
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <button className="btn-ghost" onClick={() => setEditingField('password')}>Change</button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="settings-entry" style={{ background: "#fafafa" }}>
                  <div className="settings-entry-main">
                    <div style={{ display: "flex", gap: "12px" }}>
                      <AlertCircle size={16} color="#666" style={{ marginTop: "2px" }} />
                      <div>
                        <span className="settings-entry-label" style={{ marginBottom: "2px" }}>Session</span>
                        <p className="settings-section-desc" style={{ fontSize: "13px" }}>
                          You are currently signed in as <strong>{email}</strong>.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        )}

      </div>
    </div>
  );
}
