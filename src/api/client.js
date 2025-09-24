// src/api/client.js
import axios from 'axios';

// RENDER'IN BİZE VERDİĞİ YENİ VE ÇALIŞAN ADRES
const API_BASE_URL = 'https://berber-api-backend.onrender.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL, // Parametrenin adının 'baseURL' olduğundan emin ol
});

export default apiClient;