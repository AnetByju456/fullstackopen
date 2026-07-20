import express from "express";
import patientService from "../services/patientService";
import { newPatientSchema } from "../schemas/patientSchema";
import { ZodError } from "zod";
import type { Entry } from "../types";
import type { NewPatient } from "../schemas/patientSchema";
import { newEntrySchema } from "../schemas/entrySchema";

const router = express.Router();

router.get("/", (_req, res) => {
  res.json(patientService.getPatients());
});

router.get("/:id", (req, res) => {
  const patient = patientService.findById(req.params.id);

  if (!patient) {
    return res.status(404).json({
      error: "Patient not found",
    });
  }

  return res.json(patient);
});

router.post("/:id/entries", (req, res) => {
  console.log(req.body);
  try {
    const newEntry = newEntrySchema.parse(req.body);

    const addedEntry = patientService.addEntry(req.params.id, newEntry);

    return res.json(addedEntry);
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      console.log(JSON.stringify(error.issues, null, 2));

      return res.status(400).json({
        error: error.issues,
      });
    }

    if (error instanceof Error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(400).json({
      error: "Invalid request",
    });
  }
});

router.post("/", (req, res) => {
  try {
    const parsedPatient = newPatientSchema.parse(req.body);

    const newPatient: NewPatient = {
      ...parsedPatient,
      entries: [] as Entry[],
    };

    const addedPatient = patientService.addPatient(newPatient);

    res.json(addedPatient);
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        error: error.issues,
      });
    }

    return res.status(400).json({
      error: "Invalid request",
    });
  }
});

export default router;
