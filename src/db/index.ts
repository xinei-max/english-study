import Dexie, { type EntityTable } from 'dexie'
import type { WordRecord, StudyRecord, DailyStats, WrongRecord } from './models'

class EnglishDB extends Dexie {
  words!: EntityTable<WordRecord, 'id'>
  studyRecords!: EntityTable<StudyRecord, 'id'>
  dailyStats!: EntityTable<DailyStats, 'date'>
  wrongRecords!: EntityTable<WrongRecord, 'id'>

  constructor() {
    super('EnglishStudyDB')
    this.version(1).stores({
      words: '++id, word, bookId',
      studyRecords: '++id, wordId, nextReviewAt, stage',
      dailyStats: 'date, streakDays',
    })
    this.version(2).stores({
      words: '++id, word, bookId',
      studyRecords: '++id, wordId, nextReviewAt, stage',
      dailyStats: 'date, streakDays',
      wrongRecords: '++id, questionId, questionType, createdAt',
    })
  }
}

export const db = new EnglishDB()
