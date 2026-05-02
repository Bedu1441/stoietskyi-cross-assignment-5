import { useCallback, useEffect, useState } from "react";
import { fetchSessions } from "../api/api";
import { API_CONFIG } from "../constants/apiConfig";

export const useSessions = (limit = API_CONFIG.DEFAULT_SESSIONS_LIMIT) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState("");

  const loadSessions = useCallback(async () => {
    try {
      setLoading(true);
      setErrorText("");

      const data = await fetchSessions(limit);
      setSessions(data);
    } catch (error) {
      setErrorText(
        error?.message || "Failed to load sessions. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  return {
    sessions,
    loading,
    errorText,
    reloadSessions: loadSessions,
  };
};
