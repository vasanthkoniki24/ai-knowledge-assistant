import { useState } from 'react'
import { Sparkles, FileText, MessageSquare, BarChart3, Shield } from 'lucide-react'
import LoginForm from '../components/auth/LoginForm'
import RegisterForm from '../components/auth/RegisterForm'

const features = [
  { icon: FileText,     title: 'Upload Documents',   desc: 'PDF, DOCX, and TXT — indexed instantly' },
  { icon: MessageSquare,title: 'Ask in Plain English',desc: 'AI answers pulled directly from your files' },
  { icon: BarChart3,    title: 'Track Everything',   desc: 'Full analytics dashboard for admins' },
  { icon: Shield,       title: 'Private by Design',  desc: 'Your documents never leave your instance' },
]

export default function AuthPage() {
  const [tab, setTab] = useState('login')
  const [successMsg, setSuccessMsg] = useState('')

  const handleRegisterSuccess = () => {
    setSuccessMsg('Account created! Sign in below.')
    setTab('login')
  }

  return (
    <div className='min-h-screen flex' style={{ background: 'var(--bg-primary)' }}>

      {/* ── Left branding panel ── */}
      <div
        className='hidden lg:flex flex-col justify-between w-[46%] p-12 relative overflow-hidden'
        style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)' }}
      >
        {/* Ambient glow */}
        <div
          className='absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none'
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
            transform: 'translate(-30%, -30%)',
          }}
        />
        <div
          className='absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full pointer-events-none'
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)',
            transform: 'translate(30%, 30%)',
          }}
        />

        {/* Logo */}
        <div className='flex items-center gap-3 relative z-10'>
          <div
            className='w-9 h-9 rounded-xl flex items-center justify-center'
            style={{
              background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
              boxShadow: '0 0 20px rgba(99,102,241,0.4)',
            }}
          >
            <Sparkles size={17} color='white' strokeWidth={2.5} />
          </div>
          <div>
            <p className='text-sm font-bold' style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              KnowledgeAI
            </p>
            <p className='text-[11px]' style={{ color: 'var(--accent)' }}>Powered by Gemini</p>
          </div>
        </div>

        {/* Hero */}
        <div className='relative z-10'>
          <h1
            className='text-[2.6rem] font-bold leading-[1.15] mb-5'
            style={{ color: 'var(--text-primary)', letterSpacing: '-0.04em' }}
          >
            Your documents,{' '}
            <span className='gradient-text'>intelligently</span>{' '}
            answered.
          </h1>
          <p className='text-sm mb-10 leading-relaxed' style={{ color: 'var(--text-secondary)' }}>
            Upload any document. Ask anything. Get precise answers
            grounded only in your content — no hallucinations.
          </p>

          <div className='space-y-4'>
            {features.map((f) => (
              <div key={f.title} className='flex items-start gap-4'>
                <div
                  className='w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5'
                  style={{ background: 'var(--accent-subtle)', border: '1px solid rgba(99,102,241,0.2)' }}
                >
                  <f.icon size={16} style={{ color: 'var(--accent)' }} />
                </div>
                <div>
                  <p className='text-sm font-semibold' style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                    {f.title}
                  </p>
                  <p className='text-xs mt-0.5' style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className='text-[11px] relative z-10' style={{ color: 'var(--text-muted)' }}>
          © 2026 KnowledgeAI · All rights reserved
        </p>
      </div>

      {/* ── Right form panel ── */}
      <div className='flex flex-1 items-center justify-center p-6 relative'>
        {/* Mobile logo */}
        <div className='absolute top-6 left-6 flex items-center gap-2 lg:hidden'>
          <div
            className='w-8 h-8 rounded-lg flex items-center justify-center'
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
          >
            <Sparkles size={14} color='white' />
          </div>
          <p className='text-sm font-bold' style={{ color: 'var(--text-primary)' }}>KnowledgeAI</p>
        </div>

        <div className='w-full max-w-[400px]'>
          {/* Tab switcher */}
          <div
            className='flex rounded-xl p-1 mb-7'
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
          >
            {['login', 'register'].map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setSuccessMsg('') }}
                className='flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200'
                style={{
                  background: tab === t ? 'var(--bg-card)' : 'transparent',
                  color: tab === t ? 'var(--text-primary)' : 'var(--text-secondary)',
                  boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.4)' : 'none',
                  border: tab === t ? '1px solid var(--border)' : '1px solid transparent',
                }}
              >
                {t === 'login' ? 'Sign in' : 'Create account'}
              </button>
            ))}
          </div>

          {/* Success message */}
          {successMsg && (
            <div
              className='flex items-center gap-2 px-4 py-3 rounded-lg mb-5 text-sm'
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.25)',
                color: '#34d399',
              }}
            >
              <span>✓</span> {successMsg}
            </div>
          )}

          {/* Card */}
          <div
            className='rounded-2xl p-8'
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            }}
          >
            {tab === 'login'
              ? <LoginForm onSwitchToRegister={() => setTab('register')} />
              : <RegisterForm onSuccess={handleRegisterSuccess} onSwitchToLogin={() => setTab('login')} />
            }
          </div>
        </div>
      </div>
    </div>
  )
}