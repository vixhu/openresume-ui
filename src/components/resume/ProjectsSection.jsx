import { useState, useEffect } from "react";
import { useAddProject, useUpdateProject, useDeleteProject } from "../../hooks/useMutations";

const blank = () => ({ id: null, projectName: "", projectURL: "", description: "", fromDate: "", toDate: "" });

export default function ProjectsSection({ projects, userId }) {
  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState({});
  const addMut = useAddProject();
  const updateMut = useUpdateProject();
  const deleteMut = useDeleteProject();

  useEffect(() => {
    setItems(projects?.length ? projects : [blank()]);
    setErrors({});
  }, [projects]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };

  const validate = (item) => {
    const errs = [];
    if (!item.projectName?.trim()) errs.push("Project name is required");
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
      // EXISTING → PUT
      updateMut.mutate({ id: item.id, ...payload });
    } else {
      // NEW → POST
      addMut.mutate(payload);
    }
  };

  const handleDelete = (i) => {
    const item = items[i];
    if (!item.id) { setItems((p) => p.filter((_, idx) => idx !== i)); return; }
    if (!window.confirm("Delete this project?")) return;
    deleteMut.mutate(item.id);
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Projects</h2>
        <button className="btn-ghost" onClick={() => setItems((p) => [blank(), ...p])}>Add Project</button>
      </div>
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `proj-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Project Name *</label>
              <input className="input-field" placeholder="Project name" value={item.projectName} onChange={(e) => set(i, "projectName", e.target.value)} />
            </div>
            <div className="field-group">
              <label className="input-label">Project URL</label>
              <input className="input-field" placeholder="https://..." value={item.projectURL} onChange={(e) => set(i, "projectURL", e.target.value)} />
            </div>
          </div>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">From</label>
              <input className="input-field" type="date" value={item.fromDate || ""} onChange={(e) => set(i, "fromDate", e.target.value)} />
            </div>
            <div className="field-group">
              <label className="input-label">To</label>
              <input className="input-field" type="date" value={item.toDate || ""} onChange={(e) => set(i, "toDate", e.target.value)} />
            </div>
          </div>
          <div className="field-group">
            <label className="input-label">Description</label>
            <textarea className="input-field update-textarea" placeholder="Describe the project…" value={item.description} onChange={(e) => set(i, "description", e.target.value)} />
          </div>
          {errors[i] && <div className="field-error">{errors[i]}</div>}
          <div className="update-actions-end">
            <button className="btn-ghost btn-danger" onClick={() => handleDelete(i)} disabled={isPending}>Delete</button>
            <button className="btn-primary" onClick={() => handleSave(i)} disabled={isPending}>
              {isPending ? "Saving…" : item.id ? "Update" : "Save"}
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
