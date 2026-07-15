import patients from '../data/patients';
import type { Patient } from '../types';

const getPatients = (): Omit<Patient, 'ssn'>[] => {
  return patients.map(({ ssn, ...patient }) => patient);
};

export default {
  getPatients
};