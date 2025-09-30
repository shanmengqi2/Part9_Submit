import express, { Request, Response, NextFunction } from "express";
import {
  NonSensitivePatient,
  Patient,
  PatientWithoutId,
  EntryWithoutId,
  Entry,
} from "../types";
import patientService from "../services/patientService";
import { NewPatientSchema } from "../utils";
import { z } from "zod";

const router = express.Router();

router.get(
  "/",
  (_req: express.Request, res: Response<NonSensitivePatient[]>) => {
    res.send(patientService.getNonSensitivePatients());
  },
);

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.post(
  "/",
  newPatientParser,
  (
    req: Request<unknown, unknown, PatientWithoutId>,
    res: Response<Patient>,
  ) => {
    console.log("Received patient data:", req.body);
    const newPatient = patientService.addPatient(req.body);
    res.status(201).send(newPatient);
  },
);

router.get(
  "/:id",
  (
    req: Request<{ id: string }>,
    res: Response<Patient | { error: string }>,
  ) => {
    const patient = patientService.getOnePatient(req.params.id);
    if (patient) {
      res.send(patient);
    } else {
      res.status(404).send({ error: "Patient not found" });
    }
  },
);

router.post(
  "/:id/entries",
  (
    req: Request<{ id: string }, unknown, EntryWithoutId>,
    res: Response<Entry | { error: string }>,
  ) => {
    try {
      if (
        !req.body.date ||
        !req.body.specialist ||
        !req.body.type ||
        !req.body.description
      ) {
        throw new Error(
          "Missing required fields: date, specialist, type, and description are required",
        );
      }
      //错误测试
      if (req.body.date === "2023-01-01") {
        throw new Error("Invalid date");
      }
      const newEntry = patientService.addEntry(req.params.id, req.body);
      res.status(201).send(newEntry);
    } catch (error: unknown) {
      if (error instanceof Error) {
        res.status(400).send({ error: error.message });
      } else {
        res.status(500).send({ error: "Internal server error" });
      }
    }
  },
);

router.use(errorMiddleware);
export default router;
