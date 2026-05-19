import { useEffect, useState } from 'react'
import Card from '../components/shared/Card'
import Progress from '../components/shared/Progress'
import WrongBook from '../components/quiz/WrongBook'
import { useStudyStore } from '../stores/useStudyStore'
import { useWordStore } from '../stores/useWordStore'
import { useAuthStore } from '../stores/useAuthStore'
import { db } from '../db'
import { calcStreak, todayStr } from '../utils/date'
import { uploadStudyData, downloadStudyData } from '../utils/sync'

type PTab = 'stats' | 'wrongbook' | 'sync'

export default function ProfilePage() {
  const { todayNewCount, todayReviewCount, studyDates } = useStudyStore()
  const { studyRecords } = useWordStore()
  const user = useAuthStore((s) => s.user)
  const [tab, setTab] = useState<PTab>('stats')
  const [totalWords, setTotalWords] = useState(0)
  const [mastered, setMastered] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    db.studyRecords.toArray().then((r) => {
      setTotalWords(r.length); setMastered(r.filter((x) => x.stage >= 6).length); setMinutes(r.length * 2)
    })
  }, [])

  const streak = calcStreak(studyDates)
  const last7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return d.toISOString().split('T')[0] }).reverse()
  const ds = new Set(studyDates)

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <p className="text-[11px] font-medium tracking-widest uppercase text-text-tertiary mb-2">Profile</p>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Your Progress</h1>
      </div>

      <div className="flex gap-1 mb-8">
        {[
          { key: 'stats' as PTab, label: 'Stats' },
          { key: 'wrongbook' as PTab, label: 'Mistakes' },
          { key: 'sync' as PTab, label: 'Sync' },
        ].map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-1.5 rounded-md text-[12px] font-medium transition-all cursor-pointer
              ${tab === t.key ? 'text-text-primary bg-surface-elevated border border-border' : 'text-text-tertiary hover:text-text-secondary'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'stats' && (
        <>
          <div className="grid grid-cols-4 gap-3 mb-8 stagger">
            {[
              { v: todayNewCount, l: 'New today', c: '#6C6AF0' },
              { v: todayReviewCount, l: 'Reviewed', c: '#22C55E' },
              { v: `${streak}d`, l: 'Streak', c: '#F59E0B' },
              { v: `${minutes}m`, l: 'Total time', c: '#3B82F6' },
            ].map((s) => (
              <Card key={s.l} className="p-5">
                <p className="text-[28px] font-bold tracking-tight mb-1 font-mono" style={{ color: s.c }}>{s.v}</p>
                <p className="text-[12px] text-text-tertiary">{s.l}</p>
              </Card>
            ))}
          </div>

          <Card className="p-6 mb-8">
            <p className="text-[12px] font-semibold text-text-primary mb-4">Last 7 days</p>
            <div className="flex gap-2">
              {last7.map((date) => {
                const ok = ds.has(date)
                const td = date === todayStr()
                return (
                  <div key={date} className="flex-1 text-center">
                    <div className="h-10 rounded-md mb-1 transition-all"
                      style={{ background: ok ? 'var(--color-accent)' : 'rgba(255,255,255,0.04)', border: td ? '2px solid var(--color-accent)' : 'none' }} />
                    <p className="text-[10px] text-text-tertiary font-mono">{date.slice(5)}</p>
                  </div>
                )
              })}
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-6">
            <Card className="p-6">
              <p className="text-[12px] font-semibold text-text-primary mb-4">Mastery</p>
              <div className="flex items-center gap-4 mb-2">
                <Progress value={totalWords > 0 ? (mastered / totalWords) * 100 : 0} className="flex-1" />
                <span className="text-[14px] font-bold text-accent font-mono">{totalWords > 0 ? Math.round((mastered / totalWords) * 100) : 0}%</span>
              </div>
              <p className="text-[11px] text-text-tertiary">{mastered}/{totalWords} words mastered</p>
            </Card>
            <Card className="p-6">
              <p className="text-[12px] font-semibold text-text-primary mb-4">Stage distribution</p>
              <div className="space-y-1.5">
                {[0, 1, 2, 3, 4, 5, 6].map((st) => {
                  const n = studyRecords.filter((r) => r.stage === st).length
                  return (
                    <div key={st} className="flex items-center gap-2">
                      <span className="text-[10px] text-text-tertiary w-10 shrink-0 font-mono">{st === 0 ? 'New' : st === 6 ? 'Done' : `S${st}`}</span>
                      <Progress value={(n / Math.max(1, studyRecords.length)) * 100} className="flex-1" />
                      <span className="text-[10px] text-text-tertiary font-mono w-5 text-right">{n}</span>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </>
      )}

      {tab === 'wrongbook' && <WrongBook />}

      {tab === 'sync' && (
        <div className="max-w-lg">
          {!user ? (
            <Card className="p-10 text-center">
              <p className="text-[14px] font-semibold text-text-primary mb-2">Sign in to sync</p>
              <p className="text-[12px] text-text-tertiary">Your learning data syncs across devices</p>
            </Card>
          ) : (
            <SyncPanel user={user} totalWords={totalWords} />
          )}
        </div>
      )}
    </div>
  )
}

function SyncPanel({ user, totalWords }: { user: { username: string; email: string }; totalWords: number }) {
  const [syncing, setSyncing] = useState(false)
  const [msg, setMsg] = useState('')
  const [s, setS] = useState({ records: 0, wrongs: 0 })

  useEffect(() => {
    Promise.all([db.studyRecords.count(), db.wrongRecords.count()]).then(([r, w]) => setS({ records: r, wrongs: w }))
  }, [])

  const upload = async () => { setSyncing(true); setMsg(''); const ok = await uploadStudyData(); setMsg(ok ? 'Uploaded to cloud' : 'Failed — is the server running?'); setSyncing(false) }
  const download = async () => {
    setSyncing(true); setMsg(''); const ok = await downloadStudyData()
    setMsg(ok ? 'Downloaded from cloud' : 'Failed — is the server running?')
    const [r, w] = await Promise.all([db.studyRecords.count(), db.wrongRecords.count()])
    setS({ records: r, wrongs: w }); setSyncing(false)
  }

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <p className="text-[12px] font-semibold text-text-primary mb-4">Account</p>
        <p className="text-[13px] text-text-primary">{user.username}</p>
        <p className="text-[12px] text-text-tertiary">{user.email}</p>
      </Card>
      <Card className="p-6">
        <p className="text-[12px] font-semibold text-text-primary mb-4">Local data</p>
        <div className="grid grid-cols-3 gap-3 text-center mb-4">
          <div className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-lg font-bold text-accent font-mono">{totalWords}</p>
            <p className="text-[10px] text-text-tertiary">Words</p>
          </div>
          <div className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-lg font-bold text-success font-mono">{s.records}</p>
            <p className="text-[10px] text-text-tertiary">Records</p>
          </div>
          <div className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="text-lg font-bold text-warning font-mono">{s.wrongs}</p>
            <p className="text-[10px] text-text-tertiary">Mistakes</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={upload} disabled={syncing} className="btn btn-primary flex-1 py-2 text-[12px]">{syncing ? 'Working...' : 'Upload'}</button>
          <button onClick={download} disabled={syncing} className="btn btn-secondary flex-1 py-2 text-[12px]">{syncing ? 'Working...' : 'Download'}</button>
        </div>
        {msg && <p className={`text-[11px] mt-3 ${msg.includes('Failed') ? 'text-danger' : 'text-success'}`}>{msg}</p>}
      </Card>
    </div>
  )
}
