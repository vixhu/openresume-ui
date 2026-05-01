import { useState, useEffect } from "react";
import { User, Mail, Lock, Loader2, ShieldCheck } from "lucide-react";
import { useResume } from "../hooks/useResume";
import { useUpdateUsername, useUpdateEmail, useUpdatePassword, useUpdateFirstname, useUpdateLastname } from "../hooks/useMutations";
import "./Settings.css";

export default function Settings() {
  const { data: resume, isLoading: isResumeLoading } = useResume();
  const updateUsernameMut = useUpdateUsername();
  const updateEmailMut = useUpdateEmail();
  const updatePasswordMut = useUpdatePassword();
  const updateFirstnameMut = useUpdateFirstname();
  const updateLastnameMut = useUpdateLastname();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Editing states
  const [editingField, setEditingField] = useState(null); // 'name', 'username', 'email', 'password'

  useEffect(() => {
    if (resume?.user) {
      setUsername(resume.user.username || "");
      setEmail(resume.user.email || "");
      setFirstname(resume.user.firstName || "");
      setLastname(resume.user.lastName || "");
    }
  }, [resume]);

  const handleCancel = () => {
    setEditingField(null);
    if (resume?.user) {
      setUsername(resume.user.username || "");
      setEmail(resume.user.email || "");
      setFirstname(resume.user.firstName || "");
      setLastname(resume.user.lastName || "");
    }
    setPassword("");
    setConfirmPassword("");
  };

  const handleUpdateUsername = (e) => {
    e.preventDefault();
    updateUsernameMut.mutate(username, { onSuccess: () => setEditingField(null) });
  };

  const handleUpdateEmail = (e) => {
    e.preventDefault();
    updateEmailMut.mutate(email, { onSuccess: () => setEditingField(null) });
  };

  const handleUpdateName = (e) => {
    e.preventDefault();
    // We can run both or sequential, but usually better to have separate buttons if they are separate APIs.
    // The user has separate APIs, so I'll keep them separate or just have one "Name" editing block.
    // Let's do one "Name" block for minimalism.
    if (firstname !== resume?.user?.firstName) updateFirstnameMut.mutate(firstname);
    if (lastname !== resume?.user?.lastName) updateLastnameMut.mutate(lastname);
    setEditingField(null);
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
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

  if (isResumeLoading) {
    return (
      <div className="settings-page">
        <div className="settings-content">
          <div className="rg-spinner" style={{ width: 24, height: 24 }} />
        </div>
      </div>
    );
  }

  const SettingRow = ({ label, value, fieldId, isEditing, onEdit, children }) => (
    <div className="settings-row">
      <div className="settings-row-info">
        <span className="settings-row-label">{label}</span>
        {!isEditing && <span className="settings-row-value">{value || "Not set"}</span>}
      </div>
      {!isEditing ? (
        <button className="btn-edit-minimal" onClick={onEdit}>Edit</button>
      ) : (
        <div className="settings-row-editor">
          {children}
          <div className="settings-row-actions">
            <button className="btn-settings-cancel" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="settings-page">
      <div className="settings-content">
        <div className="settings-header">
          <h1 className="settings-title">Settings</h1>
          <p className="settings-subtitle">Manage your account credentials.</p>
        </div>

        <div className="settings-minimal-list">
          {/* Account Card */}
          <div className="settings-card">
            <h2 className="settings-card-title">Account Information</h2>
            
            <SettingRow 
              label="Full Name" 
              value={`${firstname} ${lastname}`}
              isEditing={editingField === 'name'}
              onEdit={() => setEditingField('name')}
            >
              <form onSubmit={handleUpdateName} className="settings-inline-form">
                <div className="settings-input-group">
                  <input
                    type="text"
                    className="settings-input"
                    value={firstname}
                    onChange={(e) => setFirstname(e.target.value)}
                    placeholder="First Name"
                    autoFocus
                  />
                  <input
                    type="text"
                    className="settings-input"
                    value={lastname}
                    onChange={(e) => setLastname(e.target.value)}
                    placeholder="Last Name"
                  />
                </div>
                <button type="submit" className="btn-settings-update" disabled={updateFirstnameMut.isPending || updateLastnameMut.isPending}>
                  {updateFirstnameMut.isPending || updateLastnameMut.isPending ? "Updating..." : "Update Name"}
                </button>
              </form>
            </SettingRow>

            <SettingRow 
              label="Username" 
              value={`@${username}`}
              isEditing={editingField === 'username'}
              onEdit={() => setEditingField('username')}
            >
              <form onSubmit={handleUpdateUsername} className="settings-inline-form">
                <input
                  type="text"
                  className="settings-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  autoFocus
                />
                <button type="submit" className="btn-settings-update" disabled={updateUsernameMut.isPending}>
                  {updateUsernameMut.isPending ? "Updating..." : "Update Username"}
                </button>
              </form>
            </SettingRow>

            <SettingRow 
              label="Email" 
              value={email}
              isEditing={editingField === 'email'}
              onEdit={() => setEditingField('email')}
            >
              <form onSubmit={handleUpdateEmail} className="settings-inline-form">
                <input
                  type="email"
                  className="settings-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  autoFocus
                />
                <button type="submit" className="btn-settings-update" disabled={updateEmailMut.isPending}>
                  {updateEmailMut.isPending ? "Updating..." : "Update Email"}
                </button>
              </form>
            </SettingRow>
          </div>

          {/* Security Card */}
          <div className="settings-card">
            <h2 className="settings-card-title">Security</h2>
            
            <SettingRow 
              label="Password" 
              value="••••••••"
              isEditing={editingField === 'password'}
              onEdit={() => setEditingField('password')}
            >
              <form onSubmit={handleUpdatePassword} className="settings-inline-form">
                <div className="settings-input-group">
                  <input
                    type="password"
                    className="settings-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="New Password"
                    autoFocus
                  />
                  <input
                    type="password"
                    className="settings-input"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                  />
                </div>
                <button type="submit" className="btn-settings-update" disabled={updatePasswordMut.isPending}>
                  {updatePasswordMut.isPending ? "Updating..." : "Update Password"}
                </button>
              </form>
            </SettingRow>
          </div>
        </div>
      </div>
    </div>
  );
}
