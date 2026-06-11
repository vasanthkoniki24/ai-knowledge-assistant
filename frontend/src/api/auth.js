// src/api/auth.js
import client from './client'

export const authAPI = {
  login: async (email, password) => {
    const { data } = await client.post('/auth/login', { email, password })
    return data  // { access_token, token_type }
  },

  register: async (email, password) => {
    const { data } = await client.post('/auth/register', { email, password })
    return data  // { id, email, message }
  },
}