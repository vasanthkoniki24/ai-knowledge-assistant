import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'
import { formatDateShort } from '../../utils/formatters'
import Spinner from '../ui/Spinner'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div
      className='px-3 py-2 rounded-lg text-sm shadow-lg'
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
    >
      <p style={{ color: 'var(--text-secondary)' }} className='text-xs mb-1'>
        {label}
      </p>
      <p style={{ color: 'var(--accent)' }} className='font-semibold'>
        {payload[0].value} question{payload[0].value !== 1 ? 's' : ''}
      </p>
    </div>
  )
}

export default function ActivityChart({
  data = [],
  isLoading = false,
  selectedDays = 30,
  onDaysChange,
}) {
  const dayOptions = [7, 14, 30, 60, 90]

  const formattedData = data.map((d) => ({
    ...d,
    label: formatDateShort(d.date),
  }))

  // Show every Nth label to avoid crowding
  const tickInterval = selectedDays <= 14 ? 0
    : selectedDays <= 30 ? 4
    : selectedDays <= 60 ? 6
    : 9

  return (
    <div
      className='card animate-fade-in'
      style={{ padding: '1.5rem' }}
    >
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <div>
          <h3
            className='text-sm font-semibold'
            style={{ color: 'var(--text-primary)' }}
          >
            Questions Over Time
          </h3>
          <p className='text-xs mt-0.5' style={{ color: 'var(--text-secondary)' }}>
            Daily question activity
          </p>
        </div>

        {/* Day filter */}
        <div
          className='flex items-center gap-1 p-1 rounded-lg'
          style={{ background: 'var(--bg-secondary)' }}
        >
          {dayOptions.map((d) => (
            <button
              key={d}
              onClick={() => onDaysChange?.(d)}
              className='px-2.5 py-1 rounded-md text-xs font-medium
                transition-all duration-150'
              style={{
                background:
                  selectedDays === d ? 'var(--bg-card)' : 'transparent',
                color:
                  selectedDays === d
                    ? 'var(--text-primary)'
                    : 'var(--text-secondary)',
                boxShadow:
                  selectedDays === d
                    ? '0 1px 3px rgba(0,0,0,0.3)'
                    : 'none',
              }}
            >
              {d}d
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      {isLoading ? (
        <div className='flex items-center justify-center h-56'>
          <Spinner size='md' />
        </div>
      ) : data.length === 0 ? (
        <div className='flex items-center justify-center h-56'>
          <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
            No data for this period
          </p>
        </div>
      ) : (
        <ResponsiveContainer width='100%' height={224}>
          <AreaChart
            data={formattedData}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id='questionGradient' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#6366f1' stopOpacity={0.25} />
                <stop offset='95%' stopColor='#6366f1' stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray='3 3'
              stroke='var(--border)'
              vertical={false}
            />

            <XAxis
              dataKey='label'
              tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={tickInterval}
            />

            <YAxis
              tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type='monotone'
              dataKey='count'
              stroke='#6366f1'
              strokeWidth={2}
              fill='url(#questionGradient)'
              dot={false}
              activeDot={{
                r: 5,
                fill: '#6366f1',
                stroke: 'var(--bg-card)',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}