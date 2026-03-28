import axiosInstance from './axiosConfig';

export const fetchMedicaments = (params = {}) =>
  axiosInstance.get('/medicaments/', { params }).then(r => r.data);

export const fetchAlertes = () =>
  axiosInstance.get('/medicaments/alertes/').then(r => r.data);

export const fetchMedicamentById = (id) =>
  axiosInstance.get(`/medicaments/${id}/`).then(r => r.data);


export const createMedicament = (data) =>
  axiosInstance.post('/medicaments/', data).then(r => r.data);


export const updateMedicament = (id, data) =>
  axiosInstance.patch(`/medicaments/${id}/`, data).then(r => r.data);


export const deleteMedicament = (id) =>
  axiosInstance.delete(`/medicaments/${id}/`);

export const fetchCategories = () =>
  axiosInstance.get('/categories/').then(r => r.data);