import { useState } from "react";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import patientService from "../services/patients";
import { AxiosError } from "axios";
import {
  FormControl,
  InputLabel,
  Select
} from "@mui/material";

interface Props {
  patientId: string;
  onCancel: () => void;
  onSuccess: () => void;
}

const AddEntryForm = ({ patientId, onCancel, onSuccess }: Props) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthCheckRating] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState("");
  const [entryType, setEntryType] = useState<
    "HealthCheck" | "Hospital" | "OccupationalHealthcare"
  >("HealthCheck");
  const [employerName, setEmployerName] = useState("");
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");
  const [sickLeaveStartDate, setSickLeaveStartDate] = useState("");
  const [sickLeaveEndDate, setSickLeaveEndDate] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !description || !specialist) {
      setError("Please fill all required fields.");
      return;
    }

    if (entryType === "HealthCheck" && healthCheckRating === "") {
      setError("Please select a health check rating.");
      return;
    }

    if (entryType === "Hospital" && (!dischargeDate || !dischargeCriteria)) {
      setError("Please fill discharge information.");
      return;
    }

    if (entryType === "OccupationalHealthcare" && !employerName) {
      setError("Please enter employer name.");
      return;
    }

    let newEntry;

    const codes = diagnosisCodes
      ? diagnosisCodes.split(",").map((code) => code.trim())
      : [];

    switch (entryType) {
      case "HealthCheck":
        newEntry = {
          type: "HealthCheck",
          date,
          description,
          specialist,
          healthCheckRating: Number(healthCheckRating),
          diagnosisCodes: codes,
        };
        break;

      case "Hospital":
        newEntry = {
          type: "Hospital",
          date,
          description,
          specialist,
          diagnosisCodes: codes,
          discharge: {
            date: dischargeDate,
            criteria: dischargeCriteria,
          },
        };
        break;

      case "OccupationalHealthcare":
        newEntry = {
          type: "OccupationalHealthcare",
          date,
          description,
          specialist,
          diagnosisCodes: codes,
          employerName,
          sickLeave:
            sickLeaveStartDate && sickLeaveEndDate
              ? {
                  startDate: sickLeaveStartDate,
                  endDate: sickLeaveEndDate,
                }
              : undefined,
        };
        break;
    }

    try {
      await patientService.addEntry(patientId, newEntry);

      setError("");
      onSuccess();
    } catch (e: unknown) {
      if (e instanceof AxiosError) {
        const backendError = e.response?.data?.error;

        if (Array.isArray(backendError)) {
          const issue = backendError[0];

          setError(`${issue.path.join(".")}: ${issue.message}`);
        } else {
          setError("Failed to add entry");
        }
      } else {
        setError("Failed to add entry");
      }
    }
  };
  return (
    <>
      <Typography variant="h5" gutterBottom>
        New Entry
      </Typography>
      <TextField
        select
        label="Entry Type"
        value={entryType}
        onChange={(e) =>
          setEntryType(
            e.target.value as
              | "HealthCheck"
              | "Hospital"
              | "OccupationalHealthcare",
          )
        }
        fullWidth
        sx={{ mb: 2 }}
      >
        <MenuItem value="HealthCheck">Health Check</MenuItem>

        <MenuItem value="Hospital">Hospital</MenuItem>

        <MenuItem value="OccupationalHealthcare">
          Occupational Healthcare
        </MenuItem>
      </TextField>


      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}
      <Box
        component="form"
        onSubmit={handleSubmit}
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

        {entryType === "HealthCheck" && (
          <FormControl fullWidth>
  <InputLabel>Health Check Rating</InputLabel>

  <Select
    value={healthCheckRating}
    label="Health Check Rating"
    onChange={(e) => setHealthCheckRating(String(e.target.value))}
  >
    <MenuItem value="0">0 - Healthy</MenuItem>
    <MenuItem value="1">1 - Low Risk</MenuItem>
    <MenuItem value="2">2 - High Risk</MenuItem>
    <MenuItem value="3">3 - Critical Risk</MenuItem>
  </Select>
</FormControl>
        )}

        {entryType === "Hospital" && (
          <>
            <TextField
              label="Discharge Date"
              type="date"
              value={dischargeDate}
              onChange={(e) => setDischargeDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <TextField
              label="Discharge Criteria"
              value={dischargeCriteria}
              onChange={(e) => setDischargeCriteria(e.target.value)}
              fullWidth
            />
          </>
        )}

        {entryType === "OccupationalHealthcare" && (
          <>
            <TextField
              label="Employer Name"
              value={employerName}
              onChange={(e) => setEmployerName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Sick Leave Start"
              type="date"
              value={sickLeaveStartDate}
              onChange={(e) => setSickLeaveStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <TextField
              label="Sick Leave End"
              type="date"
              value={sickLeaveEndDate}
              onChange={(e) => setSickLeaveEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </>
        )}

        <TextField
          label="Diagnosis Codes (comma separated)"
          value={diagnosisCodes}
          onChange={(e) => setDiagnosisCodes(e.target.value)}
          fullWidth
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button variant="contained" type="submit">
            Add
          </Button>

          <Button variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default AddEntryForm;
