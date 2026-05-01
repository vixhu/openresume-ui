import api from "../api";

// ─── Resume Data ────────────────────────────────────────────────────────────────
export const fetchResume = async () => {
  const { data } = await api.get("/profiles/");
  return data;
};

export const fetchPublicResume = async (username) => {
  const { data } = await api.get(`/profiles/public/${username}`);
  return data;
};

// ─── Summary ────────────────────────────────────────────────────────────────────
export const createSummary = async (summary) => {
  const { data } = await api.post("/summaries/", null, {
    params: { summary },
  });
  return data;
};

export const updateSummary = async ({ id, summary }) => {
  const { data } = await api.put(`/summaries/${id}`, null, {
    params: { summary },
  });
  return data;
};

// ─── Profile ────────────────────────────────────────────────────────────────────
export const createProfile = async (payload) => {
  const userIdNum = payload?.userId ? Number(payload.userId) : null;
  const body = {
    ...payload,
    ...(userIdNum ? { userId: userIdNum, UserId: userIdNum } : {}),
  };
  const { data } = await api.post("/profiles/", body);
  return data;
};

export const updateProfile = async ({ id, ...payload }) => {
  const userIdNum = payload?.userId ? Number(payload.userId) : null;
  const body = {
    ...payload,
    ...(userIdNum ? { userId: userIdNum, UserId: userIdNum } : {}),
  };
  const { data } = await api.put(`/profiles/${id}`, body);
  return data;
};

export const toggleVisibility = async () => {
  const { data } = await api.post("/profiles/toggle-visibility");
  return data;
};

export const toggleItemVisibility = async (payload) => {
  const { data } = await api.post("/portfolio/toggle-visibility", payload);
  return data;
};

// ─── Skills ─────────────────────────────────────────────────────────────────────
export const addSkill = async (skillName) => {
  const { data } = await api.post("/skills/", { skillName });
  return data;
};

export const deleteSkill = async (id) => {
  const { data } = await api.delete(`/skills/${id}`);
  return data;
};

// ─── Experiences ────────────────────────────────────────────────────────────────
export const addExperience = async (payload) => {
  const { data } = await api.post("/experiences/", payload);
  return data;
};

export const updateExperience = async ({ id, ...payload }) => {
  const { data } = await api.put(`/experiences/${id}`, payload);
  return data;
};

export const deleteExperience = async (id) => {
  const { data } = await api.delete(`/experiences/${id}`);
  return data;
};

// ─── Projects ───────────────────────────────────────────────────────────────────
export const addProject = async (payload) => {
  const { data } = await api.post("/projects/", payload);
  return data;
};

export const updateProject = async ({ id, ...payload }) => {
  const { data } = await api.put(`/projects/${id}`, payload);
  return data;
};

export const deleteProject = async (id) => {
  const { data } = await api.delete(`/projects/${id}`);
  return data;
};

// ─── Educations ─────────────────────────────────────────────────────────────────
export const addEducation = async (payload) => {
  const { data } = await api.post("/educations/", payload);
  return data;
};

export const updateEducation = async ({ id, ...payload }) => {
  const { data } = await api.put(`/educations/${id}`, payload);
  return data;
};

export const deleteEducation = async (id) => {
  const { data } = await api.delete(`/educations/${id}`);
  return data;
};

// ─── Achievements ───────────────────────────────────────────────────────────────
export const addAchievement = async (payload) => {
  const { data } = await api.post("/achievements/", payload);
  return data;
};

export const updateAchievement = async ({ id, ...payload }) => {
  const { data } = await api.put(`/achievements/${id}`, payload);
  return data;
};

export const deleteAchievement = async (id) => {
  const { data } = await api.delete(`/achievements/${id}`);
  return data;
};

// ─── Certifications ─────────────────────────────────────────────────────────────
export const addCertification = async (payload) => {
  const { data } = await api.post("/certifications/", payload);
  return data;
};

export const updateCertification = async ({ id, ...payload }) => {
  const { data } = await api.put(`/certifications/${id}`, payload);
  return data;
};

export const deleteCertification = async (id) => {
  const { data } = await api.delete(`/certifications/${id}`);
  return data;
};

// ─── Templates ──────────────────────────────────────────────────────────────────
export const fetchTemplates = async () => {
  const { data } = await api.get("/portfolio/templates");
  return data;
};

export const updateTemplate = async (templateId) => {
  const { data } = await api.post("/portfolio/update-template", { templateId });
  return data;
};

// ─── Lookups (Education dropdowns) ──────────────────────────────────────────────
export const fetchDegreeLevels = async () => {
  const { data } = await api.get("/profiles/degree-levels");
  return data;
};

export const fetchStreams = async (degreeLevelId) => {
  const { data } = await api.get("/profiles/stream", {
    params: { degree_level: degreeLevelId },
  });
  return data;
};

export const searchUniversities = async (query) => {
  const { data } = await api.get("/profiles/university", {
    params: { search: query },
  });
  return data;
};

// ─── Settings ──────────────────────────────────────────────────────────────────
export const fetchSettings = async () => {
  const { data } = await api.get("/settings");
  return data;
};

export const updateUsername = async (username) => {
  const { data } = await api.post("/settings/update-username", { username });
  return data;
};

export const updateEmail = async (email) => {
  const { data } = await api.post("/settings/update-email", { email });
  return data;
};

export const updatePassword = async (password) => {
  const { data } = await api.post("/settings/update-password", { password });
  return data;
};

export const updateFirstname = async (firstname) => {
  const { data } = await api.post("/settings/update-firstname", { firstname });
  return data;
};

export const updateLastname = async (lastname) => {
  const { data } = await api.post("/settings/update-lastname", { lastname });
  return data;
};

export const uploadProfileImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post("/settings/upload-profile-image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const setAvatar = async (seed) => {
  const { data } = await api.post("/settings/set-avatar", null, {
    params: { seed },
  });
  return data;
};

export const fetchProfileImage = async () => {
  const { data } = await api.get("/settings/profile-image");
  return data;
};

export const deleteProfileImage = async () => {
  const { data } = await api.delete("/settings/profile-image");
  return data;
};
