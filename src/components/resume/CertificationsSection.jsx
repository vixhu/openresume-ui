import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { useAddCertification, useUpdateCertification, useDeleteCertification } from "../../hooks/useMutations";
import { getApiErrorMessage } from "../../utils/apiError";

const blank = () => ({ id: null, courseName: "", issuedBy: "", certificateURL: "" });
const normalize = (item) => ({
  courseName: item?.courseName || "",
  issuedBy: item?.issuedBy || "",
  certificateURL: item?.certificateURL || "",
});

export default function CertificationsSection({ certifications, userId, isAddingAny, setIsAddingAny }) {
  const [items, setItems] = useState([]);
  const [initialItems, setInitialItems] = useState([]);
  const [editing, setEditing] = useState({});
  const [errors, setErrors] = useState({});
  const addMut = useAddCertification();
  const updateMut = useUpdateCertification();
  const deleteMut = useDeleteCertification();

  useEffect(() => {
    const next = certifications?.length ? certifications : [];
    setItems(next);
    setInitialItems(next);
    setEditing({});
    setErrors({});
  }, [certifications]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };
  const isNewItem = (item) => !item?.id;
  const hasChanges = (i) => JSON.stringify(normalize(items[i])) !== JSON.stringify(normalize(initialItems[i]));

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
      updateMut.mutate(
        { id: item.id, ...payload },
        {
          onSuccess: () => {
            setEditing((p) => ({ ...p, [i]: false }));
            setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
          },
          onError: (err) => {
            setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not update certification.") }));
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
          setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not add certification.") }));
        },
      });
    }
  };

  const handleDelete = (i) => {
    const item = items[i];
    if (!window.confirm("Delete this certification?")) return;
    if (!item.id) {
      setItems((p) => p.filter((_, idx) => idx !== i));
      setIsAddingAny(false);
      return;
    }
    deleteMut.mutate(item.id, {
      onError: (err) => {
        setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not delete certification.") }));
      },
    });
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Certifications</h2>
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
          title="Add Certification"
          aria-label="Add Certification"
        >
          {addMut.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={18} />}
        </button>
      </div>
      {!items.length ? (
        <div className="update-empty">No certifications yet. Click "Add Certification" to create one.</div>
      ) : null}
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `cert-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Course Name *</label>
              <input className="input-field" placeholder="e.g. AWS Solutions Architect" value={item.courseName} onChange={(e) => set(i, "courseName", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
            <div className="field-group">
              <label className="input-label">Issued By *</label>
              <input className="input-field" placeholder="e.g. Amazon Web Services" value={item.issuedBy} onChange={(e) => set(i, "issuedBy", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
          </div>
          <div className="field-group">
            <label className="input-label">Certificate URL</label>
            <input className="input-field" placeholder="https://verify.example.com/..." value={item.certificateURL} onChange={(e) => set(i, "certificateURL", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
          </div>
          {errors[i] && <div className="field-error">{errors[i]}</div>}
          <div className="update-actions-end">
            <button className="btn-ghost btn-danger" onClick={() => handleDelete(i)} disabled={isPending} title="Delete Certification" aria-label="Delete Certification">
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
                title="Edit Certification"
                aria-label="Edit Certification"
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
                    {isPending ? <Loader2 className="animate-spin" size={16} /> : (isNewItem(item) ? "Add Certification" : "Save")}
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
