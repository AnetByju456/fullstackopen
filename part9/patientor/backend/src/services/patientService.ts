import patients from '../data/patients';
import type { Patient,NewPatient } from '../types';
import { v1 as uuid } from 'uuid';

const getPatients = (): Omit<Patient, 'ssn'>[] => {
  return patients.map(({ ssn, ...patient }) => patient);
};

const findById = (id: string): Patient | undefined => {
  return patients.find(patient => patient.id === id);
};


const addPatient = (entry: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...entry
  };

  patients.push(newPatient);

  return newPatient;
};



export default {
  getPatients,
  addPatient,
  findById
};