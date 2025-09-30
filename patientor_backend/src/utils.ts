import { Gender, PatientWithoutId, Diagnosis } from "./types";
import { z } from "zod";

export const NewPatientSchema = z.object({
  name: z.string().min(2).max(100),
  dateOfBirth: z.string().min(10).max(10),
  ssn: z.string().min(1).max(100),
  gender: z.enum(Gender),
  occupation: z.string().min(2).max(100),
});

const toNewPatient = (object: unknown): Omit<PatientWithoutId, "entries"> => {
  return NewPatientSchema.parse(object);
};

export const parseDiagnosisCodes = (
  object: unknown,
): Array<Diagnosis["code"]> => {
  if (!object || typeof object !== "object" || !("diagnosisCodes" in object)) {
    // we will just trust the data to be in correct form
    return [] as Array<Diagnosis["code"]>;
  }

  return object.diagnosisCodes as Array<Diagnosis["code"]>;
};

// const parseGender = (gender: unknown): Gender => {
//   if (!gender || !isString(gender) || !isGender(gender)) {
//     throw new Error("Incorrect or missing gender: " + gender);
//   }
//   return gender;
// };
export default toNewPatient;
