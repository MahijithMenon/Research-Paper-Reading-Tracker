import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Filters {
  readingStages?: string[];
  researchDomains?: string[];
  impactScores?: string[];
  dateRange?: 'week' | 'month' | '3months' | 'all';
}

export const papersApi = {
  createPaper: (data: any) => api.post('/papers', data),
  getPapers: (filters?: Filters) => {
    const params = new URLSearchParams();
    if (filters?.readingStages?.length) params.append('readingStages', filters.readingStages.join(','));
    if (filters?.researchDomains?.length) params.append('researchDomains', filters.researchDomains.join(','));
    if (filters?.impactScores?.length) params.append('impactScores', filters.impactScores.join(','));
    if (filters?.dateRange) params.append('dateRange', filters.dateRange);

    return api.get(`/papers?${params.toString()}`);
  },
};

export const analyticsApi = {
  getSummary: () => api.get('/analytics/summary'),
  getFunnel: () => api.get('/analytics/funnel'),
  getScatter: () => api.get('/analytics/scatter'),
  getStacked: () => api.get('/analytics/stacked'),
};

export default api;