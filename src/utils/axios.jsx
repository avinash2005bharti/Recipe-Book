import axios from "axios";

const instance = axios.create({
  baseURL: "https://fakestoreapi.com/",
});

// Request interceptor
instance.interceptors.request.use(
  (config) => {
    console.log("config --->", config);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
instance.interceptors.response.use(
  (response) => {
    console.log("response --->", response);
    return response;
  },
  (error) => Promise.reject(error)
);

export default instance;