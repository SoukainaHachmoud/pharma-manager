import { useState, useEffect, useCallback } from 'react';
import { fetchMedicaments, fetchAlertes } from '../api/medicamentsApi';


export const useMedicaments = (filters = {}) => {
  const [medicaments, setMedicaments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMedicaments(filters);
      setMedicaments(data.results ?? data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Erreur lors du chargement des médicaments.');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => { load(); }, [load]);

  return { medicaments, loading, error, reload: load };
};


export const useAlertes = () => {
  const [alertes, setAlertes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchAlertes()
      .then(setAlertes)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { alertes, loading };
};