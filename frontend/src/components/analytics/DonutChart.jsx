import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import Spinner from '../ui/Spinner'

const COLORS = {
  pdf:  { fill: '#ef4444', bg: 'rgba(239,68,68,0.12)'  },
  docx: { fill: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  txt:  { fill: '#22c55e', bg: 'rgba(34,197,94,0.12)'  },
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div
      className='px-3 py-2 rounded-lg text-sm shadow-lg'
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
    >
      <p
        className='font-semibold uppercase'
        style={{ color: COLORS[name]?.fill || 'var(--text-primary)' }}
      >
        {name?.toUpperCase()}
      </p>
      <p style={{ color: 'var(--text-secondary)' }}>
        {value} file{value !== 1 ? 's' : ''}
      </p>
    </div>
  )
}

const CustomLegend = ({ payload }) => (
  <div className='flex items-center justify-center gap-5 mt-4'>
    {payload?.map((entry) => (
      <div key={entry.value} className='flex items-center gap-2'>
        <div
          className='w-3 h-3 rounded-sm flex-shrink-0'
          style={{ background: entry.color }}
        />
        <span className='text-xs font-medium uppercase'
          style={{ color: 'var(--text-secondary)' }}>
          {entry.value}
        </span>
      </div>
    ))}
  </div>
)

export default function DonutChart({ data = null, isLoading = false }) {
  const chartData = data
    ? Object.entries(data)
        .map(([name, value]) => ({ name, value }))
        .filter((d) => d.value > 0)
    : []

  const total = chartData.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className='card animate-fade-in' style={{ padding: '1.5rem' }}>
      <div className='mb-6'>
        <h3
          className='text-sm font-semibold'
          style={{ color: 'var(--text-primary)' }}
        >
          Document Types
        </h3>
        <p className='text-xs mt-0.5' style={{ color: 'var(--text-secondary)' }}>
          Breakdown by file format
        </p>
      </div>

      {isLoading ? (
        <div className='flex items-center justify-center h-48'>
          <Spinner size='md' />
        </div>
      ) : total === 0 ? (
        <div className='flex flex-col items-center justify-center h-48 gap-3'>
          <div
            className='w-16 h-16 rounded-full flex items-center justify-center'
            style={{ background: 'var(--bg-secondary)' }}
          >
            <span className='text-2xl'>📂</span>
          </div>
          <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
            No documents uploaded yet
          </p>
        </div>
      ) : (
        <>
          {/* Donut */}
          <ResponsiveContainer width='100%' height={180}>
            <PieChart>
              <Pie
                data={chartData}
                cx='50%'
                cy='50%'
                innerRadius={52}
                outerRadius={80}
                paddingAngle={3}
                dataKey='value'
                strokeWidth={0}
              >
                {chartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[entry.name]?.fill || '#6366f1'}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div className='text-center -mt-2'>
            <p
              className='text-2xl font-bold'
              style={{ color: 'var(--text-primary)' }}
            >
              {total}
            </p>
            <p className='text-xs' style={{ color: 'var(--text-secondary)' }}>
              total files
            </p>
          </div>

          {/* Per-type breakdown */}
          <div className='mt-5 space-y-2.5'>
            {chartData.map((entry) => {
              const pct = total > 0 ? Math.round((entry.value / total) * 100) : 0
              const color = COLORS[entry.name]?.fill || '#6366f1'
              const bg = COLORS[entry.name]?.bg || 'rgba(99,102,241,0.12)'
              return (
                <div key={entry.name} className='flex items-center gap-3'>
                  <div
                    className='w-7 h-7 rounded-md flex items-center justify-center
                      text-xs font-bold flex-shrink-0'
                    style={{ background: bg, color }}
                  >
                    {entry.name.toUpperCase().slice(0, 1)}
                  </div>
                  <div className='flex-1'>
                    <div className='flex justify-between mb-1'>
                      <span
                        className='text-xs font-medium uppercase'
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {entry.name}
                      </span>
                      <span className='text-xs'
                        style={{ color: 'var(--text-secondary)' }}>
                        {entry.value} ({pct}%)
                      </span>
                    </div>
                    <div
                      className='h-1.5 rounded-full overflow-hidden'
                      style={{ background: 'var(--bg-secondary)' }}
                    >
                      <div
                        className='h-full rounded-full transition-all duration-700'
                        style={{ width: `${pct}%`, background: color }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}