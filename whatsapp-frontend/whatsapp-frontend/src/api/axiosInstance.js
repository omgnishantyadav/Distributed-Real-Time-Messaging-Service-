import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4000',
  withCredentials: true,         // sends cookies (token) automatically
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
