import { useState, useEffect } from "react";
import { useAddCertification, useUpdateCertification, useDeleteCertification } from "../../hooks/useMutations";

const blank = () => ({ id: null, courseName: "", issuedBy: "", certificateURL: "" });

export default function CertificationsSection({ certifications, userId }) {
  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState({});
  const addMut = useAddCertification();
  const updateMut = useUpdateCertification();
  const deleteMut = useDeleteCertification();

  useEffect(() => {
    setItems(certifications?.length ? certifications : [blank()]);
    setErrors({});
  }, [certifications]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };

  const validate = (item) => {
    const errs = [];
    if (!item.courseName?.trim()) errs.push("Course name is required");
    if (!item.issuedBy?.trim()) errs.push("Issuer is required");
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
      courseName: item.courseName,
      issuedBy: item.issuedBy,
      certificateURL: item.certificateURL || "",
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
    if (!window.confirm("Delete this certification?")) return;
    deleteMut.mutate(item.id);
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Certifications</h2>
        <button className="btn-ghost" onClick={() => setItems((p) => [...p, blank()])}>Add Certification</button>
      </div>
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `cert-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Course Name *</label>
              <input className="input-field" placeholder="e.g. AWS Solutions Architect" value={item.courseName} onChange={(e) => set(i, "courseName", e.target.value)} />
            </div>
            <div className="field-group">
              <label className="input-label">Issued By *</label>
              <input className="input-field" placeholder="e.g. Amazon Web Services" value={item.issuedBy} onChange={(e) => set(i, "issuedBy", e.target.value)} />
            </div>
          </div>
          <div className="field-group">
            <label className="input-label">Certificate URL</label>
            <input className="input-field" placeholder="https://verify.example.com/..." value={item.certificateURL} onChange={(e) => set(i, "certificateURL", e.target.value)} />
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
