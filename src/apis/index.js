import axios from 'axios';
import { BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'reqres-free-v1'
  },
});

api.interceptors.response.use(
  response => response,
  error => {
    console.error('API error:', error);
    return Promise.reject(error);
  }
);

export const fetchAllUsers = async (page) => {
  try {
    const response = await api.get('/users', { params: { page,per_page:8 } });
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}