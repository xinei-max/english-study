import { useState } from 'react'
import { useAuthStore } from '../../stores/useAuthStore'

interface RegisterModalProps { onClose: () => void; onSwitchToLogin: () => void }

export default function RegisterModal({ onClose, onSwitchToLogin }: RegisterModalProps) {
  const { register, loading, error, clearError } = useAuthStore()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (await register(username, email, password)) onClose()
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
            style={{ background: 'linear-gradient(135deg, #6C6AF0, #22C55E)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
          </div>
          <h2 className="text-xl font-semibold text-text-primary tracking-tight">Create account</h2>
          <p className="text-[13px] text-text-tertiary mt-1">Start your learning journey</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" placeholder="Username" value={username}
            onChange={(e) => { setUsername(e.target.value); clearError() }} className="input-dark w-full" required />
          <input type="email" placeholder="Email" value={email}
            onChange={(e) => { setEmail(e.target.value); clearError() }} className="input-dark w-full" required />
          <input type="password" placeholder="Password (min 6 characters)" value={password}
            onChange={(e) => { setPassword(e.target.value); clearError() }} className="input-dark w-full" required minLength={6} />
          {error && <p className="text-[12px] px-3 py-2 rounded-lg" style={{ background: 'var(--color-danger-subtle)', color: 'var(--color-danger)' }}>{error}</p>}
          <button type="submit" disabled={loading} className="btn btn-primary w-full py-2.5">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>
        <p className="text-[12px] text-text-tertiary text-center mt-4">
          Already have one? <button onClick={onSwitchToLogin} className="text-accent hover:text-accent-hover font-medium cursor-pointer">Sign in</button>
        </p>
      </div>
    </div>
  )
}
