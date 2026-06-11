import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, LogIn } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import Button from '../ui/Button'
import Input from '../ui/Input'
import ErrorAlert from '../ui/ErrorAlert'

export default function LoginForm({ onSwitchToRegister }) {
  const { handleLogin, isLoading, error, clearError } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6)
      errs.password = 'Password must be at least 6 characters'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (error) clearError()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    await handleLogin(form.email.trim(), form.password)
  }

  return (
    <div className='w-full animate-fade-in'>
      <div className='mb-6 text-center'>
        <h2
          className='text-2xl font-bold mb-1'
          style={{ color: 'var(--text-primary)' }}
        >
          AI-Assistant
        </h2>
        <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
          Sign in to your account to continue
        </p>
      </div>

      {error && (
        <div className='mb-4'>
          <ErrorAlert message={error} onClose={clearError} />
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-4'>
        <Input
          label='Email'
          name='email'
          type='email'
          placeholder='john@example.com'
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          leftIcon={<Mail size={16} />}
          autoComplete='email'
          autoFocus
        />

        <Input
          label='Password'
          name='password'
          type={showPassword ? 'text' : 'password'}
          placeholder='Enter your password'
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          leftIcon={<Lock size={16} />}
          rightIcon={
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='hover:opacity-70 transition-opacity'
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
          autoComplete='current-password'
        />

        <Button
          type='submit'
          fullWidth
          isLoading={isLoading}
          size='lg'
          className='mt-2'
        >
          <LogIn size={18} />
          Sign In
        </Button>
      </form>

      <p
        className='text-center text-sm mt-6'
        style={{ color: 'var(--text-secondary)' }}
      >
        Don't have an account?{' '}
        <button
          onClick={onSwitchToRegister}
          className='font-medium transition-colors hover:underline'
          style={{ color: 'var(--accent)' }}
        >
          Create one
        </button>
      </p>
    </div>
  )
}