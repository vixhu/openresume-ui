import { useState, useEffect } from "react";
import { useAddAchievement, useUpdateAchievement, useDeleteAchievement } from "../../hooks/useMutations";

const blank = () => ({ id: null, achievementName: "", date: "" });

export default function AchievementsSection({ achievements, userId }) {
  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState({});
  const addMut = useAddAchievement();
  const updateMut = useUpdateAchievement();
  const deleteMut = useDeleteAchievement();

  useEffect(() => {
    setItems(achievements?.length ? achievements : [blank()]);
    setErrors({});
  }, [achievements]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };

  const handleSave = (i) => {
    const item = items[i];
    if (!item.achievementName?.trim()) {
      setErrors((p) => ({ ...p, [i]: "Achievement name is required" }));
      return;
    }
    setErrors((p) => { const e = { ...p }; delete e[i]; return e; });

    const payload = {
      achievementName: item.achievementName,
      date: item.date || null,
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
    if (!window.confirm("Delete this achievement?")) return;
    deleteMut.mutate(item.id);
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Achievements</h2>
        <button className="btn-ghost" onClick={() => setItems((p) => [...p, blank()])}>Add Achievement</button>
      </div>
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `ach-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Achievement Name *</label>
              <input className="input-field" placeholder="e.g. Employee of the Year" value={item.achievementName} onChange={(e) => set(i, "achievementName", e.target.value)} />
            </div>
            <div className="field-group">
              <label className="input-label">Date</label>
              <input className="input-field" type="date" value={item.date || ""} onChange={(e) => set(i, "date", e.target.value)} />
            </div>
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
