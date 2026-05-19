interface CardProps {
  children: React.ReactNode
  className?: string
  elevated?: boolean
}

export default function Card({ children, className = '', elevated = false }: CardProps) {
  return (
    <div className={`${elevated ? 'card-elevated' : 'card-dark'} ${className}`}>
      {children}
    </div>
  )
}
