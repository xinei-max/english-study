import { useState } from 'react'
import { useAuthStore } from '../../stores/useAuthStore'

interface LoginModalProps { onClose: () => void; onSwitchToRegister: () => void }

export default function LoginModal({ onClose, onSwitchToRegister }: LoginModalProps) {
  const { login, loading, error, clearError } = useAuthStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (await login(username, password)) onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] p-8 rounded-2xl animate-scale-in"
        style={{ background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }}>
        <div className="mb-8">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
            style={{ background: 'linear-gradient(135deg, #6C6AF0, #817EF7)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <h2 className="text-xl font-semibold text-text-primary tracking-tight">Welcome back</h2>
          <p className="text-[13px] text-text-tertiary mt-1">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" placeholder="Username or email" value={username}
            onChange={(e) => { setUsername(e.target.value); clearError() }}
            className="input-dark w-full" required />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => { setPassword(e.target.value); clearError() }}
            className="input-dark w-full" required />
          {error && <p className="text-[12px] px-3 py-2 rounded-lg" style={{ background: 'var(--color-danger-subtle)', color: 'var(--color-danger)' }}>{error}</p>}
          <button type="submit" disabled={loading} className="btn btn-primary w-full py-2.5">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="text-[12px] text-text-tertiary text-center mt-4">
          No account? <button onClick={onSwitchToRegister} className="text-accent hover:text-accent-hover font-medium cursor-pointer">Create one</button>
        </p>
      </div>
    </div>
  )
}
