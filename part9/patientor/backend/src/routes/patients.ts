import express from 'express';
import patientService from '../services/patientService';
import { newPatientSchema } from '../schemas/patientSchema';
import { ZodError } from 'zod';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(patientService.getPatients());
});

router.get('/:id', (req, res) => {
  const patient = patientService.findById(req.params.id);

  if (!patient) {
    return res.status(404).json({
      error: 'Patient not found'
    });
  }

  return res.json(patient);
});



export default router;