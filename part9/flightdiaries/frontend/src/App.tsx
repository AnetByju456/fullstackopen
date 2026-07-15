import { useEffect, useState } from 'react';
import diaryService from './services/diaryService';
import type { DiaryEntry } from './types';

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

  useEffect(() => {
    diaryService
      .getAll()
      .then(data => setDiaries(data));
  }, []);

  return (
    <div>
      <h1>Flight Diaries</h1>

      {diaries.map(diary => (
        <div key={diary.id}>
          <h3>{diary.date}</h3>

          <div>visibility: {diary.visibility}</div>
          <div>weather: {diary.weather}</div>

          <br />
        </div>
      ))}
    </div>
  );
};

export default App;