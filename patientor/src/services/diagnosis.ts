import axios from "axios";
import { Diagnosis } from "../types";

import { apiBaseUrl } from "../constants";

const FindOneDiagnosis = async (id: string): Promise<Diagnosis> => {
  const { data } = await axios.get(`${apiBaseUrl}/diagnosis/${id}`);
  return data;
};

const getAll = async (): Promise<Diagnosis[]> => {
  const { data } = await axios.get(`${apiBaseUrl}/diagnosis`);
  return data;
};

export default {
  FindOneDiagnosis,
  getAll,
};
