import axios from "axios";

// Axios instance
const api = axios.create({
  baseURL: "http://localhost:4000/api/v1",
  withCredentials: true, // for sending cookies if needed
});


const getAccessToken = () => localStorage.getItem("accessToken");

// Set the access token before every request
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // 🔁 No need to manually send refresh token — it’s already in cookie
        const res = await axios.get(
          "http://localhost:4000/api/v1/auth/refresh-token",
          {
            withCredentials: true, // 💡 VERY IMPORTANT
          }
        );

        const newAccessToken = res.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);
         
        // Retry the original request with new token
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshErr) {
        console.log("refreshErr", refreshErr);
        localStorage.clear();
        // window.location.href = "/Register";
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(error);
  }
);


export default api;