import { useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";

interface Props {
  onCancel: () => void;
}

const AddEntryForm = ({ onCancel }: Props) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthCheckRating] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        mt: 3,
        borderStyle: "dashed",
      }}
    >
      <Typography variant="h5" gutterBottom>
        New HealthCheck Entry
      </Typography>

      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />

        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
        />

        <TextField
          label="Specialist"
          value={specialist}
          onChange={(e) => setSpecialist(e.target.value)}
          fullWidth
        />

        <TextField
          label="Health Check Rating (0-3)"
          value={healthCheckRating}
          onChange={(e) => setHealthCheckRating(e.target.value)}
          fullWidth
        />

        <TextField
          label="Diagnosis Codes (comma separated)"
          value={diagnosisCodes}
          onChange={(e) => setDiagnosisCodes(e.target.value)}
          fullWidth
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button variant="contained">Add</Button>

          <Button variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default AddEntryForm;
