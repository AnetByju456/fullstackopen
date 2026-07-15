import { z } from 'zod';
import { Gender } from '../types';

export const newPatientSchema = z.object({
  name: z.string().min(1),
  dateOfBirth: z.string().refine(
  value => !Number.isNaN(Date.parse(value)),
  {
    message: 'Invalid date'
  }
),
  ssn: z.string().min(1),
  gender: z.enum([
    Gender.Male,
    Gender.Female,
    Gender.Other
  ]),
  occupation: z.string().min(1)
});

export type NewPatient = z.infer<typeof newPatientSchema>;
