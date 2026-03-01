import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.137.49:5000/api",
});

/* CITY WATER */
export const fetchWater = async () => {
  const res = await API.get("/city/water");
  return res.data;
};

/* CITY ELECTRICITY */
export const fetchElectricity = async () => {
  const res = await API.get("/city/electricity");
  return res.data;
};

/* WASTE */
export const fetchWaste = async () => {
  const res = await API.get("/waste");
  return res.data;
};