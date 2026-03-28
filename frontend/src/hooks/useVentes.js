import { useState, useEffect } from 'react';
import { fetchVentes } from '../api/ventesApi';


export const useVentes = () => {
  const [ventes, setVentes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchVentes();
      setVentes(data.results ?? data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Erreur lors du chargement des ventes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return { ventes, loading, error, reload: load };
};