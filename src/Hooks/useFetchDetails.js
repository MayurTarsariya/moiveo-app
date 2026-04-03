import axios from "axios";
import { useEffect, useState } from "react";

export const useFetchDetails = (endpoint) => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(endpoint);
        if (!cancelled) {
          setLoading(false);
          setData(response.data);
        }
      } catch (error) {
        console.log(error);
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  return { data, loading };
};
