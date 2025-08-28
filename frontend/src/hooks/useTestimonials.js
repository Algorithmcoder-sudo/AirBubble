import { useState, useEffect } from 'react';
import ApiService from '../services/api';

export const useTestimonials = (params = {}) => {
  const [testimonials, setTestimonials] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const data = await ApiService.getTestimonials(params);
      setTestimonials(data.testimonials);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, [JSON.stringify(params)]); // Re-fetch when params change

  return { 
    testimonials, 
    pagination, 
    loading, 
    error, 
    refetch: fetchTestimonials 
  };
};

export const useSubmitTestimonial = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const submitTestimonial = async (testimonialData) => {
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(false);
      
      const response = await ApiService.submitTestimonial(testimonialData);
      setSuccess(true);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const resetStatus = () => {
    setSuccess(false);
    setError(null);
  };

  return {
    submitTestimonial,
    submitting,
    success,
    error,
    resetStatus
  };
};