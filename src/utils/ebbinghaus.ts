/**
 * 艾宾浩斯遗忘曲线复习间隔（天）
 * 阶段 0 = 当天新学
 * 阶段 1-6 = 1天/2天/4天/7天/15天/30天后复习
 * 阶段 6 完成后标记为已掌握
 */
export const REVIEW_INTERVALS = [0, 1, 2, 4, 7, 15, 30]

export const MAX_STAGE = REVIEW_INTERVALS.length - 1

export interface ReviewSchedule {
  stage: number
  nextReviewDate: string // ISO date
}

/** 计算下次复习日期 */
export function calcNextReview(stage: number, fromDate: Date = new Date()): ReviewSchedule {
  const nextStage = Math.min(stage + 1, MAX_STAGE)
  const interval = REVIEW_INTERVALS[nextStage]
  const next = new Date(fromDate)
  next.setDate(next.getDate() + interval)
  return {
    stage: nextStage,
    nextReviewDate: next.toISOString().split('T')[0],
  }
}

/** 获取今天需要复习的单词 */
export function getTodayReviewWords<T extends { nextReviewAt: string; stage: number }>(
  records: T[],
): T[] {
  const today = new Date().toISOString().split('T')[0]
  return records.filter((r) => r.nextReviewAt <= today)
}

/** 判断单词是否已掌握 */
export function isMastered(stage: number): boolean {
  return stage >= MAX_STAGE
}
