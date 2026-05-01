import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiErrorMessage } from "../utils/apiError";
import * as resumeApi from "../api/resumeApi";

function useResumeMutation(
  mutationFn,
  { successMessage, errorFallback, showToast = true, showErrorToast = true } = {},
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (res) => {
      if (showToast) {
        const message = res?.message || successMessage || "Saved successfully.";
        toast.success(message);
      }
      queryClient.invalidateQueries({ queryKey: ["resume"] });
      queryClient.invalidateQueries({ queryKey: ["settings"] });
    },
    onError: (err) => {
      if (showErrorToast) {
        const message = getApiErrorMessage(
          err,
          errorFallback || "Something went wrong.",
        );
        toast.error(message);
      }
    },
  });
}

// ─── Summary ────────────────────────────────────────────────────────────────────
export function useCreateSummary() {
  return useResumeMutation((summary) => resumeApi.createSummary(summary), {
    successMessage: "Summary added.",
    errorFallback: "Could not add summary.",
  });
}

export function useUpdateSummary() {
  return useResumeMutation((data) => resumeApi.updateSummary(data), {
    successMessage: "Summary updated.",
    errorFallback: "Could not update summary.",
  });
}

// ─── Profile ────────────────────────────────────────────────────────────────────
export function useCreateProfile() {
  return useResumeMutation((data) => resumeApi.createProfile(data), {
    successMessage: "Profile added.",
    errorFallback: "Could not add profile.",
  });
}

export function useUpdateProfile() {
  return useResumeMutation((data) => resumeApi.updateProfile(data), {
    successMessage: "Profile updated.",
    errorFallback: "Could not update profile.",
  });
}

export function useToggleVisibility() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => resumeApi.toggleVisibility(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resume"] });
    },
    onError: (err) => {
      console.error("Could not toggle visibility:", err);
    },
  });
}

export function useToggleItemVisibility() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => resumeApi.toggleItemVisibility(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resume"] });
    },
    onError: (err) => {
      console.error("Could not toggle item visibility:", err);
    },
  });
}

// ─── Skills ─────────────────────────────────────────────────────────────────────
export function useAddSkill() {
  return useResumeMutation((name) => resumeApi.addSkill(name), {
    successMessage: "Skill added.",
    errorFallback: "Could not add skill.",
  });
}

export function useDeleteSkill() {
  return useResumeMutation((id) => resumeApi.deleteSkill(id), {
    successMessage: "Skill deleted.",
    errorFallback: "Could not delete skill.",
  });
}

// ─── Experiences ────────────────────────────────────────────────────────────────
export function useAddExperience() {
  return useResumeMutation((data) => resumeApi.addExperience(data), {
    successMessage: "Experience added.",
    errorFallback: "Could not add experience.",
  });
}

export function useUpdateExperience() {
  return useResumeMutation((data) => resumeApi.updateExperience(data), {
    successMessage: "Experience updated.",
    errorFallback: "Could not update experience.",
  });
}

export function useDeleteExperience() {
  return useResumeMutation((id) => resumeApi.deleteExperience(id), {
    successMessage: "Experience deleted.",
    errorFallback: "Could not delete experience.",
  });
}

// ─── Projects ───────────────────────────────────────────────────────────────────
export function useAddProject() {
  return useResumeMutation((data) => resumeApi.addProject(data), {
    successMessage: "Project added.",
    errorFallback: "Could not add project.",
  });
}

export function useUpdateProject() {
  return useResumeMutation((data) => resumeApi.updateProject(data), {
    successMessage: "Project updated.",
    errorFallback: "Could not update project.",
  });
}

export function useDeleteProject() {
  return useResumeMutation((id) => resumeApi.deleteProject(id), {
    successMessage: "Project deleted.",
    errorFallback: "Could not delete project.",
  });
}

// ─── Educations ─────────────────────────────────────────────────────────────────
export function useAddEducation() {
  return useResumeMutation((data) => resumeApi.addEducation(data), {
    successMessage: "Education added.",
    errorFallback: "Could not add education.",
  });
}

export function useUpdateEducation() {
  return useResumeMutation((data) => resumeApi.updateEducation(data), {
    successMessage: "Education updated.",
    errorFallback: "Could not update education.",
  });
}

export function useDeleteEducation() {
  return useResumeMutation((id) => resumeApi.deleteEducation(id), {
    successMessage: "Education deleted.",
    errorFallback: "Could not delete education.",
  });
}

// ─── Achievements ───────────────────────────────────────────────────────────────
export function useAddAchievement() {
  return useResumeMutation((data) => resumeApi.addAchievement(data), {
    successMessage: "Achievement added.",
    errorFallback: "Could not add achievement.",
  });
}

export function useUpdateAchievement() {
  return useResumeMutation((data) => resumeApi.updateAchievement(data), {
    successMessage: "Achievement updated.",
    errorFallback: "Could not update achievement.",
  });
}

export function useDeleteAchievement() {
  return useResumeMutation((id) => resumeApi.deleteAchievement(id), {
    successMessage: "Achievement deleted.",
    errorFallback: "Could not delete achievement.",
  });
}

// ─── Certifications ─────────────────────────────────────────────────────────────
export function useAddCertification() {
  return useResumeMutation((data) => resumeApi.addCertification(data), {
    successMessage: "Certification added.",
    errorFallback: "Could not add certification.",
  });
}

export function useUpdateCertification() {
  return useResumeMutation((data) => resumeApi.updateCertification(data), {
    successMessage: "Certification updated.",
    errorFallback: "Could not update certification.",
  });
}

export function useDeleteCertification() {
  return useResumeMutation((id) => resumeApi.deleteCertification(id), {
    successMessage: "Certification deleted.",
    errorFallback: "Could not delete certification.",
  });
}

export function useUpdateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => resumeApi.updateTemplate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resume"] });
    },
    onError: (err) => {
      const message = getApiErrorMessage(err, "Could not update template.");
      toast.error(message);
    },
  });
}

export function useUpdateUsername() {
  return useResumeMutation((username) => resumeApi.updateUsername(username), {
    successMessage: "Username updated.",
    errorFallback: "Could not update username.",
    showToast: true,
    showErrorToast: false,
  });
}

export function useUpdateEmail() {
  return useResumeMutation((email) => resumeApi.updateEmail(email), {
    successMessage: "Email updated.",
    errorFallback: "Could not update email.",
    showToast: true,
    showErrorToast: false,
  });
}

export function useUpdatePassword() {
  return useResumeMutation((password) => resumeApi.updatePassword(password), {
    successMessage: "Password updated.",
    errorFallback: "Could not update password.",
    showToast: true,
    showErrorToast: false,
  });
}

export function useUpdateFirstname() {
  return useResumeMutation(
    (firstname) => resumeApi.updateFirstname(firstname),
    {
      successMessage: "First name updated.",
      errorFallback: "Could not update first name.",
      showToast: true,
      showErrorToast: false,
    },
  );
}

export function useUpdateLastname() {
  return useResumeMutation((lastname) => resumeApi.updateLastname(lastname), {
    successMessage: "Last name updated.",
    errorFallback: "Could not update last name.",
    showToast: true,
    showErrorToast: false,
  });
}

export function useUploadProfileImage() {
  return useResumeMutation((file) => resumeApi.uploadProfileImage(file), {
    successMessage: "Profile image uploaded.",
    errorFallback: "Could not upload image.",
  });
}

export function useSetAvatar() {
  return useResumeMutation((seed) => resumeApi.setAvatar(seed), {
    successMessage: "Avatar updated.",
    errorFallback: "Could not update avatar.",
  });
}

export function useDeleteProfileImage() {
  return useResumeMutation(() => resumeApi.deleteProfileImage(), {
    successMessage: "Profile image removed.",
    errorFallback: "Could not remove image.",
  });
}
