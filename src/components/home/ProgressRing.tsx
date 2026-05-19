interface ProgressRingProps {
  percent: number
  size?: number
  strokeWidth?: number
  label: string
  sublabel: string
}

export default function ProgressRing({
  percent, size = 130, strokeWidth = 10, label, sublabel,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B6B9E" />
            <stop offset="100%" stopColor="#5BAFB5" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="#E8ECF1" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="url(#ringGrad)" strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
          filter="drop-shadow(0 2px 4px rgba(59,107,158,0.2))"
        />
      </svg>
      <div className="text-center -mt-16 mb-1">
        <span className="text-2xl font-bold text-foreground">{Math.round(percent)}%</span>
      </div>
      <p className="text-sm font-semibold text-foreground">{label}</p>
      <p className="text-xs text-muted">{sublabel}</p>
    </div>
  )
}
