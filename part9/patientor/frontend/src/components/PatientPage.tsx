import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import {
  Typography,
  Paper,
  Box,
  Button,
  Modal,
  Card,
  CardContent,
} from "@mui/material";
import type { Patient, Diagnosis } from "../types";
import EntryDetails from "./EntryDetails";
import AddEntryForm from "./AddEntryForm";
import { apiBaseUrl } from "./../constants";
interface Props {
  diagnoses: Record<string, Diagnosis>;
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [showForm, setShowForm] = useState(false);
  const [patient, setPatient] = useState<Patient>();

  const fetchPatient = async (): Promise<void> => {
    if (!id) return;

    const { data } = await axios.get<Patient>(`${apiBaseUrl}/patients/${id}`);

    setPatient(data);
  };

  useEffect(() => {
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

        <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>
          Entries
        </Typography>

        {patient.entries.map((entry) => (
          <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
        ))}
      </Paper>

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() => setShowForm(true)}
      >
        Add New Entry
      </Button>

      <Modal open={showForm} onClose={() => setShowForm(false)}>
        <Card
          sx={{
            width: 700,
            maxWidth: "90%",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            p: 2,
            outline: "none",
          }}
        >
          <CardContent>
            <AddEntryForm
              patientId={patient.id}
              diagnoses={Object.values(diagnoses)}
              onCancel={() => setShowForm(false)}
              onSuccess={async () => {
                await fetchPatient();
                setShowForm(false);
              }}
            />
          </CardContent>
        </Card>
      </Modal>
    </Box>
  );
};

export default PatientPage;
