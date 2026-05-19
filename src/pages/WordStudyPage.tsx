import { useEffect, useState, useCallback } from 'react'
import BookSelector from '../components/word/BookSelector'
import WordCard from '../components/word/WordCard'
import WordList from '../components/word/WordList'
import Card from '../components/shared/Card'
import Progress from '../components/shared/Progress'
import { useWordStore } from '../stores/useWordStore'
import { useStudyStore } from '../stores/useStudyStore'
import { db } from '../db'
import { getWordsByBook } from '../data/cet4-words'
import { calcNextReview, getTodayReviewWords, MAX_STAGE } from '../utils/ebbinghaus'
import { todayStr } from '../utils/date'
import type { WordRecord } from '../db/models'

export default function WordStudyPage() {
  const { selectedBook, setSelectedBook, words, setWords, studyRecords, setStudyRecords, addStudyRecord, updateStudyRecord, todayNewIndex, setTodayNewIndex } = useWordStore()
  const { incrementNewCount, incrementReviewCount } = useStudyStore()
  const [showMeaning, setShowMeaning] = useState(false)
  const [mode, setMode] = useState<'new' | 'review'>('new')

  useEffect(() => { setWords(getWordsByBook(selectedBook)); setTodayNewIndex(0) }, [selectedBook, setWords, setTodayNewIndex])
  useEffect(() => { db.studyRecords.toArray().then(setStudyRecords) }, [setStudyRecords])

  const currentWord: WordRecord | null = mode === 'new' && todayNewIndex < words.length ? words[todayNewIndex] : null
  const reviewWords = getTodayReviewWords(studyRecords).map((r) => words.find((w) => w.id === r.wordId)).filter(Boolean) as WordRecord[]

  const handleKnown = useCallback(async () => {
    if (!currentWord) return; setShowMeaning(false)
    const existing = studyRecords.find((r) => r.wordId === currentWord.id!)
    const now = todayStr()
    if (existing?.id != null) {
      const { stage, nextReviewDate } = calcNextReview(existing.stage)
      await db.studyRecords.update(existing.id, { stage, nextReviewAt: nextReviewDate, correctCount: existing.correctCount + 1, lastStudyAt: now })
      updateStudyRecord(existing.id, { stage, nextReviewAt: nextReviewDate, correctCount: existing.correctCount + 1, lastStudyAt: now })
    } else {
      const id = await db.studyRecords.add({ wordId: currentWord.id!, stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, correctCount: 1, wrongCount: 0, lastStudyAt: now, createdAt: now })
      addStudyRecord({ id, wordId: currentWord.id!, stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, correctCount: 1, wrongCount: 0, lastStudyAt: now, createdAt: now })
      incrementNewCount()
    }
    setTodayNewIndex(todayNewIndex + 1)
  }, [currentWord, studyRecords, todayNewIndex, addStudyRecord, updateStudyRecord, incrementNewCount, setTodayNewIndex])

  const handleUnknown = useCallback(async () => {
    if (!currentWord) return; setShowMeaning(false)
    const existing = studyRecords.find((r) => r.wordId === currentWord.id!)
    const now = todayStr()
    if (existing?.id != null) {
      await db.studyRecords.update(existing.id, { stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, wrongCount: existing.wrongCount + 1, lastStudyAt: now })
      updateStudyRecord(existing.id, { stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, wrongCount: existing.wrongCount + 1, lastStudyAt: now })
    } else {
      const id = await db.studyRecords.add({ wordId: currentWord.id!, stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, correctCount: 0, wrongCount: 1, lastStudyAt: now, createdAt: now })
      addStudyRecord({ id, wordId: currentWord.id!, stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, correctCount: 0, wrongCount: 1, lastStudyAt: now, createdAt: now })
      incrementNewCount()
    }
    setTodayNewIndex(todayNewIndex + 1)
  }, [currentWord, studyRecords, todayNewIndex, addStudyRecord, updateStudyRecord, incrementNewCount, setTodayNewIndex])

  const handleReviewResult = useCallback(async (wordId: number, known: boolean) => {
    const record = studyRecords.find((r) => r.wordId === wordId)
    if (!record?.id) return
    const now = todayStr()
    if (known) {
      const { stage, nextReviewDate } = calcNextReview(record.stage)
      await db.studyRecords.update(record.id, { stage, nextReviewAt: nextReviewDate, correctCount: record.correctCount + 1, lastStudyAt: now })
      updateStudyRecord(record.id, { stage, nextReviewAt: nextReviewDate, correctCount: record.correctCount + 1, lastStudyAt: now })
    } else {
      await db.studyRecords.update(record.id, { stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, wrongCount: record.wrongCount + 1, lastStudyAt: now })
      updateStudyRecord(record.id, { stage: 0, nextReviewAt: calcNextReview(0).nextReviewDate, wrongCount: record.wrongCount + 1, lastStudyAt: now })
    }
    incrementReviewCount()
    const updated = await db.studyRecords.toArray()
    setStudyRecords(updated)
  }, [studyRecords, updateStudyRecord, incrementReviewCount, setStudyRecords])

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[11px] font-medium tracking-widest uppercase text-text-tertiary mb-2">Vocabulary</p>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Word Study</h1>
        </div>
        <BookSelector selectedBook={selectedBook} onSelect={setSelectedBook} />
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1 mb-8">
        {['new', 'review'].map((m) => (
          <button key={m} onClick={() => setMode(m as 'new' | 'review')}
            className={`px-4 py-1.5 rounded-md text-[12px] font-medium transition-all cursor-pointer
              ${mode === m ? 'text-text-primary' : 'text-text-tertiary hover:text-text-secondary'}`}
            style={mode === m ? { background: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' } : {}}>
            {m === 'new' ? `New (${words.length - todayNewIndex})` : `Review (${reviewWords.length})`}
          </button>
        ))}
      </div>

      {mode === 'new' && currentWord && (
        <div className="max-w-lg mx-auto space-y-4">
          <Progress value={(todayNewIndex / words.length) * 100} />
          <p className="text-center text-[11px] text-text-tertiary font-mono">{todayNewIndex}/{words.length}</p>
          <WordCard word={currentWord} showMeaning={showMeaning} onToggle={() => setShowMeaning(!showMeaning)} />
          <div className="flex gap-3">
            <button onClick={handleUnknown} className="btn btn-secondary flex-1 py-2.5 text-warning border-warning-subtle">Forgot</button>
            <button onClick={handleKnown} className="btn btn-primary flex-1 py-2.5">Know it</button>
          </div>
        </div>
      )}

      {mode === 'new' && !currentWord && (
        <Card className="text-center py-16">
          <p className="text-lg font-semibold text-text-primary mb-2">All caught up</p>
          <p className="text-[13px] text-text-tertiary mb-6">Switch to review or pick another book</p>
          <button onClick={() => { setTodayNewIndex(0); setMode('review') }} className="btn btn-primary px-6 py-2">Review words</button>
        </Card>
      )}

      {mode === 'review' && (
        <div>
          {reviewWords.length > 0 ? (
            <div className="space-y-2">
              {reviewWords.map((w) => (
                <Card key={w.id} className="p-4 flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-text-primary">{w.word}</p>
                    <p className="text-[12px] text-text-tertiary font-mono">{w.phonetic}</p>
                    <p className="text-[13px] text-text-secondary mt-1">{w.meaning}</p>
                  </div>
                  <div className="flex gap-2 ml-4 shrink-0">
                    <button onClick={() => handleReviewResult(w.id!, false)}
                      className="btn btn-secondary text-[12px] py-1.5 px-3">Forgot</button>
                    <button onClick={() => handleReviewResult(w.id!, true)}
                      className="btn btn-primary text-[12px] py-1.5 px-3">Remember</button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-16">
              <p className="text-lg font-semibold text-text-primary mb-2">No reviews due</p>
              <p className="text-[13px] text-text-tertiary">Ebbinghaus algorithm handles your schedule</p>
            </Card>
          )}

          <div className="mt-10">
            <WordList words={words.filter((w) => { const r = studyRecords.find((s) => s.wordId === w.id); return r && r.stage >= MAX_STAGE })} records={studyRecords} title="Mastered" emptyText="No mastered words yet" />
          </div>
        </div>
      )}
    </div>
  )
}
