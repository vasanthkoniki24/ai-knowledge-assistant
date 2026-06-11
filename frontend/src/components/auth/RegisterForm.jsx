import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, UserPlus, CheckCircle } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import Button from '../ui/Button'
import Input from '../ui/Input'
import ErrorAlert from '../ui/ErrorAlert'

export default function RegisterForm({ onSwitchToLogin }) {
  const { handleRegister, isLoading, error, clearError } = useAuth()
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = 'Enter a valid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6)
      errs.password = 'Minimum 6 characters'
    if (!form.confirmPassword)
      errs.confirmPassword = 'Please confirm your password'
    else if (form.password !== form.confirmPassword)
      errs.confirmPassword = 'Passwords do not match'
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
    const ok = await handleRegister(form.email.trim(), form.password)
    if (ok) {
      setSuccess(true)
      setTimeout(() => {
        onSwitchToLogin()
      }, 2000)
    }
  }

  if (success) {
    return (
      <div className='w-full animate-fade-in text-center py-8'>
        <div
          className='w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'
          style={{ background: 'rgba(34,197,94,0.15)' }}
        >
          <CheckCircle size={32} style={{ color: '#22c55e' }} />
        </div>
        <h2
          className='text-xl font-bold mb-2'
          style={{ color: 'var(--text-primary)' }}
        >
          Account Created!
        </h2>
        <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
          Redirecting to login...
        </p>
      </div>
    )
  }

  return (
    <div className='w-full animate-fade-in'>
      <div className='mb-6 text-center'>
        <h2
          className='text-2xl font-bold mb-1'
          style={{ color: 'var(--text-primary)' }}
        >
          Create account
        </h2>
        <p className='text-sm' style={{ color: 'var(--text-secondary)' }}>
          Start asking questions about your documents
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
          placeholder='Min 6 characters'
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
          autoComplete='new-password'
        />

        <Input
          label='Confirm Password'
          name='confirmPassword'
          type={showPassword ? 'text' : 'password'}
          placeholder='Repeat your password'
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          leftIcon={<Lock size={16} />}
          autoComplete='new-password'
        />

        <Button
          type='submit'
          fullWidth
          isLoading={isLoading}
          size='lg'
          className='mt-2'
        >
          <UserPlus size={18} />
          Create Account
        </Button>
      </form>

      <p
        className='text-center text-sm mt-6'
        style={{ color: 'var(--text-secondary)' }}
      >
        Already have an account?{' '}
        <button
          onClick={onSwitchToLogin}
          className='font-medium transition-colors hover:underline'
          style={{ color: 'var(--accent)' }}
        >
          Sign in
        </button>
      </p>
    </div>
  )
}