import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import { Typography,Paper ,Box} from "@mui/material";
import type { Patient, Diagnosis } from "../types";



interface Props {
  diagnoses: Record<string, Diagnosis>;
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();

  const [patient, setPatient] = useState<Patient>();

  useEffect(() => {
    const fetchPatient = async () => {
      const { data } = await axios.get<Patient>(
        `http://localhost:3001/api/patients/${id}`,
      );

      setPatient(data);
    };

    void fetchPatient();
  }, [id]);

  if (!patient) {
    return <div>Loading...</div>;
  }

  return (
    <Box sx={{ mt: 2 }}>
        <Paper elevation={2} sx={{ p: 2, mt: 2 }}>
      <Typography variant="h4" gutterBottom>
        {patient.name}

        {patient.gender === "male" && <MaleIcon sx={{ ml: 1 }} />}

        {patient.gender === "female" && <FemaleIcon sx={{ ml: 1 }} />}
      </Typography>

      <Typography>
        <strong>SSN:</strong> {patient.ssn}
      </Typography>

      <Typography>
        <strong>Occupation:</strong> {patient.occupation}
      </Typography>

      <Typography>
        <strong>Date of Birth:</strong> {patient.dateOfBirth}
      </Typography>

      <Typography
  variant="h5"
  sx={{ mt: 3, mb: 2 }}
>
  Entries
</Typography>

{patient.entries.map((entry) => (
  <Paper
    key={entry.id}
    variant="outlined"
    sx={{
      p: 2,
      mb: 2
    }}
  >
    <Typography variant="subtitle1">
      <strong>{entry.date}</strong>
    </Typography>

    <Typography
      sx={{
        fontStyle: "italic",
        my: 1
      }}
    >
      {entry.description}
    </Typography>

    {entry.diagnosisCodes && (
  <ul style={{ marginTop: 8 }}>
    {entry.diagnosisCodes.map((code) => (
      <li key={code}>
        {code} {diagnoses[code]?.name}
      </li>
    ))}
  </ul>
)}

    <Typography variant="body2">
      diagnose by {entry.specialist}
    </Typography>
  </Paper>
))}
    </Paper>
    </Box>
  );
};

export default PatientPage;
