import { useState, useEffect } from "react";
import { Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { useSettings } from "../hooks/useSettings";
import { 
  useUpdateUsername, 
  useUpdatePassword, 
  useUpdateFirstname, 
  useUpdateLastname 
} from "../hooks/useMutations";
import { getApiErrorMessage } from "../utils/apiError";
import "./Settings.css";

export default function Settings() {
  const { data: settings, isLoading } = useSettings();

  // State for forms
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [editingField, setEditingField] = useState(null); // 'name', 'username', 'password'
  const [fieldError, setFieldError] = useState(null); // Local validation errors

  const updateUsernameMut = useUpdateUsername();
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

  // Clear field error and password visibility when switching fields
  useEffect(() => {
    setFieldError(null);
    setShowPassword(false);
  }, [editingField]);

  if (isLoading) {
    return (
      <div className="settings-page">
        <div className="settings-container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '100px' }}>
          <Loader2 className="spin" size={32} color="#666" />
        </div>
      </div>
    );
  }

  const handleUpdateUsername = (e) => {
    e?.preventDefault();
    setFieldError(null);
    if (username === settings?.username) {
      setEditingField(null);
      return;
    }
    updateUsernameMut.mutate(username, { 
      onSuccess: () => setEditingField(null),
      onError: (err) => setFieldError(getApiErrorMessage(err, "Could not update username"))
    });
  };

  const handleUpdateName = async (e) => {
    e?.preventDefault();
    setFieldError(null);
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
      setFieldError(getApiErrorMessage(err, "Could not update name"));
    }
  };

  const handleUpdatePassword = (e) => {
    e?.preventDefault();
    setFieldError(null);
    if (!password) {
      setEditingField(null);
      return;
    }
    updatePasswordMut.mutate(password, {
      onSuccess: () => {
        setEditingField(null);
        setPassword("");
      },
      onError: (err) => setFieldError(getApiErrorMessage(err, "Could not update password"))
    });
  };

  return (
    <div className="settings-page fade-in">
      <div className="settings-container">
        
        <header className="settings-header">
          <h1 className="settings-title">Settings</h1>
          <p className="settings-subtitle">Manage your account credentials.</p>
        </header>

        <div className="settings-cards-stack">
          
          {/* Account Information Card */}
          <div className="settings-card">
            <h2 className="settings-card-title">Account Information</h2>
            
            {/* Full Name Row */}
            <div className="settings-row">
              <div className="settings-row-content">
                <span className="settings-label">FULL NAME</span>
                {editingField === 'name' ? (
                  <div className="settings-edit-group">
                    <div className="settings-input-row">
                      <input 
                        className={`settings-input ${fieldError ? 'is-invalid' : ''}`} 
                        value={firstname} 
                        onChange={e => setFirstname(e.target.value)} 
                        placeholder="First name"
                        autoFocus
                      />
                      <input 
                        className={`settings-input ${fieldError ? 'is-invalid' : ''}`} 
                        value={lastname} 
                        onChange={e => setLastname(e.target.value)} 
                        placeholder="Last name"
                      />
                    </div>
                    {fieldError && <div className="settings-error-inline"><AlertCircle size={14} /> {fieldError}</div>}
                    <div className="settings-edit-actions">
                      <button className="btn-save-legacy" onClick={handleUpdateName} disabled={updateFirstnameMut.isPending || updateLastnameMut.isPending}>
                        {updateFirstnameMut.isPending || updateLastnameMut.isPending ? <Loader2 className="spin" size={14} /> : "Update Name"}
                      </button>
                      <button className="btn-cancel-legacy" onClick={() => setEditingField(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="settings-value">{firstname} {lastname}</p>
                )}
              </div>
              {editingField !== 'name' && (
                <button className="btn-edit-legacy" onClick={() => setEditingField('name')}>Edit</button>
              )}
            </div>

            {/* Username Row */}
            <div className="settings-row">
              <div className="settings-row-content">
                <span className="settings-label">USERNAME</span>
                {editingField === 'username' ? (
                  <div className="settings-edit-group">
                    <input 
                      className={`settings-input ${fieldError ? 'is-invalid' : ''}`} 
                      value={username} 
                      onChange={e => setUsername(e.target.value)} 
                      placeholder="Username"
                      autoFocus
                    />
                    {fieldError && <div className="settings-error-inline"><AlertCircle size={14} /> {fieldError}</div>}
                    <div className="settings-edit-actions">
                      <button className="btn-save-legacy" onClick={handleUpdateUsername} disabled={updateUsernameMut.isPending}>
                        {updateUsernameMut.isPending ? <Loader2 className="spin" size={14} /> : "Update Username"}
                      </button>
                      <button className="btn-cancel-legacy" onClick={() => setEditingField(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="settings-value">@{username}</p>
                )}
              </div>
              {editingField !== 'username' && (
                <button className="btn-edit-legacy" onClick={() => setEditingField('username')}>Edit</button>
              )}
            </div>

            {/* Email Row (Read Only) */}
            <div className="settings-row">
              <div className="settings-row-content">
                <span className="settings-label">EMAIL</span>
                <p className="settings-value">{email}</p>
              </div>
            </div>
          </div>

          {/* Security Card */}
          <div className="settings-card">
            <h2 className="settings-card-title">Security</h2>
            
            {/* Password Row */}
            <div className="settings-row">
              <div className="settings-row-content">
                <span className="settings-label">PASSWORD</span>
                {editingField === 'password' ? (
                  <div className="settings-edit-group">
                    <div className="settings-input-wrapper">
                      <input 
                        type={showPassword ? "text" : "password"}
                        className={`settings-input ${fieldError ? 'is-invalid' : ''}`} 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        placeholder="New Password"
                        autoFocus
                      />
                      <button 
                        type="button" 
                        className="btn-toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {fieldError && <div className="settings-error-inline"><AlertCircle size={14} /> {fieldError}</div>}
                    <div className="settings-edit-actions">
                      <button className="btn-save-legacy" onClick={handleUpdatePassword} disabled={updatePasswordMut.isPending}>
                        {updatePasswordMut.isPending ? <Loader2 className="spin" size={14} /> : "Update Password"}
                      </button>
                      <button className="btn-cancel-legacy" onClick={() => setEditingField(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="settings-value">••••••••</p>
                )}
              </div>
              {editingField !== 'password' && (
                <button className="btn-edit-legacy" onClick={() => setEditingField('password')}>Edit</button>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
