import express from 'express';
import patientService from '../services/patientService';
import { newPatientSchema } from '../schemas/patientSchema';
import { ZodError } from 'zod';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(patientService.getPatients());
});

router.post('/', (req, res) => {
  try {
    const newPatient = newPatientSchema.parse(req.body);

    const addedPatient = patientService.addPatient(newPatient);

    res.json(addedPatient);
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        error: error.issues
      });
    }

    return res.status(400).json({
      error: 'Invalid request'
    });
  }
});

export default router;