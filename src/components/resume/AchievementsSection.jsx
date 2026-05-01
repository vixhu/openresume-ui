import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { useAddAchievement, useUpdateAchievement, useDeleteAchievement } from "../../hooks/useMutations";
import { getApiErrorMessage } from "../../utils/apiError";

const blank = () => ({ id: null, achievementName: "", date: "" });
const normalize = (item) => ({
  achievementName: item?.achievementName || "",
  date: item?.date || "",
});

export default function AchievementsSection({ achievements, userId, isAddingAny, setIsAddingAny }) {
  const [items, setItems] = useState([]);
  const [initialItems, setInitialItems] = useState([]);
  const [editing, setEditing] = useState({});
  const [errors, setErrors] = useState({});
  const addMut = useAddAchievement();
  const updateMut = useUpdateAchievement();
  const deleteMut = useDeleteAchievement();

  useEffect(() => {
    const next = achievements?.length ? achievements : [];
    setItems(next);
    setInitialItems(next);
    setEditing({});
    setErrors({});
  }, [achievements]);

  const set = (i, field, value) => {
    setItems((p) => { const a = [...p]; a[i] = { ...a[i], [field]: value }; return a; });
    if (errors[i]) setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
  };
  const isNewItem = (item) => !item?.id;
  const hasChanges = (i) => JSON.stringify(normalize(items[i])) !== JSON.stringify(normalize(initialItems[i]));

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
      updateMut.mutate(
        { id: item.id, ...payload },
        {
          onSuccess: () => {
            setEditing((p) => ({ ...p, [i]: false }));
            setErrors((p) => { const e = { ...p }; delete e[i]; return e; });
          },
          onError: (err) => {
            setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not update achievement.") }));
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
          setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not add achievement.") }));
        },
      });
    }
  };

  const handleDelete = (i) => {
    const item = items[i];
    if (!window.confirm("Delete this achievement?")) return;
    if (!item.id) {
      setItems((p) => p.filter((_, idx) => idx !== i));
      setIsAddingAny(false);
      return;
    }
    deleteMut.mutate(item.id, {
      onError: (err) => {
        setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not delete achievement.") }));
      },
    });
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Achievements</h2>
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
          title="Add Achievement"
          aria-label="Add Achievement"
        >
          {addMut.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={18} />}
        </button>
      </div>
      {!items.length ? (
        <div className="update-empty">No achievements yet. Click "Add Achievement" to create one.</div>
      ) : null}
      {items.map((item, i) => (
        <div className="update-item" key={item.id || `ach-${i}`}>
          <div className="update-field-row">
            <div className="field-group">
              <label className="input-label">Achievement Name *</label>
              <input className="input-field" placeholder="e.g. Employee of the Year" value={item.achievementName} onChange={(e) => set(i, "achievementName", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
            <div className="field-group">
              <label className="input-label">Date</label>
              <input className="input-field" type="date" value={item.date || ""} onChange={(e) => set(i, "date", e.target.value)} readOnly={!isNewItem(item) && !editing[i]} />
            </div>
          </div>
          {errors[i] && <div className="field-error">{errors[i]}</div>}
          <div className="update-actions-end">
            <button className="btn-ghost btn-danger" onClick={() => handleDelete(i)} disabled={isPending} title="Delete Achievement" aria-label="Delete Achievement">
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
                title="Edit Achievement"
                aria-label="Edit Achievement"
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
                    {isPending ? <Loader2 className="animate-spin" size={16} /> : (isNewItem(item) ? "Add Achievement" : "Save")}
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
