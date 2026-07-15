interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}
export type Operation = 'multiply' | 'add' | 'divide';
export const calculateExercises = (
  daily: number[],
  target: number,
  op:Operation,
): Result => {
  const periodLength = daily.length;
  const trainingDays = daily.filter(hours => hours > 0).length;
  const totalHours = daily.reduce((sum, hours) => sum + hours, 0);
  const average = totalHours / periodLength;
  const success = average >= target;
  let rating: number;
  let ratingDescription: string;
  if (success) {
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


try {
  const target = Number(process.argv[2]);
  const daily = process.argv.slice(3).map(Number);
  if (Number.isNaN(target) || daily.some(hours => Number.isNaN(hours))) {
    throw new Error("Provide numbers");
  }
  console.log(calculateExercises(daily, target));
} catch (error: unknown) {
  let errorMessage = "Something went wrong.";
  if (error instanceof Error) {
    errorMessage += " Error: " + error.message;
  }
  console.log(errorMessage);
}