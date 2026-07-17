import {
  Favorite,
  LocalHospital,
  MedicalServices,
  Work
} from "@mui/icons-material";
import { Paper, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import type {
  Diagnosis,
  Entry
} from "../types";

interface Props {
  entry: Entry;
  diagnoses: Record<string, Diagnosis>;
}

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry: ${JSON.stringify(value)}`);
};

const HealthRatingIcon = ({ rating }: { rating: number }) => {
  const colors = ["green", "yellow", "orange", "red"];

  return (
    <Favorite
      sx={{
        color: colors[rating]
      }}
    />
  );
};

const EntryDetails = ({ entry, diagnoses }: Props) => {
  const diagnosisList = (
    <>
      {entry.diagnosisCodes && (
        <ul>
          {entry.diagnosisCodes.map(code => (
            <li key={code}>
              {code} {diagnoses[code]?.name}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  switch (entry.type) {
    case "Hospital":
      return (
        <Paper sx={{ p: 2, mb: 2 }} variant="outlined">
          <Typography>
            <strong>{entry.date}</strong> <LocalHospital />
          </Typography>

          <Typography sx={{ fontStyle: "italic" }}>
            {entry.description}
          </Typography>

          {diagnosisList}

          <Typography>
            Discharged: {entry.discharge.date}
          </Typography>

          <Typography>
            Criteria: {entry.discharge.criteria}
          </Typography>

          <Typography>
            diagnose by {entry.specialist}
          </Typography>
        </Paper>
      );

    case "OccupationalHealthcare":
      return (
        <Paper sx={{ p: 2, mb: 2 }} variant="outlined">
          <Typography>
            <strong>{entry.date}</strong> <Work />
            {" "}
            {entry.employerName}
          </Typography>

          <Typography sx={{ fontStyle: "italic" }}>
            {entry.description}
          </Typography>

          {diagnosisList}

          <Typography>
            diagnose by {entry.specialist}
          </Typography>
        </Paper>
      );

    case "HealthCheck":
      return (
        <Paper sx={{ p: 2, mb: 2 }} variant="outlined">
          <Typography>
            <strong>{entry.date}</strong> <MedicalServices />
          </Typography>

          <Typography sx={{ fontStyle: "italic" }}>
            {entry.description}
          </Typography>

          <HealthRatingIcon rating={entry.healthCheckRating} />

          {diagnosisList}

          <Typography>
            diagnose by {entry.specialist}
          </Typography>
        </Paper>
      );

    default:
      return assertNever(entry);
  }
};

export default EntryDetails;