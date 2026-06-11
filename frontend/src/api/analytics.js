import client from './client'

export const analyticsAPI = {
  getOverview: async () => {
    const response = await client.get('/analytics/overview')
    return response.data
  },

  getTimeseries: async (days = 30) => {
    const response = await client.get(
      `/analytics/questions/timeseries?days=${days}`
    )
    return response.data
  },

  getDocumentTypes: async () => {
    const response = await client.get('/analytics/documents/types')
    return response.data
  },

  getTopUsers: async (limit = 10) => {
    const response = await client.get(
      `/analytics/top-users?limit=${limit}`
    )
    return response.data
  },
}