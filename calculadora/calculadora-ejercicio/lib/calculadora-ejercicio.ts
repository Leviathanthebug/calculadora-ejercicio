export type ExerciseResult = {
  periodLength: number
  trainingDays: number
  success: boolean
  rating: number
  ratingDescription: string
  target: number
  average: number
}

export function calculateExercise(
  dailyHours: number[],
  target: number
): ExerciseResult {
  const periodLength = dailyHours.length
  const trainingDays = dailyHours.filter((h) => h > 0).length
  const total = dailyHours.reduce((sum, h) => sum + h, 0)
  const average = total / periodLength
  const success = average >= target

  let rating: number
  let ratingDescription: string

  if (average >= target) {
    rating = 3
    ratingDescription = "¡Excelente! Cumpliste tu objetivo"
  } else if (average >= target * 0.75) {
    rating = 2
    ratingDescription = "No está tan mal, pero podría ser mejor"
  } else {
    rating = 1
    ratingDescription = "Necesitas esforzarte más"
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  }
}