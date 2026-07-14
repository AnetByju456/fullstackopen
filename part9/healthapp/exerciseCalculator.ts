interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}
export const calculateExercises = (
  daily: number[],
  target: number
): Result => {
  const periodLength = daily.length;
  const trainingDays = daily.filter(hours => hours > 0).length;
  const totalHours = daily.reduce((sum, hours) => sum + hours, 0);
  const average = totalHours / periodLength;
  const success = average >= target;
  let rating: number;
  let ratingDescription: string;
  if (average >= target) {
    rating = 3;
    ratingDescription = " Target achieved";
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = "Try to make it better";
  } else {
    rating = 1;
    ratingDescription = "Work harder";
  }
  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average
  };
};
// Example
console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));