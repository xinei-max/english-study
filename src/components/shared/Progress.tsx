interface ProgressProps {
  value: number // 0-100
  className?: string
}

export default function Progress({ value, className = '' }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className={`w-full h-1 rounded-full overflow-hidden ${className}`}
      style={{ background: 'rgba(255,255,255,0.06)' }}>
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{
          width: `${clamped}%`,
          background: 'linear-gradient(90deg, #6C6AF0, #817EF7)',
        }}
      />
    </div>
  )
}
