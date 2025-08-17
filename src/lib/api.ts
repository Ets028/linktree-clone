import axios from 'axios';
import { AuthResponse, User, Link, PublicProfile } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export const api = axios.create({
  baseURL: "",
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor untuk menambahkan token
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
}
  return config;
});

// Auth API
export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  },
  
  register: async (username: string, email: string, password: string): Promise<User> => {
    const response = await api.post('/api/auth/register', { username, email, password });
    return response.data;
  },
};

// Links API
export const linksApi = {
  getLinks: async (): Promise<Link[]> => {
    const response = await api.get('/api/links');
    return response.data;
  },
  
  createLink: async (title: string, url: string): Promise<Link> => {
    const response = await api.post('/api/links', { title, url });
    return response.data;
  },
  
  updateLink: async (linkId: string, title: string, url: string): Promise<Link> => {
    const response = await api.patch(`/api/links/${linkId}`, { title, url });
    return response.data;
  },
  
  deleteLink: async (linkId: string): Promise<void> => {
    await api.delete(`/api/links/${linkId}`);
  },
};

// Public API
export const publicApi = {
  getPublicProfile: async (username: string): Promise<PublicProfile> => {
    console.log("🔍 Fetching public profile:", username);
    const response = await api.get(`/api/public/${username}`);
    return response.data;
  },
};