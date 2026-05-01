import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { useAddProject, useUpdateProject, useDeleteProject } from "../../hooks/useMutations";
import { getApiErrorMessage } from "../../utils/apiError";

const blank = () => ({ id: null, projectName: "", projectURL: "", description: "", fromDate: "", toDate: "" });
const normalize = (item) => ({
  projectName: item?.projectName || "",
  projectURL: item?.projectURL || "",
  description: item?.description || "",
  fromDate: item?.fromDate || "",
  toDate: item?.toDate || "",
});

export default function ProjectsSection({ projects, userId, isAddingAny, setIsAddingAny }) {
  const [items, setItems] = useState([]);
  const [initialItems, setInitialItems] = useState([]);
  const [editing, setEditing] = useState({});
  const [errors, setErrors] = useState({});
  const addMut = useAddProject();
  const updateMut = useUpdateProject();
  const deleteMut = useDeleteProject();

  useEffect(() => {
    const next = projects?.length ? projects : [];
    setItems(next);
    setInitialItems(next);
    setEditing({});
    setErrors({});
  }, [projects]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };
  const isNewItem = (item) => !item?.id;
  const hasChanges = (i) => JSON.stringify(normalize(items[i])) !== JSON.stringify(normalize(initialItems[i]));

  const validate = (item) => {
    const errs = [];
    if (!item.projectName?.trim()) errs.push("Project name is required");
    if (item.toDate && item.fromDate && item.toDate < item.fromDate) errs.push("End date cannot be before start date");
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
      projectName: item.projectName, projectURL: item.projectURL || "",
      description: item.description || "", fromDate: item.fromDate || null, toDate: item.toDate || null,
      userId: userId ? Number(userId) : null,
    };

    if (item.id) {
      updateMut.mutate(
        { id: item.id, ...payload },
        {
          onSuccess: () => {
            setEditing((p) => ({ ...p, [i]: false }));
            setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
          },
          onError: (err) => {
            setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not update project.") }));
          },
        },
      );
    } else {
      addMut.mutate(payload, {
        onSuccess: () => {
          setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
          setIsAddingAny(false);
        },
        onError: (err) => {
          setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not add project.") }));
        },
      });
    }
  };

  const handleDelete = (i) => {
    const item = items[i];
    if (!window.confirm("Delete this project?")) return;
    if (!item.id) {
      setItems((p) => p.filter((_, idx) => idx !== i));
      setIsAddingAny(false);
      return;
    }
    deleteMut.mutate(item.id, {
      onError: (err) => {
        setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not delete project.") }));
      },
    });
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Projects</h2>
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
          title="Add Project"
          aria-label="Add Project"
        >
          {addMut.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={18} />}
        </button>
      </div>
      {!items.length ? (
        <div className="update-empty">No projects yet. Click "Add Project" to create one.</div>
      ) : null}
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `proj-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Project Name *</label>
              <input className="input-field" placeholder="Project name" value={item.projectName} onChange={(e) => set(i, "projectName", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
            <div className="field-group">
              <label className="input-label">Project URL</label>
              <input className="input-field" placeholder="https://..." value={item.projectURL} onChange={(e) => set(i, "projectURL", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
          </div>
          <div className="update-field-row">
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
            <textarea className="input-field update-textarea" placeholder="Describe the project…" value={item.description} onChange={(e) => set(i, "description", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
          </div>
          {errors[i] && <div className="field-error">{errors[i]}</div>}
          <div className="update-actions-end">
            <button className="btn-ghost btn-danger" onClick={() => handleDelete(i)} disabled={isPending} title="Delete Project" aria-label="Delete Project">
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
                title="Edit Project"
                aria-label="Edit Project"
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
                    {isPending ? <Loader2 className="animate-spin" size={16} /> : (isNewItem(item) ? "Add Project" : "Save")}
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
