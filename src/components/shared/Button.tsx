interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'warning'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  disabled?: boolean
  className?: string
}

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-primary-deep shadow-sm shadow-primary/20',
  secondary: 'bg-surface text-foreground border border-divider hover:bg-primary-soft hover:border-primary/30',
  accent: 'bg-accent text-white hover:brightness-105 shadow-sm shadow-accent/20',
  ghost: 'text-muted hover:text-foreground hover:bg-primary-soft',
  warning: 'bg-warning text-white hover:brightness-105 shadow-sm shadow-warning/20',
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm rounded-lg gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2',
}

export default function Button({
  children, variant = 'primary', size = 'md', onClick, disabled = false, className = '',
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-medium transition-all duration-200
        active:scale-[0.98] cursor-pointer
        ${variantClasses[variant]} ${sizeClasses[size]} ${className}
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100`}
    >
      {children}
    </button>
  )
}
