import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1',
  timeout: 20000,
  headers: { Accept: 'application/json' },
})

export function getApiErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') return 'The request took too long. Please try again.'
    if (!error.response) return 'The service could not be reached. Check your connection and try again.'
    const detail = error.response.data?.detail
    if (detail && detail !== 'Not Found') return detail
    if (error.response.status === 404) return 'This feature is not available on the configured service yet.'
    return `The service returned an error (${error.response.status}).`
  }
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

export const apiService = {
  health: () => api.get('/health'),
  analyzeFabric: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/fabric-analysis', formData)
  },
  verifyFabric: (payload) => api.post('/fabric-verification', payload),
  readTextileLabel: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/label-ocr', formData)
  },
  getRecommendations: (payload) => api.post('/recommendations', payload),
  askAssistant: (payload) => api.post('/assistant', payload),
  lookupProductStory: (code) => api.get(`/traceability/${encodeURIComponent(code)}`),
}
