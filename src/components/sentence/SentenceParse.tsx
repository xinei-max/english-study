import type { SentenceItem } from '../../data/sentences'

export default function SentenceParse({ sentence }: { sentence: SentenceItem }) {
  return (
    <div className="card-dark p-6">
      <p className="text-lg font-bold text-text-primary leading-relaxed mb-3">{sentence.sentence}</p>
      <p className="text-[13px] text-text-tertiary mb-4">{sentence.translation}</p>

      <div className="flex items-center gap-2 mb-5">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium
          ${sentence.level === 'easy' ? 'text-success bg-success-subtle' : sentence.level === 'medium' ? 'text-accent bg-accent-subtle' : 'text-warning bg-warning-subtle'}`}>
          {sentence.level.toUpperCase()}
        </span>
        <span className="text-[11px] text-text-tertiary">{sentence.source}</span>
      </div>

      <div style={{ borderTop: '1px solid var(--color-border-subtle)' }} className="pt-4">
        <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider mb-4">Sentence Analysis</p>
        <div className="space-y-2">
          {sentence.analysis.map((part, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: part.color }} />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium px-2 py-1 rounded inline-block"
                  style={{ background: part.color + '1A', color: part.color }}>
                  {part.text}
                </p>
                <p className="text-[11px] text-text-tertiary mt-1">{part.roleCn} ({part.role})</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
