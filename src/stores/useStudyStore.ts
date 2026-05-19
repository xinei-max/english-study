import { create } from 'zustand'
import type { DailyStats } from '../db/models'
import { todayStr } from '../utils/date'

interface StudyState {
  dailyStats: DailyStats | null
  setDailyStats: (stats: DailyStats) => void

  // 今日学习计数
  todayNewCount: number
  todayReviewCount: number
  incrementNewCount: () => void
  incrementReviewCount: () => void
  resetTodayCounts: () => void

  // 打卡相关
  studyDates: string[]
  setStudyDates: (dates: string[]) => void
  addStudyDate: (date: string) => void
}

export const useStudyStore = create<StudyState>((set) => ({
  dailyStats: null,
  setDailyStats: (stats) => set({ dailyStats: stats }),

  todayNewCount: 0,
  todayReviewCount: 0,
  incrementNewCount: () =>
    set((s) => ({ todayNewCount: s.todayNewCount + 1 })),
  incrementReviewCount: () =>
    set((s) => ({ todayReviewCount: s.todayReviewCount + 1 })),
  resetTodayCounts: () => set({ todayNewCount: 0, todayReviewCount: 0 }),

  studyDates: [],
  setStudyDates: (dates) => set({ studyDates: dates }),
  addStudyDate: (date) =>
    set((s) => {
      if (s.studyDates.includes(date)) return s
      return { studyDates: [...s.studyDates, date] }
    }),
}))
