import axios from "axios";
import type { DiaryEntry, NewDiaryEntry } from "../types";

const BASE_URL = "http://localhost:3000/api/diaries";

const getAllDiaries = async (): Promise<DiaryEntry[]> => {
  const response = await axios.get<DiaryEntry[]>(BASE_URL);
  return response.data;
};

const addDiary = async (newDiaryEntry: NewDiaryEntry): Promise<DiaryEntry> => {
  const response = await axios.post<DiaryEntry>(BASE_URL, newDiaryEntry);
  return response.data;
};

export default {
  getAllDiaries,
  addDiary,
};
