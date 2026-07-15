import express from 'express';
import patientService from '../services/patientService';
import type { NewPatient } from '../types';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(patientService.getPatients());
});

router.post('/', (req, res) => {
  const newPatient = req.body as NewPatient;

  const addedPatient = patientService.addPatient(newPatient);

  res.json(addedPatient);
});

export default router;