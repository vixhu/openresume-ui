import { useState } from "react";
import { Plus, X, Loader2 } from "lucide-react";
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
      </div>
      
      <div className="update-inline" style={{ marginTop: "4px" }}>
        <input
          className="input-field"
          placeholder="Add a skill (e.g. React, Python)"
          value={newSkill}
          onChange={(e) => { setNewSkill(e.target.value); if (error) setError(""); }}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAdd(); } }}
          style={{ flex: 1 }}
        />
        <button
          className="btn-primary"
          onClick={handleAdd}
          disabled={addMut.isPending}
          title="Add Skill"
          aria-label="Add Skill"
          style={{ minWidth: "44px" }}
        >
          {addMut.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={18} />}
        </button>
      </div>
      
      {error && <div className="field-error">{error}</div>}
      
      <div className="skill-list" style={{ marginTop: "8px" }}>
        {skills.length ? (
          skills.map((skill, i) => (
            <span key={skill.id || `${skill.skillName}-${i}`} className="skill-pill-manage">
              {skill.skillName}
              {skill.id && (
                <button 
                  className="skill-delete" 
                  onClick={() => handleDelete(skill.id)} 
                  disabled={deleteMut.isPending} 
                  title="Delete skill"
                >
                  <X size={12} strokeWidth={3} />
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
