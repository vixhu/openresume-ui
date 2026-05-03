function pickFirst(...values) {
  return values.find((value) => value !== undefined && value !== null);
}

function pickEntityId(item, keys = []) {
  if (!item || typeof item !== "object") return null;
  const candidates = keys.flatMap((key) => [
    item[key],
    item[`${key}Id`],
    item[`${key}_id`],
  ]);
  return pickFirst(item.id, item.Id, item.ID, ...candidates, null);
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function getPrimaryObject(payload) {
  if (!payload) return null;
  const first = Array.isArray(payload) ? payload[0] : payload;
  if (!first) return null;
  return first.resume || first;
}

function normalizeSummary(resume) {
  const summaries = asArray(resume?.summaries);
  const firstSummary = summaries[0] || null;
  const summaryObject =
    typeof resume?.summary === "object" && resume.summary
      ? resume.summary
      : null;
  const source = firstSummary || summaryObject;
  const summaryText = pickFirst(
    typeof resume?.summary === "string" ? resume.summary : undefined,
    source?.summary,
    source?.text,
    "",
  );

  return {
    id: pickEntityId(source, ["summary"]),
    summary: summaryText || "",
  };
}

function normalizeProfiles(resume) {
  const rawProfiles = pickFirst(resume?.profiles, resume?.profile);
  const raw = Array.isArray(rawProfiles)
    ? rawProfiles[0] || {}
    : rawProfiles || {};
  return {
    id: pickEntityId(raw, ["profile"]),
    userId: pickFirst(raw.userId, raw.user_id, raw.UserId, null),
    mobile: pickFirst(raw.mobile, raw.mobileNumber, "") || "",
    githubURL: pickFirst(raw.githubURL, raw.github_url, "") || "",
    linkedinURL: pickFirst(raw.linkedinURL, raw.linkedin_url, "") || "",
    twitterURL: pickFirst(raw.twitterURL, raw.twitter_url, "") || "",
    behanceURL: pickFirst(raw.behanceURL, raw.behance_url, "") || "",
  };
}

export function normalizeResumeData(payload) {
  const resume = getPrimaryObject(payload);
  if (!resume) return null;

  const user = resume.user || {};

  return {
    isActive: !!(resume.profiles?.isActive ?? resume.isActive),
    templateId:
      Number(
        pickFirst(
          resume.templateId,
          resume.template_id,
          resume.user?.templateId,
          resume.user?.template_id,
          1,
        ),
      ) || 1,
    user: {
      id: pickFirst(user.id, user.userId, user.user_id, user.UserId, null),
      username: pickFirst(user.username, user.userName, ""),
      email: pickFirst(user.email, ""),
      firstName: pickFirst(user.firstName, user.firstname, user.first_name, ""),
      lastName: pickFirst(user.lastName, user.lastname, user.last_name, ""),
      gender: user.gender || null,
      profile_image_url: (() => {
        const raw = pickFirst(user.profile_image_url, user.profileImageUrl, null);
        if (raw?.startsWith("/")) {
          const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
          return `${API_BASE_URL}${raw}`;
        }
        return raw;
      })(),
      avatar_type: user.avatar_type || null,
    },
    profiles: normalizeProfiles(resume),
    summary: normalizeSummary(resume),
    experiences: asArray(resume.experiences).map((item) => ({
      id: pickEntityId(item, ["experience"]),
      company: item.company || "",
      jobRole: item.jobRole || "",
      description: item.description || "",
      fromDate: item.fromDate || "",
      toDate: item.toDate || "",
      location: item.location || "",
      isPublic: item.isPublic,
    })),
    projects: asArray(resume.projects).map((item) => ({
      id: pickEntityId(item, ["project"]),
      projectName: item.projectName || "",
      projectURL: pickFirst(item.projectURL, item.projectUrl, "") || "",
      description: item.description || "",
      fromDate: item.fromDate || "",
      toDate: item.toDate || "",
      isPublic: item.isPublic,
    })),
    educations: asArray(resume.educations).map((item) => ({
      id: pickEntityId(item, ["education"]),
      degreeLevel:
        typeof item.degreeLevel === "string"
          ? item.degreeLevel
          : typeof item.degreeLevel === "number"
          ? item.degreeLevel
          : item.degreeLevelId || "",
      degreeLevelName:
        item.degreeLevelName ||
        (typeof item.degreeLevel === "string" ? item.degreeLevel : ""),
      stream:
        typeof item.stream === "string"
          ? item.stream
          : typeof item.stream === "number"
          ? item.stream
          : item.streamId || "",
      streamName:
        item.streamName || (typeof item.stream === "string" ? item.stream : ""),
      university:
        typeof item.university === "string"
          ? item.university
          : typeof item.university === "number"
          ? item.university
          : item.universityId || "",
      universityName:
        item.universityName ||
        (typeof item.university === "string" ? item.university : ""),
      fromDate: item.fromDate || "",
      toDate: item.toDate || "",
      cgpa: pickFirst(item.cgpa, ""),
      isPublic: item.isPublic,
    })),
    skills: asArray(resume.skills).map((item) => ({
      id: pickEntityId(item, ["skill"]),
      skillName:
        typeof item === "string"
          ? item
          : pickFirst(item.skillName, item.skill_name, ""),
      isPublic: item.isPublic,
    })),
    achievements: asArray(resume.achievements).map((item) => ({
      id: pickEntityId(item, ["achievement"]),
      achievementName: item.achievementName || "",
      date: item.date || "",
      isPublic: item.isPublic,
    })),
    certifications: asArray(resume.certifications).map((item) => ({
      id: pickEntityId(item, ["certification"]),
      courseName: item.courseName || "",
      issuedBy: item.issuedBy || "",
      certificateURL:
        pickFirst(item.certificateURL, item.certificateUrl, "") || "",
      isPublic: item.isPublic,
    })),
    languages: asArray(resume.languages).map((item) => ({
      id: pickEntityId(item, ["language"]),
      name: pickFirst(item.name, item.language, ""),
      level: pickFirst(item.level, item.proficiency, ""),
    })),
  };
}

export function formatResumeDate(dateStr) {
  if (!dateStr) return "Present";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function withDateRange(fromDate, toDate) {
  if (!fromDate && !toDate) return "";
  return `${formatResumeDate(fromDate)} - ${formatResumeDate(toDate)}`;
}

export function mapResumeToPreview(data) {
  if (!data) return null;
  const fullName = `${data.user.firstName} ${data.user.lastName}`.trim();

  return {
    name: fullName || data.user.email || data.user.username || "Your Name",
    title: data.experiences[0]?.jobRole || "",
    location: data.experiences[0]?.location || "",
    contact: {
      email: data.user.email || "",
      linkedin: data.profiles.linkedinURL || "",
      url: data.profiles.githubURL || "",
    },
    summary: data.summary.summary || "",
    experience: data.experiences.map((exp) => ({
      role: exp.jobRole,
      company: exp.company,
      duration: withDateRange(exp.fromDate, exp.toDate),
      bullets: exp.description ? [exp.description] : [],
    })),
    projects: data.projects.map((project) => ({
      projectName: project.projectName,
      projectUrl: project.projectURL,
      duration: withDateRange(project.fromDate, project.toDate),
      description: project.description,
    })),
    education: data.educations.map((education) => ({
      degree:
        education.degreeLevelName && education.streamName
          ? `${education.degreeLevelName} — ${education.streamName}`
          : education.degreeLevelName || education.streamName || "Degree",
      institution: education.universityName || "University",
      duration: withDateRange(education.fromDate, education.toDate),
    })),
    skills: data.skills.map((skill) => skill.skillName).filter(Boolean),
    achievements: data.achievements.map((achievement) => ({
      title: achievement.achievementName,
      description: achievement.date
        ? `${achievement.achievementName} (${achievement.date})`
        : achievement.achievementName,
    })),
    certifications: data.certifications.map((certification) => ({
      title: certification.courseName,
      issuer: certification.issuedBy,
      url: certification.certificateURL,
    })),
  };
}
