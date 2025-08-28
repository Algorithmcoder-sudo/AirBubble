import { useState, useEffect } from 'react';
import ApiService from '../services/api';

export const useProductCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getProductCategories();
        setCategories(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching product categories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading, error, refetch: () => fetchCategories() };
};

export const useProductCategory = (categoryId) => {
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!categoryId) return;

    const fetchCategory = async () => {
      try {
        setLoading(true);
        const data = await ApiService.getProductCategory(categoryId);
        setCategory(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching product category:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [categoryId]);

  return { category, loading, error };
};