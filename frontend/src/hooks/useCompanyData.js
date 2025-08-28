import { useState, useEffect } from 'react';
import ApiService from '../services/api';

export const useCompanyData = () => {
  const [companyData, setCompanyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompanyData = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getCompanyInfo();
        setCompanyData(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching company data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyData();
  }, []);

  return { companyData, loading, error };
};