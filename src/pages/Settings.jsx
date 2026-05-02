import { useState, useEffect, useRef, useCallback } from "react";
import { Loader2, AlertCircle, Eye, EyeOff, Camera, RefreshCw, Trash2, X } from "lucide-react";
import Cropper from "react-easy-crop";
import { toast } from "sonner";
import getCroppedImg from "../utils/cropImage";
import { useSettings } from "../hooks/useSettings";
import { 
  useUpdateUsername, 
  useUpdatePassword, 
  useUpdateFirstname, 
  useUpdateLastname,
  useUploadProfileImage,
  useSetAvatar,
  useDeleteProfileImage
} from "../hooks/useMutations";
import { getApiErrorMessage } from "../utils/apiError";
import "./Settings.css";

export default function Settings() {
  const { data: settings, isLoading } = useSettings();
  const fileInputRef = useRef(null);

  // State for forms
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [editingField, setEditingField] = useState(null); 
  const [fieldError, setFieldError] = useState(null);

  // Cropper states
  const [imageToCrop, setImageToCrop] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const updateUsernameMut = useUpdateUsername();
  const updatePasswordMut = useUpdatePassword();
  const updateFirstnameMut = useUpdateFirstname();
  const updateLastnameMut = useUpdateLastname();
  const uploadImageMut = useUploadProfileImage();
  const setAvatarMut = useSetAvatar();
  const deleteImageMut = useDeleteProfileImage();

  useEffect(() => {
    if (settings) {
      setUsername(settings.username || "");
      setEmail(settings.email || "");
      setFirstname(settings.firstname || "");
      setLastname(settings.lastname || "");
    }
  }, [settings]);

  useEffect(() => {
    setFieldError(null);
    setShowPassword(false);
  }, [editingField]);

  const onCropComplete = useCallback((_croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 🔹 Validation constants matching backend
    const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const MAX_SIZE = 3 * 1024 * 1024; // 3MB

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Invalid file format. Only JPG, PNG, JPEG, and WEBP are allowed.");
      e.target.value = ""; // Reset input
      return;
    }

    if (file.size > MAX_SIZE) {
      toast.error("File too large. Maximum size allowed is 3MB.");
      e.target.value = ""; // Reset input
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageToCrop(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCrop = async () => {
    try {
      const croppedImage = await getCroppedImg(imageToCrop, croppedAreaPixels);
      const file = new File([croppedImage], "profile-image.jpg", { type: "image/jpeg" });
      uploadImageMut.mutate(file, {
        onSuccess: () => {
          setImageToCrop(null);
          setZoom(1);
          setCrop({ x: 0, y: 0 });
        }
      });
    } catch (e) {
      console.error("Cropping failed:", e);
    }
  };

  const handleRandomizeAvatar = () => {
    const seed = Math.random().toString(36).substring(7);
    setAvatarMut.mutate(seed);
  };

  const initials = `${firstname[0] || ""}${lastname[0] || ""}`.toUpperCase() || "??";
  
  const [imageError, setImageError] = useState(false);

  // Resolve profile image URL
  const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
  const profileImageUrl = settings?.profile_image_url?.startsWith("/")
    ? `${API_BASE_URL}${settings.profile_image_url}`
    : settings?.profile_image_url;

  // Reset image error when URL changes
  useEffect(() => {
    setImageError(false);
  }, [profileImageUrl]);

  if (isLoading) {
    return (
      <div className="settings-page">
        <div className="settings-container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '100px' }}>
          <Loader2 className="spin" size={32} color="#666" />
        </div>
      </div>
    );
  }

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
            
            {/* Profile Picture Row */}
            <div className="settings-row profile-pic-row">
              <div className="settings-row-content">
                <span className="settings-label">PROFILE PICTURE</span>
                <div className="profile-pic-container">
                  <div className="profile-pic-preview">
                    {uploadImageMut.isPending || setAvatarMut.isPending || deleteImageMut.isPending ? (
                      <div className="pic-loader-overlay">
                        <Loader2 className="spin" size={20} />
                      </div>
                    ) : null}
                    
                    {profileImageUrl && !imageError ? (
                      <img 
                        src={profileImageUrl} 
                        alt="Profile" 
                        crossOrigin="anonymous"
                        onError={() => setImageError(true)} 
                      />
                    ) : (
                      <div className="profile-initials-placeholder">{initials}</div>
                    )}
                  </div>
                  <div className="profile-pic-actions">
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      accept=".jpg,.jpeg,.png,.webp" 
                      style={{ display: 'none' }} 
                    />
                    <button className="btn-modern-pic" onClick={() => fileInputRef.current.click()}>
                      <Camera size={14} /> Upload
                    </button>
                    <button className="btn-modern-pic" onClick={handleRandomizeAvatar}>
                      <RefreshCw size={14} /> Randomize
                    </button>
                    {settings?.avatar_type === 'uploaded' && (
                      <button className="btn-modern-pic btn-danger-pic" onClick={() => deleteImageMut.mutate()}>
                        <Trash2 size={14} /> Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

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

      {/* Crop Modal */}
      {imageToCrop && (
        <div className="crop-modal-overlay">
          <div className="crop-modal">
            <header className="crop-modal-header">
              <h3>Crop Profile Picture</h3>
              <button className="btn-close-modal" onClick={() => setImageToCrop(null)}><X size={20} /></button>
            </header>
            <div className="crop-container-wrapper">
              <div className="crop-container">
                <Cropper
                  image={imageToCrop}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  cropShape="round"
                  showGrid={false}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                />
              </div>
            </div>
            <div className="crop-controls">
              <div className="zoom-control">
                <span>Zoom</span>
                <input 
                  type="range" 
                  min={1} 
                  max={3} 
                  step={0.1} 
                  value={zoom} 
                  onChange={(e) => setZoom(parseFloat(e.target.value))} 
                />
              </div>
              <div className="crop-modal-actions">
                <button className="btn-cancel-legacy" onClick={() => setImageToCrop(null)}>Cancel</button>
                <button className="btn-save-legacy" onClick={handleSaveCrop} disabled={uploadImageMut.isPending}>
                  {uploadImageMut.isPending ? <Loader2 className="spin" size={14} /> : "Save Profile Picture"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
