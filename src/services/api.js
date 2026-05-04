import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      sessionStorage.removeItem('auth_token')
      sessionStorage.removeItem('auth_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login:    (data)  => api.post('/login', data),
  logout:   ()      => api.post('/logout'),
  register: (data)  => api.post('/register', data),
}

export const eventsService = {
  list:   ()       => api.get('/events'),
  get:    (id)     => api.get(`/events/${id}`),
  create: (data)   => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  remove: (id)     => api.delete(`/events/${id}`),
}

export default api
