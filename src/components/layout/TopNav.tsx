import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../../stores/useAuthStore'
import LoginModal from '../auth/LoginModal'
import RegisterModal from '../auth/RegisterModal'

const navItems = [
  { to: '/home', label: 'Overview' },
  { to: '/word-study', label: 'Words' },
  { to: '/listen-read', label: 'Listen' },
  { to: '/speak', label: 'Speak' },
  { to: '/quiz-grammar', label: 'Practice' },
  { to: '/profile', label: 'Profile' },
]

export default function TopNav() {
  const { user, logout } = useAuthStore()
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  return (
    <>
      <header className="h-12 flex items-center px-6 shrink-0 select-none relative"
        style={{ background: 'rgba(9,9,11,0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        {/* Logo */}
        <NavLink to="/home" className="flex items-center gap-2.5 mr-10 no-underline group">
          <div className="w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #6C6AF0, #817EF7)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
          </div>
          <span className="text-[13px] font-semibold tracking-tight text-text-primary">
            LexiMind
          </span>
        </NavLink>

        {/* Nav */}
        <nav className="flex items-center gap-0.5 h-full flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-1 rounded-md text-[12px] font-medium transition-all duration-150 tracking-tight
                ${isActive
                  ? 'text-text-primary'
                  : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-hover'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-2 ml-auto">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold"
                  style={{ background: 'linear-gradient(135deg, #6C6AF0, #817EF7)' }}>
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="text-[12px] text-text-secondary">{user.username}</span>
              </div>
              <button onClick={logout}
                className="text-[11px] text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer">
                Exit
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button onClick={() => setShowLogin(true)}
                className="text-[12px] text-text-secondary hover:text-text-primary transition-colors cursor-pointer px-2 py-1 rounded-md hover:bg-surface-hover">
                Sign in
              </button>
              <button onClick={() => setShowRegister(true)}
                className="text-[12px] font-medium px-3 py-1 rounded-md cursor-pointer transition-all text-white"
                style={{ background: 'var(--color-accent)' }}>
                Sign up
              </button>
            </div>
          )}
        </div>
      </header>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onSwitchToRegister={() => { setShowLogin(false); setShowRegister(true) }} />}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} onSwitchToLogin={() => { setShowRegister(false); setShowLogin(true) }} />}
    </>
  )
}
