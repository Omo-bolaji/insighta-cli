const axios = require('axios')
const { getCredentials, saveCredentials, clearCredentials } = require('./auth')

const BACKEND_URL = process.env.INSIGHTA_API_URL || 'http://localhost:3000'

const api = axios.create({
  baseURL: BACKEND_URL
})

// Attach access token to every request
api.interceptors.request.use((config) => {
  const creds = getCredentials()
  if (creds?.access_token) {
    config.headers['Authorization'] = `Bearer ${creds.access_token}`
  }
  return config
})

// Auto-refresh token on 401
api.interceptors.response.use(
  res => res,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      const creds = getCredentials()
      if (!creds?.refresh_token) {
        clearCredentials()
        console.error('Session expired. Please run: insighta login')
        process.exit(1)
      }
      try {
        const res = await axios.post(`${BACKEND_URL}/auth/refresh`, {
          refresh_token: creds.refresh_token
        })
        saveCredentials(res.data.access_token, creds.refresh_token, creds.role)
        original.headers['Authorization'] = `Bearer ${res.data.access_token}`
        return api(original)
      } catch {
        clearCredentials()
        console.error('Session expired. Please run: insighta login')
        process.exit(1)
      }
    }
    return Promise.reject(error)
  }
)

module.exports = api