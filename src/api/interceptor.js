import axios from "axios";
import { getLocalStorageData } from "../utils/utils";

const production = false;
const developmentURL = "https://api-dev.infinitygarden.org/api/";
const liveURL = "";
const baseURL = production ? liveURL : developmentURL;

const httpClient = axios.create({
  baseURL: baseURL,
  // withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Authorization token before each request
httpClient.interceptors.request.use(
  async (config) => {
    const isFormData = config.data instanceof FormData;

    if (!isFormData) {
      config.headers["Content-Type"] = "application/json";
    } else {
      delete config.headers["Content-Type"]; // ensure it’s unset
    }
    const token = getLocalStorageData("token");

    const user = getLocalStorageData("user");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (user) {
      const parsedUser = JSON.parse(user);
      config.headers.userid = parsedUser.id || parsedUser._id; // adjust key as needed
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 errors (Unauthorized)
httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.status;
    if (status === 401) {
      localStorage.clear(); // ✅ correct method
      window.location.href = "http://localhost:5173/login"; // or just "/login"
    }

    return Promise.reject(error);
  }
);

export default httpClient;
