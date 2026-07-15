import { useEffect, useState } from "react";
import diaryService from "./services/diaryService";
import type { DiaryEntry, NewDiaryEntry } from "./types";
import axios from "axios";

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

  const [date, setDate] = useState("");
  const [visibility, setVisibility] = useState("");
  const [weather, setWeather] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const weatherOptions = [
    "sunny",
    "rainy",
    "cloudy",
    "stormy",
    "windy",
  ] as const;

  const visibilityOptions = ["great", "good", "ok", "poor"] as const;

  useEffect(() => {
    diaryService.getAll().then((data) => setDiaries(data));
  }, []);

  const addDiary = async (event: React.SyntheticEvent) => {
    event.preventDefault();

    const newDiary: NewDiaryEntry = {
      date,
      weather,
      visibility,
      comment,
    };

    try {
      const returnedDiary = await diaryService.create(newDiary);

      setDiaries(diaries.concat(returnedDiary));

      setDate("");
      setWeather("");
      setVisibility("");
      setComment("");
      setError("");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const data = error.response?.data;

        if (data?.error && Array.isArray(data.error)) {
          const messages = data.error.map(
            (err: { path: string[]; message: string }) => {
              const field = err.path[0];

              if (field === "weather") {
                return `Incorrect weather: ${weather}`;
              }

              if (field === "visibility") {
                return `Incorrect visibility: ${visibility}`;
              }

              return err.message;
            },
          );

          setError(messages.join(", "));
        } else {
          setError("Failed to create diary entry");
        }
      } else {
        setError("Unknown error");
      }
    }
  };

  return (
    <div>
      <h1>Add new entry</h1>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <form onSubmit={addDiary}>
        <div style={{ marginBottom: "12px" }}>
          <label>
            Date:{" "}
            <input
              type="date"
              value={date}
              onChange={({ target }) => setDate(target.value)}
            />
          </label>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <strong>Visibility: </strong>

          {visibilityOptions.map((option) => (
            <label
              key={option}
              style={{ marginRight: "2px", cursor: "pointer" }}
            >
              {option}
              <input
                type="radio"
                name="visibility"
                value={option}
                checked={visibility === option}
                onChange={({ target }) => setVisibility(target.value)}
                style={{ marginLeft: "5px" }}
              />
            </label>
          ))}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <strong>Weather: </strong>

          {weatherOptions.map((option) => (
            <label
              key={option}
              style={{ marginRight: "2px", cursor: "pointer" }}
            >
              {option}
              <input
                type="radio"
                name="weather"
                value={option}
                checked={weather === option}
                onChange={({ target }) => setWeather(target.value)}
                style={{ marginLeft: "5px" }}
              />
            </label>
          ))}
        </div>

        <div>
          comment
          <input
            value={comment}
            onChange={({ target }) => setComment(target.value)}
          />
        </div>

        <button type="submit">add</button>
      </form>

      <h1>Diary entries</h1>

      {diaries.map((diary) => (
        <div key={diary.id}>
          <h3>{diary.date}</h3>
          <div>visibility: {diary.visibility}</div>
          <div>weather: {diary.weather}</div>
        </div>
      ))}
    </div>
  );
};

export default App;
