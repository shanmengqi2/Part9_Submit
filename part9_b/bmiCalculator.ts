export const parseBmiArguments = (args: string[]): [number, number] => {
  if (args.length !== 4) throw new Error("Incorrect number of arguments");
  const height = Number(args[2]);
  const weight = Number(args[3]);
  if (!isNaN(height) && !isNaN(weight)) {
    return [height, weight];
  } else {
    throw new Error("Provided values were not numbers!");
  }
};

const calculateBmi = (height: number, weight: number): string => {
  const bmi = weight / ((height / 100) * (height / 100));
  if (bmi < 18.5) {
    return "underweight";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    return "Normal range";
  } else if (bmi > 24.9 && bmi <= 29.9) {
    return "overweight";
  } else return "obese";
};

// console.log(calculateBmi(...parseBmiArguments(process.argv)));

if (require.main === module) {
  try {
    const [height, weight] = parseBmiArguments(process.argv);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
    } else {
      console.error("Unknown error");
    }
  }
}

export default calculateBmi;
