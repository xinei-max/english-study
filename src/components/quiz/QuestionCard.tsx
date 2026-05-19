import type { QuizQuestion } from '../../data/quiz-data'

interface QuestionCardProps {
  question: QuizQuestion
  index: number
  userAnswer: string
  showResult: boolean
  onAnswer: (answer: string) => void
}

export default function QuestionCard({
  question, index, userAnswer, showResult, onAnswer,
}: QuestionCardProps) {
  const isCorrect = userAnswer === question.answer

  const getOptionClass = (opt: string) => {
    if (!showResult) {
      return userAnswer === opt ? 'border-primary bg-primary-soft' : 'border-divider hover:bg-primary-soft/50'
    }
    if (opt === question.answer) return 'border-success bg-success/10 text-success'
    if (userAnswer === opt && !isCorrect) return 'border-warning bg-warning/10 text-warning'
    return 'border-divider'
  }

  return (
    <div className="bg-surface rounded-lg border border-divider p-5"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
      <p className="text-sm font-semibold text-foreground mb-3">
        {index + 1}. {question.question}
      </p>

      {question.options ? (
        <div className="space-y-2">
          {question.options.map((opt) => (
            <button
              key={opt}
              onClick={() => !showResult && onAnswer(opt)}
              disabled={showResult}
              className={`w-full text-left px-4 py-2.5 rounded-md text-sm border transition-colors cursor-pointer
                ${getOptionClass(opt)}
                ${showResult ? 'cursor-default' : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <textarea
          value={userAnswer}
          onChange={(e) => !showResult && onAnswer(e.target.value)}
          disabled={showResult}
          rows={3}
          placeholder="输入你的答案..."
          className="w-full px-4 py-2.5 rounded-md border border-divider text-sm resize-none
            focus:outline-none focus:border-primary transition-colors
            disabled:bg-primary-soft/50"
        />
      )}

      {showResult && (
        <div className={`mt-3 p-3 rounded-md text-xs
          ${isCorrect ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
          <p className="font-semibold mb-1">
            {isCorrect ? '✓ 正确' : `✗ 错误`}
            {!isCorrect && question.options && ` — 正确答案：${question.answer}`}
          </p>
          <p className="opacity-80">{question.explanation}</p>
          {!question.options && (
            <div className="mt-2 p-2 bg-surface rounded border border-divider">
              <p className="text-foreground font-medium mb-0.5">参考答案：</p>
              <p className="text-foreground">{question.answer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
