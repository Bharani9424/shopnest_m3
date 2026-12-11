import { useEffect, useState } from "react";
import axios from "axios";

export function useApi(url, errorMessage) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError("");
      setData(null);

      try {
        const response = await axios.get(url, {
          signal: controller.signal,
        });
        setData(response.data);
      } catch (requestError) {
        if (axios.isCancel(requestError) || controller.signal.aborted) return;
        setError(errorMessage);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url, errorMessage]);

  return { data, loading, error };
}
