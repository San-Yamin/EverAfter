export const APPCUBE_CONFIG = {
  baseUrl: import.meta.env.VITE_APPCUBE_BASE_URL?.replace(/\/$/, "") ?? "",
  token: import.meta.env.VITE_APPCUBE_TOKEN ?? "",
};

export function assertAppCubeConfig() {
  if (!APPCUBE_CONFIG.baseUrl) {
    throw new Error("Missing VITE_APPCUBE_BASE_URL");
  }
  if (!APPCUBE_CONFIG.token) {
    throw new Error("Missing VITE_APPCUBE_TOKEN");
  }
}