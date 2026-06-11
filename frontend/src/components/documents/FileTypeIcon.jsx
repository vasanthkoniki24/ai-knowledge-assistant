import { FileText, File, AlignLeft } from 'lucide-react'

const config = {
  pdf: {
    icon: FileText,
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.12)',
    label: 'PDF',
  },
  docx: {
    icon: File,
    color: '#3b82f6',
    bg: 'rgba(59,130,246,0.12)',
    label: 'DOCX',
  },
  txt: {
    icon: AlignLeft,
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.12)',
    label: 'TXT',
  },
}

export default function FileTypeIcon({ type = 'txt', size = 'md' }) {
  const cfg = config[type] || config.txt
  const Icon = cfg.icon

  const sizes = {
    sm: { wrapper: 32, icon: 14 },
    md: { wrapper: 44, icon: 20 },
    lg: { wrapper: 56, icon: 26 },
  }

  const s = sizes[size] || sizes.md

  return (
    <div
      className='flex items-center justify-center rounded-xl flex-shrink-0'
      style={{
        width: s.wrapper,
        height: s.wrapper,
        background: cfg.bg,
      }}
    >
      <Icon size={s.icon} style={{ color: cfg.color }} />
    </div>
  )
}