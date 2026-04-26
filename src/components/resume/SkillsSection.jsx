import { useState } from "react";
import { useAddSkill, useDeleteSkill } from "../../hooks/useMutations";

export default function SkillsSection({ skills }) {
  const [newSkill, setNewSkill] = useState("");
  const [error, setError] = useState("");
  const addMut = useAddSkill();
  const deleteMut = useDeleteSkill();

  const handleAdd = () => {
    const name = newSkill.trim();
    if (!name) {
      setError("Skill name cannot be empty.");
      return;
    }
    setError("");
    // Always POST — skills don't have update, only add/delete
    addMut.mutate(name, { onSuccess: () => setNewSkill("") });
  };

  const handleDelete = (id) => {
    if (!id) return;
    if (!window.confirm("Delete this skill?")) return;
    deleteMut.mutate(id);
  };

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Skills</h2>
        <button
          className="btn-ghost"
          onClick={handleAdd}
          disabled={addMut.isPending}
          title="Add Skill"
          aria-label="Add Skill"
        >
          {addMut.isPending ? "…" : "➕"}
        </button>
      </div>
      <div className="update-inline">
        <input
          className="input-field"
          placeholder="Type a skill and press Enter"
          value={newSkill}
          onChange={(e) => { setNewSkill(e.target.value); if (error) setError(""); }}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAdd(); } }}
        />
      </div>
      {error && <div className="field-error">{error}</div>}
      <div className="skill-list">
        {skills.length ? (
          skills.map((skill, i) => (
            <span key={skill.id || `${skill.skillName}-${i}`} className="skill-pill-manage">
              {skill.skillName}
              {skill.id && (
                <button className="skill-delete" onClick={() => handleDelete(skill.id)} disabled={deleteMut.isPending} title="Delete skill">
                  ×
                </button>
              )}
            </span>
          ))
        ) : (
          <span className="update-empty">No skills added yet.</span>
        )}
      </div>
    </section>
  );
}
