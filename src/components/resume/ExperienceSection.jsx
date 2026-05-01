import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2, X, Check } from "lucide-react";
import { useAddExperience, useUpdateExperience, useDeleteExperience } from "../../hooks/useMutations";
import { getApiErrorMessage } from "../../utils/apiError";

const blank = () => ({ id: null, company: "", jobRole: "", description: "", fromDate: "", toDate: "", location: "" });

export default function ExperienceSection({ experiences, userId, isAddingAny, setIsAddingAny }) {
  const [items, setItems] = useState([]);
  const [initialItems, setInitialItems] = useState([]);
  const [editing, setEditing] = useState({});
  const [errors, setErrors] = useState({});
  const addMut = useAddExperience();
  const updateMut = useUpdateExperience();
  const deleteMut = useDeleteExperience();

  useEffect(() => {
    const next = experiences?.length ? experiences : [];
    setItems(next);
    setInitialItems(next);
    setEditing({});
    setErrors({});
  }, [experiences]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    // Clear error for this field on edit
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };

  const isNewItem = (item) => !item?.id;
  const normalize = (item) => ({
    company: item?.company || "",
    jobRole: item?.jobRole || "",
    description: item?.description || "",
    fromDate: item?.fromDate || "",
    toDate: item?.toDate || "",
    location: item?.location || "",
  });

  const hasChanges = (i) => {
    const current = normalize(items[i]);
    const original = normalize(initialItems[i]);
    return JSON.stringify(current) !== JSON.stringify(original);
  };

  const validate = (item) => {
    const errs = [];
    if (!item.company?.trim()) errs.push("Company is required");
    if (!item.jobRole?.trim()) errs.push("Job role is required");
    return errs;
  };

  const handleSave = (i) => {
    const item = items[i];
    const errs = validate(item);
    if (errs.length) {
      setErrors((p) => ({ ...p, [i]: errs.join(". ") }));
      return;
    }
    setErrors((p) => { const e = { ...p }; delete e[i]; return e; });

    const payload = {
      company: item.company, jobRole: item.jobRole, description: item.description,
      fromDate: item.fromDate || null, toDate: item.toDate || null, location: item.location || "",
      userId: userId ? Number(userId) : null,
    };
    if (!item.id) {
      addMut.mutate(payload, {
        onSuccess: () => {
          setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
          setIsAddingAny(false);
        },
        onError: (err) => {
          setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not add experience.") }));
        },
      });
    } else {
      updateMut.mutate({ id: item.id, ...payload }, {
        onSuccess: () => {
          setEditing((p) => ({ ...p, [i]: false }));
          setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
        },
        onError: (err) => {
          setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not update experience.") }));
        },
      });
    }
  };

  const handleDelete = (i) => {
    const item = items[i];
    if (!window.confirm("Delete this experience?")) return;
    if (!item?.id) {
      setItems((p) => p.filter((_, idx) => idx !== i));
      setIsAddingAny(false);
      return;
    }
    deleteMut.mutate(item.id, {
      onError: (err) => {
        setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not delete experience.") }));
      },
    });
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Experiences</h2>
        <button
          className="btn-ghost"
          onClick={() => {
            setItems((p) => [blank(), ...p]);
            setInitialItems((p) => [blank(), ...p]);
            setEditing({});
            setErrors({});
            setIsAddingAny(true);
          }}
          disabled={isPending || isAddingAny}
          title="Add Experience"
          aria-label="Add Experience"
        >
          {addMut.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={18} />}
        </button>
      </div>
      {!items.length ? (
        <div className="update-empty">No experiences yet. Click "Add Experience" to create one.</div>
      ) : null}
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `exp-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Company *</label>
              <input className="input-field" placeholder="Company name" value={item.company} onChange={(e) => set(i, "company", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
            <div className="field-group">
              <label className="input-label">Job Role *</label>
              <input className="input-field" placeholder="e.g. Software Engineer" value={item.jobRole} onChange={(e) => set(i, "jobRole", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
          </div>
          <div className="update-field-row-3">
            <div className="field-group">
              <label className="input-label">Location</label>
              <input className="input-field" placeholder="City, Country" value={item.location} onChange={(e) => set(i, "location", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
            <div className="field-group">
              <label className="input-label">From</label>
              <input
                className="input-field"
                type={item.fromDate ? "date" : "text"}
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => { if (!e.target.value) e.target.type = "text"; }}
                placeholder="Start Date"
                value={item.fromDate || ""}
                onChange={(e) => set(i, "fromDate", e.target.value)}
                readOnly={!isNewItem(item) && !editing[i]}
              />
            </div>
            <div className="field-group">
              <label className="input-label">To</label>
              <input
                className="input-field"
                type={item.toDate ? "date" : "text"}
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => { if (!e.target.value) e.target.type = "text"; }}
                placeholder="End Date"
                value={item.toDate || ""}
                onChange={(e) => set(i, "toDate", e.target.value)}
                readOnly={!isNewItem(item) && !editing[i]}
              />
            </div>
          </div>
          <div className="field-group">
            <label className="input-label">Description</label>
            <textarea className="input-field update-textarea" placeholder="Describe responsibilities, achievements…" value={item.description} onChange={(e) => set(i, "description", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
          </div>
          {errors[i] && <div className="field-error">{errors[i]}</div>}
          <div className="update-actions-end">
            <button className="btn-ghost btn-danger" onClick={() => handleDelete(i)} disabled={isPending} title="Delete Experience" aria-label="Delete Experience">
              <Trash2 size={16} />
            </button>
            {!isNewItem(item) && !editing[i] ? (
              <button
                className="btn-primary"
                onClick={() => {
                  setEditing((p) => ({ ...p, [i]: true }));
                  if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
                }}
                disabled={isPending}
                title="Edit Experience"
                aria-label="Edit Experience"
              >
                <Pencil size={16} />
              </button>
            ) : (
              <>
                {!isNewItem(item) ? (
                  <button
                    className="btn-ghost"
                    onClick={() => {
                      setItems((p) => {
                        const a = [...p];
                        a[i] = initialItems[i] ? { ...initialItems[i] } : a[i];
                        return a;
                      });
                      setEditing((p) => ({ ...p, [i]: false }));
                      if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
                    }}
                    disabled={isPending}
                  >
                    Cancel
                  </button>
                ) : null}
                {(isNewItem(item) || hasChanges(i)) ? (
                  <button className="btn-primary" onClick={() => handleSave(i)} disabled={isPending}>
                    {isPending ? <Loader2 className="animate-spin" size={16} /> : (isNewItem(item) ? "Add Experience" : "Save")}
                  </button>
                ) : null}
              </>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
