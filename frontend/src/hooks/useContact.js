import { useState, useEffect } from 'react';
import ApiService from '../services/api';

export const useContactInfo = () => {
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getContactInfo();
        setContactInfo(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching contact info:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, []);

  return { contactInfo, loading, error };
};

export const useSubmitInquiry = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const submitInquiry = async (inquiryData) => {
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(false);
      
      const response = await ApiService.submitInquiry(inquiryData);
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
    submitInquiry,
    submitting,
    success,
    error,
    resetStatus
  };
};

export const useNewsletterSubscription = () => {
  const [subscribing, setSubscribing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const subscribe = async (email) => {
    try {
      setSubscribing(true);
      setError(null);
      setSuccess(false);
      
      const response = await ApiService.subscribeNewsletter(email);
      setSuccess(true);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubscribing(false);
    }
  };

  const resetStatus = () => {
    setSuccess(false);
    setError(null);
  };

  return {
    subscribe,
    subscribing,
    success,
    error,
    resetStatus
  };
};