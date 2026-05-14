import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const submitVolunteer = (data) => API.post('/volunteers', data);
export const submitContact = (data) => API.post('/contacts', data);
export const submitDonation = (data) => API.post('/donations', data);