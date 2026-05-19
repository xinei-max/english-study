import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/shared/Card'
import Progress from '../components/shared/Progress'
import { useStudyStore } from '../stores/useStudyStore'
import { useWordStore } from '../stores/useWordStore'
import { db } from '../db'
import { calcStreak, todayStr } from '../utils/date'

const quickLinks = [
  { label: 'Words', desc: 'Smart review', to: '/word-study', key: 'W', gradient: 'linear-gradient(135deg, #6C6AF0, #817EF7)' },
  { label: 'Listening', desc: 'Audio practice', to: '/listen-read', key: 'L', gradient: 'linear-gradient(135deg, #22C55E, #16A34A)' },
  { label: 'Speaking', desc: 'Pronunciation', to: '/speak', key: 'S', gradient: 'linear-gradient(135deg, #F59E0B, #D97706)' },
  { label: 'Practice', desc: 'Quiz & grammar', to: '/quiz-grammar', key: 'P', gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)' },
]

export default function HomePage() {
  const navigate = useNavigate()
  const { todayNewCount, todayReviewCount, studyDates, setStudyDates, addStudyDate } = useStudyStore()
  const { studyRecords } = useWordStore()
  const [totalWords, setTotalWords] = useState(0)
  const [mastered, setMastered] = useState(0)

  useEffect(() => {
    db.studyRecords.toArray().then((records) => {
      setTotalWords(records.length)
      setMastered(records.filter((r) => r.stage >= 6).length)
      setStudyDates([...new Set(records.map((r) => r.lastStudyAt).filter(Boolean))] as string[])
    })
  }, [setStudyDates])
  useEffect(() => { addStudyDate(todayStr()) }, [addStudyDate])

  const streak = calcStreak(studyDates)
  const reviewTarget = studyRecords.filter((r) => r.nextReviewAt <= todayStr()).length
  const totalDone = todayNewCount + todayReviewCount
  const pct = totalWords > 0 ? Math.round((mastered / totalWords) * 100) : 0

  return (
    <div className="animate-slide-up">
      {/* Hero section */}
      <div className="mb-10">
        <p className="text-[11px] font-medium tracking-widest uppercase text-text-tertiary mb-3">
          {new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening'}
        </p>
        <h1 className="text-[32px] font-bold tracking-tight text-text-primary leading-tight">
          Your learning<br />dashboard
        </h1>
      </div>

      {/* Quick links — 2x2 grid */}
      <div className="grid grid-cols-4 gap-3 mb-10 stagger">
        {quickLinks.map((link) => (
          <button key={link.to} onClick={() => navigate(link.to)}
            className="card-dark p-4 text-left cursor-pointer group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 rounded-bl-3xl opacity-[0.06] group-hover:opacity-[0.1] transition-opacity"
              style={{ background: link.gradient }} />
            <div className="w-8 h-8 rounded-md flex items-center justify-center text-[11px] font-bold text-white mb-3"
              style={{ background: link.gradient }}>
              {link.key}
            </div>
            <p className="text-[13px] font-semibold text-text-primary mb-0.5">{link.label}</p>
            <p className="text-[11px] text-text-tertiary">{link.desc}</p>
          </button>
        ))}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3 mb-10 stagger">
        {[
          { v: `${streak}d`, l: 'Streak', c: '#F59E0B' },
          { v: `${totalDone}`, l: 'Today', c: '#6C6AF0' },
          { v: `${totalWords}`, l: 'Total words', c: '#22C55E' },
          { v: `${mastered}`, l: 'Mastered', c: '#3B82F6' },
        ].map((s) => (
          <Card key={s.l} className="p-5">
            <p className="text-[28px] font-bold tracking-tight mb-1 font-mono" style={{ color: s.c }}>{s.v}</p>
            <p className="text-[12px] text-text-tertiary">{s.l}</p>
          </Card>
        ))}
      </div>

      {/* Progress + Plan */}
      <div className="grid grid-cols-2 gap-6">
        {/* Mastery ring */}
        <Card className="p-8 flex flex-col items-center justify-center">
          <svg width="160" height="160" className="transform -rotate-90 mb-4">
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6C6AF0" /><stop offset="100%" stopColor="#817EF7" />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r="66" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="10" />
            <circle cx="80" cy="80" r="66" fill="none" stroke="url(#ringGrad)" strokeWidth="10"
              strokeLinecap="round" strokeDasharray={2 * Math.PI * 66}
              strokeDashoffset={2 * Math.PI * 66 * (1 - pct / 100)}
              className="transition-all duration-1000 ease-out" />
          </svg>
          <p className="text-2xl font-bold text-text-primary font-mono">{pct}%</p>
          <p className="text-[12px] text-text-tertiary mt-1">Mastery · {mastered}/{totalWords} words</p>
        </Card>

        {/* Daily plan */}
        <Card className="p-6 flex flex-col justify-between">
          <div>
            <p className="text-[13px] font-semibold text-text-primary mb-6">Today's plan</p>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-[12px] text-text-secondary">New words</span>
                  <span className="text-[12px] font-mono text-text-primary">{todayNewCount}<span className="text-text-tertiary">/20</span></span>
                </div>
                <Progress value={(todayNewCount / 20) * 100} />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-[12px] text-text-secondary">Review</span>
                  <span className="text-[12px] font-mono text-text-primary">{todayReviewCount}<span className="text-text-tertiary">/{reviewTarget || 0}</span></span>
                </div>
                <Progress value={reviewTarget > 0 ? (todayReviewCount / reviewTarget) * 100 : 0} />
              </div>
            </div>
          </div>
          <button onClick={() => navigate('/word-study')}
            className="btn btn-primary w-full py-2.5 mt-6">
            Start studying
          </button>
        </Card>
      </div>
    </div>
  )
}
