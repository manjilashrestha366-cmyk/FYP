// import * as SecureStore from "expo-secure-store";

// api.interceptors.request.use(async (config) => {
//   const token = await SecureStore.getItemAsync("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// import axios from "axios";
// import * as SecureStore from "expo-secure-store";

// const api = axios.create({
//   baseURL: "http://192.168.1.79:5000/api",
//   timeout: 10000,
// });

// api.interceptors.request.use(async (config) => {
//   const token = await SecureStore.getItemAsync("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default api;

import axios from "axios";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

const host = Constants.expoConfig?.hostUri?.split(":")[0];

const api = axios.create({
  baseURL: `http://${host}:5000/api`,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;