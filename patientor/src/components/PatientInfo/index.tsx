import { useParams } from "react-router-dom";
import patientService from "../../services/patients";
import diagnosisService from "../../services/diagnosis";
import { useState, useEffect } from "react";
import type { Diagnosis, Patient } from "../../types";
import EntryDetails from "./EntryDetails";
import Button from "@mui/material/Button";
import EntryForm from "./EntryForm";
import Alert from "@mui/material/Alert";

const PatientInfo = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [alert, setAlert] = useState<string | null>(null);

  const fetchPatient = async () => {
    if (!id) return;
    try {
      const fetchedPatient = await patientService.getOnePatient(id);
      setPatient(fetchedPatient);
    } catch (error) {
      console.error("Error fetching patient:", error);
    }
  };

  useEffect(() => {
    if (!id) return;

    const fetchDiagnoses = async () => {
      try {
        const fetchedDiagnoses = await diagnosisService.getAll();
        setDiagnoses(fetchedDiagnoses);
      } catch (error) {
        console.error("Error fetching diagnoses:", error);
      }
    };

    fetchPatient();
    fetchDiagnoses();
  }, [id]);

  const getDiagnosisName = (code: string): string => {
    const diagnosis = diagnoses.find((d) => d.code === code);
    return diagnosis ? diagnosis.name : "";
  };

  if (!patient) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Patient Information</h1>
      <h2>
        Name: {patient.name} {patient.gender === "male" ? "🚹" : "🚺"}
      </h2>
      {/*<p>Gender: {patient.gender}</p>*/}
      <p>SSN: {patient.ssn}</p>
      <p>occupation: {patient.occupation}</p>
      {alert && <Alert severity="error">{alert}</Alert>}
      <EntryForm
        patientId={patient.id}
        onSuccess={fetchPatient}
        setAlert={setAlert}
      />
      {/*<p>Date of Birth: {patient.dateOfBirth}</p>*/}
      {/*<h2>Entries</h2>*/}
      {/*<ul>
        {patient.entries.map((entry) => (
          <li key={entry.id}>{entry.description}</li>
        ))}
      </ul>*/}
      <h3>entries</h3>
      {/*{patient.entries.map((entry) => {
        return (
          <div key={entry.id}>
            <p>
              {entry.date}
              {entry.description}
            </p>
            <ul>
              {entry.diagnosisCodes?.map((code) => (
                <li key={code}>
                  {code} {getDiagnosisName(code)}
                </li>
              ))}
            </ul>
          </div>
        );
      })}*/}
      {patient.entries.map((entry) => (
        <EntryDetails
          key={entry.id}
          entry={entry}
          getDiagnosisName={getDiagnosisName}
        />
      ))}
      <Button variant="contained" color="primary">
        Add New Entry
      </Button>
    </div>
  );
};

export default PatientInfo;
