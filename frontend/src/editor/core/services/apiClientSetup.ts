import type { AxiosInstance } from "axios";
import { getBrowserId } from "@editor/utils/browserIdentifier";
import { getApiBaseUrl } from "@editor/services/apiClientConfig";

export function setupApiInterceptors(client: AxiosInstance): void {
  // Resolve baseURL per request so Tauri core builds pick up the dynamic local backend port.
  client.interceptors.request.use(
    (config) => {
      config.baseURL = getApiBaseUrl();
      const browserId = getBrowserId();
      config.headers["X-Browser-Id"] = browserId;
      return config;
    },
    (error) => Promise.reject(error),
  );
}

/** Auth headers for raw fetch() calls — empty in core; proprietary/SaaS override. */
export async function getAuthHeaders(): Promise<Record<string, string>> {
  return {};
}
