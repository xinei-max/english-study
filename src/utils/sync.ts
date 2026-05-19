import { db } from '../db'
import { api } from './api'

export async function uploadStudyData() {
  try {
    const records = await db.studyRecords.toArray()
    const words = await db.words.toArray()
    const wrongs = await db.wrongRecords.toArray()
    const dailyStats = await db.dailyStats.toArray()

    await api.uploadSync('studyRecords', records)
    await api.uploadSync('words', words)
    await api.uploadSync('wrongRecords', wrongs)
    await api.uploadSync('dailyStats', dailyStats)

    return true
  } catch {
    return false
  }
}

export async function downloadStudyData() {
  try {
    const data = await api.downloadSync()

    if (data.studyRecords) {
      await db.studyRecords.clear()
      const records = data.studyRecords as Array<Record<string, unknown>>
      if (records.length > 0) {
        await db.studyRecords.bulkAdd(records as never[])
      }
    }

    if (data.words) {
      await db.words.clear()
      const words = data.words as Array<Record<string, unknown>>
      if (words.length > 0) {
        await db.words.bulkAdd(words as never[])
      }
    }

    if (data.wrongRecords) {
      await db.wrongRecords.clear()
      const wrongs = data.wrongRecords as Array<Record<string, unknown>>
      if (wrongs.length > 0) {
        await db.wrongRecords.bulkAdd(wrongs as never[])
      }
    }

    if (data.dailyStats) {
      await db.dailyStats.clear()
      const stats = data.dailyStats as Array<Record<string, unknown>>
      if (stats.length > 0) {
        await db.dailyStats.bulkAdd(stats as never[])
      }
    }

    return true
  } catch {
    return false
  }
}
