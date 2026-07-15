import diagnoses from '../data/diagnoses';
import type { Diagnosis } from '../types';

const getEntries = (): Diagnosis[] => {
  return diagnoses;
};

export default {
  getEntries
};