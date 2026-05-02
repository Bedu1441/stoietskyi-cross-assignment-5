import axios from "axios";
import { API_CONFIG } from "../constants/apiConfig";

class ApiError extends Error {
  constructor(message) {
    super(message);
    this.name = "ApiError";
  }
}

const limitSessions = (sessions, limit = API_CONFIG.DEFAULT_SESSIONS_LIMIT) => {
  return sessions.slice(0, limit);
};

export const fetchSessions = async (
  limit = API_CONFIG.DEFAULT_SESSIONS_LIMIT,
) => {
  try {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}${API_CONFIG.SESSIONS_ENDPOINT}`,
    );

    if (!Array.isArray(response.data)) {
      throw new ApiError("Unexpected API response format.");
    }

    return limitSessions(response.data, limit);
  } catch (error) {
    console.error("API error:", error);

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      "Unable to load sessions. Please check your connection and try again.",
    );
  }
};
