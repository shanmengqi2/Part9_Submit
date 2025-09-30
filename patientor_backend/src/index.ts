import express from "express";
import patientRouter from "./routes/patients";
import diagnosesRouter from "./routes/diagnoses";
const app = express();
app.use(express.json());
import cors from "cors";
app.use((cors as unknown as () => express.RequestHandler)());

const PORT = process.env.PORT || 3001;

app.get("/api/ping", (_req, res) => {
  console.log("Ping received");
  res.status(200).send("Pong");
});

app.use("/api/patients", patientRouter);
app.use("/api/diagnosis", diagnosesRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
