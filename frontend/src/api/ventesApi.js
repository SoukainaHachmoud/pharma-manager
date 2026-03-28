import axiosInstance from './axiosConfig';


export const fetchVentes = (params = {}) =>
  axiosInstance.get('/ventes/', { params }).then(r => r.data);


export const createVente = (data) =>
  axiosInstance.post('/ventes/', data).then(r => r.data);


export const annulerVente = (id) =>
  axiosInstance.post(`/ventes/${id}/annuler/`).then(r => r.data);