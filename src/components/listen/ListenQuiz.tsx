import type { ListeningQuestion } from '../../data/listening-data'

interface ListenQuizProps {
  questions: ListeningQuestion[]
  userAnswers: Record<string, string>
  showResult: Record<string, boolean>
  onAnswer: (questionId: string, answer: string) => void
}

export default function ListenQuiz({ questions, userAnswers, showResult, onAnswer }: ListenQuizProps) {
  const getResultClass = (q: ListeningQuestion, option: string) => {
    if (!showResult[q.id]) return ''
    if (option === q.answer) return 'bg-success/10 border-success text-success'
    if (userAnswers[q.id] === option && option !== q.answer) return 'bg-warning/10 border-warning text-warning'
    return ''
  }

  return (
    <div className="space-y-5">
      {questions.map((q, idx) => (
        <div key={q.id} className="bg-surface rounded-lg border border-divider p-5"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <p className="text-sm font-semibold text-foreground mb-3">
            {idx + 1}. {q.question}
          </p>

          {q.type === 'choice' && q.options && (
            <div className="space-y-2">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => !showResult[q.id] && onAnswer(q.id, opt)}
                  disabled={showResult[q.id]}
                  className={`w-full text-left px-4 py-2.5 rounded-md text-sm border transition-colors cursor-pointer
                    ${userAnswers[q.id] === opt ? 'border-primary bg-primary-soft' : 'border-divider hover:bg-primary-soft/50'}
                    ${getResultClass(q, opt)}
                    ${showResult[q.id] ? 'cursor-default' : ''}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {q.type === 'blank' && (
            <div>
              <input
                type="text"
                value={userAnswers[q.id] || ''}
                onChange={(e) => !showResult[q.id] && onAnswer(q.id, e.target.value)}
                disabled={showResult[q.id]}
                placeholder="输入你的答案..."
                className="w-full px-4 py-2.5 rounded-md border border-divider text-sm
                  focus:outline-none focus:border-primary transition-colors
                  disabled:bg-primary-soft/50"
              />
            </div>
          )}

          {showResult[q.id] && (
            <div className={`mt-3 p-3 rounded-md text-xs
              ${userAnswers[q.id] === q.answer ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
              <p className="font-semibold mb-1">
                {userAnswers[q.id] === q.answer ? '✓ 正确' : `✗ 错误，正确答案：${q.answer}`}
              </p>
              <p className="opacity-80">{q.explanation}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
