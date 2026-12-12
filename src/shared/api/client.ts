import createClient from "openapi-fetch";
import { publicApiConfig } from "@/shared/config/api";
import { ApiError } from "./api-error";
import type { paths } from "./generated/schema";

export const apiClient = createClient<paths>({ baseUrl: publicApiConfig.baseUrl });

apiClient.use({
  async onResponse({ response }) {
    if (!response.ok) throw await ApiError.fromResponse(response);
  },
});
