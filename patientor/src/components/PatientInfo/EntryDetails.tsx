import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Entry } from "../../types";
function assertNever(value: never): never {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`,
  );
}

const Hospital = ({
  entry,
  getDiagnosisName,
}: {
  entry: Entry;
  getDiagnosisName: (code: string) => string;
}) => {
  if (!entry || entry.type !== "Hospital") {
    return null;
  }
  return (
    <div>
      <div
        style={{
          border: "2px solid black",
          borderRadius: "8px",
          padding: "16px",
          margin: "10px 0",
        }}
      >
        <p style={{ marginBottom: "8px" }}>
          <span style={{ marginRight: "8px" }}>{entry.date}</span>
          <LocalHospitalIcon />
        </p>
        <p style={{ marginBottom: "8px" }}>{entry.description}</p>
        {entry.diagnosisCodes && (
          <ul>
            {entry.diagnosisCodes.map((code) => (
              <li key={code}>
                {code} {getDiagnosisName(code)}
              </li>
            ))}
          </ul>
        )}
        <p style={{ margin: 0 }}>diagnosed by {entry.specialist}</p>
        <h5>discharge:</h5>
        <p style={{ margin: 0 }}>{entry.discharge.date}</p>
        <p style={{ margin: 0 }}>{entry.discharge.criteria}</p>
      </div>
    </div>
  );
};

const OccupationalHealthcare = ({
  entry,
  getDiagnosisName,
}: {
  entry: Entry;
  getDiagnosisName: (code: string) => string;
}) => {
  if (!entry || entry.type !== "OccupationalHealthcare") {
    return null;
  }
  return (
    <div>
      <div
        style={{
          border: "2px solid black",
          borderRadius: "8px",
          padding: "16px",
          margin: "10px 0",
        }}
      >
        <p style={{ marginBottom: "8px" }}>
          <span style={{ marginRight: "8px" }}>{entry.date}</span>
          <WorkIcon />
        </p>
        <p style={{ marginBottom: "8px" }}>{entry.description}</p>
        {entry.diagnosisCodes && (
          <ul>
            {entry.diagnosisCodes.map((code) => (
              <li key={code}>
                {code} {getDiagnosisName(code)}
              </li>
            ))}
          </ul>
        )}
        <p style={{ margin: 0 }}>diagnosed by {entry.specialist}</p>
        {entry.sickLeave && (
          <>
            <h5>sickLeave :</h5>
            <p style={{ margin: 0 }}>{entry.sickLeave.startDate}</p>
            <p style={{ margin: 0 }}>{entry.sickLeave.endDate}</p>
          </>
        )}
        {entry.employerName && (
          <>
            <h5>employerName :</h5>
            <p style={{ margin: 0 }}>{entry.employerName}</p>
          </>
        )}
      </div>
    </div>
  );
};

const HealthCare = ({
  entry,
  getDiagnosisName,
}: {
  entry: Entry;
  getDiagnosisName: (code: string) => string;
}) => {
  if (!entry || entry.type !== "HealthCheck") return null;
  return (
    <div>
      <div
        style={{
          border: "2px solid black",
          borderRadius: "8px",
          padding: "16px",
          margin: "10px 0",
        }}
      >
        <p style={{ marginBottom: "8px" }}>
          <span style={{ marginRight: "8px" }}>{entry.date}</span>
          <CheckCircleIcon />
        </p>
        <p style={{ marginBottom: "8px" }}>{entry.description}</p>
        {entry.diagnosisCodes && (
          <ul>
            {entry.diagnosisCodes.map((code) => (
              <li key={code}>
                {code} {getDiagnosisName(code)}
              </li>
            ))}
          </ul>
        )}
        <p style={{ margin: 0 }}>diagnosed by {entry.specialist}</p>
        {entry.healthCheckRating === 0 && (
          <p style={{ margin: 0 }}>
            <FavoriteIcon color="success" />
          </p>
        )}
        {entry.healthCheckRating === 1 && (
          <p style={{ margin: 0 }}>
            <FavoriteIcon color="warning" />
          </p>
        )}
        {entry.healthCheckRating === 2 && (
          <p style={{ margin: 0 }}>
            <FavoriteIcon color="error" />
          </p>
        )}
        {entry.healthCheckRating === 3 && (
          <p style={{ margin: 0 }}>
            <FavoriteIcon color="error" />
          </p>
        )}
      </div>
    </div>
  );
};

const EntryDetails: React.FC<{
  entry: Entry;
  getDiagnosisName: (code: string) => string;
}> = ({ entry, getDiagnosisName }) => {
  switch (entry.type) {
    case "Hospital":
      return <Hospital entry={entry} getDiagnosisName={getDiagnosisName} />;
    case "OccupationalHealthcare":
      return (
        <OccupationalHealthcare
          entry={entry}
          getDiagnosisName={getDiagnosisName}
        />
      );
    case "HealthCheck":
      return <HealthCare entry={entry} getDiagnosisName={getDiagnosisName} />;
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
