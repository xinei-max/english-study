import type { WordRecord } from '../../db/models'

interface WordCardProps { word: WordRecord; showMeaning: boolean; onToggle: () => void }

export default function WordCard({ word, showMeaning, onToggle }: WordCardProps) {
  const play = () => {
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(word.word)
    u.lang = 'en-US'; u.rate = 0.75
    speechSynthesis.speak(u)
  }

  return (
    <div onClick={onToggle}
      className="card-dark p-10 text-center cursor-pointer select-none animate-scale-in group relative overflow-hidden">
      {/* Subtle accent glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-[0.03] group-hover:opacity-[0.06] transition-opacity"
        style={{ background: 'radial-gradient(circle, #6C6AF0, transparent)' }} />

      <div className="relative z-10">
        <p className="text-[36px] font-bold text-text-primary tracking-tight mb-3">{word.word}</p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-[14px] text-text-tertiary font-mono">{word.phonetic}</span>
          <button onClick={(e) => { e.stopPropagation(); play() }}
            className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-all
              hover:bg-accent-subtle text-text-tertiary hover:text-accent">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>

        {showMeaning ? (
          <div className="animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
              <div className="w-1 h-1 rounded-full" style={{ background: 'var(--color-accent)' }} />
              <div className="flex-1 h-px" style={{ background: 'var(--color-border-subtle)' }} />
            </div>
            <div className="inline-block px-4 py-1.5 rounded-lg mb-4" style={{ background: 'var(--color-accent-subtle)' }}>
              <p className="text-[15px] font-semibold text-accent">{word.meaning}</p>
            </div>
            <div className="rounded-xl p-5 text-left" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <p className="text-[13px] text-text-secondary leading-relaxed italic">"{word.example}"</p>
              <p className="text-[12px] text-text-tertiary mt-2">{word.exampleCn}</p>
            </div>
          </div>
        ) : (
          <p className="text-[12px] text-text-tertiary mt-2">Tap to reveal meaning</p>
        )}
      </div>
    </div>
  )
}
