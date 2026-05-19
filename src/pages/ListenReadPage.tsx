import { useState, useCallback } from 'react'
import AudioPlayer from '../components/listen/AudioPlayer'
import { LISTENING_DATA, type ListeningItem } from '../data/listening-data'
import { db } from '../db'
import { todayStr } from '../utils/date'
import Card from '../components/shared/Card'

export default function ListenReadPage() {
  const [active, setActive] = useState<ListeningItem>(LISTENING_DATA[0])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [show, setShow] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)

  const handleAnswer = useCallback((qid: string, ans: string) => setAnswers((p) => ({ ...p, [qid]: ans })), [])

  const submit = useCallback(async () => {
    const ns: Record<string, boolean> = {}; active.questions.forEach((q) => { ns[q.id] = true }); setShow(ns); setSubmitted(true)
    for (const q of active.questions) {
      const ua = answers[q.id] || ''
      if (ua.trim().toLowerCase() !== q.answer.trim().toLowerCase()) {
        await db.wrongRecords.add({ questionId: q.id, questionType: 'listening', questionText: q.question, userAnswer: ua, correctAnswer: q.answer, explanation: q.explanation, createdAt: todayStr(), reviewCount: 0, mastered: false })
      }
    }
  }, [active, answers])

  const reset = () => { setAnswers({}); setShow({}); setSubmitted(false) }
  const correct = active.questions.filter((q) => (answers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase()).length

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <p className="text-[11px] font-medium tracking-widest uppercase text-text-tertiary mb-2">Listening & Reading</p>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Comprehension</h1>
      </div>

      <div className="flex gap-2 mb-6">
        {LISTENING_DATA.map((d) => (
          <button key={d.id} onClick={() => { setActive(d); reset() }}
            className={`px-4 py-1.5 rounded-md text-[12px] font-medium transition-all cursor-pointer
              ${active.id === d.id ? 'text-text-primary bg-surface-elevated border border-border' : 'text-text-tertiary hover:text-text-secondary'}`}>
            {d.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-2 space-y-4">
          <AudioPlayer text={active.audioText} title={active.title} />
          <Card className="p-5">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider mb-3">Transcript</p>
            <pre className="text-[13px] text-text-primary whitespace-pre-wrap font-sans leading-relaxed">{active.transcript}</pre>
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
              <p className="text-[11px] font-semibold text-text-tertiary uppercase tracking-wider mb-2">Translation</p>
              <p className="text-[12px] text-text-tertiary leading-relaxed">{active.transcriptCn}</p>
            </div>
          </Card>
        </div>

        <div className="col-span-3 space-y-4">
          {active.questions.map((q, idx) => (
            <Card key={q.id} className="p-5">
              <p className="text-[13px] font-semibold text-text-primary mb-3">{idx + 1}. {q.question}</p>
              {q.type === 'choice' && q.options ? (
                <div className="space-y-1.5">
                  {q.options.map((opt) => {
                    const isSel = answers[q.id] === opt
                    const isCorrect = show[q.id] && opt === q.answer
                    const isWrong = show[q.id] && isSel && opt !== q.answer
                    return (
                      <button key={opt} onClick={() => !show[q.id] && handleAnswer(q.id, opt)} disabled={show[q.id]}
                        className={`w-full text-left px-3 py-2 rounded-md text-[12px] transition-all cursor-pointer
                          ${isSel && !show[q.id] ? 'bg-accent-subtle text-accent' : ''}
                          ${isCorrect ? 'bg-success-subtle text-success' : ''}
                          ${isWrong ? 'bg-danger-subtle text-danger' : ''}
                          ${!isSel && !show[q.id] ? 'text-text-secondary hover:bg-surface-hover' : ''}
                        `}>
                        {opt}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <input type="text" value={answers[q.id] || ''}
                  onChange={(e) => !show[q.id] && handleAnswer(q.id, e.target.value)}
                  disabled={show[q.id]} placeholder="Type your answer..."
                  className="input-dark w-full" />
              )}
              {show[q.id] && (
                <div className={`mt-3 p-3 rounded-lg text-[11px] ${(answers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase() ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                  <p className="font-semibold mb-0.5">{(answers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase() ? 'Correct' : `Wrong — answer: ${q.answer}`}</p>
                  <p className="opacity-80">{q.explanation}</p>
                </div>
              )}
            </Card>
          ))}
          {!submitted ? (
            <button onClick={submit} className="btn btn-primary w-full py-3">Submit answers</button>
          ) : (
            <div className="flex items-center gap-4">
              <div className={`flex-1 py-3 rounded-lg text-center text-[13px] font-medium ${correct === active.questions.length ? 'bg-success-subtle text-success' : 'bg-accent-subtle text-accent'}`}>
                {correct}/{active.questions.length} correct
              </div>
              <button onClick={reset} className="btn btn-secondary py-3 px-6">Retry</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
