import { useState, useCallback } from 'react'
import { QUIZ_DATA, GRAMMAR_POINTS, type QuizItem } from '../data/quiz-data'
import { SENTENCES } from '../data/sentences'
import { db } from '../db'
import { todayStr } from '../utils/date'
import Card from '../components/shared/Card'
import SentenceParse from '../components/sentence/SentenceParse'
import Translator from '../components/translate/Translator'

type Tab = 'quiz' | 'grammar' | 'sentence' | 'translate'

export default function QuizGrammarPage() {
  const [tab, setTab] = useState<Tab>('quiz')
  const [activeQuiz, setActiveQuiz] = useState<QuizItem>(QUIZ_DATA[0])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [show, setShow] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [activeGram, setActiveGram] = useState(GRAMMAR_POINTS[0])
  const [activeSen, setActiveSen] = useState(SENTENCES[0])

  const handleAnswer = useCallback((qid: string, ans: string) => setAnswers((p) => ({ ...p, [qid]: ans })), [])

  const submit = useCallback(async () => {
    const ns: Record<string, boolean> = {}; activeQuiz.questions.forEach((q) => { ns[q.id] = true }); setShow(ns); setSubmitted(true)
    for (const q of activeQuiz.questions) {
      const ua = answers[q.id] || ''
      if (ua.trim().toLowerCase() !== q.answer.trim().toLowerCase()) {
        await db.wrongRecords.add({ questionId: q.id, questionType: activeQuiz.type, questionText: q.question, userAnswer: ua, correctAnswer: q.answer, explanation: q.explanation, createdAt: todayStr(), reviewCount: 0, mastered: false })
      }
    }
  }, [activeQuiz, answers])

  const reset = () => { setAnswers({}); setShow({}); setSubmitted(false) }
  const correct = activeQuiz.questions.filter((q) => (answers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase()).length

  const tabs: { key: Tab; label: string }[] = [
    { key: 'quiz', label: 'Quiz' }, { key: 'grammar', label: 'Grammar' },
    { key: 'sentence', label: 'Parse' }, { key: 'translate', label: 'Translate' },
  ]

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <p className="text-[11px] font-medium tracking-widest uppercase text-text-tertiary mb-2">Practice & Grammar</p>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Skill Builder</h1>
      </div>

      <div className="flex gap-1 mb-8">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-1.5 rounded-md text-[12px] font-medium transition-all cursor-pointer
              ${tab === t.key ? 'text-text-primary bg-surface-elevated border border-border' : 'text-text-tertiary hover:text-text-secondary'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'quiz' && (
        <div className="grid grid-cols-4 gap-6">
          <div className="col-span-1 space-y-1">
            {QUIZ_DATA.map((qz) => (
              <button key={qz.id} onClick={() => { setActiveQuiz(qz); reset() }}
                className={`w-full text-left px-3 py-2 rounded-md text-[12px] transition-all cursor-pointer
                  ${activeQuiz.id === qz.id ? 'bg-surface-elevated text-text-primary border border-border' : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-hover'}`}>
                <span className="text-[10px] uppercase text-text-tertiary block">{qz.category}</span>
                {qz.title}
              </button>
            ))}
          </div>
          <div className="col-span-3">
            {activeQuiz.passage && (
              <Card className="p-5 mb-5">
                <p className="text-[13px] text-text-primary leading-relaxed whitespace-pre-wrap">{activeQuiz.passage}</p>
                {activeQuiz.passageCn && (
                  <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
                    <p className="text-[12px] text-text-tertiary leading-relaxed">{activeQuiz.passageCn}</p>
                  </div>
                )}
              </Card>
            )}
            <div className="space-y-3">
              {activeQuiz.questions.map((q, idx) => (
                <Card key={q.id} className="p-5">
                  <p className="text-[13px] font-semibold text-text-primary mb-3">{idx + 1}. {q.question}</p>
                  {q.options ? (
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
                              ${!isSel && !show[q.id] ? 'text-text-secondary hover:bg-surface-hover' : ''}`}>
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <textarea value={answers[q.id] || ''} onChange={(e) => !show[q.id] && handleAnswer(q.id, e.target.value)}
                      disabled={show[q.id]} rows={3} placeholder="Type your answer..."
                      className="input-dark w-full resize-none" />
                  )}
                  {show[q.id] && (
                    <div className={`mt-3 p-3 rounded-lg text-[11px] ${(answers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase() ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                      <p className="font-semibold mb-0.5">{(answers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase() ? 'Correct' : `Answer: ${q.answer}`}</p>
                      <p className="opacity-80">{q.explanation}</p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
            {!submitted ? (
              <button onClick={submit} className="btn btn-primary w-full py-3 mt-4">Submit</button>
            ) : (
              <div className="flex items-center gap-4 mt-4">
                <div className={`flex-1 py-3 rounded-lg text-center text-[13px] font-medium ${correct === activeQuiz.questions.length ? 'bg-success-subtle text-success' : 'bg-accent-subtle text-accent'}`}>
                  {correct}/{activeQuiz.questions.length} correct
                </div>
                <button onClick={reset} className="btn btn-secondary py-3 px-6">Retry</button>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'grammar' && (
        <div className="grid grid-cols-4 gap-6">
          <div className="col-span-1 space-y-1">
            {GRAMMAR_POINTS.map((gp) => (
              <button key={gp.id} onClick={() => setActiveGram(gp)}
                className={`w-full text-left px-3 py-2 rounded-md text-[12px] transition-all cursor-pointer
                  ${activeGram.id === gp.id ? 'bg-surface-elevated text-text-primary border border-border' : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-hover'}`}>
                {gp.title}
              </button>
            ))}
          </div>
          <div className="col-span-3">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">{activeGram.title}</h3>
              <pre className="text-[13px] text-text-secondary whitespace-pre-wrap font-sans leading-relaxed">{activeGram.content}</pre>
            </Card>
          </div>
        </div>
      )}

      {tab === 'sentence' && (
        <div className="grid grid-cols-4 gap-6">
          <div className="col-span-1 space-y-1">
            {SENTENCES.map((s) => (
              <button key={s.id} onClick={() => setActiveSen(s)}
                className={`w-full text-left px-3 py-2 rounded-md text-[12px] transition-all cursor-pointer
                  ${activeSen.id === s.id ? 'bg-surface-elevated text-text-primary border border-border' : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-hover'}`}>
                <span className={`text-[10px] block ${s.level === 'easy' ? 'text-success' : s.level === 'medium' ? 'text-accent' : 'text-warning'}`}>
                  {s.level.toUpperCase()}
                </span>
                <span className="line-clamp-2">{s.sentence.slice(0, 40)}...</span>
              </button>
            ))}
          </div>
          <div className="col-span-3">
            <SentenceParse sentence={activeSen} />
          </div>
        </div>
      )}

      {tab === 'translate' && (
        <div className="max-w-2xl mx-auto">
          <Translator />
        </div>
      )}
    </div>
  )
}
