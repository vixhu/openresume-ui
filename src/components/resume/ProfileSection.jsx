import { useState, useEffect } from "react";
import { Pencil, Check, X, Loader2 } from "lucide-react";
import { useUpdateProfile } from "../../hooks/useMutations";
import { getApiErrorMessage } from "../../utils/apiError";

export default function ProfileSection({ profiles, userId }) {
  const [form, setForm] = useState({
    mobile: "", githubURL: "", linkedinURL: "", twitterURL: "", behanceURL: "",
  });
  const [initialForm, setInitialForm] = useState({
    mobile: "", githubURL: "", linkedinURL: "", twitterURL: "", behanceURL: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const updateMut = useUpdateProfile();
  const isPending = updateMut.isPending;
  const hasChanges = JSON.stringify(form) !== JSON.stringify(initialForm);

  useEffect(() => {
    if (profiles) {
      const nextForm = {
        mobile: profiles.mobile || "",
        githubURL: profiles.githubURL || "",
        linkedinURL: profiles.linkedinURL || "",
        twitterURL: profiles.twitterURL || "",
        behanceURL: profiles.behanceURL || "",
      };
      setForm(nextForm);
      setInitialForm(nextForm);
      setIsEditing(false);
      setError("");
    }
  }, [profiles]);

  const set = (field, value) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSave = () => {
    if (!profiles?.id) {
      setError("Profile cannot be updated because no profile record was found.");
      return;
    }
    if (!hasChanges) return;

    const payload = {
      ...form,
      userId: userId ? Number(userId) : null,
    };
    setError("");
    updateMut.mutate(
      { id: profiles.id, ...payload },
      {
        onSuccess: () => {
          setInitialForm(form);
          setIsEditing(false);
        },
        onError: (err) => {
          setError(getApiErrorMessage(err, "Could not update profile."));
        },
      },
    );
  };

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Profiles</h2>
        {!isEditing ? (
          <button
            className="btn-primary"
            onClick={() => {
              setIsEditing(true);
              setError("");
            }}
            title="Edit Profile"
            aria-label="Edit Profile"
          >
            <Pencil size={16} />
          </button>
        ) : (
          <div className="update-actions-end">
            <button
              className="btn-ghost"
              onClick={() => {
                setForm(initialForm);
                setIsEditing(false);
                setError("");
              }}
              disabled={isPending}
            >
              Cancel
            </button>
            {hasChanges ? (
              <button className="btn-primary" onClick={handleSave} disabled={isPending}>
                {isPending ? <Loader2 className="animate-spin" size={16} /> : "Save"}
              </button>
            ) : null}
          </div>
        )}
      </div>
      <div className="update-field-row">
        <div className="field-group">
          <label className="input-label">Mobile</label>
          <input className="input-field" placeholder="e.g. +1234567890" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} readOnly={!isEditing} />
        </div>
        <div className="field-group">
          <label className="input-label">GitHub URL</label>
          <input className="input-field" placeholder="https://github.com/..." value={form.githubURL} onChange={(e) => set("githubURL", e.target.value)} readOnly={!isEditing} />
        </div>
      </div>
      <div className="update-field-row">
        <div className="field-group">
          <label className="input-label">LinkedIn URL</label>
          <input className="input-field" placeholder="https://linkedin.com/in/..." value={form.linkedinURL} onChange={(e) => set("linkedinURL", e.target.value)} readOnly={!isEditing} />
        </div>
        <div className="field-group">
          <label className="input-label">Twitter URL</label>
          <input className="input-field" placeholder="https://twitter.com/..." value={form.twitterURL} onChange={(e) => set("twitterURL", e.target.value)} readOnly={!isEditing} />
        </div>
      </div>
      <div className="field-group">
        <label className="input-label">Behance URL</label>
        <input className="input-field" placeholder="https://behance.net/..." value={form.behanceURL} onChange={(e) => set("behanceURL", e.target.value)} readOnly={!isEditing} />
      </div>
      {error ? <div className="field-error">{error}</div> : null}
    </section>
  );
}
