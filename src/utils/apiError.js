const toTitle = (value) => {
  if (!value) return "";
  return String(value)
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

const unique = (items) => [...new Set(items.filter(Boolean))];

const extractMessages = (payload, fieldPrefix = "") => {
  if (!payload) return [];

  if (typeof payload === "string") {
    return [fieldPrefix ? `${fieldPrefix}: ${payload}` : payload];
  }

  if (Array.isArray(payload)) {
    return unique(payload.flatMap((item) => extractMessages(item, fieldPrefix)));
  }

  if (typeof payload !== "object") return [];

  if (typeof payload.msg === "string") {
    const loc =
      Array.isArray(payload.loc) && payload.loc.length
        ? toTitle(payload.loc[payload.loc.length - 1])
        : fieldPrefix;
    return [loc ? `${loc}: ${payload.msg}` : payload.msg];
  }

  const priorityKeys = ["detail", "message", "error", "errors", "title"];
  for (const key of priorityKeys) {
    if (payload[key] !== undefined && payload[key] !== null) {
      const nested = extractMessages(payload[key], fieldPrefix);
      if (nested.length) return nested;
    }
  }

  return unique(
    Object.entries(payload).flatMap(([key, value]) => {
      const nextPrefix = fieldPrefix || toTitle(key);
      return extractMessages(value, nextPrefix);
    }),
  );
};

export const getApiErrorMessage = (error, fallback = "Something went wrong.") => {
  const messages = extractMessages(error?.response?.data);
  if (messages.length) return messages.join(" ");

  const errorMessage =
    typeof error?.message === "string" ? error.message.trim() : "";
  if (errorMessage) return errorMessage;

  return fallback;
};

