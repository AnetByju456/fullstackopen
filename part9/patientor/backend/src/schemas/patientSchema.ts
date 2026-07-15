import { z } from 'zod';
import { Gender } from '../types';

export const newPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.string().refine(
  value => !Number.isNaN(Date.parse(value)),
  {
    message: 'Invalid date'
  }
),
  
  ssn: z.string(),
  gender: z.enum(['male', 'female', 'other']),
  occupation: z.string(),
  entries: z.array(z.object({})).default([])
});

export type NewPatient = z.infer<typeof newPatientSchema>;
