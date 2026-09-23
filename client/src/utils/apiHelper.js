const rawApiUrl = import.meta.env.VITE_API_URL || "http://localhost:4001";

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, "");
export const FILE_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");