import calculateBmi from "./bmiCalculator";
import exerciseCalculator from "./exerciseCalculator";

import express from "express";

// const temp: dailyExerciseHours = [1, 2, 3, 4, 5, 6, 7];

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.send("Healthy");
});

app.get("/bmi", (req, res) => {
  const { height, weight } = req.query;

  if (typeof height !== "string" || typeof weight !== "string") {
    return res.status(400).json({ error: "malformatted parameters" });
  }

  const h = Number(height);
  const w = Number(weight);

  if (isNaN(h) || isNaN(w)) {
    return res.status(400).json({ error: "malformatted parameters" });
  }

  const bmi = calculateBmi(h, w);
  return res.json({ weight: w, height: h, bmi });
});

app.post("/exercises", (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { daily_exercises, target } = req.body;
  if (!daily_exercises || !target) {
    return res.status(400).json({ error: "parameters missing" });
  }

  if (!Array.isArray(daily_exercises) || typeof target !== "number") {
    return res.status(400).json({ error: "malformatted parameters" });
  }

  // Validate that all elements are numbers
  if (
    !daily_exercises.every((item): item is number => typeof item === "number")
  ) {
    return res.status(400).json({ error: "malformatted parameters" });
  }

  const result = exerciseCalculator({ hours: daily_exercises, target });
  return res.json(result);
});

app.listen(3005, () => {
  console.log("Server is running on port 3005");
});
