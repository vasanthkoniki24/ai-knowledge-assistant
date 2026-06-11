import { useEffect } from 'react'
import {
  FileText,
  MessageSquare,
  Users,
  RefreshCw,
  BarChart3,
} from 'lucide-react'
import useAnalyticsStore from '../store/analyticsStore'
import {
  StatCard,
  ActivityChart,
  DonutChart,
  TopUsersTable,
} from '../components/analytics'
import ErrorAlert from '../components/ui/ErrorAlert'
import Button from '../components/ui/Button'

export default function AnalyticsPage() {
  const {
    overview,
    timeseries,
    documentTypes,
    topUsers,
    isLoading,
    error,
    selectedDays,
    fetchAll,
    fetchTimeseries,
    clearError,
  } = useAnalyticsStore()

  useEffect(() => {
    fetchAll(selectedDays)
  }, [])

  const handleDaysChange = (days) => {
    fetchTimeseries(days)
  }

  const handleRefresh = () => {
    fetchAll(selectedDays)
  }

  return (
    <div className='max-w-7xl mx-auto space-y-6 animate-fade-in'>

      {/* Page header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1
            className='text-2xl font-bold'
            style={{ color: 'var(--text-primary)' }}
          >
            Analytics
          </h1>
          <p
            className='text-sm mt-0.5'
            style={{ color: 'var(--text-secondary)' }}
          >
            Usage statistics and system insights
          </p>
        </div>
        <Button
          variant='ghost'
          size='sm'
          onClick={handleRefresh}
          disabled={isLoading}
        >
          <RefreshCw
            size={15}
            className={isLoading ? 'animate-spin' : ''}
          />
          Refresh
        </Button>
      </div>

      {/* Error */}
      {error && (
        <ErrorAlert message={error} onClose={clearError} />
      )}

      {/* Stat cards */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
        <StatCard
          title='Total Documents'
          value={overview?.documents}
          icon={FileText}
          iconColor='#3b82f6'
          iconBg='rgba(59,130,246,0.12)'
          isLoading={isLoading}
        />
        <StatCard
          title='Total Questions'
          value={overview?.questions}
          icon={MessageSquare}
          iconColor='#6366f1'
          iconBg='rgba(99,102,241,0.12)'
          isLoading={isLoading}
        />
        <StatCard
          title='Total Users'
          value={overview?.users}
          icon={Users}
          iconColor='#22c55e'
          iconBg='rgba(34,197,94,0.12)'
          isLoading={isLoading}
        />
      </div>

      {/* Activity chart — full width */}
      <ActivityChart
        data={timeseries}
        isLoading={isLoading}
        selectedDays={selectedDays}
        onDaysChange={handleDaysChange}
      />

      {/* Bottom row — donut + top users */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        <DonutChart
          data={documentTypes}
          isLoading={isLoading}
        />
        <TopUsersTable
          users={topUsers}
          isLoading={isLoading}
        />
      </div>

      {/* Footer note */}
      <p
        className='text-xs text-center pb-2'
        style={{ color: 'var(--text-secondary)', opacity: 0.6 }}
      >
        Data refreshes on page load · Admin access only
      </p>
    </div>
  )
}