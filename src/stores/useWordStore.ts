import { create } from 'zustand'
import type { WordRecord, StudyRecord } from '../db/models'

interface WordState {
  // 词书
  selectedBook: string
  setSelectedBook: (bookId: string) => void

  // 单词缓存
  words: WordRecord[]
  setWords: (words: WordRecord[]) => void

  // 学习记录
  studyRecords: StudyRecord[]
  setStudyRecords: (records: StudyRecord[]) => void
  addStudyRecord: (record: StudyRecord) => void
  updateStudyRecord: (id: number, updates: Partial<StudyRecord>) => void

  // 今日新词索引
  todayNewIndex: number
  setTodayNewIndex: (n: number) => void
}

export const useWordStore = create<WordState>((set) => ({
  selectedBook: 'cet4',
  setSelectedBook: (bookId) => set({ selectedBook: bookId }),

  words: [],
  setWords: (words) => set({ words }),

  studyRecords: [],
  setStudyRecords: (records) => set({ studyRecords: records }),
  addStudyRecord: (record) =>
    set((s) => ({ studyRecords: [...s.studyRecords, record] })),
  updateStudyRecord: (id, updates) =>
    set((s) => ({
      studyRecords: s.studyRecords.map((r) =>
        r.id === id ? { ...r, ...updates } : r,
      ),
    })),

  todayNewIndex: 0,
  setTodayNewIndex: (n) => set({ todayNewIndex: n }),
}))
