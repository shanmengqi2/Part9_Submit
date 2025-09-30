import { Diagnosis } from "../types";

import diagnosisService from "../services/diagnosisService";
import express, { Request, Response } from "express";
const router = express.Router();

router.get(
  "/",
  (_req: Request, res: Response<Diagnosis[] | { error: string }>) => {
    const diagnoses = diagnosisService.getDiagnoses();
    if (diagnoses.length === 0) {
      res.status(404).send({ error: "No diagnoses found" });
    } else {
      res.send(diagnoses);
    }
  },
);

export default router;
