import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

/**
 * Generic data fetching hook
 * @param {string} url - API endpoint (relative)
 * @param {object} [options] - Axios config options
 * @param {boolean} [immediate=true] - Fetch immediately on mount
 */
const useFetch = (url, options = {}, immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const optionsKey = JSON.stringify(options);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const parsedOptions = JSON.parse(optionsKey);
      const response = await api.get(url, parsedOptions);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, [url, optionsKey]);

  useEffect(() => {
    if (immediate) fetchData();
  }, [fetchData, immediate]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;
