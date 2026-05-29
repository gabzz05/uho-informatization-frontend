import axiosReal from 'axios'
const api = axiosReal.create({ baseURL: 'http://localhost:8000/api', timeout: 10000 })
api.interceptors.request.use(config => { const token = localStorage.getItem('uho_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; })
export default api
