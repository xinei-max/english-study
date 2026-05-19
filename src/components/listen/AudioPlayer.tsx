import { useState, useCallback } from 'react'

interface AudioPlayerProps { text: string; title: string }

export default function AudioPlayer({ text, title }: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [rate, setRate] = useState(1)

  const speak = useCallback(() => {
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); setPlaying(false); return }
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-US'; u.rate = rate
    u.onend = () => setPlaying(false)
    u.onerror = () => setPlaying(false)
    speechSynthesis.speak(u)
    setPlaying(true)
  }, [text, rate])

  return (
    <div className="card-dark p-4">
      <div className="flex items-center gap-3">
        <button onClick={speak}
          className="w-10 h-10 rounded-lg flex items-center justify-center cursor-pointer transition-all"
          style={playing
            ? { background: 'var(--color-danger-subtle)', color: 'var(--color-danger)' }
            : { background: 'linear-gradient(135deg, #6C6AF0, #817EF7)', color: '#FAFAFA' }}>
          {playing
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>}
        </button>
        <div>
          <p className="text-[13px] font-semibold text-text-primary">{title}</p>
          <p className="text-[11px] text-text-tertiary">{playing ? 'Playing...' : 'Click to play'}</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          {[0.75, 1, 1.25].map((r) => (
            <button key={r} onClick={() => setRate(r)}
              className="text-[10px] px-2 py-1 rounded-md cursor-pointer font-mono transition-all"
              style={rate === r
                ? { background: 'var(--color-accent-subtle)', color: 'var(--color-accent)' }
                : { color: 'var(--color-text-tertiary)' }}>
              {r}x
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
