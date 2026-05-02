import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const DEFAULT_SESSIONS_LIMIT = 12;

class ApiError extends Error {
  constructor(message) {
    super(message);
    this.name = "ApiError";
  }
}

const limitSessions = (sessions, limit = DEFAULT_SESSIONS_LIMIT) => {
  return sessions.slice(0, limit);
};

export const fetchSessions = async (limit = DEFAULT_SESSIONS_LIMIT) => {
  try {
    const response = await axios.get(API_URL);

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
