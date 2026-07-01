import api from './axiosInstance'

// POST /user/register
export const registerAPI = (data) =>
  api.post('/user/register', data)

// POST /user/login
export const loginAPI = (data) =>
  api.post('/user/login', data)

// POST /user/logout
export const logoutAPI = () =>
  api.post('/user/logout')

// GET /user/me
export const getMeAPI = () =>
  api.get('/user/me')

// GET /user/search/:phone_no  (matches authRouter: /search/phone_no with param)
export const searchByPhoneAPI = (phone_no) =>
  api.get(`/user/search/${phone_no}`)

