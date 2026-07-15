import { Gender, NewPatient } from './types';

const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
};

const parseString = (value: unknown, field: string): string => {
  if (!isString(value) || value.trim().length === 0) {
    throw new Error(`Incorrect or missing ${field}`);
  }

  return value;
};

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
};

const parseDate = (date: unknown): string => {
  if (!isString(date) || !isDate(date)) {
    throw new Error('Incorrect or missing dateOfBirth');
  }

  return date;
};

const isGender = (param: unknown): param is Gender => {
  return Object.values(Gender).includes(param as Gender);
};

const parseGender = (gender: unknown): Gender => {
  if (!isGender(gender)) {
    throw new Error('Incorrect or missing gender');
  }

  return gender;
};

interface Fields {
  name: unknown;
  dateOfBirth: unknown;
  ssn: unknown;
  gender: unknown;
  occupation: unknown;
}

export const toNewPatient = ({
  name,
  dateOfBirth,
  ssn,
  gender,
  occupation
}: Fields): NewPatient => ({
  name: parseString(name, 'name'),
  dateOfBirth: parseDate(dateOfBirth),
  ssn: parseString(ssn, 'ssn'),
  gender: parseGender(gender),
  occupation: parseString(occupation, 'occupation')
});