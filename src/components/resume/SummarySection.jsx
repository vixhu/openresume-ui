import { useState, useEffect } from "react";
import { Pencil, Loader2 } from "lucide-react";
import { useUpdateSummary } from "../../hooks/useMutations";

export default function SummarySection({ summary, userId }) {
  const [text, setText] = useState(summary?.summary || "");
  const [initialText, setInitialText] = useState(summary?.summary || "");
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const updateMut = useUpdateSummary();
  const isPending = updateMut.isPending;
  const hasChanges = text.trim() !== initialText.trim();

  // Sync when parent data refreshes (after mutation invalidation)
  useEffect(() => {
    const nextSummary = summary?.summary || "";
    setText(nextSummary);
    setInitialText(nextSummary);
    setIsEditing(false);
    setError("");
  }, [summary]);

  const handleSave = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Summary cannot be empty.");
      return;
    }
    setError("");

    if (!summary?.id) {
      setError("Summary cannot be updated because no summary record was found.");
      return;
    }

    updateMut.mutate(
      { 
        id: summary.id, 
        summary: trimmed,
        userId: userId ? Number(userId) : null
      },

      {
        onSuccess: () => {
          setInitialText(trimmed);
          setIsEditing(false);
        },
      },
    );
  };

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Summary</h2>
        {!isEditing ? (
          <button
            className="btn-primary"
            onClick={() => {
              setIsEditing(true);
              setError("");
            }}
            title="Edit Summary"
            aria-label="Edit Summary"
          >
            <Pencil size={16} />
          </button>
        ) : (
          <div className="update-actions-end">
            <button
              className="btn-ghost"
              onClick={() => {
                setText(initialText);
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
      <textarea
        className="input-field update-textarea"
        value={text}
        maxLength={300}
        readOnly={!isEditing}
        onChange={(e) => {
          setText(e.target.value);
          if (error) setError("");
        }}
        placeholder="Write a brief professional summary…"
      />
      {error && <div className="field-error">{error}</div>}
    </section>
  );
}
