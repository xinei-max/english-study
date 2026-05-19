import { useNavigate } from 'react-router-dom'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Progress from '../shared/Progress'

interface DailyPlanProps {
  newWordsCount: number
  newWordsTarget: number
  reviewCount: number
  reviewTarget: number
}

export default function DailyPlan({
  newWordsCount, newWordsTarget, reviewCount, reviewTarget,
}: DailyPlanProps) {
  const navigate = useNavigate()
  const totalDone = newWordsCount + reviewCount
  const totalTarget = newWordsTarget + reviewTarget
  const totalPercent = totalTarget > 0 ? (totalDone / totalTarget) * 100 : 0

  return (
    <Card hover>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">今日学习计划</h2>
          <p className="text-xs text-muted mt-0.5">坚持就是胜利，每一步都算数</p>
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #EBF0F5, #E8F4F5)' }}>
          <span className="text-lg font-bold text-primary">{Math.round(totalPercent)}</span>
        </div>
      </div>

      <Progress value={totalPercent} color="primary" className="mb-4" />

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl p-3.5" style={{ background: 'rgba(59,107,158,0.05)' }}>
          <p className="text-xs text-muted mb-1">新学单词</p>
          <p className="text-xl font-bold text-primary">
            {newWordsCount}<span className="text-sm font-normal text-muted">/{newWordsTarget}</span>
          </p>
        </div>
        <div className="rounded-xl p-3.5" style={{ background: 'rgba(91,175,181,0.05)' }}>
          <p className="text-xs text-muted mb-1">复习单词</p>
          <p className="text-xl font-bold text-accent">
            {reviewCount}<span className="text-sm font-normal text-muted">/{reviewTarget}</span>
          </p>
        </div>
      </div>

      <Button variant="primary" className="w-full" onClick={() => navigate('/word-study')}>
        开始学习
      </Button>
    </Card>
  )
}
