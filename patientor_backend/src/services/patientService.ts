import patients from "../../data/patients";
import {
  Patient,
  NonSensitivePatient,
  PatientWithoutId,
  EntryWithoutId,
  Entry,
} from "../types";
import { v1 as uuid } from "uuid";
import { parseDiagnosisCodes } from "../utils";

const getPatients = (): Patient[] => {
  return patients;
};

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return patients.map(
    ({ id, name, dateOfBirth, gender, occupation, entries }) => ({
      id,
      name,
      dateOfBirth,
      gender,
      occupation,
      entries,
    }),
  );
};

const getOnePatient = (id: string): Patient | undefined => {
  const patient = patients.find((patient) => patient.id === id);
  if (patient && !patient.entries) {
    return { ...patient, entries: [] };
  }
  return patient;
};

const addPatient = (patient: PatientWithoutId): Patient => {
  const id: string = (uuid as unknown as () => string)();
  const newPatient: Patient = {
    ...patient,
    id,
  };
  patients.push(newPatient);
  // void addPatient;
  return newPatient;
};

// const getDiagnoses = (): Diagnosis[] => {
//   return diagnoses;
// };
//

const addEntry = (id: string, entry: EntryWithoutId): Entry => {
  const patient = patients.find((patient) => patient.id === id);
  if (!patient) {
    throw new Error(`Patient with id ${id} not found`);
  }

  entry.diagnosisCodes = parseDiagnosisCodes(entry);

  const newEntry: Entry = {
    id: uuid(),
    ...entry,
  };
  patient.entries.push(newEntry);
  return newEntry;
};

export default {
  getPatients,
  getNonSensitivePatients,
  addPatient,
  getOnePatient,
  addEntry,
};
