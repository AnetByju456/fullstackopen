import { useState } from "react";
import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import patientService from "../services/patients";
import { AxiosError } from "axios";
import {
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Chip,
} from "@mui/material";
import type { Diagnosis } from "../types";

interface Props {
  patientId: string;
  diagnoses: Diagnosis[];
  onCancel: () => void;
  onSuccess: () => void;
}

const AddEntryForm = ({ patientId, diagnoses, onCancel, onSuccess }: Props) => {
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [healthCheckRating, setHealthCheckRating] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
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

    let newEntry: Record<string, unknown>;

    switch (entryType) {
      case "HealthCheck":
        newEntry = {
          type: "HealthCheck",
          date,
          description,
          specialist,
          healthCheckRating: Number(healthCheckRating),
          diagnosisCodes: diagnosisCodes,
        };
        break;

      case "Hospital":
        newEntry = {
          type: "Hospital",
          date,
          description,
          specialist,
          diagnosisCodes: diagnosisCodes,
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
          diagnosisCodes: diagnosisCodes,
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
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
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
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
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
              label="Sick Leave Start (optional)"
              type="date"
              value={sickLeaveStartDate}
              onChange={(e) => setSickLeaveStartDate(e.target.value)}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              fullWidth
            />

            <TextField
              label="Sick Leave End (optional)"
              type="date"
              value={sickLeaveEndDate}
              onChange={(e) => setSickLeaveEndDate(e.target.value)}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              fullWidth
            />
          </>
        )}

        <FormControl fullWidth>
          <InputLabel>Diagnosis Codes</InputLabel>

          <Select
            multiple
            value={diagnosisCodes}
            onChange={(event) =>
              setDiagnosisCodes(event.target.value as string[])
            }
            input={<OutlinedInput label="Diagnosis Codes" />}
            renderValue={(selected) => (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 0.5,
                }}
              >
                {selected.map((code) => (
                  <Chip
                    key={code}
                    label={code}
                    onDelete={() =>
                      setDiagnosisCodes(
                        diagnosisCodes.filter((c) => c !== code),
                      )
                    }
                    onMouseDown={(event) => event.stopPropagation()}
                  />
                ))}
              </Box>
            )}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 300,
                },
              },
            }}
          >
            {diagnoses.map((diagnosis) => (
              <MenuItem key={diagnosis.code} value={diagnosis.code}>
                {diagnosis.code} — {diagnosis.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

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
