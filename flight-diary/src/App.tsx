import { useState, useEffect } from "react";
import {
  Weather,
  type DiaryEntry,
  type NewDiaryEntry,
  Visibility,
} from "./types";
import diaryService from "./services/diaryService";
import { AxiosError } from "axios";

interface EntryFormProps {
  diaryCreation: (event: React.SyntheticEvent) => void;
  setWeather: React.Dispatch<React.SetStateAction<Weather>>;
  setVisibility: React.Dispatch<React.SetStateAction<Visibility>>;
  setComment: React.Dispatch<React.SetStateAction<string>>;
  setDate: React.Dispatch<React.SetStateAction<string>>;
}

interface MessageInfoProps {
  message: string;
  type: "success" | "error";
}

function MessageInfo(props: MessageInfoProps) {
  return (
    <div style={{ color: props.type === "success" ? "green" : "red" }}>
      <p>{props.message}</p>
    </div>
  );
}

function EntryForm({
  diaryCreation,
  setWeather,
  setVisibility,
  setComment,
  setDate,
}: EntryFormProps) {
  return (
    <div>
      <form onSubmit={diaryCreation}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            maxWidth: "500px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontWeight: "bold" }}>Date:</label>
            <input
              type="date"
              onChange={(e) => setDate(e.target.value)}
              style={{
                padding: "5px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontWeight: "bold" }}>Visibility:</label>
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="visibility"
                  value={Visibility.Good}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                />
                Good
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="visibility"
                  value={Visibility.Poor}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                />
                Poor
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="visibility"
                  value={Visibility.Ok}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                />
                Ok
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="visibility"
                  value={Visibility.Great}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                />
                Great
              </label>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontWeight: "bold" }}>Weather:</label>
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="weather"
                  value={Weather.Sunny}
                  onChange={(e) => setWeather(e.target.value as Weather)}
                />
                Sunny
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="weather"
                  value={Weather.Rainy}
                  onChange={(e) => setWeather(e.target.value as Weather)}
                />
                Rainy
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="weather"
                  value={Weather.Cloudy}
                  onChange={(e) => setWeather(e.target.value as Weather)}
                />
                Cloudy
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="weather"
                  value={Weather.Stormy}
                  onChange={(e) => setWeather(e.target.value as Weather)}
                />
                Stormy
              </label>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontWeight: "normal",
                }}
              >
                <input
                  type="radio"
                  name="weather"
                  value={Weather.Windy}
                  onChange={(e) => setWeather(e.target.value as Weather)}
                />
                Windy
              </label>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontWeight: "bold" }}>Comment:</label>
            <input
              type="text"
              onChange={(e) => setComment(e.target.value)}
              style={{
                padding: "5px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState<string>("");
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Good);
  const [comment, setComment] = useState<string>("");
  const [type, setType] = useState<"success" | "error">("success");
  const [message, setMessage] = useState<string>("");

  const diaryCreation = (event: React.SyntheticEvent) => {
    event.preventDefault();
    const newDiaryEntry: NewDiaryEntry = {
      date: date,
      weather: weather,
      visibility: visibility,
      comment: comment,
    };
    console.log("newdddddeeeeettttt", newDiaryEntry);
    diaryService
      .addDiary(newDiaryEntry)
      .then((data) => {
        setDiaries([...diaries, data]);
        setType("success");
        setMessage("Diary entry added successfully");
      })
      .catch((error: unknown) => {
        setType("error");
        if (error instanceof AxiosError) {
          setMessage(
            error.response?.data?.error?.[0]?.message || error.message,
          );
        } else {
          setMessage("An unknown error occurred");
        }
      });
  };

  useEffect(() => {
    diaryService.getAllDiaries().then((data) => {
      setDiaries(data);
      // console.log("Diaries updated:", diaries);
    });
  }, []);

  return (
    <>
      <h1>Add new entry</h1>
      <MessageInfo type={type} message={message} />
      <EntryForm
        diaryCreation={diaryCreation}
        setDate={setDate}
        setWeather={setWeather}
        setVisibility={setVisibility}
        setComment={setComment}
      />
      <h1>Flight Diary</h1>
      <div>
        {diaries.map((diary) => (
          <div key={diary.id}>
            <h2>{diary.date}</h2>
            <ul>
              <li>weather: {diary.weather}</li>
              <li>visibility: {diary.visibility}</li>
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
