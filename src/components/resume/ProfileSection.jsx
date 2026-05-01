import { useState, useEffect } from "react";
import { Pencil, Check, X, Loader2 } from "lucide-react";
import { useUpdateProfile, useCreateProfile } from "../../hooks/useMutations";
import { getApiErrorMessage } from "../../utils/apiError";

const BASE_URLS = {
  githubURL: "https://github.com/",
  linkedinURL: "https://linkedin.com/in/",
  twitterURL: "https://twitter.com/",
  behanceURL: "https://behance.net/",
};

const extractUsername = (url, field) => {
  if (!url) return "";
  const base = BASE_URLS[field];
  if (!base) return url;
  if (url.startsWith(base)) {
    // Remove base, remove trailing slash, then take first part before next / or ? or #
    return url.replace(base, "").split(/[/?#]/)[0];
  }
  return url;
};

const constructUrl = (username, field) => {
  if (!username) return "";
  const base = BASE_URLS[field];
  if (!base) return username;
  // If user entered a full URL, try to sanitize it
  if (username.startsWith("http")) {
    return username;
  }
  return base + username;
};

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
  const createMut = useCreateProfile();
  const isPending = updateMut.isPending || createMut.isPending;
  const hasChanges = JSON.stringify(form) !== JSON.stringify(initialForm);

  useEffect(() => {
    if (profiles) {
      const nextForm = {
        mobile: profiles.mobile || "",
        githubURL: extractUsername(profiles.githubURL, "githubURL"),
        linkedinURL: extractUsername(profiles.linkedinURL, "linkedinURL"),
        twitterURL: extractUsername(profiles.twitterURL, "twitterURL"),
        behanceURL: extractUsername(profiles.behanceURL, "behanceURL"),
      };
      setForm(nextForm);
      setInitialForm(nextForm);
      setIsEditing(false);
      setError("");
    } else {
      // If profiles is null/undefined, initialize empty form
      const emptyForm = { mobile: "", githubURL: "", linkedinURL: "", twitterURL: "", behanceURL: "" };
      setForm(emptyForm);
      setInitialForm(emptyForm);
    }
  }, [profiles]);

  const set = (field, value) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSave = () => {
    if (!hasChanges) return;

    const payload = {
      mobile: form.mobile,
      githubURL: constructUrl(form.githubURL, "githubURL"),
      linkedinURL: constructUrl(form.linkedinURL, "linkedinURL"),
      twitterURL: constructUrl(form.twitterURL, "twitterURL"),
      behanceURL: constructUrl(form.behanceURL, "behanceURL"),
      userId: userId ? Number(userId) : null,
    };

    setError("");
    
    if (profiles?.id) {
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
    } else {
      createMut.mutate(payload, {
        onSuccess: () => {
          setInitialForm(form);
          setIsEditing(false);
        },
        onError: (err) => {
          setError(getApiErrorMessage(err, "Could not create profile."));
        },
      });
    }
  };

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Social Profiles</h2>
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
          <label className="input-label">GitHub</label>
          <div className="input-with-prefix">
            <span className="input-prefix">github.com/</span>
            <input className="input-field" placeholder="username" value={form.githubURL} onChange={(e) => set("githubURL", e.target.value)} readOnly={!isEditing} />
          </div>
        </div>
      </div>

      <div className="update-field-row">
        <div className="field-group">
          <label className="input-label">LinkedIn</label>
          <div className="input-with-prefix">
            <span className="input-prefix">linkedin.com/in/</span>
            <input className="input-field" placeholder="username" value={form.linkedinURL} onChange={(e) => set("linkedinURL", e.target.value)} readOnly={!isEditing} />
          </div>
        </div>
        <div className="field-group">
          <label className="input-label">Twitter</label>
          <div className="input-with-prefix">
            <span className="input-prefix">twitter.com/</span>
            <input className="input-field" placeholder="username" value={form.twitterURL} onChange={(e) => set("twitterURL", e.target.value)} readOnly={!isEditing} />
          </div>
        </div>
      </div>

      <div className="field-group">
        <label className="input-label">Behance</label>
        <div className="input-with-prefix">
          <span className="input-prefix">behance.net/</span>
          <input className="input-field" placeholder="username" value={form.behanceURL} onChange={(e) => set("behanceURL", e.target.value)} readOnly={!isEditing} />
        </div>
      </div>
      {error ? <div className="field-error">{error}</div> : null}
    </section>
  );
}
