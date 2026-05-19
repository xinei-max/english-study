import { useNavigate } from 'react-router-dom'
import Card from '../shared/Card'

const actions = [
  { label: '背单词', desc: '艾宾浩斯科学记忆', to: '/word-study', icon: '📖', gradient: 'linear-gradient(135deg, #EBF0F5, #dce8f5)' },
  { label: '练听力', desc: '精听泛听结合训练', to: '/listen-read', icon: '🎧', gradient: 'linear-gradient(135deg, #E8F4F5, #d4ebed)' },
  { label: '刷题', desc: '分类题库实战练习', to: '/quiz-grammar', icon: '📝', gradient: 'linear-gradient(135deg, #EBF0F5, #e0e8f2)' },
  { label: '口语', desc: '跟读模仿对比纠音', to: '/speak', icon: '🎙️', gradient: 'linear-gradient(135deg, #E8F4F5, #dcecee)' },
]

export default function QuickActions() {
  const navigate = useNavigate()

  return (
    <Card>
      <h3 className="text-sm font-semibold text-foreground mb-3">快捷入口</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((a) => (
          <button
            key={a.to}
            onClick={() => navigate(a.to)}
            className="rounded-xl p-4 text-left cursor-pointer transition-all duration-200
              hover:scale-[1.03] active:scale-[0.98] group"
            style={{ background: a.gradient }}
          >
            <span className="text-2xl block mb-1.5">{a.icon}</span>
            <p className="text-sm font-semibold text-foreground">{a.label}</p>
            <p className="text-xs text-muted mt-0.5">{a.desc}</p>
          </button>
        ))}
      </div>
    </Card>
  )
}
