import { useState, useEffect } from 'react';
import ApiService from '../services/api';

export const useBubbleWrapConfig = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getBubbleWrapConfig();
        setConfig(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching bubble wrap config:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  return { config, loading, error };
};

export const useStretchFilmConfig = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getStretchFilmConfig();
        setConfig(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching stretch film config:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  return { config, loading, error };
};

export const useCorrugatedBoxConfig = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getCorrugatedBoxConfig();
        setConfig(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching corrugated box config:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  return { config, loading, error };
};