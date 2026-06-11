import { Trophy, User } from 'lucide-react'
import Spinner from '../ui/Spinner'
import { truncateText } from '../../utils/formatters'

export default function TopUsersTable({ users = [], isLoading = false }) {
  const medalColors = ['#f59e0b', '#94a3b8', '#cd7c3e']

  return (
    <div className='card animate-fade-in' style={{ padding: '1.5rem' }}>
      <div className='flex items-center gap-2 mb-6'>
        <Trophy size={16} style={{ color: '#f59e0b' }} />
        <div>
          <h3
            className='text-sm font-semibold'
            style={{ color: 'var(--text-primary)' }}
          >
            Top Users
          </h3>
          <p className='text-xs mt-0.5' style={{ color: 'var(--text-secondary)' }}>
            Most active by questions asked
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className='flex justify-center py-10'>
          <Spinner size='md' />
        </div>
      ) : users.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-10 gap-3'>
          <User
            size={28}
            className='opacity-30'
            style={{ color: 'var(--text-secondary)' }}
          />
          <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
            No activity yet
          </p>
        </div>
      ) : (
        <div className='space-y-3'>
          {users.map((user, index) => {
            const isTop3 = index < 3
            const maxCount = users[0]?.question_count || 1
            const pct = Math.round((user.question_count / maxCount) * 100)

            return (
              <div
                key={user.email}
                className='flex items-center gap-3 p-3 rounded-xl
                  transition-all duration-200'
                style={{
                  background:
                    index === 0
                      ? 'rgba(245,158,11,0.06)'
                      : 'var(--bg-secondary)',
                  border: `1px solid ${
                    index === 0
                      ? 'rgba(245,158,11,0.2)'
                      : 'var(--border)'
                  }`,
                }}
              >
                {/* Rank */}
                <div
                  className='w-7 h-7 rounded-full flex items-center
                    justify-center text-xs font-bold flex-shrink-0'
                  style={{
                    background: isTop3
                      ? `${medalColors[index]}22`
                      : 'var(--bg-card)',
                    color: isTop3
                      ? medalColors[index]
                      : 'var(--text-secondary)',
                  }}
                >
                  {index + 1}
                </div>

                {/* User info */}
                <div className='flex-1 min-w-0'>
                  <div className='flex items-center justify-between mb-1'>
                    <p
                      className='text-xs font-medium truncate'
                      style={{ color: 'var(--text-primary)' }}
                      title={user.email}
                    >
                      {truncateText(user.email, 28)}
                    </p>
                    <span
                      className='text-xs font-semibold ml-2 flex-shrink-0'
                      style={{
                        color: isTop3
                          ? medalColors[index]
                          : 'var(--text-secondary)',
                      }}
                    >
                      {user.question_count}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div
                    className='h-1 rounded-full overflow-hidden'
                    style={{ background: 'var(--bg-card)' }}
                  >
                    <div
                      className='h-full rounded-full transition-all duration-700'
                      style={{
                        width: `${pct}%`,
                        background: isTop3
                          ? medalColors[index]
                          : 'var(--accent)',
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}