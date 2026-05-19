import { useState, useEffect } from 'react'
import { db } from '../../db'
import type { WrongRecord } from '../../db/models'
import Card from '../shared/Card'

const labels: Record<string, string> = { all: 'All', reading: 'Reading', cloze: 'Cloze', translation: 'Translation', listening: 'Listening' }

export default function WrongBook() {
  const [records, setRecords] = useState<WrongRecord[]>([])
  const [filter, setFilter] = useState('all')

  useEffect(() => { db.wrongRecords.toArray().then((a) => setRecords(a.sort((x, y) => y.createdAt.localeCompare(x.createdAt)))) }, [])

  const filtered = filter === 'all' ? records : records.filter((r) => r.questionType === filter)

  const del = async (id: number) => { await db.wrongRecords.delete(id); setRecords((p) => p.filter((r) => r.id !== id)) }
  const master = async (id: number) => { await db.wrongRecords.update(id, { mastered: true }); setRecords((p) => p.map((r) => r.id === id ? { ...r, mastered: true } : r)) }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1">
          {Object.entries(labels).map(([k, v]) => (
            <button key={k} onClick={() => setFilter(k)}
              className={`px-3 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer
                ${filter === k ? 'text-text-primary bg-surface-elevated border border-border' : 'text-text-tertiary hover:text-text-secondary'}`}>
              {v}{k !== 'all' && <span className="ml-1 opacity-50">({records.filter((r) => r.questionType === k).length})</span>}
            </button>
          ))}
        </div>
        {records.length > 0 && (
          <button onClick={async () => { await db.wrongRecords.clear(); setRecords([]) }}
            className="text-[11px] text-text-tertiary hover:text-danger transition-colors cursor-pointer">Clear all</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <Card className="text-center py-16">
          <p className="text-[14px] font-semibold text-text-primary mb-1">No mistakes</p>
          <p className="text-[12px] text-text-tertiary">Wrong answers appear here automatically</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((r) => (
            <Card key={r.id} className={`p-4 ${r.mastered ? 'opacity-50' : ''}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-accent-subtle text-accent">{labels[r.questionType] || r.questionType}</span>
                    {r.mastered && <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-success-subtle text-success">Mastered</span>}
                  </div>
                  <p className="text-[12px] text-text-primary font-medium mb-1 truncate">{r.questionText}</p>
                  <div className="flex gap-4 text-[11px]">
                    <span className="text-danger">You: {r.userAnswer || '(empty)'}</span>
                    <span className="text-success">Answer: {r.correctAnswer}</span>
                  </div>
                  <p className="text-[11px] text-text-tertiary mt-1">{r.explanation}</p>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  {!r.mastered && (
                    <button onClick={() => master(r.id!)} className="text-[10px] px-2 py-1 rounded cursor-pointer bg-success-subtle text-success hover:bg-success/20 transition-colors">Done</button>
                  )}
                  <button onClick={() => del(r.id!)} className="text-[10px] px-2 py-1 rounded cursor-pointer text-text-tertiary hover:text-danger transition-colors">Del</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
