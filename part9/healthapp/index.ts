import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises, type Operation } from './exerciseCalculator.ts';
const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack');
});

app.get('/bmi', (req, res) => {
     const height = Number(req.query.height);
  const weight = Number(req.query.weight);

  if (Number.isNaN(height) || Number.isNaN(weight)) {
    return res.status(400).json({
      error: "malformatted parameters"
    });
  }

  return res.json({
    weight,
    height,
    bmi: calculateBmi(height, weight)
  });
   });


   app.post('/calculate', (req, res) => {
  const { value1, value2, op } = req.body;
  if ( !value1 || isNaN(Number(value1)) ) {    
     return res.status(400).send({ error: '...'});  
  }

  const operation = op as Operation;
  const result = calculateExercises(value1, value2, operation);
  return res.send({ result });
});

   

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});