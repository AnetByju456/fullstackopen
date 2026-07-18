import patients from '../data/patients';
import type { Patient, NonSensitivePatient, Entry, NewEntry } from "../types";
import { v1 as uuid } from 'uuid';
import type { NewPatient } from "../schemas/patientSchema";

const getPatients = (): NonSensitivePatient[] => {
  return patients.map(({ ssn, ...patient }) => patient);
};

const findById = (id: string): Patient | undefined => {
  return patients.find(patient => patient.id === id);
};


const addPatient = (entry: NewPatient): Patient => {
  const newPatient: Patient = {
  id: uuid(),
  ...entry,
  entries: []
};
  patients.push(newPatient);

  return newPatient;
};

const addEntry = (patientId: string, entry: NewEntry): Entry => {
  const patient = patients.find(p => p.id === patientId);

  if (!patient) {
    throw new Error("Patient not found");
  }

  const newEntry: Entry = {
    id: uuid(),
    ...entry
  };

  patient.entries.push(newEntry);

  return newEntry;
};

export default {
  getPatients,
  addPatient,
  findById,
  addEntry
};