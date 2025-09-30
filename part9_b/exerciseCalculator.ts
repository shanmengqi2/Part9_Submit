interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export type dailyExerciseHours = {
  hours: number[];
  target: number;
};

const parseExerciseArguments = (args: string[]): dailyExerciseHours => {
  if (args.length < 4) throw new Error("Not enough arguments");
  const target = Number(args[2]);
  const hours = args.slice(3).map((arg) => {
    const hours = Number(arg);
    if (isNaN(hours)) throw new Error("Invalid input");
    return hours;
  });
  return { target, hours };
};

const exerciseCalculator = (dailyExerciseHours: dailyExerciseHours): Result => {
  const periodLength = dailyExerciseHours.hours.length;
  const trainingDays = dailyExerciseHours.hours.filter(
    (hours) => hours > 0,
  ).length;
  const average =
    dailyExerciseHours.hours.reduce((acc, hours) => acc + hours, 0) /
    periodLength;
  const { target } = dailyExerciseHours;
  const success = average >= target;
  const rating = success ? 3 : average > target / 2 ? 2 : 1;
  const ratingDescription = success
    ? "Great job!"
    : average > target / 2
      ? "Not too bad but could be better"
      : "You need to do more exercise";
  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

// console.log(exerciseCalculator(parseExerciseArguments(process.argv)));
if (require.main === module) {
  try {
    const { target, hours } = parseExerciseArguments(process.argv);
    const result = exerciseCalculator({ target, hours });
    console.log(result);
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error("Unknown error");
    }
  }
}

export default exerciseCalculator;

// console.log(exerciseCalculator([1, 2, 3, 4, 5]));
// console.log(exerciseCalculator([3, 0, 2, 4.5, 0, 3, 1]));
