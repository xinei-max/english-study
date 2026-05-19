import type { WordRecord, StudyRecord } from '../../db/models'

interface WordListProps { words: WordRecord[]; records: StudyRecord[]; title: string; emptyText?: string }

export default function WordList({ words, records, title, emptyText = 'No words' }: WordListProps) {
  if (words.length === 0) {
    return (
      <div className="card-dark p-10 text-center">
        <p className="text-[13px] text-text-tertiary">{emptyText}</p>
      </div>
    )
  }
  return (
    <div className="card-dark overflow-hidden">
      <div className="px-5 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
        <p className="text-[12px] font-semibold text-text-primary">{title}</p>
        <span className="text-[11px] text-text-tertiary font-mono">{words.length}</span>
      </div>
      <div className="divide-y" style={{ borderColor: 'var(--color-border-subtle)' }}>
        {words.map((w) => {
          const record = records.find((r) => r.wordId === w.id)
          return (
            <div key={w.id} className="px-5 py-3 flex items-center justify-between hover:bg-surface-hover transition-colors">
              <div className="flex-1 min-w-0">
                <span className="text-[13px] font-semibold text-text-primary">{w.word}</span>
                <span className="text-[11px] text-text-tertiary font-mono ml-2">{w.phonetic}</span>
                <span className="text-[12px] text-text-tertiary ml-3 truncate">{w.meaning}</span>
              </div>
              {record && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full ml-3 shrink-0 font-medium ${record.stage >= 6 ? 'text-success bg-success-subtle' : 'text-accent bg-accent-subtle'}`}>
                  {record.stage >= 6 ? 'M' : `S${record.stage}`}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
