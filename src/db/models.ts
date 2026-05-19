export interface WordRecord {
  id?: number
  word: string
  phonetic: string
  meaning: string
  example: string
  exampleCn: string
  bookId: string // 'cet4' | 'cet6' | 'ky' | 'ielts' | 'toefl'
  unit: number
}

export interface StudyRecord {
  id?: number
  wordId: number
  stage: number // 0=新学, 1-6=复习阶段
  nextReviewAt: string // ISO date
  correctCount: number
  wrongCount: number
  lastStudyAt: string // ISO date
  createdAt: string // ISO date
}

export interface DailyStats {
  date: string // YYYY-MM-DD (主键)
  newWordsCount: number
  reviewCount: number
  totalMinutes: number
  streakDays: number
}

export interface WrongRecord {
  id?: number
  questionId: string
  questionType: string // 'reading' | 'cloze' | 'translation' | 'listening'
  questionText: string
  userAnswer: string
  correctAnswer: string
  explanation: string
  createdAt: string // ISO date
  reviewCount: number
  mastered: boolean
}
