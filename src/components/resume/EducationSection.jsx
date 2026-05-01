import { useState, useEffect, useCallback, useRef } from "react";
import { Plus, Pencil, Trash2, Loader2, Search } from "lucide-react";
import { useAddEducation, useUpdateEducation, useDeleteEducation } from "../../hooks/useMutations";
import { useDegreeLevels } from "../../hooks/useResume";
import { getApiErrorMessage } from "../../utils/apiError";
import api from "../../api";

const blank = () => ({
  id: null,
  degreeLevel: "",
  stream: "",
  university: "",
  universityName: "",
  fromDate: "",
  toDate: "",
  cgpa: "",
});

function parseNum(v) {
  if (v === "" || v == null) return null;
  const n = Number(v);
  return Number.isNaN(n) ? null : n;
}

function getOptionId(option) {
  return (
    option?.id ??
    option?.value ??
    option?.degreeLevelId ??
    option?.degree_level_id ??
    option?.streamId ??
    option?.stream_id ??
    option?.universityId ??
    option?.university_id ??
    ""
  );
}

function getOptionLabel(option) {
  return (
    option?.name ??
    option?.label ??
    option?.degreeName ??
    option?.degreeLevel ??
    option?.degree_level ??
    option?.streamName ??
    option?.stream_name ??
    option?.universityName ??
    option?.university_name ??
    ""
  );
}

function toOptions(payload, ...keys) {
  for (const key of keys) {
    const data = payload?.[key];
    if (Array.isArray(data) && data.length) return data;
  }
  return Array.isArray(payload) ? payload : [];
}

const normalize = (item) => ({
  degreeLevel: item?.degreeLevel || "",
  stream: item?.stream || "",
  university: item?.university || "",
  universityName: item?.universityName || "",
  fromDate: item?.fromDate || "",
  toDate: item?.toDate || "",
  cgpa: item?.cgpa || "",
});

export default function EducationSection({ educations, userId, isAddingAny, setIsAddingAny }) {
  const [items, setItems] = useState([]);
  const [initialItems, setInitialItems] = useState([]);
  const [editing, setEditing] = useState({});
  const [errors, setErrors] = useState({});

  const [uniQueries, setUniQueries] = useState({});
  const [uniResults, setUniResults] = useState({});
  const [streamOptions, setStreamOptions] = useState({});
  const [streamLoaded, setStreamLoaded] = useState({});

  const addMut = useAddEducation();
  const updateMut = useUpdateEducation();
  const deleteMut = useDeleteEducation();

  const { data: degreeLevelsData } = useDegreeLevels();
  const degreeLevels = toOptions(degreeLevelsData, "universities", "degree_levels", "degreeLevels", "results");

  const fetchStreamsFor = useCallback(async (i, degreeLevel) => {
    if (!degreeLevel) {
      setStreamOptions((p) => ({ ...p, [i]: [] }));
      setStreamLoaded((p) => ({ ...p, [i]: true }));
      return;
    }
    try {
      const res = await api.get("/profiles/stream", {
        params: { degree_level: degreeLevel, degreeLevelId: degreeLevel },
      });
      const streams = toOptions(res.data, "streams", "streams_data", "universities", "results");
      setStreamOptions((p) => ({ ...p, [i]: streams }));
    } catch {
      setStreamOptions((p) => ({ ...p, [i]: [] }));
    } finally {
      setStreamLoaded((p) => ({ ...p, [i]: true }));
    }
  }, []);

  const prevEducationsRef = useRef(educations);

  const repair = useCallback((list) => {
    if (!degreeLevels.length) return list;
    return list.map((item) => {
      let { degreeLevel, degreeLevelName } = item;
      
      // If degreeLevel is empty but degreeLevelName exists, try to find its ID
      if (!degreeLevel && degreeLevelName) {
        const match = degreeLevels.find(d => getOptionLabel(d) === degreeLevelName);
        if (match) {
          degreeLevel = getOptionId(match);
        }
      }
      return { ...item, degreeLevel };
    });
  }, [degreeLevels]);

  useEffect(() => {
    const isNewData = JSON.stringify(educations) !== JSON.stringify(prevEducationsRef.current);
    
    if (isNewData || items.length === 0) {
      const next = Array.isArray(educations)
        ? educations.map((item) => ({
            ...item,
            universityName: item.universityName || (typeof item.university === "string" ? item.university : ""),
          }))
        : [];
      
      const repaired = repair(next);
      setItems(repaired);
      setInitialItems(repaired);
      setEditing({});
      setErrors({});
      prevEducationsRef.current = educations;
      
      // Auto-fetch streams for existing items if not already loaded
      repaired.forEach((item, i) => {
        if (item.degreeLevel && !streamLoaded[i]) {
          fetchStreamsFor(i, item.degreeLevel);
        }
      });
    }
  }, [educations, fetchStreamsFor, repair, streamLoaded, items.length]);

  // Separate effect to repair missing stream IDs when options arrive
  useEffect(() => {
    setItems((current) => {
      let changed = false;
      const updated = current.map((item, i) => {
        if (item.id && !item.stream && item.streamName) {
          const sOpts = streamOptions[i] || [];
          if (sOpts.length) {
            const match = sOpts.find(s => getOptionLabel(s) === item.streamName);
            if (match) {
              changed = true;
              return { ...item, stream: getOptionId(match) };
            }
          }
        }
        return item;
      });
      return changed ? updated : current;
    });
  }, [streamOptions]);

  const set = (i, field, value) => {
    setItems((p) => {
      const a = [...p];
      a[i] = { ...a[i], [field]: value };
      return a;
    });
    if (errors[i]) {
      setErrors((p) => {
        const e = { ...p };
        delete e[i];
        return e;
      });
    }
  };

  const isNewItem = (item) => !item?.id;
  const hasChanges = (i) =>
    JSON.stringify(normalize(items[i])) !== JSON.stringify(normalize(initialItems[i]));

  const validate = (item) => {
    const errs = [];
    if (!parseNum(item.degreeLevel)) errs.push("Degree level is required");
    if (!parseNum(item.stream)) errs.push("Stream is required");
    if (!parseNum(item.university)) errs.push("University is required");
    if (item.toDate && item.fromDate && item.toDate < item.fromDate) {
      errs.push("End date cannot be before start date");
    }
    return errs;
  };

  const handleDegreeChange = useCallback(async (i, value) => {
    set(i, "degreeLevel", value);
    set(i, "stream", "");
    setStreamLoaded((p) => ({ ...p, [i]: false }));
    await fetchStreamsFor(i, value);
  }, [fetchStreamsFor]);

  const handleSearchUniversity = useCallback(async (i, overrideQuery) => {
    const query = (overrideQuery ?? uniQueries[i] ?? "").trim();
    if (!query) return;
    try {
      const res = await api.get("/profiles/university", { params: { search: query } });
      setUniResults((p) => ({ ...p, [i]: toOptions(res.data, "universities", "results") }));
    } catch {
      setUniResults((p) => ({ ...p, [i]: [] }));
    }
  }, [uniQueries]);

  const handleSave = (i) => {
    const item = items[i];
    const validationErrors = validate(item);
    if (validationErrors.length) {
      setErrors((p) => ({ ...p, [i]: validationErrors.join(". ") }));
      return;
    }

    const payload = {
      degreeLevel: parseNum(item.degreeLevel),
      stream: parseNum(item.stream),
      university: parseNum(item.university),
      fromDate: item.fromDate || null,
      toDate: item.toDate || null,
      cgpa: parseNum(item.cgpa),
      userId: userId ? Number(userId) : null,
    };

    if (item.id) {
      updateMut.mutate(
        { id: item.id, ...payload },
        {
          onSuccess: () => {
            setEditing((p) => ({ ...p, [i]: false }));
            setErrors((p) => {
              const e = { ...p };
              delete e[i];
              return e;
            });
          },
          onError: (err) => {
            setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not update education.") }));
          },
        },
      );
    } else {
      addMut.mutate(payload, {
        onSuccess: () => {
          setIsAddingAny(false);
        },
        onError: (err) => {
          setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not add education.") }));
        },
      });
    }
  };

  const handleDelete = (i) => {
    const item = items[i];
    if (!window.confirm("Delete this education?")) return;

    if (!item.id) {
      setItems((p) => p.filter((_, idx) => idx !== i));
      setIsAddingAny(false);
      return;
    }

    deleteMut.mutate(item.id, {
      onError: (err) => {
        setErrors((p) => ({ ...p, [i]: getApiErrorMessage(err, "Could not delete education.") }));
      },
    });
  };

  const isPending = addMut.isPending || updateMut.isPending || deleteMut.isPending;

  return (
    <section className="update-card">
      <div className="update-card-head">
        <h2 className="update-card-title">Educations</h2>
        <button
          className="btn-ghost"
          onClick={() => {
            setItems((p) => [blank(), ...p]);
            setInitialItems((p) => [blank(), ...p]);
            setEditing({});
            setErrors({});
            setUniQueries({});
            setUniResults({});
            setStreamOptions({});
            setStreamLoaded({});
            setIsAddingAny(true);
          }}
          disabled={isPending || isAddingAny}
          title="Add Education"
          aria-label="Add Education"
        >
          {addMut.isPending ? <Loader2 className="animate-spin" size={16} /> : <Plus size={18} />}
        </button>
      </div>

      {!items.length ? (
        <div className="update-empty">No educations yet. Click "Add Education" to create one.</div>
      ) : null}

      {items.map((item, i) => (
        <div className="update-item" key={item.id || `edu-${i}`}>
          <div className="update-field-row-3">
            <div className="field-group">
              <label className="input-label">Degree Level</label>
              <select
                className="input-field"
                value={item.degreeLevel}
                onChange={(e) => handleDegreeChange(i, e.target.value)}
                disabled={!isNewItem(item) && !editing[i]}
              >
                <option value="">Select degree</option>
                {degreeLevels.map((d) => (
                  <option key={getOptionId(d)} value={getOptionId(d)}>
                    {getOptionLabel(d) || `Degree ${getOptionId(d)}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="field-group">
              <label className="input-label">Stream</label>
              <select
                className="input-field"
                value={item.stream}
                onChange={(e) => set(i, "stream", e.target.value)}
                disabled={!isNewItem(item) && !editing[i]}
              >
                <option value="">Select stream</option>
                {(streamOptions[i] || []).map((s) => (
                  <option key={getOptionId(s)} value={getOptionId(s)}>
                    {getOptionLabel(s) || `Stream ${getOptionId(s)}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="field-group">
              <label className="input-label">College / University</label>
              <div style={{ position: "relative" }}>
                <input
                  className="input-field"
                  placeholder="Search and select college…"
                  value={item.universityName || ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    set(i, "universityName", value);
                    set(i, "university", "");
                    setUniQueries((p) => ({ ...p, [i]: value }));
                    if (value.trim().length >= 2) {
                      handleSearchUniversity(i, value);
                    } else {
                      setUniResults((p) => ({ ...p, [i]: [] }));
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSearchUniversity(i, item.universityName || "");
                    }
                  }}
                  readOnly={!isNewItem(item) && !editing[i]}
                />
                {(uniResults[i] || []).length > 0 && (
                  <div className="update-result-list">
                    {uniResults[i].map((u) => (
                      <button
                        key={getOptionId(u)}
                        className="update-result-item"
                        onClick={() => {
                          set(i, "university", getOptionId(u));
                          set(i, "universityName", getOptionLabel(u));
                          setUniQueries((p) => ({
                            ...p,
                            [i]: getOptionLabel(u),
                          }));
                          setUniResults((p) => ({ ...p, [i]: [] }));
                        }}
                        disabled={!isNewItem(item) && !editing[i]}
                      >
                        {getOptionLabel(u) || getOptionId(u)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="update-field-row-3">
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
            <div className="field-group">
              <label className="input-label">CGPA</label>
              <input
                className="input-field"
                placeholder="e.g. 3.8"
                value={item.cgpa}
                onChange={(e) => set(i, "cgpa", e.target.value)}
                readOnly={!isNewItem(item) && !editing[i]}
              />
            </div>
          </div>

          {errors[i] ? <div className="field-error">{errors[i]}</div> : null}

          <div className="update-actions-end">
            <button className="btn-ghost btn-danger" onClick={() => handleDelete(i)} disabled={isPending} title="Delete Education" aria-label="Delete Education">
              <Trash2 size={16} />
            </button>

            {!isNewItem(item) && !editing[i] ? (
              <button
                className="btn-primary"
                onClick={() => {
                  setEditing((p) => ({ ...p, [i]: true }));
                  if (errors[i]) {
                    setErrors((p) => {
                      const e = { ...p };
                      delete e[i];
                      return e;
                    });
                  }
                }}
                disabled={isPending}
                title="Edit Education"
                aria-label="Edit Education"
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
                      if (errors[i]) {
                        setErrors((p) => {
                          const e = { ...p };
                          delete e[i];
                          return e;
                        });
                      }
                    }}
                    disabled={isPending}
                  >
                    Cancel
                  </button>
                ) : null}

                {(isNewItem(item) || hasChanges(i)) ? (
                  <button className="btn-primary" onClick={() => handleSave(i)} disabled={isPending}>
                    {isPending ? <Loader2 className="animate-spin" size={16} /> : (isNewItem(item) ? "Add Education" : "Save")}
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
