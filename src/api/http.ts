import axios from 'axios';

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_BACKEND_URL,
    timeout: 10000,
});