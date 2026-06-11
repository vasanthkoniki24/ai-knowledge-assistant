import { create } from 'zustand'
import { analyticsAPI } from '../api/analytics'

const useAnalyticsStore = create((set) => ({
  // State
  overview: null,
  timeseries: [],
  documentTypes: null,
  topUsers: [],
  isLoading: false,
  error: null,
  selectedDays: 30,

  // Fetch all analytics at once
  fetchAll: async (days = 30) => {
    set({ isLoading: true, error: null })
    try {
      const [overview, timeseries, documentTypes, topUsers] =
        await Promise.all([
          analyticsAPI.getOverview(),
          analyticsAPI.getTimeseries(days),
          analyticsAPI.getDocumentTypes(),
          analyticsAPI.getTopUsers(10),
        ])
      set({
        overview,
        timeseries,
        documentTypes,
        topUsers,
        isLoading: false,
        selectedDays: days,
      })
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Failed to load analytics',
        isLoading: false,
      })
    }
  },

  // Fetch only timeseries (when days filter changes)
  fetchTimeseries: async (days) => {
    set({ selectedDays: days })
    try {
      const timeseries = await analyticsAPI.getTimeseries(days)
      set({ timeseries })
    } catch (err) {
      set({
        error: err.response?.data?.detail || 'Failed to load chart data',
      })
    }
  },

  clearError: () => set({ error: null }),
}))

export default useAnalyticsStore